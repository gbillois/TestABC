// Arbres placés et dimensionnés d'après le modèle numérique de hauteur du LiDAR HD de l'IGN.
// Chaque sommet de houppier détecté devient un arbre : feuillu (érable champêtre, aulne, saule blanc
// au bord de l'eau) ou peuplier.
//
// Rendu refait le 16 décembre 2026 (« les arbres ont l'air peints à l'aquarelle, je veux bien plus
// réaliste » ; « garde tous les assets en code » : aucune image ni modèle téléchargé).
// Méthode reprise, réécrite, des érables des Voyageurs du temps (même propriétaire) :
//  - chaque espèce pousse selon des règles de botanique : axes de cinq ordres (tronc, charpentières,
//    branches, rameaux, puis ramilles dessinées), règle de Léonard aux fourches (r^2,3 conservé),
//    angle d'or autour du tronc, latéraux alternes sur les branches, tropismes (la lumière en haut,
//    le poids au bout), dominance apicale ; les feuilles ne naissent que sur le bois ;
//  - les feuilles sont dessinées par le programme au lancement (limbe ovale denté, lancéolé ou
//    deltoïde, nervures, pétiole, carte de relief de chaque feuille pliée sur sa nervure), groupées en
//    rameaux sur des plans posés en 3D le long des rameaux (pas des cartes tournées vers la caméra) ;
//  - éclairage : relief de la feuille mêlé à la normale du houppier, ombre propre du houppier côté
//    opposé au soleil, ombre au cœur, lumière qui traverse les feuilles, reflet brillant du limbe ;
//  - écorce procédurale (fissures, lenticelles du peuplier) ;
//  - saisons d'après la date ; en hiver les rameaux montrent leurs ramilles nues ;
//  - rendu des feuillages d'après la forêt de Sierra Water (Rehan, MIT ; « les arbres de la repo d'origine sont très
//    beaux ») : idées réécrites, sans ses images (biais de mip selon la distance, plans vus par la tranche effacés,
//    cœur du houppier assombri au loin, contre-jour, reflet blanc de la cuticule) ;
//  - niveaux de détail : près de la caméra tous les rameaux, au loin une part tirée au hasard,
//    agrandie pour couvrir la même surface (les rameaux sont rangés au hasard une fois pour toutes).
import * as T from 'three';
import {Champ} from './champ.js';
import {CIMES} from './cimes-ign.js';
import {taillis} from './taillis-ign.js';
import {prairie} from './prairie.js';
import {MAIL} from './sols-plage-data.js';
import {BRAS} from './hydrologie.js';
import {cimes} from './ripisylve-ign.js';
import {teinteAutomne} from './automne.js';
import {weatherUniforms} from './precip.js';
import {atlasArbres, distantTrees, ventCimes} from './canopy.js';
import {reliefEcorce} from './ecorce.js';

// ---------------------------------------------------------------------------------------------
// Hasard reproductible
function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const TAU = Math.PI * 2, GOLD = 2.399963;

// ---------------------------------------------------------------------------------------------
// Atlas des rameaux, dessiné ici. Quatre cases : feuillu (ovale denté), saule (lancéolé),
// peuplier (deltoïde), ramilles nues (hiver). Le rameau part du bas de la case et monte.
// Texture 1 : R = clarté, G = hasard propre à la feuille, B = 1 sur le bois, A = couverture.
// Texture 2 : relief (normale dans le plan du rameau ; x vers la droite de la case, y vers le haut).
const CELLS = 4;
function sprayAtlas(size) {
  const S = size / 2;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = size; return [c, c.getContext('2d')]; };
  const [cc, col] = mk(), [ca, alp] = mk(), [cn, nor] = mk();
  // Fond : valeurs moyennes, pour que les niveaux de mip ne noircissent pas les bords des feuilles.
  col.fillStyle = 'rgb(115,128,0)'; col.fillRect(0, 0, size, size);
  alp.fillStyle = '#000'; alp.fillRect(0, 0, size, size);
  nor.fillStyle = 'rgb(128,128,255)'; nor.fillRect(0, 0, size, size);
  const all = [col, alp, nor];
  const rgb = (r, g, b) => `rgb(${r | 0},${g | 0},${b | 0})`;
  const enc = (x, y) => { const z = Math.sqrt(Math.max(0, 1 - x * x - y * y)); return [128 + 127 * x, 128 + 127 * y, 128 + 127 * z]; };

  // Une forme de limbe : demi-largeur relative le long de la nervure (t de 0 à 1).
  const shapes = [
    t => Math.pow(Math.sin(Math.PI * Math.pow(t, .75)), .85) * .55,                       // ovale (érable champêtre / aulne, simplifié)
    t => Math.pow(Math.sin(Math.PI * Math.pow(t, .9)), 1.1) * .24,                        // lancéolé (saule blanc)
    t => Math.min(1, t * 5) * Math.pow(1 - t, .85) * .62,                                  // deltoïde (peuplier)
  ];
  const teeth = [26, 34, 22], toothDepth = [.09, .04, .06];

  function leaf(k, ox, oy, ang, L, rnd) {
    const W = L, shape = shapes[k], b = .42 + .38 * rnd(), id = rnd();
    const tiltX = (rnd() - .5) * .9, tiltY = (rnd() - .5) * .6, fold = .25 + .3 * rnd();
    const pts = [];
    const n = 40;
    for (let i = 0; i <= n; i++) { const t = i / n; const tooth = 1 - toothDepth[k] * Math.abs(Math.sin(t * teeth[k] * Math.PI)); pts.push([t * L, -shape(t) * W * tooth]); }
    for (let i = n; i >= 0; i--) { const t = i / n; const tooth = 1 - toothDepth[k] * Math.abs(Math.sin(t * teeth[k] * Math.PI + .7)); pts.push([t * L, shape(t) * W * tooth]); }
    const path = g => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); };
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (const g of all) g.setTransform(ca, sa, -sa, ca, ox, oy);
    // couverture
    path(alp); alp.fillStyle = '#fff'; alp.fill();
    // clarté : un peu plus claire vers la pointe, bord plus sombre, nervures
    const grad = col.createLinearGradient(0, 0, L, 0);
    grad.addColorStop(0, rgb(255 * (b - .06), 255 * id, 0)); grad.addColorStop(1, rgb(255 * (b + .06), 255 * id, 0));
    path(col); col.fillStyle = grad; col.fill();
    col.lineWidth = Math.max(1, L * .025); col.strokeStyle = rgb(255 * (b - .14), 255 * id, 0); col.stroke();
    col.strokeStyle = rgb(255 * Math.min(1, b + .2), 255 * id, 0); col.lineWidth = Math.max(1, L * .03);
    col.beginPath(); col.moveTo(0, 0); col.lineTo(L * .95, 0); col.stroke();
    col.lineWidth = Math.max(.6, L * .012); col.strokeStyle = rgb(255 * (b - .07), 255 * id, 0);
    const nv = k === 1 ? 9 : 6;
    for (let i = 1; i < nv; i++) { const t = i / nv * .9; const w = shape(Math.min(1, t + .12)) * W * .85;
      for (const s of [-1, 1]) { col.beginPath(); col.moveTo(t * L, 0); col.quadraticCurveTo((t + .06) * L, s * w * .5, (t + .14) * L, s * w); col.stroke(); } }
    // relief : chaque moitié penchée de part et d'autre de la nervure (feuille pliée), plus l'inclinaison de la feuille
    for (const s of [-1, 1]) {
      nor.save(); path(nor); nor.clip();
      // la pente de la moitié, exprimée dans le repère de la feuille puis tournée dans celui de la case
      const lx = tiltX, ly = tiltY + s * fold;
      const cx = lx * ca - ly * sa, cy = -(lx * sa + ly * ca);
      nor.fillStyle = rgb(...enc(Math.max(-.9, Math.min(.9, cx)), Math.max(-.9, Math.min(.9, cy))));
      nor.fillRect(0, s < 0 ? -W : 0, L * 1.1, W);
      nor.restore();
    }
    // pétiole
    for (const g of all) g.setTransform(1, 0, 0, 1, 0, 0);
  }

  function twig(g0, x0, y0, x1, y1, w0, w1, isAlpha) {
    const g = g0;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = i / n, b = (i + 1) / n;
      g.lineWidth = w0 + (w1 - w0) * a; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x0 + (x1 - x0) * a, y0 + (y1 - y0) * a); g.lineTo(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b); g.stroke();
    }
  }
  function wood(x0, y0, x1, y1, w0, w1, rnd) {
    const shade = .25 + .12 * rnd();
    alp.strokeStyle = '#fff'; twig(alp, x0, y0, x1, y1, w0, w1);
    col.strokeStyle = rgb(255 * shade, 0, 255); twig(col, x0, y0, x1, y1, w0, w1);
    nor.strokeStyle = 'rgb(128,128,255)'; twig(nor, x0, y0, x1, y1, w0 * .6, w1 * .6);
  }

  // Un rameau feuillé dans la case (cx, cy) : une tige, des pousses latérales alternes, des feuilles
  // sur chaque pousse et au bout. Rien n'est posé hors du bois.
  function spray(cx, cy, k, seed) {
    const rnd = rng(seed);
    const base = [cx + S / 2, cy + S - 2];
    const top = [cx + S / 2 + (rnd() - .5) * S * .12, cy + S * .07];
    const leaves = [];
    const Lf = S * (k === 1 ? .2 : k === 2 ? .17 : .16);
    const stems = [[base, top, 3.2, 1.2]];
    const ns = k === 1 ? 4 : 5;
    for (let i = 0; i < ns; i++) {
      const t = .2 + .62 * (i + rnd() * .5) / ns, s = i % 2 ? 1 : -1;
      const p = [base[0] + (top[0] - base[0]) * t, base[1] + (top[1] - base[1]) * t];
      const a = -Math.PI / 2 + s * (.55 + .4 * rnd());
      const l = S * (.2 + .2 * (1 - t) + .08 * rnd());
      stems.push([p, [p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l], 2, .8]);
    }
    for (const [p, q, w0, w1] of stems) {
      wood(p[0], p[1], q[0], q[1], w0, w1, rnd);
      const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
      const step = Lf * (k === 1 ? .26 : .5);
      let side = rnd() < .5 ? 1 : -1;
      for (let d = step * .6; d < len; d += step * (.8 + .4 * rnd())) {
        side = -side;
        const t = d / len, px = p[0] + dx * t, py = p[1] + dy * t;
        const la = ang + side * (.7 + .5 * rnd()), pet = Lf * (k === 2 ? .35 : .12);
        const qx = px + Math.cos(la) * pet, qy = py + Math.sin(la) * pet;
        wood(px, py, qx, qy, 1, .7, rnd);
        leaves.push([qx, qy, la + side * (k === 1 ? -.35 : -.1) + (rnd() - .5) * .3, Lf * (.75 + .45 * rnd() * (1 - .4 * t))]);
      }
      leaves.push([q[0], q[1], ang + (rnd() - .5) * .3, Lf * (.9 + .3 * rnd())]);
    }
    // ordre de dessin mêlé : les feuilles se recouvrent sans motif
    for (let i = leaves.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [leaves[i], leaves[j]] = [leaves[j], leaves[i]]; }
    for (const [x, y, a, L] of leaves) leaf(k, x, y, a, L, rnd);
  }
  // Ramilles nues : la même charpente, ramifiée deux fois de plus, avec des bourgeons.
  function bare(cx, cy, seed) {
    const rnd = rng(seed);
    const go = (x, y, a, l, w, depth) => {
      const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l;
      wood(x, y, x1, y1, w, w * .6, rnd);
      if (depth >= 3 || w < .7) { alp.fillStyle = '#fff'; alp.fillRect(x1 - 1, y1 - 1, 2.4, 2.4); return; }
      const n = 3 + (rnd() * 2 | 0);
      for (let i = 0; i < n; i++) {
        const t = .3 + .6 * (i + rnd() * .6) / n, s = i % 2 ? 1 : -1;
        go(x + (x1 - x) * t, y + (y1 - y) * t, a + s * (.45 + .35 * rnd()), l * (.45 + .2 * rnd()) * (1.1 - .5 * t), w * .62, depth + 1);
      }
      go(x1, y1, a + (rnd() - .5) * .4, l * .45, w * .7, depth + 1);
    };
    go(cx + S / 2, cy + S - 2, -Math.PI / 2 + (rnd() - .5) * .2, S * .5, 3.4, 0);
  }
  spray(0, 0, 0, 11);
  spray(S, 0, 1, 23);
  spray(0, S, 2, 37);
  bare(S, S, 51);

  const c = cc.getContext('2d').getImageData(0, 0, size, size).data;
  const a = ca.getContext('2d').getImageData(0, 0, size, size).data;
  const out = new Uint8Array(size * size * 4);
  for (let i = 0; i < out.length; i += 4) { out[i] = c[i]; out[i + 1] = c[i + 1]; out[i + 2] = c[i + 2]; out[i + 3] = a[i]; }
  const n = new Uint8Array(cn.getContext('2d').getImageData(0, 0, size, size).data);
  const tex = d => {
    const t = new T.DataTexture(d, size, size, T.RGBAFormat);
    t.flipY = false; t.generateMipmaps = true;
    t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  };
  return {albedo: tex(out), normal: tex(n)};
}

