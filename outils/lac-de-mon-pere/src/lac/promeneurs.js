// Promeneurs et cyclistes sur le chemin du tour du lac (demande du propriétaire : « mets des passants tout autour du lac et
// des vélos aussi » ; sa photo de la nouvelle passerelle de mélèze de la rive est montre deux enfants casqués en VTT, en
// tenue de sport, et un promeneur sur la promenade de sable clair bordée d'arbres).
//  - Le chemin : la boucle d'OpenStreetMap (promeneurs-osm.js, 4,9 km, un point tous les 5 m), parcourue dans les deux
//    sens ; chacun tient sa droite (à 0,55-0,75 m de l'axe d'un chemin de 3 m), double par la gauche quand la voie d'en
//    face est libre, sinon ralentit derrière ; en croisant, on serre à droite ; le joueur à pied est contourné (on
//    s'écarte du côté où il y a de la place, on ralentit, on attend s'il bouche tout le chemin).
//  - Les gens : les deux héros des Voyageurs du temps (voyageurs/heros.js), nouveaux patrons ajustés à leurs os
//    (tenue, gabarit et coiffure à chaque nouvelle sortie), marche et course du fichier, à la cadence de la vitesse vraie
//    (les pieds ne glissent pas). Promeneurs seuls, couples côte à côte, promeneur et son chien (chien en code, en laisse),
//    parent et enfant, joggeurs, cyclistes (VTT ou vélo de ville à panier), enfants casqués en VTT, l'un derrière l'autre.
//  - Les vélos sont en code et taillés pour chaque héros : la selle à la hauteur de ses jambes (genou à peine plié en bas
//    du coup de pédale), le cintre au bout de ses bras ; il est posé par le calcul (heros.js : poser) — bassin sur la selle,
//    buste penché (VTT) ou droit (ville), mains sur les poignées, chevilles sur les pédales par cinématique inverse, pieds
//    à plat ; roues et pédalier tournent avec la vitesse (développement de 5,2 m par tour de pédalier).
//  - Combien : comme le monde de la plage (loisirs.js), selon la saison, l'heure, le jour (plus le week-end et le mercredi)
//    et le temps (beaucoup par bel après-midi d'été, quelques-uns sous la pluie ou la neige, personne la nuit).
//  - Rapidité : seule une « zone » de 220 m (150 en qualité basse) autour de la caméra est peuplée ; ceux qui en sortent
//    reparaissent à son bord, de préférence hors du champ. Au plus 14 sorties (7 en qualité basse, ou au niveau minimal),
//    soit 12 à 20 personnes. On anime les squelettes visibles à chaque image, même au téléobjectif ;
//    ombres et reflet dans le lac seulement à moins de 45 m. Géométries et matériaux partagés, rien
//    d'alloué à chaque image dans ce module.
import {appui} from './berge.js';
import * as T from 'three';
import {creerRosalie} from './rosalie.js';
import {ecartJoueur} from './contacts.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {creerHeros} from './voyageurs/heros.js';
import {vestiaire, choisirTenue, tenueJoueur} from './vestiaire.js';
import {TOUR, largeur} from './chemin.js';

const DOSSIER = './personnages/';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const clamp = T.MathUtils.clamp;
const deg = Math.PI / 180;
const AXE_X = V(1, 0, 0);
const hasard = (s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296)(0x1ac0);
const pick = a => a[Math.floor(hasard() * a.length)];
const entre = (a, b) => a + (b - a) * hasard();

// ------------------------------------------------------------------------------------------------ le chemin
function creerChemin(data) {
  const N = TOUR.length / 2, X = new Float32Array(N), Z = new Float32Array(N), TX = new Float32Array(N), TZ = new Float32Array(N);
  const S = new Float32Array(N + 1), Y = new Float32Array(N);
  for (let i = 0; i < N; i++) { X[i] = TOUR[2 * i]; Z[i] = TOUR[2 * i + 1]; }
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; S[i + 1] = S[i] + Math.hypot(X[j] - X[i], Z[j] - Z[i]); }
  const L = S[N], pas = L / N;
  // tangente à chaque point (différence centrée) : la direction tourne doucement d'un point à l'autre
  for (let i = 0; i < N; i++) {
    const a = (i + N - 1) % N, b = (i + 1) % N, dx = X[b] - X[a], dz = Z[b] - Z[a], d = Math.hypot(dx, dz) || 1;
    TX[i] = dx / d; TZ[i] = dz / d;
  }
  // Même surface que la marche libre, y compris au sommet du pont bombé.
  for (let i=0; i<N; i++) Y[i] = solTour(data, X[i], Z[i]);
  const wrap = s => ((s % L) + L) % L;
  function indice(s) {
    let i = Math.min(N - 1, Math.floor(s / pas));
    while (i < N - 1 && S[i + 1] < s) i++;
    while (i > 0 && S[i] > s) i--;
    return i;
  }
  // point et tangente à l'abscisse s (out : {x, z, tx, tz, nx, nz}) ; n est la normale à droite du sens horaire (vers le lac)
  function en(s, out) {
    s = wrap(s);
    const i = indice(s), j = (i + 1) % N, u = (s - S[i]) / (S[i + 1] - S[i] || 1);
    out.largeur = largeur[i] + (largeur[j] - largeur[i]) * u;
    out.x = X[i] + (X[j] - X[i]) * u; out.z = Z[i] + (Z[j] - Z[i]) * u;
    let tx = TX[i] + (TX[j] - TX[i]) * u, tz = TZ[i] + (TZ[j] - TZ[i]) * u;
    const d = Math.hypot(tx, tz) || 1; tx /= d; tz /= d;
    out.tx = tx; out.tz = tz; out.nx = -tz; out.nz = tx;
    return out;
  }
  return {N, X, Z, Y, S, L, en, wrap};
}

function solTour(data, x, z) {
  return data.pontAt?.(x,z) ?? Math.max(data.groundAt(x,z), data.surfaceAt?.(x,z) ?? -Infinity);
}


// ------------------------------------------------------------------------------------------------ géométries en code
// (couleurs par sommet : un seul matériau pour tous les vélos, un appel de dessin par pièce)
function peindre(g, hex) {
  const c = new T.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[3 * i] = c.r; a[3 * i + 1] = c.g; a[3 * i + 2] = c.b; }
  g.setAttribute('color', new T.BufferAttribute(a, 3));
  return g;
}
const _q = new T.Quaternion(), _m = new T.Matrix4(), _y = V(0, 1, 0), _s1 = V(1, 1, 1);
// un tube de a à b
function tube(a, b, r, hex, seg = 6, r2 = r) {
  const d = b.clone().sub(a), l = d.length();
  const g = new T.CylinderGeometry(r2, r, l, seg, 1);
  _q.setFromUnitVectors(_y, d.normalize());
  g.applyMatrix4(_m.compose(a.clone().add(b).multiplyScalar(.5), _q, _s1));
  return peindre(g, hex);
}
// une suite de tubes (ligne brisée)
const fil = (pts, r, hex, seg = 5) => pts.slice(1).map((p, i) => tube(pts[i], p, r, hex, seg));
function boule(c, sx, sy, sz, hex, w = 10, h = 7) {
  const g = new T.SphereGeometry(1, w, h); g.scale(sx, sy, sz); g.translate(c.x, c.y, c.z); return peindre(g, hex);
}
function boite(c, sx, sy, sz, hex) { const g = new T.BoxGeometry(sx, sy, sz); g.translate(c.x, c.y, c.z); return peindre(g, hex); }
const fondre = gs => { const g = mergeGeometries(gs); for (const x of gs) x.dispose(); g.computeBoundingSphere(); return g; };

