// La nuit au bord du lac (photo IMG_5277 : pleine lune sur la Motte, chapelle illuminée,
// lumières de Vesoul et de Vaivre qui se reflètent dans l'eau).
//  - position de la Lune : algorithme simplifié de Paul Schlyter (précision ~0,5° avec les
//    principales perturbations), phase d'après l'élongation au Soleil ;
//  - luminaires de l’avenue et du front de lac, baies éclairées et points lointains de la ville ;
//  - chapelle de la Motte : rubans de diodes blanc bleuté le long des arêtiers de la flèche, des rampants des pignons et
//    des aiguilles des pinacles, lumière chaude sous la voûte (IMG_5277 : arcs jaunes, flèche bleutée ; photos de nuit de
//    Wikimedia Commons). Les murs éclairés et l'intérieur ocre sont dans chapelle.js (émission de nuit des matières).
import * as T from 'three';
import {eclairement,photometrie,reglerVeille} from './eclairage.js';
import {VESOUL, convergence, parisOffset} from './sun.js';
import {CHAPELLE, chapelleRepere, estChapelle} from './chapelle.js';

const rad = Math.PI / 180;
const rev = x => ((x % 360) + 360) % 360;

// month 0-11, hours : heure légale. Renvoie direction (+x est, -z nord, +y zénith), élévation, azimut, phase (0 à 1 éclairée).
export function moonPosition(year, month, day, hours, {lat, lon} = VESOUL) {
  const utc = hours - parisOffset(year, month, day, hours);
  const d = Date.UTC(year, month, day) / 864e5 - Date.UTC(1999, 11, 31) / 864e5 + utc / 24;
  // Lune
  const N = rev(125.1228 - .0529538083 * d), i = 5.1454, w = rev(318.0634 + .1643573223 * d);
  const a = 60.2666, e = .0549, M = rev(115.3654 + 13.0649929509 * d);
  // Soleil
  const ws = rev(282.9404 + 4.70935e-5 * d), Ms = rev(356.047 + .9856002585 * d), es = .016709 - 1.151e-9 * d;
  let E = M + e / rad * Math.sin(M * rad) * (1 + e * Math.cos(M * rad));
  for (let k = 0; k < 5; k++) E = E - (E - e / rad * Math.sin(E * rad) - M) / (1 - e * Math.cos(E * rad));
  const xv = a * (Math.cos(E * rad) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E * rad);
  const v = Math.atan2(yv, xv) / rad, r = Math.hypot(xv, yv);
  const xh = r * (Math.cos(N * rad) * Math.cos((v + w) * rad) - Math.sin(N * rad) * Math.sin((v + w) * rad) * Math.cos(i * rad));
  const yh = r * (Math.sin(N * rad) * Math.cos((v + w) * rad) + Math.cos(N * rad) * Math.sin((v + w) * rad) * Math.cos(i * rad));
  const zh = r * Math.sin((v + w) * rad) * Math.sin(i * rad);
  let lon_m = Math.atan2(yh, xh) / rad, lat_m = Math.atan2(zh, Math.hypot(xh, yh)) / rad;
  // Perturbations principales.
  const Ls = rev(Ms + ws), Lm = rev(M + w + N), D = rev(Lm - Ls), F = rev(Lm - N);
  lon_m += -1.274 * Math.sin((M - 2 * D) * rad) + .658 * Math.sin(2 * D * rad) - .186 * Math.sin(Ms * rad)
    - .059 * Math.sin((2 * M - 2 * D) * rad) - .057 * Math.sin((M - 2 * D + Ms) * rad) + .053 * Math.sin((M + 2 * D) * rad)
    + .046 * Math.sin((2 * D - Ms) * rad) + .041 * Math.sin((M - Ms) * rad) - .035 * Math.sin(D * rad);
  lat_m += -.173 * Math.sin((F - 2 * D) * rad) - .055 * Math.sin((M - F - 2 * D) * rad) - .046 * Math.sin((M + F - 2 * D) * rad);
  // Écliptique -> équatoriales.
  const ecl = 23.4393 - 3.563e-7 * d;
  const xe = Math.cos(lon_m * rad) * Math.cos(lat_m * rad);
  const ye = Math.sin(lon_m * rad) * Math.cos(lat_m * rad) * Math.cos(ecl * rad) - Math.sin(lat_m * rad) * Math.sin(ecl * rad);
  const ze = Math.sin(lon_m * rad) * Math.cos(lat_m * rad) * Math.sin(ecl * rad) + Math.sin(lat_m * rad) * Math.cos(ecl * rad);
  const RA = Math.atan2(ye, xe) / rad, Dec = Math.atan2(ze, Math.hypot(xe, ye)) / rad;
  // Temps sidéral local.
  const GMST0 = rev(Ls + 180) / 15;
  const LST = GMST0 + utc + lon / 15;
  const HA = rev((LST * 15 - RA));
  const x = Math.cos(HA * rad) * Math.cos(Dec * rad), y = Math.sin(HA * rad) * Math.cos(Dec * rad), z = Math.sin(Dec * rad);
  const xhor = x * Math.sin(lat * rad) - z * Math.cos(lat * rad), zhor = x * Math.cos(lat * rad) + z * Math.sin(lat * rad);
  let alt = Math.asin(zhor) / rad;
  // Parallaxe (la Lune est proche : jusqu'à 1° plus basse que vue du centre de la Terre).
  alt -= Math.asin(1 / r) / rad * Math.cos(alt * rad);
  const az = rev(Math.atan2(y, xhor) / rad + 180);
  const elong = Math.acos(Math.cos((lon_m - Ls) * rad) * Math.cos(lat_m * rad)) / rad;
  const phase = (1 - Math.cos(elong * rad)) / 2;
  // Réfraction atmosphérique approchée au ras de l’horizon (en degrés).
  if (alt > -1 && alt < 85) alt += 1.02 / (60*Math.tan((alt+10.3/(alt+5.11))*rad));
  const gridAz = (az-convergence)*rad, c = Math.cos(alt * rad);
  return {elevation: alt, azimuth: az, phase,
    direction: {x: c * Math.sin(gridAz), y: Math.sin(alt * rad), z: -c * Math.cos(gridAz)}};
}