// ---------------------------------------------------------------------------------------------
// Les espèces. Celles du bord de l'eau viennent du cahier des charges du Refuge LPO du lac de Vesoul-Vaivre
// (novembre 2008) : forêts galeries de saules blancs (Corine 44.13), forêts de frênes et d'aulnes (44.3),
// saussaie de plaine (44.12), ripisylve du barrage à la base de voile et du Durgeon « avec une présence forte
// de l'Érable negundo » (« de gros spécimens »), alignements, parcs (84), plantations de feuillus (83.32).
// Les peupliers (houppiers étroits et hauts du LiDAR) sont une hypothèse : À vérifier.
// Hauteurs et rayons du modèle ; chaque arbre réel en est une copie mise à sa taille.
// nl : latéraux par axe et par ordre ; LR : longueur relative ; ANG : angle d'insertion ; Q : rayon relatif.
const SPECIES = [
  // 0 : feuillu rond, petit (érable champêtre, arbres des parcs)
  {name: 'rond', fleurs: .27, fill: .75, H: 8, R: 3.8, cell: 0, crown: .3, nl: [8, 6, 4], LR: [.62, .55, .5], ANG: [.85, .85, .8], Q: [.5, .5, .55],
    up: .05, droop: .03, shape: t => .55 + .9 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), .7), sprayL: .8, spacing: .24,
    bark: [.33, .31, .28], fissure: .55, tint: [1, 1, 1]},
  // 1 : grand feuillu (chêne, arbres des alignements et des parcs)
  {name: 'grand', fill: .6, H: 16, R: 5.6, cell: 0, crown: .32, nl: [9, 6, 4], LR: [.66, .55, .5], ANG: [.8, .85, .8], Q: [.52, .5, .55],
    up: .05, droop: .025, shape: t => .5 + .9 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), .6), sprayL: .95, spacing: .24,
    bark: [.3, .28, .25], fissure: .9, tint: [.95, 1, .95]},
  // 2 : aulne glutineux (bord de l'eau, houppier ovale, port plus conique)
  {name: 'aulne', fill: .7, H: 12, R: 3.6, cell: 0, crown: .22, nl: [11, 5, 4], LR: [.5, .55, .5], ANG: [1.15, .9, .8], Q: [.45, .5, .55],
    up: .03, droop: .04, shape: t => .35 + 1.1 * Math.pow(1 - t, .7) * Math.min(1, t * 4), sprayL: .85, spacing: .24,
    bark: [.22, .2, .19], fissure: .45, tint: [.82, .9, .8]},
  // 3 : saule blanc (bord de l'eau, feuilles étroites argentées, tronc penché)
  {name: 'saule', silver: .55, fill: .6, H: 12, R: 5.2, cell: 1, crown: .28, nl: [7, 6, 5], LR: [.7, .6, .55], ANG: [.75, .7, .75], Q: [.55, .5, .55],
    up: .08, droop: .07, lean: .25, shape: t => .6 + .8 * Math.pow(Math.sin(Math.PI * t), .5), sprayL: .95, spacing: .24,
    bark: [.34, .32, .28], fissure: 1.0, tint: [1.1, 1.05, 1.1]},
  // 4 : peuplier (houppier étroit, axes redressés)
  {name: 'peuplier', fill: .6, H: 25, R: 3.4, cell: 2, crown: .12, nl: [22, 4, 3], LR: [.31, .55, .5], ANG: [.37, .56, .64], Q: [.4, .5, .55],
    up: .1, droop: .015, pointe: .82, shape: t => .22 + 1.14 * Math.pow(Math.sin(Math.PI * Math.pow(t,.77)), .6), sprayL: .86, spacing: .24,
    bark: [.4, .39, .35], fissure: .8, tint: [.95, 1.02, .9]},
  // 5 : peuplier plus ouvert (peuplier noir)
  {name: 'peuplier2', fill: .55, H: 25, R: 4.2, cell: 2, crown: .25, nl: [14, 5, 3], LR: [.42, .55, .5], ANG: [.6, .7, .75], Q: [.45, .5, .55],
    up: .08, droop: .02, shape: t => .5 + .9 * Math.pow(Math.sin(Math.PI * Math.min(1, t)), .7), sprayL: .95, spacing: .24,
    bark: [.36, .34, .3], fissure: .9, tint: [.92, .98, .88]},
  // 6 : frêne commun (forêts de frênes et d'aulnes ; houppier ovale et clair, folioles étroites)
  {name: 'frene', fill: .55, H: 18, R: 5, cell: 1, crown: .35, nl: [8, 5, 4], LR: [.6, .55, .5], ANG: [.7, .8, .8], Q: [.5, .5, .55],
    up: .07, droop: .03, shape: t => .45 + .9 * Math.pow(Math.sin(Math.PI * Math.min(1, t)), .8), sprayL: 1.0, spacing: .24,
    bark: [.36, .36, .33], fissure: .7, tint: [.85, .95, .8]},
  // 7 : érable negundo (ripisylve, invasif) : plusieurs troncs penchés, vert clair
  {name: 'negundo', fill: .42, H: 10, R: 4.6, cell: 0, crown: .2, stems: 3, nl: [5, 6, 4], LR: [.7, .55, .5], ANG: [.9, .85, .8], Q: [.5, .5, .55],
    up: .03, droop: .05, lean: .35, shape: t => .6 + .8 * Math.pow(Math.sin(Math.PI * t), .6), sprayL: .85, spacing: .24,
    bark: [.38, .35, .3], fissure: .35, tint: [1.2, 1.22, .85]},
  // 8 : le vieux cerisier de la cour de la maison bleue (photo du propriétaire) : trois troncs gris à lichens qui s'écartent
  // dès 1 m, grosses branches presque horizontales, houppier large et bas, feuillage vert sombre qui retombe
  {name: 'cerisier', fleurs: 1, fill: .5, H: 6.8, R: 3.9, cell: 0, crown: .4, stems: 3, nl: [6, 6, 4], LR: [.78, .6, .5], ANG: [1.0, .9, .8], Q: [.5, .5, .55],
    up: .02, droop: .035, lean: .5, shape: t => .7 + .7 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.1)), .5), sprayL: .9, spacing: .24,
    bark: [.43, .42, .39], fissure: .3, tint: [.8, .92, .72]},
  // 9 : silhouette de tilleul de parc. Large à la base, ramure dense, flèche arrondie.
  {name: 'tilleul', fill: .78, H: 13, R: 5.3, cell: 0, crown: .22, nl: [10, 5, 4], LR: [.59, .54, .52], ANG: [1.08, .73, .8], Q: [.52, .48, .47],
    up: .13, droop: .04, pointe: .54, shape: t => .22 + 1.15 * Math.pow(1-t, .42), sprayL: .91, spacing: .23,
    bark: [.35, .31, .24], fissure: .65, tint: [1.28, 1.09, .69]},
  // 10 : vieux saule de rive, les rameaux flexibles pendent des charpentières.
  {name: 'saule-retombant', silver: .37, fill: .68, H: 11, R: 5.8, cell: 1, crown: .35, nl: [8, 6, 5], LR: [.67, .57, .52], ANG: [.75, .9, .67], Q: [.57, .54, .55],
    up: .14, droop: .094, pendant: .92, lean: .17, shape: t => .42 + .94 * Math.sin(Math.PI*Math.pow(t,.71)), sprayL: 1.21, spacing: .23,
    bark: [.31, .27, .23], fissure: 1, tint: [1.18, 1.19, .9]},
  // 11 : aulne de cépée, deux fûts décalés et une couronne plus ajourée.
  {name: 'aulne-cepee', fill: .53, H: 14, R: 4.1, cell: 0, crown: .26, stems: 2, nl: [7, 5, 4], LR: [.47, .52, .52], ANG: [.97, .87, .84], Q: [.49, .5, .48],
    up: .04, droop: .056, lean: .27, pointe: .34, shape: t => .3 + Math.pow(1-t, .73), sprayL: .83, spacing: .27,
    bark: [.24, .225, .21], fissure: .88, tint: [.72, .87, .79]},
];

