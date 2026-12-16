// Prépare ../../broken-sky/data à partir de la repo Broken Sky (figée, voir AUDIT.md) :
//  - recopie les fichiers de données du jeu (quêtes, PNJ, lieux, classes…) sans les modifier ;
//  - cuit un relief provisoire (height.bin) d'après le plan de la zone (zone_plan.json),
//    en attendant le vrai relief exporté d'Unreal (tools/unreal/) qui le remplacera ;
//  - cuit un masque du sol (ground.bin : routes, champs, roche) et les cours d'eau (water.json).
// Usage : node tools/prepare-data.mjs [chemin de la repo]   (défaut : ~/Downloads/BrokenSky/src)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import {execFileSync} from 'node:child_process';

const args = process.argv.slice(2);
const ONLY_DATA = args.includes('--sans-relief');
const SRC = args.find((a) => !a.startsWith('--')) || path.join(os.homedir(), 'Downloads/BrokenSky/src');
const DATA_IN = path.join(SRC, 'game/Content/BrokenSky/Data');
const OUT = path.resolve(import.meta.dirname, '../../../broken-sky/data');
fs.mkdirSync(OUT, {recursive: true});

const COPY = ['quests', 'npcs', 'places', 'zone_plan', 'classes', 'creatures', 'ai_players', 'items', 'lines', 'races', 'npc_spots'];
for (const name of COPY) fs.copyFileSync(path.join(DATA_IN, name + '.json'), path.join(OUT, name + '.json'));
// écrans de chargement peints (des lieux du jeu), ceux que montre ce chapitre
fs.rmSync(path.join(OUT, 'pictures'), {recursive: true, force: true});
fs.mkdirSync(path.join(OUT, 'pictures'), {recursive: true});
for (const f of ['view_05_dawnglade', 'view_02_gate_court', 'view_04_long_look', 'view_06_hewnwood', 'view_09_sheafton', 'view_10_crownwater']) {
  const to = path.join(OUT, 'pictures', f + '.jpg');
  fs.copyFileSync(path.join(DATA_IN, 'Loading', f + '.jpg'), to);
  // allégées à 1920 px de large (sips, sur Mac) ; sinon gardées telles quelles
  try { execFileSync('sips', ['-Z', '1920', '-s', 'formatOptions', '78', to], {stdio: 'ignore'}); } catch {}
}

// polices de l'interface (SIL OFL 1.1, notices recopiées avec)
fs.mkdirSync(path.join(OUT, 'fonts'), {recursive: true});
const FONTS = path.join(SRC, 'game/SourceArt/UI/Fonts');
for (const f of ['AlegreyaSans-Regular.ttf', 'AlegreyaSans-Bold.ttf', 'AlegreyaSans-Italic.ttf', 'AlegreyaSans-OFL.txt', 'Cinzel-Bold.ttf', 'Cinzel-OFL.txt']) {
  fs.copyFileSync(path.join(FONTS, f), path.join(OUT, 'fonts', f));
}
if (ONLY_DATA) { console.log('données recopiées (relief inchangé)'); process.exit(0); }

// ---------- Relief provisoire ----------
const plan = JSON.parse(fs.readFileSync(path.join(DATA_IN, 'zone_plan.json'), 'utf8'));
const G = plan.ground;
const N = 2048;                 // échantillons par côté
const EXTENT = 2040;            // m, de -EXTENT à +EXTENT (le paysage d'Unreal fait 4080 m)
const STEP = (2 * EXTENT) / (N - 1);
const m = (cm) => [cm[0] / 100, cm[1] / 100];   // Unreal (X est, Y sud) en mètres : x = est, z = sud

// Courbe lisse (Catmull-Rom) rééchantillonnée tous les ~4 m.
function smooth(points, step = 4) {
  const p = points.map(m);
  if (p.length < 3) return p;
  const out = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
    const n = Math.max(1, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (A, B, C, D) => 0.5 * (2 * B + (-A + C) * t + (2 * A - 5 * B + 4 * C - D) * t2 + (-A + 3 * B - 3 * C + D) * t3);
      out.push([f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]);
    }
  }
  out.push(p[p.length - 1]);
  return out;
}

