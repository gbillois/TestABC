// Les oiseaux vus de près, sculptés par champs de distance (fauna/sdf.js), aux mesures des guides de terrain
// (Svensson et al., « Le guide ornitho », Delachaux 2010 ; longueurs bec compris, queue comprise) :
//   canard colvert 50 à 65 cm, bec 5 à 6 cm ; cygne tuberculé 140 à 160 cm ; gallinule poule-d'eau 30 à 38 cm, bec et
//   plaque 3 à 4 cm ; héron cendré 90 à 98 cm, bec 11 à 13 cm.
// Chaque espèce rend sa géométrie et ses mesures (`meta`) ; tools/banc-faune/mesures.mjs les vérifie.
// q = 1 : modèle de près (moins de 40 m) ; q = 0 : modèle de loin, même forme en moins de triangles.
import * as T from 'three';
import {E, RC, chain, Sculpt, surfaceNets, ambientOcclusion, loft, tubeAlong, Bird, surfaceAlong, col, mixc, sstep, clamp, mix} from './sdf.js';

const PI = Math.PI;
const res = (q, near, far) => (q ? near : far);

// Un bec en loft : base (centre de la section), direction (rad, négatif = vers le bas), longueur, profils.
// Profils : demi-largeur w0 → w1, dessus hu0 → hu1, dessous hd0 → hd1 ; spatule : la pointe s'arrondit en plan à partir de ts.
// creux(t, ang) / bosse : narines, onglet, commissure (déplacements le long de la normale de la section).
function billGeo(o, q) {
  const d = [Math.cos(o.dir), Math.sin(o.dir), 0], Y = [-Math.sin(o.dir), Math.cos(o.dir), 0], X = [0, 0, 1];
  const nT = res(q, 64, 14), nA = res(q, 40, 12);
  const ts = Array.from({length: nT + 1}, (_, i) => { const u = i / nT; return 1 - (1 - u) * (1 - u) * .35 - (1 - u) * .65; });
  return loft(t => {
    // pointe : en spatule arrondie (canards, cygne) ou effilée (héron, poule d'eau)
    const sp = o.ts < 1 ? (t > o.ts ? Math.sqrt(clamp(1 - ((t - o.ts) / (1 - o.ts)) ** 2)) : 1) : Math.max(1 - t, 0) ** (o.pointe || 1);
    const k = Math.max(sp, .015);
    const w = (o.ts < 1 ? mix(o.w0, o.w1, t) : o.w0) * k;
    const hk = o.ts < 1 ? .35 + .65 * k : k;
    const hu = (o.ts < 1 ? mix(o.hu0, o.hu1, t) : o.hu0) * hk, hd = (o.ts < 1 ? mix(o.hd0, o.hd1, t) : o.hd0) * hk;
    const yo = o.profil ? o.profil(t) : 0, L = o.L * t;
    const c = [o.base[0] + d[0] * L + Y[0] * yo, o.base[1] + d[1] * L + Y[1] * yo, o.base[2] || 0];
    return {c, X, Y, w, hu, hd, ew: o.ew ?? .75, eh: o.eh ?? .9, wl: o.wl ?? .92, disp: o.disp ? (ang, tt) => o.disp(tt, ang) : null};
  }, nT, nA, {ts});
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
function sculpt(B, S, box, h, paint, {clipY = -1e9, aoStep = .012} = {}) {
  const sdf = (x, y, z) => S.d(x, y, z);
  const m = surfaceNets(sdf, box, h, {clipY});
  const k = S.k;
  B.push(m.pos, m.nrm, m.idx, (x, y, z, n) => {
    const s = paint(x / k, y / k, z / k, n, S.nearest(x, y, z));
    s.ao = ambientOcclusion(sdf, x, y, z, n, aoStep);
    return s;
  });
  return sdf;
}

// Longueur d'une ligne brisée (la « ligne du dos » du bout de la queue au bout du bec : la longueur des guides).
const polyLen = pts => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

// =============================================================================================
// Canard colvert (Anas platyrhynchos) : 58 cm, bec 5,5 cm. Le bec est plat et large, en spatule, la pointe un peu
// relevée et coiffée d'un onglet noir ; les narines ovales au quart de la base ; le front descend en pente douce
// jusqu'au bec, sans marche. Mâle : bec jaune olive, tête verte irisée, collier blanc, poitrine châtain, flancs gris
// vermiculés, dos brun, croupion noir et plumes recourbées, miroir bleu bordé de blanc. Femelle : brune écaillée,
// sourcil clair et trait sombre dans l'œil, bec orange à selle sombre.
export function mallard(male, q = 1) {
  const K = .82;                                      // dessiné à 1/0,82 ; le bec, lui, est à sa vraie taille
  const S = new Sculpt(K)
    .add('corps', E([0, .02, 0], [.19, .082, .112]))
    .add('poitrine', E([.11, .025, 0], [.1, .078, .098]), .05)
    .add('poupe', E([-.15, .045, 0], [.1, .055, .075], {rz: -.3}), .04)
    .add('queue', E([-.255, .082, 0], [.065, .013, .045], {rz: -.4}), .02)
    .add('aile', E([-.07, .078, .056], [.175, .03, .048], {rz: .05, ry: .1, mirror: true}), .012)
    .add('cou', RC([.12, .06, 0], [.185, .175, 0], .05, .034), .03)
    .add('tete', E([.205, .212, 0], [.052, .044, .036], {rz: -.08}), .025)
    .add('joue', E([.213, .2, .01], [.036, .03, .022], {mirror: true}), .015)
    .add('front', RC([.212, .236, 0], [.242, .216, 0], .022, .0138), .016);
  const B = new Bird();
  const piv = [.12 * K, .07 * K, 0];
  const nA = [.12, .06], nB = [.185, .175], nL2 = (nB[0] - nA[0]) ** 2 + (nB[1] - nA[1]) ** 2;
  const neckS = (x, y) => ((x - nA[0]) * (nB[0] - nA[0]) + (y - nA[1]) * (nB[1] - nA[1])) / nL2;
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.226 * K, .224 * K, 0], [0, 0, 1]);
  const eyeR = .0048, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45], eyeU = eye.map(v => v / K);
  const C = male ? {
    head: col('#163c22'), ring: col('#e8e5dc'), breast: col('#5c2c1b'), flank: col('#aaa79f'), back: col('#6c5d4b'),
    wing: col('#878075'), prim: col('#3c3834'), spec: col('#25379c'), black: col('#0d0e10'), tail: col('#d7d4cc'), belly: col('#c9c6be'),
  } : {
    head: col('#9a7a56'), crown: col('#4a3825'), brown: col('#7a5a3b'), breast: col('#8c6a47'), wing: col('#6c5136'),
    prim: col('#3e3022'), spec: col('#25379c'), tail: col('#b09878'), belly: col('#a68a66'),
  };
  const headRig = {rig: [1, 0], piv};
  sculpt(B, S, [-.28, -.06, -.105, .22, .22, .105], res(q, .005, .016), (x, y, z, n, part) => {
    const s = neckS(x, y);
    let c, f = [.3, 0, 0, 0], rig = [0, 0], dens = 140;
    const head = part === 'tete' || part === 'joue' || part === 'front' || (part === 'cou' && s > .58);
    if (part === 'cou' || head) rig = [part === 'cou' ? sstep(.05, .7, s) : 1, 0];
    if (male) {
      if (head) { c = C.head; f = [.15, 0, .45, 1]; dens = 260; }
      else if (part === 'cou' && Math.abs(s - .5) < .045 && n[0] > -.55) { c = C.ring; f = [.1, 0, 0, 0]; }
      else if (part === 'cou') { c = n[0] > -.4 ? C.breast : C.back; f = [.35, 0, .1, 0]; }
      else if (part === 'aile') {
        if (x < -.175) { c = C.prim; f = [.5, 0, .15, 0]; dens = 60; }
        else if (x > -.15 && x < -.085 && y < .077 && n[1] < .75) {
          const e = Math.min(x + .15, -.085 - x);
          c = e < .004 ? C.black : e < .009 ? col('#f2f0ea') : C.spec; f = [0, 0, .5, e < .009 ? 0 : .8];
        } else { c = C.wing; f = [.45, 0, .1, 0]; dens = 70; }
      } else if (part === 'queue') { c = n[1] > .3 && x > -.29 ? C.black : C.tail; f = [.4, 0, .1, 0]; dens = 70; }
      else if (part === 'poupe') { c = x < -.165 ? C.black : y < .06 && x < -.14 ? C.belly : (y > .085 ? C.back : C.flank); f = x < -.165 ? [.25, 0, .3, 0] : [.2, 1, 0, 0]; }
      else if (x > .095 - .4 * y) { c = C.breast; f = [.4, 0, .12, 0]; dens = 160; }
      else if (y > .088) { c = C.back; f = [.35, .3, 0, 0]; }
      else { c = y < -.01 ? C.belly : C.flank; f = [.12, 1, 0, 0]; }
    } else {
      if (head) {
        const eyeLine = Math.abs(y - (eyeU[1] + (x - eyeU[0]) * .15)) < .005 && x > .16 && x < eyeU[0] + .014;
        const crown = y > .238 - (x - .2) * .15 || (part === 'cou' && n[0] < -.5 && s > .6);
        c = eyeLine || crown ? C.crown : C.head; f = [.1, .7, 0, 0]; dens = 300;
      } else if (part === 'cou') { c = C.breast; f = [1.6, .3, 0, 0]; dens = 220; }
      else if (part === 'aile') {
        if (x < -.175) { c = C.prim; f = [1.4, 0, .1, 0]; dens = 60; }
        else if (x > -.15 && x < -.085 && y < .077 && n[1] < .75) {
          const e = Math.min(x + .15, -.085 - x);
          c = e < .004 ? col('#15110c') : e < .009 ? col('#efe9df') : C.spec; f = [0, 0, .5, e < .009 ? 0 : .8];
        } else { c = C.wing; f = [1.7, 0, 0, 0]; dens = 70; }
      } else if (part === 'queue') { c = C.tail; f = [1.5, 0, 0, 0]; dens = 70; }
      else if (part === 'poitrine') { c = C.breast; f = [1.7, 0, 0, 0]; dens = 150; }
      else { c = y < -.01 ? C.belly : C.brown; f = [1.8, 0, 0, 0]; dens = 110; }
    }
    return {c, f, rig, piv, dens, wet: 1};
  }, {clipY: -.05, aoStep: .012});
  // le bec
  const bill = {base: [.236 * K, .2145 * K, 0], dir: -.13, L: .075, w0: .0108, w1: .0122, hu0: .0104, hu1: .0036, hd0: .0086, hd1: .0024, ts: .8,
    profil: t => -.0026 * Math.sin(PI * t * .9) + .0016 * sstep(.75, 1, t),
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
    if (top && t > .87 && Math.abs(a - PI / 2) < .95) c = col('#111010');           // onglet noir
    if (nostril) c = mixc(c, col('#1a140c'), .85);
    if (side < .08) c = mixc(c, col('#2a2014'), .7);                                 // commissure sombre
    const lam = top && side < .3 && t < .85 ? -1 : 0;                                // lamelles au bord de la mandibule
    return {c, f: [0, lam, .55, 0], rig: [1, 0], piv};
  }, i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) {
    const ec = [eye[0], eye[1], eye[2] * sz];
    B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, male ? '#2a1a0e' : '#2a1a0e', .7)(x, y, z), ...headRig}));
  }
  if (male) for (const [k, sz] of [[0, .0038], [1, -.0038], [2, 0]]) {        // plumes noires recourbées
    const lift = k === 2 ? -.008 : 0;
    const tg = tubeAlong([[-.238, .088, sz], [-.233, .113 + lift, sz], [-.216, .127 + lift, sz], [-.203, .12 + lift, sz], [-.207, .109 + lift, sz]].map(p => p.map(v => v * K)),
      t => .0042 * (1 - .65 * t), res(q, 18, 6), res(q, 8, 4));
    B.pushGeo(tg.g, () => ({c: col('#0d0e10'), f: [0, 0, .5, .4]}));
  }
  const geo = B.geometry();
  geo.userData = {tris: B.tris, name: male ? 'colvert' : 'cane',
    spine: [[-.315 * K, .1 * K], [.12 * K, .06 * K], [.205 * K, .212 * K], [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L]],
    bill: {tip: [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L], dir: bill.dir},
    expect: {len: [.5, .65], bill: [.05, .06]}, foot: [.22, .125], sdf: (x, y, z) => S.d(x, y, z)};
  return geo;
}

