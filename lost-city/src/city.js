import * as THREE from 'three';
import { rng, QuadBuffer, smoothstep } from './util.js';
import { pbrMaterial, weather, groundMaterial } from './materials.js';
import { Instancer, xform } from './assets.js';

export const ROAD = 6;        // half width of a street
export const LINE = 10;       // building line (road + pavement)
export const DEPTH = 12;      // townhouse depth
export const EXTENT = 108;    // how far the streets run from the plaza
const FLOOR = 3, PARAPET = 0.9, KIT = 'modular_urban_apartments_facade';

/** GLSL twin of growth(): how overgrown a point of ground is. Kept textually parallel to the JS below. */
export const GROWTH_GLSL = /* glsl */`
  float growth( vec2 p ) {
    float nL = texture2D( uNoise, p * 0.0061 ).r;
    float nM = texture2D( uNoise, p * 0.027 ).g;
    float nS = texture2D( uNoise, p * 0.11 ).b;
    float d = min( abs( p.x ), abs( p.y ) );
    float far = max( abs( p.x ), abs( p.y ) );
    float g = nL * 0.50 + nM * 0.34 + nS * 0.16;
    g += smoothstep( 3.2, 6.2, d ) * 0.10;
    g += smoothstep( 9.6, 10.6, d ) * 0.40;
    g += smoothstep( 50.0, 115.0, far ) * 0.20;
    g -= ( 1.0 - smoothstep( 4.0, 13.0, length( p ) ) ) * 0.25;
    return g;
  }`;

export function makeGrowth(noise) {
  return (x, z) => {
    const nL = noise.sample(x * 0.0061, z * 0.0061, 0), nM = noise.sample(x * 0.027, z * 0.027, 1), nS = noise.sample(x * 0.11, z * 0.11, 2);
    const d = Math.min(Math.abs(x), Math.abs(z)), far = Math.max(Math.abs(x), Math.abs(z));
    let g = nL * 0.5 + nM * 0.34 + nS * 0.16;
    g += smoothstep(3.2, 6.2, d) * 0.10 + smoothstep(9.6, 10.6, d) * 0.40 + smoothstep(50, 115, far) * 0.20;
    g -= (1 - smoothstep(4, 13, Math.hypot(x, z))) * 0.25;
    return g;
  };
}

const WINDOWS = {
  large: { hole: [-2.44, -0.56, 0.5, 2.13], plain: 'window_centered_large_01', ornate: 'window_centered_large_02' },
  small: { hole: [-2.0, -1.0, 0.5, 2.13], plain: 'window_centered_small_01', ornate: 'window_centered_small_02' },
  door: { hole: [-2.38, -0.63, 0.0, 2.56], plain: 'door_centered_large_01', ornate: 'door_centered_large_01' },
};

const SIDES = [
  { name: 'z+', yaw: 0, ox: 0, oz: 1, len: 'w' },
  { name: 'x+', yaw: Math.PI / 2, ox: 1, oz: 1, len: 'd' },
  { name: 'z-', yaw: Math.PI, ox: 1, oz: 0, len: 'w' },
  { name: 'x-', yaw: Math.PI * 1.5, ox: 0, oz: 0, len: 'd' },
];

