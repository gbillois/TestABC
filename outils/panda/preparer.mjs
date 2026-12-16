// ---- Panda Fighter : préparer les trois modèles Meshy fournis par le propriétaire (le panda samouraï gréé et animé, le sabre, l'éventail) ----
//   node outils/panda/preparer.mjs <dossier des .glb de Meshy> [dossier de sortie = jeux/panda-fighter]
// Il faut @gltf-transform/core, /extensions, /functions et meshoptimizer :  npm install --prefix <dossier> @gltf-transform/cli@4.1.1
// puis GLTF_TRANSFORM=<dossier>/node_modules. Les fichiers bruts (160 Mo, peintures PNG 4096) ne sont pas dans le dépôt.
//
// Tout se fait par le calcul, sans regarder d'image :
//   1. LES PEINTURES : 4096 -> 2048 (panda) ou 1024 (objets), en WebP (le jeu ne pèse plus que 7 Mo au lieu de 160).
//   2. LES OBJETS (sabre, éventail) : maillage simplifié (meshoptimizer, l'erreur bornée), puis mis à leur VRAIE TAILLE (le sabre 1,05 m, l'éventail
//      ouvert 0,52 m de large) et posés pour la main : l'origine est au milieu de la POIGNÉE, mesurée sur le maillage (le sabre : la tranche du
//      manche entre le pommeau et la garde ; l'éventail : la tranche du pivot, en bas), le manche suit +y. Le rayon du manche est rangé dans
//      le fichier (extras.prise.rayon) : le jeu ferme la patte jusqu'à lui.
//   3. LE PANDA : son squelette (24 os de Meshy/Mixamo) n'a pas de doigts : sa patte ne pouvait pas se fermer. Pour chaque main on AJOUTE un os
//      « doigts » : les points liés à la main (poids > 0,5) donnent l'axe de la main (du poignet vers le bout le plus loin) et la paume
//      (la direction la plus mince du nuage de points : analyse en composantes principales). L'os est posé à la jointure (JOINTURE de la
//      longueur) ; les points au-delà passent de la main à l'os des doigts, en fondu sur FONDU de la longueur. Le jeu tourne cet os autour de
//      l'axe des jointures (rangé dans extras.mains) pour fermer la patte sur le manche. Les mouvements ne sont pas touchés.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const ICI = path.dirname(fileURLToPath(import.meta.url)), NM = process.env.GLTF_TRANSFORM || path.join(ICI, 'node_modules'), req = createRequire(path.join(NM, 'x.js'));
const { NodeIO } = req('@gltf-transform/core'), { ALL_EXTENSIONS } = req('@gltf-transform/extensions'), F = req('@gltf-transform/functions'), { MeshoptSimplifier } = req('meshoptimizer');
const sharp = req('sharp');
const ENTREE = process.argv[2] || path.join(process.env.HOME, 'Desktop', 'PandaFighter'), SORTIE = process.argv[3] || path.join(ICI, '..', '..', 'jeux', 'panda-fighter');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ sharp });
const trouve = mot => { const f = fs.readdirSync(ENTREE).find(n => n.includes(mot) && n.endsWith('.glb')); if (!f) throw new Error('pas de fichier « ' + mot + ' » dans ' + ENTREE); return path.join(ENTREE, f); };
const faute = m => { console.error('refusé : ' + m); process.exit(1); };
const pos3 = (P, i) => P.getElement(i, []);
const JOINTURE = 0.46, FONDU = 0.10;

