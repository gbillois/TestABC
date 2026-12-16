// Surface du lac. Les vagues viennent du spectre FFT de Sierra Water (src/sierra/spectrum.js),
// remis à l'échelle d'un petit plan d'eau de plaine :
//  - longueur d'onde de pic d'après la formule JONSWAP limitée par le fetch (vent, distance sur l'eau),
//  - abri des rives au vent (fetch local mesuré dans la bathymétrie),
//  - risées qui avancent avec le vent,
//  - rugosité non résolue de Cox et Munk (1954) pour le scintillement du soleil,
//  - eau turbide : transparence au disque de Secchi 0,3 à 1,2 m (AERMC 2023).
import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {makeWind} from '../sierra/capillary.js';
import {waveBands} from '../sierra/spectrum.js';

const g = 9.81;
const HEADING = waveBands[0].heading; // direction de propagation du spectre dans sa tuile

// Paramètres d'une mer de vent limitée par le fetch (JONSWAP, Hasselmann et al. 1973).
export function windSea(U, fetch) {
  const u = Math.max(.5, U);
  const x = g * fetch / (u * u);
  const fp = 3.5 * (g / u) * Math.pow(x, -.33);
  const Tp = 1 / fp;
  const Lp = g * Tp * Tp / (2 * Math.PI);
  const Hs = .0016 * u * u / g * Math.sqrt(x);
  return {Tp, Lp, Hs};
}

function expand(ring, d) {
  const clockwise = T.ShapeUtils.isClockWise(ring);
  const s = clockwise ? -1 : 1;
  return ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const t = new T.Vector2(b.x - a.x, b.y - a.y).normalize();
    return new T.Vector2(p.x + s * t.y * d, p.y - s * t.x * d);
  });
}

