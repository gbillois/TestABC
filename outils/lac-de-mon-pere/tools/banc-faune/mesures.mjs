// Mesures des oiseaux sculptés, comparées aux guides de terrain (node tools/banc-faune/mesures.mjs).
// Longueur : ligne du dos, du bout de la queue au bout du bec (comme on mesure un oiseau à plat).
// Bec : du bout du bec jusqu'au point où son arête sort des plumes (pour la poule d'eau, plaque frontale comprise).
// Sort en erreur si une mesure sort de sa fourchette ; donne aussi le nombre de triangles (près, loin).
import {billSection, mallard, swan, moorhen, heronStanding, heronFlying, kiteFlying, smallFlyer, crowStanding} from '../../src/lac/fauna/especes.js';

const polyLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
let fails = 0;
const check = (name, what, v, [a, b]) => {
  const ok = v >= a && v <= b;
  if (!ok) fails++;
  console.log(`${ok ? 'ok  ' : 'FAUX'} ${name.padEnd(12)} ${what.padEnd(10)} ${(v * 100).toFixed(1).padStart(6)} cm   (guide ${+(a * 100).toFixed(1)} à ${+(b * 100).toFixed(1)} cm)`);
};
// longueur du bec : on remonte l'arête depuis la pointe tant qu'on est hors du corps sculpté
function billExposed(u) {
  const {tip, dir} = u.bill, sdf = u.sdf;
  const dx = -Math.cos(dir), dy = -Math.sin(dir);
  let t = 0;
  for (; t < .3; t += .0005) if (sdf(tip[0] + dx * t, tip[1] + dy * t + .002, 0) < 0) break;
  return t;
}
// corps : longueur le long de son axe (par le centre), épaisseur la plus grande perpendiculairement à l'axe
function bodyRatio(u) {
  const {sdf, c, ang} = u.body, ax = [Math.cos(ang), Math.sin(ang)], pe = [-ax[1], ax[0]];
  const ext = (o, d) => { let a = 0, b = 0; for (let t = 0; t < 1.5; t += .001) { if (sdf(o[0] + d[0] * t, o[1] + d[1] * t, 0) < 0) b = t; else if (t > b + .02) break; }
    for (let t = 0; t < 1.5; t += .001) { if (sdf(o[0] - d[0] * t, o[1] - d[1] * t, 0) < 0) a = t; else if (t > a + .02) break; } return [a, b]; };
  const [a, b] = ext(c, ax), L = a + b;
  let D = 0;
  for (let s = -a; s <= b; s += .002) { const o = [c[0] + ax[0] * s, c[1] + ax[1] * s]; if (sdf(o[0], o[1], 0) >= 0) continue; const [u1, u2] = ext(o, pe); D = Math.max(D, u1 + u2); }
  return {L, D};
}
// bec : la section là où il sort des plumes, et au bout (avant l'arrondi de la spatule)
function billShape(u) {
  const o = u.bill.o, Lx = billExposed(u), t0 = 1 - Lx / o.L;
  const s0 = billSection(o, Math.max(t0, 0)), s1 = billSection(o, (o.ts ?? 1) - .02);
  // arête : écart du dessus à la droite qui joint la base et la pointe
  const top = t => { const s = billSection(o, t); return [s.c[0] + s.Y[0] * s.hu, s.c[1] + s.Y[1] * s.hu]; };
  const A = top(Math.max(t0, 0)), Bp = top(.97), dx = Bp[0] - A[0], dy = Bp[1] - A[1], n = Math.hypot(dx, dy);
  let dev = 0; for (let t = Math.max(t0, 0); t <= .97; t += .01) { const P = top(t); dev = Math.max(dev, Math.abs((P[0] - A[0]) * dy - (P[1] - A[1]) * dx) / n); }
  return {depth: s0.hu + s0.hd, wRatio: s1.w / s0.w, dev};
}
const checkR = (name, what, v, [a, b]) => { const ok = v >= a && v <= b; if (!ok) fails++; console.log(`${ok ? 'ok  ' : 'FAUX'} ${name.padEnd(12)} ${what.padEnd(10)} ${v.toFixed(3).padStart(8)}      (guide ${a} à ${b})`); };
const t0 = Date.now();
for (const make of [() => mallard(true), () => mallard(false), () => swan(), () => moorhen(), () => heronStanding()]) {
  const g = make(), u = g.userData;
  check(u.name, 'longueur', polyLen(u.spine), u.expect.len);
  check(u.name, 'bec', billExposed(u), u.expect.bill);
  if (u.expect.height) { g.computeBoundingBox(); check(u.name, 'hauteur', g.boundingBox.max.y - g.boundingBox.min.y, u.expect.height); }
  if (u.body) {
    const {L, D} = bodyRatio(u);
    checkR(u.name, 'haut/long', D / L, u.expect.ratio);
    if (u.expect.bodyLen) check(u.name, 'corps', L, u.expect.bodyLen);
  }
  if (u.name === 'colvert' || u.name === 'cane') {
    const b = billShape(u);
    check(u.name, 'bec haut', b.depth, [.017, .022]);
    checkR(u.name, 'bout/base', b.wRatio, [.95, 1.2]);
    check(u.name, 'arête', b.dev, [0, .002]);
    const nk = u.neck, hl = Math.hypot(nk.b[0] - nk.a[0], nk.b[1] - nk.a[1]);
    checkR(u.name, 'cou/tête', hl / (2 * .047 * .82), u.expect.neckHead);
  }
  if (u.neckR) checkR(u.name, 'cou base', u.neckR[0] / u.neckR[1], u.expect.neckBase);
  console.log(`     ${u.name.padEnd(12)} triangles près ${u.tris}`);
}
const far = {colvert: mallard(true, 0), cygne: swan(0), 'poule-d-eau': moorhen(0), heron: heronStanding(0), 'heron-vol': heronFlying(), milan: kiteFlying(), corneille: crowStanding(),
  hirondelle: smallFlyer({len: .18, span: .33, body: '#101a3a', under: '#e2d2b8', wingCol: '#0c1228', tailFork: true, head: '#6a2a1a'})};
for (const [k, g] of Object.entries(far)) console.log(`     ${k.padEnd(12)} triangles loin ${g.userData.tris}`);
console.log(`(${Date.now() - t0} ms)`);
if (fails) { console.log(`${fails} mesure(s) hors des guides`); process.exit(1); }