// Pousse d'un arbre selon les règles. Renvoie le bois (axes : points, rayons, ordre) et les rameaux.
function grow(sp, seed) {
  const r = rng(seed);
  const E = 2.3, H = sp.H;
  const axes = [], sprays = [];
  const up = V(0, 1, 0), t1 = V(), t2 = V();
  const step = [.7, .5, .4, .35];
  const rad0 = .1 + H * .016;
  function addSpray(b, dir, ord) {
    // le rameau s'ouvre vers l'extérieur et un peu vers le haut ; son plan tend vers l'horizontale (feuilles face au ciel)
    const ax = dir.clone();
    ax.y = ax.y * .6 + (r() - .3) * .5 - (sp.pendant || 0) * (ord/3);
    ax.normalize();
    const side = V().crossVectors(ax, up);
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize().applyAxisAngle(ax, (r() - .5) * 2.2);
    const n = V().crossVectors(side, ax).normalize();
    if (n.y < 0) { n.negate(); side.negate(); }
    sprays.push({b: b.clone(), ax, n, side, L: sp.sprayL * (.8 + .4 * r()), ord});
  }
  function axis(p0, dir, len, rad, ord, crownT) {
    const n = Math.max(2, Math.round(len / step[ord])), dl = len / n;
    const pts = [p0.clone()], radii = [rad], d = dir.clone(), p = p0.clone();
    const nl = ord < 3 ? sp.nl[ord] : 0;
    const t0 = ord === 0 ? sp.crown : ord === 1 ? .25 : .3;
    const nodes = [];
    for (let k = 0; k < nl; k++) nodes.push(t0 + (.94 - t0) * (k + .25 + .5 * r()) / nl);
    let kn = 0, rr = rad, az = r() * TAU, cote = r() < .5 ? 1 : -1;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      if (ord === 0) {
        d.x += (r() - .5) * .08 + (sp.lean || 0) * .06 * (1 - t);
        d.z += (r() - .5) * .08;
        d.y += sp.up;
      } else {
        d.x += (r() - .5) * .18; d.z += (r() - .5) * .18;
        d.y += ord === 1 ? sp.up * (1 - t) - sp.droop * t * 1.5 : -sp.droop * (.5 + t);
      }
      d.normalize();
      p.addScaledVector(d, dl);
      while (kn < nl && nodes[kn] <= t) {
        const tk = nodes[kn++];
        const rl = Math.max(rr * (sp.Q[ord] + .1 * (r() - .5)), .006);
        if (rl >= rr * .95) break;
        rr = Math.pow(Math.pow(rr, E) - Math.pow(rl, E), 1 / E);           // règle de Léonard
        let cd, ll;
        const ang = sp.ANG[ord] * (.85 + .3 * r());
        if (ord === 0) {
          az += GOLD;                                                        // phyllotaxie : angle d'or
          t1.set(Math.cos(az), 0, Math.sin(az));
          const u = (tk - sp.crown) / (1 - sp.crown);
          const a2 = ang * (1.15 - .35 * u);
          cd = d.clone().multiplyScalar(Math.cos(a2)).addScaledVector(t1, Math.sin(a2)).normalize();
          ll = H * sp.LR[0] * sp.shape(u) * (.85 + .3 * r());
        } else {
          cote = -cote;                                                      // latéraux alternes, presque à plat
          t1.crossVectors(d, up); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0);
          t1.normalize().multiplyScalar(cote);
          t2.crossVectors(t1, d).normalize();
          t1.addScaledVector(t2, (r() - .35) * .7).normalize();
          cd = d.clone().multiplyScalar(Math.cos(ang)).addScaledVector(t1, Math.sin(ang)).normalize();
          ll = len * sp.LR[ord] * (1.1 - .5 * tk) * (.85 + .3 * r());
        }
        const back = (t - tk) * n * dl;
        const start = p.clone().addScaledVector(d, -back);
        if (ord < 3) axis(start, cd, Math.max(ll, .4), rl, ord + 1);
      }
      pts.push(p.clone());
      radii.push(Math.max(rr * (1 - .2 * t), .005));
      // les rameaux de feuilles : sur les axes fins et sur le bout des branches
      if (ord === 3 || (ord === 2 && t > .3) || (ord === 1 && t > .7)) {
        const a0 = pts[i - 1], m = Math.max(1, Math.round(dl / sp.spacing));
        for (let q = 0; q < m; q++) { if (r() > sp.fill) continue; const f = (q + .2 + .6 * r()) / m;
          t2.copy(a0).lerp(p, f);
          t1.crossVectors(d, up); if (t1.lengthSq() < 1e-4) t1.set(1, 0, 0); t1.normalize().multiplyScalar(q % 2 ? 1 : -1);
          addSpray(t2, d.clone().multiplyScalar(.6).addScaledVector(t1, .8).normalize(), ord); }
      }
    }
    if (ord >= 2) addSpray(p, d, ord);
    axes.push({pts, radii, ord});
  }
  const stems = sp.stems || 1;
  for (let k = 0; k < stems; k++) {
    // plusieurs troncs (cépée) : chacun penche de son côté, le premier est le plus fort
    const az = k * GOLD + r(), lean = stems > 1 ? (sp.lean || 0) * (k ? 1 : .4) : (sp.lean || 0);
    const dir = V(Math.cos(az) * lean + (r() - .5) * .1, 1, Math.sin(az) * lean + (r() - .5) * .1).normalize();
    axis(V(Math.cos(az) * .15 * (stems > 1), -.3, Math.sin(az) * .15 * (stems > 1)), dir,
      H * (sp.name.startsWith('peuplier') ? .97 : .82) * (k ? .8 : 1), rad0 * (stems > 1 ? .7 : 1), 0);
  }
  // Mise à la taille du modèle (hauteur et rayon du houppier de l'espèce) ; les rameaux gardent leur taille.
  const top = Math.max(...sprays.map(s => s.b.y)) + .4;
  // Les arbres fuselés perdent en largeur au sommet. Appliquer le profil
  // au bois et au départ de chaque rameau avant la normalisation LiDAR.
  const profil = p => 1 - (sp.pointe ?? .23) * smooth(.57,.99,p.y/top);
  const hs = sprays.map(s => profil(s.b)*Math.hypot(s.b.x,s.b.z)).sort((a,b) => a-b);
  const kx = sp.R / (hs[Math.floor(hs.length * .9)] + .3), ky = sp.H / top, kr = Math.sqrt(kx * ky);
  const fit = p => { const largeur = profil(p)*kx; p.x *= largeur; p.z *= largeur; p.y = (p.y + .3) * ky - .3; };
  for (const a of axes) { a.pts.forEach(fit); a.radii = a.radii.map(v => v * kr); }
  for (const s of sprays) fit(s.b);
  return {axes, sprays};
}

