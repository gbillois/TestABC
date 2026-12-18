// Montures garées (demande du propriétaire) : un vélo devant la maison bleue, sur le trottoir à côté du portillon, et la
// Rosalie au bord du chemin de la plage. En s'en approchant à pied, un grand bouton PRENDRE LE VÉLO / PRENDRE LA ROSALIE
// apparaît (simple.js) : on part autour du lac (autour.js). Pendant la balade, l'objet garé est caché.
import * as T from 'three';
import {TOUR, largeur} from './chemin.js';
import {portillon} from './impasse.js';

function velo() {
  const g = new T.Group();
  const cadre = new T.MeshStandardMaterial({color: 0x1d5fa8, roughness: .45, metalness: .5});
  const noir = new T.MeshStandardMaterial({color: 0x161616, roughness: .85});
  const acier = new T.MeshStandardMaterial({color: 0xb9bcc0, roughness: .35, metalness: .8});
  const R = .34, ar = -.52, av = .54;
  for (const z of [ar, av]) {
    const pneu = new T.Mesh(new T.TorusGeometry(R, .028, 8, 28).rotateY(Math.PI / 2), noir); pneu.position.set(0, R, z); g.add(pneu);
    const jante = new T.Mesh(new T.TorusGeometry(R - .04, .008, 4, 24).rotateY(Math.PI / 2), acier); jante.position.set(0, R, z); g.add(jante);
    const moyeu = new T.Mesh(new T.CylinderGeometry(.025, .025, .1, 8).rotateZ(Math.PI / 2), acier); moyeu.position.set(0, R, z); g.add(moyeu);
  }
  const tube = (a, b, r = .018, mat = cadre) => {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A);
    const m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 8), mat);
    m.position.copy(A).add(B).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    g.add(m);
  };
  const pedalier = [0, .3, -.02], selle = [0, .86, -.2], direction = [0, .86, .42], potence = [0, .98, .4];
  tube(pedalier, selle); tube(selle, direction); tube(pedalier, direction, .022);
  tube(pedalier, [0, R, ar]); tube(selle, [0, R, ar], .014);
  tube(direction, [0, R, av], .016, acier); tube(direction, potence, .016, acier);
  tube([-.27, 1.0, .36], [.27, 1.0, .36], .014, acier);
  for (const s of [-1, 1]) { const p = new T.Mesh(new T.CylinderGeometry(.02, .02, .1, 8).rotateZ(Math.PI / 2), noir); p.position.set(s * .3, 1.0, .36); g.add(p); }
  const sel = new T.Mesh(new T.BoxGeometry(.13, .05, .26), noir); sel.position.set(0, .9, -.22); g.add(sel);
  const ped = new T.Mesh(new T.CylinderGeometry(.08, .08, .04, 14).rotateZ(Math.PI / 2), acier); ped.position.set(.05, .3, -.02); g.add(ped);
  // béquille, côté gauche : le vélo penche un peu dessus
  tube([-.03, .3, -.08], [-.17, 0, -.2], .011, acier);
  const v = new T.Group(); g.rotation.z = .1; v.add(g);
  return v;
}

