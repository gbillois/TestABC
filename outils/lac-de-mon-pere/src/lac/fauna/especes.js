// Les oiseaux vus de près, sculptés par champs de distance (fauna/sdf.js), aux mesures des guides de terrain
// (Svensson et al., « Le guide ornitho », Delachaux 2010 ; longueurs bec compris, queue comprise) :
//   canard colvert 50 à 65 cm, bec 5 à 6 cm ; cygne tuberculé 140 à 160 cm ; gallinule poule-d'eau 30 à 38 cm, bec et
//   plaque 3 à 4 cm ; héron cendré 90 à 98 cm, bec 11 à 13 cm.
// Chaque espèce rend sa géométrie et ses mesures (`meta`) ; tools/banc-faune/mesures.mjs les vérifie.
// q = 1 : modèle de près (moins de 40 m) ; q = 0 : modèle de loin, même forme en moins de triangles.
import * as T from 'three';
import {ailesCygne} from './cygne.js';
import {E, RC, chain, Sculpt, surfaceNets, ambientOcclusion, loft, tubeAlong, Bird, surfaceAlong, featherGeo, noise3, col, mixc, sstep, clamp, mix} from './sdf.js';

const PI = Math.PI;
const res = (q, near, far) => (q ? near : far);

// Un bec en loft : base (centre de la section), direction (rad, négatif = vers le bas), longueur, profils.
// Profils : demi-largeur w0 → w1, dessus hu0 → hu1, dessous hd0 → hd1 ; spatule : la pointe s'arrondit en plan à partir de ts.
// creux(t, ang) / bosse : narines, onglet, commissure (déplacements le long de la normale de la section).
export function billSection(o, t) {
  const d = [Math.cos(o.dir), Math.sin(o.dir), 0], Y = [-Math.sin(o.dir), Math.cos(o.dir), 0], X = [0, 0, 1];
  // pointe : en spatule arrondie (canards, cygne) ou effilée (héron, poule d'eau)
  const sp = o.ts < 1 ? (t > o.ts ? Math.sqrt(clamp(1 - ((t - o.ts) / (1 - o.ts)) ** 2)) : 1) : Math.max(1 - t, 0) ** (o.pointe || 1);
  const k = Math.max(sp, .015);
  const w = (o.wF ? o.wF(t) : o.ts < 1 ? mix(o.w0, o.w1, t) : o.w0) * k;
  const hk = o.ts < 1 ? .35 + .65 * k : k;
  const hu0 = o.huF ? o.huF(t) : o.ts < 1 ? mix(o.hu0, o.hu1, t) : o.hu0;
  const hu = hu0 * hk, hd = (o.hdF ? o.hdF(t) : o.ts < 1 ? mix(o.hd0, o.hd1, t) : o.hd0) * hk;
  // arête droite : le dessus reste sur la ligne de la base, c'est le dessous qui remonte
  let yo = o.profil ? o.profil(t) : 0;
  if (o.huF && o.droit) yo += o.huF(0) - hu0;
  const L = o.L * t;
  const c = [o.base[0] + d[0] * L + Y[0] * yo, o.base[1] + d[1] * L + Y[1] * yo, o.base[2] || 0];
  return {c, X, Y, w, hu, hd, ew: o.ew ?? .75, eh: o.eh ?? .9, wl: o.wl ?? .92, disp: o.disp ? (ang, tt) => o.disp(tt, ang) : null};
}
function billGeo(o, q) {
  const nT = res(q, 64, 14), nA = res(q, 40, 12);
  const ts = Array.from({length: nT + 1}, (_, i) => { const u = i / nT; return 1 - (1 - u) * (1 - u) * .35 - (1 - u) * .65; });
  return loft(t => billSection(o, t), nT, nA, {ts});
}

function eyeGeo(c, r, q) {
  return new T.SphereGeometry(r, res(q, 18, 8), res(q, 12, 6)).translate(c[0], c[1], c[2]);
}

// Peinture d'un œil : iris et pupille d'après la direction vers l'extérieur ; brillant.
function eyePaint(center, iris, pupilFrac = .55, axis = [0, 0, 1]) {
  return (x, y, z) => {
    const v = [x - center[0], y - center[1], Math.abs(z) - Math.abs(center[2])], l = Math.hypot(...v) || 1;
    const dz = (v[0] * axis[0] + v[1] * axis[1] + v[2] * axis[2]) / l;
    const pupil = dz > 1 - pupilFrac * .5;
    return {c: pupil ? col('#050403') : col(iris), f: [0, 0, 1, 0]};
  };
}

// Un oiseau sculpté : champ → maillage → peinture. paint(x, y, z, n, part) → {c, f, rig, piv, dens, wet}.
function sculpt(B, S, box, h, paint, {clipY = -1e9, aoStep = .012, jit = 0, jitScale = 80, calme = [], couture = ['aile', .3]} = {}) {
  const sdf = (x, y, z) => S.d(x, y, z);
  const m = surfaceNets(sdf, box, h, {clipY});
  // le contour n'est pas lisse : les plumes dépassent un peu (bruit le long de la normale), sauf sur les pièces « calmes » (tête)
  if (jit) for (let i = 0; i < m.pos.length; i += 3) {
    const x = m.pos[i], y = m.pos[i + 1], z = m.pos[i + 2];
    if (calme.includes(S.nearest(x, y, z))) continue;
    const nz = noise3(x * jitScale, y * jitScale, z * jitScale) - .5 + .5 * (noise3(x * jitScale * 2.7 + 7, y * jitScale * 2.7, z * jitScale * 2.7) - .5);
    const a = jit * nz * 2;
    m.pos[i] += m.nrm[i] * a; m.pos[i + 1] += m.nrm[i + 1] * a; m.pos[i + 2] += m.nrm[i + 2] * a;
  }
  const k = S.k, bw = 1.5 * h / k;
  B.push(m.pos, m.nrm, m.idx, (x, y, z, n) => {
    // la peinture de la pièce la plus proche, fondue avec celle de la suivante près de leur jointure
    const [pa, da, pb, db] = S.nearest2(x, y, z);
    const s = paint(x / k, y / k, z / k, n, pa);
    const w = pb ? .5 * (1 - sstep(0, bw, db - da)) : 0;
    if (w > .01) {
      const t = paint(x / k, y / k, z / k, n, pb);
      s.c = mixc(s.c, t.c, w);
      s.f = (s.f || [0, 0, 0, 0]).map((v, i) => mix(v, (t.f || [0, 0, 0, 0])[i], w));
      s.dens = mix(s.dens ?? 120, t.dens ?? 120, w);
      if (s.rig && t.rig && (s.piv === t.piv)) s.rig = s.rig.map((v, i) => mix(v, t.rig[i], w));
    }
    s.ao = ambientOcclusion(sdf, x, y, z, n, aoStep);
    // l'ombre dans le pli entre l'aile repliée et le corps (sous le bord de l'aile)
    if (couture && pb && (pa === couture[0]) !== (pb === couture[0])) s.ao *= 1 - couture[1] * (1 - sstep(0, bw * .8, db - da)) * sstep(.6, -.2, n[1]);
    return s;
  });
  return sdf;
}

