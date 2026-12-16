// Outils de sculpture des oiseaux, tout en code : volumes par champs de distance (ellipsoïdes, cônes arrondis,
// fondus doux), maillés par « surface nets » puis recollés à la surface ; pièces fines (becs, pattes, yeux,
// plumes) en lofts de sections superelliptiques. Chaque sommet porte sa couleur, son motif de plumes, son
// occlusion ambiante (mesurée dans le champ) et son poids d'animation (tête, queue).
//
// Repère d'un oiseau : x vers l'avant, y vers le haut, z vers sa gauche ; y = 0 à la ligne de flottaison
// pour les nageurs, au sol pour les échassiers.
import * as T from 'three';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mix = (a, b, t) => a + (b - a) * t;
const lin = hex => { const c = new T.Color(hex); return [c.r, c.g, c.b]; };
export const col = hex => lin(hex);
export const mixc = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

// ---- primitives (distance signée, en mètres)
// Ellipsoïde de centre c, demi-axes r, tourné de rz (le nez monte si rz > 0) puis ry (le nez part vers +z si ry > 0).
// mirror : symétrique par rapport au plan z = 0 (une paire d'ailes, de joues).
export function E(c, r, {rz = 0, ry = 0, mirror = false} = {}) {
  const cz = Math.cos(rz), sz = Math.sin(rz), cy = Math.cos(ry), sy = Math.sin(ry);
  return (x, y, z) => {
    if (mirror) z = Math.abs(z);
    let dx = x - c[0], dy = y - c[1], dz = z - c[2];
    // rotation inverse autour de y puis de z
    const lx0 = dx * cy + dz * sy, lz = -dx * sy + dz * cy;
    const lx = lx0 * cz + dy * sz, ly = -lx0 * sz + dy * cz;
    const ax = lx / r[0], ay = ly / r[1], az = lz / r[2];
    const k0 = Math.sqrt(ax * ax + ay * ay + az * az);
    const bx = lx / (r[0] * r[0]), by = ly / (r[1] * r[1]), bz = lz / (r[2] * r[2]);
    const k1 = Math.sqrt(bx * bx + by * by + bz * bz) || 1e-9;
    return k0 * (k0 - 1) / k1;
  };
}
// Cône arrondi de a (rayon ra) à b (rayon rb) (Inigo Quilez).
export function RC(a, b, ra, rb, {mirror = false} = {}) {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const l2 = bax * bax + bay * bay + baz * baz, rr = ra - rb, a2 = l2 - rr * rr, il2 = 1 / l2;
  return (x, y, z) => {
    if (mirror) z = Math.abs(z);
    const px = x - a[0], py = y - a[1], pz = z - a[2];
    const yy = px * bax + py * bay + pz * baz, zz = yy - l2;
    const qx = px * l2 - bax * yy, qy = py * l2 - bay * yy, qz = pz * l2 - baz * yy;
    const x2 = qx * qx + qy * qy + qz * qz, y2 = yy * yy * l2, z2 = zz * zz * l2;
    const k = Math.sign(rr) * rr * rr * x2;
    if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - rb;
    if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - ra;
    return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - ra;
  };
}
// Un cou : une courbe lisse (Catmull-Rom) par les points [x, y, z, r], découpée en petits cônes arrondis bout à bout,
// le rayon interpolé : un tube sans perles aux jointures.
export function chain(pts, k = 0, n = 28) {
  const curve = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), false, 'centripetal');
  const rad = u => { const f = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), t = f - i, s = t * t * (3 - 2 * t); return pts[i][3] + (pts[i + 1][3] - pts[i][3]) * s; };
  const P = Array.from({length: n + 1}, (_, i) => { const u = i / n, c = curve.getPoint(u); return [c.x, c.y, c.z, rad(u)]; });
  const parts = [];
  for (let i = 0; i < n; i++) parts.push(RC(P[i], P[i + 1], P[i][3], P[i + 1][3]));
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of P) for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], p[j] - p[3]); hi[j] = Math.max(hi[j], p[j] + p[3]); }
  return (x, y, z) => {
    // hors de la boîte du cou : une borne suffit (la distance à la boîte)
    const bx = Math.max(lo[0] - x, 0, x - hi[0]), by = Math.max(lo[1] - y, 0, y - hi[1]), bz = Math.max(lo[2] - z, 0, z - hi[2]);
    const bd = Math.hypot(bx, by, bz);
    if (bd > .05) return bd;
    let d = parts[0](x, y, z); for (let i = 1; i < n; i++) d = smin(d, parts[i](x, y, z), k); return d;
  };
}
export function smin(a, b, k) {
  if (k <= 0) return Math.min(a, b);
  const h = clamp(.5 + .5 * (b - a) / k);
  return mix(b, a, h) - k * h * (1 - h);
}