const NOIR = '#161616', ARGENT = '#b9bcbf', ALU = '#8d9196', GOMME = '#1d1b19';
// Roue (pneu, jante, rayons croisés, moyeu ; disque de frein sur le VTT), axe selon x, centrée sur l'origine.
function geoRoue(R, tr, vtt) {
  const gs = [];
  const pneu = new T.TorusGeometry(R - tr, tr, 6, 40); pneu.rotateY(Math.PI / 2); gs.push(peindre(pneu, GOMME));
  // crampons du VTT : un anneau de pavés sur la bande de roulement
  if (vtt) for (let k = 0; k < 40; k++) {
    const a = k / 40 * Math.PI * 2, c = V(0, Math.sin(a) * (R - .002), Math.cos(a) * (R - .002));
    const b = new T.BoxGeometry(.045, .008, .014); b.rotateX(-a); b.translate(c.x, c.y, c.z); gs.push(peindre(b, GOMME));
  }
  const jante = new T.TorusGeometry(R - 2 * tr - .008, .009, 4, 40); jante.rotateY(Math.PI / 2); gs.push(peindre(jante, vtt ? NOIR : ARGENT));
  const rj = R - 2 * tr - .012, nb = vtt ? 24 : 28;
  for (let k = 0; k < nb; k++) {
    const s = k % 2 ? 1 : -1, a = k / nb * Math.PI * 2, a2 = a + s * .5;
    gs.push(tube(V(.028 * s, Math.sin(a) * .028, Math.cos(a) * .028), V(0, Math.sin(a2) * rj, Math.cos(a2) * rj), .0013, ALU, 3));
  }
  gs.push(tube(V(-.05, 0, 0), V(.05, 0, 0), .017, ALU, 8));
  if (vtt) { const d = new T.CylinderGeometry(.08, .08, .003, 20); d.rotateZ(Math.PI / 2); d.translate(.045, 0, 0); gs.push(peindre(d, ARGENT)); }
  return fondre(gs);
}
// Pédalier : plateau, manivelles (droite vers le bas à l'angle 0, gauche vers le haut), pédales ; axe selon x.
function geoPedalier(C, Q) {
  const gs = [];
  const plateau = new T.TorusGeometry(.095, .006, 4, 32); plateau.rotateY(Math.PI / 2); plateau.translate(-.06, 0, 0); gs.push(peindre(plateau, ALU));
  const disque = new T.CylinderGeometry(.09, .09, .004, 24); disque.rotateZ(Math.PI / 2); disque.translate(-.06, 0, 0); gs.push(peindre(disque, '#5b5e62'));
  gs.push(tube(V(-.075, 0, 0), V(.075, 0, 0), .02, ALU, 8));
  for (const s of [1, -1]) {
    const x = s * .08, y = s * C;                        // gauche (+x) vers le haut, droite (−x) vers le bas
    gs.push(tube(V(x, 0, 0), V(x, y, 0), .011, ALU, 5));
    gs.push(boite(V(s * (Q - .01), y, 0), .085, .018, .09, NOIR));
  }
  return fondre(gs);
}
// Casque de vélo : calotte allongée, aérations, petite visière (VTT).
// Casque de vélo (le propriétaire : « on dirait un saladier ») : coque profilée, plus longue que large, qui descend sur
// la nuque et s'effile en pointe vers l'arrière, cinq aérations sombres en long, un liseré noir à la base, petite visière.
function geoCasque() {
  const gs = [];
  const c = new T.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * .62), p = c.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // profil : bombé devant, nuque plus basse, pointe arrière tirée et relevée
    const arriere = Math.max(0, -v.z), haut = Math.max(0, v.y);
    v.x *= .125 * (1 - .18 * arriere * arriere);
    v.y = v.y * .125 + .02 * arriere * arriere - .018 * arriere * (1 - haut);
    v.z = v.z * (v.z < 0 ? .175 : .145);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  c.computeVertexNormals(); gs.push(peindre(c, '#ffffff'));
  // aérations : cinq fentes sombres longitudinales sur le dessus
  for (const x of [-.07, -.035, 0, .035, .07]) {
    const f = new T.BoxGeometry(.014, .01, .13 - Math.abs(x) * .5); f.translate(x, .118 - Math.abs(x) * .22, -.005); gs.push(peindre(f, '#1c1c1c'));
  }
  // liseré noir à la base de la coque
  const l = new T.TorusGeometry(1, .07, 4, 28); l.rotateX(Math.PI / 2); l.scale(.124, .22, .16); l.translate(0, -.004, -.01); gs.push(peindre(l, '#1c1c1c'));
  // visière courte, inclinée vers le bas
  const vi = new T.BoxGeometry(.16, .007, .045); vi.rotateX(-.35); vi.translate(0, .032, .152); gs.push(peindre(vi, '#1c1c1c'));
  return fondre(gs);
}
// Chien de taille moyenne (labrador, berger) : corps, tête, oreilles, queue, collier ; les pattes à part (elles marchent).
function geoChien() {
  const gs = [];
  const corps = new T.CapsuleGeometry(.11, .38, 4, 10); corps.rotateX(Math.PI / 2); corps.translate(0, .42, 0); gs.push(peindre(corps, '#ffffff'));
  gs.push(boule(V(0, .44, .2), .1, .115, .12, '#ffffff'));                             // poitrail
  gs.push(tube(V(0, .47, .24), V(0, .58, .33), .06, '#ffffff', 8));                  // cou
  gs.push(boule(V(0, .61, .36), .075, .072, .085, '#ffffff'));                         // crâne
  gs.push(boule(V(0, .585, .45), .04, .038, .065, '#ffffff'));                         // museau
  gs.push(boule(V(0, .6, .51), .018, .016, .014, '#121212', 8, 6));                    // truffe
  for (const s of [1, -1]) {
    const o = new T.SphereGeometry(1, 8, 6); o.scale(.012, .05, .035); o.rotateZ(s * .35); o.translate(s * .065, .6, .33); gs.push(peindre(o, '#ffffff'));
    gs.push(boule(V(s * .03, .625, .43), .009, .009, .006, '#121212', 6, 4));          // yeux
  }
  gs.push(tube(V(0, .46, -.27), V(0, .52, -.42), .022, '#ffffff', 6, .012));          // queue
  const col = new T.TorusGeometry(.062, .012, 5, 16); col.rotateX(Math.PI / 2 - .7); col.translate(0, .53, .29); gs.push(peindre(col, '#c0392b'));
  return fondre(gs);
}
function geoPatte() {
  const g = new T.CylinderGeometry(.032, .024, .36, 6); g.translate(0, -.18, 0);
  const p = new T.SphereGeometry(.03, 6, 4); p.scale(1, .6, 1.3); p.translate(0, -.36, .012);
  return fondre([peindre(g, '#ffffff'), peindre(p, '#ffffff')]);
}

