"""Run the original Keep Warm generator code (chick.py, world.py) headless and export its geometry for the web game.

Usage:  pip install bpy==5.1.2 numpy scipy
        KEEP_WARM_SRC=/path/to/keep-warm/src python export_scene.py out_dir
        gzip -9 -c out_dir/scene.bin > ../scene.bin.gz && cp out_dir/scene.json ..
"""
import sys, os, json, math, time
SRC = os.environ.get('KEEP_WARM_SRC', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'keep-warm', 'src'))
sys.path.insert(0, SRC)
import numpy as np
import bl
bl.gpu = lambda: None
import bpy
from mathutils import Matrix
import chick, world as W
from geo import sstep
from scipy.spatial import cKDTree

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
blob = bytearray(); items = []

def b2t(V):  # blender z-up (-Y fwd) -> three y-up (+Z fwd)
    V = np.asarray(V, np.float64)
    return np.stack([V[..., 0], V[..., 2], -V[..., 1]], -1)

def put(arr, dtype):
    global blob
    a = np.ascontiguousarray(np.asarray(arr).astype(dtype))
    while len(blob) % 4: blob.append(0)
    off = len(blob); blob += a.tobytes()
    return dict(offset=off, length=int(a.size), dtype=np.dtype(dtype).name)

def qpos(V):
    V = np.asarray(V, np.float64)
    lo = V.min(0); hi = V.max(0); sc = np.maximum(hi - lo, 1e-9) / 65535.0
    q = np.round((V - lo) / sc).astype(np.uint16)
    d = put(q, np.uint16); d.update(lo=lo.tolist(), sc=sc.tolist()); return d

def quv(V):  # generic float -> uint16 quantize
    return qpos(np.asarray(V, np.float64).reshape(len(V), -1))

def tri(F):
    F = np.asarray(F)
    if F.shape[1] == 4:
        F = np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]])
    return F