// Un décalque fin posé sur une pièce sculptée grossièrement : le même champ, maillé plus serré, à peine gonflé, dont on
// ne garde que les triangles où le motif existe (le lorum du cygne : un maillage de 1 cm le rendrait en escalier).
// motif(x, y, z, n) → {w (0..1), c, f, rig, piv} ; ailleurs le décalque n'existe pas.
function decal(B, sdf, box, h, motif, mainSdf, {off = .0006, aoStep = .012} = {}) {
  const m = surfaceNets(sdf, box, h);
  const nv = m.pos.length / 3, W = new Float32Array(nv);
  for (let i = 0; i < nv; i++) W[i] = motif(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2], [m.nrm[i * 3], m.nrm[i * 3 + 1], m.nrm[i * 3 + 2]]).w;
  const idx = [];
  for (let t = 0; t < m.idx.length; t += 3) if (W[m.idx[t]] > .02 && W[m.idx[t + 1]] > .02 && W[m.idx[t + 2]] > .02) idx.push(m.idx[t], m.idx[t + 1], m.idx[t + 2]);
  // Seul le motif est conservé. Ne pas calculer l'occlusion ni envoyer
  // les sommets du reste de la tête, qui sont tous hors du décalque.
  const pos=[],nrm=[],rang=new Int32Array(nv).fill(-1);
  for(let i=0;i<idx.length;i++){
    const k=idx[i];
    if(rang[k]<0){
      rang[k]=pos.length/3;
      for(let a=3*k;a<3*k+3;a++){
        pos.push(m.pos[a]+m.nrm[a]*off);
        nrm.push(m.nrm[a]);
      }
    }
    idx[i]=rang[k];
  }
  B.push(pos, nrm, idx, (x, y, z, n) => ({...motif(x, y, z, n), ao: ambientOcclusion(mainSdf, x, y, z, n, aoStep)}));
}

// Longueur d'une ligne brisée (la « ligne du dos » du bout de la queue au bout du bec : la longueur des guides).
const polyLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

// Les grandes plumes posées sur le corps, des deux côtés : {path: [[x, z]…] (côté gauche, z > 0), w(t), e, lift(t), tilt,
// c (couleur), bord (liseré), tige (rachis)}. Le chemin passe le milieu du dos quand les pointes se croisent sur la queue.
const plumeW = (w0, pointe = .5) => t => w0 * Math.sqrt(sstep(0, .12, t)) * (1 - pointe * t * t);
function poser(B, sdf, list, q, extra = {}) {
  for (const fe of list) for (const sz of [1, -1]) {
    const g = featherGeo(sdf, fe.path.map(([x, z, ...y]) => [x, z * sz, ...y]), {w: fe.w, e: fe.e ?? .0012, lift: fe.lift ?? (() => .0015), tilt: (fe.tilt ?? 0) * sz, n: res(q, 16, 3), nA: res(q, 10, 4), yMax: fe.yMax ?? 3});
    B.pushGeo(g.g, (x, y, z, n, p) => {
      const [t, a] = p, side = Math.cos(a);
      let c = col(fe.c);
      if (fe.bord) c = mixc(c, col(fe.bord), sstep(.55, .9, Math.abs(side)) * sstep(.1, .3, t));
      if (fe.tige) c = mixc(c, col(fe.tige), .7 * sstep(.09, .03, Math.abs(side)) * sstep(.05, .15, t));
      // l'ombre sous la plume et contre le corps : le dessous sombre, le bord qui touche le corps un peu aussi
      const ao = Math.sin(a) < 0 ? .55 : 1 - .25 * sstep(.6, .95, Math.abs(side)) * (1 - sstep(.7, 1, t));
      return {c, f: [0, 0, fe.gloss ?? .12, fe.irid ?? 0], ao, ...extra};
    }, i => g.par.slice(i * 2, i * 2 + 2));
  }
}

