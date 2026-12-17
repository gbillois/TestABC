// Équipages en modèles 3D : l'aventurier roux et Arlen, les deux héros des Voyageurs du temps (modèles du propriétaire,
// squelette Mixamo, fichiers préparés pour le château : personnages/<nom>.bin + .jpg). Ils sont posés assis par le calcul
// (voyageurs/heros.js : bassin, dos, jambes, bras par cinématique inverse jusqu'aux prises) à la place des personnages en
// code de crew.js, avec la même interface : {root, mount, hide, pose, cameraPosition}.
//  - voile : assis au vent sur le plat-bord, tourné vers l'intérieur, penché dehors quand le bateau gîte ; la main arrière
//    sur le stick de barre, la main avant sur l'écoute ; la tête vers l'avant ;
//  - kayak : jambes allongées, mains sur la pagaie ; moteur : main sur la barre franche ; pédalo : jambes sur le pédalier.
import * as T from 'three';
import {creerHeros} from './voyageurs/heros.js';

const DOSSIER = './personnages/';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const clamp = T.MathUtils.clamp;
// Hauteur du bassin (os Hips) au-dessus du point d'assise.
const BASSIN = .1;

// Place du siège dans le repère du pont (x vers l'avant, y vers le haut, z vers tribord), celle de crew.js.
function siege(id, sail, w) {
  const cat = id === 'dart', opt = id === 'optimist', pedal = id === 'pedales', motor = id === 'zodiac', kayak = id === 'kayak';
  const x = kayak ? -.202 : motor ? -.971 : pedal ? -.226 : cat ? -1.039 : opt ? -.49 : id === 'barque' ? -.892 : -1.27;
  const y = kayak ? .228 : motor ? .612 : pedal ? .692 : cat ? .612 : opt ? .449 : id === 'barque' ? .501 : .493;
  const z = sail ? w * (cat ? 1.013 : opt ? .442 : .653) : motor ? -.106 : pedal ? -.339 : id === 'barque' ? -.293 : 0;
  return V(x, y, z);
}

// nom : 'aventurier' ou 'arlen' ; taille : 1 pour un adulte (1,70 m), moins pour un enfant (Optimist).
export function createCrew({nom = 'aventurier', taille = 1} = {}) {
  const root = new T.Group();
  root.name = 'Équipage (' + nom + ')';
  let H = null, elapsed = 0, windward = 1;
  creerHeros(nom, {base: DOSSIER, ombre: true}).then(h => {
    H = h;
    root.add(h.groupe);
    h.groupe.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }).catch(e => console.warn('équipage', e));

  const inv = new T.Matrix4(), eDos = new T.Euler(0, 0, 0, 'YXZ'), eTete = new T.Euler(0, 0, 0, 'YXZ');
  const toModel = p => p.applyMatrix4(inv);
  function mount(deck, s) {
    if (root.parent !== deck) deck.add(root);
    root.visible = true; elapsed = 0; windward = -s.side || 1;
  }
  function hide() { root.visible = false; }

  function pose(spec, s, dt, chase, visible) {
    root.visible = !!visible && !!chase;
    if (!visible || !H) return;
    elapsed += dt;
    const id = spec.id, sail = spec.type === 'voile', kayak = id === 'kayak', pedal = id === 'pedales';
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
    if (sail) {
      const aftLeft = left.x < 0;
      const tiller = s.grip ? V(...s.grip) : V(seat.x - .126, seat.y + .334, seat.z - .315 * w);
      const sheet = V(seat.x + .42, seat.y + .3, seat.z - .36 * w);
      mainG = aftLeft ? tiller : sheet; mainD = aftLeft ? sheet : tiller;
    } else if (kayak && s.paddleGrips) {
      mainG = V().copy(s.paddleGrips[0]); mainD = V().copy(s.paddleGrips[1]);
    } else if (motor) {
      const angle = (s.rudder || 0) * .84, up = .164 * Math.sin(.47 - angle);
      mainG = V(-.247 + .25 * up + (id === 'barque' ? .05 : 0), .922 + up - (id === 'barque' ? .1 : 0), -.108 - .164 * Math.cos(.47 - angle));
      mainD = V(seat.x + .45, seat.y + .2, seat.z + .25);
    } else if (pedal) {
      mainD = V(.648, .924, 0); mainG = V(.064, .881, -.527);
    } else {
      mainG = V(seat.x + .4, seat.y + .15, seat.z - .2); mainD = V(seat.x + .4, seat.y + .15, seat.z + .2);
    }
    toModel(mainG); toModel(mainD);
    poleG = V(.7, -1, -.4); poleD = V(-.7, -1, -.4);
    H.asseoir({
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