// ------------------------------------------------------------------------------------------------ le vélo taillé pour un héros
// Dans le repère du héros (il regarde vers +z, sa gauche vers +x, ses pieds à y = 0 debout) : boîtier de pédalier en
// (0, hb, 0), roue arrière derrière, roue avant devant. Le héros est ensuite posé par heros.js : poser().
function ajuster(H, type) {
  const g = k => H.P[H.J[k]];
  const a = g('LeftUpLeg').distanceTo(g('LeftLeg')), b = g('LeftLeg').distanceTo(g('LeftFoot'));
  const bras = g('LeftArm').distanceTo(g('LeftForeArm')) + g('LeftForeArm').distanceTo(g('LeftHand'));
  // le pied : la cheville au-dessus et en arrière de l'avant-pied, qui appuie sur la pédale
  const pied = {dy: g('LeftFoot').y, dz: g('LeftToeBase').z - g('LeftFoot').z, dx: g('LeftToeBase').x - g('LeftFoot').x};
  const vtt = type === 'vtt';
  const R = .35, tr = vtt ? .027 : .018, wb = vtt ? 1.13 : 1.09, hb = vtt ? .32 : .28, C = .17, Q = .14;
  const zr = -.43, zf = zr + wb, BB = V(0, hb, 0), Ar = V(0, R, zr), Av = V(0, R, zf);
  // buste : penché de 34° sur le VTT, presque droit sur le vélo de ville ; le dos un peu rond
  const alpha = vtt ? .6 : .26, delta = vtt ? .14 : .05;
  const corps = new T.Quaternion().setFromAxisAngle(AXE_X, alpha);
  const tubeSelle = V(0, Math.sin((vtt ? 73.5 : 70) * deg), -Math.cos((vtt ? 73.5 : 70) * deg));
  const hanche = g('LeftUpLeg').clone().sub(g('Hips')).applyQuaternion(corps);
  // la selle sur le tube de selle, à la hauteur où la jambe reste pliée de 25° pédale en bas
  const chevilleBas = V(Q - pied.dx, hb - C + .016 + pied.dy, -pied.dz);
  const jambe = .955 * (a + b), BASSIN = V(0, .1, -.015);
  let t0 = .3, t1 = 1.4, t = .7;
  for (let k = 0; k < 30; k++) { t = (t0 + t1) / 2; const h = BB.clone().addScaledVector(tubeSelle, t).add(BASSIN).add(hanche); if (h.distanceTo(chevilleBas) < jambe) t0 = t; else t1 = t; }
  const selle = BB.clone().addScaledVector(tubeSelle, t), bassin = selle.clone().add(BASSIN);
  const pose = {
    bassin, corps, dos: new T.Euler(delta, 0, 0, 'YXZ'), tete: new T.Euler(-(alpha + delta) * .8, 0, 0, 'YXZ'),
    mainG: V(.3, 1, .4), mainD: V(-.3, 1, .4), poleG: V(.8, -.45, -.55).normalize(), poleD: V(-.8, -.45, -.55).normalize(),
    paumeG: V(-.15, -1, .35).normalize(), paumeD: V(.15, -1, .35).normalize(),
    piedG: chevilleBas.clone(), piedD: chevilleBas.clone().setX(-chevilleBas.x), genouG: V(.12, .25, 1).normalize(), genouD: V(-.12, .25, 1).normalize(),
    cheville: 0, serre: 1.05,
  };
  // une première pose pour trouver les épaules, puis les poignées au bout des bras (coudes un peu fléchis)
  H.poser(pose, 0);
  const ep = H.epaule(1), W = vtt ? .36 : .29, gam = (vtt ? 66 : 46) * deg, portee = .075 + .9 * bras;
  const rr = Math.sqrt(Math.max(.01, portee * portee - (W - ep.x) ** 2));
  const prise = V(W, ep.y - rr * Math.cos(gam), ep.z + rr * Math.sin(gam));
  pose.mainG.copy(prise); pose.mainD.copy(prise).setX(-W);
  // ---- le cadre, sa fourche et son cintre autour de ces points
  const ha = (vtt ? 67 : 70) * deg, axeDir = V(0, Math.sin(ha), -Math.cos(ha));        // axe de direction, de l'axe avant vers le haut
  const centreCintre = vtt ? V(0, prise.y, prise.z) : V(0, prise.y + .03, prise.z + .11);
  const kH = (centreCintre.y - (vtt ? .07 : .13) - R) / Math.sin(ha);
  const Ht = Av.clone().addScaledVector(axeDir, kH), Hb = Av.clone().addScaledVector(axeDir, Math.max(R + .05, kH - (vtt ? .13 : .2)));
  const collier = BB.clone().addScaledVector(tubeSelle, t - (vtt ? .2 : .16));
  return {type, vtt, R, tr, wb, zr, zf, hb, C, Q, BB, Ar, Av, selle, prise, centreCintre, Ht, Hb, collier, tubeSelle, axeDir, pose, pied,
    longueur: zf - zr + 2 * R};
}
function geoCadre(f, couleur) {
  const gs = [], {vtt, BB, Ar, Av, Ht, Hb, collier, selle, prise, centreCintre, R} = f;
  const r = vtt ? .022 : .017;
  // triangle avant (VTT et vélo de ville d'homme) ; cadre ouvert, tube bas cintré (vélo de ville)
  if (vtt) {
    gs.push(tube(collier, Ht.clone().addScaledVector(f.axeDir, -.03), r * .85, couleur));
    gs.push(tube(BB, Hb.clone().addScaledVector(f.axeDir, .02), r * 1.15, couleur));
  } else {
    const m1 = Hb.clone().addScaledVector(f.axeDir, .06), m2 = V(0, BB.y + .2, BB.z + .22), m3 = V(0, BB.y + .07, BB.z + .07);
    gs.push(...fil([m1, m2, m3, BB], r * 1.15, couleur, 7));
  }
  gs.push(tube(Hb.clone().addScaledVector(f.axeDir, -.02), Ht.clone().addScaledVector(f.axeDir, .02), r * 1.25, couleur, 8));     // douille de direction
  gs.push(tube(BB, collier, r, couleur));                                                                                        // tube de selle
  gs.push(tube(collier, selle.clone().addScaledVector(f.tubeSelle, -.03), .014, ALU));                // tige de selle
  for (const s of [1, -1]) {
    gs.push(tube(V(s * .03, BB.y, BB.z - .02), V(s * .066, Ar.y, Ar.z), .011, couleur, 5));                                     // bases
    gs.push(tube(V(s * .022, collier.y - .02, collier.z), V(s * .066, Ar.y + .01, Ar.z), .009, couleur, 5));                    // haubans
  }
  gs.push(tube(V(-.05, BB.y, BB.z), V(.05, BB.y, BB.z), .024, couleur, 8));                                                    // boîtier
  // fourche (suspendue sur le VTT : fourreaux noirs, plongeurs argent)
  for (const s of [1, -1]) {
    const haut = Hb.clone().setX(s * .055), bas = Av.clone().setX(s * .052);
    if (vtt) {
      const mi = haut.clone().lerp(bas, .42);
      gs.push(tube(haut, mi, .016, ARGENT, 7)); gs.push(tube(mi.clone().addScaledVector(f.axeDir, .03), bas, .021, NOIR, 7));
    } else gs.push(tube(haut, bas, .011, couleur, 6));
  }
  gs.push(boite(Hb.clone(), .13, .035, .05, vtt ? NOIR : couleur));                                                             // té de fourche
  // potence et cintre ; poignées noires
  gs.push(tube(Ht, centreCintre, .014, vtt ? NOIR : ALU, 6));
  const W = prise.x;
  if (vtt) gs.push(tube(V(-W - .02, prise.y, prise.z), V(W + .02, prise.y, prise.z), .011, NOIR, 6));
  else gs.push(...fil([V(-W - .03, prise.y, prise.z - .01), V(-.17, centreCintre.y, centreCintre.z - .02), V(.17, centreCintre.y, centreCintre.z - .02), V(W + .03, prise.y, prise.z - .01)], .011, ALU, 6));
  for (const s of [1, -1]) {
    gs.push(tube(V(s * (W - .065), prise.y, prise.z), V(s * (W + .06), prise.y, prise.z), .017, GOMME, 7));
    // levier de frein
    gs.push(tube(V(s * (W - .085), prise.y + .01, prise.z + .01), V(s * (W - .02), prise.y - .015, prise.z + .085), .006, NOIR, 4));
  }
  // selle : arrière large, bec étroit
  gs.push(boule(V(0, selle.y + .005, selle.z - .03), .085, .028, .09, NOIR));
  gs.push(boule(V(0, selle.y + .005, selle.z + .07), .035, .022, .09, NOIR));
  // chaîne (brins haut et bas, côté droit), dérailleur et pignons
  const xc = -.065, cog = V(xc, Ar.y, Ar.z);
  gs.push(tube(V(xc, BB.y + .095, BB.z), V(xc, cog.y + .045, cog.z), .004, '#3a3a3a', 3));
  gs.push(tube(V(xc, BB.y - .095, BB.z), V(xc, cog.y - .045, cog.z), .004, '#3a3a3a', 3));
  { const p = new T.CylinderGeometry(.05, .05, .02, 16); p.rotateZ(Math.PI / 2); p.translate(xc, cog.y, cog.z); gs.push(peindre(p, ALU)); }
  if (vtt) gs.push(boite(V(xc - .01, Ar.y - .08, Ar.z + .02), .02, .07, .03, NOIR));
  if (!vtt) {
    // garde-boue, porte-bagages, carter de chaîne, panier d'osier devant, phare
    for (const [c, a0, a1] of [[Ar, .35 * Math.PI, 1.08 * Math.PI], [Av, -.15 * Math.PI, .6 * Math.PI]]) {
      const gb = new T.TorusGeometry(R + .025, .022, 3, 20, a1 - a0); gb.rotateZ(a0); gb.rotateY(-Math.PI / 2); gb.translate(c.x, c.y, c.z);
      gs.push(peindre(gb, couleur));
    }
    const ph = Ar.y + R + .07;
    gs.push(boite(V(0, ph, Ar.z - .03), .14, .012, .36, NOIR));
    for (const s of [1, -1]) { gs.push(tube(V(s * .065, ph, Ar.z - .18), V(s * .066, Ar.y, Ar.z), .006, NOIR, 4)); gs.push(tube(V(s * .065, ph, Ar.z + .14), V(s * .02, collier.y - .03, collier.z), .006, NOIR, 4)); }
    gs.push(boite(V(xc - .01, BB.y + .005, (BB.z + Ar.z) / 2), .012, .07, .5, couleur));
    const pc = V(0, Ht.y - .05, Ht.z + .2), osier = '#9a7444';
    gs.push(boite(pc.clone().setY(pc.y - .1), .32, .012, .24, osier));
    for (const [px, pz, sx, sz] of [[0, -.12, .32, .012], [0, .12, .32, .012], [-.16, 0, .012, .24], [.16, 0, .012, .24]]) gs.push(boite(V(pc.x + px, pc.y, pc.z + pz), sx, .2, sz, osier));
    gs.push(tube(V(0, pc.y - .1, pc.z - .12), Ht.clone().addScaledVector(f.axeDir, -.04), .007, NOIR, 4));
    gs.push(tube(V(0, pc.y - .1, pc.z + .1), V(0, Av.y + .04, Av.z + .02), .006, NOIR, 4));
    { const l = new T.CylinderGeometry(.028, .022, .05, 10); l.rotateX(Math.PI / 2); l.translate(0, pc.y - .13, pc.z + .15); gs.push(peindre(l, '#e8e8e0')); }
  }
  return fondre(gs);
}

// Garer le même vélo que celui qui roule. À l'arrêt, les cotes sont
// celles du cadre adulte et ne dépendent pas du chargement d'un squelette.
export function cycleGare(type) {
  const cadre = type === 'vtt', g = new T.Group();
  const mat = new T.MeshStandardMaterial({vertexColors:true, roughness:.5, metalness:.2});
  const f = {vtt:cadre, R:.35, BB:V(0,cadre?.32:.28,0), Ar:V(0,.35,-.43), Av:V(0,.35,cadre?.7:.66),
    axeDir:V(0,.921,-.391), tubeSelle:V(0,.959,-.284), Ht:V(0,.914,.46), Hb:V(0,.786,.515),
    collier:V(0,.736,-.124), selle:V(0,.928,-.18), centreCintre:V(0,1.016,.516), prise:V(.36,1.016,.516)};
  const ped = new T.Mesh(geoPedalier(.17,.14),mat);
  ped.position.copy(f.BB);ped.rotation.x=.59;
  g.add(ped);
  if (cadre) {
    g.add(new T.Mesh(geoCadre(f,'#1d5fa8'),mat));
    const jante = geoRoue(f.R,.027,true);
    for(const axe of [f.Ar,f.Av]){
      const r=new T.Mesh(jante,mat);
      r.name='roue';r.userData.roue=true;r.position.copy(axe);g.add(r);
    }
    // La poignée droite repose sur la rambarde devant la maison.
    g.rotation.z=.195;
  } else g.add(creerRosalie(f));
  return g;
}

