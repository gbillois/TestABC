// Cumulus de beau temps, vus depuis la rive. Le ciel de Sierra Water dessine des nappes vues
// d'avion ; au ras de l'eau, il faut des nuages en volume : base plate vers 1 200 à 1 600 m,
// sommets bourgeonnants éclairés par le soleil, dessous gris. Chaque nuage est un panneau
// tourné vers la caméra autour de la verticale (la base reste horizontale) ; sa forme et son
// ombrage viennent d'un bruit fractal. Ils se reflètent dans le lac comme le reste de la scène.
import * as T from 'three';

const vertexShader = /* glsl */`
  attribute vec3 aCenter;
  attribute vec3 aSize;   // largeur, hauteur, graine
  varying vec2 vUv;
  varying float vSeed, vDist;
  varying vec3 vWorld, vSide, vFwd;
  varying float vAspect;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 toCam = cameraPosition - aCenter;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x));
    vec3 world = aCenter + side * position.x * aSize.x + vec3(0., 1., 0.) * position.y * aSize.y;
    vUv = position.xy;
    vSeed = aSize.z;
    vDist = length(toCam);
    vWorld = world;
    vSide = side;
    vFwd = normalize(vec3(toCam.x, 0., toCam.z));
    vAspect = aSize.x / aSize.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
    #include <logdepthbuf_vertex>
  }
`;

const fragmentShader = /* glsl */`
  uniform vec3 sunDir, sunColor, ambient, horizon;
  uniform float visibility, amount;
  varying vec2 vUv;
  varying float vSeed, vDist, vAspect;
  varying vec3 vWorld, vSide, vFwd;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  // Hachage sans sinus (Hoskins) : stable en flottants 32 bits, pas de grain parasite.
  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0., a = .5;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= .5; }
    return s;
  }
  void main() {
    #include <logdepthbuf_fragment>
    // Graine entière : l'interpolation des varyings la fait varier d'un pixel à l'autre.
    float seed = floor(vSeed + .5);
    // Repère du nuage en unités de sa hauteur : x de -aspect à +aspect, y de 0 (base) à 1.
    vec2 p = vec2(vUv.x * vAspect, vUv.y);
    p += .05 * (vec2(fbm(p * 4. + seed), fbm(p * 4. + seed + 9.)) - .5);
    // Le nuage est une grappe de bourgeons, plus hauts au centre, sur une base plate.
    // Corps du nuage : une ellipse large et basse, sur laquelle poussent les bourgeons.
    vec2 b0 = vec2(p.x / (vAspect * .86), (p.y - .1) / .42);
    float best = (1. - dot(b0, b0)) * .7; vec3 n = normalize(vec3(b0.x * .5, b0.y, 1.));
    for (int i = 0; i < 22; i++) {
      float fi = float(i);
      float hx = hash(vec2(seed, fi)), hy = hash(vec2(fi, seed + 3.)), hr = hash(vec2(seed + 7., fi + 1.));
      float cx = (hx * 2. - 1.) * vAspect * .8;
      float central = 1. - abs(cx) / max(.1, vAspect);
      float r = (.09 + .15 * hr) * (.55 + .75 * central);
      float cy = min(1. - r, .18 + .5 * central * hy);
      vec2 d = (p - vec2(cx, cy)) / (r * vec2(1.7, 1.));
      float k = 1. - dot(d, d);
      if (k > best) { best = k; n = vec3(d, sqrt(max(0., k))); }
    }
    float wisp = fbm(p * 9. + seed);
    float a = smoothstep(.0, .45, best + .35 * (wisp - .5)) * smoothstep(0., .08, p.y);
    if (a * amount < .01) discard;
    // Normale du bourgeon dans le monde, puis éclairage du soleil et du ciel ; base grise.
    vec3 N = normalize(vSide * n.x + vec3(0., 1., 0.) * n.y + vFwd * n.z);
    float sun = max(0., dot(N, sunDir)) * smoothstep(-.05, .1, sunDir.y);
    float wrap = .5 + .5 * dot(N, sunDir);
    float shade = .8 + .4 * (fbm(p * 6. + seed * 2.) - .5);
    // Base plate et grise (ombre propre du nuage), sommets blancs au soleil.
    float base = smoothstep(.02, .55, p.y);
    vec3 col = ambient * (.3 + .55 * base) + sunColor * (.48 * sun + .1 * wrap) * shade * base * base;
    // Perspective aérienne : les nuages lointains se fondent dans le bleu pâle de l'horizon.
    float haze = 1. - exp(-vDist / (visibility * 1000.) * 1.2);
    col = mix(col, horizon, haze);
    gl_FragColor = vec4(col, a * amount * (1. - .5 * haze));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createClouds() {
  const N = 70;
  const quad = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
  const pos = new Float32Array(N * 18), center = new Float32Array(N * 18), size = new Float32Array(N * 18);
  let seed = 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let n = 0; n < N; n++) {
    // Anneau de 2,5 à 24 km autour du lac ; base entre 1 200 et 1 600 m au-dessus du lac.
    const ang = rnd() * Math.PI * 2, r = 7000 + Math.pow(rnd(), .6) * 20000;
    const w = 1400 + rnd() * 2600, h = w * (.22 + .12 * rnd());
    const c = [Math.cos(ang) * r, 1200 + rnd() * 400, Math.sin(ang) * r], id = Math.floor(rnd() * 997);
    for (let k = 0; k < 6; k++) {
      const i = (n * 6 + k) * 3;
      pos.set([quad[k][0], quad[k][1], 0], i);
      center.set(c, i);
      size.set([w, h, id], i);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('aCenter', new T.BufferAttribute(center, 3));
  geo.setAttribute('aSize', new T.BufferAttribute(size, 3));
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 1400, 0), 30000);
  const mat = new T.ShaderMaterial({
    uniforms: {
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, ambient: {value: new T.Color()},
      horizon: {value: new T.Color()}, visibility: {value: 30}, amount: {value: 0},
    },
    vertexShader, fragmentShader, transparent: true, depthWrite: false, side: T.DoubleSide,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'cumulus';
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  mesh.visible = false;

  function update(env, sky) {
    const u = mat.uniforms;
    u.amount.value = sky.cumulus || 0;
    mesh.visible = u.amount.value > 0;
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.ambient.value.copy(env.skyLight).multiplyScalar(1.15);
    u.horizon.value.copy(env.horizon);
    u.visibility.value = sky.visibility;
  }
  return {mesh, update};
}