def mesh_data(ob, world=True):
    me = ob.data
    n = len(me.vertices)
    co = np.zeros(n * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    if world:
        M = np.array(ob.matrix_world)
        co = co @ M[:3, :3].T + M[:3, 3]
    ls = np.zeros(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', ls)
    lv = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv)
    st = np.zeros(len(me.polygons), np.int32); me.polygons.foreach_get('loop_start', st)
    tris = []
    for k in np.unique(ls):
        sel = ls == k
        idx = st[sel][:, None] + np.arange(k)[None, :]
        P = lv[idx]
        for j in range(1, k - 1):
            tris.append(P[:, [0, j, j + 1]])
    F = np.concatenate(tris)
    attrs = {}
    for a in me.attributes:
        if a.domain != 'POINT' or a.name.startswith('.') or a.name in ('position',): continue
        if a.data_type == 'FLOAT':
            v = np.zeros(n, np.float32); a.data.foreach_get('value', v); attrs[a.name] = v[:, None]
        elif a.data_type == 'FLOAT_VECTOR':
            v = np.zeros(n * 3, np.float32); a.data.foreach_get('vector', v); attrs[a.name] = v.reshape(-1, 3)
        elif a.data_type == 'FLOAT_COLOR':
            v = np.zeros(n * 4, np.float32); a.data.foreach_get('color', v); attrs[a.name] = v.reshape(-1, 4)[:, :3]
    return co, F, attrs

def add_mesh(name, V, F, attrs=None, kind='mesh', extra=None, flipwind=True):
    Vt = b2t(V)
    F = np.asarray(F)
    it = dict(name=name, kind=kind, pos=qpos(Vt), nv=len(Vt))
    it['idx'] = put(F, np.uint16 if len(Vt) < 65536 else np.uint32)
    it['attrs'] = {}
    for k, v in (attrs or {}).items():
        v = np.asarray(v, np.float64)
        if v.ndim == 1: v = v[:, None]
        if k in ('rpos', 'epos'): v = b2t(v) if v.shape[1] == 3 else v
        it['attrs'][k] = dict(qpos(v), size=v.shape[1])
    if extra: it.update(extra)
    items.append(it)
    return it

t0 = time.time()
DENS = float(os.environ.get('DENS', '1.0'))
bl.reset()
obs = chick.build(DENS)
print('chick built', time.time() - t0)
rig = bpy.data.objects['ChickRig']
# ---------------- bones
bones = []
bidx = {}
for b in rig.data.bones:
    bidx[b.name] = len(bones)
    bones.append(dict(name=b.name, head=b2t(np.array(b.head_local)).tolist(), tail=b2t(np.array(b.tail_local)).tolist(),
                      parent=b.parent.name if b.parent else None))

def vg_weights(ob, n):
    W_ = np.zeros((n, len(bones)), np.float32)
    names = {g.index: g.name for g in ob.vertex_groups}
    for v in ob.data.vertices:
        for g in v.groups:
            nm = names[g.group]
            if nm in bidx: W_[v.index, bidx[nm]] = g.weight
    return W_

def pack_w(W_):
    order = np.argsort(-W_, 1)[:, :4]
    w = np.take_along_axis(W_, order, 1)
    s = w.sum(1, keepdims=True); s[s == 0] = 1; w = w / s
    return order.astype(np.uint8), np.round(w * 255).astype(np.uint8)

import math as _m
def pose_lids(closed):
    for sn, sg in (('L', 1), ('R', -1)):
        U, D, au, ad = (-18, -18, -0.8, -0.8) if closed else (44, -42, 0.55, -0.55)
        for part, val in (('U', U), ('D', D)):
            pb = rig.pose.bones[f'lid{part}_{sn}']; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (_m.radians(val), 0, 0)
        pb = rig.pose.bones['socket_' + sn]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, _m.radians(-6) * sg, 0)
        bpy.data.objects['LidU_' + sn].data.shape_keys.key_blocks['arch'].value = au
        bpy.data.objects['LidD_' + sn].data.shape_keys.key_blocks['arch'].value = ad
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    res = {}
    for ob in bpy.data.objects:
        if not (ob.name.startswith('Lid') or ob.name.startswith('FurLid')): continue
        oe = ob.evaluated_get(dg); M = np.array(oe.matrix_world)
        if ob.type == 'MESH':
            me = oe.to_mesh(); n = len(me.vertices)
            co = np.zeros(n * 3, np.float32); me.vertices.foreach_get('co', co); oe.to_mesh_clear()
        else:
            hc = oe.data; n = len(hc.attributes['position'].data)
            co = np.zeros(n * 3, np.float32); hc.attributes['position'].data.foreach_get('vector', co)
        res[ob.name] = co.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
    return res
LID_CL = pose_lids(True)
LID_OP = pose_lids(False)
chick_items = []
skinW = {}
for ob in bpy.data.objects:
    if ob.type != 'MESH': continue
    V, F, A = mesh_data(ob)
    n = len(V)
    extra = {}
    if ob.name in LID_OP:
        V = LID_OP[ob.name]; A = dict(A); A['closed'] = b2t(LID_CL[ob.name]) - b2t(V)
    if ob.name == 'Body':
        keys = ['inhale', 'puff', 'sit', 'squint_L', 'squint_R', 'cheek_L', 'cheek_R', 'browSad_L', 'browSad_R', 'browUp_L', 'browUp_R']
        kb = ob.data.shape_keys.key_blocks
        base = np.zeros(n * 3, np.float32); kb['Basis'].data.foreach_get('co', base); base = base.reshape(-1, 3)
        mk = {}
        for k in keys:
            c = np.zeros(n * 3, np.float32); kb[k].data.foreach_get('co', c)
            Dl = b2t(c.reshape(-1, 3)) - b2t(base)
            sc = float(np.abs(Dl).max()) / 127 or 1e-9
            mk[k] = dict(put(np.round(Dl / sc).astype(np.int8), np.int8), sc=sc)
        extra['morph'] = mk
        BODY_V = V.copy()
    if ob.name.startswith('Lid') or ob.name.startswith('EyeRing') or ob.name in ('Throat',):
        pass
    if ob.name.startswith('Lid'):
        Wm = np.zeros((n, len(bones)), np.float32); Wm[:, bidx['head']] = 1
    elif ob.parent_type == 'BONE' and ob.parent_bone:
        Wm = np.zeros((n, len(bones)), np.float32); Wm[:, bidx[ob.parent_bone]] = 1
    else:
        Wm = vg_weights(ob, n)
        if Wm.sum() == 0: Wm[:, bidx['root']] = 1
    skinW[ob.name] = (V, Wm)
    ji, jw = pack_w(Wm)
    mat = ob.data.materials[0].name if ob.data.materials else ''
    extra.update(mat=mat, ji=put(ji, np.uint8), jw=put(jw, np.uint8))
    it = add_mesh(ob.name, V, F, A, 'chick', extra)
