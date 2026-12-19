// ---- Les Voyageurs du temps · Le Lac de la Sierra : nos héros assis dans les bateaux de Sierra Water ------------------------------------
// Le héros (Arlen ou l'aventurier roux, `voyageur:heros`) est lu dans son fichier préparé pour le château (jeux/chateau/<nom>.bin + .jpg,
// outils/humain/tripo/preparer.mjs) : maillage, peinture et squelette Mixamo, poids de peau « os Mixamo ». Au repos, chaque os est à sa place
// (`mixamo.tetes`) sans rotation, dans le repère du modèle : debout, pieds au sol (y = 0), regard vers +z, sa gauche vers +x.
// Ici on ne joue pas ses mouvements : on le pose assis, par le calcul, à chaque image :
//   - le bassin sur le siège, le dos penché et tourné comme le pagayeur ou le pilote de Sierra Water (mêmes angles que leurs corps dessinés en code) ;
//   - les cuisses et les jambes dans la coque (kayak : jambes allongées sous le pont ; canot : genoux pliés devant le banc) ;
//   - les bras par cinématique inverse à deux os : la main sur la pagaie ou sur le volant (les prises que Sierra Water calcule pour ses bras),
//     le coude dans le plan donné par un « pôle » (vers le bas et l'extérieur), la paume tournée vers la prise ;
//   - les doigts refermés sur le manche (rotation de chaque phalange autour de l'axe des jointures).
// La taille suit le bateau : 1 dans le kayak et le canot (le héros mesure 1,70 m, comme les personnages de Sierra), une figurine dans le
// bateau de papier (`echelle`).
import * as T from 'three';
import {appuis} from './appuis.js';
import {cadence,pose} from './foulee.js';

const donnees = new Map(), textures = new Map();
// le fichier du héros : en-tête, tableaux, maillage (sans la peinture, lue à part : un héros peut prêter ses mouvements sans sa peinture)
function lire(nom, base) {
  if (donnees.has(nom)) return donnees.get(nom);
  const p = (async () => {
    const r = await fetch(base + nom + '.bin'); if (!r.ok) throw new Error(nom + '.bin : ' + r.status);
    const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), d0 = 4 + n;
    const tab = (cle, Type) => new Type(b.slice(d0 + h.tableaux[cle][0], d0 + h.tableaux[cle][0] + h.tableaux[cle][1] * Type.BYTES_PER_ELEMENT));
    const sw = tab('swMixamo', Uint8Array), w = new Float32Array(sw.length); for (let i = 0; i < sw.length; i++) w[i] = sw[i] / 255;
    const ge = new T.BufferGeometry();
    ge.setAttribute('position', new T.BufferAttribute(tab('pos', Float32Array), 3));
    ge.setAttribute('normal', new T.BufferAttribute(tab('nor', Float32Array), 3));
    ge.setAttribute('uv', new T.BufferAttribute(tab('uv', Float32Array), 2));
    ge.setIndex(new T.BufferAttribute(tab('idx', Uint16Array), 1));
    ge.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(tab('siMixamo', Uint8Array)), 4));
    ge.setAttribute('skinWeight', new T.BufferAttribute(w, 4));
    return { h, ge, tab };
  })();
  donnees.set(nom, p); return p;
}
function peinture(nom, base) {
  if (!textures.has(nom)) textures.set(nom, new T.TextureLoader().loadAsync(base + nom + '.jpg').then(tex => { tex.flipY = false; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; return tex; }));
  return textures.get(nom);
}

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
// la rotation qui porte le repère (a0, b0) sur (a1, b1) : a est l'axe de l'os, b un second axe (son « pôle »), rendus orthogonaux
const _m0 = new T.Matrix4(), _m1 = new T.Matrix4();
function base(a, b, m) { const x = a.clone().normalize(), y = b.clone().addScaledVector(x, -b.dot(x)).normalize(), z = V().crossVectors(x, y); return m.makeBasis(x, y, z); }
function viser(a0, b0, a1, b1, q = new T.Quaternion()) { base(a0, b0, _m0); base(a1, b1, _m1); return q.setFromRotationMatrix(_m1.multiply(_m0.transpose())); }

