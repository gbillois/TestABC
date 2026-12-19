// D'autres navigateurs sur le lac : des bateaux de l'école de voile (une Caravelle, un Dart 16, des Optimist) et deux
// planches à voile, chacun avec son équipage. Ils naviguent seuls : un pilote choisit des marques en eau libre, tire des
// bords quand le vent vient de l'avant et s'écarte des hauts-fonds. La physique est celle des bateaux du joueur
// (sailing.js) ; l'équipage est celui de crew.js. Flotte réelle de la base (site du club) : Optimist, Laser, Dart 16,
// planches à voile école (flotteurs blancs, voiles transparentes à liseré orange).
import * as T from 'three';
import {Champ} from './champ.js';
import {craft, vessels} from './fleet.js';
import {createCrew, habiller, CHEVEUX, HAUTS, BAS} from './equipage.js';
import {creerHeros} from './voyageurs/heros.js';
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
  // (bordure relevée : le point d'écoute au bout du wishbone, à 1,45 m ; le pied de voile à 40 cm du pont)
  shape.moveTo(0, .4); shape.lineTo(0, 4.35); shape.quadraticCurveTo(-1.3, 2.7, -2.15, 1.45); shape.quadraticCurveTo(-1.2, .75, 0, .4);
  const sailGeo = new T.ShapeGeometry(shape, 12);
  const film = new T.MeshStandardMaterial({color: 0xe8eef2, roughness: .25, transparent: true, opacity: .62, side: T.DoubleSide, depthWrite: false});
  const sail = new T.Mesh(sailGeo, film);
  rig.add(sail);
  const edgePts = [[0, 4.35], [-1.05, 3.3], [-2.15, 1.45], [-1.15, .8], [0, .4]].map(([x, y]) => new T.Vector3(x, y, 0));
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
  // Le véliplanchiste en modèle 3D (l'aventurier ou Arlen, tenue tirée au sort) : debout en travers de la planche, pieds
  // de part et d'autre du pied de mât, penché au vent, les deux mains sur le wishbone. Le bonhomme en code sert en attendant.
  let H = null;
  const pilot = new T.Group();
  g.add(pilot);
  creerHeros(seed % 2 ? 'arlen' : 'aventurier', {base: './personnages/'}).then(h => {
    H = h;
    habiller(h, {cheveux: CHEVEUX[(seed * 3 + 1) % CHEVEUX.length], haut: ['#c8302a', '#1d4f8a', '#e6b422', '#111820'][seed % 4], bas: '#141a22'});
    h.groupe.traverse(o => { if (o.isMesh) o.castShadow = true; });
    pilot.add(h.groupe);
    sailor.visible = false;
    for (const a of arms) a.visible = false;
  }).catch(() => {});
  const inv = new T.Matrix4(), qCorps = new T.Quaternion(), eCorps = new T.Euler(0, 0, 0, 'YXZ');
  const eDos = new T.Euler(0, 0, 0, 'YXZ'), eTete = new T.Euler(0, 0, 0, 'YXZ');
  const loc = v => v.applyMatrix4(inv);
  let t = seed * 3.1;
  // Pose : le gréement s'incline au vent et se borde selon l'angle de « bôme » ; le marin se penche à l'opposé.
  function pose(s, dt) {
    t += dt;
    const side = s.side || 1;                 // côté sous le vent de la voile
    const sheet = (s.boomAngle || 20) * deg;
    rig.rotation.set(0, 0, 0);
    rig.rotateY(side * sheet);
    // Le mât penche au vent, vers le véliplanchiste (le haut de la voile passe au-dessus de lui), et un peu vers l'arrière.
    rig.rotateX(-side * (.17 + .03 * Math.sin(t * .9)));
    rig.rotateZ(.14);
    const lean = clamp(.25 + Math.abs(s.heel) * 1.6, .2, .62);
    rig.updateMatrix();
    if(!H){
      // L'équipage provisoire disparaît dès l'arrivée du modèle animé.
      sailor.position.z=-side*.22;
      sailor.rotation.set(-side*lean,side*(.95-sheet*.4),0);
      sailor.updateMatrix();
      arms.forEach((a,i)=>{
        A.set(0,1.4,(i?1:-1)*.16).applyMatrix4(sailor.matrix);
        B.set(i?-.35:-.85,1.5,-side*.2).applyMatrix4(rig.matrix);
        a.position.copy(A).add(B).multiplyScalar(.5);
        B.sub(A);
        a.scale.y=clamp(B.length()/.65,.4,1.6);
        a.quaternion.setFromUnitVectors(up,B.normalize());
      });
      legs.forEach((l,i)=>{l.rotation.z=(i?.08:-.08)+.05*Math.sin(t*1.3+i);});
      return;
    }
    // Repère du pilote : sur la planche, côté au vent, tourné vers la voile (et un peu vers l'avant).
    const dir = new T.Vector3(.45, 0, side).normalize();
    pilot.position.set(-.42, .13, -side * .3);
    pilot.rotation.set(0, Math.atan2(dir.x, dir.z), 0);
    pilot.updateMatrix();
    inv.copy(pilot.matrix).invert();
    const hip = H.hanche.y;
    // Corps penché en arrière (loin de la voile), bassin reculé et un peu fléchi.
    eCorps.set(-lean * .85, 0, 0, 'YXZ');
    qCorps.setFromEuler(eCorps);
    const bassin = new T.Vector3(0, hip * .9, -.12 - lean * .25);
    eDos.set(.12, 0, 0, 'YXZ'); eTete.set(.25 + lean * .5, side * .25, 0, 'YXZ');
    // Pieds : l'avant contre le pied de mât, l'arrière 65 cm derrière, sur le pont (repère de la planche).
    const fwdFoot = loc(new T.Vector3(.08, .14, -side * .1)), aftFoot = loc(new T.Vector3(-.62, .14, -side * .14));
    // Mains : sur le wishbone, côté au vent (repère du gréement, puis de la planche).
    // (le côté du wishbone le plus proche de lui : celui qu'il tient, au vent de la voile)
    const chest = new T.Vector3(0, 1.35, .2);
    const hand = (x) => {
      const pts = [-1, 1].map(k => { const v = new T.Vector3(x, 1.5 - .2 * (-x / 2.05), k * .22 * Math.sin(Math.PI * Math.min(1, -x / 2.05 * 1.15))); return loc(v.applyMatrix4(rig.matrix)); });
      return pts[0].distanceTo(chest) < pts[1].distanceTo(chest) ? pts[0] : pts[1];
    };
    // (assez loin du mât pour ne pas saisir le guindant ni le liseré de la voile : vérificateur)
    const hF = hand(-.62), hA = hand(-1.18);
    // Le pied avant est à la droite du pilote si la voile est à tribord : on choisit pied et main selon le côté.
    const frontLeft = fwdFoot.x > aftFoot.x;
    H.poser({
      bassin, corps: qCorps, dos: eDos, tete: eTete,
      piedG: frontLeft ? fwdFoot : aftFoot, piedD: frontLeft ? aftFoot : fwdFoot,
      genouG: new T.Vector3(.3, 0, 1), genouD: new T.Vector3(-.3, 0, 1), cheville: .15,
      mainG: frontLeft ? hF : hA, mainD: frontLeft ? hA : hF,
      poleG: new T.Vector3(.7, -1, -.3), poleD: new T.Vector3(-.7, -1, -.3), serre: 1.1,
    }, dt);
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
    avancer:drive.update,
    presenter(dt) {
      group.position.set(s.x, s.y, s.z);
      group.rotation.y = yawOf(s.heading);
      mesh.group.rotation.set(s.heel * .25, 0, s.pitch, 'XZY');
      mesh.pose(s, dt);
    },
  };
}