// Bois : un tube par axe (ordres 0 à 3), rangés par ordre pour que les arbres lointains n'en dessinent que le début.
function woodGeometry(axes, sp) {
  const pos = [], nrm = [], uv = [], dat = [], idx = [];
  const sides = [16, 6, 4, 3];
  const sorted = axes.slice().sort((a, b) => a.ord - b.ord);
  const counts = [0, 0, 0, 0];
  const t = V(), nA = V(), nB = V(), tmp = V();
  for (const ax of sorted) {
    const S = sides[ax.ord], P = ax.pts, R = ax.radii, base = pos.length / 3;
    let along = 0;
    // repère qui suit l'axe sans tourner brusquement
    t.subVectors(P[1], P[0]).normalize();
    nA.set(0, 1, 0).cross(t); if (nA.lengthSq() < 1e-4) nA.set(1, 0, 0).cross(t); nA.normalize();
    for (let i = 0; i < P.length; i++) {
      if (i > 0) along += P[i].distanceTo(P[i - 1]);
      tmp.subVectors(P[Math.min(i + 1, P.length - 1)], P[Math.max(i - 1, 0)]).normalize();
      nA.addScaledVector(tmp, -nA.dot(tmp)).normalize();
      nB.crossVectors(tmp, nA);
      // évasement du pied du tronc
      const baseTronc = ax.ord === 0 ? Math.exp(-(P[i].y + .3) * 1.88) : 0;
      for (let s = 0; s <= S; s++) {
        const a = s / S * TAU, c = Math.cos(a), sn = Math.sin(a);
        const nx = nA.x * c + nB.x * sn, ny = nA.y * c + nB.y * sn, nz = nA.z * c + nB.z * sn;
        const lobes = .43 + .51*Math.cos(5*a+R[0]*9) + .17*Math.cos(3*a+1);
        const rr = R[i] * (1 + baseTronc * (.35 + lobes));
        pos.push(P[i].x + nx * rr, P[i].y + ny * rr, P[i].z + nz * rr);
        nrm.push(nx, ny + baseTronc * (.23 + .21*lobes), nz);
        uv.push(s / S * Math.max(1, Math.round(R[0] * 12)), along);
        dat.push(ax.ord, R[i]);
      }
    }
    for (let i = 0; i < P.length - 1; i++) for (let s = 0; s < S; s++) {
      const a = base + i * (S + 1) + s, b = a + S + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    counts[ax.ord] = idx.length;
  }
  for (let o = 1; o < 4; o++) counts[o] = Math.max(counts[o], counts[o - 1]);
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setAttribute('wdata', new T.Float32BufferAttribute(dat, 2));
  g.setIndex(idx);
  return {geometry: g, counts};
}

// Rameaux : un plan plié en V le long de sa tige, pendant un peu au bout. Ordre tiré au hasard.
function sprayGeometry(sprays, sp, seed) {
  const r = rng(seed * 7 + 1);
  for (let i = sprays.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [sprays[i], sprays[j]] = [sprays[j], sprays[i]]; }
  // centre et rayon du houppier (pour la normale du houppier et l'ombre au cœur)
  const cc = V();
  for (const s of sprays) cc.add(s.b);
  cc.multiplyScalar(1 / sprays.length);
  let Rc = 0, Hc = 0;
  for (const s of sprays) { Rc = Math.max(Rc, Math.hypot(s.b.x - cc.x, s.b.z - cc.z)); Hc = Math.max(Hc, Math.abs(s.b.y - cc.y)); }
  const pos = [], ctr = [], nrm = [], tan = [], uv = [], dat = [], crn = [], idx = [];
  const out = V(), p = V(), down = V(0, -1, 0);
  sprays.forEach((s, k) => {
    const W = s.L, L = s.L, fold = .12 + .1 * r(), sag = .1 + .15 * r();
    const centre = s.b.clone().addScaledVector(s.ax, L * .5);
    out.subVectors(centre, cc); out.x /= Rc + .5; out.z /= Rc + .5; out.y /= Hc + .5;
    const radial = Math.min(1.2, out.length());
    const cn = out.clone().normalize().multiplyScalar(.8).add(V(0, .35, 0)).normalize();
    const ao = (.25 + .75 * smooth(.2, 1, radial)) * (.75 + .25 * smooth(-1, 1, out.y));
    const hue = r(), bright = .85 + .3 * r(), rank = k / sprays.length;
    const base = pos.length / 3;
    for (let a = 0; a <= 1; a++) for (let b = 0; b <= 2; b++) {
      const u = b / 2, v = a, x = u - .5;
      p.copy(s.b).addScaledVector(s.ax, v * L).addScaledVector(s.side, x * W)
        .addScaledVector(s.n, -Math.abs(x) * W * fold).addScaledVector(down, v * L * sag);
      pos.push(p.x, p.y, p.z);
      ctr.push(centre.x, centre.y, centre.z);
      nrm.push(s.n.x, s.n.y, s.n.z);
      tan.push(s.ax.x, s.ax.y, s.ax.z, v);
      uv.push(u, v);
      dat.push(ao, hue, bright, rank);
      crn.push(cn.x, cn.y, cn.z);
    }
    for (let b = 0; b < 2; b++) {
      const i0 = base + b, i1 = i0 + 1, i2 = i0 + 3, i3 = i0 + 4;
      idx.push(i0, i1, i2, i1, i3, i2);
    }
  });
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('center', new T.Float32BufferAttribute(ctr, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3));
  g.setAttribute('axis', new T.Float32BufferAttribute(tan, 4));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setAttribute('sdata', new T.Float32BufferAttribute(dat, 4));
  g.setAttribute('crown', new T.Float32BufferAttribute(crn, 3));
  g.setIndex(idx);
  return {geometry: g, count: sprays.length, perSpray: 12, top: Math.max(...sprays.map(s => s.b.y)) + .5};
}
function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

// ---------------------------------------------------------------------------------------------
// Nuanciers
const common = /* glsl */`
  attribute vec4 iPos;     // x, y (pied), z, rotation
  attribute vec4 iSize;    // échelle horizontale, échelle verticale, graine, 0
  attribute vec3 iTint;
  uniform float limit, echelleLod;
  uniform vec3 observer;
  varying float vDetail;
  // Le même œil pilote les passes de couleur, de profondeur et de reflet.
  // La dernière branche de chaque groupe a disparu avant que le CPU
  // raccourcisse le tampon d'indices.
  vec2 detailArbre() {
    float d = distance(observer, iPos.xyz);
    vDetail = 1. - smoothstep(limit - 32., limit, d);
    return smoothstep(vec2(38., 82.), vec2(59., 113.), vec2(d / echelleLod));
  }
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  vec3 place(vec3 p) {
    float c = cos(iPos.w), s = sin(iPos.w);
    p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
    return vec3(p.x * iSize.x, p.y * iSize.y, p.z * iSize.x) + iPos.xyz;
  }
  vec3 turn(vec3 n) {
    float c = cos(iPos.w), s = sin(iPos.w);
    return vec3(c * n.x - s * n.z, n.y, s * n.x + c * n.z);
  }
  ${ventCimes}
  vec3 sway(vec3 world, float flex) {
    vec3 bal = balancement(iPos.xz,world.y-iPos.y,iSize.z);
    float h = clamp((world.y-iPos.y)*.075,0.,1.4);
    float small = sin(time*3.1 + world.x*.7 + world.z*.5) * sin(time*2.3 + world.y)
                + .6*sin(time*7.3 + world.x*2.1 + world.y*1.7)*smoothstep(.4,1.5,wind);
    return bal + vec3(brise.x,0.,brise.y)*(small*.035*h)*wind*flex;
  }
`;
const lightPars = /* glsl */`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float snowCover, limit;
  uniform vec4 saison;
  varying float vDetail;
`;

const leafVertex = common + /* glsl */`
  attribute vec3 center, crown;
  attribute vec4 axis, sdata;
  varying vec2 vUv;
  varying vec3 vN, vT, vCrown, vTint, vWorld, vFall;
  varying vec4 vData;
  varying float vSeed, vCell, vBack;
  attribute vec3 iFall;
  uniform float leafAmount, cellLeaf;
  uniform vec2 coupures;
  void main() {
    // la feuillaison : chaque rameau a son jour ; un rameau sans feuilles montre ses ramilles
    float spread = (fract(iSize.z * 7.13) - .5) * .5 * leafAmount * (1. - leafAmount);
    float leafy = step(fract(sdata.w * 13.37 + iSize.z), clamp(leafAmount + spread, 0., 1.));
    vCell = mix(3., cellLeaf, leafy);
    vec2 transition = detailArbre();
    // Les rameaux communs aux niveaux restent centrés au même endroit.
    // Les autres se résorbent progressivement, en conservant la surface
    // foliaire moyenne pendant la transition.
    float reste = sdata.w > coupures.x ? 1.-transition.x : sdata.w > coupures.y ? 1.-transition.y : 1.;
    vec2 masses = (1.-transition)*(1.-transition);
    float masse = .155 + .205*masses.y + .64*masses.x;
    // Au passage à la silhouette, réduire les bouquets autour de leur propre
    // tige. Aucun masque tramé lié aux pixels de l'écran (zoom, panoramique).
    float fin = smoothstep(.015, .57 + .27*fract(sdata.w * 19.13), vDetail);
    float echelle = reste * inversesqrt(masse) * fin;
    vec3 local = center + (position - center) * echelle * mix(1.2, 1., leafy);
    vec3 world = place(local);
    world += sway(world, 1.);
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vUv = uv;
    vN = turn(normal);
    vT = turn(axis.xyz);
    vCrown = normalize(turn(crown));
    vTint = iTint;
    vData = sdata;
    vFall = iFall;
    vSeed = iSize.z;
    vWorld = world;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const leafFragment = lightPars + /* glsl */`
  uniform sampler2D albedo, relief;
  uniform float autumn, fleurs;
  varying vec2 vUv;
  varying vec3 vN, vT, vCrown, vTint, vWorld, vFall;
  varying vec4 vData;
  varying float vSeed, vCell;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    float cell = floor(vCell + .5);
    // la case est dessinée tige en bas (ligne 0 de la texture = haut du canevas)
    vec2 cv = clamp(vUv, .004, .996);
    vec2 uv = (vec2(mod(cell, 2.), floor(cell / 2.)) + vec2(cv.x, 1. - cv.y)) * .5;
    // (techniques reprises de la forêt de Sierra Water, réécrites : biais de mip selon la distance,
    //  plans vus par la tranche effacés, cœur du houppier plus sombre au loin, contre-jour, reflet du ciel)
    float dist = length(cameraPosition - vWorld);
    float fade = smoothstep(33., 120., dist);
    vec4 A = texture2D(albedo, uv, mix(-.4, .2, fade));
    vec2 g = fwidth(uv * 1024.);
    float lod = max(0., log2(max(g.x, g.y)));
    float alpha = A.a * (1. + .07 * lod);
    // Ramilles nues : au loin, le lacis de brindilles plus fines qu'un pixel fait une masse grise continue (IMG_3019 :
    // rideau d'arbres nus sombre dans la brume), pas quelques traits isolés.
    // (renfort léger seulement : trop fort, l'arbre nu se lisait comme un houppier plein et sombre en hiver)
    if (cell > 2.5) alpha *= 1. + .25 * lod;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 panel = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
    alpha *= smoothstep(.06, .3, abs(dot(panel, V)));
    if (alpha < .24) discard;
    vec3 Ns = normalize(vN) * (gl_FrontFacing ? 1. : -1.);
    vec3 Tt = normalize(vT - Ns * dot(vT, Ns));
    vec3 Bt = cross(Tt, Ns);
    vec3 r = texture2D(relief, uv).xyz * 2. - 1.;
    // x de la case = côté du rameau, y = sa tige
    vec3 Nl = normalize(-Bt * r.x + Tt * r.y + Ns * max(.2, r.z));
    vec3 N = normalize(mix(vCrown, Nl, .5));
    float ao = vData.x;
    float pockets = sin(vWorld.x*3.1+sin(vWorld.z*5.)) * sin(vWorld.y*3.9+vSeed);
    ao *= .78 + .22 * pockets;
    // ombre propre du houppier : le côté tourné vers le soleil est éclairé, l'autre l'est par la lumière qui traverse
    float self = smoothstep(-.55, .45, dot(vCrown, sunDir)) * mix(.14, .74, ao);
    float NL = dot(N, sunDir);
    float diffuse = max(0., NL * .7 + .3);
    float back = pow(max(0., dot(-V, sunDir)), 3.) * (.35 + .65 * (1. - self)) * .55;
    vec3 H = normalize(sunDir + V);
    float spec = pow(max(0., dot(Nl, H)), 40.) * .085 * self;
    vec3 col;
    // Ramilles nues (case 3 de l'atlas, l'hiver) : toujours couleur bois, jamais teintées comme des feuilles (vérificateur :
    // arbres « verts » en janvier).
    if (A.b > .5 || cell > 2.5) {
      // ramilles : gris brun clair, comme les bouleaux, peupliers et frênes nus au soleil d'hiver
      col = vec3(.2, .18, .155) * (.6 + 1.2 * A.r);
      back = 0.; spec = 0.;
    } else {
      float leafId = A.g;
      vec3 green = vTint * (.55 + .9 * A.r) * vData.z;
      green *= mix(vec3(1.), vec3(1.12, 1.08, .78), step(.82, fract(leafId * 3.7 + vData.y)));
      vec3 fall=vFall*mix(vec3(.81,.8,.77),vec3(1.17,1.14,1.08),leafId);
      float turnA=clamp(autumn*(.72+.34*fract(vSeed*7.3)+(leafId-.5)*.24),0.,1.);
      col = mix(green, fall * (.55 + .9 * A.r), turnA);
      // Printemps : feuilles jeunes, vert tendre ; floraison des fruitiers (blanc rosé, merisier, aubépine).
      col = mix(col, col * vec3(1.08, 1.28, .68) + vec3(.01, .02, 0.), saison.x * (1. - turnA));
      float bloom = step(fract(vSeed*5.17),fleurs) * saison.x * step(.55, fract(leafId * 11.3 + vData.y * 3.));
      col = mix(col, vec3(.92, .84, .86) * (.7 + .4 * A.r), bloom);
    }
    // Neige posée sur les feuilles et les rameaux tournés vers le ciel (Les Voyageurs du temps : neige sur les cartes).
    col = mix(col, vec3(.86, .89, .95) * (.75 + .3 * A.r), snowCover * smoothstep(.0, .55, N.y + .45 * (fract(vSeed * 17.3) - .5)));
    vec3 trans = col * vec3(1.15, 1.25, .6);
    back *= .8 - .5 * fade;
    vec3 light = sunColor * (diffuse * self * .8 * (1. - .3 * fade) + spec) + sunColor * back * trans / max(col, vec3(.02))
               + skyLight * (.18 + .82 * ao) * (.68 + .32 * N.y);
    vec3 outC = col * light;
    // la cuticule renvoie la lumière blanche du ciel sur les feuilles les plus éclairées
    float luma = dot(outC, vec3(.21, .72, .07));
    outC = mix(outC, vec3(luma), .04 + .1 * smoothstep(.12, .45, luma));
    gl_FragColor = vec4(outC, smoothstep(.2,.82,alpha) * smoothstep(.0,.54,vDetail));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;
const woodVertex = common + /* glsl */`
  attribute vec2 wdata;
  varying vec3 vN, vWorld, vLocal;
  varying vec2 vUv;
  varying float vOrd, vSeed;
  void main() {
    vec2 transition = detailArbre();
    float retrait = wdata.x > 2.5 ? transition.x : wdata.x > 1.5 ? transition.y : 0.;
    retrait = max(retrait, 1. - smoothstep(.0,.53,vDetail));
    vec3 world = place(position - normal * wdata.y * retrait);
    world += sway(world, min(1., wdata.x * .5));
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vN = turn(normal);
    vUv = uv;
    vOrd = wdata.x;
    vSeed = iSize.z;
    vWorld = world;
    vLocal = position;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const woodFragment = lightPars + /* glsl */`
  uniform sampler2D ecorce;
  uniform vec3 barkColor;
  uniform float fissure, snowy;
  varying vec3 vN, vWorld, vLocal;
  varying vec2 vUv;
  varying float vOrd, vSeed;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vDetail < .025) discard;
    vec3 N = normalize(vN);
    vec2 uv = vec2(vUv.x,.59*vUv.y) + vec2(.71,.97)*vSeed;
    vec4 fibres = texture2D(ecorce,uv);
    float detail = (1.-smoothstep(8.,40.,length(vWorld-cameraPosition)))*step(vOrd,1.5);
    float f = mix(1.,.23 + fibres.b*1.1,fissure);
    // Le lichen est irrégulier, la mousse monte plus haut au nord.
    float nord = 1.-smoothstep(-.65,.18,N.z);
    float pied = (1.-smoothstep(.04,.65+.82*nord+.47*fibres.a,vLocal.y))*step(vOrd,.5);
    float lichen = fibres.a*(.25+.43*nord)*step(vOrd,1.5);
    vec3 col = barkColor*(.164+.137*vSeed)*f;
    col = mix(col,vec3(.173,.186,.126)*f,lichen);
    col = mix(col,vec3(.068,.095,.028)*f,pied*(.3+.38*nord+.26*fibres.a));
    col *= .6+.4*smoothstep(-.03,.3,vLocal.y);
    // Base orthogonale autour du fût, amortie pour les branches horizontales.
    vec3 tangent = vec3(N.z,0.,-N.x);
    vec2 pente = (fibres.rg*2.-1.)*(detail*fissure*.66);
    N = normalize(N+tangent*pente.x+cross(N,tangent)*pente.y);
    // neige sur le dessus des branches
    col = mix(col, vec3(.86, .89, .95) * .9, max(snowy, snowCover) * smoothstep(.35, .75, N.y));
    float d = max(0., dot(N, sunDir) * .8 + .2);
    vec3 light = sunColor * d * .61 + skyLight * (.55 + .45 * N.y) * 1.1;
    gl_FragColor = vec4(col * light, smoothstep(.03,.42,vDetail));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

