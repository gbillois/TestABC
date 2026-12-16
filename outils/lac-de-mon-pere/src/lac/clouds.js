// Cumulus de beau temps, vus depuis la rive. Le ciel de Sierra Water dessine des nappes vues
// d'avion ; au ras de l'eau, il faut des nuages en volume : base plate vers 1 200 à 1 600 m,
// sommets bourgeonnants éclairés par le soleil, dessous gris. Chaque nuage est un panneau
// tourné vers la caméra autour de la verticale (la base reste horizontale) ; sa forme et son
// ombrage viennent d'un bruit fractal. Ils se reflètent dans le lac comme le reste de la scène.
import * as T from 'three';

const vertexShader = /* glsl */`
  attribute vec3 aCenter;
  attribute vec3 aSize;   // largeur, hauteur, graine
  attribute float aRank;  // rang du nuage : il n'apparaît que si rang < couverture
  uniform float coverage, sizeScale, tallness;
  varying vec2 vUv;
  varying float vSeed, vDist, vRank;
  varying vec3 vWorld, vSide, vFwd;
  varying float vAspect;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 toCam = cameraPosition - aCenter;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x));
    vec2 sz = aSize.xy * sizeScale * vec2(1., tallness);
    vec3 world = aCenter + side * position.x * sz.x + vec3(0., 1., 0.) * position.y * sz.y;
    vRank = aRank;
    vUv = position.xy;
    vSeed = aSize.z;
    vDist = length(toCam);
    vWorld = world;
    vSide = side;
    vFwd = normalize(vec3(toCam.x, 0., toCam.z));
    vAspect = sz.x / sz.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
    #include <logdepthbuf_vertex>
  }
`;

const fragmentShader = /* glsl */`
  uniform vec3 sunDir, sunColor, ambient, horizon;
  uniform float visibility, amount, coverage, grey;
  varying vec2 vUv;
  varying float vSeed, vDist, vAspect, vRank;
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
    if (vRank > coverage) discard;
    // Graine entière : l'interpolation des varyings la fait varier d'un pixel à l'autre.
    float seed = floor(vSeed + .5);
    // Repère du nuage en unités de sa hauteur : x de -aspect à +aspect, y de 0 (base) à 1.
    vec2 p = vec2(vUv.x * vAspect, vUv.y);
    p += .05 * (vec2(fbm(p * 4. + seed), fbm(p * 4. + seed + 9.)) - .5);
    // Le nuage est une grappe de bourgeons, plus hauts au centre, sur une base plate.
    // Corps du nuage : une ellipse large et basse, sur laquelle poussent les bourgeons.
    vec2 b0 = vec2(p.x / (vAspect * .86), (p.y - .1) / .42);
    float best = (1. - dot(b0, b0)) * .7;
    // Normales mêlées en douceur entre bourgeons voisins (pas de coutures de « ballons »).
    float w0 = exp(8. * best);
    vec3 nsum = normalize(vec3(b0.x * .5, b0.y, 1.)) * w0; float wsum = w0;
    for (int i = 0; i < 22; i++) {
      float fi = float(i);
      float hx = hash(vec2(seed, fi)), hy = hash(vec2(fi, seed + 3.)), hr = hash(vec2(seed + 7., fi + 1.));
      float cx = (hx * 2. - 1.) * vAspect * .8;
      float central = 1. - abs(cx) / max(.1, vAspect);
      float r = (.09 + .15 * hr) * (.55 + .75 * central);
      float cy = min(1. - r, .18 + .5 * central * hy);
      vec2 d = (p - vec2(cx, cy)) / (r * vec2(1.7, 1.));
      float k = 1. - dot(d, d);
      best = max(best, k);
      if (k > -.3) { float w = exp(8. * k); nsum += vec3(d, sqrt(max(0., k)) + .15) * w; wsum += w; }
    }
    vec3 n = normalize(nsum / wsum);
    // Bords déchiquetés et relief fin : deux octaves de bruit, la plus fine compte surtout de près.
    float wisp = .6 * fbm(p * 9. + seed) + .4 * fbm(p * 26. + seed * 1.7);
    float a = smoothstep(.0, .32, best + .45 * (wisp - .5)) * smoothstep(0., .08, p.y);
    n.xy += (vec2(fbm(p * 7. + seed), fbm(p * 7. + seed + 5.)) - .5) * 1.1;
    n = normalize(n);
    if (a * amount < .01) discard;
    // Normale du bourgeon dans le monde, puis éclairage du soleil et du ciel ; base grise.
    vec3 N = normalize(vSide * n.x + vec3(0., 1., 0.) * n.y + vFwd * n.z);
    float sun = max(0., dot(N, sunDir)) * smoothstep(-.05, .1, sunDir.y);
    float wrap = .5 + .5 * dot(N, sunDir);
    float shade = .78 + .5 * (fbm(p * 6. + seed * 2.) - .5) + .25 * (fbm(p * 18. + seed) - .5);
    // Base plate et grise (ombre propre du nuage), sommets blancs au soleil.
    // Dessous gris neutre (ombre propre, lumière diffuse du sol et du ciel), assombri par ciel chargé.
    float base = smoothstep(.02, .6, p.y);
    vec3 under = vec3(dot(ambient, vec3(.3, .4, .3))) * mix(vec3(1.), vec3(.95, 1., 1.08), .5);
    vec3 col = under * (.42 + .5 * base) * (1. - .45 * grey)
             + sunColor * (.62 * sun + .14 * wrap) * shade * base * base * (1. - .7 * grey);
    // Perspective aérienne : les nuages lointains se fondent dans le bleu pâle de l'horizon.
    float haze = 1. - exp(-vDist / (visibility * 1000.) * 1.2);
    col = mix(col, horizon, haze);
    gl_FragColor = vec4(col, a * amount * (1. - .5 * haze));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Couche de stratus (ciel couvert, voilé ou brumeux) : un plafond plat vers 900 m, texture de
// bruit fractal qui dérive avec le vent ; couverture 0 (absent) à 1 (plafond continu).
const stratusVertex = /* glsl */`
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
    #include <logdepthbuf_vertex>
  }