export function buildCity(ctx) {
  const { scene, bank, lib, noise } = ctx;
  const R = rng(7741);
  const moss = bank.pbr('concrete_moss');
  const mk = (name, tile, o = {}) => weather(pbrMaterial(bank.pbr(name), tile), { mossMap: moss.map, ...o });

  // ------------------------------------------------------------------ ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2), groundMaterial(bank, GROWTH_GLSL));
  ground.receiveShadow = true;
  scene.add(ground);
  ctx.groundMaterial = ground.material;

  // ------------------------------------------------------------------ wall palette
  const palette = [
    mk('brick_wall_006', 2.6, { tint: 0xf2e4da, moss: 0.9 }),
    mk('red_brick_03', 2.2, { tint: 0xe6d6cf, moss: 0.9 }),
    mk('damaged_plaster', 3.4, { tint: 0xfff2e2, moss: 1.0 }),
    mk('peeling_painted_wall', 3.0, { tint: 0xf0d2c0, moss: 0.85 }),
    mk('worn_mossy_plasterwall', 3.2, { tint: 0xe9e2d2, moss: 1.0 }),
    mk('worn_plaster_wall', 3.0, { tint: 0xe2d4bc, moss: 0.9 }),
    mk('brick_wall_006', 2.6, { tint: 0xb9a79c, moss: 1.0, grime: 1.3 }),
    mk('damaged_plaster', 3.4, { tint: 0xc9d2c4, moss: 1.0 }),
  ];
  const walls = palette.map(() => new QuadBuffer());
  const roofBuf = new QuadBuffer(), shellBuf = new QuadBuffer();
  const roofMat = mk('concrete_pavement', 3.0, { tint: 0x9a9488, moss: 1.5, grime: 0.6 });
  const shellMat = new THREE.MeshStandardMaterial({ color: 0x0c0a08, roughness: 1, side: THREE.BackSide, envMapIntensity: 0.1 });
  roofMat.shadowSide = THREE.DoubleSide;
  for (const m of palette) m.shadowSide = THREE.DoubleSide;

  // kit materials: aged paint, dirty reflective glass
  for (const m of lib.materials(KIT)) {
    if (/glass/.test(m.name)) {
      m.transparent = true; m.opacity = 0.42; m.color.set(0x2c3a3c); m.roughness = 0.07; m.metalness = 0.0; m.envMapIntensity = 1.6;
      m.depthWrite = false; m.userData.noShadow = true; m.map = null; m.normalMap = null; m.roughnessMap = null; m.metalnessMap = null;
    } else { m.envMapIntensity = 0.9; }
  }
  const kit = new Instancer(72), glass = new Instancer(72);
  const isGlass = (p) => /glass/.test(p.name), notGlass = (p) => !/glass/.test(p.name);
  const P = (n) => lib.parts(KIT, n);

  const buildings = [];       // { x0, x1, z0, z1, h, sides: [...] } used for collision, ivy, props
  const facades = [];         // { o, r, n, len, h, kind, b }

  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const UP = V(0, 1, 0);

  function addBuilding(x0, x1, z0, z1, floors, fronts) {
    const w = x1 - x0, d = z1 - z0, H = floors * FLOOR, top = H + PARAPET;
    const pal = R.int(0, palette.length - 1), buf = walls[pal];
    const style = R.pick(['large', 'small', 'mixed', 'mixed']);
    const decay = R.range(0.25, 0.75);
    const uOff = R.range(0, 40), vOff = R.range(0, 10);
    const b = { x0, x1, z0, z1, h: top, floors, pal };
    buildings.push(b);

    for (const s of SIDES) {
      const o = V(s.ox ? x1 : x0, 0, s.oz ? z1 : z0);
      const r = V(Math.cos(s.yaw), 0, -Math.sin(s.yaw)), n = V(Math.sin(s.yaw), 0, Math.cos(s.yaw));
      const len = s.len === 'w' ? w : d, bays = Math.round(len / 3);
      const front = fronts.includes(s.name);
      const at = (X, Y) => V(o.x + r.x * X, Y, o.z + r.z * X);
      const wall = (X, Y, ww, hh) => { if (ww > 1e-3 && hh > 1e-3) buf.quad(at(X, Y), r.clone().multiplyScalar(ww), V(0, hh, 0), n, uOff + X, vOff + Y, ww, hh); };
      facades.push({ o, r, n, len, h: top, front, b, yaw: s.yaw });

      if (!front) {
        // party / rear wall: mostly blind, a few bare openings
        for (let i = 0; i < bays; i++) for (let f = 0; f < floors; f++) {
          if (R.chance(0.16) && f > 0) {
            const [hx0, hx1, hy0, hy1] = WINDOWS.small.hole; const X0 = (i + 1) * 3 + hx0, X1 = (i + 1) * 3 + hx1, Y = f * FLOOR;
            wall(i * 3, Y, 3, hy0); wall(i * 3, Y + hy1, 3, FLOOR - hy1); wall(i * 3, Y + hy0, X0 - i * 3, hy1 - hy0); wall(X1, Y + hy0, (i + 1) * 3 - X1, hy1 - hy0);
            reveal(buf, at, r, n, X0, X1, Y + hy0, Y + hy1, uOff, vOff);
          } else wall(i * 3, f * FLOOR, 3, FLOOR);
        }
        wall(0, H, len, PARAPET);
        continue;
      }

      const doorBay = Math.floor(bays / 2);
      for (let f = 0; f < floors; f++) for (let i = 0; i < bays; i++) {
        let type = style === 'mixed' ? (i % 2 ? 'small' : 'large') : style;
        if (f === 0) type = i === doorBay ? 'door' : 'large';
        const def = WINDOWS[type];
        const [hx0, hx1, hy0, hy1] = def.hole;
        const X0 = (i + 1) * 3 + hx0, X1 = (i + 1) * 3 + hx1, Y = f * FLOOR;
        wall(i * 3, Y, 3, hy0); wall(i * 3, Y + hy1, 3, FLOOR - hy1); wall(i * 3, Y + hy0, X0 - i * 3, hy1 - hy0); wall(X1, Y + hy0, (i + 1) * 3 - X1, hy1 - hy0);
        reveal(buf, at, r, n, X0, X1, Y + hy0, Y + hy1, uOff, vOff);
        const state = R();
        if (state > decay * 0.35) {
          const m = xform(o.x + r.x * (i + 1) * 3, Y, o.z + r.z * (i + 1) * 3, s.yaw);
          const parts = P(f >= 1 && f <= 2 && type !== 'door' ? def.ornate : def.plain);
          kit.add(parts, m, notGlass);
          if (state > decay) glass.add(parts, m, isGlass);
        }
      }
      wall(0, H, len, PARAPET);
      for (let i = 0; i < bays; i++) {
        const bx = o.x + r.x * (i + 1) * 3, bz = o.z + r.z * (i + 1) * 3;
        kit.add(P('crown_standard_standard_01'), xform(bx, top - 0.75, bz, s.yaw));
        kit.add(P('cornice_standard_standard_01'), xform(bx, FLOOR - 0.1, bz, s.yaw));
        kit.add(P('dado_standard_standard_01'), xform(bx, 0, bz, s.yaw));
      }
    }

    // parapet thickness, roof, dark interior shell
    const t = 0.3;
    const cap = (ox, oz, ax, az, bx, bz, l) => buf.quad(V(ox, top, oz), V(ax, 0, az).multiplyScalar(l), V(bx, 0, bz).multiplyScalar(t), UP, uOff, vOff, l, t);
    cap(x0, z1, 1, 0, 0, -1, w); cap(x1, z0, -1, 0, 0, 1, w); cap(x1, z1, 0, -1, -1, 0, d); cap(x0, z0, 0, 1, 1, 0, d);
    const inner = (ox, oz, ax, az, nx, nz, l) => buf.quad(V(ox, H, oz), V(ax, 0, az).multiplyScalar(l), V(0, PARAPET, 0), V(nx, 0, nz), uOff, vOff, l, PARAPET);
    inner(x1 - t, z1 - t, -1, 0, 0, -1, w - 2 * t); inner(x0 + t, z0 + t, 1, 0, 0, 1, w - 2 * t); inner(x0 + t, z1 - t, 0, -1, 1, 0, d - 2 * t); inner(x1 - t, z0 + t, 0, 1, -1, 0, d - 2 * t);
    roofBuf.quad(V(x0, H, z1), V(w, 0, 0), V(0, 0, -d), UP, x0, z0, w, d);
    const sb = new THREE.BoxGeometry(w - 0.6, H - 0.02, d - 0.6).translate((x0 + x1) / 2, H / 2, (z0 + z1) / 2);
    shells.push(sb);
    return b;
  }
  const shells = [];

  function reveal(buf, at, r, n, X0, X1, Y0, Y1, uOff, vOff) {
    const dp = 0.3, back = n.clone().multiplyScalar(-dp), hh = Y1 - Y0, ww = X1 - X0;
    buf.quad(at(X0, Y0), back, V(0, hh, 0), r, uOff + X0, vOff + Y0, dp, hh);
    buf.quad(at(X1, Y0), V(0, hh, 0), back, r.clone().negate(), uOff + X1, vOff + Y0, dp, hh);
    if (Y0 > 0.01) buf.quad(at(X0, Y0), r.clone().multiplyScalar(ww), back, UP, uOff + X0, vOff + Y0, ww, dp);
    buf.quad(at(X0, Y1), back, r.clone().multiplyScalar(ww), V(0, -1, 0), uOff + X0, vOff + Y1, dp, ww);
  }

  // ------------------------------------------------------------------ street rows
  const lots = [];   // empty lots between houses (trees, rubble)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    // houses facing the avenue (which runs along z)
    let z = LINE, first = true;
    while (z < EXTENT - 6) {
      if (!first && R.chance(0.16)) { const gap = 3 * R.int(2, 4); lots.push({ x: sx * (LINE + DEPTH / 2), z: sz * (z + gap / 2), w: DEPTH, d: gap }); z += gap; continue; }
      const w = 3 * R.int(3, 6); if (z + w > EXTENT) break;
      const floors = R.int(4, 8);
      const xa = sx > 0 ? LINE : -LINE - DEPTH, za = sz > 0 ? z : -z - w;
      const fronts = [sx > 0 ? 'x-' : 'x+']; if (first) fronts.push(sz > 0 ? 'z-' : 'z+');
      addBuilding(xa, xa + DEPTH, za, za + w, floors, fronts);
      z += w; first = false;
    }
    // houses facing the cross street (along x)
    let x = LINE + DEPTH;
    while (x < EXTENT - 14) {
      if (R.chance(0.2)) { const gap = 3 * R.int(2, 4); lots.push({ x: sx * (x + gap / 2), z: sz * (LINE + DEPTH / 2), w: gap, d: DEPTH }); x += gap; continue; }
      const w = 3 * R.int(3, 6); if (x + w > EXTENT - 6) break;
      const floors = R.int(3, 7);
      const xa = sx > 0 ? x : -x - w, za = sz > 0 ? LINE : -LINE - DEPTH;
      addBuilding(xa, xa + w, za, za + DEPTH, floors, [sz > 0 ? 'z-' : 'z+']);
      x += w;
    }
  }

  walls.forEach((buf, i) => { if (buf.empty) return; const m = new THREE.Mesh(buf.build(), palette[i]); m.castShadow = m.receiveShadow = true; scene.add(m); });
  const roof = new THREE.Mesh(roofBuf.build(), roofMat); roof.castShadow = roof.receiveShadow = true; scene.add(roof);
  for (const g of shells) { const m = new THREE.Mesh(g, shellMat); m.receiveShadow = true; scene.add(m); }
  kit.build(scene, { tag: 'kit' });
  glass.build(scene, { castShadow: false, tag: 'glass' });

  // ------------------------------------------------------------------ pavements and kerbs
  const paveMat = mk('concrete_pavement', 1, { tint: 0xd8d2c6, moss: 0.8, grime: 0.4 });
  const slab = new THREE.BoxGeometry(2, 0.16, 2);
  const slabs = [];
  const growth = ctx.growth;
  const addSlab = (x, z) => {
    if (R.chance(0.05) || growth(x, z) > 0.86 + R() * 0.2) return;
    const heave = Math.max(0, growth(x, z) - 0.6);
    slabs.push(xform(x, 0.085 + R.range(-0.02, 0.02) + heave * 0.08, z, R.int(0, 3) * Math.PI / 2, 1, R.range(-1, 1) * (0.012 + heave * 0.12), R.range(-1, 1) * (0.012 + heave * 0.12)));
  };
  for (let t = ROAD + 1; t < EXTENT; t += 2) for (const s of [-1, 1]) for (const e of [-1, 1]) for (const row of [7, 9]) {
    addSlab(e * row, s * t);
    if (t >= LINE) addSlab(s * t, e * row);
  }
  const slabMesh = new THREE.InstancedMesh(slab, paveMat, slabs.length);
  slabs.forEach((m, i) => slabMesh.setMatrixAt(i, m)); slabMesh.castShadow = slabMesh.receiveShadow = true; slabMesh.computeBoundingSphere(); scene.add(slabMesh);

  const kerbMat = mk('concrete_wall_008', 1, { tint: 0xbdb7aa, moss: 1.0 });
  const kerbGeo = new THREE.BoxGeometry(0.22, 0.24, 2), kerbs = [];
  for (let t = ROAD; t < EXTENT; t += 2) for (const s of [-1, 1]) for (const e of [-1, 1]) {
    if (!R.chance(0.06)) kerbs.push(xform(e * (ROAD - 0.05), 0.09 + R.range(-0.02, 0.02), s * (t + 1), R.range(-0.02, 0.02), 1, R.range(-0.03, 0.03)));
    if (!R.chance(0.06)) kerbs.push(xform(s * (t + 1), 0.09 + R.range(-0.02, 0.02), e * (ROAD - 0.05), Math.PI / 2 + R.range(-0.02, 0.02), 1, R.range(-0.03, 0.03)));
  }
  const kerbMesh = new THREE.InstancedMesh(kerbGeo, kerbMat, kerbs.length);
  kerbs.forEach((m, i) => kerbMesh.setMatrixAt(i, m)); kerbMesh.castShadow = kerbMesh.receiveShadow = true; kerbMesh.computeBoundingSphere(); scene.add(kerbMesh);

  // ------------------------------------------------------------------ plaza basin and plinth
  const stoneMat = mk('mossy_cobblestone', 1.6, { tint: 0xd9d4c8, moss: 1.0 });
  const rim = new THREE.LatheGeometry([[6.2, 0], [6.2, 0.5], [6.28, 0.62], [6.95, 0.62], [7.05, 0.5], [7.05, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 72);
  metreUV(rim, 44, 1);
  const rimMesh = new THREE.Mesh(rim, stoneMat); rimMesh.castShadow = rimMesh.receiveShadow = true; scene.add(rimMesh);
  const plinthMat = mk('concrete_wall_008', 2.2, { tint: 0xcfc8ba, moss: 1.2, grime: 1.2 });
  const plinth = new THREE.LatheGeometry([[0, 0], [2.3, 0], [2.3, 0.35], [1.9, 0.5], [1.75, 0.6], [1.75, 2.1], [1.95, 2.25], [1.95, 2.45], [0, 2.45]].map(([x, y]) => new THREE.Vector2(x, y)), 8);
  metreUV(plinth, 12, 1); plinth.rotateY(Math.PI / 8);
  const plinthMesh = new THREE.Mesh(plinth, plinthMat); plinthMesh.castShadow = plinthMesh.receiveShadow = true; scene.add(plinthMesh);

  // ------------------------------------------------------------------ distant towers
  const towerMat = mk('concrete_wall_008', 3.4, { tint: 0xb9b3a6, moss: 0.55, grime: 1.4, windows: true });
  const towerBuf = new QuadBuffer();
  const boneMat = mk('concrete_wall_008', 1, { tint: 0x9d978a, moss: 0.5, grime: 1.2 });
  const bones = [];
  const towers = [];
  const blocked = (x, z, hw, hd) => {
    if (Math.abs(x) - hw < LINE + DEPTH + 5 && Math.abs(z) - hd < EXTENT + 6) return true;
    if (Math.abs(z) - hd < LINE + DEPTH + 5 && Math.abs(x) - hw < EXTENT + 6) return true;
    if (z < -100 && Math.abs(x - (-z) * 0.13) < 58) return true;     // keep the sunlit vista open
    for (const t of towers) if (Math.abs(x - t.x) < hw + t.hw + 5 && Math.abs(z - t.z) < hd + t.hd + 5) return true;
    return false;
  };
  for (let tries = 0; tries < 900 && towers.length < 58; tries++) {
    const x = R.range(-290, 290), z = R.range(-300, 300), hw = R.range(8, 17), hd = R.range(8, 17);
    if (blocked(x, z, hw, hd)) continue;
    const dist = Math.hypot(x, z);
    const h = Math.round(R.range(26, 60) + smoothstep(40, 240, dist) * R.range(10, 85));
    towers.push({ x, z, hw, hd, h });
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(R.chance(0.2) ? R.range(-0.045, 0.045) : 0, R.range(-0.25, 0.25), R.chance(0.2) ? R.range(-0.045, 0.045) : 0)).setPosition(x, -1, z);
    const tb = new QuadBuffer();
    boxQuads(tb, -hw, hw, 0, h, -hd, hd);
    let cw = hw, cd = hd, ch = h;
    if (R.chance(0.55)) { const k = R.range(0.5, 0.8), th = R.range(8, 26); boxQuads(tb, -hw * k, hw * k, h, h + th, -hd * k, hd * k); cw = hw * k; cd = hd * k; ch = h + th; }
    append(towerBuf, tb, m);
    // skeletal ruined crown: bare slabs and columns
    const crown = R.int(2, 6);
    for (let f = 0; f < crown; f++) {
      const y = ch + f * 3.4 + 3.4, keep = 1 - f / (crown + 1) * R.range(0.5, 1.1);
      const sw = cw * Math.max(0.25, keep), sd = cd * Math.max(0.3, keep * R.range(0.7, 1));
      const ox = (cw - sw) * R.pick([-1, 1]), oz = (cd - sd) * R.pick([-1, 1]);
      bones.push(m.clone().multiply(xform(ox, y, oz, 0, new THREE.Vector3(sw * 2, 0.34, sd * 2), R.range(-0.02, 0.02), R.range(-0.02, 0.02))));
      for (let cx = -sw + 0.6; cx <= sw - 0.5; cx += 5.2) for (let cz = -sd + 0.6; cz <= sd - 0.5; cz += 5.2) {
        bones.push(m.clone().multiply(xform(ox + cx, y - 1.7, oz + cz, 0, new THREE.Vector3(0.55, 3.4, 0.55))));
      }
    }
  }
  const towerMesh = new THREE.Mesh(towerBuf.build(), towerMat); towerMesh.castShadow = false; towerMesh.receiveShadow = false; scene.add(towerMesh);
  const boneMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), boneMat, bones.length);
  bones.forEach((m, i) => boneMesh.setMatrixAt(i, m)); boneMesh.computeBoundingSphere(); scene.add(boneMesh);

  return { buildings, facades, lots, towers };
}