// ---------------------------------------------------------------------------------------------
// La passe de profondeur reprend le vent, la feuillaison et l'instanciation
// de la passe visible, y compris les trous entre les feuilles du même rameau.
function treeShadow(mesh, leaves) {
  const {uniforms, vertexShader} = mesh.material;
  const fragmentShader = /* glsl */ `
    #include <packing>
    uniform sampler2D albedo;
    varying vec2 vUv;
    varying float vCell;
    void main() {
      #ifdef LEAVES
        vec2 st = clamp(vUv,.004,.996);
        float cell = floor(vCell+.5);
        vec2 uv = (vec2(mod(cell,2.),floor(cell*.5)) + vec2(st.x,1.-st.y))*.5;
        float opacity = texture2D(albedo,uv).a;
        if(opacity < (cell > 2.5 ? .075 : .36)) discard;
      #endif
      gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
    }`;
  mesh.customDepthMaterial = new T.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, defines: leaves ? {LEAVES: 1} : {},
  });
  mesh.castShadow = true;
}

// Niveaux de détail : distance maximale et part des rameaux dessinés.
// (seuils repoussés : les sauts de densité se voyaient en marchant ; la passe de performances a libéré la marge)
const LODS = [
  {d: 63, keep: 1, wood: 3},
  {d: 117, keep: .36, wood: 2},
  {d: 190, keep: .155, wood: 1},
];

// Rayon maximal du bois ET des feuilles, du pied à la hauteur demandée.
// Calculé une fois par modèle. Les cépées peuvent presque toucher le sol
// à plusieurs mètres du tronc, bien au-delà du rayon fourni par le LiDAR.
function enveloppeBasse(wood, leaves) {
  const rayons = new Float32Array(2 + Math.ceil(leaves.top * 10));
  for (const {geometry} of [wood,leaves]) {
    const p = geometry.attributes.position;
    for (let i=0; i<p.count; i++) {
      const j = Math.max(0, Math.min(rayons.length-1, Math.floor(p.getY(i)*10)));
      rayons[j] = Math.max(rayons[j], Math.hypot(p.getX(i),p.getZ(i)));
    }
  }
  for (let j=1; j<rayons.length; j++) rayons[j] = Math.max(rayons[j], rayons[j-1]);
  return y => rayons[T.MathUtils.clamp(Math.floor(y*10),0,rayons.length-1)];
}