// =============================================================================================
// Canard colvert (Anas platyrhynchos) : 58 cm, bec 5,5 cm. Le bec est plat et large, en spatule, la pointe un peu
// relevée et coiffée d'un onglet noir ; les narines ovales au quart de la base ; le front descend en pente douce
// jusqu'au bec, sans marche. Mâle : bec jaune olive, tête verte irisée, collier blanc, poitrine châtain, flancs gris
// vermiculés, dos brun, croupion noir et plumes recourbées, miroir bleu bordé de blanc. Femelle : brune écaillée,
// sourcil clair et trait sombre dans l'œil, bec orange à selle sombre.
export function mallard(male, q = 1) {
  const K = .82;                                      // dessiné à 1/0,82 ; le bec, lui, est à sa vraie taille
  const S = new Sculpt(K)
    .add('corps', E([0, .022, 0], [.19, .086, .112]))
    .add('poitrine', E([.11, .025, 0], [.1, .078, .098]), .05)
    .add('poupe', E([-.15, .045, 0], [.1, .055, .075], {rz: -.3}), .04)
    .add('queue', E([-.245, .08, 0], [.055, .013, .042], {rz: -.4}), .02)
    .add('aile', E([-.07, .084, .046], [.175, .03, .046], {rz: .04, ry: .1, mirror: true}), .02)
    .add('cou', RC([.12, .06, 0], [.172, .16, 0], .056, .042), .035)
    .add('tete', E([.19, .2, 0], [.047, .036, .033], {rz: -.14}), .028)
    .add('joue', E([.198, .19, .01], [.033, .027, .021], {mirror: true}), .015)
    .add('front', RC([.2, .228, 0], [.233, .206, 0], .024, .0142), .018);
  const B = new Bird();
  const piv = [.12 * K, .07 * K, 0];
  const nA = [.12, .06], nB = [.172, .16], nL2 = (nB[0] - nA[0]) ** 2 + (nB[1] - nA[1]) ** 2;
  const neckS = (x, y) => ((x - nA[0]) * (nB[0] - nA[0]) + (y - nA[1]) * (nB[1] - nA[1])) / nL2;
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.207 * K, .207 * K, 0], [0, 0, 1]);
  const eyeR = .0048, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45], eyeU = eye.map(v => v / K);
  const C = male ? {
    head: col('#163c22'), ring: col('#e8e5dc'), breast: col('#5c2c1b'), flank: col('#aaa79f'), back: col('#6c5d4b'),
    wing: col('#878075'), prim: col('#3c3834'), spec: col('#1b2766'), black: col('#0d0e10'), tail: col('#d7d4cc'), belly: col('#c9c6be'),
  } : {
    head: col('#9a7a56'), crown: col('#4a3825'), brown: col('#7a5a3b'), breast: col('#8c6a47'), wing: col('#6c5136'),
    prim: col('#3e3022'), spec: col('#1b2766'), tail: col('#b09878'), belly: col('#a68a66'),
  };
  const headRig = {rig: [1, 0], piv};
  sculpt(B, S, [-.28, -.06, -.105, .22, .22, .105], res(q, .005, .02), (x, y, z, n, part) => {
    const s = neckS(x, y);
    let c, f = [.3, 0, 0, 0], rig = [0, 0], dens = 140;
    const head = part === 'tete' || part === 'joue' || part === 'front' || (part === 'cou' && s > .58);
    if (part === 'cou' || head) rig = [part === 'cou' ? sstep(.05, .7, s) : 1, 0];
    // zones aux bords adoucis (un sommet tous les 5 mm : une limite franche ferait des marches)
    const specW = part === 'aile' ? sstep(-.002, .006, Math.min(x + .148, -.1 - x)) * sstep(.003, -.003, y - .076) * sstep(-.003, .003, y - .068) * sstep(.85, .6, n[1]) : 0;
    const specEdge = part === 'aile' ? sstep(.012, .006, Math.min(x + .15, -.085 - x)) : 0;
    if (male) {
      if (head) { c = C.head; f = [.04, 0, .45, 1]; dens = 320; }
      else if (part === 'cou') {
        c = mixc(C.back, C.breast, sstep(-.6, -.2, n[0]));
        c = mixc(c, C.head, sstep(.53, .6, s));
        c = mixc(c, C.ring, sstep(.075, .03, Math.abs(s - .49)) * sstep(-.75, -.45, n[0]));
        f = [.25, 0, .1, sstep(.53, .6, s)];
        if (s > .55) dens = 260;
      } else if (part === 'aile') {
        c = mixc(C.wing, C.prim, sstep(-.165, -.19, x)); f = [.3, 0, .1, 0]; dens = 70;
        if (specW > 0) { const sp = mixc(C.spec, specEdge > .5 ? col('#f2f0ea') : C.spec, specEdge); c = mixc(c, sp, specW); f = [.3 * (1 - specW), 0, .4 * specW, .5 * specW]; }
      } else if (part === 'queue') { c = mixc(C.tail, C.black, sstep(.5, .85, n[1]) * sstep(.025, .012, Math.abs(z)) * sstep(-.29, -.25, x)); f = [.3, 0, .1, 0]; dens = 70; }
      else {
        c = mixc(C.flank, C.back, sstep(.078, .094, y));
        c = mixc(c, C.belly, sstep(-.005, -.02, y));
        c = mixc(c, C.breast, sstep(-.008, .008, x - (.095 - .4 * y)));
        const rump = sstep(-.158, -.172, x);
        c = mixc(c, C.belly, sstep(-.13, -.15, x) * (1 - rump) * sstep(.07, .05, y));
        c = mixc(c, C.black, rump);
        f = [.06 + .25 * sstep(.078, .094, y), (1 - rump) * sstep(.01, -.01, x - (.095 - .4 * y)), .3 * rump, 0];
        dens = 150;
      }
    } else {
      if (head) {
        const eyeLine = sstep(.0065, .0035, Math.abs(y - (eyeU[1] + (x - eyeU[0]) * .15))) * sstep(.15, .17, x) * sstep(eyeU[0] + .018, eyeU[0] + .01, x);
        const crown = Math.max(sstep(-.004, .004, y - (.222 - (x - .19) * .3)), part === 'cou' ? sstep(-.4, -.6, n[0]) * sstep(.55, .65, s) : 0);
        c = mixc(C.head, C.crown, Math.max(eyeLine, crown)); f = [.1, .7, 0, 0]; dens = 300;
      } else if (part === 'cou') { c = mixc(C.breast, C.head, sstep(.45, .6, s)); f = [1.5, .3, 0, 0]; dens = 150; }
      else if (part === 'aile') {
        c = mixc(C.wing, C.prim, sstep(-.165, -.19, x)); f = [1.6, 0, 0, 0]; dens = 55;
        if (specW > 0) { const sp = mixc(C.spec, col('#efe9df'), specEdge); c = mixc(c, sp, specW); f = [1.6 - 1.6 * specW, 0, .4 * specW, .5 * specW]; }
      } else if (part === 'queue') { c = C.tail; f = [1.5, 0, 0, 0]; dens = 60; }
      else { c = mixc(C.brown, C.breast, sstep(.02, .08, x)); c = mixc(c, C.belly, sstep(-.005, -.02, y)); f = [1.75, 0, 0, 0]; dens = 70; }
    }
    return {c, f, rig, piv, dens, wet: 1};
  }, {clipY: -.05, aoStep: .012, jit: .0011, jitScale: 90, calme: ['tete', 'joue', 'front']});
  // le bec
  // le bec : haut à la base (2 cm, autant que la jointure du front), arête presque droite, à peine creusée,
  // aussi large au bout qu'à la base (spatule), pointe arrondie et un peu relevée
  const bill = {base: [.226 * K, .2015 * K, 0], dir: -.17, L: .074, ts: .8, droit: true,
    wF: t => mix(.0108, .0121, t), huF: t => mix(.0116, .0043, sstep(.12, .7, t)), hdF: t => mix(.0092, .0029, sstep(.12, .75, t)),
    profil: t => -.0012 * Math.sin(PI * t) + .0012 * sstep(.8, 1, t),
    disp: (t, a) => {
      let d = 0;
      for (const sgn of [1, -1]) {                                   // narines : deux creux ovales en haut des flancs
        const an = PI / 2 - sgn * .78, u = (t - .2) / .045, v = (a - an) / .2;
        if (u * u + v * v < 1) d -= .0011 * (1 - u * u - v * v);
      }
      if (t > .86 && Math.abs(a - PI / 2) < .85) d += .0007 * sstep(.86, .92, t) * (1 - Math.abs(a - PI / 2) / .85);   // onglet
      if (Math.abs(Math.sin(a)) < .07) d -= .0004;                   // commissure
      return d;
    }};
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => {
    const [t, a] = p, top = Math.sin(a) > 0, side = Math.abs(Math.sin(a));
    let c;
    const nostril = [1, -1].some(sgn => { const u = (t - .2) / .045, v = (a - (PI / 2 - sgn * .78)) / .2; return u * u + v * v < .7; });
    if (male) c = top ? mixc(col('#a8a83c'), col('#d0c043'), sstep(.1, .7, t)) : col('#c89c3c');
    else {
      const sad = top && t > .1 && t < .8 && side > .55 + .15 * Math.sin(t * 40 + a * 7) * .5;
      c = sad ? col('#3b2a1c') : top ? col('#cf7a2c') : col('#d88a36');
    }
    if (top && t > .89 && Math.abs(a - PI / 2) < .95) c = col('#111010');           // onglet noir
    if (nostril) c = mixc(c, col('#1a140c'), .85);
    if (side < .08) c = mixc(c, col('#2a2014'), .7);                                 // commissure sombre
    const lam = top && side < .3 && t < .85 ? -1 : 0;                                // lamelles au bord de la mandibule
    return {c, f: [0, lam, .55, 0], rig: [1, 0], piv};
  }, i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) {
    const ec = [eye[0], eye[1], eye[2] * sz];
    B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, male ? '#2a1a0e' : '#2a1a0e', .7)(x, y, z), ...headRig}));
  }
  if (male) for (const sz of [.0032, -.0032]) {                       // deux petites plumes noires recourbées vers le haut
    const tg = tubeAlong([[-.238, .088, sz], [-.239, .104, sz], [-.232, .1135, sz * 1.2], [-.223, .1145, sz * 1.4]].map(p => p.map(v => v * K)),
      t => .0028 * (1 - .6 * t), res(q, 16, 6), res(q, 8, 4), {flat: 2.6});
    B.pushGeo(tg.g, () => ({c: col('#0d0e10'), f: [0, 0, .5, .5]}));
  }
  // les grandes plumes de l'aile repliée : rémiges primaires dont les pointes se croisent sur le croupion, tertiaires par-dessus
  {
    const sdf = (x, y, z) => S.d(x, y, z);
    const prim = [0, 1, 2, 3].map(k => ({path: [[-.06 - k * .008, .052 - k * .004], [-.17, .034 - k * .003], [-.262 + k * .008, -.006 + k * .0015]].map(([x, z]) => [x * K, z * K]),
      w: plumeW(.0105 * K), e: .0011, lift: t => .0012 + k * .0007 + .002 * t, c: male ? '#3e3833' : '#3a2e22', tige: '#6a625a', bord: male ? '#4a443e' : '#6a5440', tilt: .12}));
    const tert = [0, 1, 2].map(k => ({path: [[-.005 - k * .02, .05 - k * .007], [-.1 - k * .02, .046 - k * .006], [-.185 - k * .01, .03 - k * .005]].map(([x, z]) => [x * K, z * K]),
      w: plumeW(.0135 * K, .45), e: .0012, lift: t => .0045 + k * .0012 + .0015 * t, tilt: .18,
      c: male ? (k === 2 ? '#8a7c6c' : '#8f877c') : '#5c432c', bord: male ? (k === 2 ? '#5c3422' : '#a29a8e') : '#b39272', tige: male ? '#6c6258' : '#3a2a1a'}));
    poser(B, sdf, [...prim, ...tert], q);
  }
  const geo = B.geometry();
  geo.userData = {tris: B.tris, name: male ? 'colvert' : 'cane',
    spine: [[-.29 * K, .1 * K], [.12 * K, .06 * K], [.19 * K, .2 * K], [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L]],
    bill: {tip: [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L], dir: bill.dir, o: bill},
    expect: {len: [.5, .65], bill: [.05, .06], ratio: [.4, .55], neckHead: [.8, 1.6]}, foot: [.22, .125], sdf: (x, y, z) => S.d(x, y, z),
    body: {sdf: S.only(['corps', 'poitrine', 'poupe', 'aile']), c: [0, .02 * K], ang: 0}, neck: {a: [nA[0] * K, nA[1] * K], b: [nB[0] * K, nB[1] * K], head: [.19 * K, .2 * K]}};
  return geo;
}