print('meshes done', time.time() - t0)

# ---------------- fur
dg = bpy.context.evaluated_depsgraph_get()
rng = np.random.default_rng(1)
FUR_KEEP = {'FurBody': 0.55, 'FurTuft': 1.0, 'FurFlip_L': 0.45, 'FurFlip_R': 0.45}
for ob in bpy.data.objects:
    if ob.type != 'CURVES': continue
    keep = FUR_KEEP.get(ob.name, 0.5)
    hc = ob.data
    nc = len(hc.curves)
    K = len(hc.attributes['position'].data) // nc
    P = np.zeros(nc * K * 3, np.float32); hc.attributes['position'].data.foreach_get('vector', P); P = P.reshape(nc, K, 3)
    RN = np.zeros(nc * 3, np.float32); hc.attributes['rn'].data.foreach_get('vector', RN); RN = RN.reshape(nc, 3)
    R = np.zeros(nc * K, np.float32); hc.attributes['radius'].data.foreach_get('value', R); R = R.reshape(nc, K)
    C = np.zeros(nc * 4, np.float32); hc.attributes['col'].data.foreach_get('color', C); C = C.reshape(nc, 4)[:, :3]
    M = np.array(ob.matrix_world)
    P = P @ M[:3, :3].T + M[:3, 3]
    lid = ob.name in LID_OP
    if lid:
        P = LID_OP[ob.name].reshape(nc, K, 3); PC = LID_CL[ob.name].reshape(nc, K, 3)
    RN = RN @ M[:3, :3].T
    sel = rng.random(nc) < keep
    P, R, C, RN = P[sel], R[sel], C[sel], RN[sel]
    if lid: PC = PC[sel]
    # weights: from nearest vertex of the surface mesh it grows on
    surf = {'FurBody': 'Body', 'FurTuft': 'Body', 'FurFlip_L': 'Flip_L', 'FurFlip_R': 'Flip_R'}.get(ob.name)
    if surf is None:
        surf = ob.parent.name  # lids
    SV, SW = skinW[surf]
    d, j = cKDTree(SV).query(P[:, 0])
    ji, jw = pack_w(SW[j])
    if lid:
        Wl = np.zeros_like(SW[j]); Wl[:, bidx['head']] = 1; ji, jw = pack_w(Wl)
    ex = {}
    if surf == 'Body':
        ex['bidx'] = put(j.astype(np.uint16), np.uint16)
    if lid:
        ex['closed'] = qpos(b2t(PC.reshape(-1, 3)) - b2t(P.reshape(-1, 3)))
    ex['rn'] = qpos(b2t(RN))
    ex['len'] = quv(np.linalg.norm(np.diff(P, axis=1), axis=2).sum(1))
    Pt = b2t(P.reshape(-1, 3))
    items.append(dict(name=ob.name, kind='fur', n=int(len(P)), K=int(K), pos=qpos(Pt),
                      rad=put(np.round(R / R.max() * 255).astype(np.uint8), np.uint8), rmax=float(R.max()),
                      col=put(np.round(np.clip(C, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8), np.uint8),
                      ji=put(ji, np.uint8), jw=put(jw, np.uint8), **ex))
    print(ob.name, nc, '->', len(P), 'K', K)
print('fur done', time.time() - t0)

# ---------------- star
star, sl = W.build_star()
V, F, A = mesh_data(star, world=False)
add_mesh('Star', V, F, A, 'star')

# ---------------- ice: base layout (shots 2-5) + shot 1 + shot 6 clusters, plus a wider field
im = W.ice_mat()
coll = bpy.data.collections.new('ENV'); bpy.context.scene.collection.children.link(coll)
base_lay = [(-8.5, 9.5, 2.6, 2.0, 1.5, .35, .25, .4, 1), (-5.0, 12.5, 3.0, 2.4, 2.5, -.35, -.40, 1.1, 2),
            (-12.0, 8.0, 3.2, 2.6, 2.3, .2, .55, 2.0, 7), (-1.6, 14.5, 2.2, 1.8, 1.1, .5, -.3, .2, 3),
            (-14.5, 13.0, 4.0, 3.2, 3.6, -.2, .40, .9, 4), (3.6, 13.0, 2.6, 2.1, 1.9, .4, .3, 2.2, 17),
            (-11.5, 2.5, 2.2, 1.9, 1.2, .25, -.45, 2.8, 5), (-14, -2.0, 2.8, 2.4, 2.1, -.3, .3, 1.6, 11)]
s1 = [(-9.2, 8.5, 2.8, 2.2, 1.9, .35, .25, .4, 1), (-13.5, 12.0, 3.4, 2.8, 3.8, -.30, -.45, 1.1, 2), (9.6, 7.5, 2.7, 2.2, 2.3, .42, -.35, 2.2, 9),
      (14.0, 12.0, 4.2, 3.4, 4.6, -.2, .42, .9, 4), (6.3, 13.0, 2.2, 1.8, 1.3, .5, -.3, .2, 3), (-4.2, 16.0, 2.4, 2.0, 1.4, .2, .5, 2.6, 7), (-6.4, 11.0, 1.5, 1.2, 0.8, .6, -.2, 1.6, 5)]
s6 = [(-8.5, 15, 3.2, 2.6, 1.6, .35, .25, .4, 1), (-13.0, 20, 3.6, 2.9, 3.0, -.4, -.5, 1.1, 2), (-5.4, 20, 2.0, 1.6, 1.0, .2, -.5, .6, 7),
      (9.0, 17, 3.0, 2.3, 1.8, .5, -.3, .2, 3), (14, 23, 4, 3.2, 3.4, -.2, .48, .9, 4), (6.0, 21, 2, 1.8, 1.1, .4, .3, 2.2, 17)]
lay = list(base_lay)
for e in s1 + s6:
    if min(math.hypot(e[0] - q[0], e[1] - q[1]) for q in lay) > 3.2: lay.append(e)
r2 = np.random.default_rng(77)
tries = 0
while len(lay) < 40 and tries < 2000:
    tries += 1
    a = r2.random() * 2 * math.pi; rr = 18 + r2.random() * 34
    x, y = math.cos(a) * rr, math.sin(a) * rr
    if min(math.hypot(x - q[0], y - q[1]) for q in lay) < 7: continue
    sz = 0.8 + r2.random() ** 1.6 * 3.6
    lay.append((x, y, 1.8 + r2.random() * 2.4, 1.5 + r2.random() * 1.8, sz, .3, .3, r2.random() * 6, int(r2.integers(1, 99))))
W.MOUNDS[:] = [(4.5, 1.5, 2.3, 1.0, 0.62), (7.6, 0.4, 1.8, 0.9, 0.30), (-7.5, 3.6, 2.8, 1.2, 0.40), (-3.2, -6.9, 3.4, 0.9, 0.16),
               (6.2, 6.5, 3.4, 1.5, 0.42), (1.5, 11.0, 6.0, 1.8, 0.30)]
ice = W.build_ice(coll, lay, im)
Vs, Fs, off = [], [], 0
for o in ice:
    md = o.modifiers.new('dec', 'DECIMATE'); md.ratio = 0.09
    dg = bpy.context.evaluated_depsgraph_get()
    oe = o.evaluated_get(dg); me = oe.to_mesh()
    tmp = bpy.data.objects.new('tmp', me.copy()); tmp.matrix_world = o.matrix_world
    V, F, A = mesh_data(tmp)
    Vs.append(V); Fs.append(F + off); off += len(V)
    oe.to_mesh_clear()
V = np.concatenate(Vs); F = np.concatenate(Fs)
add_mesh('Ice', V, F, {}, 'ice', dict(layout=[list(map(float, e[:5])) for e in lay]))
print('ice', len(V), time.time() - t0)

# ---------------- ground heightfield (no hollow, no prints) + hollow delta patch
G = 640; L = 64.0
ax = np.linspace(-L, L, G)
X, Y = np.meshgrid(ax, ax, indexing='ij')
Z = np.zeros_like(X)
for i in range(0, G, 40):
    Z[i:i + 40] = W.height(X[i:i + 40], Y[i:i + 40], (), False, 0.0)
hz = dict(lo=float(Z.min()), hi=float(Z.max()))
Zq = np.round((Z - hz['lo']) / (hz['hi'] - hz['lo']) * 65535).astype(np.uint16)
ground = dict(name='Ground', kind='height', G=G, L=L, data=put(Zq.T, np.uint16), **hz)  # row = y, col = x
Hn = 160; Lh = 1.2
ax2 = np.linspace(-Lh, Lh, Hn)
X2, Y2 = np.meshgrid(ax2, ax2, indexing='ij')
D = W.height(X2, Y2, (), True, 1.0) - W.height(X2, Y2, (), True, 0.0)
ground['hollow'] = dict(n=Hn, L=Lh, data=put(D.T.astype(np.float32), np.float32))
items.append(ground)
print('ground', time.time() - t0)

# ---------------- mountains (shot 6), downsampled
mo = W.build_mountains(coll, W.mountain_mat())
V, F, A = mesh_data(mo)
V = V.reshape(1300, 420, 3)[::4, ::4]
items.append(dict(name='Mountains', kind='grid', nx=V.shape[0], ny=V.shape[1], pos=qpos(b2t(V.reshape(-1, 3)))))

# ---------------- sky stars + aurora (shot 6)
sky = W.build_sky(coll)
me = sky.data; n = len(me.vertices)
co = np.zeros(n * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 8, 3)
cen = co.mean(1); size = np.linalg.norm(co[:, 0] - cen, axis=1)
br = np.zeros(n, np.float32); me.attributes['br'].data.foreach_get('value', br)
sc_ = np.zeros(n * 4, np.float32); me.attributes['scol'].data.foreach_get('color', sc_)
ph = np.zeros(n, np.float32); me.attributes['sph'].data.foreach_get('value', ph)
items.append(dict(name='Sky', kind='sky', n=len(cen), pos=qpos(b2t(cen)), size=quv(size), br=quv(br[::8]),
                  col=quv(sc_.reshape(-1, 4)[::8, :3]), ph=quv(ph[::8])))
au = W.build_aurora(coll, [([(-330, 300), (-150, 240), (-20, 290), (120, 230), (330, 320)], 56, 84, 1.0),
                           ([(-260, 420), (-60, 380), (90, 430), (330, 380)], 104, 118, 2.4)])
for i, o in enumerate(au):
    V, F, A = mesh_data(o)
    V = V.reshape(1400, 26, 3)[::4]
    nn = V.shape[0]
    idx = np.arange(nn * 26).reshape(nn, 26)
    F = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
    uu = np.repeat(np.linspace(0, 1, nn), 26); vv = np.tile(np.linspace(0, 1, 26), nn)
    add_mesh(f'Aurora{i}', V.reshape(-1, 3), tri(F), {'au': uu, 'av': vv}, 'aurora', dict(seed=[1.0, 2.4][i]))

man = dict(bones=bones, items=items, wind=W.WIND.tolist())
with open(os.path.join(OUT, 'scene.bin'), 'wb') as f: f.write(bytes(blob))
with open(os.path.join(OUT, 'scene.json'), 'w') as f: json.dump(man, f)
print('TOTAL bytes', len(blob), 'time', time.time() - t0)
