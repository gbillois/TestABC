// Arbres placés et dimensionnés d'après le modèle numérique de hauteur du LiDAR HD de l'IGN.
// Chaque sommet de houppier détecté devient un arbre : feuillu arrondi ou peuplier colonnaire.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

function blob(detail, sx, sy, sz, ox, oy, oz, seed) {
  const g = new T.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < p.count; i++) {
    const k = .86 + .28 * rnd();
    p.setXYZ(i, p.getX(i) * sx * k + ox, p.getY(i) * sy * k + oy, p.getZ(i) * sz * k + oz);
  }
  return g;
}

// Houppier unitaire (rayon 1, de y=0 à y=1), éclairage d'ambiance plus sombre vers le bas et le cœur.
function crown(detail, columnar) {
  const parts = columnar
    ? [blob(detail, .55, .3, .55, 0, .28, 0, 3), blob(detail, .62, .3, .62, .04, .52, -.03, 5), blob(detail, .45, .24, .45, -.02, .78, .02, 7)]
    : [blob(detail, .78, .5, .78, 0, .45, 0, 11), blob(detail, .52, .38, .52, .42, .48, .1, 13), blob(detail, .5, .36, .5, -.38, .5, -.18, 17),
       blob(detail, .48, .36, .48, .05, .55, .45, 19), blob(detail, .46, .34, .46, -.08, .7, -.1, 23)];
  const g = mergeGeometries(parts.map(p => p.toNonIndexed()));
  const p = g.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), r = Math.hypot(p.getX(i), p.getZ(i));
    const ao = .45 + .55 * Math.min(1, Math.max(0, y)) * (.7 + .3 * Math.min(1, r));
    c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = ao;
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.computeVertexNormals();
  return g;
}

export async function createTrees(data, {low, orthoColor}) {
  const list = await (await fetch(data.url('trees.json'))).json();
  const group = new T.Group();
  group.name = 'arbres';
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: 1, flatShading: false});
  const trunkMat = new T.MeshStandardMaterial({color: 0x4a3f33, roughness: 1});
  const kinds = [0, 1].map(k => list.filter(t => t[4] === k));
  const m = new T.Matrix4(), q = new T.Quaternion(), pos = new T.Vector3(), scl = new T.Vector3(), col = new T.Color();
  const up = new T.Vector3(0, 1, 0);
  let seed = 99;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const trunks = new T.InstancedMesh(new T.CylinderGeometry(.5, .7, 1, 5, 1, true).translate(0, .5, 0), trunkMat, list.length);
  let nt = 0;
  kinds.forEach((items, k) => {
    const mesh = new T.InstancedMesh(crown(low ? 0 : 1, k === 1), mat, items.length);
    items.forEach(([x, z, h, r], i) => {
      const ground = data.heightAt(x, z);
      let base = k === 1 ? .12 * h : Math.min(.45 * h, Math.max(1.5, h - 2.4 * r));
      // En bord de lac, les branches basses vont chercher la lumière au-dessus de l'eau : feuillage jusqu'au sol.
      if (ground < 1.5) base = Math.min(base, .6);
      q.setFromAxisAngle(up, rnd() * Math.PI * 2);
      pos.set(x, ground + base, z);
      scl.set(k === 1 ? Math.max(1.4, r) : r, h - base, k === 1 ? Math.max(1.4, r) : r);
      mesh.setMatrixAt(i, m.compose(pos, q, scl));
      // Teinte prise sur l'orthophoto au sommet de l'arbre, rehaussée (l'ortho est vue d'en haut, à l'ombre en partie).
      orthoColor(x, z, col);
      const l = col.r * .3 + col.g * .59 + col.b * .11;
      col.lerp(new T.Color(.16, .25, .08), l < .02 ? .8 : .35).multiplyScalar((x > 1500 ? .85 : .62) + .22 * rnd()); // la Motte : bois clair au soleil du soir
      mesh.setColorAt(i, col);
      pos.set(x, ground - .3, z);
      scl.set(.12 + .012 * h, base + .6, .12 + .012 * h);
      trunks.setMatrixAt(nt++, m.compose(pos, q, scl));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
  });
  trunks.count = nt;
  trunks.computeBoundingSphere();
  group.add(trunks);
  return group;
}
