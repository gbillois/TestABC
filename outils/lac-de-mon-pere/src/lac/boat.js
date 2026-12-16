// La Caravelle : dériveur école dessiné par Jean-Jacques Herbulot (1953), une prame à étrave plate.
// Dimensions publiques (À vérifier, les sources divergent) : 4,60 m de long, 1,70 à 1,80 m de large,
// 210 kg lège, 12 m² de voilure bermudienne. La répartition grand-voile / foc (8,7 + 3,3 m²) et
// la hauteur du mât sont estimées : aucune source officielle trouvée (docs/BATEAUX.md).
//
// Navigation : modèle à trois degrés de liberté (avance, dérive, lacet) plus la gîte.
//  - vent apparent = vent réel (water.state) moins la vitesse du bateau, avec des risées ;
//  - portance et traînée de la voile selon l'angle d'incidence (coefficients de plaque cambrée) ;
//  - la bôme part sous le vent jusqu'à la limite donnée par l'écoute ; la voile faseye si elle est trop choquée ;
//  - coque : traînée en u² qui se raidit à la vitesse de carène, dérive freinée par la dérive (le plan antidérive) ;
//  - gîte : moment de la force latérale contre le rappel de deux équipiers.
import * as T from 'three';

export const CARAVELLE = {
  length: 4.6, beam: 1.8, mass: 210, crew: 150, sail: 12, main: 8.7, jib: 3.3,
  mastHeight: 6.4, boom: 2.9, ceHeight: 2.3,
};

const RHO_AIR = 1.2;
const deg = Math.PI / 180;

// Coque à bouchains vifs (contreplaqué) : stations de l'arrière (t = 0) à l'étrave plate (t = 1).
function hullGeometry() {
  const L = CARAVELLE.length, n = 16;
  const pos = [];
  const sections = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = (t - .5) * L; // vers l'avant
    const B = .5 * (.74 + .26 * Math.sin(Math.PI * Math.min(1, t * 1.05 + .08)) - .22 * Math.pow(t, 3)) * CARAVELLE.beam / .98;
    const sheer = .42 + .16 * t * t;
    const keel = -.17 + .05 * (1 - t) * (1 - t) + .42 * Math.pow(Math.max(0, t - .55) / .45, 2.2);
    const chineY = keel + .1 + .08 * t;
    sections.push([[x, sheer, -B], [x, chineY, -.82 * B], [x, keel, 0], [x, chineY, .82 * B], [x, sheer, B]]);
  }
  const tri = (a, b, c) => pos.push(...a, ...b, ...c);
  for (let i = 0; i < n; i++) {
    const a = sections[i], b = sections[i + 1];
    for (let j = 0; j < 4; j++) { tri(a[j], a[j + 1], b[j + 1]); tri(a[j], b[j + 1], b[j]); }
  }
  // Tableaux arrière et avant (la prame n'a pas d'étrave pointue).
  const cap = (s, flip) => { for (let j = 1; j < 4; j++) flip ? tri(s[0], s[j + 1], s[j]) : tri(s[0], s[j], s[j + 1]); };
  cap(sections[0], true);
  cap(sections[n], false);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return {g, sections};
}

// Voile triangulaire en grille, creusée et animée chaque image (creux, faseyement).
function sailMesh(mat, foot, luff, roach) {
  const nu = 7, nv = 10;
  const g = new T.BufferGeometry();
  const P = new Float32Array((nu + 1) * (nv + 1) * 3);
  const idx = [];
  for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) {
    const a = v * (nu + 1) + u, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  g.setAttribute('position', new T.BufferAttribute(P, 3));
  g.setIndex(idx);
  const mesh = new T.Mesh(g, mat);
  mesh.userData = {nu, nv, foot, luff, roach};
  return mesh;
}