function bedTexture(lake) {
  // Profondeur (m) sur la grille du lac, en demi-flottants. <= 0 : terre ferme.
  const data = new Uint16Array(lake.w * lake.h);
  for (let i = 0; i < data.length; i++) data[i] = T.DataUtils.toHalfFloat(Math.max(-2, Math.min(4, -lake.y[i])));
  const tex = new T.DataTexture(data, lake.w, lake.h, T.RedFormat, T.HalfFloatType);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

const vertexShader = /* glsl */`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.);
    vWorld = world.xyz;
    vMirror = textureMatrix * vec4(position, 1.);
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */`
  uniform sampler2D tDiffuse, windMap, bedMap;
  uniform vec3 color;
  uniform vec4 bedRect;
  uniform float time, waveScale, windForce, gustiness, kd, roughness2, projScale, glintScale, ripple;
  uniform vec2 windDir, windRot;
  uniform vec3 sunDir, sunColor, skyLight, bodyColor, sandColor, mudColor;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>

  float depthAt(vec2 p) { return texture2D(bedMap, (p - bedRect.xy) / bedRect.zw).r; }

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vWorld.xz;
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 V = toEye / dist;

    // Fetch local : distance parcourue sur l'eau par le vent avant d'arriver ici.
    // Marche vers l'amont ; le passage à la terre est interpolé entre deux pas (pas de paliers).
    float fetch = 400.;
    float dPrev = 0., hPrev = max(.01, depthAt(p));
    for (int i = 1; i <= 14; i++) {
      float d = 2.2 * float(i * i);
      float h = depthAt(p - windDir * d);
      if (h <= 0. && fetch >= 400.) fetch = mix(dPrev, d, hPrev / max(1e-3, hPrev - h));
      dPrev = d; hPrev = h;
    }
    float shelter = smoothstep(4., 160., fetch);
    // Risées : plaques de vent plus fort qui dérivent avec le vent.
    vec2 g = p - windDir * time * 4.2;
    float gust = .62 * vnoise(g / 95.) + .38 * vnoise(g / 37. + 11.);
    float strength = windForce * shelter * mix(1., .35 + 1.3 * gust, gustiness);

    // Pentes des deux bandes du spectre Sierra, tournées dans le vent et mises à l'échelle.
    mat2 R = mat2(windRot.x, windRot.y, -windRot.y, windRot.x);
    vec2 q = R * p / waveScale;
    vec2 s0 = texture2D(windMap, q / 26.4).rg - .5;
    vec2 s1 = texture2D(windMap, q / 5.82).ba - .5;
    vec2 s2 = texture2D(windMap, mat2(.8, .6, -.6, .8) * q / 1.93).ba - .5;
    // Vaguelettes de près (vérificateur : l'eau proche doit casser les reflets des nuages).
    vec2 s3 = texture2D(windMap, mat2(.6, -.8, .8, .6) * q / .71).rg - .5;
    // Les deux bandes fines s'éteignent quand une ride devient plus petite qu'un pixel (pas de moiré),
    // et non plus à 70 m : de loin, vues en raccourci, elles font les traits horizontaux des photos.
    float fw2 = length(fwidth(q / 1.93)), fw3 = length(fwidth(q / .71));
    float k2 = 1. - smoothstep(.25, .9, fw2), k3 = 1. - smoothstep(.25, .9, fw3);
    // Les rides fines, quand elles sont résolues (de près), portent l'essentiel de la pente : on les voit comme des
    // traits clairs et sombres (IMG_6511, vent de 3 à 4 m/s) au lieu d'un flou gris uniforme.
    vec2 slope = (s0 * .22 + s1 * .1 + (s2 * .13 * k2 + s3 * .09 * k3)) * strength;
    // Rides capillaires toujours présentes (même par vent nul, la surface d'un lac frissonne) :
    // elles brisent les reflets en traits horizontaux (IMG_3019) et la traînée de la Lune en taches.
    float calm = ripple * shelter * (.6 + .4 * gust);
    slope += (s1 * .05 + s2 * .07 * k2 + s3 * .06 * k3) * calm;
    slope = slope * R; // retour au repère du monde (transposée)
    vec3 N = normalize(vec3(-slope.x, 1., -slope.y));

    // Reflet : rendu miroir de la scène. Une surface ridée renvoie, pour chaque pixel, la lumière
    // d'un éventail de directions : les facettes inclinées vers l'observateur montrent le ciel
    // au-dessus des arbres (Cox et Munk : écart-type des pentes ~ sqrt(0,003 + 0,00512 U)).
    // On moyenne le miroir sur cet éventail, surtout vers le ciel (vers le bas de l'image miroir).
    float cosV = max(.0001, dot(N, V));
    vec2 uv0 = vMirror.xy / vMirror.w;
    float sigma = .32 * sqrt(roughness2 * 2.) * strength / max(.05, windForce); // pente rms locale (rad)
    // Par calme plat, la division par la force du vent multipliait l'éventail par 20 : la Lune basse tirait une colonne
    // continue jusqu'au rivage (IMG_5277 : un disque et quelques éclats). Plafond : la pente rms de Cox et Munk.
    sigma = min(sigma, sqrt(roughness2 * 2.));
    // La part des pentes dessinée par les rides résolues ne doit plus être floutée une seconde fois.
    sigma *= mix(1., .4, k3);
    float spread = 2. * sigma * projScale;          // angle doublé à la réflexion, en fraction d'image
    vec2 jitter = slope * vec2(.5, 1.8) / (1. + .01 * dist);
    float phase = fract(dot(slope, vec2(23., 41.)) * 6. + .5);
    vec3 reflected = vec3(0.);
    float wsum = 0.;
    for (int k = 0; k < 8; k++) {
      float t = (float(k) + phase) / 8.;          // 0 -> 1 : de la réflexion directe vers le ciel
      float off = spread * (t * 3. - .8);
      float w = exp(-.5 * pow(t * 3. - 1., 2.));
      vec2 uv = uv0 + jitter + vec2(0., -off);
      uv = clamp(uv, vec2(.002), vec2(.998));
      reflected += texture2D(tDiffuse, uv).rgb * w;
      wsum += w;
    }
    reflected /= wsum;
    // Sur une eau ridée, une part des facettes regarde l'observateur : le Fresnel moyen reste
    // loin de 1 même au ras de l'eau (angle effectif ~ deux écarts-types de pente).
    float cosE = sqrt(cosV * cosV + 14. * sigma * sigma);
    float F = .02 + .98 * pow(1. - min(1., cosE), 5.);

    // Colonne d'eau turbide : on voit le fond seulement là où il y a peu d'eau.
    // (+12 cm : la carte du fond lisse la pente de la grève ; sans cela l'eau paraît claire sur des mètres)
    float depth = max(0., depthAt(p)) + .12;
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    // Lumière qui entre dans l'eau : soleil direct et tout le ciel (sous un ciel couvert, le ciel entier éclaire).
    vec3 light = sunColor * max(0., sunDir.y) + skyLight * 1.25;
    vec3 body = bodyColor * light;

    // Scintillement du soleil : rugosité non résolue (Cox et Munk).
    vec3 H = normalize(sunDir + V);
    float NH = max(0., dot(N, H));
    float a2 = roughness2 * (1. + .00035 * dist);
    float t2 = (1. - NH * NH) / max(1e-4, NH * NH);
    float D = exp(-t2 / a2) / (3.14159 * a2 * pow(max(NH, 1e-3), 4.));
    float NL = max(0., dot(N, sunDir));
    float Fs = .02 + .98 * pow(1. - max(0., dot(H, V)), 5.);
    vec3 glint = sunColor * Fs * D * NL / max(.05, 4. * cosV * max(NL, .05)) * smoothstep(-.02, .06, sunDir.y) * glintScale;

    vec3 colorOut = F * reflected + (1. - F) * body + glint;
    float alpha = F + (1. - F) * (1. - Tr);
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export function createWater(data, renderer, {low}) {
  const {lake} = data.meta;
  const toV2 = ([x, z]) => new T.Vector2(x, -z);
  const shape = new T.Shape(expand(lake.outline.map(toV2), 1.5));
  for (const island of lake.islands) shape.holes.push(new T.Path(expand(island.map(toV2), -1)));
  const geo = new T.ShapeGeometry(shape);
  const shader = {
    name: 'Lac de Vesoul-Vaivre',
    uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {
      color: {value: null}, tDiffuse: {value: null}, textureMatrix: {value: null},
      windMap: {value: null}, bedMap: {value: null}, bedRect: {value: new T.Vector4()},
      time: {value: 0}, waveScale: {value: 1}, windForce: {value: .5}, gustiness: {value: .6},
      kd: {value: 2}, glintScale: {value: 1}, ripple: {value: .3}, roughness2: {value: .02}, projScale: {value: 1}, windDir: {value: new T.Vector2(1, 0)}, windRot: {value: new T.Vector2(1, 0)},
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color(3, 3, 3)}, skyLight: {value: new T.Color(.5, .6, .8)},
      bodyColor: {value: new T.Color()}, sandColor: {value: new T.Color()}, mudColor: {value: new T.Color()},
    }]),
    vertexShader, fragmentShader,
  };
  const size = new T.Vector2();
  renderer.getDrawingBufferSize(size);
  const scale = low ? .4 : .75;
  const mirror = new Reflector(geo, {
    textureWidth: Math.round(size.x * scale), textureHeight: Math.round(size.y * scale),
    clipBias: .002, shader, multisample: low ? 0 : 4,
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.name = 'lac';
  const m = mirror.material;
  m.fog = true;
  m.transparent = true;
  m.uniforms.color.value = new T.Color(1, 1, 1);
  const bed = bedTexture(data.levels.lake);
  const lv = data.levels.lake;
  m.uniforms.bedMap.value = bed;
  m.uniforms.bedRect.value.set(lv.x0, lv.z0, lv.x1 - lv.x0, lv.z1 - lv.z0);
  const wind = makeWind(renderer, low, false);
  m.uniforms.windMap.value = wind.texture;

  const state = {U: 4, from: 225, gustiness: .6, secchi: .8, clock: 0, scale: 1, force: .5, dir: new T.Vector2(), rot: new T.Vector2()};

  function setWind(U, fromDeg, fetch = 1100) {
    state.U = U; state.from = fromDeg;
    // Direction vers laquelle souffle le vent (un vent de sud-ouest pousse vers le nord-est).
    const a = (fromDeg + 180) * Math.PI / 180;
    state.dir.set(Math.sin(a), -Math.cos(a));
    // Rotation qui aligne le spectre sur ce vent.
    const target = Math.atan2(state.dir.x, state.dir.y);
    const r = target - HEADING;
    state.rot.set(Math.cos(r), Math.sin(r));
    const sea = windSea(U, fetch);
    state.sea = sea;
    state.scale = T.MathUtils.clamp(sea.Lp / waveBands[0].peak, .18, 1.6);
    state.force = Math.pow(T.MathUtils.clamp((U - .2) / 9, 0, 1.2), .9);
    // Cox et Munk : variance des pentes = 0,003 + 0,00512 U ; la moitié n'est pas résolue par la texture.
    // Plancher : par calme plat, écart-type des pentes de 0,35° ; la part du vent monte en U² sous 2 m/s (IMG_5277 : la
    // Lune basse se reflète en disque avec quelques éclats, et non en colonne continue jusqu'au rivage).
    m.uniforms.roughness2.value = .00002 + .5 * (.003 + .00512 * U) * Math.min(1, U / 2) ** 2;
    // Frisson de surface : faible par calme plat (le miroir reste), plus marqué dès une brise légère.
    m.uniforms.ripple.value = T.MathUtils.clamp(.06 + .45 * U, .06, 1);
  }
  function setSecchi(z) {
    state.secchi = z;
    // Coefficient d'atténuation diffuse ~ 1,7 / profondeur de Secchi (Poole et Atkins).
    m.uniforms.kd.value = 1.7 / z;
    // Plus l'eau est chargée (efflorescence), plus elle est verte.
    const bloom = 1 - T.MathUtils.smoothstep(z, .3, 1.2);
    // Diffusion par les particules en suspension (eau turbide, AERMC 2023) : le bleu est absorbé, la lumière remontante est vert-jaune.
    // Mesuré sur IMG_3019 et photo2 : l'eau proche est gris bleu (sRGB 118, 128, 133), pas olive ; elle ne verdit
    // qu'en efflorescence d'été.
    // Eau turbide sans algues (novembre, IMG_3092) : gris ; le vert ne vient qu'avec une vraie efflorescence (Secchi < 0,4 m).
    const algae = 1 - T.MathUtils.smoothstep(z, .25, .5);
    m.uniforms.bodyColor.value.setRGB(.072 + .006 * algae, .082 + .016 * algae, .09 - .03 * algae);
  }
  setWind(4, 225);
  setSecchi(.8);

  // Hauteur des vagues sous un point (pour faire tanguer la caméra sur l'eau).
  function heightAt(x, z) {
    const {rot, scale, force} = state;
    const qx = (rot.x * x - rot.y * z) / scale, qz = (rot.y * x + rot.x * z) / scale;
    return wind.heightAt ? wind.heightAt(qx, qz, 0, state.clock) * scale * force * .8 : 0;
  }

  function update(dt, time, env, camera) {
    // Une pente de 1 rad décale le reflet de cot(fov/2)/2 hauteurs d'image.
    if (camera) m.uniforms.projScale.value = .5 / Math.tan(camera.fov * Math.PI / 360);
    state.clock += dt / Math.sqrt(state.scale);
    wind.update(state.clock, 0);
    const u = m.uniforms;
    u.time.value = time;
    u.waveScale.value = state.scale;
    u.windForce.value = state.force;
    u.gustiness.value = state.gustiness;
    u.windDir.value.copy(state.dir);
    u.windRot.value.copy(state.rot);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
  }

  function resize(w, h) {
    mirror.getRenderTarget().setSize(Math.round(w * scale), Math.round(h * scale));
  }

  return {mesh: mirror, update, setWind, setSecchi, heightAt, resize, state};
}
