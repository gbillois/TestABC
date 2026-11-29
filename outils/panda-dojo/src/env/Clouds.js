import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { ATMO } from './Atmosphere.js';

/**
 * Volumetric clouds, written for this game after the usual real-time recipe (Schneider's Perlin-Worley clouds):
 *   1. bake once: a tiling 64³ noise volume (R Perlin-Worley, GBA Worley at 3 frequencies) and a 512² weather map;
 *   2. ray-march a layer of the real spherical atmosphere into a PANORAMA seen from the dojo (rgb = light scattered by
 *      the clouds, a = what still shows through), a few tiles per frame so the cost is spread;
 *   3. the sky dome, the fog and the water read that panorama (ATMO.u.tAtmoClouds).
 * The panda never travels far enough (150 m) for the parallax of clouds 1–6 km up to show, so one panorama is enough.
 */

const VS = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const NOISE_LIB = /* glsl */`
vec3 hash33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
// tiling gradient noise, period P cells
float perlin(vec3 x, float P){
  vec3 i = floor(x), f = fract(x), u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n = 0.0;
  for (int k = 0; k < 8; k++) {
    vec3 o = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
    vec3 g = normalize(hash33(mod(i + o, P)) * 2.0 - 1.0);
    float w = (o.x > 0.5 ? u.x : 1.0 - u.x) * (o.y > 0.5 ? u.y : 1.0 - u.y) * (o.z > 0.5 ? u.z : 1.0 - u.z);
    n += w * dot(g, f - o);
  }
  return n * 0.5 + 0.5;
}
// tiling Worley (1 - distance to the nearest feature point), N cells per period
float worley(vec3 x, float N){
  vec3 p = x * N, i = floor(p), f = fract(p); float d = 1.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int xx = -1; xx <= 1; xx++) {
    vec3 o = vec3(float(xx), float(y), float(z));
    vec3 h = hash33(mod(i + o, N) + 17.0);
    d = min(d, length(o + h - f));
  }
  return 1.0 - d;
}
float worleyFbm(vec3 x, float N){ return worley(x, N) * 0.625 + worley(x, N * 2.0) * 0.25 + worley(x, N * 4.0) * 0.125; }
float remap(float v, float a, float b, float c, float d){ return c + (v - a) / (b - a) * (d - c); }
`;

const BAKE3D = /* glsl */`
${NOISE_LIB}
uniform float uZ; varying vec2 vUv;
void main(){
  vec3 p = vec3(vUv, uZ);
  float pf = 0.0, a = 1.0, s = 0.0;
  for (int o = 0; o < 5; o++) { float P = 4.0 * pow(2.0, float(o)); pf += a * perlin(p * P, P); s += a; a *= 0.5; }
  pf /= s;
  float w1 = worleyFbm(p, 4.0), w2 = worleyFbm(p, 8.0), w3 = worleyFbm(p, 16.0);
  float pw = clamp(remap(pf, w1 - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w1, w2, w3);
}`;

const BAKE_WEATHER = /* glsl */`
${NOISE_LIB}
varying vec2 vUv;
void main(){
  vec3 p = vec3(vUv, 0.37);
  float c = 0.0, a = 1.0, s = 0.0;
  for (int o = 0; o < 5; o++) { float P = 3.0 * pow(2.0, float(o)); c += a * perlin(p * P, P); s += a; a *= 0.55; }
  c /= s;
  float w = worleyFbm(p, 5.0);
  float cov = clamp((c - 0.5) * 2.4 + 0.5 + (w - 0.5) * 0.6, 0.0, 1.0);
  float kind = clamp(perlin(p * 2.0 + 5.0, 2.0) * 1.4 - 0.2, 0.0, 1.0);
  gl_FragColor = vec4(cov, kind, w, 1.0);
}`;