// ---------------------------------------------------------------- flotte des voisins
// Des mouvements cohérents (demande du propriétaire) : une classe d'Optimist (des enfants) tourne autour d'un parcours
// de trois bouées jaunes devant la base, suivie par le moniteur dans son semi-rigide ; les autres (Dart, Caravelle,
// planches) naviguent librement, loin du parcours, et s'écartent les uns des autres.
const FLOTTE = [
  {id: 'optimist', role: 'ecole'}, {id: 'optimist', role: 'ecole'}, {id: 'optimist', role: 'ecole'},
  {id: 'optimist', role: 'ecole'}, {id: 'optimist', role: 'ecole'}, {id: 'zodiac', role: 'moniteur'},
  {id: 'dart'}, {id: 'caravelle'}, {id: 'planche'}, {id: 'planche'},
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
  // Le parcours de l'école : un plan d'eau libre de 60 m de rayon, à 120-200 m du ponton de la base, sur sa droite (vers le
  // sud, caps 160 à 200°) : au lancement du jeu, du bout du ponton face à la Motte, on voit le lac sans l'école devant soi.
  let C = [-640, -200];
  for (let k = 0; k < 400; k++) {
    const a = (70 + 40 * rnd()) * Math.PI / 180, r = 120 + 80 * rnd();
    const px = -648 + Math.cos(a) * r, pz = -358 + Math.sin(a) * r;
    if ([[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60], [42, 42], [-42, -42], [42, -42], [-42, 42]].every(([u, v]) => deep(px + u, pz + v))) { C = [px, pz]; break; }
  }
  const course = {marks: [], from: null};
  // Trois bouées : au vent (45 m), puis deux sous le vent de part et d'autre (35 m) ; recalculées si le vent tourne.
  function placeCourse(from) {
    course.from = from;
    const [ux, uz] = fwdOf(from), [cx, cz] = fwdOf(from + 90);
    course.marks = [[C[0] + ux * 45, C[1] + uz * 45], [C[0] - ux * 22 + cx * 35, C[1] - uz * 22 + cz * 35], [C[0] - ux * 22 - cx * 35, C[1] - uz * 22 - cz * 35]];
    course.marks.forEach((m, k) => bouees[k]?.position.set(m[0], .1, m[1]));
  }
  const bouees = [0, 1, 2].map(() => {
    const b = new T.Group();
    const body = new T.Mesh(new T.CylinderGeometry(.42, .5, 1.3, 20), new T.MeshStandardMaterial({color: 0xf2c418, roughness: .45}));
    body.position.y = .55;
    const band = new T.Mesh(new T.CylinderGeometry(.505, .505, .12, 20), new T.MeshStandardMaterial({color: 0x1d1d1d, roughness: .6}));
    band.position.y = .25;
    b.add(body, band);
    group.add(b);
    return b;
  });
  const fromNow = () => cap(-water.state.dir.x, -water.state.dir.y);
  placeCourse(fromNow());
  const loinDuParcours = ([x, z]) => Math.hypot(x - C[0], z - C[1]) > 110;
  // ligne de départ de l'école : 55 m au sud du ponton de la base (à droite, hors du champ de la vue de départ), un bateau
  // tous les 6 m, en travers du vent
  const ligne = i => {
    const [ux, uz] = fwdOf(fromNow() + 90), x0 = -648 + Math.cos(1.48) * 55, z0 = -358 + Math.sin(1.48) * 55;
    return [x0 + ux * (i - 2) * 6, z0 + uz * (i - 2) * 6];
  };
  let depart = 25;   // secondes avant le départ du cours
  const list = (low ? FLOTTE.slice(0, 6) : FLOTTE).map((f, i) => {
    const spec = f.id === 'planche' ? {id: 'planche', type: 'voile', length: 2.7, beam: .7} : vessels.find(v => v.id === f.id);
    const role = f.role || 'libre';
    // voiles de l'école : bleu ciel et blanches (photo du départ du cours)
    const boat = f.id === 'planche' ? windsurfCraft(data, water, i) : craft(data, water, spec, role === 'ecole' ? ['#5aa9e6', '#f4f4ee', '#3d8fd6'][i % 3] : null);
    // Départ : l'école alignée devant la base (photo : les Optimist en ligne, prêts à partir), les autres au large.
    let x = -600, z = -330;
    for (let k = 0; k < 300; k++) {
      const a = rnd() * Math.PI * 2, r = role === 'libre' ? 150 + 200 * rnd() : 10 + 35 * rnd();
      const ox = role === 'libre' ? -648 : C[0], oz = role === 'libre' ? -340 : C[1];
      if (role === 'ecole' && k === 0) { const [lx, lz] = ligne(i); if (deep(lx, lz)) { x = lx; z = lz; break; } }
      const px = ox + Math.cos(a) * r, pz = oz + Math.sin(a) * r;
      if (deep(px, pz) && deep(px + 10, pz) && deep(px, pz + 10) && (role !== 'libre' || loinDuParcours([px, pz]))) { x = px; z = pz; break; }
    }
    boat.launch(x, z, rnd() * 360, .8);
    if (boat.state) boat.state.auto = true;
    let crew = null;
    if (f.id !== 'planche') {
      // L'aventurier roux et Arlen à tour de rôle ; des enfants dans les Optimist.
      // Enfants (1,30 à 1,40 m) dans les Optimist ; cheveux et tenues tirés au sort pour chacun.
      crew = role === 'moniteur'
        ? createCrew({nom: 'aventurier', tenue: {cheveux: '#2a1c12', haut: '#c8302a', bas: '#1d2433'}})
        : createCrew({nom: i % 2 ? 'arlen' : 'aventurier', taille: f.id === 'optimist' ? .68 + .03 * (i % 3) : 1, graine: i + 1});
      crew.mount(boat.deck, boat.state);
    }
    group.add(boat.group);
    let target = mark(x, z);
    for (let k = 0; k < 20 && !loinDuParcours(target); k++) target = mark(x, z);
    return {frame:i,poseT:0,toileT:0,anime:false,role,spec,boat,crew,target, idx: i % 3, tack: rnd() < .5 ? 1 : -1, tackTime: 20 + 30 * rnd()};
  });

  const ecole=list.filter(e=>e.role==='ecole');
  const clair=(x,z)=>data.heightAt(x,z)<-.35;
  function naviguer(dt) {
    const W = water.state;
    const from = cap(-W.dir.x, -W.dir.y);       // d'où vient le vent
    if (Math.abs(wrap(from - course.from)) > 40) placeCourse(from);
    depart -= dt;
    const cg = ecole.reduce((a, e) => [a[0] + e.boat.state.x / ecole.length, a[1] + e.boat.state.z / ecole.length], [0, 0]);
    t += dt;
    for (const b of bouees) b.position.y = .05 + .04 * Math.sin(t * 1.3 + b.userData.phase);
    for (const e of list) {
      const s = e.boat.state;
      // Le moniteur : il suit la classe, 25 m sous le vent de son centre, au ralenti quand il y est.
      if (e.role === 'moniteur') {
        const [ux, uz] = fwdOf(from);
        const tx = cg[0] - ux * 25, tz = cg[1] - uz * 25, d = Math.hypot(tx - s.x, tz - s.z);
        let want = d > 6 ? cap(tx - s.x, tz - s.z) : cap(cg[0] - s.x, cg[1] - s.z) + 90;
        want += evite(e);
        const forward = d > 30 ? .7 : d > 10 ? .35 : .08;
        e.boat.avancer(dt, {rudder: clamp(wrap(want - s.heading) / 30, -1, 1), forward, clear:clair});
        continue;
      }
      let tx, tz;
      if (e.role === 'ecole' && depart > 0) {
        // avant le départ : chacun reste sur la ligne, bout au vent (voile qui faseye)
        const [lx, lz] = ligne(list.indexOf(e));
        const want = Math.hypot(lx - s.x, lz - s.z) > 4 ? cap(lx - s.x, lz - s.z) : from;
        e.boat.avancer(dt, {rudder: clamp(wrap(want - s.heading) / 28, -1, 1), sheet: 1, forward: 0, clear:clair});
        continue;
      }
      if (e.role === 'ecole') {
        // le parcours : bouée suivante dès qu'on l'a contournée (à moins de 9 m)
        [tx, tz] = course.marks[e.idx];
        if (Math.hypot(tx - s.x, tz - s.z) < 9) { e.idx = (e.idx + 1) % 3; [tx, tz] = course.marks[e.idx]; }
      } else {
        [tx, tz] = e.target;
        if (Math.hypot(tx - s.x, tz - s.z) < 25 || !loinDuParcours(e.target)) e.target = mark(s.x, s.z);
        [tx, tz] = e.target;
      }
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
      // les libres restent hors du parcours de l'école
      if (e.role === 'libre' && Math.hypot(s.x - C[0], s.z - C[1]) < 95) want = cap(s.x - C[0], s.z - C[1]);
      want += evite(e);
      const rudder = clamp(wrap(want - s.heading) / 28, -1, 1);
      e.boat.avancer(dt, {rudder, sheet: 0, forward: 0, clear:clair});
    }
  }
  // Écartement : un autre bateau à moins de 14 m devant (ou 8 m autour) fait abattre ou lofer du côté libre.
  function evite(e) {
    const s = e.boat.state, [fx, fz] = fwdOf(s.heading);
    let turn = 0;
    for(let i=0;i<=list.length;i++){
      if(list[i]===e)continue;
      const o=i===list.length?api.joueur?.():list[i].boat.state;
      if(!o)continue;
      const dx = o.x - s.x, dz = o.z - s.z, d = Math.hypot(dx, dz);
      const ahead = (dx * fx + dz * fz) / (d || 1);
      if (d < 8 || (d < 14 && ahead > .3)) turn += (dx * fz - dz * fx > 0 ? 1 : -1) * 45 * (1 - d / 14);
    }
    return clamp(turn, -70, 70);
  }
  // Toutes les coques continuent à naviguer, à s'éviter et à produire
  // leur sillage. Décider du dessin après le déplacement de la caméra,
  // y compris lors d'une téléportation ou d'un demi-tour instantané.
  const cadre=new Champ();
  function presenter(dt,camera){
    cadre.cadrer(camera,.048);
    for(const e of list){
      const {boat,crew}=e,s=boat.state;
      const dx=s.x-camera.position.x,dz=s.z-camera.position.z;
      const d2=dx*dx+dz*dz;
      // Conserver toutes les ombres proches et la largeur du gréement
      // au bord de l'image. Le reflet partage l'azimut de la caméra.
      boat.group.visible=d2<1800**2&&(d2<90**2||cadre.contient(dx,dz,12));
      e.toileT+=dt;
      e.poseT+=dt;
      if(!boat.group.visible){e.anime=false;continue;}
      boat.presenter(e.toileT);
      e.toileT=0;
      // À portée du regard, suivre la barre à chaque image. Donner
      // immédiatement une pose correcte à la réapparition d'un bateau.
      const every=d2<38**2?1:(d2>400**2?9:d2>120**2?3:1)*api.poseEvery;
      if(crew&&(++e.frame%every===0||!e.anime)){
        crew.pose(e.spec,s,e.poseT,true,true);
        e.poseT=0;
      }
      e.anime=true;
    }
  }
  let t = 0;
  bouees.forEach((b, k) => { b.userData.phase = k * 2.1; });
  const api={group,naviguer,presenter,list,poseEvery:1};
  return api;
}