// =============================================================================================
// Cygne tuberculé (Cygnus olor) : 150 cm. Corps bas sur l'eau, ailes un peu relevées en voûte, cou en S,
// bec orange au tubercule noir, lorums noirs, onglet noir ; tête et cou parfois teintés de roux.
export function swan(q = 1) {
  const neck = [[.3, .15, 0, .072], [.38, .28, 0, .06], [.37, .44, 0, .052], [.4, .58, 0, .046], [.46, .67, 0, .043]];
  const S = new Sculpt()
    .add('corps', E([0, .1, 0], [.4, .18, .22]))
    .add('poitrine', E([.22, .1, 0], [.19, .17, .19]), .1)
    .add('poupe', E([-.3, .16, 0], [.16, .11, .14], {rz: -.35}), .08)
    .add('queue', E([-.43, .23, 0], [.08, .024, .065], {rz: -.4}), .04)
    .add('aile', E([-.06, .25, .1], [.36, .095, .12], {rz: -.12, ry: .09, mirror: true}), .05)
    .add('voute', E([-.15, .32, .065], [.23, .06, .08], {rz: -.22, ry: .05, mirror: true}), .03)
    .add('cou', chain(neck, .03), .06)
    .add('tete', E([.51, .705, 0], [.08, .045, .039], {rz: -.35}), .03)
    .add('tubercule', E([.553, .728, 0], [.027, .022, .0165], {rz: -.3}), .012);
  const B = new Bird();
  const piv = [.3, .16, 0];
  const bill = {base: [.546, .702, 0], dir: -.55, L: .128, w0: .017, w1: .0135, hu0: .016, hu1: .005, hd0: .012, hd1: .0035, ts: .82,
    profil: t => -.003 * Math.sin(PI * t), ew: .8, eh: .9, wl: .9,
    disp: (t, a) => {
      let d = 0;
      for (const sgn of [1, -1]) { const u = (t - .3) / .05, v = (a - (PI / 2 - sgn * .8)) / .2; if (u * u + v * v < 1) d -= .0014 * (1 - u * u - v * v); }
      if (t > .88 && Math.abs(a - PI / 2) < .9) d += .0009;
      return d;
    }};
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.53, .718, 0], [0, 0, 1]);
  const eyeR = .0065, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .5];
  const white = col('#f0eee6');
  sculpt(B, S, [-.56, -.1, -.3, .64, .79, .3], res(q, .011, .03), (x, y, z, n, part) => {
    let c = white, f = [.3, 0, 0, 0], rig = [0, 0], dens = 80;
    if (part === 'cou') { rig = [sstep(.2, .6, y), 0]; f = [.15, .2, 0, 0]; dens = 220; if (y > .55) c = mixc(white, col('#e6dac4'), .35 * sstep(.55, .7, y)); }
    if (part === 'tete' || part === 'tubercule') {
      rig = [1, 0]; f = [.1, .2, 0, 0]; dens = 300; c = mixc(white, col('#e2d2b6'), .4);
      // lorum noir : du tubercule à l'œil, en triangle
      const u = (x - eye[0]) / (.556 - eye[0]), lore = u > -.15 && u < 1.2 && Math.abs(y - (eye[1] - .004 + u * .008)) < .006 + .008 * u && Math.abs(z) > .008;
      if (part === 'tubercule' || lore) { c = col('#0b0b0c'); f = [0, 0, .45, 0]; }
    }
    if (part === 'aile' || part === 'voute') { f = [.55, 0, .05, 0]; dens = 45; if (x < -.32) { f = [.7, 0, 0, 0]; dens = 30; } }
    if (part === 'queue') { f = [.5, 0, 0, 0]; dens = 50; }
    return {c, f, rig, piv, dens, wet: 1};
  }, {clipY: -.06, aoStep: .03});
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => {
    const [t, a] = p, top = Math.sin(a) > 0, side = Math.abs(Math.sin(a));
    let c = top ? col('#d4561e') : col('#c84e1c');
    if (t < .1) c = col('#0b0b0c');                                             // la base noire, dans le prolongement du tubercule
    if (top && t > .87 && Math.abs(a - PI / 2) < 1) c = col('#151313');
    if (side < .1) c = mixc(c, col('#121010'), .85);                              // bords noirs
    const nostril = [1, -1].some(sgn => { const u = (t - .3) / .05, v = (a - (PI / 2 - sgn * .8)) / .2; return u * u + v * v < .7; });
    if (nostril) c = col('#1a0e08');
    return {c, f: [0, 0, .5, 0], rig: [1, 0], piv};
  }, i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) { const ec = [eye[0], eye[1], eye[2] * sz]; B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, '#241810', .7)(x, y, z), rig: [1, 0], piv})); }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'cygne', spine: [[-.505, .25], [.3, .15], ...neck.slice(1).map(p => [p[0], p[1]]), [.51, .705], tip],
    bill: {tip, dir: bill.dir}, expect: {len: [1.4, 1.6], bill: [.07, .11]}, foot: [.6, .26], sdf: (x, y, z) => S.d(x, y, z)};
  return geo;
}