const lightsVertex = /* glsl */`
  attribute vec4 lamp;   // couleur (0 orangé, 1 blanc, 2 diode blanc bleuté, 3 chaude sous la voûte), taille, graine, 0
  uniform float night, pixelRatio, miroir, echelle;
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.);
    // Un léger décalage évite que la vasque masque son propre halo.
    if (lamp.x>3.5) mv.z+=.29;
    gl_Position = projectionMatrix * mv;
    // Taille apparente : un halo de quelques pixels qui ne disparaît pas au loin.
    float s = lamp.y * 1280. * projectionMatrix[1][1] / -mv.z, sc = clamp(s, 4.7, 17.);
    gl_PointSize = night < .02 ? 0. : max(2.,sc * pixelRatio*echelle);
    vKind = lamp.x;
    vNight = night * (.65 + .35 * lamp.z);
    // Chapelle : des centaines de petites diodes ; au loin, grossies au minimum de 4,7 px, elles gardent leur énergie
    // (rapport des aires) au lieu de se fondre en un pâté aveuglant. La lueur chaude de la voûte (3) s'efface de près,
    // où les murs ocre éclairés de chapelle.js prennent le relais.
    if (lamp.x > 3.5) {
      gl_PointSize = max(2.,clamp(s,6.,122.)*pixelRatio*echelle);
      vNight *= (1.-.73*miroir)*(1.-smoothstep(.0,.57,(cameraPosition.y-position.y)/max(1.,-mv.z)));
    } else if (lamp.x < 1.5) {
      // Ce halo représente une fenêtre trop petite pour être résolue.
      // Dans le reflet, conserver seulement la lumière qui en provient.
      float allume=mix(.05,1.,smoothstep(.2,.65,lamp.z));
      vNight *= smoothstep(285.,595.,length(mv.xyz))*allume*mix(.72,.027,miroir);
    } else vNight *= (1.-.885*miroir)*min(1., pow(s / sc, 1.25)) * (lamp.x > 2.5 ? 1. - smoothstep(3., 10., s) : 1.);
    #include <logdepthbuf_vertex>
  }
`;
const lightsFragment = /* glsl */`
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = gl_PointCoord - .5;
    float r = length(c) * 2.;
    float a = exp(-r*r*14.) + .16*exp(-r*r*2.7);
    if(vKind>3.5) {
      vec3 teinte = vec3(1.,.735,.415);
      float halo = .22*exp(-r*r*6.)+.41*exp(-r*r*39.)+.99*exp(-r*r*215.);
      gl_FragColor = vec4(teinte*halo, vNight);
      return;
    }
    if (a < .02) discard;
    vec3 col = vKind > 2.5 ? vec3(1., .7, .28) : vKind > 1.5 ? vec3(.66, .78, 1.) : vKind > .5 ? vec3(1., .93, .82) : vec3(1., .5, .091);
    float gain=vKind<1.5?3.46:8.;
    gl_FragColor = vec4(col * a * gain, a * vNight);
  }
`;
export async function createNight(data, {low}) {
  const group = new T.Group();
  group.name = 'nuit';
  const json = await (await fetch(data.url('buildings.json'))).json();
  const list = Array.isArray(json) ? json : json.buildings || [];
  let s = 4242;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const pos = [], lamp = [];
  for (const b of list) {
    const r = b.r || [];
    if (!r.length) continue;
    const cx = r.reduce((t, p) => t + p[0], 0) / r.length, cz = r.reduce((t, p) => t + p[1], 0) / r.length;
    if (estChapelle(b)) continue;   // éclairée à part, ci-dessous
    // Relais des fenêtres sous le pixel. Ancrer les lueurs sur les façades
    // et jamais en l’air au-dessus des toits des petites maisons.
    const area = Math.abs(r.reduce((t, p, k) => { const q = r[(k + 1) % r.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const n = (rnd() < .9 ? 1 + (rnd() < .55 ? 1 : 0) : 0) + Math.min(6, Math.floor(area / 250));
    for (let k = 0; k < n; k++) {
      const i=Math.floor(rnd()*r.length);
      const p=r[i], q=r[(i+1)%r.length], t=.19+.62*rnd();
      const x=T.MathUtils.lerp(p[0],q[0],t), z=T.MathUtils.lerp(p[1],q[1],t);
      const recul=.31/Math.max(.4,Math.hypot(x-cx,z-cz));
      const h=Math.min(Math.max(1.34,(b.h||3)-.61),1.81+2.7*Math.floor(rnd()*Math.max(1,b.h/3||1)));
      pos.push(x+(x-cx)*recul, data.heightAt(cx,cz)+h, z+(z-cz)*recul);
      // Éclairage public au sodium (orangé) pour la plupart, quelques blancs (LED, fenêtres).
      lamp.push(rnd() < .82 ? 0 : 1, 1 + 1.1 * rnd(), rnd(), 0);
    }
  }
  const lampes = data.reverberes || [];
  eclairement.value = photometrie(lampes);
  for(const {x,y,z,hauteur} of lampes){
    pos.push(x,y,z);
    lamp.push(4,hauteur>6?.81:hauteur>3?.61:.224,1.,0);
  }
  // Chapelle de la Motte : points le long des lignes du modèle (repère local de chapelle.js).
  {
    const R = chapelleRepere(data), C = CHAPELLE, a = C.A - C.ret, b = C.B - C.ret;
    const put = (x, y, z, kind, size) => {
      const [wx, wz] = R.toWorld(x, z);
      pos.push(wx, R.y0 + y, wz);
      lamp.push(kind, size, .7 + .3 * rnd(), 0);
    };
    const line = (p, q, step, kind, size) => {
      const n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / step));
      for (let i = 0; i <= n; i++) put(p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, p[2] + (q[2] - p[2]) * i / n, kind, size);
    };
    // arêtiers de la flèche, au-dessus des toits
    const [f0, f1, fr] = C.fleche, y = C.mur + C.gx * C.pente;
    for (let k = 0; k < 8; k++) {
      const th = Math.PI / 8 + k * Math.PI / 4, r = (fr + .08) * (f1 - y) / (f1 - f0);
      line([r * Math.sin(th), y, r * Math.cos(th)], [0, f1 + .1, 0], .3, 2, .22);
    }
    // rampants des quatre pignons
    for (let f = 0; f < 4; f++) {
      const g = f % 2 ? C.gz : C.gx, off = (f % 2 ? b : a) + .12, h = g * C.pente, rot = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][f];
      const P = (s, yy) => [s * Math.cos(rot) + off * Math.sin(rot), yy, -s * Math.sin(rot) + off * Math.cos(rot)];
      line(P(-g - .1, C.mur + .3), P(0, C.mur + h + .3), .3, 2, .22);
      line(P(g + .1, C.mur + .3), P(0, C.mur + h + .3), .3, 2, .22);
    }
    // aiguilles des pinacles (arêtes d'angle)
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let k = 0; k < 4; k++) {
      const th = Math.PI / 4 + k * Math.PI / 2, px = sx * (a - .5), pz = sz * (b - .5);
      line([px + .42 * Math.sin(th), C.pinacle[0] + .3, pz + .42 * Math.cos(th)], [px, C.pinacle[2] + .05, pz], .3, 2, .2);
    }
    // lueur chaude sous la voûte : colonne de grosses lueurs au milieu des arcs, vue de loin
    for (let yy = .8; yy < C.clef; yy += .7) put(0, yy, 0, 3, 1.4);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('lamp', new T.Float32BufferAttribute(lamp, 4));
  const uniforms = {night: {value: 0}, pixelRatio: {value: Math.min(devicePixelRatio, 2)}, miroir:{value:0}, echelle:{value:1}};
  const lights = new T.Points(geo, new T.ShaderMaterial({uniforms, vertexShader: lightsVertex, fragmentShader: lightsFragment,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending}));
  lights.frustumCulled = false;
  // Le miroir du lac a sa propre résolution. Un point de même diamètre
  // en pixels y couvrait jusqu'à seize fois sa surface apparente.
  let vue;
  lights.onBeforeRender=(renderer,scene,camera)=>{
    const miroir=camera!==vue;
    uniforms.miroir.value=miroir?1:0;
    uniforms.echelle.value=miroir?Math.min(1,(renderer.getRenderTarget()?.height??1)/renderer.domElement.height):1;
    lights.material.uniformsNeedUpdate=true;
  };
  group.add(lights);

  // Deux sources supplémentaires au maximum, comme sur l’ancienne aire.
  // Les faisceaux au sol existent toujours. Les sources proches font vivre
  // les volumes, y compris les promeneurs et la carrosserie des véhicules.
  const proches=Array.from({length:low?1:2},()=>{
    const l=new T.PointLight(0xffdfb2,0,24,2);
    group.add(l);
    return l;
  });
  const distances=lampes.map(l=>({l,d:0}));
  function update(night,heure,camera,renderer) {
    vue=camera;
    reglerVeille(night,heure);
    uniforms.night.value = night;
    uniforms.pixelRatio.value = renderer.getPixelRatio();
    group.visible = night > .001;
    if(!group.visible)return;
    for(const a of distances)a.d=Math.hypot(camera.position.x-a.l.x,camera.position.z-a.l.z);
    distances.sort((a,b)=>a.d-b.d);
    const seuil=distances[proches.length]?.d??42;
    for(let i=0;i<proches.length;i++){
      const point=proches[i], cible=distances[i];
      if(!cible){point.intensity=0;continue;}
      const {x,y,z,hauteur}=cible.l;
      const gain=(1-T.MathUtils.smoothstep(cible.d,14,30))*T.MathUtils.smoothstep(seuil-cible.d,0,5);
      point.position.set(x,y-.18,z);
      point.distance=hauteur*3.1;
      point.intensity=night*gain*hauteur*hauteur*(hauteur<3?.129:.42);
    }
  }
  return {group, update};
}