// =============================================================================================
// Cygne tuberculé (Cygnus olor) : 150 cm. Corps bas sur l'eau, ailes un peu relevées en voûte, cou en S,
// bec orange au tubercule noir, lorums noirs, onglet noir ; tête et cou parfois teintés de roux.
export function swan(q = 1) {
  // Cou épais jusqu'à la tête (IMG_3019 : à 13 m, un cou trop fin donnait un air de jouet), 7 à 8 cm de diamètre en haut.
  const neck = [[.272,.107,0,.097],[.353,.197,0,.07],[.39,.317,0,.054],
    [.372,.432,0,.045],[.34,.523,0,.039],[.361,.6,0,.036],[.42,.64,0,.036]];
  // Dos bombé, les rémiges retombent vers une queue étroite qui effleure l'eau.
  // La silhouette n'a pas de bourrelet vertical à l'arrière.
  const S = new Sculpt()
    .add('corps', E([0,.058,0],[.408,.162,.213]))
    .add('poitrine', E([.238,.073,0],[.157,.13,.166]),.076)
    .add('poupe', E([-.294,.089,0],[.142,.101,.142],{rz:.13}),.063)
    .add('queue', E([-.418,.117,0],[.081,.025,.077],{rz:-.17}),.029)
    .add('aile', E([-.05,.146,.094],[.345,.111,.111],{rz:.012,ry:.07,mirror:true}),.05)
    .add('voute', E([-.092,.192,.068],[.273,.081,.078],{rz:.038,ry:.13,mirror:true}),.034)
    .add('cou', chain(neck), .06)
    .add('tete', E([.467, .652, 0], [.076, .045, .038], {rz: -.34}), .03)
    .add('tubercule', E([.521, .667, 0], [.024, .018, .014], {rz: -.6}), .008);
  const B = new Bird();
  const piv = [.3, .16, 0];
  const bill = {base: [.508, .633, 0], dir: -.45, L: .128, w0: .0193, w1: .0135, hu0: .0178, hu1: .005, hd0: .012, hd1: .0035, ts: .82,
    profil: t => -.003 * Math.sin(PI * t), ew: .8, eh: .9, wl: .9,
    disp: (t, a) => {
      let d = 0;
      for (const sgn of [1, -1]) { const u = (t - .3) / .05, v = (a - (PI / 2 - sgn * .8)) / .2; if (u * u + v * v < 1) d -= .0014 * (1 - u * u - v * v); }
      if (t > .88 && Math.abs(a - PI / 2) < .9) d += .0009;
      return d;
    }};
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.49, .648, 0], [0, 0, 1]);
  const eyeR = .0073, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .31];
  const white = col('#fffdf7');
  sculpt(B, S, [-.56, -.1, -.3, .6, .72, .3], res(q, .011, .04), (x, y, z, n, part) => {
    let c = white, f = [.2, 0, 0, 0], rig = [0, 0], dens = 96;
    if (part === 'cou') { rig = [sstep(.145, .29, y), 0]; f = [.15, .2, 0, 0]; dens = 220; if (y > .5) c = mixc(white, col('#e6dac4'), .3 * sstep(.5, .64, y)); }
    if (part === 'tete' || part === 'tubercule') {
      rig = [1, 0]; f = [.1, .2, 0, 0]; dens = 300; c = mixc(white, col('#e2d2b6'), .4);
      // lorum noir : du tubercule à l'œil, en triangle
      if (part === 'tubercule') { c = col('#0b0b0c'); f = [0, 0, .45, 0]; }
    }
    if (part === 'aile' || part === 'voute') { f = [.245, 0, .018, 0]; dens = 65; if (x < -.32) { f = [.45, 0, 0, 0]; dens = 30; } }
    if (part === 'queue') { f = [.5, 0, 0, 0]; dens = 50; }
    return {c, f, rig, piv, dens, wet: 1};
  }, {clipY: -.06, aoStep: .022, jit: .0015, jitScale: 50, couture: null, calme: ['tete', 'tubercule']});
  ailesCygne(B,S.only(['corps','poitrine','poupe','aile','voute','queue']),q);
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => {
    const [t, a] = p, top = Math.sin(a) > 0, side = Math.abs(Math.sin(a));
    let c = top ? col('#e67533') : col('#cf5324');
    if (t < .1) c = col('#0b0b0c');                                             // la base noire, dans le prolongement du tubercule
    if (top && t > .87 && Math.abs(a - PI / 2) < 1) c = col('#151313');
    if (side < .1) c = mixc(c, col('#121010'), .85);                              // bords noirs
    const nostril = [1, -1].some(sgn => { const u = (t - .3) / .05, v = (a - (PI / 2 - sgn * .8)) / .2; return u * u + v * v < .7; });
    if (nostril) c = col('#1a0e08');
    return {c, f: [0, 0, .5, 0], rig: [1, 0], piv};
  }, i => bg.par.slice(i * 2, i * 2 + 2));
  const sansMasque=B.I.length;
  // lorum noir : une bande qui s'élargit de l'œil (pris dedans) jusqu'au tubercule, aux bords nets, en décalque fin
  {
    const head = S.only(['tete', 'tubercule']), sdf = (x, y, z) => S.d(x, y, z);
    decal(B, head, [eye[0] - .03, eye[1] - .035, -.05, .56, eye[1] + .03, .05], .0016, (x, y, z) => {
      const u = (x - eye[0]) / (.52 - eye[0]);
      const hw = .007 + .009 * clamp(u), w = sstep(-.4, -.12, u) * sstep(1.4, 1.2, u) * sstep(hw + .0025, hw, Math.abs(y - (eye[1] - .002 - u * .011))) * sstep(.003, .007, Math.abs(z));
      return {w, c: mixc(mixc(white, col('#e2d2b6'), .4), col('#0b0b0c'), sstep(.15, .6, w)), f: [0, 0, .4 * w, 0], rig: [1, 0], piv, dens: 300};
    }, sdf);
  }
  for (const sz of [1,-1]) {
    const ec=[eye[0], eye[1], eye[2]*sz];
    const iris=eyePaint(ec,'#503422',.67);
    B.pushGeo(eyeGeo(ec,eyeR,q),(x,y,z)=>({...iris(x,y,z),rig:[1,0],piv}));
    if(q){
      const reflet=[ec[0]+.0017,ec[1]+.0028,ec[2]+sz*.0064];
      B.pushGeo(eyeGeo(reflet,.00115,0),()=>({c:[.87,.88,.85], f:[0,0,.7,0],rig:[1,0],piv}));
    }
  }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'cygne', spine: [[-.479,.117], ...neck.map(p => [p[0], p[1]]), [.47, .655], tip],
    bill: {tip, dir: bill.dir, o: bill}, expect: {len: [1.4, 1.6], bill: [.07, .11], ratio: [.33, .5], neckBase: [2.2, 3]}, foot: [.6, .26], sdf: (x, y, z) => S.d(x, y, z),
    body: {sdf: S.only(['corps', 'poitrine', 'poupe', 'aile', 'voute']), c: [0, .058], ang: 0}, neckR: [neck[0][3], neck[neck.length - 1][3]]};
  if(!q)geo.userData.sansMasque=sansMasque;
  return geo;
}