// =============================================================================================
// Gallinule poule-d'eau (Gallinula chloropus) : 33 cm. Ardoise, dos brun olive, liseré blanc au flanc, sous-caudales
// blanches à centre noir, queue relevée ; plaque frontale rouge, bec rouge à pointe jaune ; œil rouge.
export function moorhen(q = 1) {
  const S = new Sculpt()
    .add('corps', E([0, .035, 0], [.115, .066, .068]))
    .add('poitrine', E([.06, .035, 0], [.07, .06, .06]), .03)
    .add('poupe', E([-.075, .065, 0], [.07, .045, .05], {rz: -.5}), .03)
    .add('queue', E([-.128, .102, 0], [.045, .011, .028], {rz: -.8}), .015)
    .add('souscaudale', E([-.118, .09, .016], [.032, .02, .015], {rz: -.75, mirror: true}), .01)
    .add('aile', E([-.02, .078, .038], [.09, .024, .03], {rz: -.06, ry: .12, mirror: true}), .008)
    .add('cou', RC([.07, .06, 0], [.1, .12, 0], .03, .021), .02)
    .add('tete', E([.113, .138, 0], [.03, .026, .021]), .015)
    .add('plaque', E([.137, .146, 0], [.013, .015, .0075], {rz: -.9}), .006);
  const B = new Bird();
  const piv = [.075, .07, 0], tpiv = [-.07, .07, 0];
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.124, .143, 0], [0, 0, 1]);
  const eyeR = .0038, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45];
  sculpt(B, S, [-.18, -.04, -.08, .16, .175, .08], res(q, .0045, .012), (x, y, z, n, part) => {
    let c = col('#2a2c35'), f = [.3, 0, .05, 0], rig = [0, 0], dens = 220, pv = piv;
    if (part === 'cou') rig = [sstep(.07, .12, y), 0];
    if (part === 'tete') rig = [1, 0];
    if (part === 'plaque') { c = col('#b8231a'); f = [0, 0, .6, 0]; rig = [1, 0]; }
    if (part === 'aile' || (part === 'corps' && y > .085)) { c = col('#4a4230'); f = [.5, 0, .05, 0]; dens = 110; }
    // liseré blanc du flanc : des traits le long du haut des flancs
    if ((part === 'corps' || part === 'aile') && Math.abs(z) > .04 && Math.abs(y - (.066 + (x + .02) * .12)) < .0035 && x > -.075 && x < .045 && Math.sin(x * 260) > -.6) { c = col('#ecebe6'); f = [0, 0, 0, 0]; }
    if (part === 'souscaudale' || (part === 'poupe' && x < -.11 && y > .07)) {
      c = Math.abs(z) > .008 ? col('#f2f1ed') : col('#121214'); f = [.2, 0, 0, 0]; rig = [0, 1]; pv = tpiv;
    }
    if (part === 'queue') { c = col('#17181c'); rig = [0, 1]; pv = tpiv; dens = 90; }
    if (part === 'poupe' && x < -.09) { rig = [0, sstep(-.09, -.12, x)]; pv = tpiv; }
    return {c, f, rig, piv: pv, dens, wet: 1};
  }, {clipY: -.03, aoStep: .008});
  const bill = {base: [.131, .137, 0], dir: -.22, L: .036, w0: .0058, w1: .002, hu0: .0068, hu1: .0012, hd0: .0058, hd1: .001, ts: 1, pointe: .7, ew: .9, eh: .95};
  const bg = billGeo(bill, q);
  B.pushGeo(bg.g, (x, y, z, n, p) => ({c: p[0] > .58 ? col('#e2c128') : mixc(col('#b8231a'), col('#c83a1a'), p[0]), f: [0, 0, .6, 0], rig: [1, 0], piv}),
    i => bg.par.slice(i * 2, i * 2 + 2));
  for (const sz of [1, -1]) { const ec = [eye[0], eye[1], eye[2] * sz]; B.pushGeo(eyeGeo(ec, eyeR, q), (x, y, z) => ({...eyePaint(ec, '#a0160e', .5)(x, y, z), rig: [1, 0], piv})); }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'poule-d-eau', spine: [[-.166, .135], [-.07, .1], [.07, .08], [.113, .138], tip],
    bill: {tip, dir: bill.dir, plaque: true}, expect: {len: [.3, .38], bill: [.02, .028]}, foot: [.14, .075], sdf: (x, y, z) => S.d(x, y, z)};
  return geo;
}

