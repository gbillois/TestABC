// Où l'on peut marcher, et à quelle hauteur :
//  - surfaceAt(x, z) : la hauteur des surfaces de la rue refaite (chaussée, trottoirs, bordures, allées, marches),
//    au-dessus du relief IGN (sinon les pieds du personnage s'enfonçaient dans l'enrobé) ;
//  - inBuilding(x, z) : le point est dans l'emprise d'un bâtiment (BD TOPO), avec 30 cm de marge (on ne traverse plus
//    les murs).
import * as T from 'three';
import {dansLudolac} from './ludolac-modele.js';
import {dansPlage} from './plage-modele.js';

// Faces presque horizontales des objets, rastérisées en cases de 20 cm : la plus haute, à moins de 45 cm au-dessus du
// relief (les toits, les dessus de muret et de bac ne comptent pas).
export function surfaceMap(objects, data) {
  const cell = .2, tris = [];
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
  for (const root of objects) {
    root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || !o.geometry?.attributes.position || o.isInstancedMesh) return;
      if (o.parent?.userData.horsSol) return;
      const p = o.geometry.attributes.position, idx = o.geometry.index, n = idx ? idx.count : p.count;
      for (let k = 0; k + 2 < n; k += 3) {
        a.fromBufferAttribute(p, idx ? idx.getX(k) : k).applyMatrix4(o.matrixWorld);
        b.fromBufferAttribute(p, idx ? idx.getX(k + 1) : k + 1).applyMatrix4(o.matrixWorld);
        c.fromBufferAttribute(p, idx ? idx.getX(k + 2) : k + 2).applyMatrix4(o.matrixWorld);
        e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);
        const len = e1.length();
        if (len < 1e-6 || Math.abs(e1.y) / len < .85) continue;
        const ym = (a.y + b.y + c.y) / 3, g = data.heightAt((a.x + b.x + c.x) / 3, (a.z + b.z + c.z) / 3);
        if (ym > g + .45 || ym < g - .6) continue;
        tris.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
        x0 = Math.min(x0, a.x, b.x, c.x); x1 = Math.max(x1, a.x, b.x, c.x);
        z0 = Math.min(z0, a.z, b.z, c.z); z1 = Math.max(z1, a.z, b.z, c.z);
      }
    });
  }
  if (!tris.length) return () => -Infinity;
  const W = Math.ceil((x1 - x0) / cell) + 1, H = Math.ceil((z1 - z0) / cell) + 1;
  if (W * H > 3e7) return () => -Infinity;
  const m = new Float32Array(W * H).fill(-Infinity);
  for (let t = 0; t < tris.length; t += 9) {
    const [ax, ay, az, bx, by, bz, cx, cy, cz] = tris.slice(t, t + 9);
    const i0 = Math.floor((Math.min(ax, bx, cx) - x0) / cell), i1 = Math.ceil((Math.max(ax, bx, cx) - x0) / cell);
    const j0 = Math.floor((Math.min(az, bz, cz) - z0) / cell), j1 = Math.ceil((Math.max(az, bz, cz) - z0) / cell);
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) continue;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = x0 + (i + .5) * cell, pz = z0 + (j + .5) * cell;
      const l1 = ((bz - cz) * (px - cx) + (cx - bx) * (pz - cz)) / d, l2 = ((cz - az) * (px - cx) + (ax - cx) * (pz - cz)) / d, l3 = 1 - l1 - l2;
      if (l1 < -.05 || l2 < -.05 || l3 < -.05) continue;
      const y = l1 * ay + l2 * by + l3 * cy, k = i + j * W;
      if (y > m[k]) m[k] = y;
    }
  }
  return (x, z) => {
    const i = Math.floor((x - x0) / cell), j = Math.floor((z - z0) / cell);
    return i >= 0 && j >= 0 && i < W && j < H ? m[i + j * W] : -Infinity;
  };
}

// Emprises des bâtiments, rangées dans une grille de 16 m.
export function buildingMap(data, margin = .3) {
  const grid = new Map(), G = 16, key = (i, j) => i + ',' + j;
  for (const b of data.buildings) {
    const r = b.r;
    if (!r || r.length < 3) continue;
    { const cx = r.reduce((a, p) => a + p[0], 0) / r.length, cz = r.reduce((a, p) => a + p[1], 0) / r.length; if (dansLudolac(cx, cz, 3) || dansPlage(cx, cz, 3)) continue; }
    let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
    for (const [x, z] of r) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    const e = {r, x0: x0 - margin, x1: x1 + margin, z0: z0 - margin, z1: z1 + margin};
    for (let i = Math.floor(e.x0 / G); i <= Math.floor(e.x1 / G); i++) for (let j = Math.floor(e.z0 / G); j <= Math.floor(e.z1 / G); j++) {
      const k = key(i, j); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(e);
    }
  }
  const inside = (x, z, r) => {
    let c = false;
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [xi, zi] = r[i], [xj, zj] = r[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
    }
    return c;
  };
  return (x, z) => {
    const list = grid.get(key(Math.floor(x / G), Math.floor(z / G)));
    if (!list) return false;
    for (const e of list) {
      if (x < e.x0 || x > e.x1 || z < e.z0 || z > e.z1) continue;
      // marge : le point lui-même ou l'un de ses quatre voisins à la distance de la marge
      for (const [dx, dz] of [[0, 0], [margin, 0], [-margin, 0], [0, margin], [0, -margin]]) if (inside(x + dx, z + dz, e.r)) return true;
    }
    return false;
  };
}