// Un modèle : des pièces nommées réunies par fondus doux, dans l'ordre.
export class Sculpt {
  // k : échelle de tout le modèle (on dessine à une taille, on le met à la taille mesurée)
  constructor(k = 1) { this.parts = []; this.k = k; }
  add(name, f, k = 0) { this.parts.push({name, f, k}); return this; }
  sub(name, f, k = 0) { this.parts.push({name, f, k, sub: true}); return this; }
  d(x, y, z) {
    const k = this.k; x /= k; y /= k; z /= k;
    let d = 1e9;
    for (const p of this.parts) {
      const v = p.f(x, y, z);
      if (p.sub) d = -smin(-d, v, p.k);   // creux (narines, gorge)
      else d = smin(d, v, p.k);
    }
    return d * k;
  }
  // le champ réduit à quelques pièces (pour mesurer le corps sans le cou ni les pattes)
  only(names) {
    const sub = new Sculpt(this.k); sub.parts = this.parts.filter(p => names.includes(p.name));
    return (x, y, z) => sub.d(x, y, z);
  }
  // les deux pièces les plus proches et leurs distances (pour fondre la peinture d'une pièce à l'autre)
  nearest2(x, y, z) {
    x /= this.k; y /= this.k; z /= this.k;
    let a = null, da = 1e9, b = null, db = 1e9;
    for (const p of this.parts) {
      if (p.sub) continue;
      const v = p.f(x, y, z);
      if (v < da) { b = a; db = da; a = p.name; da = v; } else if (v < db) { b = p.name; db = v; }
    }
    return [a, da, b, db];
  }
  // la pièce la plus proche (pour la peinture)
  nearest(x, y, z) {
    x /= this.k; y /= this.k; z /= this.k;
    let best = null, bd = 1e9;
    for (const p of this.parts) { if (p.sub) continue; const v = p.f(x, y, z); if (v < bd) { bd = v; best = p.name; } }
    return best;
  }
}

// ---- maillage « surface nets » du champ dans la boîte, pas h ; projeté sur la surface (deux pas de Newton).
const CORNERS = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
export function surfaceNets(sdf, box, h, {clipY = -1e9} = {}) {
  const [x0, y0, z0, x1, y1, z1] = box;
  const nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1;
  const F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = sdf(x0 + i * h, y0 + j * h, z0 + k * h);
  const V = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1), cid = (i, j, k) => i + (nx - 1) * (j + (ny - 1) * k);
  const pos = [];
  const v = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let mask = 0;
    for (let c = 0; c < 8; c++) { const [a, b, e] = CORNERS[c]; v[c] = F[id(i + a, j + b, k + e)]; if (v[c] < 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of EDGES) {
      if ((v[a] < 0) === (v[b] < 0)) continue;
      const t = v[a] / (v[a] - v[b]), A = CORNERS[a], B = CORNERS[b];
      sx += A[0] + (B[0] - A[0]) * t; sy += A[1] + (B[1] - A[1]) * t; sz += A[2] + (B[2] - A[2]) * t; n++;
    }
    V[cid(i, j, k)] = pos.length / 3;
    pos.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
  }
  // recoller les sommets à la surface
  const e = h * .25;
  const grad = (x, y, z) => {
    const gx = sdf(x + e, y, z) - sdf(x - e, y, z), gy = sdf(x, y + e, z) - sdf(x, y - e, z), gz = sdf(x, y, z + e) - sdf(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l];
  };
  const nrm = new Float32Array(pos.length);
  for (let p = 0; p < pos.length; p += 3) {
    let x = pos[p], y = pos[p + 1], z = pos[p + 2];
    for (let it = 0; it < 3; it++) { const d = sdf(x, y, z), g = grad(x, y, z); const s = clamp(d, -h, h); x -= g[0] * s; y -= g[1] * s; z -= g[2] * s; }
    pos[p] = x; pos[p + 1] = y; pos[p + 2] = z;
    const g = grad(x, y, z); nrm[p] = g[0]; nrm[p + 1] = g[1]; nrm[p + 2] = g[2];
  }
  const idx = [];
  const quad = (a, b, c, d, flip) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return;
    if (pos[a * 3 + 1] < clipY && pos[b * 3 + 1] < clipY && pos[c * 3 + 1] < clipY && pos[d * 3 + 1] < clipY) return;
    if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d);
  };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const s0 = F[id(i, j, k)] < 0, s1 = F[id(i + 1, j, k)] < 0; if (s0 === s1) continue;     // arête selon x
    quad(V[cid(i, j - 1, k - 1)], V[cid(i, j, k - 1)], V[cid(i, j, k)], V[cid(i, j - 1, k)], !s0);
  }
  for (let k = 1; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s0 = F[id(i, j, k)] < 0, s1 = F[id(i, j + 1, k)] < 0; if (s0 === s1) continue;     // arête selon y
    quad(V[cid(i - 1, j, k - 1)], V[cid(i - 1, j, k)], V[cid(i, j, k)], V[cid(i, j, k - 1)], !s0);
  }
  for (let k = 0; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s0 = F[id(i, j, k)] < 0, s1 = F[id(i, j, k + 1)] < 0; if (s0 === s1) continue;     // arête selon z
    quad(V[cid(i - 1, j - 1, k)], V[cid(i, j - 1, k)], V[cid(i, j, k)], V[cid(i - 1, j, k)], !s0);
  }
  // orientation : chaque triangle tourné vers l'extérieur du champ
  for (let t = 0; t < idx.length; t += 3) {
    const a = idx[t] * 3, b = idx[t + 1] * 3, c = idx[t + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx;
    if (cx * (nrm[a] + nrm[b] + nrm[c]) + cy * (nrm[a + 1] + nrm[b + 1] + nrm[c + 1]) + cz * (nrm[a + 2] + nrm[b + 2] + nrm[c + 2]) < 0) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; }
  }
  return {pos, nrm: Array.from(nrm), idx};
}