// ---------- petite algèbre ----------
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => mul(a, 1 / Math.hypot(...a));
// matrices 4x4 en colonnes (comme glTF)
const mPt = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];
const mDir = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]];
function inv(m) { const a = m, o = new Array(16);
  const [a00, a01, a02, a03, a10, a11, a12, a13, a20, a21, a22, a23, a30, a31, a32, a33] = a;
  const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
  const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  const d = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06);
  o[0] = (a11 * b11 - a12 * b10 + a13 * b09) * d; o[1] = (a02 * b10 - a01 * b11 - a03 * b09) * d; o[2] = (a31 * b05 - a32 * b04 + a33 * b03) * d; o[3] = (a22 * b04 - a21 * b05 - a23 * b03) * d;
  o[4] = (a12 * b08 - a10 * b11 - a13 * b07) * d; o[5] = (a00 * b11 - a02 * b08 + a03 * b07) * d; o[6] = (a32 * b02 - a30 * b05 - a33 * b01) * d; o[7] = (a20 * b05 - a22 * b02 + a23 * b01) * d;
  o[8] = (a10 * b10 - a11 * b08 + a13 * b06) * d; o[9] = (a01 * b08 - a00 * b10 - a03 * b06) * d; o[10] = (a30 * b04 - a31 * b02 + a33 * b00) * d; o[11] = (a21 * b02 - a20 * b04 - a23 * b00) * d;
  o[12] = (a11 * b07 - a10 * b09 - a12 * b06) * d; o[13] = (a00 * b09 - a01 * b07 + a02 * b06) * d; o[14] = (a31 * b01 - a30 * b03 - a32 * b00) * d; o[15] = (a20 * b03 - a21 * b01 + a22 * b00) * d; return o; }
const mmul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const trans = t => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, t[0], t[1], t[2], 1];
// le plus petit vecteur propre d'une matrice 3x3 symétrique (itération de la puissance sur (trace·I - C))
function plusMince(C) { const t = C[0] + C[4] + C[8], A = C.map((v, i) => (i % 4 === 0 ? t : 0) - v); let v = [0.3, 0.5, 0.8];
  for (let k = 0; k < 200; k++) v = nrm([A[0] * v[0] + A[1] * v[1] + A[2] * v[2], A[3] * v[0] + A[4] * v[1] + A[5] * v[2], A[6] * v[0] + A[7] * v[1] + A[8] * v[2]]); return v; }