const MARCH = /* glsl */`
precision highp sampler3D;
${NOISE_LIB}
uniform sampler3D tNoise; uniform sampler2D tWeather, tAtmoSky;
uniform float uCoverage, uType, uBase, uTop, uDensity, uSteps, uTime, uHaze, uFlash, uSoft;
uniform vec2 uWind;
uniform vec3 uLightDir, uLightCol, uAmbTop, uAmbBot;
varying vec2 vUv;
const float Rg = 6360.0;
float hitSphere(vec3 ro, vec3 rd, float R){
  float b = dot(ro, rd), c = dot(ro, ro) - R * R, d = b * b - c;
  if (d < 0.0) return -1.0; d = sqrt(d); float t1 = -b - d, t2 = -b + d; return t1 > 0.0 ? t1 : t2;
}
float hg(float c, float g){ float g2 = g * g; return (1.0 - g2) / (12.566 * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
float heightFrac(vec3 p){ return (length(p) - Rg - uBase) / (uTop - uBase); }
float profile(float h, float kind){
  float top = mix(0.42, 1.0, kind);
  return smoothstep(0.0, 0.08 + 0.1 * kind, h) * smoothstep(top, top * 0.55, h);
}
float density(vec3 p, bool detail){
  float h = heightFrac(p);
  if (h < 0.0 || h > 1.0) return 0.0;
  vec2 q = p.xz + uWind;
  vec4 w = texture2D(tWeather, q / 46.0);
  float kind = clamp(uType + (w.g - 0.5) * 0.35, 0.0, 1.0);
  float cov = clamp(remap(w.r, 1.0 - uCoverage, 1.0, 0.0, 1.0), 0.0, 1.0);
  cov = max(cov, smoothstep(0.82, 1.0, uCoverage));
  vec3 sp = vec3(q.x, length(p) - Rg, q.y) / 9.0 + vec3(0.0, 0.0, uTime * 0.002);
  vec4 n = texture(tNoise, sp);
  float low = n.g * 0.625 + n.b * 0.25 + n.a * 0.125;
  float base = clamp(remap(n.r, low - 1.0, 1.0, 0.0, 1.0), 0.0, 1.0) * profile(h, kind);
  float d = clamp(remap(base, 1.0 - cov, 1.0, 0.0, 1.0), 0.0, 1.0) * cov;
  if (detail && d > 0.0) {
    vec4 e = texture(tNoise, sp * 7.3 + vec3(uTime * 0.01, 0.0, 0.0));
    float hf = e.g * 0.625 + e.b * 0.25 + e.a * 0.125;
    hf = mix(hf, 1.0 - hf, clamp(h * 6.0, 0.0, 1.0));
    d = clamp(remap(d, hf * (0.32 + 0.1 * uSoft), 1.0, 0.0, 1.0), 0.0, 1.0);
  }
  return d * uDensity;
}
vec2 skyUV(vec3 d){ float lat = asin(clamp(d.y, -1.0, 1.0)), v = sign(lat) * sqrt(abs(lat) / 1.5707963); return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, v * 0.5 + 0.5); }
void main(){
  float az = (vUv.x - 0.5) * 6.2831853, el = vUv.y * vUv.y * 1.5707963;
  vec3 rd = vec3(cos(el) * cos(az), max(sin(el), 0.0015), cos(el) * sin(az)); rd = normalize(rd);
  vec3 ro = vec3(0.0, Rg + 0.25, 0.0);
  float t0 = hitSphere(ro, rd, Rg + uBase), t1 = hitSphere(ro, rd, Rg + uTop);
  if (t0 > 90.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  t1 = min(t1, t0 + 40.0);
  float len = t1 - t0, n = uSteps, dt = len / n;
  float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float T = 1.0; vec3 L = vec3(0.0); float cosT = dot(rd, uLightDir);
  float phase = mix(hg(cosT, 0.78), hg(cosT, -0.25), 0.28) + 0.35 * hg(cosT, 0.96);
  float sigma = 32.0, firstHit = -1.0;
  for (int i = 0; i < 128; i++) {
    if (float(i) >= n || T < 0.01) break;
    float t = t0 + (float(i) + jitter) * dt;
    vec3 p = ro + rd * t;
    float d = density(p, true);
    if (d > 0.002) {
      if (firstHit < 0.0) firstHit = t;
      // light march toward the sun: 6 growing steps
      float od = 0.0, ls = 0.06;
      vec3 lp = p;
      for (int k = 0; k < 6; k++) { lp += uLightDir * ls; od += density(lp, false) * ls; ls *= 1.7; }
      // multiple scattering by octaves: each octave sees a thinner cloud and a softer phase
      float light = 0.0, a = 1.0, b = 1.0, c = 1.0;
      for (int o = 0; o < 3; o++) {
        light += a * exp(-od * sigma * 0.5 * b) * (mix(hg(cosT, 0.78 * c), hg(cosT, -0.25 * c), 0.25) + 0.3 * c * hg(cosT, 0.96));
        a *= 0.5; b *= 0.28; c *= 0.5;
      }
      light *= 1.0 - 0.6 * exp(-od * sigma * 1.5);   // powder: the sunlit edges, darker where the light just enters
      float h = heightFrac(p);
      vec3 amb = mix(uAmbBot, uAmbTop, clamp(h, 0.0, 1.0)) * (0.55 + 0.45 * h);
      vec3 S = uLightCol * light * 1.4 + amb + uFlash * vec3(1.6, 1.7, 2.2) * (1.0 - h);
      float ex = d * sigma, seg = exp(-ex * dt);
      L += T * S * (1.0 - seg);
      T *= seg;
    }
  }
  // far clouds fade into the sky's own haze
  float dist = firstHit < 0.0 ? t0 : firstHit;
  float fa = exp(-dist / uHaze);
  vec3 sky = texture2D(tAtmoSky, skyUV(rd)).rgb;
  L = L * fa + sky * (1.0 - T) * (1.0 - fa);
  gl_FragColor = vec4(L, T);
}`;