// =============================================================================================
// Héron cendré (Ardea cinerea) debout, à l'affût : 95 cm, bec en poignard de 12 cm, jaune ; front et calotte blancs,
// large sourcil noir jusqu'à la nuque et deux longues plumes noires ; cou blanc grisâtre rayé de noir devant,
// cou replié en S ; dos et ailes gris, épaule noire, rémiges noires ; pattes brun jaunâtre.
export function heronStanding(q = 1) {
  const neck = [[.1, .72, 0, .036], [.17, .795, 0, .029], [.135, .875, 0, .025], [.16, .945, 0, .0235], [.2, .985, 0, .023]];
  const S = new Sculpt()
    .add('corps', E([0, .64, 0], [.2, .082, .092], {rz: .5}))
    .add('poitrine', E([.07, .68, 0], [.075, .09, .078]), .05)
    .add('aile', E([-.045, .675, .05], [.205, .058, .052], {rz: .45, ry: .05, mirror: true}), .015)
    .add('queue', E([-.2, .535, 0], [.07, .012, .045], {rz: .62}), .02)
    .add('plumes', E([.1, .67, 0], [.03, .075, .03], {rz: .15}), .03)
    .add('cou', chain(neck, .02), .04)
    .add('tete', E([.223, .992, 0], [.046, .028, .026], {rz: -.05}), .015);
  const B = new Bird();
  const piv = [.1, .72, 0];
  const eyeC0 = surfaceAlong((x, y, z) => S.d(x, y, z), [.244, .996, 0], [0, 0, 1]);
  const eyeR = .0055, eye = [eyeC0[0], eyeC0[1], eyeC0[2] - eyeR * .45];
  sculpt(B, S, [-.3, .45, -.12, .3, 1.04, .12], res(q, .006, .016), (x, y, z, n, part) => {
    let c = col('#8b929b'), f = [.35, 0, 0, 0], rig = [0, 0], dens = 120;
    if (part === 'corps' && n[1] < -.2) c = col('#b9bcbe');
    if (part === 'aile') {
      if (x < -.15) { c = col('#2a2c31'); f = [.5, 0, .05, 0]; dens = 45; }
      else if (x > .08 && n[1] < .6) { c = col('#23252a'); f = [.2, 0, .1, 0]; }          // épaule noire
      else { c = col('#9aa1aa'); f = [.55, 0, 0, 0]; dens = 70; }
    }
    if (part === 'queue') { c = col('#5a6068'); dens = 60; }
    if (part === 'plumes' || part === 'poitrine') {
      c = col('#dcdbd6'); f = [.1, .5, 0, 0]; dens = 260;
      if (n[0] > .2 && Math.abs(z) < .02 && Math.sin(z * 700) > .2) c = col('#3a3b3f');          // longues plumes rayées
    }
    if (part === 'cou') {
      rig = [sstep(.72, .93, y), 0]; c = col('#d9d8d3'); f = [.1, .4, 0, 0]; dens = 300;
      if (n[0] > .35 && Math.abs(z) < .009 && Math.sin(y * 260) > -.2) c = col('#24252a');          // raies noires devant
    }
    if (part === 'tete') {
      rig = [1, 0]; c = col('#efeee9'); f = [.05, .2, 0, 0]; dens = 400;
      if (x < eye[0] + .006 && y > eye[1] - .001 && Math.abs(z) > .008 && !(y > .012 + .992 && Math.abs(z) < .011)) c = col('#16171b');   // sourcil noir jusqu'à la nuque
    }
    return {c, f, rig, piv, dens, wet: 0};
  }, {aoStep: .015});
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
  const leg = col('#8c7846');
  for (const sz of [1, -1]) {
    const tib = tubeAlong([[.005, .62, .035 * sz], [.012, .48, .04 * sz], [.02, .36, .042 * sz]], t => mix(.011, .0068, t), res(q, 10, 3), res(q, 10, 5));
    B.pushGeo(tib.g, (x, y) => ({c: y > .5 ? col('#878e96') : leg, f: [y > .5 ? .3 : 0, 0, .2, 0]}));
    const tar = tubeAlong([[.02, .36, .042 * sz], [.012, .2, .045 * sz], [.002, .025, .047 * sz]], t => mix(.0066, .0058, t), res(q, 10, 3), res(q, 10, 5));
    B.pushGeo(tar.g, () => ({c: leg, f: [0, 0, .25, 0]}));
    for (const [ang, L] of [[-.45, .1], [0, .11], [.45, .095], [PI, .05]]) {
      const ax = Math.cos(ang), az = Math.sin(ang) * sz;
      const tg = tubeAlong([[.002, .022, .047 * sz], [.002 + ax * L * .5, .008, .047 * sz + az * L * .5], [.002 + ax * L, .004, .047 * sz + az * L]], t => .0042 * (1 - .6 * t), res(q, 6, 2), res(q, 6, 4));
      B.pushGeo(tg.g, () => ({c: leg, f: [0, 0, .25, 0]}));
    }
  }
  const geo = B.geometry();
  const tip = [bill.base[0] + Math.cos(bill.dir) * bill.L, bill.base[1] + Math.sin(bill.dir) * bill.L];
  geo.userData = {tris: B.tris, name: 'heron', spine: [[-.265, .495], [-.1, .58], [.1, .72], ...neck.slice(1).map(p => [p[0], p[1]]), [.223, .992], tip],
    bill: {tip, dir: bill.dir}, expect: {len: [.9, .98], bill: [.11, .13], height: [.85, 1.05]}, sdf: (x, y, z) => S.d(x, y, z)};
  return geo;
}

