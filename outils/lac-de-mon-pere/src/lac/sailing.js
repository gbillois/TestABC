// Dynamique commune aux trois voiliers. Paramètres de jeu, en unités SI.
// Chaque coque a sa masse en charge, son bras de levier et sa traînée.
import * as T from 'three';
import {deg} from './props/outils.js';
const RHO_AIR = 1.2;
export const sailProfiles = {
  caravelle:{length:4.6,mass:360,sail:12,arm:2.3,stiffness:3400,limit:2.6,drag:28,draft:.35},
  dart:{length:5,mass:292,sail:13.6,arm:2.73,stiffness:5740,limit:5.7,drag:14,draft:.28},
  optimist:{length:2.31,mass:96,sail:3.5,arm:1.55,stiffness:678,limit:2.05,drag:14,draft:.27},
  // Planche à voile école (flotteur large, voile de 6 m²) : le véliplanchiste rappelle en se penchant au vent.
  planche:{length:2.7,mass:105,sail:6,arm:1.7,stiffness:1500,limit:3.6,drag:11,draft:.25},
};

// Coefficients d'une voile souple selon l'incidence (degrés) : maximum vers 20°, décrochage ensuite.
function coeffs(alpha) {
  const a = Math.max(0, alpha) * deg;
  const CL = alpha <= 0 ? 0 : 1.45 * Math.sin(2 * a) * (alpha < 22 ? 1 : .8 + .2 * Math.cos(Math.min(1, (alpha - 22) / 40) * Math.PI));
  const CD = .12 + 1.25 * Math.sin(a) ** 2;
  return {CL, CD};
}