export class Clouds {
  constructor(renderer, { width = 1024, height = 256, steps = 64, tilesX = 8, tilesY = 4, perFrame = 4 } = {}) {
    this.renderer = renderer;
    // ---- noise volume (64³)
    const N = 64;
    this.noise = new THREE.WebGL3DRenderTarget(N, N, N, { depthBuffer: false });
    Object.assign(this.noise.texture, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
    const bake = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: BAKE3D, uniforms: { uZ: { value: 0 } } }));
    const prev = renderer.getRenderTarget();
    for (let z = 0; z < N; z++) { bake.material.uniforms.uZ.value = (z + 0.5) / N; renderer.setRenderTarget(this.noise, z); bake.render(renderer); }
    bake.material.dispose();
    // ---- weather map (512²)
    this.weather = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const w = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: BAKE_WEATHER }));
    renderer.setRenderTarget(this.weather); w.render(renderer); w.material.dispose();
    renderer.setRenderTarget(prev);

    // ---- panorama
    this.pano = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.u = {
      tNoise: { value: this.noise.texture }, tWeather: { value: this.weather.texture }, tAtmoSky: ATMO.u.tAtmoSky,
      uCoverage: { value: 0.4 }, uType: { value: 0.5 }, uBase: { value: 1.5 }, uTop: { value: 3.4 }, uDensity: { value: 1 }, uSoft: { value: 0 },
      uSteps: { value: steps }, uTime: { value: 0 }, uHaze: { value: 32 }, uFlash: { value: 0 }, uWind: { value: new THREE.Vector2() },
      uLightDir: { value: new THREE.Vector3(0, 1, 0) }, uLightCol: { value: new THREE.Color(1, 1, 1) },
      uAmbTop: { value: new THREE.Color(0.1, 0.12, 0.16) }, uAmbBot: { value: new THREE.Color(0.05, 0.05, 0.06) },
    };
    this.q = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: MARCH, uniforms: this.u }));
    this.tiles = []; for (let j = 0; j < tilesY; j++) for (let i = 0; i < tilesX; i++) this.tiles.push([i, j]);
    // visit tiles in a scattered order so an update never sweeps visibly across the sky
    this.order = this.tiles.map((_, k) => (k * 11) % this.tiles.length);
    this.tw = width / tilesX; this.th = height / tilesY; this.next = 0; this.perFrame = perFrame;
    ATMO.u.tAtmoClouds.value = this.pano.texture;
    this.full();
  }
  _tile(k) {
    const r = this.renderer, [i, j] = this.tiles[this.order[k]];
    r.setScissor(i * this.tw, j * this.th, this.tw, this.th);
    this.q.render(r);
  }
  /** Render n tiles (or all of them). */
  step(n = this.perFrame) {
    const r = this.renderer, prev = r.getRenderTarget(), sc = r.getScissorTest();
    r.setRenderTarget(this.pano); r.setScissorTest(true);
    for (let k = 0; k < n; k++) { this._tile(this.next); this.next = (this.next + 1) % this.tiles.length; }
    r.setScissorTest(sc); r.setRenderTarget(prev);
  }
  full() { this.step(this.tiles.length); }
}