// Limites du modèle déformé, avant orientation du tronc. Les rameaux
// conservés à distance grandissent à mesure que les autres s'effacent.
// Les deux extrêmes suffisent pour cette interpolation linéaire.
function volumeRamure(wood,leaves){
  let r2=0,haut=0;
  const inclure=(x,y,z)=>{r2=Math.max(r2,x*x+z*z);haut=Math.max(haut,y);};
  const {position:p,center:c}=leaves.geometry.attributes;
  const maxi=1.2/Math.sqrt(.155);
  for(let i=0;i<p.count;i++){
    const x=c.getX(i),y=c.getY(i),z=c.getZ(i);
    inclure(x,y,z);
    inclure(x+(p.getX(i)-x)*maxi,y+(p.getY(i)-y)*maxi,z+(p.getZ(i)-z)*maxi);
  }
  const {position:b,normal:n,wdata}=wood.geometry.attributes;
  for(let i=0;i<b.count;i++){
    const x=b.getX(i),y=b.getY(i),z=b.getZ(i),r=wdata.getY(i);
    inclure(x,y,z);
    inclure(x-n.getX(i)*r,y-n.getY(i)*r,z-n.getZ(i)*r);
  }
  return {rayon:Math.sqrt(r2),haut};
}

export function buildSpecies(low, atlas) {
  return SPECIES.map((sp, k) => {
    const tree = grow(sp, 100 + k * 17);
    const wood = woodGeometry(tree.axes, sp);
    const leaves = sprayGeometry(tree.sprays, sp, 100 + k);
    if (low) leaves.count = Math.round(leaves.count * .6);
    const rayonBas = enveloppeBasse(wood, leaves);
    atlas?.ajouter(k, tree, leaves.top, rayonBas(Infinity));
    // Garder les axes des fûts et des grosses fourches avant les
    // changements de détail. Les cépées ont plusieurs pieds distincts.
    const futs=tree.axes.filter(a=>a.ord===0||(a.ord===1&&a.radii[0]>.085));
    return {sp, wood, leaves, top: leaves.top, rayonBas, futs,volume:volumeRamure(wood,leaves)};
  });
}