export function sailDrive(data, water, name) {
  const spec = sailProfiles[name];
  // État de navigation. Cap en degrés (0 = nord), comme les vues.
  const s = {
    x: -560, z: -300, heading: 120, u: 0, v: 0, r: 0, heel: 0, pitch: 0, y: 0,
    rudder: 0, sheet: .55, auto: true, boomAngle: 0, side: 1, jibAngle: 0,
    awa: 0, twa: 0, aws: 0, tws: 0, alpha: 0, drive: 0, luff: 0, gust: 1,
  };
  const depth = (x, z) => -data.heightAt(x, z);
  // Un même bateau est alternativement amarré, poussé depuis le ponton ou en mer.
  function reset(x,z,heading,u=0) {
    Object.assign(s,{x,z,heading,u,v:0,r:0,heel:0,pitch:0,y:0,rudder:0,sheet:.55,auto:true,
      boomAngle:0,side:1,luff:0,drive:0,stroke:0});
  }
  const fwd = new T.Vector2(), stb = new T.Vector2(), tw = new T.Vector2(), aw = new T.Vector2();
  const chord = new T.Vector2(), normal = new T.Vector2(), lift = new T.Vector2(), ad = new T.Vector2();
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
    if (idle) s.side = 1;
    const awaAbs = Math.abs(s.awa);
    // Écoute : angle maximal de la bôme. En réglage automatique, incidence visée 17°.
    if (input.sheet) { s.auto = false; s.sheet = T.MathUtils.clamp(s.sheet + input.sheet * dt * .35, 0, 1); }
    const maxBoom = idle ? 4 : s.auto ? T.MathUtils.clamp(awaAbs - 17, 4, 85) : 4 + s.sheet * 81;
    if(s.auto&&!idle)s.sheet=(maxBoom-4)/81;
    // Libre, la bôme se met dans le lit du vent ; l'écoute la retient.
    const free = Math.min(awaAbs, 88);
    const target = Math.min(maxBoom, free);
    s.boomAngle += (target - s.boomAngle) * Math.min(1, dt * 2.5);
    s.alpha = awaAbs - s.boomAngle;
    s.luff = T.MathUtils.clamp(1 - s.alpha / 6, 0, 1);
    // Forces aérodynamiques (grand-voile + foc ensemble).
    const {CL, CD} = coeffs(s.alpha);
    const heelK = Math.cos(s.heel) ** 2;
    const q = .5 * RHO_AIR * s.aws * s.aws * spec.sail * heelK;
    ad.copy(aw).normalize();
    // Corde de la voile (du mât vers le point d'écoute) et sa normale côté où le vent pousse.
    const bd = s.boomAngle * deg;
    chord.set(-fwd.x * Math.cos(bd) + stb.x * s.side * Math.sin(bd), -fwd.y * Math.cos(bd) + stb.y * s.side * Math.sin(bd));
    normal.set(-chord.y, chord.x);
    if (normal.dot(ad) < 0) normal.negate();
    // Portance perpendiculaire au vent apparent, du côté de cette normale (l'extrados de la voile).
    lift.set(-ad.y, ad.x);
    if (lift.dot(normal) < 0) lift.negate();
    const Fx = q * (CL * lift.x + CD * ad.x), Fz = q * (CL * lift.y + CD * ad.y);
    // Une godille de port permet de se dégager sans vent et de virer sur place.
    const manual = input.scull || 0;
    s.sculling=!!manual;
    const scull = manual ? (manual*1.35-s.u)*spec.mass*.91 : 0;
    const Fdrive = idle ? 0 : Fx * fwd.x + Fz * fwd.y + scull;
    const Fside = idle ? 0 : Fx * stb.x + Fz * stb.y;
    s.drive = Fdrive;
    // Coque : traînée de frottement et de vague (la vitesse de carène est vers 2,6 m/s, soit 5 nœuds).
    const M = spec.mass;
    const u = s.u;
    const hullSpeed = spec.limit;
    const Rx = Math.sign(u) * (spec.drag * u * u + 6 * Math.abs(u) + 260 * Math.max(0, Math.abs(u) - hullSpeed * .85) ** 2);
    // Plan antidérive : la dérive retient d'autant mieux que le bateau avance.
    const Ry = s.v * (260 + 520 * Math.min(Math.abs(u), 3)) + 120 * s.v * Math.abs(s.v);
    s.u += (Fdrive - Rx) / (M * 1.1) * dt;
    s.v += (Fside - Ry) / (M * 1.6) * dt;
    // Gîte : moment de la force latérale à 2,3 m contre le rappel de l'équipage et la stabilité de forme.
    const heelTarget = T.MathUtils.clamp(Fside * spec.arm / spec.stiffness, -.55, .55);
    s.heel += (heelTarget - s.heel) * Math.min(1, dt * 1.5);
    // Barre : rotation proportionnelle à la vitesse (un bateau arrêté ne se dirige plus guère).
    s.rudder += (T.MathUtils.clamp(input.rudder, -1, 1) - s.rudder) * Math.min(1, dt * 4);
    const steer = s.rudder * 32 * deg;
    const flow = Math.abs(s.u) + (manual ? 1.48 : .22);
    // Ardent quand le bateau gîte : il remonte un peu au vent.
    const weatherHelm = Math.sign(s.awa) * Math.abs(s.heel) * .06 * Math.min(1, Math.abs(s.u));
    // Bout au vent, le bateau recule un peu et abat de lui-même (plus indulgent pour débuter).
    const irons = Math.abs(s.awa) < 30 ? -Math.sign(s.awa) * (30 - Math.abs(s.awa)) / 30 * .12 : 0;
    const rTarget = (Math.sign(s.u || 1) * flow * Math.tan(steer) / (spec.length*.415)) + weatherHelm * flow + (idle ? 0 : irons);
    s.r += (rTarget - s.r) * Math.min(1, dt * 2.2);
    const proposed=(s.heading + s.r / deg * dt + 360) % 360;
    if(!input.clear||Math.abs(s.r)<.00001||input.clear(s.x,s.z,proposed))s.heading=proposed;
    else s.r=0;
    // Déplacement, puis échouage sur les rives (fond de moins de 0,35 m sous l'étrave).
    const nh = s.heading * deg;
    const nfx = Math.sin(nh), nfz = -Math.cos(nh);
    let nx = s.x + (nfx * s.u + Math.cos(nh) * s.v) * dt;
    let nz = s.z + (nfz * s.u + Math.sin(nh) * s.v) * dt;
    if (!idle && depth(nx + nfx * spec.length/2 * Math.sign(s.u || 1), nz + nfz * spec.length/2 * Math.sign(s.u || 1)) < spec.draft) {
      nx = s.x; nz = s.z; s.u *= -.15; s.v *= .3;
    }
    if (input.clear && !input.clear(nx,nz,s.heading)) {
      nx=s.x; nz=s.z; s.u*=.24; s.v*=.22;
    }
    s.x = nx; s.z = nz;
    // Flottaison sur les vagues : pilonnement et tangage.
    const w0 = water.heightAt(s.x, s.z);
    const wb = water.heightAt(s.x + nfx * 1.8, s.z + nfz * 1.8) - water.heightAt(s.x - nfx * 1.8, s.z - nfz * 1.8);
    s.y += (w0 - s.y) * Math.min(1, dt * 3);
    s.pitch += (Math.atan2(wb, 3.6) - s.pitch) * Math.min(1, dt * 2.5);

  }
  return {state:s,reset,update};
}