// Polyligne avec longueur cumulée et boîte englobante, pour les distances.
function line(points, reach) {
  const L = [0];
  for (let i = 1; i < points.length; i++) L.push(L[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const [x, z] of points) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  return {points, L, total: L[L.length - 1], box: [x0 - reach, x1 + reach, z0 - reach, z1 + reach]};
}
// Distance au plus près : {d, s (abscisse curviligne), side (signe du produit vectoriel), i}
function nearest(ln, x, z) {
  const [x0, x1, z0, z1] = ln.box;
  if (x < x0 || x > x1 || z < z0 || z > z1) return null;
  let best = {d: Infinity, s: 0, side: 0, i: 0};
  const P = ln.points;
  for (let i = 0; i < P.length - 1; i++) {
    const ax = P[i][0], az = P[i][1], bx = P[i + 1][0], bz = P[i + 1][1];
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
    let t = ((x - ax) * dx + (z - az) * dz) / l2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = ax + t * dx, pz = az + t * dz, d = Math.hypot(x - px, z - pz);
    if (d < best.d) best = {d, s: ln.L[i] + t * Math.sqrt(l2), side: Math.sign(dx * (z - az) - dz * (x - ax)), i};
  }
  return best;
}
const smoothstep = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

// Interpolation des hauteurs le long d'une ligne à partir de « pins » (points de hauteur connue).
function pinsAlong(ln, pins) {
  const at = pins.map((p) => { const [x, z] = m(p.cm); return {s: nearest({...ln, box: [-1e9, 1e9, -1e9, 1e9]}, x, z).s, h: p.h_m}; })
    .sort((a, b) => a.s - b.s);
  return (s) => {
    if (s <= at[0].s) return at[0].h;
    for (let i = 0; i < at.length - 1; i++) if (s <= at[i + 1].s) return lerp(at[i].h, at[i + 1].h, (s - at[i].s) / (at[i + 1].s - at[i].s || 1));
    return at[at.length - 1].h;
  };
}

// Surfaces de base : interpolation (IDW) des points de contrôle.
const plainC = G.plain_controls.map((c) => [...m(c.cm), c.h_m]);
const plateauC = G.plateau_controls.map((c) => [...m(c.cm), c.h_m]);
function idw(C, x, z) {
  let w = 0, h = 0;
  for (const [cx, cz, ch] of C) {
    const d2 = (x - cx) ** 2 + (z - cz) ** 2 + 400;
    const k = 1 / (d2 * d2);
    w += k; h += k * ch;
  }
  return h / w;
}

const S = plan.splines;
const cliff = line(smooth(S.cliff_edge.cm), 4000);
// côté du plateau : celui d'un point de contrôle du plateau
const plateauSide = nearest({...cliff, box: [-1e9, 1e9, -1e9, 1e9]}, plateauC[10][0], plateauC[10][1]).side;
const mountain = line(smooth(S.mountain_foot.cm), 4000);
const mountainSide = (() => { const pk = G.peaks[0]; const [x, z] = m(pk.cm); return nearest({...mountain, box: [-1e9, 1e9, -1e9, 1e9]}, x, z).side; })();
const rift = line(smooth(S.rift_centre.cm), 200);
const riftW = S.rift_centre.rim_half_width_m;
const rivers = Object.values(S).filter((s) => s.kind === 'river' || s.kind === 'stream').map((s) => {
  const ln = line(smooth(s.cm), (s.width_m / 2) + (s.bank_blend_m || 8) + 2);
  return {s, ln, pins: s.bed_pins?.length ? pinsAlong(ln, s.bed_pins) : null};
});
const roads = Object.values(S).filter((s) => s.width_m && !['river', 'stream', 'rift'].includes(s.kind))
  .map((s) => ({s, ln: line(smooth(s.cm), (s.width_m || 3) / 2 + (s.shoulder_blend_m || 6)), pins: s.pins?.length ? pinsAlong(line(smooth(s.cm), 0), s.pins) : null}));
console.log('chemins :', roads.map((r) => `${r.s.name} (${r.s.kind})`).join(', '));
const places = Object.values(plan.places).filter((p) => p.h_m != null && p.flat_radius_m).map((p) => ({x: m(p.cm)[0], z: m(p.cm)[1], h: p.h_m, r: p.flat_radius_m, b: p.blend_m || 20}));

function heightAt(x, z) {
  // plaine / plateau, séparés par la falaise
  let h = idw(plainC, x, z);
  const c = nearest(cliff, x, z);
  if (c && c.side === plateauSide) {
    const top = idw(plateauC, x, z);
    h = lerp(h, top, smoothstep(0, 22, c.d));
  }
  // montagnes
  const mt = nearest(mountain, x, z);
  for (const pk of G.peaks) {
    const [px, pz] = m(pk.cm); const d = Math.hypot(x - px, z - pz);
    if (d < pk.radius_m * 2.2) h = Math.max(h, lerp(pk.summit_m, h, smoothstep(0, pk.radius_m * 2.2, d)) );
  }
  if (mt && mt.side === mountainSide) h += Math.min(mt.d, 600) * 0.35;
  // buttes et creux
  for (const k of G.hillocks) {
    const [hx, hz] = m(k.cm); const d = Math.hypot(x - hx, z - hz);
    if (d < k.radius_m) h += k.rise_m * (1 - smoothstep(0, k.radius_m, d));
  }
  for (const r of G.ridges) {
    for (const p of r.points) {
      const [rx, rz] = m(p.cm); const d = Math.hypot(x - rx, z - rz);
      if (d < p.half_width_m * 2) h = Math.max(h, lerp(p.h_m, h, smoothstep(p.half_width_m * 0.4, p.half_width_m * 2, d)));
    }
  }
  for (const cr of G.crags) {
    const [cx, cz] = m(cr.cm); const d = Math.hypot(x - cx, z - cz);
    if (d < cr.radius_m) h = Math.max(h, lerp(cr.h_m, h, smoothstep(cr.flat_radius_m, cr.radius_m, d)));
  }
  // places plates (place du village…)
  for (const p of places) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d < p.r + p.b) h = lerp(p.h, h, smoothstep(p.r, p.r + p.b, d));
  }
  // routes : nivelées vers leurs points de hauteur
  for (const r of roads) {
    if (!r.pins) continue;
    const n = nearest(r.ln, x, z); if (!n) continue;
    const half = (r.s.width_m || 3) / 2;
    h = lerp(r.pins(n.s), h, smoothstep(half, half + (r.s.shoulder_blend_m || 6), n.d));
  }
  // la faille
  const f = nearest(rift, x, z);
  if (f) {
    const t = f.s / rift.total;
    const w = lerp(riftW[0], riftW[riftW.length - 1], t) * (0.9 + 0.1 * Math.min(1, f.i / 4));
    const w2 = riftW[Math.min(riftW.length - 1, Math.round(t * (riftW.length - 1)))] || w;
    const floor = lerp(S.rift_centre.floor_start_m, S.rift_centre.floor_end_m, t);
    if (f.d < w2 + 6) h = lerp(floor, h, smoothstep(w2 * 0.35, w2 + 6, f.d) ** 0.6);
  }
  // rivières et ruisseaux
  for (const r of rivers) {
    const n = nearest(r.ln, x, z); if (!n) continue;
    const half = r.s.width_m / 2, blend = r.s.bank_blend_m || 8;
    const bank = h;
    const bed = r.pins ? r.pins(n.s) : bank - r.s.depth_m;
    if (n.d < half + blend) {
      const surface = r.pins ? bed + r.s.depth_m - (r.s.water_below_bank_m || 0.4) : bank - (r.s.water_below_bank_m || 0.4);
      const bankH = r.pins ? bed + r.s.depth_m : bank;
      const target = n.d < half ? lerp(bed, surface, smoothstep(0, half, n.d)) : lerp(bankH, h, smoothstep(half, half + blend, n.d));
      h = n.d < half ? Math.min(h, target) : target;
    }
  }
  return h;
}

