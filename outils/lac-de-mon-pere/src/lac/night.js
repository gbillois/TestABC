// La nuit au bord du lac (photo IMG_5277 : pleine lune sur la Motte, chapelle illuminée,
// lumières de Vesoul et de Vaivre qui se reflètent dans l'eau).
//  - position de la Lune : algorithme simplifié de Paul Schlyter (précision ~0,5° avec les
//    principales perturbations), phase d'après l'élongation au Soleil ;
//  - éclairage public : quelques points lumineux par bâtiment de la BD TOPO (orangés ou blancs) ;
//  - chapelle de la Motte : mise en lumière blanche (projecteurs), d'après la photo.
import * as T from 'three';
import {VESOUL, convergence, parisOffset} from './sun.js';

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
  attribute vec4 lamp;   // couleur (0 orangé, 1 blanc), taille, graine, 0
  uniform float night, pixelRatio;
  varying float vKind, vNight;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = viewMatrix * modelMatrix * vec4(position, 1.);
    gl_Position = projectionMatrix * mv;
    // Taille apparente : un halo de quelques pixels qui ne disparaît pas au loin.
    gl_PointSize = night < .02 ? 0. : clamp(lamp.y * 1280. * projectionMatrix[1][1] / -mv.z, 4.7, 17.) * pixelRatio;
    vKind = lamp.x;
    vNight = night * (.65 + .35 * lamp.z);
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
    if (a < .02) discard;
    vec3 col = vKind > .5 ? vec3(1., .93, .82) : vec3(1., .5, .091);
    gl_FragColor = vec4(col * a * 8. * vNight, a * vNight);
  }
`;
// Chapelle illuminée : panneau vertical lumineux en forme de nef et de clocher pointu.
const chapelFragment = /* glsl */`
  uniform float night;
  varying vec2 vUv;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vUv * 2. - 1.;              // x de -1 à 1, y de -1 (pied) à 1 (pointe)
    float tower = step(abs(p.x), .32) * step(p.y, .25);
    float spire = step(abs(p.x), .32 * (1. - (p.y - .25) / .75)) * step(.25, p.y);
    float nave = step(abs(p.x), .95) * step(p.y, -.45);
    float shape = max(max(tower, spire), nave);
    float glow = exp(-dot(p * vec2(1.1, .6), p * vec2(1.1, .6)) * 1.6) * .45;
    float a = max(shape, glow) * night;
    if (a < .01) discard;
    // Mise en lumière blanc bleuté (IMG_5277 : la statue se détache, bleutée, au sommet de la colline).
    vec3 col = mix(vec3(.6, .75, 1.), vec3(.86, .93, 1.), shape);
    gl_FragColor = vec4(col * (shape * 6. + glow * 1.6), a);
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
  let chapel = null;
  for (const b of list) {
    const r = b.r || [];
    if (!r.length) continue;
    const cx = r.reduce((t, p) => t + p[0], 0) / r.length, cz = r.reduce((t, p) => t + p[1], 0) / r.length;
    if (b.u === 'Religieux' && Math.hypot(cx - 2657, cz - 525) < 30) chapel = {x: cx, z: cz, h: b.h || 12};
    // Fenêtres et lampadaires : neuf maisons sur dix en montrent au moins un (IMG_5277 : un chapelet
    // de lumières au pied de la Motte et le long de la rive) ; plus pour les grands bâtiments.
    const area = Math.abs(r.reduce((t, p, k) => { const q = r[(k + 1) % r.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const n = (rnd() < .9 ? 1 + (rnd() < .55 ? 1 : 0) : 0) + Math.min(6, Math.floor(area / 250));
    for (let k = 0; k < n; k++) {
      const p = r[Math.floor(rnd() * r.length)];
      const x = cx + (p[0] - cx) * (.8 + .5 * rnd()), z = cz + (p[1] - cz) * (.8 + .5 * rnd());
      pos.push(x, data.heightAt(x, z) + 3.5 + 6.5 * rnd(), z);
      // Éclairage public au sodium (orangé) pour la plupart, quelques blancs (LED, fenêtres).
      lamp.push(rnd() < .82 ? 0 : 1, 1 + 1.1 * rnd(), rnd(), 0);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('lamp', new T.Float32BufferAttribute(lamp, 4));
  const uniforms = {night: {value: 0}, pixelRatio: {value: Math.min(devicePixelRatio, 2)}};
  const lights = new T.Points(geo, new T.ShaderMaterial({uniforms, vertexShader: lightsVertex, fragmentShader: lightsFragment,
    transparent: true, depthWrite: false, blending: T.AdditiveBlending}));
  lights.frustumCulled = false;
  group.add(lights);

  if (chapel) {
    const h = chapel.h * 2.4;
    const quad = new T.PlaneGeometry(chapel.h * 1.72, h);
    const chapelMat = new T.ShaderMaterial({uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'varying vec2 vUv;\n#include <common>\n#include <logdepthbuf_pars_vertex>\nvoid main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n#include <logdepthbuf_vertex>\n}',
      fragmentShader: chapelFragment});
    const sign = new T.Mesh(quad, chapelMat);
    sign.position.set(chapel.x, data.heightAt(chapel.x, chapel.z) + h / 2 - 1, chapel.z);
    sign.onBeforeRender = (r, sc, cam) => { sign.rotation.y = Math.atan2(cam.position.x - sign.position.x, cam.position.z - sign.position.z); };
    group.add(sign);
  }

  function update(night) {
    uniforms.night.value = night;
    group.visible = night > .01;
  }
  return {group, update};
}
