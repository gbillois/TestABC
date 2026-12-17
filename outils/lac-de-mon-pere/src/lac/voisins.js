// D'autres navigateurs sur le lac : des bateaux de l'école de voile (une Caravelle, un Dart 16, des Optimist) et deux
// planches à voile, chacun avec son équipage. Ils naviguent seuls : un pilote choisit des marques en eau libre, tire des
// bords quand le vent vient de l'avant et s'écarte des hauts-fonds. La physique est celle des bateaux du joueur
// (sailing.js) ; l'équipage est celui de crew.js. Flotte réelle de la base (site du club) : Optimist, Laser, Dart 16,
// planches à voile école (flotteurs blancs, voiles transparentes à liseré orange).
import * as T from 'three';
import {craft, vessels} from './fleet.js';
import {createCrew} from './equipage.js';
import {sailDrive} from './sailing.js';
import {fwdOf, yawOf} from './props/outils.js';

const deg = Math.PI / 180;
const wrap = a => ((a % 360) + 540) % 360 - 180;
const cap = (dx, dz) => (Math.atan2(dx, -dz) / deg + 360) % 360;
const clamp = T.MathUtils.clamp;

// ---------------------------------------------------------------- planche à voile
// Flotteur blanc, pied de mât articulé, voile école transparente à liseré orange, wishbone ; véliplanchiste debout,
// bras tendus sur le wishbone, penché au vent. Repère : x vers l'avant, y vers le haut, z vers tribord.
function windsurf(seed) {
  const g = new T.Group();
  const white = new T.MeshStandardMaterial({color: 0xf4f4f0, roughness: .35});
  // Flotteur : une capsule aplatie, plus pointue à l'avant.
  const board = new T.Mesh(new T.CapsuleGeometry(.34, 2.1, 6, 16), white);
  const deck = new T.Group();
  deck.add(board);
  // Capsule couchée dans l'axe : 2,8 m de long, 68 cm de large, 15 cm d'épaisseur.
  board.scale.set(.22, 1, 1);
  board.rotation.set(0, 0, Math.PI / 2);
  board.position.y = .06;
  const pad = new T.Mesh(new T.BoxGeometry(1.3, .012, .5), new T.MeshStandardMaterial({color: 0x9aa3a8, roughness: .9}));
  pad.position.set(-.25, .135, 0);
  deck.add(pad);
  g.add(deck);
  // Gréement : pivot au pied de mât, incliné au vent et vers l'arrière.
  const rig = new T.Group();
  rig.position.set(.25, .13, 0);
  const mast = new T.Mesh(new T.CylinderGeometry(.02, .025, 4.4, 8), new T.MeshStandardMaterial({color: 0xdddddd, roughness: .4}));
  mast.position.y = 2.2;
  rig.add(mast);
  // Voile : trapèze de 6 m² en tissu transparent (monofilm), bordure orange, fenêtre plus claire.
  const shape = new T.Shape();
  shape.moveTo(0, .35); shape.lineTo(0, 4.35); shape.quadraticCurveTo(-1.4, 2.6, -2.25, 1.05); shape.lineTo(-1.9, .5); shape.lineTo(0, .35);
  const sailGeo = new T.ShapeGeometry(shape, 12);
  const film = new T.MeshStandardMaterial({color: 0xe8eef2, roughness: .25, transparent: true, opacity: .62, side: T.DoubleSide, depthWrite: false});
  const sail = new T.Mesh(sailGeo, film);
  rig.add(sail);
  const edgePts = [[0, 4.35], [-1.4 * .5 - .35, 3.5], [-2.25, 1.05], [-1.9, .5], [0, .35]].map(([x, y]) => new T.Vector3(x, y, 0));
  const edge = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(edgePts), 40, .03, 5), new T.MeshStandardMaterial({color: seed % 2 ? 0xf07a1e : 0x2f7fd0, roughness: .5}));
  rig.add(edge);
  // Wishbone : deux arcs de part et d'autre de la voile, à hauteur de poitrine.
  const wb = new T.Group();
  for (const side of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new T.Vector3(-t * 2.05, 1.55 - .2 * t, side * .22 * Math.sin(Math.PI * Math.min(1, t * 1.15)))); }
    wb.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 16, .018, 6), new T.MeshStandardMaterial({color: 0x30363a, roughness: .5})));
  }
  rig.add(wb);
  g.add(rig);
  // Véliplanchiste : combinaison sombre, gilet de couleur, tête et mains nues.
  const suit = new T.MeshStandardMaterial({color: 0x1d262d, roughness: .7});
  const vest = new T.MeshStandardMaterial({color: [0xd8402a, 0xf2c230, 0x2f86c9][seed % 3], roughness: .6});
  const skin = new T.MeshStandardMaterial({color: 0xc08a64, roughness: .6});
  const sailor = new T.Group();
  const limb = (r, L, m) => { const o = new T.Mesh(new T.CapsuleGeometry(r, L, 4, 10), m); return o; };
  const legs = [-1, 1].map(s => { const l = limb(.065, .78, suit); l.position.set(0, .48, s * .17); l.rotation.x = -s * .12; sailor.add(l); return l; });
  const torso = limb(.16, .42, vest); torso.position.set(0, 1.18, 0); sailor.add(torso);
  const head = new T.Mesh(new T.SphereGeometry(.115, 14, 10), skin); head.position.set(0, 1.66, 0); sailor.add(head);
  const hair = new T.Mesh(new T.SphereGeometry(.12, 12, 8, 0, Math.PI * 2, 0, Math.PI * .5), new T.MeshStandardMaterial({color: [0x2a1d14, 0x7a5a2a, 0x111111][seed % 3]}));
  hair.position.copy(head.position); hair.position.x -= .01; sailor.add(hair);
  // Bras : rattachés à la planche (leur position est calculée dans son repère, des épaules au wishbone).
  const arms = [-1, 1].map(() => { const a = limb(.05, .55, suit); g.add(a); return a; });
  sailor.position.set(-.35, .13, 0);
  g.add(sailor);
  const A = new T.Vector3(), B = new T.Vector3(), up = new T.Vector3(0, 1, 0);
  let t = seed * 3.1;
  // Pose : le gréement s'incline au vent et se borde selon l'angle de « bôme » ; le marin se penche à l'opposé.
  function pose(s, dt) {
    t += dt;
    const side = s.side || 1;                 // côté sous le vent de la voile
    const sheet = (s.boomAngle || 20) * deg;
    rig.rotation.set(0, 0, 0);
    rig.rotateY(side * sheet);
    rig.rotateX(side * .32 + .05 * Math.sin(t * .9));   // incliné au vent
    rig.rotateZ(-.18);                                  // et vers l'arrière
    const lean = clamp(.25 + Math.abs(s.heel) * 1.6, .2, .62);
    sailor.position.z = -side * .22;
    sailor.rotation.set(-side * lean, side * (.95 - sheet * .4), 0);
    // Bras : des épaules au wishbone (bras avant et bras arrière).
    rig.updateMatrixWorld(true); sailor.updateMatrixWorld(true);
    arms.forEach((a, i) => {
      A.set(0, 1.4, (i ? 1 : -1) * .16); sailor.localToWorld(A);
      B.set(i ? -.35 : -.85, 1.5, -side * .2); rig.localToWorld(B);
      g.worldToLocal(A); g.worldToLocal(B);
      a.position.copy(A).add(B).multiplyScalar(.5);
      const d = B.clone().sub(A);
      a.scale.y = clamp(d.length() / .65, .4, 1.6);
      a.quaternion.setFromUnitVectors(up, d.normalize());
    });
    legs.forEach((l, i) => { l.rotation.z = (i ? .08 : -.08) + .05 * Math.sin(t * 1.3 + i); });
  }
  return {group: g, deck, pose};
}

