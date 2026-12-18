// Pluie et neige, comme dans Les Voyageurs du temps (techniques réécrites, aucun code copié) :
//  - les gouttes ou les flocons sont des cartes instanciées dans une boîte de 36 x 22 x 36 m qui suit le regard,
//    penchées par le vent ; la neige tombe lentement en tourbillonnant, la pluie file en traits ;
//  - la neige s'accumule (quelques dizaines de secondes) sur toutes les faces tournées vers le ciel : sol, toits, routes,
//    pontons, bateaux, branches et feuillage ; elle fond quand le temps change ;
//  - sous la pluie, le sol et les toits deviennent sombres et brillants (eau en film), le lac se couvre de ronds.
import * as T from 'three';

// Réglage partagé par tous les matériaux (valeurs mises à jour à chaque image).
export const weatherUniforms = {snowCover: {value: 0}, wetness: {value: 0}, rainRate: {value: 0},
  // Poids des saisons (printemps, été, automne, hiver), fondus d'un mois sur l'autre : pour les haies, arbustes, pelouses.
  saison: {value: new T.Vector4(0, 1, 0, 0)},
  // Empreintes dans la neige : les 48 derniers pas du promeneur (x, z, cap, côté), comme au château des Voyageurs du temps.
  pas: {value: Array.from({length: 48}, () => new T.Vector4(1e6, 1e6, 0, 0))}};
let pasN = 0, pasPos = null, pasCote = 1;
// À chaque image : un pas tous les 70 cm de marche, pied gauche puis pied droit, à 12 cm de l'axe.
export function marcher(x, z, cap, aPied) {
  if (!aPied) { pasPos = null; return; }
  if (!pasPos) { pasPos = [x, z]; return; }
  const d = Math.hypot(x - pasPos[0], z - pasPos[1]);
  if (d < .7) return;
  pasPos = [x, z]; pasCote = -pasCote;
  const a = cap * Math.PI / 180, ox = Math.cos(a) * .12 * pasCote, oz = Math.sin(a) * .12 * pasCote;
  weatherUniforms.pas.value[pasN++ % 48].set(x + ox, z + oz, a, pasCote);
}

// Jour de l'année -> poids des quatre saisons (milieux : 15 avril, 15 juillet, 15 octobre, 15 janvier).
const cibleSaison=new T.Vector4();
export function setSaison(month, day, part=1) {
  const doy = (Date.UTC(2001, month, day) - Date.UTC(2001, 0, 1)) / 864e5;
  const w = c => Math.max(0, 1 - Math.min(Math.abs(doy - c), 365 - Math.abs(doy - c)) / 91.25);
  const v = [w(105), w(196), w(288), w(15)], s = v[0] + v[1] + v[2] + v[3];
  weatherUniforms.saison.value.lerp(cibleSaison.set(v[0]/s,v[1]/s,v[2]/s,v[3]/s),part);
}

// Feuillage des haies et arbustes selon la saison : vert tendre au printemps, roux et jaune à l'automne ; l'hiver, les
// persistants (h < 0,45 : laurier, thuya, troène) deviennent vert sombre et terne, les caducs brun gris (feuilles sèches,
// charmille). h : un tirage par buisson.
export const saisonGLSL = /* glsl */`
  vec3 saisonFeuille(vec3 c, float h, vec4 s) {
    float lum = dot(c, vec3(.3, .59, .11));
    vec3 spring = c * vec3(1.06, 1.22, .72) + vec3(.012, .02, 0.);
    vec3 autumn = mix(c, vec3(lum * 2.22, lum * 1.03, lum * .32) * mix(vec3(1., .24, .38), vec3(1.07, 1., .61), fract(h * 7.3)), .53 + .43 * h);
    // (un buisson sur quatre persistant ; les autres, caducs, brun gris sec — vérificateur : hiver trop vert)
    vec3 winter = h < .25 ? mix(vec3(lum), c, .4) * vec3(.8, .84, .78) : vec3(lum * 1.35, lum * 1.12, lum * .82);
    return c * s.y + spring * s.x + autumn * s.z + winter * s.w;
  }
`;