`;
const stratusFragment = /* glsl */`
  uniform vec3 top, bottom, horizon;
  uniform float cover, time, visibility, texture_;
  varying vec3 vWorld;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  float h2(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.07 + 9.3; a *= .5; } return s; }
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vWorld.xz / 2200. + vec2(time * .004, time * .0015);
    float f = fbm(p), g = fbm(p * 3.1 + 4.);
    // Rouleaux de stratocumulus : bandes allongées, plus ou moins marquées (texture_).
    float rolls = .5 + .5 * sin(vWorld.x / 900. + vWorld.z / 2600. + f * 5.);
    // Cellules de stratocumulus (vérificateur : « dôme gris uniforme ») : des masses arrondies de 300 à 600 m,
    // jointives, séparées par des amincissements clairs ou des trouées où l'on voit le ciel.
    vec2 c = p * 4.6 + vec2(f, g) * 1.3;
    vec2 ci = floor(c);
    float d1 = 9.;
    for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
      vec2 o = vec2(float(a), float(b));
      vec2 h = vec2(h2(ci + o), h2(ci + o + 19.));
      d1 = min(d1, length(o + .15 + .7 * h - fract(c)));
    }
    float cell = 1. - smoothstep(.1, .85, d1);
    float dens = cover * 1.22 - .28 + (f - .5) * .8 + ((cell - .5) * .6 + (rolls - .5) * .2) * texture_;
    float a = smoothstep(.0, .3, dens);
    if (a < .01) discard;
    // Dessous plus sombre au cœur des cellules épaisses, bords et amincissements plus clairs et translucides.
    float thick = clamp(dens * 1.15, 0., 1.);
    vec3 col = mix(top, bottom, thick * (.5 + .5 * mix(1., g * .6 + cell * .6, texture_)));
    col *= 1. + .22 * (1. - thick) * texture_;
    // Relief du plafond (IMG_6511) : cœurs des cellules plus sombres, joints et amincissements plus clairs, même quand
    // la couche est continue.
    // (fbm à deux échelles mêlé aux cellules : pas d'ondulations régulières, vérificateur)
    float relief = cell * .35 + g * .35 + fbm(p * 7.3 + 2.) * .3 - .5;
    col *= 1. - .5 * relief * texture_ * thick;
    float d = length(vWorld - cameraPosition);
    col = mix(col, horizon, 1. - exp(-d / (visibility * 1000.) * 1.6));
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createStratus() {
  const geo = new T.PlaneGeometry(90000, 90000, 1, 1).rotateX(Math.PI / 2);
  const mat = new T.ShaderMaterial({
    uniforms: {top: {value: new T.Color()}, bottom: {value: new T.Color()}, horizon: {value: new T.Color()},
      cover: {value: 0}, time: {value: 0}, visibility: {value: 30}, texture_: {value: .5}},
    vertexShader: stratusVertex, fragmentShader: stratusFragment, transparent: true, depthWrite: false, side: T.DoubleSide,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'stratus';
  mesh.frustumCulled = false;
  mesh.renderOrder = -2;
  mesh.visible = false;
  function update(env, sky, camera, time) {
    const u = mat.uniforms;
    u.cover.value = sky.stratus || 0;
    mesh.visible = u.cover.value > 0;
    if (!mesh.visible) return;
    if (camera) mesh.position.set(camera.position.x, sky.stratusBase ?? 900, camera.position.z);
    u.time.value = time || 0;
    const L = env.sunColor.r * .3 + env.sunColor.g * .55 + env.sunColor.b * .15;
    const b = (sky.stratusBright ?? 1) * (.25 + .2 * L);
    // Gris légèrement bleuté (mesuré : ciel couvert des photos de novembre, sRGB 209, 221, 233).
    u.top.value.setRGB(.96, 1, 1.06).multiplyScalar(b * 1.1);
    u.bottom.value.setRGB(.8, .85, .93).multiplyScalar(b * (1 - .45 * (sky.stratusDark ?? .3)));
    u.horizon.value.copy(env.horizon);
    u.visibility.value = sky.visibility;
    u.texture_.value = sky.stratusTexture ?? .5;
  }
  return {mesh, update};
}

export function createClouds() {
  const N = 150;
  const quad = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]];
  const pos = new Float32Array(N * 18), center = new Float32Array(N * 18), size = new Float32Array(N * 18), rank = new Float32Array(N * 6);
  let seed = 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // Anneau de 2,5 à 25 km autour du lac ; base entre 1 100 et 1 500 m au-dessus du lac.
  // Tailles en loi de puissance : beaucoup de petits, quelques grandes masses (vérificateur, passe 5).
  const list = [];
  for (let n = 0; n < N; n++) {
    const ang = rnd() * Math.PI * 2, r = 2500 + Math.pow(rnd(), .7) * 22000;
    const w = 1300 + Math.pow(rnd(), 2.2) * 6500, h = w * (.24 + .16 * rnd());
    list.push({c: [Math.cos(ang) * r, 1100 + rnd() * 400, Math.sin(ang) * r], r, w, h, id: Math.floor(rnd() * 997), rank: rnd()});
  }
  // Du plus loin au plus proche : la transparence se superpose dans le bon ordre vue du lac.
  list.sort((a, b) => b.r - a.r);
  list.forEach(({c, w, h, id, rank: rk}, n) => {
    for (let k = 0; k < 6; k++) {
      const i = (n * 6 + k) * 3;
      pos.set([quad[k][0], quad[k][1], 0], i);
      center.set(c, i);
      size.set([w, h, id], i);
      rank[n * 6 + k] = rk;
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('aCenter', new T.BufferAttribute(center, 3));
  geo.setAttribute('aSize', new T.BufferAttribute(size, 3));
  geo.setAttribute('aRank', new T.BufferAttribute(rank, 1));
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 1400, 0), 30000);
  const mat = new T.ShaderMaterial({
    uniforms: {
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, ambient: {value: new T.Color()},
      horizon: {value: new T.Color()}, visibility: {value: 30}, amount: {value: 0},
      coverage: {value: .5}, sizeScale: {value: 1}, tallness: {value: 1}, grey: {value: 0},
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
    u.coverage.value = sky.cumCover ?? .5;
    u.sizeScale.value = sky.cumSize ?? 1;
    u.tallness.value = sky.cumTall ?? 1;
    u.grey.value = sky.cumGrey ?? 0;
  }
  return {mesh, update};
}