// ------------------------------------------------------------------------------------------------ les promeneurs
export function createPromeneurs(data, scene, {low = false} = {}) {
  const group = new T.Group(); group.name = 'promeneurs';
  scene.add(group);
  const chemin = creerChemin(data);
  const R = low ? 150 : 220, MAX = low ? 7 : 14;
  const matVelo = new T.MeshStandardMaterial({vertexColors: true, roughness: .5, metalness: .2});
  const matCasques = ['#e8e8e8', '#1f1f1f', '#d62828', '#1d5fbf', '#f5c400', '#2a9d5c', '#ff7a1a', '#7b2cbf'].map(c => new T.MeshStandardMaterial({color: c, vertexColors: true, roughness: .35, metalness: .05}));
  const matChiens = ['#c8964f', '#1e1a17', '#6b4226', '#e6d8b8', '#8a8178'].map(c => new T.MeshStandardMaterial({color: c, vertexColors: true, roughness: .9}));
  const matLaisse = new T.MeshStandardMaterial({color: '#b0302a', roughness: .7});
  const GEO = {roue: {vtt: geoRoue(.35, .027, true), ville: geoRoue(.35, .018, false)}, pedalier: geoPedalier(.17, .14), casque: geoCasque(),
    chien: geoChien(), patte: geoPatte(), laisse: new T.CylinderGeometry(.005, .005, 1, 4).translate(0, .5, 0)};
  const COULEURS = {vtt: ['#1d1d1d', '#c8102e', '#0b5fa5', '#f2a900', '#2e7d32', '#e8e8e8', '#ff6a13', '#5c6b73'], ville: ['#ece6d2', '#1f3a5f', '#7a1f2b', '#3d6b4f', '#151515', '#9fc5d9', '#c9b07a']};
  const ajustes = new Map(), cadres = new Map();
  const fit = (H, type) => { const k = H.nom + type; if (!ajustes.has(k)) ajustes.set(k, ajuster(H, type)); return ajustes.get(k); };
  const cadre = (H, type, c) => { const k = H.nom + type + c; if (!cadres.has(k)) cadres.set(k, geoCadre(fit(H, type), c)); return cadres.get(k); };

  // Vitrine : un exemplaire de chaque matériau, visible le temps que main.js compile les shaders (compileAsync), puis caché.
  const vitrine = new T.Group();
  vitrine.add(new T.Mesh(GEO.roue.vtt, matVelo), new T.Mesh(GEO.casque, matCasques[0]), new T.Mesh(GEO.chien, matChiens[0]), new T.Mesh(GEO.laisse, matLaisse));
  vitrine.position.set(chemin.X[0], -30, chemin.Z[0]);
  group.add(vitrine);

  // ---- un acteur : un héros (chargé une fois), son vélo, son casque, son chien ; réhabillé à chaque sortie
  function nouvelActeur(nom) {
    const A = {nom, rig: new T.Group(), H: null, velo: null, casque: null, chien: null, laisse: null, yaw: 0, proche: -1,
      vestiaire: null, taille: 1, role: 'marche', type: 'vtt', pose: null, manivelle: 0, roue: 0, pas: 0, phase: hasard() * 7,
      px: 0, pz: 0, py: 0, vis: false, couleur: '', meshes: []};
    A.rig.visible = false;
    group.add(A.rig);
    creerHeros(nom, {base: DOSSIER, mouvements: true, ombre: false}).then(H => {
      A.vestiaire=vestiaire(H);
      // boîte englobante fixe (assis ou debout) : le maillage animé peut ainsi être écarté hors du champ
      H.mesh.frustumCulled = true; H.mesh.boundingSphere = new T.Sphere(V(0, .85, .15), 1.3);
      A.H = H; A.rig.add(H.groupe);
      const tete = H.os[H.J.Head];
      A.casque = new T.Mesh(GEO.casque, matCasques[0]); A.casque.visible = false;
      const hh = H.P[H.I('HeadTop_End')]?.y - H.P[H.J.Head].y || .22;
      A.casque.position.set(0, hh * .5, .015); A.casque.scale.setScalar(hh / .22 * 1.02);
      tete.add(A.casque);
      majMeshes(A);
    }).catch(e => console.warn('promeneurs', e));
    return A;
  }
  function majMeshes(A) { A.meshes.length = 0; A.rig.traverse(o => { if (o.isMesh) A.meshes.push(o); }); A.proche = -1; }
  function equiperVelo(A, type) {
    if (!A.velo) {
      const v = {groupe: new T.Group(), cadre: new T.Mesh(GEO.roue.vtt, matVelo), av: new T.Mesh(GEO.roue.vtt, matVelo), ar: new T.Mesh(GEO.roue.vtt, matVelo), ped: new T.Mesh(GEO.pedalier, matVelo)};
      v.groupe.add(v.cadre, v.av, v.ar, v.ped);
      A.rig.add(v.groupe); A.velo = v; majMeshes(A);
    }
    const f = fit(A.H, type), v = A.velo, c = A.joueur && type==='vtt' ? '#1d5fa8' : pick(COULEURS[type]);
    v.cadre.geometry = cadre(A.H, type, c);
    v.av.geometry = v.ar.geometry = GEO.roue[type];
    v.av.position.copy(f.Av); v.ar.position.copy(f.Ar); v.ped.position.copy(f.BB);
    v.groupe.visible = true;
    A.f = f; A.type = type;
    // la pose de ce vélo (copie : les pieds bougent à chaque image)
    const p = f.pose;
    A.pose = {...p, piedG: p.piedG.clone(), piedD: p.piedD.clone(), tete: p.tete.clone()};
  }
  function equiperChien(A) {
    if (!A.chien) {
      const c = {groupe: new T.Group(), corps: new T.Mesh(GEO.chien, matChiens[0]), pattes: []};
      c.groupe.add(c.corps);
      for (const [x, z] of [[.07, .19], [-.07, .19], [.07, -.2], [-.07, -.2]]) {
        const p = new T.Mesh(GEO.patte, matChiens[0]); p.position.set(x, .38, z); c.groupe.add(p); c.pattes.push(p);
      }
      A.chien = c; group.add(c.groupe);
      A.laisse = new T.Mesh(GEO.laisse, matLaisse); group.add(A.laisse);
      A.proche = -1;
    }
    const m = pick(matChiens), t = entre(.85, 1.1);
    A.chien.corps.material = m; for (const p of A.chien.pattes) p.material = m;
    A.chien.groupe.scale.setScalar(t); A.chien.groupe.visible = A.laisse.visible = false;
  }

  // Graine des apparences indépendante des trajectoires et des vélos.
  let numero=142;
  const variante=()=>((numero=numero*16807%2147483647)/2147483647);
  // ---- les sorties (une personne, un couple, un promeneur et son chien, deux enfants à vélo…)
  const sorties = [];
  // Ne pas se fier à rig.visible : le test du champ de vision cache
  // aussi le coureur qui vient de passer derrière la caméra.
  data.contacts?.suivre((deposer,joueur)=>{
    for(const e of sorties)if(e.actif)for(const A of e.membres) {
      if(!A.H||!Number.isFinite(A.yaw))continue;
      const {x,y,z}=A.rig.position;
      if(Math.abs(x-joueur.x)>6||Math.abs(z-joueur.z)>6)continue;
      const fx=Math.sin(A.yaw),fz=Math.cos(A.yaw),k=A.taille;
      deposer(x+A.ar*fx,y,z+A.ar*fz,A.rayon,A.role,
        A.axe*fx,A.axe*fz,1.79*k);
      if(A.role==='chien'){
        const c=A.chien.groupe;
        const k=c.scale.x;
        deposer(c.position.x-.21*k*fx,c.position.y,c.position.z-.21*k*fz,.186*k,'chien',.54*k*fx,.54*k*fz,.64*k);
      }
    }
  },true);
  for (let k = 0; k < MAX; k++) sorties.push({k, actif: false, genre: '', s: 0, dir: 1, v: 0, vBase: 1.3, lat: 0, latV: 0, voie: .7, demi: .3,
    velo: false, membres: [], A: null, B: null, lg: 0});
  // préchargement des héros, sans tout faire à la fois (un par image après la mise en route)
  let aCharger = 0;

  // composition de chaque genre de sortie : [acteur ('A' aventurier ou 'B' Arlen), rôle, taille, a (en avant), b (à droite)]
  function composer(e, genre, cond) {
    e.genre = genre;
    e.file=0;
    e.cote=0;
    const unDe = () => hasard() < .55 ? 'A' : 'B';
    let m;
    switch (genre) {
      case 'seul': m = [[unDe(), 'marche', 1, 0, 0]]; e.vBase = entre(1.2, 1.5); e.voie = .7; e.demi = .3; break;
      case 'vieux': m = [[unDe(), 'marche', .97, 0, 0]]; e.vBase = entre(.95, 1.15); e.voie = .75; e.demi = .3; break;
      case 'couple': m = [['A', 'marche', 1, 0, .36], ['B', 'marche', .97, 0, -.36]]; if (hasard() < .5) { m[0][4] = -.36; m[1][4] = .36; } e.vBase = entre(1.1, 1.35); e.voie = .75; e.demi = .7; break;
      case 'chien': m = [[unDe(), 'chien', 1, 0, -.15]]; e.vBase = entre(1.05, 1.3); e.voie = .55; e.demi = .65; break;
      case 'parent': { const q = unDe(); m = [[q, 'marche', 1, 0, .33], [q === 'A' ? 'B' : 'A', 'marche', entre(.6, .7), 0, -.33]]; } e.vBase = entre(1, 1.15); e.voie = .7; e.demi = .6; break;
      case 'jogging': m = [[unDe(), 'course', 1, 0, 0]]; e.vBase = entre(2.6, 3.1); e.voie = .6; e.demi = .3; break;
      case 'velo': m = [[unDe(), hasard() < .55 ? 'vtt' : 'ville', 1, 0, 0]]; e.vBase = m[0][1] === 'vtt' ? entre(4.6, 6) : entre(3.8, 4.8); e.voie = .55; e.demi = .35; break;
      case 'enfants': m = [['A', 'vtt', entre(.68, .74), 0, 0], ['B', 'vtt', entre(.66, .72), -2.6, 0]]; e.vBase = entre(3.6, 4.4); e.voie = .55; e.demi = .35; break;
      case 'famille': m = [['A', 'vtt', entre(.66, .72), 0, 0], ['B', hasard() < .5 ? 'vtt' : 'ville', 1, -2.9, 0]]; e.vBase = entre(3.4, 4); e.voie = .55; e.demi = .35; break;
    }
    e.velo = m.some(x => x[1] === 'vtt' || x[1] === 'ville');
    e.lg = -Math.min(0, ...m.map(x => x[3])) + (e.velo ? 1.8 : .6);
    e.membres.length = 0;
    for (const [qui, role, taille, a, b] of m) {
      const key = qui === 'A' ? 'A' : 'B';
      if (!e[key]) e[key] = nouvelActeur(qui === 'A' ? 'aventurier' : 'arlen');
      const A = e[key];
      if (!A.H) return false;            // pas encore chargé : on réessaiera
      A.role = role; A.taille = taille; A.a = a; A.b = b; A.vis = false;
      const enfant = taille < .8, velo = role === 'vtt' || role === 'ville';
      if (velo) equiperVelo(A, role); else if (A.velo) { A.velo.groupe.visible = false; A.pose = null; }
      if (role === 'chien') equiperChien(A); else if (A.chien) { A.chien.groupe.visible = false; A.laisse.visible = false; }
      // casque : toujours pour les enfants à vélo, souvent en VTT, rarement en ville
      const casque = velo && (enfant || (role === 'vtt' ? hasard() < .6 : hasard() < .15));
      A.casque.visible = casque; if (casque) A.casque.material = pick(matCasques);
      const tete = A.H.os[A.H.J.Head]; tete.scale.setScalar(enfant ? 1 + (1 - taille) * .6 : 1);
      const habit=choisirTenue(A.nom,role,{enfant,casque,age:genre==='vieux',hiver:cond.hiver,pluie:cond.pluie},variante);
      A.vestiaire.changer(habit);
      A.taille=taille*habit.taille;
      A.ar=(velo?A.f.Ar.z-.116:-.127)*A.taille;
      A.axe=(velo?A.f.Av.z+.116:.147)*A.taille-A.ar;
      A.rayon=(velo?.338:.28)*A.taille;
      A.rig.scale.setScalar(A.taille);
      if(!velo)A.H.demarrerPas(A.phase%2,e.vBase/A.taille,1,role!=='course');
      e.membres.push(A);
    }
    // l'acteur qui ne sort pas cette fois-ci est rangé
    for (const key of ['A', 'B']) if (e[key] && !e.membres.includes(e[key])) cacher(e[key]);
    return true;
  }
  function cacher(A) { A.rig.visible = false; if (A.chien) { A.chien.groupe.visible = false; A.laisse.visible = false; } A.vis = false; }
  function eteindre(e) { e.actif = false; for (const A of e.membres) cacher(A); }

  // ---- combien de monde : saison, heure, jour de la semaine, temps qu'il fait
  const CIEL = {beau: 1, epars: 1, cumulus: 1, bourgeonnant: .85, voile: .85, nuageux: .65, couvert: .55, sombre: .4, aube: .5, brume: .4, orage: .12, pluie: .15, neige: .3};
  const SAISON = [.3, .3, .45, .6, .8, .95, 1, 1, .8, .6, .4, .3];
  let cleJour = '', jourSemaine = 6;
  const cond = {affluence: 0, pluie: false, neige: false, hiver: false, matin: false, ecole: false};
  function conditions(st) {
    if (!st) { cond.affluence = .6; return cond; }
    const k = st.year * 400 + st.month * 32 + st.day;
    if (k !== cleJour) { cleJour = k; jourSemaine = new Date(st.year, st.month, st.day).getDay(); }
    const h = st.hours, nuit = st.night || 0;
    const heure = h < 6.5 ? 0 : h < 8 ? .25 : h < 10 ? .4 : h < 12 ? .55 : h < 14 ? .6 : h < 19 ? 1 : h < 20.5 ? .7 : h < 21.5 ? .35 : h < 22.5 ? .12 : 0;
    const we = jourSemaine === 0 || jourSemaine === 6, vacances = st.month === 6 || st.month === 7;
    const jour = we ? 1 : jourSemaine === 3 || vacances ? .85 : .7;
    cond.pluie = st.sky === 'pluie' || st.sky === 'orage'; cond.neige = st.sky === 'neige';
    cond.hiver = st.month === 11 || st.month <= 1; cond.matin = h < 10 || h > 19;
    cond.ecole = !we && !vacances && jourSemaine !== 3 && h > 8.3 && h < 16.5;
    cond.affluence = nuit > .55 ? 0 : heure * SAISON[st.month] * jour * (CIEL[st.sky] ?? .7) * (1 - nuit);
    return cond;
  }
  function genreAuHasard() {
    const P = cond.pluie, N = cond.neige, E = cond.ecole ? .25 : 1;
    const w = [['seul', 16], ['vieux', 5], ['couple', 15], ['chien', 12], ['parent', 6 * E * (P || N ? .3 : 1)], ['jogging', cond.matin ? 18 : 9],
      ['velo', N ? 0 : P ? 5 : 17], ['enfants', P || N ? 0 : 8 * E], ['famille', P || N ? 0 : 5 * E]];
    let t = 0; for (const x of w) t += x[1];
    let r = hasard() * t; for (const x of w) if ((r -= x[1]) < 0) return x[0];
    return 'seul';
  }

  // ---- la zone peuplée : les points du chemin à moins de R de la caméra
  const zone = new Uint16Array(chemin.N), zd = new Float32Array(chemin.N);
  let nZone = 0, zx = 1e9, zz = 1e9;
  function majZone(cx, cz) {
    nZone = 0; zx = cx; zz = cz;
    for (let i = 0; i < chemin.N; i++) { const d = (chemin.X[i] - cx) ** 2 + (chemin.Z[i] - cz) ** 2; zd[i] = d; if (d < R * R) zone[nZone++] = i; }
  }
  const frustum = new T.Frustum(), pv = new T.Matrix4(), sph = new T.Sphere(V(), 1.6), P0 = {x: 0, z: 0, tx: 0, tz: 0, nx: 0, nz: 0};
  const dansChamp = (x, y, z) => { sph.center.set(x, y + .9, z); return frustum.intersectsSphere(sph); };
  // une nouvelle sortie : au bord de la zone et hors du champ de préférence (tout de suite partout si on vient d'arriver)
  function lancer(e, partout) {
    if (!nZone) return false;
    let best = -1;
    for (let essai = 0; essai < 14; essai++) {
      const i = zone[Math.floor(hasard() * nZone)], d = Math.sqrt(zd[i]);
      // Jusqu'à 4 m d'aléa sur la trace, 3 m pour le second cycliste,
      // puis le recul de la caméra en vue extérieure.
      if (d < 14) continue;
      if (!partout && d < R * .6) continue;
      if (!partout && essai < 9 && dansChamp(chemin.X[i], chemin.Y[i], chemin.Z[i]) && d < R * .85) continue;
      // pas sur quelqu'un d'autre
      const s = chemin.S[i];
      if (sorties.some(o => o.actif && Math.abs(diff(o.s, s)) < 9)) continue;
      best = i; break;
    }
    if (best < 0) return false;
    if (!composer(e, genreAuHasard(), cond)) return false;
    e.s = chemin.S[best] + hasard() * 4; e.dir = hasard() < .5 ? 1 : -1;
    e.lat = e.dir * e.voie; e.latV = 0; e.v = e.vBase; e.actif = true;
    for (const A of e.membres) { A.yaw = NaN; A.manivelle = hasard() * 6; }
    return true;
  }
  const diff = (a, b) => { let d = a - b; const L = chemin.L; d -= Math.round(d / L) * L; return d; };

  // ---- mise à jour
  let t = 0, tCond = 1e9, cible = 0, premier = true, frame = 0;
  const cam = V(), stats = {sorties: 0, personnes: 0, animes: 0, visibles: 0, cible: 0, affluence: 0};
  const sol = (x, z) => solTour(data, x, z);
  function update(dt, camera, weather, joueur) {
    if (premier) { vitrine.visible = false; premier = false; }
    if (window.lac && !window.lac.promeneurs) window.lac.promeneurs = api;
    t += dt; frame++;
    // les héros se chargent un par un (deux par sortie)
    if (aCharger < MAX * 2 && frame % 3 === 0) { const e = sorties[aCharger >> 1], key = aCharger & 1 ? 'B' : 'A'; if (!e[key]) e[key] = nouvelActeur(key === 'A' ? 'aventurier' : 'arlen'); aCharger++; }
    camera.updateMatrixWorld();
    cam.setFromMatrixPosition(camera.matrixWorld);
    pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); frustum.setFromProjectionMatrix(pv);
    // conditions, chaque seconde ; la qualité minimale réduit le monde de moitié
    if ((tCond += dt) > 1) {
      tCond = 0; conditions(weather?.state);
      const niv = window.lac?.perf?.niveau ?? 3, max = low || niv === 0 ? Math.ceil(MAX * (low ? 1 : .5)) : MAX;
      cible = cond.affluence > .02 ? Math.max(1, Math.round(max * Math.min(1, cond.affluence * 1.1))) : 0;
    }
    // la caméra a sauté (changement de vue) : on repeuple tout autour d'elle
    const saut = Math.hypot(cam.x - zx, cam.z - zz) > 60;
    if (saut || Math.hypot(cam.x - zx, cam.z - zz) > 8 || frame % 30 === 0) majZone(cam.x, cam.z);
    if (saut) for (const e of sorties) if (e.actif) eteindre(e);
    let actives = 0;
    for (const e of sorties) {
      if (!e.actif) continue;
      chemin.en(e.s, P0);
      const dist = Math.hypot(P0.x - cam.x, P0.z - cam.z);
      // sortie de la zone, ou trop de monde pour le temps qu'il fait (on retire d'abord ceux qu'on ne voit pas)
      if (dist > R * 1.08 || (e.k >= cible && dist>12 && (dist > R * .6 || !dansChamp(P0.x, sol(P0.x, P0.z, e.s), P0.z)))) { eteindre(e); continue; }
      if (cible === 0) { eteindre(e); continue; }
      actives++;
    }
    for (const e of sorties) if (!e.actif && e.k < cible && actives < cible) { if (lancer(e, saut || t < 25)) actives++; }
    // ---- déplacement et politesse
    let personnes = 0, animes = 0, visibles = 0;
    for (const e of sorties) {
      if (!e.actif) continue;
      deplacer(e, dt, joueur);
      for (const A of e.membres) { personnes++; const r = placer(e, A, dt); if (r > 0) visibles++; if (r > 1) animes++; }
    }
    stats.sorties = actives; stats.personnes = personnes; stats.visibles = visibles; stats.animes = animes; stats.cible = cible; stats.affluence = +cond.affluence.toFixed(2);
  }

  const Pe = {x: 0, z: 0, tx: 0, tz: 0, nx: 0, nz: 0};
  function deplacer(e, dt, joueur) {
    chemin.en(e.s, Pe);
    let vT = e.vBase, latT = e.dir * e.voie;
    const bord = Math.max(.28,Pe.largeur/2-e.demi-.05);
    let file=0,proche=false,priorite=false;
    for (const o of sorties) {
      if (o === e || !o.actif) continue;
      const ds = diff(o.s, e.s) * e.dir;               // devant moi (en mètres le long du chemin)
      const sep = e.demi + o.demi + .3;
      if (o.dir === e.dir) {
        // rattraper quelqu'un de plus lent : doubler par la gauche si la voie d'en face est libre, sinon suivre à son pas
        const devant = ds - o.lg;
        if (devant > -1 && devant < (e.velo ? 14 : 5) && o.v < e.v - .1 && Math.abs(o.lat - e.lat) < sep + .2) {
          if (voieLibre(e)) latT = clamp(o.lat - e.dir * sep, -bord, bord);
          if (Math.abs(o.lat - latT) < sep - .05 || !voieLibre(e)) vT = Math.min(vT, devant < 2.5 ? o.v * .9 : o.v);
        }
      } else if (ds > 0 && ds < (e.velo || o.velo ? 24 : 8)) {
        // croiser : chacun serre à droite ; un vélo ralentit en croisant des piétons
        if (Math.abs(o.lat - e.lat) < sep + .3) latT = e.dir * Math.max(e.voie, bord);
        if(Pe.largeur<sep*2+.1)file=1;
        if (e.velo && !o.velo && ds < 10) vT = Math.min(vT, 3.4);
      }
    }
    // le joueur à pied : on le contourne du côté où il y a de la place, on ralentit, on attend s'il bouche tout le chemin
    // (aussi le joueur en balade, à vélo ou en Rosalie : on s'écarte plus largement)
    if (joueur && (joueur.mode === 'pied' || joueur.mode === 'autour')) {
      const dx = joueur.x - Pe.x, dz = joueur.z - Pe.z;
      const devant = (dx * Pe.tx + dz * Pe.tz) * e.dir, travers = dx * Pe.nx + dz * Pe.nz;
      proche=dx*dx+dz*dz<64;
      const velo=joueur.mode==='autour'&&joueur.velo;
      if(velo){
        // Réserver la trajectoire à l'avance, même quand le vélo arrive
        // par derrière. Dans un virage, regarder l'abscisse sur le chemin
        // plutôt que le prolongement de la tangente de la roue avant.
        const vers=(Pe.x-joueur.x)*joueur.fx+(Pe.z-joueur.z)*joueur.fz;
        const face=(Pe.tx*joueur.fx+Pe.tz*joueur.fz);
        const reste=joueur.guide?diff(e.s,joueur.s)*joueur.sens:vers;
        const lat=joueur.guide?joueur.voie:travers+(joueur.fx*Pe.nx+joueur.fz*Pe.nz)*vers;
        if(reste> -e.lg-3 && reste<30 && (joueur.guide||Math.abs(lat)<3 && Math.abs(face)>.24)){
          priorite=true;
          // Une personne seule ou deux marcheurs en file peuvent garder
          // leur allure. Les groupes de cyclistes sont déjà en file.
          if(!e.cote||Math.abs(lat)>.16&&reste>2)e.cote=Math.abs(lat)<.16?e.dir:-Math.sign(lat);
          if(!e.velo&&e.membres.length===2)file=1;
          const cible=Math.max(.56,1.02+e.cote*lat);
          latT=e.cote*Math.min(Pe.largeur*.5-.38,Math.max(cible,.78));
          if(e.velo&&e.dir*(joueur.guide?joueur.sens:face)>0&&reste>3&&reste<14)vT=Math.min(vT,4.35);
        }
      }
      if(!priorite&&devant > -e.lg-2 && devant < (e.velo||joueur.mode==='autour'?18:8) && Math.abs(travers)<3) {
        const r=joueur.mode==='autour'?(joueur.largeur??.4):.282;
        if(Math.abs(travers-latT)<e.demi+r+.23 || e.cote){
          // Choisir une seule fois le côté du croisement et l'honorer
          // jusqu'au passage du dernier membre (ou de la roue arrière).
          if(!e.cote || e.cote*travers+r+.71>Pe.largeur*.5 && Math.abs(travers)>.23 && devant>2)
            e.cote=Math.abs(travers)<.18?e.dir:-Math.sign(travers);
          const place=Pe.largeur/2-e.cote*travers-r;
          if(place<2*e.demi+.36)file=1;
          const demi=file&&e.membres.length===2&&!e.velo?.31:e.demi;
          const cible=travers+e.cote*(demi+r+.204);
          const limite=Pe.largeur/2-demi-.036;
          latT=e.cote*Math.min(limite,Math.max(e.cote*latT,e.cote*cible));
          if(devant>-.5&&devant<(e.velo?10:4.7) && Math.abs(e.lat-travers)<demi+r+.164) {
            vT=Math.min(vT,e.velo?2.45:.86);
            if(place<demi*2+.045 && devant<(e.velo?3.2:1.55))vT=0;
          }
        }
      } else if(!priorite)e.cote=0;
    }
    const acc = e.velo ? 1.2 : 1.1, frein = e.velo ? 3.5 : 3;
    e.v += clamp(vT - e.v, -frein * dt, acc * dt);
    const vl=priorite?(e.velo?2.45:1.55):e.velo?1.22:.78;
    e.latV += (clamp((latT-e.lat)*(priorite?5:2.4),-vl,vl)-e.latV)*-Math.expm1(-dt*(priorite?10:6));
    const enPaire=e.membres.length>1&&!e.velo;
    const fileV=enPaire?clamp((file-e.file)*(priorite?5:2),-.68,priorite?1.6:.78):0;
    const pas=e.dir*e.v*dt, lateral=e.latV*dt, rang=fileV*dt;
    e.derive=clamp(e.latV/Math.max(.6,e.v),-.25,.25);
    let avance=1,ecart=1;
    if(proche&&dt>0&&Number.isFinite(e.membres[0].yaw)){
      // Si le joueur change de direction au dernier instant, tester
      // les positions réelles, roues et chien compris, tous les 11 cm.
      // Même à l'arrêt, laisser la place à un pas de côté.
      const n=Math.max(1,Math.ceil((Math.abs(pas)+Math.abs(lateral)+Math.abs(rang))/.11));
      for(let j=1;j<=n;j++){
        if(passageLibre(e,j/n,j/n,dt,pas,lateral,rang,joueur))continue;
        avance=(j-1)/n;
        if(!passageLibre(e,avance,1,dt,pas,lateral,rang,joueur))ecart=avance;
        break;
      }
    }
    e.file+=rang*ecart;
    e.lat+=lateral*ecart;
    e.s=chemin.wrap(e.s+pas*avance);
    if(avance<1)e.v=0;
    e.rotation=ecart;
  }
  function voieLibre(e) {
    for (const o of sorties) {
      if (o === e || !o.actif || o.dir === e.dir) continue;
      const ds = diff(o.s, e.s) * e.dir;
      if (ds > -2 && ds < (e.velo ? 35 : 12)) return false;
    }
    return true;
  }

  // ---- placer et animer un acteur ; renvoie 0 (caché), 1 (visible), 2 (visible et animé cette image)
  const Pm = {x: 0, z: 0, tx: 0, tz: 0, nx: 0, nz: 0}, main = V(), qj = new T.Quaternion();
  // Mesurer le sol sous chaque chaussure, dans le repère du squelette.
  // Le contact suit le bombé du pont et le dévers, sans bouger la racine.
  const origineSol=V(), avantSol=V();
  const repere={x:0,z:0,sin:0,cos:1,k:1};
  function hauteurPied(u,v) {
    const x=origineSol.x+avantSol.z*u+avantSol.x*v;
    const z=origineSol.z-avantSol.x*u+avantSol.z*v;
    return (sol(x,z)-origineSol.y)/avantSol.y;
  }
  function marcher(A,dt,v,x,y,z,fx,fz,vis) {
    const k=A.taille;
    origineSol.set(x,y,z);
    avantSol.set(k*fx,k,k*fz);
    repere.x=x;repere.z=z;repere.sin=fx;repere.cos=fz;repere.k=k;
    A.H.allure(dt,v/k,1,A.joueur?v<2:A.role!=='course',vis,hauteurPied,repere);
  }
  // Même repère pour tester un pas et le représenter. Le second
  // marcheur se met en retrait dans les passages étroits.
  function pose(e,A,s,deport,file,dt) {
    const sm=s+e.dir*(A.a-(A.b<0?file*1.04:0));
    chemin.en(sm,Pm);
    const limite = Pm.largeur / 2 - .38;
    const b=A.b*(1-file);
    const rayon=e.membres.length===2&&!e.velo?Math.abs(b):0;
    const bord=Math.max(0,limite-rayon);
    const lat=clamp(deport,-bord,bord)+e.dir*b;
    Pm.x+=Pm.nx*lat;Pm.z+=Pm.nz*lat;Pm.s=sm;
    // direction de marche : le long du chemin, plus l'écart en cours ; on tourne en douceur
    // (le corps suit le chemin ; l'écart latéral en cours ne le tourne qu'un peu, lissé : avant, la correction de voie le
    // faisait tanguer de ±6° à chaque pas — « plein de petits mouvements secs », le propriétaire)
    const ecart = e.derive;
    const mx = e.dir * Pm.tx + Pm.nx * ecart, mz = e.dir * Pm.tz + Pm.nz * ecart;
    const yawT = Math.atan2(mx, mz);
    Pm.yaw=Number.isFinite(A.yaw)?A.yaw+Math.atan2(Math.sin(yawT-A.yaw),Math.cos(yawT-A.yaw))*(-Math.expm1(-dt*3.2)):yawT;
  }
  function passageLibre(e,u,v,dt,pas,lateral,rang,joueur) {
    for(const A of e.membres){
      pose(e,A,e.s+pas*u,e.lat+lateral*v,e.file+rang*v,dt*v);
      const {x,z,yaw}=Pm,fx=Math.sin(yaw),fz=Math.cos(yaw);
      if(ecartJoueur(joueur,x+fx*A.ar,z+fz*A.ar,A.rayon,fx*A.axe,fz*A.axe)<-1e-6)return false;
      if(A.role==='chien'){
        const k=A.chien.groupe.scale.x,d=1.15-.21*k;
        if(ecartJoueur(joueur,x+fx*d-fz*.5,z+fz*d+fx*.5,.186*k,.54*k*fx,.54*k*fz)<-1e-6)return false;
      }
    }
    return true;
  }
  function placer(e, A, dt) {
    const H = A.H; if (!H) return 0;
    pose(e,A,e.s,e.lat,e.file,dt*e.rotation);
    const {x,z,s:sm,yaw}=Pm;
    const vitesse=dt>0&&Number.isFinite(A.yaw)
      ?Math.hypot(x-A.rig.position.x,z-A.rig.position.z)/dt:e.v;
    A.yaw=yaw;
    let y = sol(x, z, sm), tangage = 0;
    const velo = A.role === 'vtt' || A.role === 'ville';
    const fx = Math.sin(A.yaw), fz = Math.cos(A.yaw);
    if (velo) {
      // les deux roues sur le sol : hauteur au milieu, tangage d'après les points d'appui
      const f = A.f, k = A.taille, za = f.Av.z * k, zr = f.Ar.z * k;
      const ya = sol(x + fx * za, z + fz * za, sm + e.dir * za), yr = sol(x + fx * zr, z + fz * zr, sm + e.dir * zr);
      tangage = Math.atan2(ya - yr, za - zr);
      y = yr + (ya - yr) * (-zr / (za - zr));
    }
    A.rig.position.set(x, y, z);
    A.rig.rotation.set(-tangage, A.yaw, 0, 'YXZ');
    const dCam = Math.hypot(x - cam.x, y - cam.y, z - cam.z);
    const vis = dCam < R * 1.05 && dansChamp(x, y, z);
    A.rig.visible = vis;
    // on avance les roues et le pédalier même hors du champ (quelques additions)
    if (velo) { A.roue += e.v * dt / (A.f.R * A.taille); A.manivelle += e.v * dt / (5.2 * A.taille) * Math.PI * 2; }
    if(!velo) marcher(A,dt,Math.min(vitesse,e.vBase*1.7),x,y,z,fx,fz,vis);
    // le chien : devant, à droite de son maître ; sa laisse va à la main droite
    if (A.role === 'chien') majChien(e, A, x, y, z, fx, fz, dt, vis);
    if(!vis)return 0;
    // ombres et reflet dans le lac de près seulement (calque 0) ; au loin, calque « détail » (1) de main.js
    const proche = dCam < (low ? 25 : 45) ? 1 : 0;
    if (proche !== A.proche) {
      A.proche = proche;
      for (const m of A.meshes) { m.layers.set(proche ? 0 : 1); m.castShadow = !!proche; m.receiveShadow = true; }
      if (A.chien) for (const m of [A.chien.corps, ...A.chien.pattes]) { m.layers.set(proche ? 0 : 1); m.castShadow = !!proche; }
    }
    if (velo) {
      A.velo.av.rotation.x = A.velo.ar.rotation.x = A.roue % (Math.PI * 2);
      A.velo.ped.rotation.x = A.manivelle % (Math.PI * 2);
    }
    if(velo)pedaler(A,dt);
    return 2;
  }
  // les pédales : manivelle droite vers le bas à l'angle 0 (geoPedalier), la cheville au-dessus et en arrière de la pédale
  function pedaler(A, dt) {
    const f = A.f, p = A.pose, th = A.manivelle, c = Math.cos(th), s = Math.sin(th);
    const dy = f.pied.dy + .016, dz = -f.pied.dz, dx = f.Q - f.pied.dx;
    p.piedD.set(-dx, f.BB.y - f.C * c + dy, f.BB.z - f.C * s + dz);
    p.piedG.set(dx, f.BB.y + f.C * c + dy, f.BB.z + f.C * s + dz);
    // la tête vit un peu (regard sur le chemin, coup d'œil de côté)
    p.tete.y = .12 * Math.sin(t * .31 + A.phase);
    A.H.poser(p, dt);
    // pieds à plat sur les pédales : on annule la rotation de la jambe pour l'os du pied
    const H = A.H, os = H.os;
    for (const c2 of ['Left', 'Right']) {
      qj.copy(os[H.J.Hips].quaternion).multiply(os[H.J[c2 + 'UpLeg']].quaternion).multiply(os[H.J[c2 + 'Leg']].quaternion).invert();
      os[H.J[c2 + 'Foot']].quaternion.copy(qj);
    }
  }
  function majChien(e, A, x, y, z, fx, fz, dt, vis) {
    const C = A.chien, k = C.groupe.scale.x;
    const rx = -fz, rz = fx;                                // la droite du maître (repère du jeu : x est, z sud)
    // (rx, rz) = droite quand on regarde (fx, fz) ? f = (0, -1) (nord) → droite = (1, 0) (est) : oui
    const cx = x + fx * 1.15 + rx * .5, cz = z + fz * 1.15 + rz * .5;
    C.groupe.position.set(cx, sol(cx, cz, e.s + e.dir * 1.15), cz);
    C.groupe.rotation.y = A.yaw + .05 * Math.sin(t * 1.3 + A.phase);
    C.groupe.visible = vis;
    A.laisse.visible = vis;
    // les pattes au trot : diagonales ensemble, une foulée de 0,9 m
    A.pas += e.v * dt / (.9 * k) * Math.PI * 2;
    if (!vis) return;
    const a = .5 * Math.min(1, e.v / .8) * Math.sin(A.pas);
    C.pattes[0].rotation.x = a; C.pattes[3].rotation.x = a; C.pattes[1].rotation.x = -a; C.pattes[2].rotation.x = -a;
    // la laisse : de la main droite au collier
    main.copy(A.H.ou('RightHand')).multiplyScalar(A.taille);
    const cy = Math.cos(A.yaw), sy = Math.sin(A.yaw);
    const hx = x + main.x * cy + main.z * sy, hy = y + main.y, hz = z - main.x * sy + main.z * cy;
    const col = V0.set(0, .53 * k, .3 * k).applyAxisAngle(_y, C.groupe.rotation.y).add(C.groupe.position);
    const L = A.laisse; L.position.set(hx, hy, hz);
    V1.set(col.x - hx, col.y - hy - .12, col.z - hz);            // un peu de mou
    const l = V1.length(); L.scale.set(1, l, 1); L.quaternion.setFromUnitVectors(_y, V1.normalize());
  }
  const V0 = V(), V1 = V();

  // ---- pour les essais (rendus de contrôle) : la k-ième personne visible d'un genre, et une sortie posée à la demande
  const suiviOut = [0, 0, 0, 0, 0];
  // ---- la monture du joueur (« Autour du lac », autour.js) : le héros roux, à pied, à VTT ou dans une Rosalie, mené le long
  // du chemin par le calcul ; mêmes poses et même pédalage que les promeneurs
  const montures = {};
  let monte = null;
  function monture(type) {
    if (monte) { monte.rig.visible = false; monte = null; }
    if (!type) return null;
    let A = montures[type];
    if (!A) {
      A = montures[type] = nouvelActeur('aventurier');
      A.role = type === 'pied' ? 'marche' : type === 'vtt' ? 'vtt' : 'ville';
      A.joueur = true;
    }
    if (!A.H) return null;                                   // modèle pas encore chargé : réessayer à l'image suivante
    if (!A.pret) {
      A.vestiaire.changer(tenueJoueur(type==='vtt'));
      if (type !== 'pied') equiperVelo(A, type === 'vtt' ? 'vtt' : 'ville');
      if (type === 'vtt') A.casque.visible = true;
      if (type === 'rosalie') { A.velo.cadre.visible = A.velo.av.visible = A.velo.ar.visible = false; A.rosalie = creerRosalie(A.f); A.rig.add(A.rosalie); }
      majMeshes(A);
      for (const m of A.meshes) { m.layers.set(0); m.castShadow = true; m.receiveShadow = true; }
      A.pret = true; A.taille = 1;
    }
    A.rig.visible = true; monte = A;
    return A;
  }
  const Pj = {x: 0, z: 0, tx: 0, tz: 0, nx: 0, nz: 0};
  function voie(P,A,s,dir) {
    chemin.en(s,P);
    // Laisser assez de place à gauche pour se croiser. Recentrer
    // progressivement sur la passerelle, entre les deux garde-corps.
    const lat=dir*(A.rosalie?clamp(P.largeur/2-1.11,0,.24):Math.min(.6,P.largeur/2-.411));
    P.x+=P.nx*lat;P.z+=P.nz*lat;
    return lat;
  }
  const controle={};
  function franchir(A,s,dir,distance,dt,c){
    const pieton=A.role==='marche',large=!!A.rosalie;
    const r=pieton?.282:large?.698:.338;
    const ar=pieton?0:A.f.Ar.z-(large?.11:.116),av=pieton?0:A.f.Av.z+(large?.11:.116);
    c.largeur=r;c.av=av;c.ar=ar;
    c.voie=voie(Pj,A,s,dir);
    c.obstacle=null;
    if(!data.contacts||distance<1e-8)return distance;
    const n=Math.ceil(distance/.098);
    const temp=data.contacts;
    let x=Pj.x,z=Pj.z;
    temp.preparer(Pj);
    const yaw=Number.isFinite(A.yaw)?A.yaw:Math.atan2(dir*Pj.tx,dir*Pj.tz);
    let fx=Math.sin(yaw),fz=Math.cos(yaw);
    let marge=temp.ecartMobile(x+ar*fx,sol(x,z),z+ar*fz,r,(av-ar)*fx,(av-ar)*fz);
    for(let i=1;i<=n;i++){
      const u=i/n;
      voie(controle,A,s+dir*u*distance,dir);
      const angle=Math.atan2(dir*controle.tx,dir*controle.tz)-yaw;
      const cap=yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*Math.min(1,dt*4)*u;
      const ax=Math.sin(cap),az=Math.cos(cap);
      const X=controle.x,Z=controle.z,Y=sol(X,Z);
      const libre=temp.ecartMobile(X+ar*ax,Y,Z+ar*az,r,(av-ar)*ax,(av-ar)*az);
      if(libre<Math.min(0,marge)-1e-6){
        c.obstacle='passage occupé';
        return (i-1)/n*distance;
      }
      // Aux quatre angles du châssis, ou devant la roue d'un vélo.
      // Pour les passants c'est l'axe entier qui compte (test ci-dessus).
      for(let j=0;j<(large?4:1);j++){
        const l=large?(j%2?.35:-.35):0;
        const f=j<2?av:ar;
        const px=x+fx*f-fz*l,pz=z+fz*f+fx*l;
        const dx=X+ax*f-az*l-px,dz=Z+az*f+ax*l-pz;
        const q=temp.avancer(px,Y,pz,dx,dz,large?.35:r,true);
        if(q.objet){
          c.obstacle=q.objet;
          return (i-1)/n*distance;
        }
      }
      x=X;z=Z;fx=ax;fz=az;marge=libre;
    }
    return distance;
  }
  // place la monture à l'abscisse s du chemin (sens dir), à la vitesse v ; renvoie {x, y, z, yaw}
  const appuiVelo=(x,z)=>appui(data,x,z);
  function piloter(A, s, dir, v, dt, out, libre=null) {
    if(!libre)voie(Pj,A,s,dir);
    const {x,z}=libre||Pj;
    const yawT = Math.atan2(dir * Pj.tx, dir * Pj.tz);
    if(libre)A.yaw=libre.cap;
    else if (Number.isNaN(A.yaw)) A.yaw = yawT;
    else A.yaw += (((yawT - A.yaw) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 4);
    const fx = Math.sin(A.yaw), fz = Math.cos(A.yaw);
    const solRoue=A.role==='vtt'?appuiVelo:sol;
    let y = solRoue(x, z, s), tangage = 0;
    if (A.role !== 'marche') {
      const za = A.f.Av.z, zr = A.f.Ar.z, ya = solRoue(x + fx * za, z + fz * za, s + dir * za), yr = solRoue(x + fx * zr, z + fz * zr, s + dir * zr);
      tangage = Math.atan2(ya - yr, za - zr); y = yr + (ya - yr) * (-zr / (za - zr));
      A.roue += v * dt / A.f.R; A.manivelle += v * dt / (A.role === 'ville' ? 3.2 : 5.2) * Math.PI * 2;
      A.velo.av.rotation.x = A.velo.ar.rotation.x = A.roue % (Math.PI * 2);
      A.velo.ped.rotation.x = A.manivelle % (Math.PI * 2);
      if (A.rosalie) A.rosalie.traverse(o => { if (o.userData.roue) o.rotation.x = A.roue * A.f.R / .26; });
      pedaler(A, dt);
    } else marcher(A,dt,v,x,y,z,fx,fz,true);
    A.rig.position.set(x, y, z);
    A.rig.rotation.set(-tangage, A.yaw, 0, 'YXZ');
    out.x = x; out.y = y; out.z = z; out.yaw = A.yaw;
    return out;
  }
  function plusProche(x, z) {
    let s=0,bd=Infinity;
    for(let i=0;i<chemin.N;i++){
      const j=(i+1)%chemin.N;
      const X=chemin.X[i],Z=chemin.Z[i],dx=chemin.X[j]-X,dz=chemin.Z[j]-Z;
      const u=clamp(((x-X)*dx+(z-Z)*dz)/(dx*dx+dz*dz||1),0,1);
      const d=(X+dx*u-x)**2+(Z+dz*u-z)**2;
      if(d<bd){bd=d;s=chemin.S[i]+u*(chemin.S[i+1]-chemin.S[i]);}
    }
    chemin.en(s,Pj);
    return {s,d:Math.sqrt(bd),tx:Pj.tx,tz:Pj.tz};
  }
  // distance (m, le long du chemin) au promeneur le plus proche devant le joueur dans sa voie, et sa vitesse dans notre sens
  function devant(s0, dir, lat0, largeur) {
    let best = {d: 1e9, v: 0};
    for (const e of sorties) {
      if (!e.actif) continue;
      for (const A of e.membres) {
        const sm = e.s + e.dir * (A.a || 0), lat = e.lat + e.dir * (A.b || 0);
        const d = chemin.wrap((sm - s0) * dir);
        if (d > 0 && d < 30 && Math.abs(lat - lat0) < largeur + e.demi + .25 && d < best.d) best = {d, v: e.v * (e.dir === dir ? 1 : -1)};
      }
    }
    return best;
  }
  const api = {
    group, chemin, update, monture, piloter, franchir, plusProche, devant,
    etat: () => ({...stats, zone: nZone}),
    suivi(k = 0, genre) {
      let n = 0;
      for (const e of sorties) {
        if (genre === '#') { if (e.k !== k || !e.actif) continue; }
        else if (!e.actif || (genre && e.genre !== genre) || n++ !== k) continue;
        const A = e.membres[0]; if (!A) return null;
        const fx = Math.sin(A.yaw), fz = Math.cos(A.yaw);
        suiviOut[0] = A.rig.position.x; suiviOut[1] = A.rig.position.y; suiviOut[2] = A.rig.position.z; suiviOut[3] = fx; suiviOut[4] = fz;
        return suiviOut;
      }
      return null;
    },
    // pose une sortie du genre voulu au point du chemin le plus proche de (x, z)
    placer(genre, x, z, dir = 1) {
      let bi = 0, bd = 1e18;
      for (let i = 0; i < chemin.N; i++) { const d = (chemin.X[i] - x) ** 2 + (chemin.Z[i] - z) ** 2; if (d < bd) { bd = d; bi = i; } }
      const e = sorties.find(o => !o.actif && o.k >= cible) || sorties.find(o => !o.actif) || sorties[sorties.length - 1];
      if (e.actif) eteindre(e);
      if (!composer(e, genre, cond)) return false;
      e.s = chemin.S[bi]; e.dir = dir; e.lat = dir * e.voie; e.latV = 0; e.v = e.vBase; e.actif = true;
      for (const A of e.membres) { A.yaw = NaN; }
      return e.k;
    },
  };
  return api;
}