// Masque du sol : R route/chemin, G champ, B roche (pente calculée au rendu), A eau.
const fields = Object.values(plan.regions).filter((r) => r.kind === 'field' || r.kind === 'fields').map((r) => r.cm.map(m));
const woods = Object.values(plan.regions).filter((r) => r.kind === 'wood' || r.kind === 'forest').map((r) => ({name: r.name, poly: r.cm.map(m)}));
const inside = (poly, x, z) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };

console.log(`relief ${N}x${N}, pas ${STEP.toFixed(2)} m…`);
const height = new Uint16Array(N * N);
const ground = new Uint8Array(N * N * 4);
const t0 = Date.now();
for (let j = 0; j < N; j++) {
  const z = -EXTENT + j * STEP;
  for (let i = 0; i < N; i++) {
    const x = -EXTENT + i * STEP;
    const h = heightAt(x, z);
    height[j * N + i] = Math.max(0, Math.min(65535, Math.round((h + 200) * 100)));
    const o = (j * N + i) * 4;
    let road = 0;
    for (const r of roads) { const n = nearest(r.ln, x, z); if (n) road = Math.max(road, 1 - smoothstep((r.s.width_m || 3) / 2 - 0.5, (r.s.width_m || 3) / 2 + 1.2, n.d)); }
    ground[o] = road * 255;
    ground[o + 1] = fields.some((p) => inside(p, x, z)) ? 255 : 0;
    ground[o + 2] = woods.some((w) => inside(w.poly, x, z)) ? 255 : 0;
    let water = 0;
    for (const r of rivers) { const n = nearest(r.ln, x, z); if (n && n.d < r.s.width_m / 2) water = 255; }
    ground[o + 3] = water;
  }
  if (j % 256 === 0) console.log(`  ligne ${j}/${N} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
fs.writeFileSync(path.join(OUT, 'height.bin.gz'), zlib.gzipSync(Buffer.from(height.buffer), {level: 9}));
fs.writeFileSync(path.join(OUT, 'ground.bin.gz'), zlib.gzipSync(Buffer.from(ground.buffer), {level: 9}));

// Cours d'eau : la surface le long de chaque ligne, pour les rubans d'eau du jeu.
const water = rivers.map((r) => ({
  name: r.s.name, width: r.s.width_m,
  points: r.ln.points.filter((_, i) => i % 2 === 0).map(([x, z], i, arr) => {
    const n = nearest({...r.ln, box: [-1e9, 1e9, -1e9, 1e9]}, x, z);
    const bank = r.pins ? r.pins(n.s) + r.s.depth_m : heightAt(x + 40, z + 40);
    return [+x.toFixed(2), +z.toFixed(2), +((r.pins ? r.pins(n.s) + r.s.depth_m - (r.s.water_below_bank_m || 0.4) : null) ?? 0).toFixed(2)];
  }),
}));
fs.writeFileSync(path.join(OUT, 'water.json'), JSON.stringify({about: 'Provisoire, d\'après zone_plan.json', water}));
fs.writeFileSync(path.join(OUT, 'terrain.json'), JSON.stringify({
  about: 'Relief provisoire cuit par tools/prepare-data.mjs depuis zone_plan.json. height.bin.gz (gzip) : Uint16, hauteur = valeur / 100 - 200 (m). ground.bin.gz : RGBA8 (route, champ, bois, eau). Ligne 0 = nord.',
  size: N, extent_m: EXTENT, source: 'zone_plan',
}));
console.log('fini en', ((Date.now() - t0) / 1000).toFixed(0), 's ->', OUT);