function windsurfCraft(data, water, seed) {
  const mesh = windsurf(seed);
  const drive = sailDrive(data, water, 'planche');
  const group = new T.Group();
  group.add(mesh.group);
  const s = drive.state;
  return {
    group, state: s, launch: drive.reset,
    update(dt, input) {
      drive.update(dt, input);
      group.position.set(s.x, s.y, s.z);
      group.rotation.y = yawOf(s.heading);
      mesh.group.rotation.set(s.heel * .25, 0, s.pitch, 'XZY');
      mesh.pose(s, dt);
    },
  };
}

// ---------------------------------------------------------------- flotte des voisins
const FLOTTE = [
  {id: 'dart'}, {id: 'optimist'}, {id: 'optimist'}, {id: 'optimist'}, {id: 'caravelle'},
  {id: 'planche'}, {id: 'planche'},
];

export function createVoisins(data, water, {low} = {}) {
  const group = new T.Group();
  group.name = 'voisins';
  // Seulement dans le grand lac (contour BD TOPO), pas dans le marais au nord.
  const outline = data.meta.lake.outline;
  const inLake = (x, z) => {
    let c = false;
    for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
      const [xi, zi] = outline[i], [xj, zj] = outline[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
    }
    return c;
  };
  const deep = (x, z) => data.heightAt(x, z) < -.9 && inLake(x, z);
  const rnd = (() => { let a = 1234567; return () => ((a = Math.imul(a ^ (a >>> 15), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909)) >>> 0) / 4294967296; })();
  // Une marque en eau libre (plus de 0,9 m d'eau, et autour d'elle sur 18 m), à 120-380 m de (x, z).
  function mark(x, z) {
    for (let k = 0; k < 200; k++) {
      const a = rnd() * Math.PI * 2, r = 120 + 260 * rnd();
      const mx = x + Math.cos(a) * r, mz = z + Math.sin(a) * r;
      if (deep(mx, mz) && deep(mx + 18, mz) && deep(mx - 18, mz) && deep(mx, mz + 18) && deep(mx, mz - 18)) return [mx, mz];
    }
    return [-300, -100];
  }
  const list = (low ? FLOTTE.slice(0, 4) : FLOTTE).map((f, i) => {
    const spec = f.id === 'planche' ? {id: 'planche', type: 'voile', length: 2.7, beam: .7} : vessels.find(v => v.id === f.id);
    const boat = f.id === 'planche' ? windsurfCraft(data, water, i) : craft(data, water, spec);
    // Départ : devant la base de voile (on les voit du ponton), à 60-260 m.
    let x = -600, z = -330;
    for (let k = 0; k < 300; k++) {
      const a = rnd() * Math.PI * 2, r = 60 + 200 * rnd();
      const px = -648 + Math.cos(a) * r, pz = -340 + Math.sin(a) * r;
      if (deep(px, pz) && deep(px + 10, pz) && deep(px, pz + 10)) { x = px; z = pz; break; }
    }
    boat.launch(x, z, rnd() * 360, .8);
    if (boat.state) boat.state.auto = true;
    let crew = null;
    if (f.id !== 'planche') {
      // L'aventurier roux et Arlen à tour de rôle ; des enfants dans les Optimist.
      crew = createCrew({nom: i % 2 ? 'arlen' : 'aventurier', taille: f.id === 'optimist' ? .74 : 1});
      crew.mount(boat.deck, boat.state);
    }
    group.add(boat.group);
    return {spec, boat, crew, target: mark(x, z), tack: rnd() < .5 ? 1 : -1, tackTime: 20 + 30 * rnd()};
  });

  function update(dt, camera) {
    const W = water.state;
    const from = cap(-W.dir.x, -W.dir.y);       // d'où vient le vent
    for (const e of list) {
      const s = e.boat.state;
      const far = camera ? Math.hypot(s.x - camera.position.x, s.z - camera.position.z) : 0;
      e.boat.group.visible = far < 1800;
      let [tx, tz] = e.target;
      if (Math.hypot(tx - s.x, tz - s.z) < 25) e.target = mark(s.x, s.z);
      [tx, tz] = e.target;
      let want = cap(tx - s.x, tz - s.z);
      // Au près serré : on tire des bords à 50° du vent, en changeant d'amure de temps en temps.
      if (Math.abs(wrap(want - from)) < 48) {
        e.tackTime -= dt;
        if (e.tackTime < 0) { e.tack = -e.tack; e.tackTime = 25 + 35 * rnd(); }
        want = from + e.tack * 52;
      } else e.tackTime = Math.max(e.tackTime, 8);
      // Haut-fond devant : on lofe ou on abat vers l'eau libre et on change de marque.
      const [fx, fz] = fwdOf(s.heading);
      if (!deep(s.x + fx * 22, s.z + fz * 22)) { want = s.heading + 70 * e.tack; if (rnd() < dt) e.target = mark(s.x, s.z); }
      const rudder = clamp(wrap(want - s.heading) / 28, -1, 1);
      e.boat.update(dt, {rudder, sheet: 0, forward: 0, clear: (x, z) => data.heightAt(x, z) < -.35});
      if (e.crew && e.boat.group.visible && far < 400) e.crew.pose(e.spec, s, dt, true, true);
    }
  }
  return {group, update, list};
}