// =============================================================================================
// Oiseaux en vol : corps sculpté (plus grossier, on les voit de loin), ailes en nappe subdivisée, cambrées, aux
// rémiges écartées en doigts pour le héron et le milan ; couleurs par zone de l'aile (couvertures, rémiges).
// wing : contour [x, z] de l'aile gauche, paint(spanFrac, chordFrac) → couleur ; camber (m), droop (m au bout).
function wingSheet(B, outline, y0, paint, {camber = .01, droop = 0, levels = 2, dens = 40, scallop = .4} = {}) {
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
    const pos = [], nrm = [], meta = [];
    for (const [x, z] of P) {
      const [lo, hi] = chord(Math.min(z, span - 1e-4)), cf = hi > lo ? (hi - x) / (hi - lo) : 0, sf = z / span;
      const y = y0 + camber * Math.sin(PI * clamp(cf)) * (1 - .6 * sf) + droop * sf * sf;
      pos.push(x, y, z * side); nrm.push(0, 1, 0); meta.push(sf, cf);
    }
    const idx = side > 0 ? I : I.map((_, k) => I[k - (k % 3) + [0, 2, 1][k % 3]]);
    B.push(pos, nrm, idx, (x, y, z, n, m) => ({c: paint(m[0], m[1]), f: [scallop, 0, 0, 0], dens, flap: Math.min(1, m[0])}), i => meta.slice(i * 2, i * 2 + 2));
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
  const h = len / res(q, 70, 34);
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
  wingSheet(B, tail, 0, () => col('#5a3c26'), {camber: 0, levels: 1, dens: 30});
  const g = B.geometry(); g.userData = {tris: B.tris, name: 'milan', span: 1.5};
  return g;
}

// petits oiseaux en vol : hirondelle, martinet, étourneau, corneille, sterne, pigeon, martin-pêcheur
export function smallFlyer({len, span, body, under, wingCol, wingTip = null, tailFork = false, sickle = false, head, bill = '#151515', billL, cover = null, q = 0}) {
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
  wingSheet(B, tail, 0, () => col(wingCol), {camber: 0, levels: 1, dens: 300 / len});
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
  sculpt(B, S, [-.33, .08, -.1, .24, .35, .1], res(q, .006, .012), (x, y, z, n, part) => ({c: col(color), f: [.3, 0, .35, .15], dens: 140}), {aoStep: .012});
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