// Neige et sol mouillé sur un MeshStandardMaterial quelconque : position monde calculée au sommet (instances comprises),
// normale tirée des dérivées écran (face tournée vers le ciel), petit bruit pour un bord de neige irrégulier.
const vertexPars = 'varying vec3 vWeatherW;\n';
const vertexBody = `
  { vec4 ww = vec4(transformed, 1.);
    #ifdef USE_INSTANCING
    ww = instanceMatrix * ww;
    #endif
    vWeatherW = (modelMatrix * ww).xyz; }
`;
export const empreinteGLSL = `uniform vec4 pas[48];
float empreinte(vec2 p) {
  float e = 0.;
  for (int i = 0; i < 48; i++) {
    vec2 d = p - pas[i].xy;
    if (dot(d, d) > .09) continue;
    float c = cos(pas[i].z), s = sin(pas[i].z);
    vec2 q = vec2(d.x * c + d.y * s, d.x * s - d.y * c);
    float sole = 1. - smoothstep(.8, 1., length(q / vec2(.065, .12) - vec2(0., .4)));
    float heel = 1. - smoothstep(.8, 1., length(q / vec2(.045, .05) + vec2(0., 2.)));
    e = max(e, max(sole, heel));
  }
  return e;
}
`;
const fragmentPars = `varying vec3 vWeatherW;
uniform float snowCover, wetness;
uniform vec4 pas[48];
// empreinte de chaussure : ellipse de 28 x 11 cm, talon et semelle séparés
float empreinte(vec2 p) {
  float e = 0.;
  for (int i = 0; i < 48; i++) {
    vec2 d = p - pas[i].xy;
    if (dot(d, d) > .09) continue;
    float c = cos(pas[i].z), s = sin(pas[i].z);
    vec2 q = vec2(d.x * c + d.y * s, d.x * s - d.y * c);           // q.x en travers, q.y le long du pas
    float sole = 1. - smoothstep(.8, 1., length(q / vec2(.065, .12) - vec2(0., .4)));
    float heel = 1. - smoothstep(.8, 1., length(q / vec2(.045, .05) + vec2(0., 2.)));
    e = max(e, max(sole, heel));
  }
  return e;
}
float wxHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wxNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(wxHash(i), wxHash(i + vec2(1, 0)), f.x), mix(wxHash(i + vec2(0, 1)), wxHash(i + vec2(1, 1)), f.x), f.y); }
`;
const fragmentBody = `
  if (snowCover > .001 || wetness > .001) {
    vec3 nW = normalize(cross(dFdx(vWeatherW), dFdy(vWeatherW)));
    float upF = nW.y;
    float nz = wxNoise(vWeatherW.xz * 1.7) * .6 + wxNoise(vWeatherW.xz * 7.3) * .4;
    // Pluie : film d'eau sur les faces horizontales (plus sombre et lisse), un peu partout ailleurs.
    float wet = wetness * (.35 + .65 * smoothstep(.3, .8, upF));
    diffuseColor.rgb *= 1. - .38 * wet;
    roughnessFactor = mix(roughnessFactor, .18, wet * .85);
    // Neige : épaisse sur le plat, absente sur les murs ; bord découpé par le bruit ; légèrement bleutée à l'ombre.
    float sn = snowCover * smoothstep(.42, .74, upF + .36 * (nz - .5)) * smoothstep(.0, .25, snowCover * 1.4 - .25 * nz);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .89, .95) * (.92 + .1 * nz), sn);
    // empreintes : neige tassée plus sombre et bleutée au fond du pas
    if (sn > .3) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.44, .51, .66), empreinte(vWeatherW.xz) * sn);
    roughnessFactor = mix(roughnessFactor, .82, sn);
    metalnessFactor = mix(metalnessFactor, 0., sn);
  }
`;

// À appeler une fois la scène construite : chaque matériau standard opaque reçoit la neige et la pluie.
export function weatherizeScene(scene, skip = []) {
  const done = new Set();
  const skipped = new Set();
  for (const g of skip) g?.traverse?.(o => skipped.add(o));
  scene.traverse(o => {
    if (!o.isMesh || skipped.has(o)) return;
    for (const m of [o.material].flat()) {
      if (!m?.isMeshStandardMaterial || m.transparent || done.has(m)) continue;
      done.add(m);
      const before = m.onBeforeCompile;
      const key = m.customProgramCacheKey();
      m.onBeforeCompile = (shader, renderer) => {
        before?.call(m, shader, renderer);
        Object.assign(shader.uniforms, weatherUniforms);
        shader.vertexShader = vertexPars + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>' + vertexBody);
        shader.fragmentShader = fragmentPars + shader.fragmentShader.replace('#include <emissivemap_fragment>', fragmentBody + '#include <emissivemap_fragment>');
      };
      m.customProgramCacheKey = () => key + '|meteo';
      m.needsUpdate = true;
    }
  });
  return done.size;
}