export async function createTrees(data, {low, orthoColor, list: given, skip = null, extra = [], espece = null}) {
  // Deux maxima LiDAR sont des toitures et non des arbres.
  const list = given || (await (await fetch(data.url('trees.json'))).json()).filter(([x,z]) =>
    !(x === -783 && z === -247 || x === -779 && z === -267 || x === -731 && z === -311) && !(skip && skip(x, z))
    // (les arbres ajoutés à la main remplacent les maxima LiDAR à moins de 4 m)
    && !extra.some(e => Math.hypot(e[0] - x, e[1] - z) < 4)).concat(extra);
  const group = new T.Group();
  group.name = 'arbres';
  const atlas = sprayAtlas(low ? 512 : 1024);
  const shared = {
    sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color(1, 1, 1)}, skyLight: {value: new T.Color(.4, .45, .55)},
    observer: {value: new T.Vector3()}, time: {value: 0}, wind: {value: .5}, limit: {value: 150}, echelleLod: {value: 1}, snowCover: weatherUniforms.snowCover, saison: weatherUniforms.saison, brise: {value: new T.Vector2(1,0)}, ecorce: {value: reliefEcorce()},
  };
  const fog = T.UniformsUtils.clone(T.UniformsLib.fog);
  const leafShared = {albedo: {value: atlas.albedo}, relief: {value: atlas.normal}, autumn: {value: 0}, leafAmount: {value: 1}};
  const silhouettes = atlasArbres(SPECIES.length, low);
  const species = buildSpecies(low, silhouettes);

  // Choix de l'espèce : peupliers pour les houppiers étroits et hauts (classe 1 du LiDAR) ;
  // au bord de l'eau, aulnes et saules ; ailleurs, petit ou grand feuillu selon la hauteur.
  const r = rng(99);
  // Lisières de la berge : sous-étage absent de la détection des cimes LiDAR.
  // Les petites cépées restent sur le sol émergé, dans les zones boisées de l'ortho.
  if (!given) {
    const gen = rng(826), sample = new T.Color(), under = [];
    for (const [x, z, h, rad] of list) {
      if (h < 8 || x < -640 || x > 730 || z < -590 || z > 480 || data.heightAt(x,z) > 5) continue;
      for (let n = 0; n < 4; n++) {
        const a = gen() * TAU, d = rad * (.68 + gen());
        const u = x + d * Math.cos(a), v = z + d * Math.sin(a);
        if (data.heightAt(u,v) < .12) continue;
        orthoColor(u, v, sample);
        if (sample.g < sample.r || sample.g < sample.b || sample.r > .19) continue;
        const height = 3 + gen() * Math.min(9, h * .61);
        under.push([u,v,height,height * (.35 + gen() * .23),0, gen() > .5 ? 2 : 7]);
      }
    }
    list.push(...under,
      [-762,-318.21,6.8,3.44,0,0],[-773,-322.7,12,5,0,7],
      [-748.04,-323.8,4.2,2.1,0,1],[-741.61,-320.6,6.6,3.6,0,1],
      [-736.5,-301,7.9,3.27,0,7],[-732.5,-298,7,3.68,0,2],
      [-756.83,-284.04,8,4.31,0,3,true],[-756.39,-280.61,8.7,3.65,0,3,true],
      [-738.73,-278.79,7.59,4.37,0,2],[-697.35,-337,11,4,0,1],
      [-682.34,-337,8.74,4.38,0,2],[-687,-339.2,7.64,4,0,0],
      [-800,-232,9,4,0,6],[-780,-275,13,5.9,0,3,true],[-771,-272,11,4.4,0,3,true],
      [-759,-283,8,4,0,7],[-773,-287,13,5,0,1],[-738,-303,9,4,0,6],
      [-713,-251,6,3.8,0,7],[-723,-254,4.4,2.4,0,2]);
    // Les deux rangs d'arbres qui bordent le bras d'eau de la rive est (vues aériennes du propriétaire) : aulnes, frênes,
    // érables, un tous les 7 m de chaque côté, à 2,5 m de l'eau.
    {
      const gb = rng(531), ajouts = [];
      for (let i = 0; i < BRAS.length - 1; i++) {
        const [ax, az, aw] = BRAS[i], [bx, bz] = BRAS[i + 1], L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L;
        for (let d = 3; d < L; d += 7) for (const s of [-1, 1]) {
          const o = s * (aw / 2 + 2.5 + gb() * 2), x = ax + tx * d - tz * o, z = az + tz * d + tx * o, hh = 9 + gb() * 7;
          if (x < 779 || data.groundAt(x,z)<.14 || data.surChemin(x,z,1.1) ||
              ajouts.some(([u,v])=>Math.hypot(u-x,v-z)<4.5) ||
              list.some(([u,v])=>Math.abs(u-x)<3.8 && Math.hypot(u-x,v-z)<3.8)) continue;
          ajouts.push([x,z]);
          list.push([x, z, hh, hh * (.3 + gb() * .1), 0, [2, 6, 0, 2][Math.floor(gb() * 4)]]);
        }
      }
    }
    // Saules de l'anse et de la rive en face de la passerelle.
    list.push([-588,-455,14,7.8,0,3,true],[-493,-438,16,8,0,3,true],
      [-459,-435,15,7,0,3,true],[-46,79,13,6.4,0,3,true]);
  }
  // Contrôle final aussi pour les plants ajoutés à la main. Le masque
  // horizontal de la rue inclut les accès, le parvis et les stationnements.
  if (!given) for (let i=list.length-1;i>=0;i--) {
    const [x,z,h,rad,,,,,massif] = list[i];
    if (massif) continue;   // (planté à la main dans un massif au milieu de l'enrobé : aire de camping-cars)
    const marge = Math.min(2.5, .8 + (rad || 2)*.12);
    if (data.groundAt(x,z)<.08 || data.niveauRiviere(x,z)!=null || data.surDalle(x, z, .65) || data.surChemin?.(x,z,marge) || data.surRoute?.(x,z) || data.inBuilding?.(x,z)) list.splice(i,1);
  }
  // L'orthophoto et les cimes à 50 cm permettent de rétablir les
  // alignements que la grille à 2 m confond avec la rive. Une cime qui
  // surplombe l'eau n'est retenue que si son pied peut rester sur la
  // berge, sous son propre houppier et hors des circulations.
  if (!given) {
    const couleur = new T.Color(), libres = [];
    for (const [cx,cz,h,rayon,colonne] of CIMES) {
      if (data.surDalle(cx,cz,.7) || data.inBuilding(cx,cz) || data.surRoute(cx,cz)) continue;
      const espacement = Math.max(3, Math.min(5.2, rayon * .94));
      if (list.some(([x,z])=>Math.abs(cx-x)<espacement && Math.hypot(cx-x,cz-z)<espacement)) continue;
      orthoColor(cx,cz,couleur);
      // Rejeter les objets clairs, les toits et les véhicules isolés.
      if (couleur.g < .84 * couleur.r || couleur.g < .68 * couleur.b ||
          Math.max(couleur.r,couleur.g,couleur.b) > .37) continue;
      const marge = .92 + .16 * rayon;
      const admissible = (x,z) => data.groundAt(x,z) > .11 && data.niveauRiviere(x,z)==null && !data.surChemin(x,z,marge)
        && !data.surDalle(x,z,.8) && !data.inBuilding(x,z) && !data.surRoute(x,z);
      let x = cx, z = cz;
      if (!admissible(x,z)) {
        libres.length = 0;
        for (let r=.5; r<=Math.min(2.5,rayon*.85) && !libres.length; r+=.5) {
          for (let j=0; j<16; j++) {
            const u=cx+r*Math.cos(j*Math.PI/8), v=cz+r*Math.sin(j*Math.PI/8);
            if (admissible(u,v)) libres.push([u,v,data.groundAt(u,v)]);
          }
        }
        if (!libres.length) continue;
        [x,z] = libres.sort((a,b)=>b[2]-a[2])[0];
        if (list.some(([u,v])=>Math.abs(x-u)<espacement && Math.hypot(x-u,z-v)<espacement)) continue;
      }
      list.push([x,z,h,rayon,colonne]);
    }
  }
  if (!given) {
    // Jeunes sujets de la bande engazonnée au sud de l'aire. Cimes
    // isolées sur l'orthophoto, sous le seuil du lissage automatique.
    for (const [x,z,h] of [[-742.25,-181.75,2.7],[-742.75,-176.25,2.7],[-746.25,-172.25,2.9],
      [-749.25,-141.25,3.4],[-752.75,-126.75,3.7],[-748.25,-113.75,4.2]]) {
      if (!data.surRoute(x,z) && !data.surChemin(x,z,1.3) && !list.some(([a,b])=>Math.hypot(a-x,b-z)<2.5))
        list.push([x,z,h,h*.31,0,0]);
    }
    // Réservations du mail et de la terrasse du restaurant. Un seul
    // tronc par fosse, même lorsqu'une cime est aussi relevée par le MNH.
    for (const [j,[x,z]] of [...MAIL,[820.94,510.43]].entries()) {
      for (let i=list.length-1;i>=0;i--)
        if (Math.hypot(list[i][0]-x,list[i][1]-z)<2.6) list.splice(i,1);
      if(!data.surRoute(x,z) && !data.inBuilding(x,z) && !data.surChemin(x,z,1.3)){
        const terrasse = j===MAIL.length;
        list.push([x,z,terrasse?7.8:5.34+.44*Math.sin(j*12.23),terrasse?2.45:1.9,0,0]);
      }
    }
  }
  // La cime surplombe les râteliers du portail. Sur la vue depuis
  // la rue, le pied est en retrait, entre le rangement et le hangar.
  if(!given)for(const t of list)if(t[0]===-713&&t[1]===-279){
    t[0]=-711.05;t[1]=-279.4;t[5]=0;
  }
  if(!given){
    const rives=rng(34311);
    for(const [x,z,h] of cimes){
      if(data.groundAt(x,z)<.14||data.niveauRiviere(x,z)!=null||data.surChemin(x,z,1.3)||
        data.surDalle(x,z,.68)||data.surRoute(x,z)||data.inBuilding(x,z))continue;
      if(list.some(([a,b])=>Math.abs(a-x)<3.15&&Math.hypot(a-x,b-z)<3.15))continue;
      const e=rives(),k=h>19?6:e<.42?2:e<.69?7:3;
      list.push([x,z,h,Math.min(7.7,h*(.34+.121*rives())),0,k]);
    }
  }
  // Le masque minéral englobe les terre-pleins de l'avenue. On y réserve
  // uniquement les points plantés, en contrôlant le dégagement du chemin.
  if(!given)for(const t of data.arbresIlots??[]){
    if(!data.inBuilding(t[0],t[1])&&!data.surChemin(t[0],t[1],1.28))list.push(t);
  }
  // Ajouter les relevés en fin de liste pour conserver la graine des
  // arbres des rives. Les anciennes cimes de cette zone seront retirées.
  if(!given){
    // Petits sujets ornementaux, souvent confondus avec les ombres du
    // bâti. Le dernier champ est la couleur du feuillage en été.
    const prune=0x613337;
    for(const t of [
      [-323.32,351.93,6.27,3.01,0,9,false,prune],[-292.14,337.36,5.94,2.61,0,9,false,prune],
      [-307.21,351.31,7,3.33,0,7],[-314.16,361.27,8.35,3.7,0,6],[-299.69,315.2,8.5,4.1,0,3],
      [-208.3,287.29,13.3,3.17,0,4],[-215.15,287.21,15.7,2.8,0,4],[-219.86,287.76,14.2,3.33,0,4],
      [-798.21,139.61,5,2.4,0,9,false,prune],[-797.93,145.5,4.3,2.29,0,9,false,prune],
      [-795.51,151.2,5.24,2.14,0,9,false,prune],[-806.32,174.43,6.57,3.81,0,9,false,prune],
      [-774.56,155.97,7.15,3.56,0,1],[-758.01,161.29,7.47,3.62,0,6]
    ]){
      const [x,z]=t;
      if(data.inBuilding(x,z)||data.surChemin(x,z,1.37)||
        list.some(([a,b])=>Math.abs(a-x)<2.78&&Math.hypot(a-x,b-z)<2.78))continue;
      list.push(t);
    }
  }
  const anciennes=list.length;
  if(!given&&data.motte)list.push(...data.motte.arbres);
  // Les maxima donnent bien les grands arbres isolés, mais laissent des
  // vides dans les cépées jointives. Entre les cimes les plus éloignées,
  // compléter le couvert bas par des ports étalés ou à plusieurs tiges.
  if(!given)for(const [x,z,h] of taillis){
    if(h<3.51||prairie(x,z)<.14||data.groundAt(x,z)<.14||
       data.surChemin(x,z,2.4)||data.surRoute(x,z)||data.inBuilding(x,z))continue;
    if(list.some(([u,v])=>Math.abs(u-x)<5.4&&Math.hypot(u-x,v-z)<4.03))continue;
    list.push([x,z,h,Math.min(h*.70,3.54),0,(x+z)%3<1.6?7:3]);
  }
  if(!given){
    // Jeunes arbres aux couronnes de 2 m. Le lissage destiné aux grands
    // arbres effaçait cette rangée entière. Sommets relus sur le MNH IGN
    // à 50 cm, rang et lacunes confirmés sur la BD ORTHO. Le port du
    // peuplier est une hypothèse, l'essence ne se lit pas sur la photo.
    const jeunes=[
      [171.75,-559.75,4.83,1.20],[183.75,-560.25,5.21,1.2],
      [196.25,-559.75,5.55,1.1],[207.75,-558.75,4.79,1.13],
      [219.75,-556.75,5.62,1.29],[231.25,-554.25,5.68,1.26],
      [242.25,-552.25,6.2,1.23],[251.75,-548.75,5.5,1.22],
      [272.75,-540.25,6.09,1.13],[313.25,-515.25,5.43,1.04],
      // Avenue du Lac, nœuds OSM 9750647015 et 9750698522.
      [-752.5,-102.7,3.58,1.57,9],[-759.7,25.7,5.91,1.29,6]
    ];
    for(const [x,z,h,r,k=5] of jeunes){
      if(skip?.(x,z)||data.surChemin(x,z,r)||list.some(([u,v])=>Math.abs(u-x)<2&&Math.hypot(u-x,v-z)<1.76))continue;
      list.push([x,z,h,r,0,k]);
    }
  }
  const trees = list.map(([x, z, h, rad, kind, forced, willow, ornement]) => {
    const ground = (data.groundAt || data.heightAt)(x, z);
    let k;
    if (forced != null) k = forced;
    else if (espece && espece(x, z, h) != null) k = espece(x, z, h);
    else if (kind === 1) k = r() < .6 ? 4 : 5;
    else if (ground < 1.6) {
      // berges et ripisylve : saules blancs, frênes et aulnes, érables negundo
      const q = r();
      k = q < .35 ? 3 : q < .55 ? 2 : q < .75 ? (h > 9 ? 6 : 2) : 7;
    } else {
      // parcs, alignements, haies
      const q = r();
      k = h > 14 ? (q < .5 ? 1 : 6) : q < .3 ? 6 : q < .45 ? 7 : 0;
    }
    // Même implantation et mêmes hauteurs. Le port est une hypothèse
    // locale, dérivée des proportions, sans changer les sujets identifiés.
    if (!given && forced == null && kind !== 1) {
      const v = Math.abs(Math.sin(x*11.106 + z*6.563)*17837.23) % 1;
      if ((k === 0 || k === 1) && rad > .27*h && v < .52) k = 9;
      else if (k === 3 && rad > .32*h && h > 5 && v < .53) k = 10;
      else if ((k === 2 || k === 7) && h > 6 && v < .43) k = 11;
    }
    const echelle = k => T.MathUtils.clamp(rad / species[k].sp.R, h/species[k].top*.65, h/species[k].top*1.5);
    let sx = echelle(k);
    if (!given && data.bordChemin) {
      const p = data.bordChemin(x,z);
      if (p.distance < 13) {
        // Réserver 2,65 m au-dessus du chemin, avec marge pour la pente
        // et le vent. Si la couronne basse est trop large, privilégier
        // un port en hauteur (frêne) avant de réduire son envergure.
        const libre = data.groundAt(p.x,p.z) + 2.85 - ground;
        const limite = t => (p.distance - .28) / species[t].rayonBas(libre * species[t].top/h);
        if (limite(k) < sx*.78 && limite(6)/echelle(6) > limite(k)/sx) {
          k = 6;
          sx = echelle(k);
          willow = false;
        }
        sx = Math.min(sx,limite(k));
      }
    }
    const s = species[k].sp;
    const sy = h / species[k].top;
    const col = new T.Color();
    orthoColor(x, z, col);
    const l = col.r * .3 + col.g * .59 + col.b * .11;
    col.lerp(new T.Color(.085, .155, .055), l < .02 ? .8 : .5).multiplyScalar(.85 + .3 * r());
    col.r *= s.tint[0]; col.g *= s.tint[1]; col.b *= s.tint[2];
    // saule blanc : feuillage gris-vert argenté (revers des feuilles soyeux)
    if (s.silver) col.lerp(new T.Color(.15, .17, .13), s.silver);
    // Un toit clair ou un reflet dans la cellule IGN ne doit pas blanchir le feuillage.
    col.lerp(new T.Color(.053, .098, .025), .48);
    col.multiplyScalar(Math.min(1, .147 / col.g));
    if(ornement)col.setHex(ornement);
    const rayonTronc=Math.max(.086,(.1+.016*s.H)*sx);
    const rot=r()*TAU,seed=r(),automne=teinteAutomne(s.name,seed,x,z);
    const {rayon,haut}=species[k].volume;
    // Au vent limite (2,4), le sommet dévie de 2,904 % de sa hauteur
    // et la vibration des petites branches reste sous 19 cm.
    const rayonVent=Math.max(rad,Math.abs(sx)*rayon+.030*sy*haut+.20);
    return {k, x, y: ground, z, h, rad, rayonTronc, rayonRendu: sx * s.R, rayonVent, willow, rot, sx, sy, seed, col, automne};
  }).filter((t,i)=>given||!data.motte||i>=anciennes||
    Math.abs(t.x-2658)>=140||Math.abs(t.z-524)>=140);

  // Pour chaque espèce et chaque niveau : un maillage de rameaux et un de bois, qui partagent leurs
  // attributs d'instance (refaits quand la caméra s'est déplacée).
  const distant = distantTrees(trees, {...shared, ...fog, ...leafShared}, silhouettes, species);
  group.add(distant);
  const buckets = [];
  species.forEach((s, k) => {
    const n = trees.filter(t => t.k === k).length;
    // sdata.w est le rang dans le lot complet, même en mode allégé.
    const total = s.leaves.geometry.attributes.sdata.count / 6;
    const coupure = lod => (Math.max(1, Math.round(s.leaves.count * lod.keep)) - .5) / total;
    const coupures = new T.Vector2(coupure(LODS[1]), coupure(LODS[2]));
    // Floraison blanche sur les petits fruitiers, jamais dans l'alignement de peupliers.
    const leafUniforms = {...shared, ...fog, ...leafShared, coupures: {value: coupures}, cellLeaf: {value: s.sp.cell},
      fleurs: {value: s.sp.fleurs ?? -1}};
    const woodUniforms = {...shared, ...fog, barkColor: {value: new T.Color(...s.sp.bark)}, fissure: {value: s.sp.fissure}, snowy: {value: 0}};
    LODS.forEach((lod, li) => {
      const iPos = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage);
      const iSize = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(T.DynamicDrawUsage);
      const iTint = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage);
      const iFall = new T.InstancedBufferAttribute(new Uint8Array(n*3),3,true).setUsage(T.DynamicDrawUsage);
      const lg = new T.InstancedBufferGeometry();
      lg.setAttribute('iFall',iFall);
      for (const name of ['position', 'center', 'normal', 'axis', 'uv', 'sdata', 'crown']) lg.setAttribute(name, s.leaves.geometry.getAttribute(name));
      lg.setIndex(s.leaves.geometry.getIndex());
      const keep = Math.max(1, Math.round(s.leaves.count * lod.keep));
      lg.setDrawRange(0, keep * s.leaves.perSpray);
      lg.setAttribute('iPos', iPos); lg.setAttribute('iSize', iSize); lg.setAttribute('iTint', iTint);
      lg.instanceCount = 0;
      lg.boundingSphere = new T.Sphere(new T.Vector3(), 1e6);
      const lm = new T.ShaderMaterial({
        uniforms: leafUniforms,
        alphaToCoverage: true, vertexShader: leafVertex, fragmentShader: leafFragment, fog: true, side: T.DoubleSide,
      });
      const leaves = new T.Mesh(lg, lm);
      leaves.frustumCulled = false;
      group.add(leaves);
      const wg = new T.InstancedBufferGeometry();
      for (const name of ['position', 'normal', 'uv', 'wdata']) wg.setAttribute(name, s.wood.geometry.getAttribute(name));
      wg.setIndex(s.wood.geometry.getIndex());
      wg.setDrawRange(0, s.wood.counts[lod.wood]);
      wg.setAttribute('iPos', iPos); wg.setAttribute('iSize', iSize); wg.setAttribute('iTint', iTint);
      wg.instanceCount = 0;
      wg.boundingSphere = lg.boundingSphere;
      const wm = new T.ShaderMaterial({uniforms: woodUniforms, vertexShader: woodVertex, fragmentShader: woodFragment, fog: true, alphaToCoverage: true});
      const wood = new T.Mesh(wg, wm);
      wood.frustumCulled = false;
      group.add(wood);
      if (li <= 1) {
        treeShadow(wood, false);
        treeShadow(leaves, true);
      }
      const lot={k,li,iPos,iSize,iTint,iFall,meshes:[leaves,wood],ecran:0,total:0};
      if(li<=1)for(const m of lot.meshes){
        m.onBeforeShadow=()=>{m.geometry.instanceCount=lot.total;};
        m.onAfterShadow=()=>{m.geometry.instanceCount=lot.ecran;};
      }
      buckets.push(lot);
    });
  });

  const last = new T.Vector3(1e9, 0, 0);
  const champ = new Champ();
  const horsChamp=[],ecranSeul=[];
  function ranger(t,d){
    d/=shared.echelleLod.value;
    let li=0;
    while(li<LODS.length-1&&d>LODS[li].d)li++;
    const b=buckets[t.k*LODS.length+li],i=b.total++;
    b.iPos.setXYZW(i,t.x,t.y,t.z,t.rot);
    b.iSize.setXYZW(i,t.sx,t.sy,t.seed,0);
    b.iFall.setXYZ(i,t.automne.r,t.automne.g,t.automne.b);
    b.iTint.setXYZ(i,t.col.r,t.col.g,t.col.b);
  }
  let previousLimit=0,porteeEcran=0,porteeReflet=0;
  function sort(camera) {
    const cx = camera.position.x, cz = camera.position.z;
    shared.observer.value.copy(camera.position);
    const limit = low ? 104 : T.MathUtils.clamp(7350 / camera.fov, 132, 190);
    porteeEcran=shared.limit.value=limit;
    // Le reflet est rendu au quart ou à la moitié de la résolution.
    // À cette échelle, passer plus tôt aux silhouettes de la même
    // essence. La transition conserve ses 32 m de recouvrement.
    const miroir=Math.min(limit,low?Math.max(51,2710/camera.fov):Math.max(83,4640/camera.fov));
    // Couvrir un déplacement de 1,8 m et une rotation jusqu'à 3,4°
    // en l'absence de zoom avant le prochain tri.
    if (camera.position.distanceToSquared(last)<1.8**2 && Math.abs(limit-previousLimit)<1 && Math.abs(miroir-porteeReflet)<1 &&
        champ.conserve(camera)) return;
    champ.cadrer(camera,.063);
    previousLimit = limit;
    porteeReflet=miroir;
    last.copy(camera.position);
    for(const b of buckets)b.total=0;
    horsChamp.length=ecranSeul.length=0;
    const limite2=(limit+4)**2;
    for(const t of trees){
      const dx=t.x-cx,dz=t.z-cz,d2=dx*dx+dz*dz+(t.y-camera.position.y)**2;
      if(d2>limite2)continue;
      const d=Math.sqrt(d2);
      if(champ.contient(dx,dz,1.9+t.rayonVent)){
        if(d<=miroir+4)ranger(t,d);
        else ecranSeul.push(t);
      }else if(!low&&d<=77)horsChamp.push(t);
    }
    // Un seul tampon par essence et niveau de détail. Les premiers
    // arbres sont communs au miroir et à la vue principale.
    for(const b of buckets)b.reflet=b.total;
    for(const t of ecranSeul)ranger(t,Math.hypot(t.x-cx,t.z-cz,t.y-camera.position.y));
    // Les arbres derrière l'observateur peuvent projeter une ombre
    // sur le chemin. Seul le rendu depuis le soleil lit la fin du lot.
    for(const b of buckets)b.ecran=b.total;
    for(const t of horsChamp)ranger(t,Math.hypot(t.x-cx,t.z-cz,t.y-camera.position.y));
    for(const b of buckets){
      for(const a of [b.iPos,b.iSize,b.iTint,b.iFall]){
        a.clearUpdateRanges();
        if(b.total){a.addUpdateRange(0,b.total*a.itemSize);a.needsUpdate=true;}
      }
      for(const m of b.meshes){
        m.geometry.instanceCount=b.ecran;
        m.visible=b.total>0;
      }
    }
  }

  // Détail des arbres sur l'écran d'accueil et pendant le zoom d'ouverture (demande du propriétaire) : les
  // distances des niveaux de détail sont multipliées par k, puis on revient à 1 une fois dans le jeu.
  function detail(k){
    if(shared.echelleLod.value===k)return;
    shared.echelleLod.value=k;last.set(1e9,0,0);
  }

  function reflet(actif){
    shared.limit.value=actif?porteeReflet:porteeEcran;
    for(const b of buckets){
      if(!b.total)continue;
      for(const m of b.meshes){
        m.geometry.instanceCount=actif?b.reflet:b.ecran;
        m.visible=!actif||b.reflet>0;
      }
    }
  }

  // Calendrier des feuilles (Haute-Saône, feuillus de bord d'eau) : jour de l'année.
  function season(month, day) {
    const doy = Math.round((Date.UTC(2001, month, day) - Date.UTC(2001, 0, 1)) / 864e5);
    const ramp = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
    // Chute des feuilles : les photos du 9 et du 12 novembre (2021, 2025) montrent des peupliers et des saules nus ; au loin,
    // chaque carte de feuillage restante est agrandie, si bien que 10 % de feuilles suffisaient à faire des boules jaunes.
    const leaves = doy < 200 ? ramp(95, 130, doy) : 1 - .98 * ramp(275, 310, doy);
    const autumn = doy < 200 ? 0 : ramp(248, 292, doy);
    return {leaves, autumn};
  }

  const clock = new T.Clock();
  function update(env, state, camera) {
    if (camera) sort(camera);
    shared.sunDir.value.copy(env.sunDir);
    shared.sunColor.value.copy(env.sunColor);
    shared.skyLight.value.copy(env.skyLight);
    shared.time.value = clock.getElapsedTime();
    if (state.windSpeed != null) shared.wind.value = Math.min(2.4, .2 + state.windSpeed / 4.5);
    const from = (state.windFrom ?? 225)*Math.PI/180;
    shared.brise.value.set(-Math.sin(from),Math.cos(from));
    const s = season(state.month, state.day);
    const k=state.partSaison??1;
    leafShared.leafAmount.value+=(s.leaves-leafShared.leafAmount.value)*k;
    leafShared.autumn.value+=(s.autumn-leafShared.autumn.value)*k;
  }
  return {group, update, sort, trees, species,reflet,detail};
}