// =============================================================================================
// Gallinule poule-d'eau (Gallinula chloropus) : 33 cm. Ardoise, dos brun olive, liseré blanc au flanc, sous-caudales
// blanches à centre noir, queue relevée ; plaque frontale rouge, bec rouge à pointe jaune ; œil rouge.
export function moorhen(q = 1) {
  const S = new Sculpt()
    .add('corps', E([0, .034, 0], [.102, .057, .058]))
    .add('poitrine', E([.052, .033, 0], [.062, .053, .053]), .03)
    .add('poupe', E([-.064, .057, 0], [.062, .041, .045], {rz: -.5}), .03)
    .add('queue', E([-.112, .095, 0], [.043, .011, .027], {rz: -.85}), .015)
    .add('souscaudale', E([-.103, .083, .014], [.03, .019, .014], {rz: -.8, mirror: true}), .01)
    .add('aile', E([-.018, .07, .033], [.08, .022, .026], {rz: -.06, ry: .12, mirror: true}), .008)
    .add('cou', RC([.06, .058, 0], [.085, .095, 0], .026, .0165), .017)
    .add('tete', E([.097, .111, 0], [.024, .0205, .0168]), .012)
    .add('plaque', E([.116, .119, 0], [.011, .013, .0065], {rz: -.9}), .006);
  const B = new Bird();
  const piv = [.067, .065, 0], tpiv = [-.062, .065, 0];
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.106, .115, 0], [0, 0, 1]);
  const eyeR = .0034, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45];
  sculpt(B, S, [-.18, -.04, -.08, .16, .175, .08], res(q, .0035, .015), (x, y, z, n, part) => {
    let c = col('#2a2c35'), f = [.3, 0, .05, 0], rig = [0, 0], dens = 220, pv = piv;
    if (part === 'cou') rig = [sstep(.065, .1, y), 0];
    if (part === 'tete') rig = [1, 0];
    if (part === 'plaque') { c = col('#b8231a'); f = [0, 0, .6, 0]; rig = [1, 0]; }
    const brown = col('#4a4230');
    if (part === 'aile') { c = brown; f = [.45, 0, .05, 0]; dens = 110; }
    else if (part === 'corps' || part === 'poupe') { c = mixc(c, brown, sstep(.07, .084, y)); }
    // liseré blanc du flanc : des traits le long du haut des flancs
    if (part === 'corps' || part === 'aile' || part === 'poupe') {
      const w = sstep(.004, .0015, Math.abs(y - (.06 + (x + .02) * .12))) * sstep(.03, .04, Math.abs(z)) * sstep(-.075, -.06, x) * sstep(.045, .03, x) * sstep(-.95, -.75, Math.sin(x * 210 + 1));
      c = mixc(c, col('#ecebe6'), w); f = [f[0] * (1 - w), 0, f[2], 0];
    }
    if (part === 'souscaudale' || part === 'poupe' || part === 'queue') {
      const ut = part === 'souscaudale' ? 1 : part === 'poupe' ? sstep(-.085, -.108, x) * sstep(.055, .078, y) : 0;
      c = mixc(c, mixc(col('#121214'), col('#f2f1ed'), sstep(.004, .009, Math.abs(z))), ut);
      rig = [0, part === 'queue' ? 1 : Math.max(ut, part === 'poupe' ? sstep(-.08, -.108, x) : 0)]; pv = tpiv;
      if (part === 'queue') { c = col('#17181c'); dens = 90; }
    }
    return {c, f, rig, piv: pv, dens, wet: 1};
  }, {clipY: -.03, aoStep: .008, jit: .0007, jitScale: 160, calme: ['tete', 'plaque']});
  // rémiges primaires sombres sur le croupion
  poser(B, (x, y, z) => S.d(x, y, z), [0, 1, 2].map(k => ({path: [[-.005 - k * .006, .032 - k * .003], [-.05, .025 - k * .002], [-.09 + k * .005, .008 - k * .001]],
    w: plumeW(.0072), e: .0008, lift: t => .001 + k * .0005 + .0012 * t, tilt: .15, c: '#2c2820', bord: '#3d3729', tige: '#4a4436'})), q);
  const bill = {base: [.111, .109, 0], dir: -.22, L: .036, w0: .0058, w1: .002, hu0: .0068, hu1: .0012, hd0: .0058, hd1: .001, ts: 1, pointe: .7, ew: .9, eh: .95};
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => ({c: p[0] > .58 ? col('#e2c128') : mixc(col('#b8231a'), col('#c83a1a'), p[0]), f: [0, 0, .6, 0], rig: [1, 0], piv}),
    i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) { const ec = [eye[0], eye[1], eye[2] * sz]; B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, '#a0160e', .5)(x, y, z), rig: [1, 0], piv})); }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'poule-d-eau', spine: [[-.143, .128], [-.06, .09], [.06, .075], [.097, .111], tip],
    bill: {tip, dir: bill.dir, o: bill, plaque: true}, expect: {len: [.3, .38], bill: [.02, .028], ratio: [.45, .6]}, foot: [.13, .07], sdf: (x, y, z) => S.d(x, y, z),
    body: {sdf: S.only(['corps', 'poitrine', 'poupe', 'aile']), c: [0, .034], ang: 0}};
  return geo;
}