export async function creerHeros(nom = 'arlen', { base: dossier = 'chateau/', echelle = 1, ombre = true, mouvements = false } = {}) {
  const [{ h, ge: ge0 }, tex] = await Promise.all([lire(nom, dossier), peinture(nom, dossier)]), ge = ge0;      // (le même maillage pour toutes les copies du héros)
  const X = h.mixamo, n = X.noms.length, I = k => X.noms.indexOf(k), P = X.tetes.map(t => V(...t));
  const mat = new T.MeshStandardMaterial({ map: tex, roughness: .82, metalness: 0, side: h.deuxFaces ? T.DoubleSide : T.FrontSide });
  const os = [];
  for (let m = 0; m < n; m++) { const b = new T.Bone(); b.name = X.noms[m]; const p = X.parents[m]; b.position.copy(p < 0 ? P[m] : P[m].clone().sub(P[p])); os.push(b); if (p >= 0) os[p].add(b); }
  const groupe = new T.Group(); groupe.name = 'Héros (' + nom + ')';
  const mesh = new T.SkinnedMesh(ge, mat); mesh.frustumCulled = false; mesh.castShadow = ombre; mesh.receiveShadow = true;
  groupe.add(mesh, os[0]); groupe.updateMatrixWorld(true);
  mesh.bind(new T.Skeleton(os));
  groupe.scale.setScalar(echelle);

  // ----- la pose : rotations dans le repère du modèle (Rg), places (Pg), du bassin vers les bouts -----
  const Rg = Array.from({ length: n }, () => new T.Quaternion()), Pg = Array.from({ length: n }, () => V()), fixe = new Uint8Array(n);
  const cote = s => s > 0 ? 'Left' : 'Right';
  const J = {}; for (const k of ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head']) J[k] = I(k);
  for (const s of [1, -1]) for (const k of ['Shoulder', 'Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase']) J[cote(s) + k] = I(cote(s) + k);
  // La capture masculine écarte les humérus de 38,5 cm au repos, avant
  // même les deltoïdes et le tissu. Rapprocher les pivots de 24 mm de
  // chaque côté, sans raccourcir les bras ni déplacer les poignées.
  // Les matrices de liaison et le patron restent dans la pose source.
  if(nom==='aventurier'){
    os[J.LeftArm].position.x-=.024;
    os[J.RightArm].position.x+=.024;
  }
  const L = (a, b) => P[b].distanceTo(P[a]);
  // les doigts : l'axe des jointures (de l'auriculaire à l'index) et le sens qui referme la main vers la paume (vers le bas au repos : paumes au sol)
  const DOIGTS = {};
  for (const s of [1, -1]) {
    const c = cote(s), ax = P[I(c + 'HandIndex1')].clone().sub(P[I(c + 'HandPinky1')]).normalize(), f = P[I(c + 'HandMiddle2')].clone().sub(P[I(c + 'HandMiddle1')]).normalize();
    const essai = f.clone().applyAxisAngle(ax, .3), signe = essai.y < f.y ? 1 : -1, liste = [];
    for (const d of ['Index', 'Middle', 'Ring', 'Pinky']) for (let k = 1; k <= 3; k++) { const i = I(c + 'Hand' + d + k); if (i >= 0) liste.push(i); }
    const pouce = []; for (let k = 1; k <= 3; k++) { const i = I(c + 'HandThumb' + k); if (i >= 0) pouce.push(i); }
    DOIGTS[s] = { ax, signe, liste, pouce };
  }
  const tmp = V(), tmp2 = V(), qa = new T.Quaternion(), qb = new T.Quaternion(), BAS = V(0, -1, 0), AVANT = V(0, 0, 1);

  // place un os (et tout ce qui le suit, sans rotation propre) d'après son parent
  function suivre(m) { const p = X.parents[m]; if (p < 0) return; if (!fixe[m]) Rg[m].copy(Rg[p]); Pg[m].copy(os[m].position).applyQuaternion(Rg[p]).add(Pg[p]); }
  function tout() { for (let m = 1; m < n; m++) suivre(m); }
  // En scène, les poses se lisent directement dans Pg et Rg. Différer les
  // matrices monde jusqu'au dessin, après les doigts, la tête et la monture.
  // Les modèles isolés (étude des appuis) conservent une pose immédiate.
  function appliquer() {
    for (let m = 0; m < n; m++) { const p = X.parents[m]; if (p < 0) { os[m].quaternion.copy(Rg[m]); os[m].position.copy(Pg[m]); } else os[m].quaternion.copy(qa.copy(Rg[p]).invert().multiply(Rg[m])); }
  }
  // un membre à deux os vers une cible (dans le repère du modèle) : épaule → coude → poignet, ou hanche → genou → cheville
  function deuxOs(i1, i2, i3, cible, pole, avant0, paume0, paume1) {
    const S = Pg[i1], a = L(i1, i2), b = L(i2, i3), d = tmp.copy(cible).sub(S); let l = d.length();
    l = Math.min(Math.max(l, Math.abs(a - b) + 1e-3), a + b - 1e-4); d.normalize();
    const x = (a * a - b * b + l * l) / (2 * l), r = Math.sqrt(Math.max(0, a * a - x * x));
    const p = tmp2.copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
    const E = S.clone().addScaledVector(d, x).addScaledVector(p, r), W = S.clone().addScaledVector(d, l);
    const d0 = P[i2].clone().sub(P[i1]).normalize(), e0 = P[i3].clone().sub(P[i2]).normalize();
    const d1 = E.clone().sub(S).normalize(), e1 = W.clone().sub(E).normalize();
    // l'os du haut : son axe vers le coude, et l'avant-bras qui plie du côté prévu (avant0 au repos)
    const plie = e1.clone().addScaledVector(d1, -e1.dot(d1)); if (plie.lengthSq() < 1e-8) plie.copy(p).negate();
    fixe[i1] = 1; viser(d0, avant0, d1, plie, Rg[i1]);
    Pg[i2].copy(E);
    // l'os du bas : son axe vers le poignet, la paume tournée vers paume1
    fixe[i2] = 1; viser(e0, paume0, e1, paume1 || V(0, -1, 0).applyQuaternion(Rg[i1]), Rg[i2]); Pg[i3].copy(W);
  }
  function tenir(o,s,c,main,pole,paume){
    const S = Pg[J[c + 'Arm']], mainOs=J[c+'Hand'];
    const doigts=s>0?o.doigtsG:o.doigtsD;
    const poignet=main.clone();
    if(doigts){
      // Orienter le poignet indépendamment de l'avant-bras. Le contact
      // se trouve sous les phalanges, pas au centre de l'articulation.
      const phalange=P[I(c+'HandMiddle1')].clone().sub(P[mainOs]);
      viser(phalange,BAS,doigts,paume,Rg[mainOs]);
      poignet.sub(phalange.applyQuaternion(Rg[mainOs])).addScaledVector(paume,-.023);
      fixe[mainOs]=1;
    }else poignet.addScaledVector(main.clone().sub(S).normalize(), -.075);
    deuxOs(J[c + 'Arm'], J[c + 'ForeArm'], J[c + 'Hand'], poignet, pole, V(0, 0, 1), V(0, -1, 0), paume);
  }
  function serrer(s, k, pouce = .5) {
    const D = DOIGTS[s];
    for (const i of D.liste) { fixe[i] = 2; }
    for (const i of D.pouce) fixe[i] = 2;
    return () => prise(D,k,pouce);
  }
  function prise(D,k,pouce,force=1) {
    qb.setFromAxisAngle(D.ax,D.signe*k);
    for (const i of D.liste) os[i].quaternion.slerp(qb,force);
    qb.setFromAxisAngle(D.ax,D.signe*k*pouce);
    for (const i of D.pouce) os[i].quaternion.slerp(qb,force);
  }

  // ----- la pose assise -----
  // o : { bassin: Vector3 (place de l'os Hips dans le repère du bateau, déjà divisée par l'échelle), dos: Euler (penché, tourné, incliné),
  //       tete: Euler, jambes: 'kayak' | 'banc' | 'tailleur', mainG / mainD: Vector3 (prises), poleG / poleD : où vont les coudes,
  //       piedG / piedD : position des chevilles si le pied porte sur une sole ou une pédale,
  //       doigtsG / doigtsD : direction de la main sur une poignée, paumeG / paumeD : normale de la paume, serre: 0..1 }
  const qDos = new T.Quaternion(), qTete = new T.Quaternion(), e = new T.Euler();
  function asseoir(o) {
    fixe.fill(0);
    const H = J.Hips; Pg[H].copy(o.bassin); Rg[H].setFromEuler(o.bassin_rot || e.set(0, 0, 0)); fixe[H] = 1;
    // le dos se plie surtout dans les lombaires et le bas du thorax ; le cou et la tête compensent pour garder le regard droit
    qDos.setFromEuler(o.dos || e.set(0, 0, 0));
    const parts = [[J.Spine, .4], [J.Spine1, .35], [J.Spine2, .25]];
    let q = Rg[H].clone();
    for (const [i, k] of parts) { if (i < 0) continue; q = q.clone().multiply(new T.Quaternion().slerp(qDos, k)); Rg[i].copy(q); fixe[i] = 1; }
    qTete.setFromEuler(o.tete || e.set(0, 0, 0));
    if (J.Neck >= 0) { Rg[J.Neck].copy(Rg[J.Hips]).multiply(new T.Quaternion().slerp(qDos, .5)).multiply(new T.Quaternion().slerp(qTete, .4)); fixe[J.Neck] = 1; }
    if (J.Head >= 0) { Rg[J.Head].copy(Rg[J.Hips]).multiply(qTete); fixe[J.Head] = 1; }
    // les jambes
    const jambes = o.jambes || 'banc';
    if(o.piedG||o.piedD) tout();
    for (const s of [1, -1]) {
      const c = cote(s), hu = J[c + 'UpLeg'], kn = J[c + 'Leg'], ft = J[c + 'Foot'];
      const pied=s>0?o.piedG:o.piedD;
      if(pied) {
        const pole=s>0?o.genouG:o.genouD;
        // La cheville est une cible dans le repère du siège. Le genou se
        // lève quand la pédale recule, sans changer la longueur du tibia.
        deuxOs(hu,kn,ft,pied,pole||AVANT,V(0,0,-1),AVANT,pole||AVANT);
        Rg[ft].setFromAxisAngle(V(1,0,0),(s>0?o.chevilleG:o.chevilleD)??0);
        fixe[ft]=1;
        continue;
      }
      const cuisse = jambes === 'kayak' ? V(.10 * s, .18, 1).normalize() : jambes === 'tailleur' ? V(.75 * s, .05, .66).normalize() : V(.05 * s, .02, 1).normalize();
      const tibia = jambes === 'kayak' ? V(.02 * s, -.33, 1).normalize() : jambes === 'tailleur' ? V(-.768 * s, -.202, .65).normalize() : V(0, -1, .12).normalize();
      const d0 = P[kn].clone().sub(P[hu]).normalize(), e0 = P[ft].clone().sub(P[kn]).normalize();
      Rg[hu].copy(viser(d0, AVANT, cuisse, V(0, 1, 0).addScaledVector(cuisse, -cuisse.y))); fixe[hu] = 1;
      Rg[kn].copy(viser(e0, AVANT, tibia, jambes === 'banc' ? V(0, 0, 1) : V(0, 1, 0).addScaledVector(tibia, -tibia.y))); fixe[kn] = 1;
      if (ft >= 0) { Rg[ft].copy(Rg[kn]); if (jambes === 'banc') Rg[ft].copy(viser(V(0, 0, 1), V(0, 1, 0), V(0, 0, 1), V(0, 1, 0))); else Rg[ft].multiply(qa.setFromAxisAngle(V(1, 0, 0), jambes === 'kayak' ? -.55 : -.2)); fixe[ft] = 1; }
    }
    // le haut du corps d'abord (les épaules dépendent du dos), puis les bras
    tout();
    const fins = [];
    for (const s of [1, -1]) {
      const c = cote(s), main = s > 0 ? o.mainG : o.mainD; if (!main) continue;
      const pole = (s > 0 ? o.poleG : o.poleD) || V(.6 * s, -1, -.35), paume = (s > 0 ? o.paumeG : o.paumeD);
      // la clavicule suit un peu le bras (elle monte quand la main est haute)
      const ep = J[c + 'Shoulder'];
      if (ep >= 0) { const haut = Math.max(0, main.y - Pg[J[c + 'Arm']].y); Rg[ep].copy(Rg[X.parents[ep]]).multiply(qa.setFromAxisAngle(V(0, 0, 1), s * Math.min(.35, haut * 1.2))); fixe[ep] = 1; suivre(J[c + 'Arm']); }
      tenir(o,s,c,main,pole,paume);
      fins.push(serrer(s,(s>0?o.serreG:o.serreD)??o.serre??1.15));
    }
    tout();
    appliquer();
    for (const f of fins) f();
    if(!groupe.parent)os[0].updateMatrixWorld(true);
  }

  // ----- à pied : les mouvements du fichier (repos, marche, course) -----
  // Chaque image d'un mouvement donne la rotation locale de chaque os (à partir de la pose de repos du fichier, `anim.q`, qui est celle
  // des têtes d'os) et la place du bassin. On en tire, une fois, la rotation de chaque os dans le repère du modèle par rapport à sa pose
  // de repos (« delta ») : c'est exactement `Rg`. Un mouvement que le héros n'a pas (Arlen n'a que la course) est pris à l'aventurier
  // et reporté sur ses os par le calcul : chaque os est d'abord aligné sur la direction du même os de l'aventurier au repos
  // (bras en A ou en T, jambes un peu plus longues), puis tourne comme lui ; le bassin monte à proportion des hanches.
  const MV = mouvements ? await preparerMouvements(nom, h, X, P, dossier) : null;
  const pas = MV && cadence(MV), cumul = new Float32Array(n * 4), qt = new T.Quaternion(), hc = V();
  const ajuster = MV && appuis(nom,X.noms,J,P,Pg,Rg,pas);
  let souffle = 0;
  const lisse = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function demarrerPas(phase,v,sens=1,marcheSeule=false) {
    if(!MV)return;
    pas.avancer(0,v,sens,marcheSeule,phase);
    souffle=phase*5;
    allure(0,v,sens,marcheSeule);
  }

  // Hors champ, seule l'horloge avance. En revenant dans le champ,
  // les jambes retrouvent leur phase sans pas de rattrapage.
  function allure(dt, v, sens = 1, marcheSeule = false, visible = true, terrain, repere) {
    if (!MV) return;
    pas.avancer(dt,v,sens,marcheSeule);
    souffle+=dt;
    if(!visible)return;
    const W=pas.poids;
    cumul.fill(0); hc.set(0,0,0);
    for(const c in W) if(W[c]>1e-6) pose(MV.clips[c],pas.image[c],W[c],cumul,hc);
    fixe.fill(0);
    for (let m = 0; m < n; m++) { const im = m * 4, d = Math.hypot(cumul[im], cumul[im + 1], cumul[im + 2], cumul[im + 3]); if (d > 1e-6) { Rg[m].set(cumul[im] / d, cumul[im + 1] / d, cumul[im + 2] / d, cumul[im + 3] / d); fixe[m] = 1; } }
    // au repos il respire : le buste bascule d'un rien
    const r = .02 * Math.sin(souffle * 1.7) * W.repos;
    if (J.Spine1 >= 0 && r) Rg[J.Spine1].premultiply(qt.setFromAxisAngle(V(1, 0, 0), r));
    Pg[J.Hips].copy(hc); fixe[J.Hips] = 1;
    ajuster(tout,terrain,souffle,repere);
    tout(); fondre(dt); appliquer();
    if(W.course>.002) {
      const souple=lisse(W.course,0,.65);
      prise(DOIGTS[1],.87,.49,souple);
      prise(DOIGTS[-1],.87,.49,souple);
    }
    if(!groupe.parent)os[0].updateMatrixWorld(true);
  }

  // ----- une pose écrite par le calcul (la nage) -----
  // o : { bassin (place de l'os Hips), corps (Quaternion : l'orientation du tronc), dos (Euler : la colonne, répartie sur ses trois os),
  //       tete (Euler, après la colonne), mainG / mainD, poleG / poleD, paumeG / paumeD (les bras, comme `asseoir`),
  //       piedG / piedD (où vont les chevilles), genouG / genouD (où pointent les genoux), cheville (flexion du pied, rad), serre (doigts) }
  function poser(o, dt = 0) {
    fixe.fill(0);
    const H = J.Hips; Pg[H].copy(o.bassin); Rg[H].copy(o.corps); fixe[H] = 1;
    qDos.setFromEuler(o.dos || e.set(0, 0, 0));
    let q = Rg[H].clone();
    for (const [i, k] of [[J.Spine, .4], [J.Spine1, .35], [J.Spine2, .25]]) { if (i < 0) continue; q = q.clone().multiply(new T.Quaternion().slerp(qDos, k)); Rg[i].copy(q); fixe[i] = 1; }
    qTete.setFromEuler(o.tete || e.set(0, 0, 0));
    if (J.Neck >= 0) { Rg[J.Neck].copy(q).multiply(new T.Quaternion().slerp(qTete, .45)); fixe[J.Neck] = 1; }
    if (J.Head >= 0) { Rg[J.Head].copy(q).multiply(qTete); fixe[J.Head] = 1; }
    tout();
    for (const s of [1, -1]) {
      const c = cote(s), pied = s > 0 ? o.piedG : o.piedD; if (!pied) continue;
      const genou = (s > 0 ? o.genouG : o.genouD) || V(0, 0, 1).applyQuaternion(o.corps);
      deuxOs(J[c + 'UpLeg'], J[c + 'Leg'], J[c + 'Foot'], pied, genou, V(0, 0, -1), V(0, 0, 1), genou);
      const ft = J[c + 'Foot'], inclinaison=s>0?o.talonG:o.talonD;
      if(ft>=0){
        if(inclinaison!=null)Rg[ft].setFromAxisAngle(V(1,0,0),inclinaison);
        else Rg[ft].copy(Rg[J[c+'Leg']]).multiply(qa.setFromAxisAngle(V(1,0,0),o.cheville??0));
        fixe[ft]=1;
      }
    }
    tout();
    const fins = [];
    for (const s of [1, -1]) {
      const c = cote(s), main = s > 0 ? o.mainG : o.mainD; if (!main) continue;
      const pole = (s > 0 ? o.poleG : o.poleD) || V(.6 * s, -1, -.35), paume = (s > 0 ? o.paumeG : o.paumeD);
      tenir(o,s,c,main,pole,paume);
      if (o.serre) fins.push(serrer(s, o.serre, .3));
    }
    tout(); fondre(dt); appliquer();
    for (const f of fins) f();
    if(!groupe.parent)os[0].updateMatrixWorld(true);
  }

  // ----- le fondu : d'une façon de bouger à l'autre (marcher, nager, plonger), la pose glisse en un tiers de seconde -----
  const avantR = Array.from({ length: n }, () => new T.Quaternion()), avantH = V(); let fondu = 1, dejaPose = false;
  function changer(decalage=0) {
    if(!dejaPose)return;
    for(let m=0;m<n;m++)avantR[m].copy(Rg[m]);
    // Changer de repère du sol à la surface conserve la hauteur réelle du bassin.
    avantH.copy(Pg[J.Hips]);avantH.y+=decalage;fondu=0;
  }
  function fondre(dt) {
    dejaPose = true;
    if (fondu >= 1) return;
    fondu = Math.min(1, fondu + dt / .35); const k = lisse(fondu, 0, 1);
    for (let m = 0; m < n; m++) { Rg[m].slerpQuaternions(avantR[m], Rg[m], k); fixe[m] = 1; }
    Pg[J.Hips].lerpVectors(avantH, Pg[J.Hips], k); tout();
  }
  // les os du tronc dans le repère du modèle, pour qui veut s'en servir (la caméra, les éclaboussures)
  const ou = m => Pg[J[m]];

  // la hauteur du bassin au-dessus des fesses : on le pose 9 cm au-dessus du siège
  const HANCHE = P[J.Hips].clone();
  return { groupe, mesh, os, nom, h, asseoir, poser, allure, changer, finirFondu(){fondu=1;}, ou, mouvements: MV, demarrerPas, pas, hanche: HANCHE, P, I, J,
    epaule: s => Pg[J[cote(s) + 'Arm']].clone(), tete: () => Pg[J.Head].clone(),
    dispose() { groupe.removeFromParent(); mat.dispose(); } };
}

// ----- les mouvements, prêts à jouer sur les os de ce héros -----
// Pour chaque mouvement (repos, marche, course) : D, la rotation de chaque os par rapport au repos, dans le repère du modèle (images × os × 4),
// H, la place du bassin (images × 3), `present` (l'os est animé), la vitesse mesurée par le préparateur, la boucle.
const cacheMv = new Map();
function rotationsMonde(hs, tab, cle, images) {
  const X = hs.mixamo, A = hs.anim, n = X.noms.length, q = tab('aq_' + cle, Int16Array), k = 1 / 32767;
  const R0 = [], R = [], ql = new T.Quaternion(), out = new Float32Array(images * n * 4), inv = [];
  for (let m = 0; m < n; m++) { const p = X.parents[m], r = new T.Quaternion(...A.q[m]); R0[m] = p < 0 ? r : R0[p].clone().multiply(r); inv[m] = R0[m].clone().invert(); R[m] = new T.Quaternion(); }
  for (let f = 0; f < images; f++) for (let m = 0; m < n; m++) {
    const i = (f * n + m) * 4; ql.set(q[i] * k, q[i + 1] * k, q[i + 2] * k, q[i + 3] * k).normalize();
    const p = X.parents[m]; if (p < 0) R[m].copy(ql); else R[m].copy(R[p]).multiply(ql);
    const d = R[m].clone().multiply(inv[m]); out.set([d.x, d.y, d.z, d.w], i);
  }
  return out;
}
// l'os suivant dans la chaîne (pour la direction d'un os)
function suivant(X, m) {
  const nom = X.noms[m], enfants = X.parents.map((p, i) => p === m ? i : -1).filter(i => i >= 0); if (!enfants.length) return -1;
  const veut = { Spine: 'Spine1', Spine1: 'Spine2', Spine2: 'Neck', Neck: 'Head', Head: 'HeadTop_End' }[nom]
    || nom.replace(/^(Left|Right)Shoulder$/, '$1Arm').replace(/^(Left|Right)Arm$/, '$1ForeArm').replace(/^(Left|Right)ForeArm$/, '$1Hand').replace(/^(Left|Right)Hand$/, '$1HandMiddle1')
      .replace(/^(Left|Right)UpLeg$/, '$1Leg').replace(/^(Left|Right)Leg$/, '$1Foot').replace(/^(Left|Right)Foot$/, '$1ToeBase').replace(/^(Left|Right)ToeBase$/, '$1Toe_End')
      .replace(/(\d)$/, d => String(+d + 1));
  const i = enfants.find(c => X.noms[c] === veut); return i >= 0 ? i : enfants[0];
}
async function preparerMouvements(nom, h, X, P, dossier) {
  if (cacheMv.has(nom)) return cacheMv.get(nom);
  const promesse = (async () => {
    const moi = await lire(nom, dossier), n = X.noms.length, clips = {};
    let autre = null;
    for (const cle of ['repos', 'marche', 'course']) {
      let src = h.anim?.clips?.[cle] ? moi : null;
      if (!src) { autre = autre || await lire('aventurier', dossier); if (autre.h.anim?.clips?.[cle]) src = autre; }
      if (!src) throw new Error(nom + ' : pas de mouvement « ' + cle + ' »');
      const hs = src.h, Xs = hs.mixamo, ns = Xs.noms.length, info = hs.anim.clips[cle], images = info.images, Ds = rotationsMonde(hs, src.tab, cle, images), Hs = src.tab('ah_' + cle, Float32Array);
      const D = new Float32Array(images * n * 4), Hh = new Float32Array(images * 3), present = new Uint8Array(n);
      if (src === moi) { D.set(Ds); Hh.set(Hs); present.fill(1); }
      else {
        // le report : l'os de même nom, après alignement de son repos sur celui de la source
        const Ps = Xs.tetes.map(t => V(...t)), C = [], carte = [];
        for (let m = 0; m < n; m++) {
          const ms = Xs.noms.indexOf(X.noms[m]); carte[m] = ms; if (ms < 0) continue; present[m] = 1;
          const c = suivant(X, m), cs = suivant(Xs, ms);
          C[m] = c >= 0 && cs >= 0 && m > 0 ? new T.Quaternion().setFromUnitVectors(P[c].clone().sub(P[m]).normalize(), Ps[cs].clone().sub(Ps[ms]).normalize()) : new T.Quaternion();
        }
        const echelleH = P[0].y / Ps[0].y, d = new T.Quaternion();
        for (let f = 0; f < images; f++) {
          for (let m = 0; m < n; m++) { const ms = carte[m]; if (ms < 0) continue; const i = (f * ns + ms) * 4; d.set(Ds[i], Ds[i + 1], Ds[i + 2], Ds[i + 3]).multiply(C[m]); D.set([d.x, d.y, d.z, d.w], (f * n + m) * 4); }
          Hh[f * 3] = Hs[f * 3] * echelleH; Hh[f * 3 + 1] = Hs[f * 3 + 1] * echelleH; Hh[f * 3 + 2] = Hs[f * 3 + 2] * echelleH;
        }
      }
      clips[cle] = { D, H: Hh, present, images, boucle: !!info.boucle, vitesse: (info.vitesse || 1) * (src === moi ? 1 : P[0].y / src.h.mixamo.tetes[0][1]) };
    }
    return { clips, fps: h.anim?.fps || 24 };
  })();
  cacheMv.set(nom, promesse); return promesse;
}
