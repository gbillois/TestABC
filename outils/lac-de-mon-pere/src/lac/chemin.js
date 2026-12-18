// Le chemin du tour du lac (le propriétaire : « le chemin qui entoure le lac est manquant à plein d'endroits ») : la boucle
// d'OpenStreetMap des promeneurs (promeneurs-osm.js, 4,9 km, © contributeurs OpenStreetMap, ODbL) dessinée en ruban de
// gravillon clair de 3 m, posé sur le relief (5 sommets en travers, un rang tous les 5 m), bords un peu effilés ; sauté
// sur le petit pont de bois (son tablier) et au-dessus de l'eau. surChemin(x, z) dit si un point est sur le chemin
// (l'herbe, les plantes et les arbres l'évitent).
import * as T from 'three';
import {TOUR, PONT} from './promeneurs-osm.js';

function texture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), img = g.createImageData(256, 256);
  let s = 7; const r = () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;
  for (let i = 0; i < 256 * 256; i++) {
    const v = 200 + (r() - .5) * 70, w = r() < .07 ? -60 : r() < .1 ? 25 : 0;
    img.data.set([v + w + 8, v + w, v + w - 14, 255], i * 4);
  }
  g.putImageData(img, 0, 0);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function createChemin(data) {
  const N = TOUR.length / 2, W = 3, cols = 5, pos = [], uv = [], idx = [], pont = new Set(PONT);
  const h = (x, z) => data.heightAt(x, z);
  let rang = 0, v = 0;
  for (let i = 0; i <= N; i++) {
    const k = i % N, x = TOUR[k * 2], z = TOUR[k * 2 + 1];
    const kp = (k + N - 1) % N, kn = (k + 1) % N;
    let tx = TOUR[kn * 2] - TOUR[kp * 2], tz = TOUR[kn * 2 + 1] - TOUR[kp * 2 + 1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
    const coupe = pont.has(k) || h(x, z) < -.25;   // (au ras de l'eau sur la digue nord : on garde le ruban)
    if (coupe) { rang = 0; continue; }
    for (let c = 0; c < cols; c++) {
      const o = (c / (cols - 1) - .5) * W, px = x - tz * o, pz = z + tx * o;
      // (le maillage du relief, plus grossier que heightAt, passait par-dessus le ruban par endroits : +9 cm au milieu)
      pos.push(px, Math.max(h(px, pz), h(px + .8, pz), h(px - .8, pz), h(px, pz + .8), h(px, pz - .8), .02) + .09 - (c === 0 || c === cols - 1 ? .05 : 0), pz);
      uv.push(o / 2, v / 2);
    }
    const base = pos.length / 3 - cols;
    if (rang > 0) for (let c = 0; c < cols - 1; c++) { const a = base - cols + c, b = base + c; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    rang++; v += l / 2;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({map: texture(), color: 0xb9ac94, roughness: .95, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4});
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'chemin-du-lac'; mesh.receiveShadow = true;
  // Recherche rapide : grille de 10 m, segments du chemin qui la traversent
  const G = 10, grille = new Map(), cle = (i, j) => i * 100000 + j;
  for (let k = 0; k < N; k++) {
    const k2 = (k + 1) % N, ax = TOUR[k * 2], az = TOUR[k * 2 + 1], bx = TOUR[k2 * 2], bz = TOUR[k2 * 2 + 1];
    for (let i = Math.floor((Math.min(ax, bx) - 2) / G); i <= Math.floor((Math.max(ax, bx) + 2) / G); i++)
      for (let j = Math.floor((Math.min(az, bz) - 2) / G); j <= Math.floor((Math.max(az, bz) + 2) / G); j++) {
        const c = cle(i, j); if (!grille.has(c)) grille.set(c, []); grille.get(c).push(k);
      }
  }
  const surChemin = (x, z, marge = 0) => {
    const l = grille.get(cle(Math.floor(x / G), Math.floor(z / G)));
    if (!l) return false;
    for (const k of l) {
      const k2 = (k + 1) % N, ax = TOUR[k * 2], az = TOUR[k * 2 + 1], dx = TOUR[k2 * 2] - ax, dz = TOUR[k2 * 2 + 1] - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(x - ax - dx * t, z - az - dz * t) < W / 2 + marge) return true;
    }
    return false;
  };
  return {mesh, surChemin};
}
