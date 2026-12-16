// Mesures des oiseaux sculptés, comparées aux guides de terrain (node tools/banc-faune/mesures.mjs).
// Longueur : ligne du dos, du bout de la queue au bout du bec (comme on mesure un oiseau à plat).
// Bec : du bout du bec jusqu'au point où son arête sort des plumes (pour la poule d'eau, plaque frontale comprise).
// Sort en erreur si une mesure sort de sa fourchette ; donne aussi le nombre de triangles (près, loin).
import {mallard, swan, moorhen, heronStanding, heronFlying, kiteFlying, smallFlyer, crowStanding} from '../../src/lac/fauna/especes.js';

const polyLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
let fails = 0;
const check = (name, what, v, [a, b]) => {
  const ok = v >= a && v <= b;
  if (!ok) fails++;
  console.log(`${ok ? 'ok  ' : 'FAUX'} ${name.padEnd(12)} ${what.padEnd(10)} ${(v * 100).toFixed(1).padStart(6)} cm   (guide ${a * 100} à ${b * 100} cm)`);
};
// longueur du bec : on remonte l'arête depuis la pointe tant qu'on est hors du corps sculpté
function billExposed(u) {
  const {tip, dir} = u.bill, sdf = u.sdf;
  const dx = -Math.cos(dir), dy = -Math.sin(dir);
  let t = 0;
  for (; t < .3; t += .0005) if (sdf(tip[0] + dx * t, tip[1] + dy * t + .002, 0) < 0) break;
  return t;
}
const t0 = Date.now();
for (const make of [() => mallard(true), () => mallard(false), () => swan(), () => moorhen(), () => heronStanding()]) {
  const g = make(), u = g.userData;
  check(u.name, 'longueur', polyLen(u.spine), u.expect.len);
  check(u.name, 'bec', billExposed(u), u.expect.bill);
  if (u.expect.height) { g.computeBoundingBox(); check(u.name, 'hauteur', g.boundingBox.max.y - g.boundingBox.min.y, u.expect.height); }
  console.log(`     ${u.name.padEnd(12)} triangles près ${u.tris}`);
}
const far = {colvert: mallard(true, 0), cygne: swan(0), 'poule-d-eau': moorhen(0), heron: heronStanding(0), 'heron-vol': heronFlying(), milan: kiteFlying(), corneille: crowStanding(),
  hirondelle: smallFlyer({len: .18, span: .33, body: '#101a3a', under: '#e2d2b8', wingCol: '#0c1228', tailFork: true, head: '#6a2a1a'})};
for (const [k, g] of Object.entries(far)) console.log(`     ${k.padEnd(12)} triangles loin ${g.userData.tris}`);
console.log(`(${Date.now() - t0} ms)`);
if (fails) { console.log(`${fails} mesure(s) hors des guides`); process.exit(1); }