// Occlusion ambiante mesurée dans le champ (quelques pas le long de la normale).
export function ambientOcclusion(sdf, x, y, z, n, s, k = .85) {
  let occ = 0, w = 1;
  for (let i = 1; i <= 5; i++) { const t = i * s; occ += w * Math.max(0, t - sdf(x + n[0] * t, y + n[1] * t, z + n[2] * t)) / t; w *= .6; }
  return clamp(1 - k * occ, .25, 1);
}

// Bruit de valeur 3D (pour casser le contour lisse : les plumes qui dépassent un peu).
const hash3 = (i, j, k) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1440662683); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export function noise3(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = x - i, v = y - j, w = z - k;
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v), sw = w * w * (3 - 2 * w);
  const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(hash3(i, j, k), hash3(i + 1, j, k), su), l(hash3(i, j + 1, k), hash3(i + 1, j + 1, k), su), sv),
    l(l(hash3(i, j, k + 1), hash3(i + 1, j, k + 1), su), l(hash3(i, j + 1, k + 1), hash3(i + 1, j + 1, k + 1), su), sv), sw);
}

// Une plume posée sur le corps (rémige, tertiaire, scapulaire) : son chemin [x, z] vu de dessus est projeté sur la
// surface (cherchée d'en haut), soulevé de lift(t) ; au-delà du corps la plume prolonge sa pente. Section aplatie :
// demi-largeur w(t), épaisseur e ; tilt relève le bord extérieur (les plumes se chevauchent en tuiles).
export function featherGeo(sdf, path, {w, e = .0012, lift = () => .001, n = 18, nA = 10, tilt = 0, yMax = 3}) {
  const curve = new T.CatmullRomCurve3(path.map(p => new T.Vector3(p[0], 0, p[1])));
  const pts = [];
  let last = null, slope = 0;
  for (let i = 0; i <= n; i++) {
    const c = curve.getPointAt(i / n);
    const hit = surfaceAlong(sdf, [c.x, yMax, c.z], [0, -1, 0], yMax + 1);
    let y = hit[1];
    const on = sdf(hit[0], hit[1], hit[2]) < .002 && y > -1;
    // au-delà du corps : la hauteur donnée par le chemin ([x, z, y] : la pointe posée sur la queue), sinon la pente prolongée
    const fin = path[path.length - 1];
    if (!on && fin.length > 2 && last) y = mix(last[1], fin[2], clamp(1 / Math.max(n - i, 1)));
    else if (!on && last) y = last[1] + slope * Math.hypot(c.x - last[0], c.z - last[2]);
    if (on && last) slope = (y - last[1]) / (Math.hypot(c.x - last[0], c.z - last[2]) || 1);
    last = [c.x, y, c.z];
    pts.push([c.x, y + lift(i / n), c.z]);
  }
  const C2 = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)));
  const e2 = .0015;
  return loft(t => {
    const c = C2.getPointAt(t), tg = C2.getTangentAt(t);
    // la normale de la surface sous la plume (ou le haut si l'on est au-delà)
    const gx = sdf(c.x + e2, c.y, c.z) - sdf(c.x - e2, c.y, c.z), gy = sdf(c.x, c.y + e2, c.z) - sdf(c.x, c.y - e2, c.z), gz = sdf(c.x, c.y, c.z + e2) - sdf(c.x, c.y, c.z - e2);
    let N = new T.Vector3(gx, gy, gz); if (N.lengthSq() < 1e-12 || sdf(c.x, c.y, c.z) > .02) N.set(0, 1, 0); N.normalize();
    const X = new T.Vector3().crossVectors(tg, N).normalize(), Y = new T.Vector3().crossVectors(X, tg).normalize();
    const ca = Math.cos(tilt), sa = Math.sin(tilt);
    const Xr = X.clone().multiplyScalar(ca).addScaledVector(Y, sa), Yr = Y.clone().multiplyScalar(ca).addScaledVector(X, -sa);
    const ww = w(t);
    return {c: [c.x + Yr.x * e, c.y + Yr.y * e, c.z + Yr.z * e], X: Xr.toArray(), Y: Yr.toArray(), w: ww, hu: e, hd: e * .6, ew: .6, eh: 1};
  }, n * 2, nA);
}