function boxQuads(buf, x0, x1, y0, y1, z0, z1) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), w = x1 - x0, h = y1 - y0, d = z1 - z0;
  buf.quad(V(x0, y0, z1), V(w, 0, 0), V(0, h, 0), V(0, 0, 1), 0, y0, w, h);
  buf.quad(V(x1, y0, z1), V(0, 0, -d), V(0, h, 0), V(1, 0, 0), w, y0, d, h);
  buf.quad(V(x1, y0, z0), V(-w, 0, 0), V(0, h, 0), V(0, 0, -1), w + d, y0, w, h);
  buf.quad(V(x0, y0, z0), V(0, 0, d), V(0, h, 0), V(-1, 0, 0), 2 * w + d, y0, d, h);
  buf.quad(V(x0, y1, z1), V(w, 0, 0), V(0, 0, -d), V(0, 1, 0), 0, 0, w, d);
}

function append(dst, src, m) {
  const base = dst.p.length / 3, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m);
  for (let i = 0; i < src.p.length; i += 3) { v.set(src.p[i], src.p[i + 1], src.p[i + 2]).applyMatrix4(m); dst.p.push(v.x, v.y, v.z); }
  for (let i = 0; i < src.n.length; i += 3) { v.set(src.n[i], src.n[i + 1], src.n[i + 2]).applyMatrix3(nm).normalize(); dst.n.push(v.x, v.y, v.z); }
  for (const u of src.uv) dst.uv.push(u);
  for (const i of src.idx) dst.idx.push(i + base);
}

/** Rewrite lathe UVs so that one unit is roughly one metre. */
function metreUV(geo, around, scale) {
  const uv = geo.attributes.uv, pos = geo.attributes.position;
  let run = 0, lastU = -1, px = 0, py = 0;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i), r = Math.hypot(pos.getX(i), pos.getZ(i)), y = pos.getY(i);
    if (u !== lastU) { run = 0; lastU = u; } else run += Math.hypot(r - px, y - py);
    px = r; py = y;
    uv.setXY(i, u * around * scale, run * scale);
  }
  uv.needsUpdate = true;
}