// =============================================================================================
// Héron cendré (Ardea cinerea) debout, à l'affût : 95 cm, bec en poignard de 12 cm, jaune ; front et calotte blancs,
// large sourcil noir jusqu'à la nuque et deux longues plumes noires ; cou blanc grisâtre rayé de noir devant,
// cou replié en S ; dos et ailes gris, épaule noire, rémiges noires ; pattes brun jaunâtre.
export function heronStanding(q = 1) {
  // au repos le héron est massif : corps profond (38 cm de long, 17 de haut), ailes repliées qui couvrent les flancs
  // jusqu'à la queue, plumes de la poitrine qui pendent, cou épais à la base
  const neck = [[.1, .7, 0, .045], [.165, .785, 0, .03], [.135, .87, 0, .022], [.16, .945, 0, .019], [.2, .985, 0, .0185]];
  const S = new Sculpt()
    .add('corps', E([0, .62, 0], [.19, .078, .075], {rz: .55}))
    .add('poitrine', E([.085, .655, 0], [.08, .088, .072], {rz: .3}), .05)
    .add('aile', E([-.04, .655, .05], [.225, .08, .048], {rz: .5, ry: .05, mirror: true}), .02)
    .add('queue', E([-.21, .5, 0], [.055, .014, .048], {rz: .75}), .02)
    .add('plumes', E([.11, .63, 0], [.035, .1, .035], {rz: .1}), .03)
    .add('cou', chain(neck), .04)
    .add('tete', E([.223, .992, 0], [.046, .028, .026], {rz: -.05}), .015);
  const B = new Bird();
  const piv = [.1, .7, 0];
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.244, .996, 0], [0, 0, 1]);
  const eyeR = .0055, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45];
  sculpt(B, S, [-.32, .42, -.12, .3, 1.04, .12], res(q, .006, .021), (x, y, z, n, part) => {
    let c = col('#8b929b'), f = [.35, 0, 0, 0], rig = [0, 0], dens = 120;
    if (part === 'corps' && n[1] < -.2) c = col('#b9bcbe');
    if (part === 'aile') {
      c = mixc(col('#9aa1aa'), col('#4a4e55'), sstep(-.17, -.23, x)); f = [.26, 0, .03, 0]; dens = 80;
      c = mixc(c, col('#23252a'), sstep(.085, .115, x) * sstep(.7, .4, n[1]));                                // épaule noire
    }
    if (part === 'queue') { c = col('#5a6068'); dens = 60; }
    if (part === 'plumes' || part === 'poitrine') {
      c = col('#dcdbd6'); f = [.1, .5, 0, 0]; dens = 260;
      if (n[0] > .2 && Math.abs(z) < .02 && Math.sin(z * 700) > .2) c = col('#3a3b3f');          // longues plumes rayées
    }
    if (part === 'cou') {
      rig = [sstep(.7, .93, y), 0]; c = col('#d9d8d3'); f = [.1, .4, 0, 0]; dens = 300;
      if (n[0] > .35 && Math.abs(z) < .009 && Math.sin(y * 260) > -.2) c = col('#24252a');          // raies noires devant
    }
    if (part === 'tete') {
      rig = [1, 0]; c = col('#efeee9'); f = [.05, .2, 0, 0]; dens = 400;
      // sourcil noir : de l'œil à la nuque, au-dessus de la ligne de l'œil ; le milieu du front et de la calotte reste blanc
      const above = y - (eye[1] - .001 + (eye[0] - x) * .12);
      const st = sstep(eye[0] + .012, eye[0] + .002, x) * sstep(-.001, .003, above) * (1 - sstep(.0075, .0035, Math.abs(z)) * sstep(eye[0] - .03, eye[0] - .005, x));
      c = mixc(c, col('#16171b'), st);   // sourcil noir jusqu'à la nuque
    }
    return {c, f, rig, piv, dens, wet: 0};
  }, {aoStep: .016, jit: .0016, jitScale: 70, calme: ['tete']});
  {
    const sdf = (x, y, z) => S.d(x, y, z);
    // scapulaires grises en longues plumes sur le dos, rémiges primaires noires dont les pointes dépassent la queue
    const scap = [0, 1, 2].map(k => ({path: [[.08 - k * .03, .045 - k * .004], [-.06 - k * .03, .05 - k * .004], [-.2 - k * .02, .033 - k * .003, .53 - k * .01]],
      w: plumeW(.02, .5), e: .0018, lift: t => .0015 + k * .001 + .0015 * t, tilt: .15, c: '#a2a9b2', bord: '#bcc2c9', tige: '#8a9199', yMax: 1.5}));
    const prim = [0, 1, 2, 3].map(k => ({path: [[-.0 - k * .01, .056 - k * .004], [-.14, .046 - k * .004], [-.275 + k * .01, .008 + k * .002, .468 + k * .004]],
      w: plumeW(.016), e: .0016, lift: t => .0015 + k * .001 + .003 * t, tilt: .12, c: '#2a2c31', bord: '#3b3e44', tige: '#585b61', yMax: 1.5}));
    poser(B, sdf, [...prim, ...scap], q, {dens: 60});
    // les longues plumes de la poitrine, qui pendent
    for (let i = 0; i < 9; i++) {
      const zz = (i - 4) * .0055, L = 1 - .5 * Math.abs(zz) / .022;
      const pg = tubeAlong([[.12, .72, zz * .7], [.152, .655, zz], [.162, .6 - .02 * L, zz * 1.1], [.152, .62 - .1 * L, zz * 1.15]], t => .0048 * (1 - .8 * t), res(q, 14, 5), res(q, 6, 3), {flat: 2.6});
      B.pushGeo(pg.g, (x, y) => ({c: mixc(col('#e0dfda'), col('#c9c9c6'), sstep(.62, .52, y)), f: [0, .35, .05, 0], dens: 260}));
    }
  }
  const bill = {base: [.25, .992, 0], dir: -.09, L: .136, w0: .0085, w1: .0005, hu0: .0095, hu1: .0005, hd0: .0085, hd1: .0005, ts: 1, pointe: 1, ew: .95, eh: .9, wl: .95,
    profil: t => -.001 * Math.sin(PI * t)};
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => {
    const [t, a] = p, top = Math.sin(a) > 0;
    let c = top ? mixc(col('#9a8a48'), col('#d8a63a'), sstep(0, .4, t)) : col('#d9ad42');
    if (Math.abs(Math.sin(a)) < .08) c = mixc(c, col('#4a3a1a'), .6);
    return {c, f: [0, 0, .55, 0], rig: [1, 0], piv};
  }, i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) {
    const ec = [eye[0], eye[1], eye[2] * sz]; B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, '#e2c62a', .45)(x, y, z), rig: [1, 0], piv}));
    // les deux longues plumes de la nuque
    const cg = tubeAlong([[.205, 1.007, .004 * sz], [.15, 1.008, .006 * sz], [.08, .994, .008 * sz], [.035, .975, .01 * sz]], t => .0032 * (1 - .8 * t), res(q, 14, 5), res(q, 6, 3), {flat: 1.6});
    B.pushGeo(cg.g, () => ({c: col('#141519'), f: [0, 0, .3, 0], rig: [1, 0], piv}));
  }
  // pattes : tibia emplumé en haut, nu ensuite ; tarse ; doigts (trois devant, un derrière)
  const leg = col('#a08a4c');
  for (const sz of [1, -1]) {
    const tib = tubeAlong([[.005, .6, .036 * sz], [.012, .48, .04 * sz], [.02, .36, .042 * sz]], t => mix(.013, .0088, t), res(q, 12, 3), res(q, 12, 6));
    B.pushGeo(tib.g, (x, y) => ({c: y > .5 ? col('#878e96') : leg, f: [y > .5 ? .3 : 0, 0, .2, 0]}));
    const tar = tubeAlong([[.02, .36, .042 * sz], [.012, .2, .045 * sz], [.002, .025, .047 * sz]], t => mix(.0086, .0072, t), res(q, 12, 3), res(q, 12, 6));
    B.pushGeo(tar.g, () => ({c: leg, f: [0, 0, .25, 0]}));
    for (const [ang, L] of [[-.45, .1], [0, .11], [.45, .095], [PI, .05]]) {
      const ax = Math.cos(ang), az = Math.sin(ang) * sz;
      const tg = tubeAlong([[.002, .022, .047 * sz], [.002 + ax * L * .5, .008, .047 * sz + az * L * .5], [.002 + ax * L, .004, .047 * sz + az * L]], t => .0042 * (1 - .6 * t), res(q, 6, 2), res(q, 6, 4));
      B.pushGeo(tg.g, () => ({c: leg, f: [0, 0, .25, 0]}));
    }
  }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'heron', spine: [[-.25, .462], [-.08, .565], [.1, .7], ...neck.slice(1).map(p => [p[0], p[1]]), [.223, .992], tip],
    bill: {tip, dir: bill.dir, o: bill}, expect: {len: [.9, .98], bill: [.11, .13], height: [.85, 1.05], ratio: [.4, .5], bodyLen: [.34, .46]}, sdf: (x, y, z) => S.d(x, y, z),
    body: {sdf: S.only(['corps', 'poitrine', 'aile']), c: [0, .62], ang: .55}};
  return geo;
}