// ---- lofts : une suite de sections le long de t ∈ [0, 1]
// at(t) → {c: centre, X: axe de largeur (unitaire), Y: axe de hauteur (unitaire), w, hu (dessus), hd (dessous), ew, eh}
// (ew, eh : exposants de la superellipse ; 1 = ellipse, < 1 = plus carré)
export function loft(at, nT, nA, {ts = null, capStart = true, capEnd = true} = {}) {
  const pos = [], idx = [], par = [], ctr = [];
  const T0 = ts || Array.from({length: nT + 1}, (_, i) => i / nT);
  for (const t of T0) {
    const s = at(t);
    for (let a = 0; a < nA; a++) {
      const ang = a / nA * Math.PI * 2, ca = Math.cos(ang), sa = Math.sin(ang);
      const ww = sa < 0 ? s.w * (s.wl ?? 1) : s.w;
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), s.ew ?? 1) * ww, py = Math.sign(sa) * Math.pow(Math.abs(sa), s.eh ?? 1) * (sa > 0 ? s.hu : s.hd);
      const off = s.disp ? s.disp(ang, t) : 0;
      // déplacement le long de la normale approchée de la section (narines, ongle)
      const nl = Math.hypot(ca / Math.max(ww, 1e-6), sa / Math.max(sa > 0 ? s.hu : s.hd, 1e-6)) || 1;
      const ox = ca / Math.max(ww, 1e-6) / nl * off, oy = sa / Math.max(sa > 0 ? s.hu : s.hd, 1e-6) / nl * off;
      const X = px + ox, Y = py + oy;
      pos.push(s.c[0] + s.X[0] * X + s.Y[0] * Y, s.c[1] + s.X[1] * X + s.Y[1] * Y, s.c[2] + s.X[2] * X + s.Y[2] * Y);
      par.push(t, ang); ctr.push(...s.c);
    }
  }
  const nS = T0.length;
  for (let i = 0; i + 1 < nS; i++) for (let a = 0; a < nA; a++) {
    const p = i * nA + a, q = i * nA + (a + 1) % nA, r = p + nA, s = q + nA;
    idx.push(p, r, q, q, r, s);
  }
  const cap = (ring, flip) => {
    const c = [0, 0, 0];
    for (let a = 0; a < nA; a++) for (let k = 0; k < 3; k++) c[k] += pos[(ring * nA + a) * 3 + k] / nA;
    const ci = pos.length / 3; pos.push(...c); par.push(ring ? 1 : 0, 0); ctr.push(...c);
    for (let a = 0; a < nA; a++) { const p = ring * nA + a, q = ring * nA + (a + 1) % nA; if (flip) idx.push(ci, p, q); else idx.push(ci, q, p); }
  };
  if (capStart) cap(0, false);
  if (capEnd) cap(nS - 1, true);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // le sens des triangles dépend des axes : on oriente les normales vers l'extérieur de l'axe du loft
  const nn = g.attributes.normal.array;
  let dot = 0;
  for (let i = 0; i < nS * nA; i++) dot += nn[i * 3] * (pos[i * 3] - ctr[i * 3]) + nn[i * 3 + 1] * (pos[i * 3 + 1] - ctr[i * 3 + 1]) + nn[i * 3 + 2] * (pos[i * 3 + 2] - ctr[i * 3 + 2]);
  if (dot < 0) {
    for (let t = 0; t < idx.length; t += 3) { const k = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = k; }
    g.setIndex(idx); g.computeVertexNormals();
  }
  return {g, par};
}