// ---------- 1 et 2 : les peintures, les objets ----------
async function peintures(doc, taille) { await doc.transform(F.textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 82, resize: [taille, taille] })); }
async function objet(mot, nom, o) {
  const doc = await io.read(trouve(mot)); await peintures(doc, 1024);
  const t0 = doc.getRoot().listMeshes()[0].listPrimitives()[0].getIndices().getCount() / 3;
  await MeshoptSimplifier.ready; await doc.transform(F.weld({ tolerance: 0.0005 }), F.simplify({ simplifier: MeshoptSimplifier, ratio: o.ratio, error: 0.02 }), F.prune());
  const prim = doc.getRoot().listMeshes()[0].listPrimitives()[0], P = prim.getAttribute('POSITION'), N = P.getCount(), t1 = prim.getIndices().getCount() / 3;
  let y0 = 1e9, y1 = -1e9; for (let i = 0; i < N; i++) { const y = P.getElement(i, [])[1]; y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const L = y1 - y0;
  // la tranche de la poignée : [a, b] de la hauteur, depuis le bas ; son centre et son rayon (médiane des distances à l'axe)
  const tr = []; for (let i = 0; i < N; i++) { const p = P.getElement(i, []); const u = (p[1] - y0) / L; if (u >= o.tranche[0] && u <= o.tranche[1]) tr.push(p); }
  if (tr.length < 12) faute(nom + ' : poignée introuvable');
  const c = [tr.reduce((s, p) => s + p[0], 0) / tr.length, y0 + L * (o.tranche[0] + o.tranche[1]) / 2, tr.reduce((s, p) => s + p[2], 0) / tr.length];
  const d = tr.map(p => Math.hypot(p[0] - c[0], p[2] - c[2])).sort((a, b) => a - b), rayon0 = d[d.length >> 1];
  const k = (o.longueur ? o.longueur / L : o.largeur / (() => { let x0 = 1e9, x1 = -1e9; for (let i = 0; i < N; i++) { const x = P.getElement(i, [])[0]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } return x1 - x0; })());
  for (let i = 0; i < N; i++) { const p = P.getElement(i, []); P.setElement(i, [(p[0] - c[0]) * k, (p[1] - c[1]) * k, (p[2] - c[2]) * k]); }
  const rayon = +(rayon0 * k).toFixed(4); if (!(rayon > 0.006 && rayon < 0.05)) faute(nom + ' : rayon de poignée invraisemblable ' + rayon);
  doc.getRoot().listScenes()[0].setExtras({ prise: { rayon, longueur: +(L * k).toFixed(3), triangles: t1 } });
  await io.write(path.join(SORTIE, nom + '.glb'), doc);
  console.log(`${nom} : ${t0} -> ${t1} triangles, ${(L * k).toFixed(2)} m, poignée de rayon ${(rayon * 100).toFixed(1)} cm`);
}

// ---------- 3 : le panda et ses doigts ----------
async function panda() {
  const doc = await io.read(trouve('Panda')); await peintures(doc, 2048); await doc.transform(F.prune());
  const root = doc.getRoot(), skin = root.listSkins()[0], joints = skin.listJoints(), IBMa = skin.getInverseBindMatrices();
  const prim = root.listMeshes()[0].listPrimitives()[0], P = prim.getAttribute('POSITION'), JO = prim.getAttribute('JOINTS_0'), WE = prim.getAttribute('WEIGHTS_0'), N = P.getCount();
  const IBM = joints.map((_, j) => IBMa.getElement(j, []));
  const mains = {};
  for (const cote of ['Right', 'Left']) {
    const jn = joints.findIndex(n => n.getName() === 'mixamorig:' + cote + 'Hand'); if (jn < 0) faute('pas d\'os ' + cote + 'Hand');
    const W = inv(IBM[jn]), poignet = mPt(W, [0, 0, 0]);
    const pts = []; for (let i = 0; i < N; i++) { const jj = JO.getElement(i, []), ww = WE.getElement(i, []); let w = 0; for (let k = 0; k < 4; k++) if (jj[k] === jn) w += ww[k]; if (w > 0.5) pts.push(i); }
    if (pts.length < 40) faute(cote + ' : trop peu de points sur la main');
    const pos = i => P.getElement(i, []);
    // l'axe de la main : du poignet vers le centre des 8 % de points les plus loin
    const loin = pts.map(i => [i, Math.hypot(...sub(pos(i), poignet))]).sort((a, b) => b[1] - a[1]), nb = Math.max(5, Math.round(pts.length * 0.08));
    let bout = [0, 0, 0]; for (let k = 0; k < nb; k++) bout = add(bout, pos(loin[k][0])); bout = mul(bout, 1 / nb);
    const ax = nrm(sub(bout, poignet)), L = Math.max(...pts.map(i => dot(sub(pos(i), poignet), ax)));
    // la paume : la direction la plus mince du nuage, une fois l'axe de la main retiré
    let c = [0, 0, 0]; for (const i of pts) c = add(c, pos(i)); c = mul(c, 1 / pts.length);
    const C = new Array(9).fill(0); for (const i of pts) { let d = sub(pos(i), c); d = sub(d, mul(ax, dot(d, ax))); for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) C[a * 3 + b] += d[a] * d[b]; }
    let paume = plusMince(C); paume = nrm(sub(paume, mul(ax, dot(paume, ax))));
    // la paume regarde vers le bas en pose T/A (Mixamo) : on choisit le sens qui descend
    if (paume[1] > 0) paume = mul(paume, -1);
    const charniere = nrm(cross(ax, paume));             // l'axe des jointures : tourner autour de lui (angle positif) plie les doigts vers la paume
    const K = add(poignet, mul(ax, L * JOINTURE));
    // le nouvel os, enfant de la main, à la jointure ; sa matrice de liaison inverse
    const tLoc = mPt(IBM[jn], K), main = joints[jn];
    const os = doc.createNode('mixamorig:' + cote + 'HandFingers').setTranslation(tLoc); main.addChild(os); skin.addJoint(os);
    const ibmF = mmul(trans(mul(tLoc, -1)), IBM[jn]); const jf = joints.length + Object.keys(mains).length;
    // les poids : au-delà de la jointure, la main passe aux doigts (fondu)
    let n = 0; for (const i of pts) { const u = dot(sub(pos(i), poignet), ax) / L, f = Math.min(1, Math.max(0, (u - JOINTURE + FONDU / 2) / FONDU)); if (f <= 0) continue;
      const jj = JO.getElement(i, []), ww = WE.getElement(i, []), k = jj.indexOf(jn), w = ww[k] * f; ww[k] -= w;
      let libre = ww.findIndex((v, q) => q !== k && v === 0); if (libre < 0) { libre = ww.indexOf(Math.min(...ww.filter((_, q) => q !== k))); ww[k] += ww[libre]; }
      jj[libre] = jf; ww[libre] = w; JO.setElement(i, jj); WE.setElement(i, ww); n++; }
    const hl = d => nrm(mDir(IBM[jn], d));          // directions dans le repère de l'os de la main
    const centre = mPt(IBM[jn], add(K, mul(ax, -L * 0.18)));
    mains[cote] = { os: os.getName(), charniere: hl(charniere).map(v => +v.toFixed(5)), axe: hl(ax).map(v => +v.toFixed(5)), paume: hl(paume).map(v => +v.toFixed(5)),
      jointure: tLoc.map(v => +v.toFixed(4)), centre: centre.map(v => +v.toFixed(4)), longueur: +L.toFixed(4), doigts: n, points: pts.length, ibm: ibmF };
  }
  // les matrices de liaison des deux nouveaux os, à la suite des anciennes
  const all = [...IBM, mains.Right.ibm, mains.Left.ibm], arr = new Float32Array(all.length * 16); all.forEach((m, j) => arr.set(m, j * 16)); IBMa.setArray(arr);
  for (const c in mains) delete mains[c].ibm;
  // LE TRONC (l'armure) : le profil de son rayon autour de l'axe bassin -> cou, par tranches de 5 cm, mesuré sur les points liés au tronc
  // (poids > 0,5 sur Hips, Spine, Spine1, Spine2, Neck et le haut des cuisses), en pose de liaison. Le jeu s'en sert pour que les mains et les bras n'y entrent pas :
  // les mouvements Mixamo sont faits pour un corps fin, le panda en armure est bien plus large. On garde le 95e centile de chaque tranche.
  const nomJ = n => joints.findIndex(j => j.getName() === 'mixamorig:' + n), tr = new Set(['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'LeftUpLeg', 'RightUpLeg'].map(nomJ));      // (les cuissots de l'armure pendent des hanches)
  const hanche = mPt(inv(IBM[nomJ('Hips')]), [0, 0, 0]), cou = mPt(inv(IBM[nomJ('Neck')]), [0, 0, 0]), axT = nrm(sub(cou, hanche)), LT = Math.hypot(...sub(cou, hanche)), bandes = {};
  for (let i = 0; i < N; i++) { const jj = JO.getElement(i, []), ww = WE.getElement(i, []); let w = 0; for (let k = 0; k < 4; k++) if (tr.has(jj[k])) w += ww[k]; if (w < 0.5) continue;
    const d = sub(pos3(P, i), hanche), h = dot(d, axT), r = Math.hypot(...sub(d, mul(axT, h))), b = Math.round(h / 0.05); (bandes[b] = bandes[b] || []).push(r); }
  const profil = Object.keys(bandes).map(Number).sort((a, b) => a - b).filter(b => bandes[b].length >= 8 && b >= -6).map(b => { const a = bandes[b].sort((x, y) => x - y); return [+(b * 0.05).toFixed(2), +a[Math.floor(a.length * 0.95)].toFixed(3)]; });
  if (profil.length < 6) faute('profil du tronc trop court : ' + JSON.stringify(Object.fromEntries(Object.entries(bandes).map(([b, a]) => [b, a.length]))) + ' axe ' + axT + ' L ' + LT + ' os ' + [...tr]);
  root.listScenes()[0].setExtras({ mains, tronc: { longueur: +LT.toFixed(3), profil } });
  console.log('tronc : ' + profil.map(([h, r]) => h + ':' + r).join(' '));
  await io.write(path.join(SORTIE, 'panda.glb'), doc);
  for (const c in mains) console.log(`main ${c} : ${mains[c].points} points, ${mains[c].doigts} passés aux doigts, longueur ${(mains[c].longueur * 100).toFixed(1)} cm`);
}

fs.mkdirSync(SORTIE, { recursive: true });
await objet('Sword', 'sabre', { ratio: 0.3, tranche: [0.07, 0.19], longueur: 1.05 });
await objet('Fan', 'eventail', { ratio: 0.35, tranche: [0.0, 0.08], largeur: 0.52 });
await panda();
for (const f of ['panda', 'sabre', 'eventail']) console.log(f + '.glb : ' + (fs.statSync(path.join(SORTIE, f + '.glb')).size / 1e6).toFixed(2) + ' Mo');