// =============================================================================================
// Oiseaux en vol : corps sculpté (plus grossier, on les voit de loin), ailes en nappe subdivisée, cambrées, aux
// rémiges écartées en doigts pour le héron et le milan ; couleurs par zone de l'aile (couvertures, rémiges).
// wing : contour [x, z] de l'aile gauche, paint(spanFrac, chordFrac) → couleur ; camber (m), droop (m au bout).
function wingSheet(B, outline, y0, paint, {camber = .01, droop = 0, levels = 2, dens = 40, scallop = .4, mobile = true} = {}) {
  const span = Math.max(...outline.map(p => p[1]));
  const shape = outline.map(p => new T.Vector2(p[0], p[1]));
  const tris = T.ShapeUtils.triangulateShape(shape, []);
  let P = outline.map(p => [p[0], p[1]]), I = tris.flat();
  for (let l = 0; l < levels; l++) {                          // subdivision par milieux
    const mid = new Map(), NI = [];
    const m = (a, b) => { const k = a < b ? a + ',' + b : b + ',' + a; if (!mid.has(k)) { mid.set(k, P.length); P.push([(P[a][0] + P[b][0]) / 2, (P[a][1] + P[b][1]) / 2]); } return mid.get(k); };
    for (let t = 0; t < I.length; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2], ab = m(a, b), bc = m(b, c), ca = m(c, a); NI.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca); }
    I = NI;
  }
  // corde locale : bords d'attaque et de fuite du contour à l'envergure z
  const chord = z => {
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < outline.length; i++) {
      const a = outline[i], b = outline[(i + 1) % outline.length];
      if ((a[1] - z) * (b[1] - z) <= 0 && a[1] !== b[1]) { const x = a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]); lo = Math.min(lo, x); hi = Math.max(hi, x); }
    }
    return lo > hi ? [0, 0] : [lo, hi];
  };
  for (const side of [1, -1]) {
    const pos = [], meta = [];
    for (const [x, z] of P) {
      const [lo, hi] = chord(Math.min(z, span - 1e-4)), cf = hi > lo ? (hi - x) / (hi - lo) : 0, sf = z / span;
      const y = y0 + camber * Math.sin(PI * clamp(cf)) * (1 - .6 * sf) + droop * sf * sf;
      pos.push(x, y, z * side); meta.push(sf, cf);
    }
    const idx = side < 0 ? I : I.map((_, k) => I[k - (k % 3) + [0, 2, 1][k % 3]]);
    // Dans le plan XZ le sens positif de la triangulation regarde vers
    // le bas. Orienter le dessus vers le ciel, suivre la cambrure.
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx); g.computeVertexNormals();
    B.push(pos, g.attributes.normal.array, idx, (x, y, z, n, m) => ({
      c: paint(m[0], m[1]), f: [scallop, 0, 0, 0], dens, flap: mobile ? Math.min(1, m[0]) : 0
    }), i => meta.slice(i * 2, i * 2 + 2));
  }
}

// corps d'oiseau en vol (axe x) : longueur len, couleurs dessus et dessous, tête
function flyerBody(B, len, {top, under, head, bill = '#1a1a1a', billL = .07, neck = 0, legs = 0, legCol = '#8c7846', tail = 0, tailCol = null, q = 0}) {
  const S = new Sculpt()
    .add('corps', E([0, 0, 0], [len * .3, len * .085, len * .095]))
    .add('poitrine', E([len * .14, -.005 * len, 0], [len * .14, len * .085, len * .088]), len * .04)
    .add('tete', E([len * (.31 + neck), len * .025, 0], [len * .075, len * .06, len * .055]), len * .05);
  if (neck) S.add('cou', RC([len * .2, 0, 0], [len * (.31 + neck), len * .02, 0], len * .06, len * .045), len * .03);
  if (tail) S.add('queue', E([-len * (.3 + tail * .5), 0, 0], [len * tail * .6, len * .01, len * .07]), len * .03);
  const h = len / (q > 0 ? 70 : q === 0 ? 34 : 22);
  sculpt(B, S, [-len * (.4 + tail), -len * .12, -len * .14, len * (.42 + neck), len * .12, len * .14], h, (x, y, z, n, part) => {
    const c = part === 'tete' || part === 'cou' ? col(head || top) : n[1] > -.1 ? col(top) : col(under);
    return {c, f: [.3, 0, part === 'tete' ? .2 : 0, 0], dens: 400 / len};
  }, {aoStep: len * .03});
  const bx = len * (.38 + neck);
  const bg = billGeo({base: [bx - len * .02, len * .02, 0], dir: -.05, L: billL, w0: len * .022, w1: .0005, hu0: len * .022, hu1: .0005, hd0: len * .018, hd1: .0005, ts: 1, pointe: 1}, 0);
  B.pushGeo(bg.g, () => ({c: col(bill), f: [0, 0, .5, 0]}));
  if (legs) for (const sz of [1, -1]) {
    const lg = tubeAlong([[-len * .15, -len * .03, .025 * sz], [-len * .15 - legs * .5, -len * .045, .028 * sz], [-len * .15 - legs, -len * .05, .028 * sz]], t => .007 * (1 - .3 * t), 6, 5);
    B.pushGeo(lg.g, () => ({c: col(legCol), f: [0, 0, .2, 0]}));
  }
  return S;
}