function rosalie() {
  // Comme celle des promeneurs : châssis vert, quatre roues, banquette crème, toit rayé rouge et blanc sur quatre montants.
  const g = new T.Group();
  const vert = new T.MeshStandardMaterial({color: 0x2f7d4a, roughness: .5, metalness: .3});
  const noir = new T.MeshStandardMaterial({color: 0x1b1b1b, roughness: .8});
  const creme = new T.MeshStandardMaterial({color: 0xf3efe2, roughness: .6});
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 8; const c2 = cv.getContext('2d');
  for (let i = 0; i < 8; i++) { c2.fillStyle = i % 2 ? '#f4f1ea' : '#c8262a'; c2.fillRect(i * 8, 0, 8, 8); }
  const toile = new T.MeshStandardMaterial({map: new T.CanvasTexture(cv), roughness: .8, side: T.DoubleSide});
  const zA = .95, zR = -.95, lx = .62;
  for (const x of [-lx, lx]) for (const z of [zA, zR]) {
    const r = new T.Mesh(new T.CylinderGeometry(.26, .26, .08, 16).rotateZ(Math.PI / 2), noir); r.position.set(x, .26, z); g.add(r);
  }
  const bx = (mat, sx, sy, sz, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), mat); m.position.set(x, y, z); g.add(m); };
  bx(vert, 2 * lx, .06, zA - zR, 0, .3, 0);
  for (const x of [-lx, lx]) bx(vert, .05, .05, zA - zR + .2, x, .45, 0);
  bx(vert, 1.0, .28, .36, 0, .46, -.3);                                         // caisson sous la banquette
  bx(creme, 1.1, .08, .45, 0, .62, -.3);
  bx(creme, 1.1, .5, .06, 0, .87, -.54);
  const hToit = 1.95;
  for (const x of [-lx, lx]) for (const z of [zA - .1, zR + .1]) bx(vert, .04, hToit - .3, .04, x, .3 + (hToit - .3) / 2, z);
  const toit = new T.Mesh(new T.BoxGeometry(2 * lx + .3, .04, zA - zR + .2), toile); toit.position.set(0, hToit, 0); g.add(toit);
  for (const sx of [-1, 1]) { const b = new T.Mesh(new T.PlaneGeometry(zA - zR + .2, .18), toile); b.rotation.y = Math.PI / 2; b.position.set(sx * (lx + .15), hToit - .1, 0); g.add(b); }
  const volant = new T.Mesh(new T.TorusGeometry(.17, .02, 6, 16), noir); volant.position.set(0, .95, .35); volant.rotation.x = -.9; g.add(volant);
  for (const sx of [-.32, .32]) { const p = new T.Mesh(new T.CylinderGeometry(.07, .07, .03, 12).rotateZ(Math.PI / 2), noir); p.position.set(sx, .42, .5); g.add(p); }
  return g;
}

// le point du chemin de gravillon le plus proche de (x, z) : position du bord, cap le long du chemin
function bordDuChemin(x, z, cote = 1) {
  const n = TOUR.length / 2;
  let best = 0, bd = Infinity;
  for (let i = 0; i < n; i++) { const d = (TOUR[2 * i] - x) ** 2 + (TOUR[2 * i + 1] - z) ** 2; if (d < bd) { bd = d; best = i; } }
  const a = (best + n - 1) % n, b = (best + 1) % n;
  const tx = TOUR[2 * b] - TOUR[2 * a], tz = TOUR[2 * b + 1] - TOUR[2 * a + 1], l = Math.hypot(tx, tz);
  const ux = tx / l, uz = tz / l, d = largeur[best] / 2 + 1.1;
  return {x: TOUR[2 * best] - uz * d * cote, z: TOUR[2 * best + 1] + ux * d * cote, yaw: Math.atan2(ux, uz)};
}

// Réserver la place et le dégagement de la voiturette sur le sable,
// même lorsqu'elle est en promenade.
export function emplacementRosalie(data) {
  const p=bordDuChemin(783,452,1);
  return data.heightAt(p.x,p.z)<0?bordDuChemin(783,452,-1):p;
}

export function createGarage(data) {
  const group = new T.Group(); group.name = 'montures-garees';
  const places = [];
  const poser = (obj, type, nom, x, z, yaw) => {
    obj.position.set(x, data.groundAt(x, z), z);
    obj.rotation.y = yaw;
    obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    group.add(obj);
    obj.name=nom;
    if(type==='vtt')data.contacts?.personne(obj,.238,.68,.67,1.1);
    else data.contacts?.personne(obj,.697,.65,.65,1.85);
    places.push({type, nom, x, z, obj});
  };
  // le vélo : sur le trottoir, à 2,2 m du portillon côté lac, un peu au sud, le long de la clôture (nord-sud)
  poser(velo(), 'vtt', 'le vélo', portillon[0] + 2.2, portillon[1] + 2.4, 0);
  // la Rosalie : au bord du chemin, à l'entrée de la plage, côté terre
  {
    const q = emplacementRosalie(data);
    poser(rosalie(), 'rosalie', 'la Rosalie', q.x, q.z, q.yaw);
  }
  return {
    group, places,
    // la monture garée la plus proche à moins de r mètres
    proche(x, z, r = 3) {
      let best = null, bd = r;
      for (const p of places) { const d = Math.hypot(p.x - x, p.z - z); if (d < bd && p.obj.visible) { bd = d; best = p; } }
      return best;
    },
    // pendant la balade, la monture garée du même type est cachée
    cacher(type) { for (const p of places) p.obj.visible = p.type !== type; },
  };
}