// Forme de la voile dans son repère : x vers la chute (le long de la bôme), y le long du guindant, z le creux.
function shapeSail(mesh, side, depth, flutter, time) {
  const {nu, nv, foot, luff, roach} = mesh.userData;
  const P = mesh.geometry.attributes.position.array;
  let k = 0;
  for (let v = 0; v <= nv; v++) {
    const fv = v / nv;
    const chord = foot * (1 - fv) + roach * Math.sin(Math.PI * fv) * (1 - fv);
    for (let u = 0; u <= nu; u++) {
      const fu = u / nu;
      const camber = depth * chord * 4 * fu * Math.pow(1 - fu, 1.2) * 1.15;
      const wob = flutter * .09 * chord * Math.sin(fu * 9 - time * 23 + fv * 4) * fu;
      P[k++] = fu * chord;
      P[k++] = fv * luff;
      P[k++] = side * (camber + wob);
    }
  }
  mesh.geometry.attributes.position.needsUpdate = true;
  mesh.geometry.computeVertexNormals();
}

// Coefficients d'une voile souple selon l'incidence (degrés) : maximum vers 20°, décrochage ensuite.
function coeffs(alpha) {
  const a = Math.max(0, alpha) * deg;
  const CL = alpha <= 0 ? 0 : 1.45 * Math.sin(2 * a) * (alpha < 22 ? 1 : .8 + .2 * Math.cos(Math.min(1, (alpha - 22) / 40) * Math.PI));
  const CD = .12 + 1.25 * Math.sin(a) ** 2;
  return {CL, CD};
}