// ---------------------------------------------------------------- particules
const pVertex = /* glsl */`
  attribute vec4 seed;              // position de départ dans la boîte (xyz), phase
  // (densite : part des gouttes tombées ; nommée « active », mot réservé du GLSL ES 3.0, elle empêchait le shader de compiler)
  uniform float time, snow, count, densite;
  uniform vec3 centre, box;
  uniform vec2 slant;
  varying float vA, vSnow;
  varying vec2 vUv;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vUv = uv;
    vSnow = snow;
    // Les instances au-delà de la densité voulue sont rejetées hors champ.
    if (float(gl_InstanceID) > densite * count) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float fall = mix(mix(15., 21., seed.w), mix(1.3, 2.4, seed.w), snow);
    vec3 o = seed.xyz * box;
    o.y -= fall * time;
    o.xz += vec2(slant) * time * mix(1., .6, snow);
    // Tourbillon des flocons.
    o.xz += snow * .45 * vec2(sin(time * 1.3 + seed.w * 40.), cos(time * 1.1 + seed.w * 31.));
    o = mod(o - centre + .5 * box, box) - .5 * box + centre;
    // Carte face caméra : trait étiré dans le sens de la chute (pluie) ou petit disque (neige).
    vec3 fallDir = normalize(vec3(slant.x * mix(1., .6, snow), -fall, slant.y * mix(1., .6, snow)));
    vec3 toCam = normalize(cameraPosition - o);
    vec3 side = normalize(cross(fallDir, toCam));
    float len = mix(.55, .045, snow), wid = mix(.008, .045, snow);
    vec3 up = mix(fallDir, normalize(cross(toCam, side)), snow);
    vec3 p = o + side * (uv.x - .5) * wid * 2. + up * (uv.y - .5) * len;
    float d = length(o - cameraPosition);
    vA = smoothstep(18., 12., d) * smoothstep(.4, 1.2, d);
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    #include <logdepthbuf_vertex>
  }
`;
const pFragment = /* glsl */`
  uniform vec3 tint;
  varying float vA, vSnow;
  varying vec2 vUv;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = vUv - .5;
    float disc = smoothstep(.5, .2, length(c));
    float streak = smoothstep(.5, .1, abs(c.x)) * smoothstep(.5, .3, abs(c.y));
    float a = mix(streak * .32, disc * .95, vSnow) * vA;
    if (a < .01) discard;
    gl_FragColor = vec4(tint * mix(.75, 1., vSnow), a);
  }
`;

export function createPrecip({low} = {}) {
  const count = low ? 2600 : 6000;
  const quad = new T.PlaneGeometry(1, 1);
  const geo = new T.InstancedBufferGeometry();
  geo.index = quad.index;
  geo.setAttribute('position', quad.attributes.position);
  geo.setAttribute('uv', quad.attributes.uv);
  const seed = new Float32Array(count * 4);
  for (let i = 0; i < count * 4; i++) seed[i] = Math.random() - (i % 4 === 3 ? 0 : .5);
  geo.setAttribute('seed', new T.InstancedBufferAttribute(seed, 4));
  geo.instanceCount = count;
  const mat = new T.ShaderMaterial({
    uniforms: {time: {value: 0}, snow: {value: 0}, count: {value: count}, densite: {value: 0}, centre: {value: new T.Vector3()},
      box: {value: new T.Vector3(36, 22, 36)}, slant: {value: new T.Vector2()}, tint: {value: new T.Color(1, 1, 1)}},
    vertexShader: pVertex, fragmentShader: pFragment, transparent: true, depthWrite: false,
  });
  const drops = new T.Mesh(geo, mat);
  drops.frustumCulled = false;
  drops.name = 'pluie-neige';
  drops.renderOrder = 5;
  let t = 0;
  // sky : préréglage courant ; rain, snow : intensités voulues (0 à 1).
  function update(dt, camera, env, {rain = 0, snow = 0, windDir, windSpeed = 0}) {
    t += dt;
    const u = mat.uniforms;
    u.time.value = t;
    u.centre.value.copy(camera.position);
    const falling = Math.max(rain, snow);
    u.densite.value += (falling - u.densite.value) * Math.min(1, dt * .8);
    u.snow.value = snow > rain ? 1 : 0;
    if (windDir) u.slant.value.set(windDir.x, windDir.y).multiplyScalar(Math.min(6, windSpeed * .8));
    u.tint.value.copy(env.skyLight).multiplyScalar(1.6).addScalar(.25);
    drops.visible = u.densite.value > .01;
    // La neige tient en 15 s environ et fond en 1 min ; le sol se mouille en 10 s et sèche en 1 min.
    const W = weatherUniforms;
    W.snowCover.value = snow > 0 ? Math.min(1, W.snowCover.value + dt / 15 * snow) : Math.max(0, W.snowCover.value - dt / 60);
    W.wetness.value = rain > 0 ? Math.min(1, W.wetness.value + dt / 10 * rain) : Math.max(0, W.wetness.value - dt / 60);
    W.rainRate.value = u.densite.value * (snow > rain ? 0 : 1);
  }
  // Sauter l'accumulation (changement de vue ou de météo depuis l'interface).
  function settle({rain = 0, snow = 0}) {
    weatherUniforms.snowCover.value = snow;
    weatherUniforms.wetness.value = rain;
    mat.uniforms.densite.value = Math.max(rain, snow);
  }
  return {drops, update, settle};
}
