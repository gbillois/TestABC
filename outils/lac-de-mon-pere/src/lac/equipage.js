// Équipages en modèles 3D : l'aventurier roux et Arlen, les deux héros des Voyageurs du temps (modèles du propriétaire,
// squelette Mixamo, fichiers préparés pour le château : personnages/<nom>.bin + .jpg). Ils sont posés assis par le calcul
// (voyageurs/heros.js : bassin, dos, jambes, bras par cinématique inverse jusqu'aux prises) à la place des personnages en
// code de crew.js, avec la même interface : {root, mount, hide, pose, cameraPosition}.
//  - voile : assis au vent sur le plat-bord, tourné vers l'intérieur, penché dehors quand le bateau gîte ; la main arrière
//    sur le stick de barre, la main avant sur l'écoute ; la tête vers l'avant ;
//  - kayak : jambes allongées, mains sur la pagaie ; moteur : main sur la barre franche ; pédalo : jambes sur le pédalier.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {creerHeros} from './voyageurs/heros.js';

const DOSSIER = './personnages/';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const clamp = T.MathUtils.clamp;
// Hauteur du bassin (os Hips) au-dessus du point d'assise.
const BASSIN = .1;

// ---- Tenues variées : les zones du corps sont reconnues par les os qui portent chaque sommet (la texture est un atlas en
// petits morceaux, on ne peut pas y découper les vêtements). Tête : cheveux (les texels saturés et sombres, pas la peau) ;
// buste et bras : le haut (veste, gilet de sauvetage) ; cuisses et jambes : le pantalon. La texture garde ses ombres et
// ses plis (luminance), seule la teinte change.
export const CHEVEUX = [null, '#2a1c12', '#4a2f1b', '#8a6a3a', '#c9a860', '#141414', '#7d7a76', '#6b3a1e'];
// (toujours recolorés : la tenue d'origine des modèles est médiévale)
export const HAUTS = ['#c8302a', '#1f3a63', '#e6b422', '#f07f1d', '#2d7d4f', '#e9e8e4', '#3b7fc4', '#7a1f3d'];
export const BAS = ['#1d2433', '#2f3d55', '#6b6250', '#151515', '#3d5a80', '#5a5a5a'];
const geoRegions = new WeakMap();
function regions(h) {
  const ge = h.mesh.geometry;
  if (geoRegions.has(ge)) return;
  const names = h.os.map(b => b.name), si = ge.attributes.skinIndex, sw = ge.attributes.skinWeight, n = si.count;
  const kind = names.map(nm => /Head|Neck/.test(nm) ? 0 : /Hand/.test(nm) ? 3 : /UpLeg|(Left|Right)Leg$/.test(nm) ? 2 : /Foot|Toe/.test(nm) ? 3 : 1);
  const reg = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) reg[i * 4 + kind[si.getComponent(i, k)]] += sw.getComponent(i, k);
  // aventurier : sous la ceinture, ce qui reste de la tunique (le haut de la jupette) prend la couleur du pantalon
  if (h.nom === 'aventurier') {
    const pos = ge.attributes.position, ceinture = h.P[names.indexOf('Hips')].y + .06;
    for (let i = 0; i < n; i++) if (pos.getY(i) < ceinture && reg[i * 4 + 3] < .5) { reg[i * 4] = reg[i * 4 + 1] = 0; reg[i * 4 + 2] = 2; }
  }
  ge.setAttribute('region', new T.BufferAttribute(reg, 4));
  geoRegions.set(ge, true);
}
// La tunique de l'aventurier descend en jupette jusqu'à mi-cuisse (demande du propriétaire : « enlève-lui la jupette ») :
// on retire du maillage (partagé par toutes ses copies) les triangles de ce pan, sous la ceinture et à plus de 10 cm de
// l'axe des cuisses ; dessous, les jambes du pantalon sont déjà modelées.
const sansJupe = new WeakSet();
function oterJupette(h) {
  const ge = h.mesh.geometry;
  if (h.nom !== 'aventurier' || sansJupe.has(ge)) return;
  sansJupe.add(ge);
  const nm = h.os.map(b => b.name), Pb = k => h.P[nm.indexOf(k)];
  const cuisses = [[Pb('LeftUpLeg'), Pb('LeftLeg')], [Pb('RightUpLeg'), Pb('RightLeg')]];
  const aine = Pb('LeftUpLeg').y, ceinture = Pb('Hips').y + .06, coupe = aine - .03, bas = Pb('LeftLeg').y + .1;
  const pos = ge.attributes.position, v = V(), q = V(), jupe = new Uint8Array(pos.count);
  // point de l'axe de la cuisse la plus proche à la hauteur du sommet (au-dessus de l'aine : l'axe prolongé vers le haut)
  const axe = (a, b, y) => { const t = (y - a.y) / (b.y - a.y); return q.lerpVectors(a, b, t); };
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (v.y > ceinture || v.y < bas) continue;
    let d = 1e9, best = null;
    for (const [a, b] of cuisses) { const c = axe(a, b, v.y), dd = Math.hypot(v.x - c.x, v.z - c.z); if (dd < d) { d = dd; best = c.clone(); } }
    if (v.y < coupe) { jupe[i] = d > .1 ? 1 : 0; continue; }
    // de l'aine à la ceinture : le pan évasé est resserré sur les cuisses et le bassin (rayon permis : 10 cm en bas, 16 à la ceinture)
    const r = .1 + .06 * clamp((v.y - coupe) / (ceinture - coupe), 0, 1);
    if (d > r) { const k = r / d; pos.setXYZ(i, best.x + (v.x - best.x) * k, v.y, best.z + (v.z - best.z) * k); }
  }
  pos.needsUpdate = true;
  const idx = ge.index ? ge.index.array : Array.from({length: pos.count}, (_, i) => i), garde = [];
  for (let k = 0; k < idx.length; k += 3) if (!(jupe[idx[k]] && jupe[idx[k + 1]] && jupe[idx[k + 2]])) garde.push(idx[k], idx[k + 1], idx[k + 2]);
  ge.setIndex(garde);
  ge.computeVertexNormals();
}
export function habiller(h, {cheveux, haut, bas}) {
  oterJupette(h);
  regions(h);
  const col = c => c ? new T.Color(c) : new T.Color(0, 0, 0);
  const u = {hairCol: {value: col(cheveux)}, topCol: {value: col(haut)}, legCol: {value: col(bas)},
    use: {value: new T.Vector3(cheveux ? 1 : 0, haut ? 1 : 0, bas ? 1 : 0)}};
  const m = h.mesh.material;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'attribute vec4 region;\nvarying vec4 vRegion;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRegion = region;');
    sh.fragmentShader = 'varying vec4 vRegion;\nuniform vec3 hairCol, topCol, legCol, use;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        vec3 c = diffuseColor.rgb;
        float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = (mx - mn) / max(mx, 1e-3);
        float lum = dot(c, vec3(.3, .59, .11));
        // cheveux : sur la tête, les texels saturés et plus sombres que la peau
        float hair = vRegion.x * smoothstep(.42, .58, sat) * smoothstep(.42, .22, mx) * use.x;
        diffuseColor.rgb = mix(diffuseColor.rgb, hairCol * clamp(lum / .1, .35, 1.8), hair);
        // haut et pantalon : la teinte choisie, éclairée comme le tissu d'origine
        float top = smoothstep(.5, .9, vRegion.y) * use.y, leg = smoothstep(.5, .9, vRegion.z) * use.z;
        diffuseColor.rgb = mix(diffuseColor.rgb, topCol * clamp(lum / .22, .45, 1.5), top);
        // (2 : l'ancienne tunique, un tissu clair : éclairée par rapport à sa propre luminance)
        diffuseColor.rgb = mix(diffuseColor.rgb, legCol * clamp(lum / (vRegion.z > 1.5 ? .5 : .12), .5, 1.6), leg);
      }`);
  };
  m.customProgramCacheKey = () => 'equipage';
  m.needsUpdate = true;
}
// Gilet de sauvetage (demande du propriétaire : en bateau, tout le monde en porte un) : une coque ovale de mousse autour du
// buste, du haut des hanches au bas du cou, un col épais, deux sangles noires à boucle ; accrochée à l'os du milieu du dos
// (Spine1), elle suit le buste dans toutes les poses. Orange, rouge ou jaune, comme ceux de l'école de voile.
const GILETS = [0xf26a1b, 0xe8342a, 0xf2c418, 0xf26a1b];
const geoGilet = new Map();
function gilet(h, couleur) {
  const nm = h.os.map(b => b.name), P = k => h.P[nm.indexOf(k)], os = h.os[nm.indexOf('Spine1')];
  if (!os || !P('Neck') || !P('Hips')) return;
  // (s'arrête sous les aisselles, ajusté au buste mesuré sur le modèle — ±0,15 à 0,17 m de large, ±0,13 m de profondeur —,
  // deux bretelles étroites montent jusqu'au col : les bras restent dehors, comme avec un vrai gilet à emmanchures)
  const y0 = P('Hips').y + .1, yA = P('LeftArm').y, y1 = yA - .09, hy = y1 - y0, c = P('Spine1');
  const larg = .172 * Math.abs(P('LeftArm').x - P('RightArm').x) / .39;
  const cle = h.nom + larg.toFixed(3) + hy.toFixed(3);
  if (!geoGilet.has(cle)) {
    const coque = new T.CylinderGeometry(larg * .95, larg, hy, 18, 1, true).scale(1, 1, .86);
    const haut = P('Neck').y - .02 - y1, bret = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) bret.push(new T.BoxGeometry(.06, haut, .035).translate(sx * larg * .5, hy / 2 + haut / 2, sz * larg * .78));
    const col = new T.TorusGeometry(larg * .48, .03, 6, 16).rotateX(Math.PI / 2).scale(1, 1, 1.25).translate(0, hy / 2 + haut, -.005);
    geoGilet.set(cle, {coque, col: mergeGeometries([col, ...bret]), sangle: new T.BoxGeometry(larg * 2.04, .03, larg * 1.78)});
  }
  const g = geoGilet.get(cle);
  const mat = new T.MeshStandardMaterial({color: couleur, roughness: .55, side: T.DoubleSide});
  const noir = new T.MeshStandardMaterial({color: 0x161616, roughness: .6});
  const v = new T.Group();
  v.add(new T.Mesh(g.coque, mat), new T.Mesh(g.col, mat));
  for (const dy of [-.3, .1]) { const sg = new T.Mesh(g.sangle, noir); sg.position.y = dy * hy; sg.scale.set(1, 1, .5); v.add(sg); }
  // (dans le repère de l'os au repos, aligné sur celui du modèle : le centre du buste, un peu en avant)
  v.position.set(-c.x, (y0 + y1) / 2 - c.y, .015 - c.z);
  v.name = 'gilet';
  os.add(v);
}

// Poulie d'écoute de grand-voile de chaque bateau (repère du pont) : l'écoute part de là jusqu'à la main.
const POULIE = {caravelle: [-2.18, .46, 0], optimist: [-.58, .26, 0], dart: [-1.49, .613, 0]};

// Place du siège dans le repère du pont (x vers l'avant, y vers le haut, z vers tribord), celle de crew.js.
function siege(id, sail, w) {
  const cat = id === 'dart', opt = id === 'optimist', pedal = id === 'pedales', motor = id === 'zodiac', kayak = id === 'kayak';
  const x = kayak ? -.202 : motor ? -.971 : pedal ? -.226 : cat ? -1.039 : opt ? -.49 : id === 'barque' ? -.892 : -1.27;
  // (Optimist : l'enfant assis sur le plat-bord, plus haut et plus dehors que le fond du cockpit ; vérificateur : « à genoux »)
  const y = kayak ? .228 : motor ? .612 : pedal ? .692 : cat ? .74 : opt ? .53 : id === 'barque' ? .501 : .493;
  const z = sail ? w * (cat ? 1.12 : opt ? .5 : .653) : motor ? -.106 : pedal ? -.339 : id === 'barque' ? -.293 : 0;
  return V(x, y, z);
}

// nom : 'aventurier' ou 'arlen' ; taille : 1 pour un adulte (1,70 m), moins pour un enfant (Optimist).
export function createCrew({nom = 'aventurier', taille = 1, tenue = null, graine = 0} = {}) {
  const root = new T.Group();
  root.name = 'Équipage (' + nom + ')';
  let H = null, elapsed = 0, windward = 1;
  // L'écoute tenue en main : de la poulie à la main, un peu de mou.
  const rope = new T.Mesh(new T.CylinderGeometry(.006, .006, 1, 6), new T.MeshStandardMaterial({color: 0xd9d2c0, roughness: .8}));
  rope.visible = false;
  let deckRef = null;
  creerHeros(nom, {base: DOSSIER, ombre: true}).then(h => {
    H = h;
    const pick = (a, k) => a[(graine * k + 3) % a.length];
    habiller(h, tenue || {cheveux: pick(CHEVEUX, 5), haut: pick(HAUTS, 7), bas: pick(BAS, 3)});
    // Un enfant n'est pas un adulte réduit : tête proportionnellement plus grosse (vérificateur).
    if (taille < .85) { const head = h.os[h.J.Head]; if (head) head.scale.setScalar(1 + (1 - taille) * .6); }
    gilet(h, GILETS[(graine * 3 + 1) % GILETS.length]);
    root.add(h.groupe);
    h.groupe.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }).catch(e => console.warn('équipage', e));

  const inv = new T.Matrix4(), eDos = new T.Euler(0, 0, 0, 'YXZ'), eTete = new T.Euler(0, 0, 0, 'YXZ');
  const toModel = p => p.applyMatrix4(inv);
  function mount(deck, s) {
    if (root.parent !== deck) deck.add(root);
    if (rope.parent !== deck) deck.add(rope);
    deckRef = deck;
    root.visible = true; elapsed = 0; windward = -s.side || 1;
  }
  function hide() { root.visible = false; rope.visible = false; }

  function pose(spec, s, dt, chase, visible) {
    root.visible = !!visible && !!chase;
    if (!visible || !H) return;
    elapsed += dt;
    const id = spec.like || spec.id, sail = spec.type === 'voile', kayak = id === 'kayak', pedal = id === 'pedales';
    const motor = id === 'zodiac' || id === 'barque';
    windward = sail ? T.MathUtils.damp(windward, -s.side || windward, 6, dt) : 1;
    const w = Math.sign(windward) || 1;
    const seat = siege(id, sail, windward);
    // Orientation : le modèle regarde vers +z ; on le tourne pour qu'il regarde la direction voulue dans le pont.
    const dir = sail ? V(.35, 0, -w).normalize() : V(1, 0, 0);
    const theta = Math.atan2(dir.x, dir.z);
    root.position.copy(seat);
    root.rotation.set(0, theta, 0);
    root.scale.setScalar(taille);
    root.updateMatrix();
    inv.copy(root.matrix).invert();
    // Le dos : au rappel, penché dehors (en arrière pour lui) d'autant plus que le bateau gîte ; au moteur, un peu tourné.
    const heel = Math.abs(s.heel || 0);
    const hike = sail ? clamp(.12 + heel * 1.4, 0, .55) : 0;
    eDos.set(sail ? -hike : kayak ? .12 + .08 * Math.sin(s.phase || 0) : motor ? .05 : .02,
      motor ? -.25 : 0, 0, 'YXZ');
    // La tête regarde vers l'avant du bateau (ou vers la voile), avec un peu de vie.
    const fwd = V(1, 0, 0).applyAxisAngle(V(0, 1, 0), -theta);
    const yaw = clamp(Math.atan2(fwd.x, fwd.z) * .75, -1.1, 1.1);
    eTete.set(-.08 + .04 * Math.sin(elapsed * .6), yaw + .08 * Math.sin(elapsed * .37), 0, 'YXZ');
    // Les mains, dans le repère du pont, puis dans celui du modèle.
    const left = V(Math.cos(theta), 0, -Math.sin(theta));        // la gauche du modèle, dans le pont
    let mainG, mainD, poleG, poleD;
    let sheetHand = null;
    if (sail) {
      const aftLeft = left.x < 0;
      const tiller = s.grip ? V(...s.grip) : V(seat.x - .126, seat.y + .334, seat.z - .315 * w);
      // La main d'écoute : sur l'écoute, entre la poulie et la poitrine, à 40 cm devant l'épaule.
      const block = V(...(POULIE[id] || [seat.x - .6, seat.y, 0]));
      const chest = V(seat.x + .1, seat.y + .55 * taille, seat.z - .25 * w * taille);
      const sheet = chest.clone().lerp(block, Math.min(.7, .42 / Math.max(.3, chest.distanceTo(block))));
      sheetHand = sheet.clone();
      mainG = aftLeft ? tiller : sheet; mainD = aftLeft ? sheet : tiller;
    } else if (kayak && s.paddleGrips) {
      mainG = V().copy(s.paddleGrips[0]); mainD = V().copy(s.paddleGrips[1]);
    } else if (motor && deckRef?.userData.motor) {
      // Barre franche du moteur : le moteur pivote avec la barre, la main gauche sur la poignée.
      const m = deckRef.userData.motor;
      m.rotation.y = -(s.rudder || 0) * .45;
      m.updateMatrix();
      mainG = deckRef.userData.tillerTip.clone().applyMatrix4(m.matrix);
      mainD = V(seat.x + .4, seat.y + .12, seat.z + .22);
    } else if (motor) {
      const angle = (s.rudder || 0) * .84, up = .164 * Math.sin(.47 - angle);
      mainG = V(-.247 + .25 * up + (id === 'barque' ? .05 : 0), .922 + up - (id === 'barque' ? .1 : 0), -.108 - .164 * Math.cos(.47 - angle));
      mainD = V(seat.x + .45, seat.y + .2, seat.z + .25);
    } else if (pedal) {
      mainD = V(.648, .924, 0); mainG = V(.064, .881, -.527);
    } else {
      mainG = V(seat.x + .4, seat.y + .15, seat.z - .2); mainD = V(seat.x + .4, seat.y + .15, seat.z + .2);
    }
    // L'écoute : de la poulie jusqu'à la main, puis un bout de mou qui pend.
    rope.visible = !!sheetHand && root.visible;
    if (sheetHand) {
      const a = V(...(POULIE[id] || [seat.x - .6, seat.y, 0])), b = sheetHand, d = b.clone().sub(a);
      rope.position.copy(a).addScaledVector(d, .5);
      rope.scale.set(1, d.length(), 1);
      rope.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    }
    toModel(mainG); toModel(mainD);
    poleG = V(.7, -1, -.4); poleD = V(-.7, -1, -.4);
    H.asseoir({
      // (catamaran : assis sur la coque au vent, genoux pliés, pieds sur le trampoline — vérificateur : jambes tendues au milieu)
      bassin: V(0, BASSIN, 0), dos: eDos, tete: eTete, jambes: kayak ? 'kayak' : 'banc',
      mainG, mainD, poleG, poleD, paumeG: V(-.3, .2, 1), paumeD: V(.3, .2, 1), serre: 1.1,
    });
  }

  const eye = V();
  function cameraPosition() {
    if (!H) return root.localToWorld(eye.set(0, 1.2, 0));
    eye.copy(H.tete()).add(V(0, .08, .12));
    return H.groupe.localToWorld(eye);
  }
  return {root, mount, hide, pose, cameraPosition, ready: () => !!H};
}