export function createBoat(data, water) {
  const group = new T.Group();
  const hull = new T.Group(); // repère du bateau : x avant, y haut, z tribord
  group.add(hull);

  const {g: hullG, sections} = hullGeometry();
  const white = new T.MeshStandardMaterial({color: 0xf2f0ea, roughness: .45, side: T.FrontSide});
  const inside = new T.MeshStandardMaterial({color: 0xb9b2a2, roughness: .8, side: T.BackSide});
  hull.add(new T.Mesh(hullG, white), new T.Mesh(hullG, inside));

  const wood = new T.MeshStandardMaterial({color: 0x9a6534, roughness: .55});
  const alu = new T.MeshStandardMaterial({color: 0xc9cdd2, roughness: .35, metalness: .6});
  const dark = new T.MeshStandardMaterial({color: 0x23262a, roughness: .6});
  const box = (w, h, d, m, x, y, z) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); hull.add(b); return b; };
  // Liston de plat-bord, banc de mât, bancs latéraux, petit pont avant, puits de dérive.
  for (const s of [-1, 1]) {
    const pts = sections.map(sec => new T.Vector3(sec[0][0], sec[0][1] + .015, s * sec[4][2]));
    const curve = new T.CatmullRomCurve3(pts);
    hull.add(new T.Mesh(new T.TubeGeometry(curve, 24, .025, 5), wood));
    box(2.3, .03, .24, wood, -.55, .3, s * .62);
  }
  box(.26, .03, 1.42, wood, .55, .32, 0);
  box(.55, .04, 1.05, white, 2.05, .62, 0).rotation.z = -.06;
  box(.9, .3, .06, white, .2, .02, 0);

  // Gréement : mât, bôme, étai, haubans.
  const MH = CARAVELLE.mastHeight, mastX = .95, gooseY = 1.38;
  const mast = new T.Mesh(new T.CylinderGeometry(.035, .045, MH, 8), alu);
  mast.position.set(mastX, MH / 2 + .15, 0);
  hull.add(mast);
  const rig = new T.Group(); // tourne avec la bôme
  rig.position.set(mastX, gooseY, 0);
  hull.add(rig);
  const boom = new T.Mesh(new T.CylinderGeometry(.03, .03, CARAVELLE.boom, 8), alu);
  boom.rotation.z = Math.PI / 2;
  boom.position.x = -CARAVELLE.boom / 2;
  rig.add(boom);
  const line = (a, b) => {
    const g = new T.BufferGeometry().setFromPoints([new T.Vector3(...a), new T.Vector3(...b)]);
    const l = new T.Line(g, new T.LineBasicMaterial({color: 0x30343a}));
    hull.add(l);
    return l;
  };
  line([2.25, .6, 0], [mastX, MH - .35, 0]);
  line([mastX - .1, .45, .82], [mastX, MH - .55, 0]);
  line([mastX - .1, .45, -.82], [mastX, MH - .55, 0]);

  // Voiles (Dacron blanc). La grand-voile : guindant 5,6 m, bordure 2,9 m, rond de chute (8,7 m²).
  const cloth = new T.MeshStandardMaterial({color: 0xf6f3ea, roughness: .85, side: T.DoubleSide, emissive: 0x161514});
  const main = sailMesh(cloth, -CARAVELLE.boom * .98, 5.1, -.45);
  main.position.set(0, .04, 0);
  rig.add(main);
  // Le foc (3,3 m²) : point d'amure à l'étrave, point d'écoute libre.
  const jibRig = new T.Group();
  jibRig.position.set(2.2, .66, 0);
  hull.add(jibRig);
  const jibLuff = Math.hypot(2.2 - mastX, MH - .35 - .66);
  const jib = sailMesh(cloth, -1.35, jibLuff * .97, 0);
  jibRig.rotation.z = Math.atan2(2.2 - mastX, MH - .35 - .66);
  jibRig.add(jib);
  // Numéro de voile, gouvernail et barre.
  const rudder = new T.Group();
  rudder.position.set(-2.32, .25, 0);
  hull.add(rudder);
  const blade = new T.Mesh(new T.BoxGeometry(.28, .95, .025), white);
  blade.position.set(-.08, -.35, 0);
  const tiller = new T.Mesh(new T.BoxGeometry(1.0, .035, .035), wood);
  tiller.position.set(.5, .22, 0);
  rudder.add(blade, tiller);

  // État de navigation. Cap en degrés (0 = nord), comme les vues.
  const s = {
    x: -560, z: -300, heading: 120, u: 0, v: 0, r: 0, heel: 0, pitch: 0, y: 0,
    rudder: 0, sheet: .55, auto: true, boomAngle: 0, side: 1, jibAngle: 0,
    awa: 0, twa: 0, aws: 0, tws: 0, alpha: 0, drive: 0, luff: 0, gust: 1,
  };
  const depth = (x, z) => -data.heightAt(x, z);
  // Place le bateau sur l'eau libre la plus proche (au moins 0,8 m de fond).
  // Le bateau n'apparaît qu'une fois mis à l'eau (vue « À la barre ») : les vues des photos n'en ont pas.
  group.visible = false;
  function launch(x, z, heading) {
    group.visible = true;
    for (let r = 0; r < 400; r += 4) {
      for (let a = 0; a < 360; a += 15) {
        const px = x + r * Math.sin(a * deg), pz = z - r * Math.cos(a * deg);
        if (depth(px, pz) > .8) { Object.assign(s, {x: px, z: pz, heading, u: 0, v: 0, r: 0}); return; }
      }
    }
  }
  launch(s.x, s.z, s.heading);
  group.visible = false;

  const fwd = new T.Vector2(), stb = new T.Vector2(), tw = new T.Vector2(), aw = new T.Vector2();
  let time = 0;
  // input : rudder -1 (bâbord) à 1 (tribord), sheet -1 (border) à 1 (choquer)
  // Sans input : bateau au mouillage, voiles choquées en grand, il ne bouge que sur les vagues.
  function update(dt, input) {
    time += dt;
    const idle = !input;
    input ||= {rudder: 0, sheet: 0};
    const h = s.heading * deg;
    fwd.set(Math.sin(h), -Math.cos(h));
    stb.set(Math.cos(h), Math.sin(h));
    // Vent réel avec risées (période de 20 à 60 s, ±25 % par vent irrégulier).
    const W = water.state;
    const gust = 1 + W.gustiness * .25 * (Math.sin(time * .19 + 1.3) * .6 + Math.sin(time * .071 + .4) * .4 + Math.sin(time * .43) * .2);
    s.gust = gust;
    tw.copy(W.dir).multiplyScalar(W.U * gust);
    s.tws = W.U * gust;
    // Vitesse du bateau en repère monde, puis vent apparent (l'air qui passe sur la voile).
    const vx = fwd.x * s.u + stb.x * s.v, vz = fwd.y * s.u + stb.y * s.v;
    aw.set(tw.x - vx, tw.y - vz);
    s.aws = aw.length();
    // Angle du vent apparent : d'où il vient, par rapport à l'avant, + = vient de tribord.
    const fromX = -aw.x, fromZ = -aw.y;
    s.awa = Math.atan2(fromX * stb.x + fromZ * stb.y, fromX * fwd.x + fromZ * fwd.y) / deg;
    s.twa = Math.atan2(-tw.x * stb.x - tw.y * stb.y, -tw.x * fwd.x - tw.y * fwd.y) / deg;
    // La bôme passe sous le vent ; changement de bord (virement ou empannage) avec un peu d'hystérésis.
    const want = s.awa >= 0 ? -1 : 1; // -1 : bôme à bâbord (vent de tribord)
    if (want !== s.side && Math.abs(s.awa) > 4 && Math.abs(s.awa) < 176) s.side = want;
    if (Math.abs(s.awa) >= 176 && Math.random() < dt * .4) s.side = want; // empannage spontané vent arrière
    const awaAbs = Math.abs(s.awa);
    // Écoute : angle maximal de la bôme. En réglage automatique, incidence visée 17°.
    if (input.sheet) { s.auto = false; s.sheet = T.MathUtils.clamp(s.sheet + input.sheet * dt * .35, 0, 1); }
    const maxBoom = idle ? 88 : s.auto ? T.MathUtils.clamp(awaAbs - 17, 4, 85) : 4 + s.sheet * 81;
    // Libre, la bôme se met dans le lit du vent ; l'écoute la retient.
    const free = Math.min(awaAbs, 88);
    const target = Math.min(maxBoom, free);
    s.boomAngle += (target - s.boomAngle) * Math.min(1, dt * 2.5);
    s.alpha = awaAbs - s.boomAngle;
    s.luff = T.MathUtils.clamp(1 - s.alpha / 6, 0, 1);
    // Forces aérodynamiques (grand-voile + foc ensemble).
    const {CL, CD} = coeffs(s.alpha);
    const heelK = Math.cos(s.heel) ** 2;
    const q = .5 * RHO_AIR * s.aws * s.aws * CARAVELLE.sail * heelK;
    const ad = aw.clone().normalize();
    // Corde de la voile (du mât vers le point d'écoute) et sa normale côté où le vent pousse.
    const bd = s.boomAngle * deg;
    const chord = new T.Vector2(-fwd.x * Math.cos(bd) + stb.x * s.side * Math.sin(bd), -fwd.y * Math.cos(bd) + stb.y * s.side * Math.sin(bd));
    const normal = new T.Vector2(-chord.y, chord.x);
    if (normal.dot(ad) < 0) normal.negate();
    // Portance perpendiculaire au vent apparent, du côté de cette normale (l'extrados de la voile).
    const lift = new T.Vector2(-ad.y, ad.x);
    if (lift.dot(normal) < 0) lift.negate();
    const Fx = q * (CL * lift.x + CD * ad.x), Fz = q * (CL * lift.y + CD * ad.y);
    const Fdrive = idle ? 0 : Fx * fwd.x + Fz * fwd.y;
    const Fside = idle ? 0 : Fx * stb.x + Fz * stb.y;
    s.drive = Fdrive;
    // Coque : traînée de frottement et de vague (la vitesse de carène est vers 2,6 m/s, soit 5 nœuds).
    const M = CARAVELLE.mass + CARAVELLE.crew;
    const u = s.u;
    const hullSpeed = 2.6;
    const Rx = Math.sign(u) * (28 * u * u + 6 * Math.abs(u) + 260 * Math.max(0, Math.abs(u) - hullSpeed * .85) ** 2);
    // Plan antidérive : la dérive retient d'autant mieux que le bateau avance.
    const Ry = s.v * (260 + 520 * Math.min(Math.abs(u), 3)) + 120 * s.v * Math.abs(s.v);
    s.u += (Fdrive - Rx) / (M * 1.1) * dt;
    s.v += (Fside - Ry) / (M * 1.6) * dt;
    // Gîte : moment de la force latérale à 2,3 m contre le rappel de l'équipage et la stabilité de forme.
    const heelTarget = T.MathUtils.clamp(Fside * CARAVELLE.ceHeight / 3400, -.55, .55);
    s.heel += (heelTarget - s.heel) * Math.min(1, dt * 1.5);
    // Barre : rotation proportionnelle à la vitesse (un bateau arrêté ne se dirige plus guère).
    s.rudder += (T.MathUtils.clamp(input.rudder, -1, 1) - s.rudder) * Math.min(1, dt * 4);
    const steer = s.rudder * 32 * deg;
    const flow = Math.abs(s.u) + .15;
    // Ardent quand le bateau gîte : il remonte un peu au vent.
    const weatherHelm = Math.sign(s.awa) * Math.abs(s.heel) * .06 * Math.min(1, Math.abs(s.u));
    // Bout au vent, le bateau recule un peu et abat de lui-même (plus indulgent pour débuter).
    const irons = Math.abs(s.awa) < 30 ? -Math.sign(s.awa) * (30 - Math.abs(s.awa)) / 30 * .12 : 0;
    const rTarget = (Math.sign(s.u || 1) * flow * Math.tan(steer) / 1.9) + weatherHelm * flow + (idle ? 0 : irons);
    s.r += (rTarget - s.r) * Math.min(1, dt * 2.2);
    s.heading = (s.heading + s.r / deg * dt + 360) % 360;
    // Déplacement, puis échouage sur les rives (fond de moins de 0,35 m sous l'étrave).
    const nh = s.heading * deg;
    const nfx = Math.sin(nh), nfz = -Math.cos(nh);
    let nx = s.x + (nfx * s.u + Math.cos(nh) * s.v) * dt;
    let nz = s.z + (nfz * s.u + Math.sin(nh) * s.v) * dt;
    if (depth(nx + nfx * 2.3 * Math.sign(s.u || 1), nz + nfz * 2.3 * Math.sign(s.u || 1)) < .35) {
      nx = s.x; nz = s.z; s.u *= -.15; s.v *= .3;
    }
    s.x = nx; s.z = nz;
    // Flottaison sur les vagues : pilonnement et tangage.
    const w0 = water.heightAt(s.x, s.z);
    const wb = water.heightAt(s.x + nfx * 1.8, s.z + nfz * 1.8) - water.heightAt(s.x - nfx * 1.8, s.z - nfz * 1.8);
    s.y += (w0 - s.y) * Math.min(1, dt * 3);
    s.pitch += (Math.atan2(wb, 3.6) - s.pitch) * Math.min(1, dt * 2.5);

    // Pose de l'objet 3D.
    group.position.set(s.x, s.y, s.z);
    group.rotation.order = 'YXZ';
    group.rotation.set(0, Math.PI / 2 - nh, 0);
    hull.rotation.set(s.heel, 0, s.pitch);
    rig.rotation.y = s.side * s.boomAngle * deg;
    // Le foc suit, un peu plus bordé que la grand-voile.
    jib.rotation.y = s.side * Math.max(6, s.boomAngle * .8) * deg;
    const flutter = s.luff;
    shapeSail(main, s.side, s.luff > .9 ? .02 : .1, flutter, time);
    shapeSail(jib, s.side, s.luff > .9 ? .02 : .09, flutter, time + .3);
    rudder.rotation.y = steer;
  }

  // Point de vue : à la barre (assis au vent, à l'arrière) ou en poursuite.
  const tmp = new T.Vector3();
  function eye(camera, look, chase) {
    group.updateMatrixWorld(true);
    if (chase) {
      const h = (s.heading + look.heading) * deg;
      camera.position.set(s.x - Math.sin(h) * 11, s.y + 3.4, s.z + Math.cos(h) * 11);
      camera.rotation.set(0, 0, 0, 'YXZ');
      camera.rotation.y = -h;
      camera.rotation.x = (look.pitch - 9) * deg;
      return;
    }
    const windward = -s.side; // côté opposé à la bôme
    tmp.set(-1.45, 1.02, windward * .74);
    hull.localToWorld(tmp);
    camera.position.copy(tmp);
    camera.rotation.set(0, 0, 0, 'YXZ');
    camera.rotation.y = -(s.heading + look.heading) * deg;
    camera.rotation.x = (look.pitch + s.pitch / deg * .6) * deg;
    camera.rotation.z = -s.heel * .8;
  }

  return {group, update, eye, launch, state: s};
}