// Un tube le long d'une courbe (plume, patte, doigt) : points [x, y, z], rayon r(t).
export function tubeAlong(points, r, nT = 12, nA = 8, opts = {}) {
  const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
  const frames = curve.computeFrenetFrames(nT, false);
  return loft(t => {
    const i = Math.round(t * nT), c = curve.getPointAt(t);
    const N = frames.normals[i], B = frames.binormals[i];
    const rr = r(t);
    return {c: [c.x, c.y, c.z], X: [B.x, B.y, B.z], Y: [N.x, N.y, N.z], w: rr * (opts.flat || 1), hu: rr, hd: rr};
  }, nT, nA, opts);
}

// ---- assemblage d'un oiseau en une géométrie indexée avec tous ses attributs
// color (linéaire), aFeat = (écailles, vermiculures, brillant, irisation), aRig = (tête, queue, densité des plumes, mouillé),
// aPiv = pivot de la partie animée, aFlap = battement d'aile.
export class Bird {
  constructor() { this.P = []; this.N = []; this.C = []; this.F = []; this.R = []; this.V = []; this.W = []; this.I = []; this.tris = 0; }
  // paint(x, y, z, n, extra) → {c, f?, rig?: [tête, queue], piv?, dens?, wet?, flap?, ao?}
  push(pos, nrm, idx, paint, extra = null) {
    const o = this.P.length / 3;
    for (let i = 0; i < pos.length / 3; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2], n = [nrm[i * 3], nrm[i * 3 + 1], nrm[i * 3 + 2]];
      const s = paint(x, y, z, n, extra ? extra(i) : null);
      const ao = s.ao ?? 1;
      this.P.push(x, y, z); this.N.push(...n);
      this.C.push(s.c[0] * ao, s.c[1] * ao, s.c[2] * ao);
      const f = s.f || [0, 0, 0, 0]; this.F.push(f[0], f[1], f[2], f[3]);
      const rig = s.rig || [0, 0]; this.R.push(rig[0], rig[1], s.dens ?? 120, s.wet ?? 0);
      const pv = s.piv || [0, 0, 0]; this.V.push(pv[0], pv[1], pv[2]);
      this.W.push(s.flap || 0);
    }
    for (const k of idx) this.I.push(k + o);
    this.tris += idx.length / 3;
    return this;
  }
  pushGeo(g, paint, extra) {
    const p = g.attributes.position.array, n = g.attributes.normal.array, idx = g.index ? Array.from(g.index.array) : Array.from({length: p.length / 3}, (_, i) => i);
    return this.push(Array.from(p), Array.from(n), idx, paint, extra);
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.N, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.C, 3));
    g.setAttribute('aFeat', new T.Float32BufferAttribute(this.F, 4));
    g.setAttribute('aRig', new T.Float32BufferAttribute(this.R, 4));
    g.setAttribute('aPiv', new T.Float32BufferAttribute(this.V, 3));
    g.setAttribute('aFlap', new T.Float32BufferAttribute(this.W, 1));
    g.setIndex(this.I);
    g.computeBoundingSphere();
    return g;
  }
}

// Le point de la surface le long d'un rayon (pour poser un œil sur la joue, une narine sur le bec).
export function surfaceAlong(sdf, o, dir, max = .5) {
  // marche prudente (nos champs ne sont pas des distances exactes), puis dichotomie entre le dernier point dehors et le
  // premier point dedans : on s'arrête sur la surface, pas sous elle
  const at = t => sdf(o[0] + dir[0] * t, o[1] + dir[1] * t, o[2] + dir[2] * t);
  let t = 0, prev = 0;
  // départ dedans (l'œil cherché depuis le milieu de la tête) : on sort, puis on revient sur la surface
  if (at(0) < 0) {
    let i = 0;
    while (at(t) < 0 && t < max && i++ < 2000) { prev = t; t += Math.max(-at(t) * .8, 1e-4); }
    let a = prev, b = t;
    for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (at(m) < 0) a = m; else b = m; }
    t = (a + b) / 2;
    return [o[0] + dir[0] * t, o[1] + dir[1] * t, o[2] + dir[2] * t];
  }
  for (let i = 0; i < 400 && t < max; i++) {
    const d = at(t);
    if (Math.abs(d) < 1e-5) break;
    if (d < 0) {
      let a = prev, b = t;
      for (let k = 0; k < 30; k++) { const m = (a + b) / 2; if (at(m) > 0) a = m; else b = m; }
      t = (a + b) / 2; break;
    }
    prev = t; t += Math.max(d * .8, 1e-4);
  }
  return [o[0] + dir[0] * t, o[1] + dir[1] * t, o[2] + dir[2] * t];
}