export function heronFlying(q = 0) {
  const B = new Bird();
  // cou replié contre les épaules (tête en retrait), pattes tendues derrière ; envergure 1,8 m
  flyerBody(B, .62, {top: '#8f969f', under: '#a9adb1', head: '#e4e3de', bill: '#d8a63a', billL: .12, neck: -.04, legs: .38, q});
  const span = .9, arm = .5;
  const ol = [[.11, .02], [.14, arm * .6], [.12, arm], [.07, .7], [.02, .82], [-.03, .88],
    [-.07, .9], [-.09, .84], [-.1, .87], [-.12, .8], [-.13, .82], [-.15, .74], [-.16, .7], [-.17, .6], [-.2, .45], [-.2, .2], [-.15, .02]];
  wingSheet(B, ol, .01, (sf, cf) => {
    if (sf > .55) return col(cf < .25 ? '#3a3d44' : '#1c1e23');                   // rémiges primaires noires
    if (cf > .55) return col(sf < .5 && cf < .7 && sf > .4 ? '#23252a' : '#a0a7b0');   // couvertures claires
    return col('#4e545c');                                                          // rémiges secondaires gris sombre
  }, {camber: .025, droop: -.05, dens: 25});
  const g = B.geometry(); g.userData = {tris: B.tris, name: 'heron-vol', span: span * 2};
  return g;
}

export function kiteFlying(q = 0) {
  const B = new Bird();
  flyerBody(B, .55, {top: '#4c3422', under: '#5a3e28', head: '#9a8c7c', bill: '#2a2a2a', billL: .04, tail: .5, q});
  const ol = [[.1, .03], [.13, .38], [.09, .55], [.03, .72], [-.02, .76], [-.05, .7], [-.07, .74], [-.09, .66], [-.1, .68], [-.12, .58], [-.14, .4], [-.13, .03]];
  wingSheet(B, ol, .01, (sf, cf) => col(sf > .7 ? '#1e1610' : cf > .6 ? '#6a4a30' : sf > .5 && cf < .4 ? '#8a7a68' : '#4a3424'), {camber: .02, droop: .04, dens: 30, scallop: .6});
  // queue un peu fourchue
  const tail = [[-.2, .0], [-.2, .05], [-.5, .1], [-.47, .03], [-.5, 0]];
  wingSheet(B, tail, 0, () => col('#5a3c26'), {mobile: false, camber: 0, levels: 1, dens: 30});
  const g = B.geometry(); g.userData = {tris: B.tris, name: 'milan', span: 1.5};
  return g;
}

// petits oiseaux en vol : hirondelle, martinet, étourneau, corneille, sterne, pigeon, martin-pêcheur
export function smallFlyer({len, span, body, under, wingCol, wingTip = null, tailFork = false, sickle = false, head, bill = '#151515', billL, cover = null, q = -1}) {
  const B = new Bird();
  flyerBody(B, len, {top: body, under, head: head || body, bill, billL: billL ?? len * .12, q});
  const h = span / 2;
  const ol = sickle
    ? [[len * .08, .0], [len * .12, h * .25], [len * .05, h * .6], [-len * .15, h], [-len * .14, h * .82], [-len * .1, h * .4], [-len * .1, 0]]
    : [[len * .1, 0], [len * .12, h * .4], [len * .02, h * .8], [-len * .08, h], [-len * .16, h * .9], [-len * .14, h * .5], [-len * .12, 0]];
  wingSheet(B, ol, len * .03, (sf, cf) => col(wingTip && sf > .55 ? wingTip : cover && cf > .55 && sf < .5 ? cover : wingCol), {camber: len * .05, levels: 2, dens: 300 / len, scallop: .3});
  const tl = len * (tailFork ? .62 : .32);
  const tail = tailFork
    ? [[-len * .22, 0], [-len * .22, len * .07], [-len * .22 - tl, len * .16], [-len * .22 - tl * .55, len * .05], [-len * .22 - tl * .45, 0]]
    : [[-len * .22, 0], [-len * .22, len * .06], [-len * .22 - tl, len * .09], [-len * .22 - tl, 0]];
  wingSheet(B, tail, 0, () => col(wingCol), {mobile: false, camber: 0, levels: 1, dens: 300 / len});
  const g = B.geometry(); g.userData = {tris: B.tris};
  return g;
}

// Corneille noire posée (46 cm) : corps, queue, gros bec, pattes noires.
export function crowStanding(q = 0, color = '#121316') {
  const B = new Bird();
  const S = new Sculpt()
    .add('corps', E([0, .2, 0], [.15, .082, .078], {rz: .25}))
    .add('poitrine', E([.07, .2, 0], [.075, .08, .07]), .03)
    .add('queue', E([-.2, .15, 0], [.11, .012, .045], {rz: .18}), .02)
    .add('aile', E([-.05, .22, .05], [.16, .045, .03], {rz: .2, mirror: true}), .01)
    .add('cou', RC([.1, .22, 0], [.15, .27, 0], .05, .04), .02)
    .add('tete', E([.165, .285, 0], [.055, .045, .042]), .02);
  sculpt(B, S, [-.33, .08, -.1, .24, .35, .1], res(q, .006, .017), (x, y, z, n, part) => ({c: col(color), f: [.3, 0, .35, .15], dens: 140}), {aoStep: .012});
  const bg = billGeo({base: [.2, .28, 0], dir: -.12, L: .068, w0: .011, w1: .001, hu0: .013, hu1: .0015, hd0: .01, hd1: .001, ts: 1, pointe: .8,
    profil: t => .004 * Math.sin(PI * t * .8) - .004 * t * t}, 0);
  B.pushGeo(bg.g, () => ({c: col('#151515'), f: [0, 0, .6, 0]}));
  for (const sz of [1, -1]) {
    const lg = tubeAlong([[.0, .14, .03 * sz], [.01, .07, .032 * sz], [.02, .0, .034 * sz]], t => .007 * (1 - .25 * t), 6, 5);
    B.pushGeo(lg.g, () => ({c: col('#1a1a1a'), f: [0, 0, .3, 0]}));
  }
  const g = B.geometry(); g.userData = {tris: B.tris, name: 'corneille'};
  return g;
}
