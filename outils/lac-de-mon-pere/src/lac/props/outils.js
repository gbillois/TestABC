// Outils communs aux objets de la rive (props.js et ses modules).
import * as T from 'three';

export const deg = Math.PI / 180;
// Direction horizontale d'un cap (0 = nord, 90 = est), dans le repère du jeu (x est, z sud).
export const fwdOf = h => [Math.sin(h * deg), -Math.cos(h * deg)];
// Rotation y d'un objet dont l'axe local x doit pointer vers le cap h.
export const yawOf = h => Math.PI / 2 - h * deg;

// Distance d'un point au segment [[x0, z0], [x1, z1]].
export function segDist(x, z, [[x0, z0], [x1, z1]]) {
  const dx = x1 - x0, dz = z1 - z0;
  const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - x0 - t * dx, z - z0 - t * dz);
}

export function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

export function dayOfYear(month, day) {
  return Math.round((Date.UTC(2001, month, day) - Date.UTC(2001, 0, 1)) / 864e5);
}
export const ramp = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));

// Surface paramétrée (u, v) -> point, en grille, normales lissées ; orientée vers l'extérieur grâce à un point témoin.
// Avec uv, les coordonnées de texture sont (u, v).
export function loft(fn, nu, nv, outside, uv = false) {
  const pos = [], idx = [], tex = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const p = fn(i / nu, j / nv);
    pos.push(p.x, p.y, p.z);
    tex.push(i / nu, j / nv);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(tex, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (outside) {
    const [u, v, dir] = outside;
    const k = Math.round(v * nv) * (nu + 1) + Math.round(u * nu);
    const n = new T.Vector3().fromBufferAttribute(g.attributes.normal, k);
    if (n.dot(dir) < 0) {
      for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
      g.setIndex(idx);
      g.computeVertexNormals();
    }
  }
  return g;
}

// Tube le long d'une suite de points (ouvert), rayon constant.
export function tube(points, r, radial = 6, closed = false, perPoint = 4) {
  const curve = new T.CatmullRomCurve3(points, closed, 'centripetal');
  return new T.TubeGeometry(curve, Math.max(2, points.length * perPoint), r, radial, closed);
}

// Tube droit entre deux points.
export function bar(a, b, r, radial = 8) {
  const d = new T.Vector3().subVectors(b, a);
  const g = new T.CylinderGeometry(r, r, d.length(), radial);
  g.translate(0, d.length() / 2, 0);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
  g.translate(a.x, a.y, a.z);
  return g;
}

// Fusionne des géométries hétérogènes (avec ou sans index, uv) en ne gardant que position et normale.
export function mergeSimple(list) {
  const pos = [], nor = [];
  for (let g of list) {
    if (g.index) g = g.toNonIndexed();
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.push(...g.attributes.position.array);
    nor.push(...g.attributes.normal.array);
  }
  const out = new T.BufferGeometry();
  out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  return out;
}

// Nombre de triangles d'un objet (instances comprises), pour les mesures.
export function triangles(obj) {
  let n = 0;
  obj.traverse(o => {
    if (!o.isMesh || !o.geometry) return;
    const g = o.geometry;
    const t = (g.index ? g.index.count : g.attributes.position.count) / 3;
    n += t * (o.isInstancedMesh ? o.count : g.isInstancedBufferGeometry ? g.instanceCount : 1);
  });
  return Math.round(n);
}

// Masque d'eau sous une coque posée au bord : un disque invisible à la surface du lac (y = 0 du monde), aux dimensions
// de la coque, qui n'écrit que la profondeur et passe juste avant l'eau (transparente) : le lac n'est plus dessiné dans
// le fond d'un bateau tiré sur la grève dont le plancher est sous le niveau de l'eau.
export function waterMask(obj, halfL, halfW) {
  const mask = new T.Mesh(new T.CircleGeometry(.5, 32), new T.MeshBasicMaterial({colorWrite: false, transparent: true, depthWrite: true}));
  mask.rotation.x = -Math.PI / 2;
  mask.scale.set(halfL * 1.75, halfW * 1.6, 1);
  mask.renderOrder = -1;
  mask.name = 'masque-eau';
  obj.updateMatrixWorld(true);
  const inv = new T.Matrix4().copy(obj.matrixWorld).invert();
  // le disque reste horizontal à y = 0 même si la coque est inclinée sur la pente
  const p = new T.Vector3(obj.position.x, .02, obj.position.z).applyMatrix4(inv);
  mask.position.copy(p);
  mask.quaternion.copy(obj.quaternion).invert().multiply(new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0)));
  // sens du grand axe : celui de la coque (x local)
  mask.quaternion.multiply(new T.Quaternion());
  obj.add(mask);
  return mask;
}

export function textTexture(draw, w = 256, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
