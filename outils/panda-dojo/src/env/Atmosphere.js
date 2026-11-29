import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

/**
 * Physically based sky (Hillaire 2020 method, written for this game): three small look-up tables baked on the GPU
 *   transmittance (256×64) · multiple scattering (32×32) · sky view (256×128, recomputed when the sun, the moon or the haze move)
 * plus the aerial perspective that replaces three's fog in EVERY material (height fog lit by the same sky), and the CPU side
 * that gives the sun and moon lights their colour. Units: kilometres inside the atmosphere, metres in the scene.
 *
 * Shared uniforms (ATMO.u) are injected into every material by `injectAtmosphere` (installed on Material.prototype).
 */

export const ATMO = {
  u: {
    tAtmoTrans: { value: null },
    tAtmoSky: { value: null },
    tAtmoClouds: { value: null },     // cloud panorama (rgb in-scatter, a transmittance), set by Clouds
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uMoonDir: { value: new THREE.Vector3(0, -1, 0) },
    uSkyScale: { value: 6.0 },        // sky radiance (sun illuminance 1) → scene units
    uFogDensity: { value: 1 / 6000 },  // per metre at the reference height
    uFogFalloff: { value: 1 / 120 },  // 1 / scale height (m)
    uFogY0: { value: 0 },
    uFogLight: { value: 1 },          // dims the fog under thick clouds
    uFogTint: { value: new THREE.Color(1, 1, 1) },
    uFlash: { value: 0 },             // lightning
    uNight: { value: 0 },
    uWet: { value: 0 },               // how wet the ground is (0 dry, 1 soaked)
    uRain: { value: 0 },              // how hard it rains now
    uEnvTime: { value: 0 },           // seconds, for ripples and wind
    uWindVec: { value: new THREE.Vector2(1, 0) },   // wind direction × strength (m/s)
  },
};

// ------------------------------------------------------------------ GLSL shared by the bake passes
const COMMON = /* glsl */`
#define PI 3.14159265
const float Rg = 6360.0, Rt = 6460.0;
const vec3 RAY_S = vec3(5.802, 13.558, 33.1) * 1e-3;
const vec3 OZO_A = vec3(0.650, 1.881, 0.085) * 1e-3;
uniform float uMie;
vec3 mieS(){ return vec3(3.996e-3) * uMie; }
vec3 mieE(){ return vec3(4.40e-3) * uMie; }
void dens(float h, out float r, out float m, out float o){ r = exp(-h / 8.0); m = exp(-h / 1.2); o = max(0.0, 1.0 - abs(h - 25.0) / 15.0); }
vec3 extinction(float h){ float r, m, o; dens(h, r, m, o); return RAY_S * r + mieE() * m + OZO_A * o; }
// nearest positive hit of a sphere centred at the origin, -1 if none
float hitSphere(vec3 ro, vec3 rd, float R){
  float b = dot(ro, rd), c = dot(ro, ro) - R * R, d = b * b - c;
  if (d < 0.0) return -1.0;
  d = sqrt(d); float t1 = -b - d, t2 = -b + d;
  if (t1 > 0.0) return t1; if (t2 > 0.0) return t2; return -1.0;
}
vec2 transUV(float r, float mu){ return vec2(0.5 + 0.5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - Rg) / (Rt - Rg), 0.0, 1.0))); }
float rayPhase(float c){ return 3.0 / (16.0 * PI) * (1.0 + c * c); }
float miePhase(float c){ const float g = 0.8; float g2 = g * g; return 3.0 / (8.0 * PI) * ((1.0 - g2) * (1.0 + c * c)) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
`;

const TRANS = /* glsl */`
${COMMON}
varying vec2 vUv;
void main(){
  float r = Rg + vUv.y * vUv.y * (Rt - Rg) + 1e-3;
  float u = vUv.x * 2.0 - 1.0, mu = sign(u) * u * u;
  vec3 ro = vec3(0.0, r, 0.0), rd = vec3(sqrt(max(0.0, 1.0 - mu * mu)), mu, 0.0);
  if (hitSphere(ro, rd, Rg) > 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t = hitSphere(ro, rd, Rt);
  vec3 od = vec3(0.0); const int N = 40;
  for (int i = 0; i < N; i++) { float s = (float(i) + 0.5) / float(N) * t; od += extinction(length(ro + rd * s) - Rg) * (t / float(N)); }
  gl_FragColor = vec4(exp(-od), 1.0);
}`;

const MULTI = /* glsl */`
${COMMON}
uniform sampler2D tTrans;
varying vec2 vUv;
vec3 T(float r, float mu){ return texture2D(tTrans, transUV(r, mu)).rgb; }
void main(){
  float sunMu = vUv.x * 2.0 - 1.0, r = Rg + vUv.y * (Rt - Rg) + 1e-3;
  vec3 ro = vec3(0.0, r, 0.0), sun = vec3(sqrt(max(0.0, 1.0 - sunMu * sunMu)), sunMu, 0.0);
  vec3 L2 = vec3(0.0), F = vec3(0.0); const int D = 64, N = 20;
  for (int k = 0; k < D; k++) {
    float y = 1.0 - (float(k) + 0.5) / float(D) * 2.0, rad = sqrt(1.0 - y * y), ph = float(k) * 2.39996;
    vec3 rd = vec3(cos(ph) * rad, y, sin(ph) * rad);
    float tg = hitSphere(ro, rd, Rg), tt = hitSphere(ro, rd, Rt), t = tg > 0.0 ? tg : tt;
    vec3 tr = vec3(1.0), Ls = vec3(0.0), Fs = vec3(0.0); float dt = t / float(N);
    for (int i = 0; i < N; i++) {
      vec3 p = ro + rd * ((float(i) + 0.5) * dt); float h = length(p) - Rg, rr, m, o; dens(h, rr, m, o);
      vec3 sS = RAY_S * rr + mieS() * m, ex = RAY_S * rr + mieE() * m + OZO_A * o, seg = exp(-ex * dt);
      vec3 up = p / length(p); vec3 ts = T(length(p), dot(up, sun));
      vec3 sInt = (sS - sS * seg) / max(ex, vec3(1e-6));
      Ls += tr * sInt * ts / (4.0 * PI); Fs += tr * sInt;
      tr *= seg;
    }
    if (tg > 0.0) { vec3 p = ro + rd * tg, up = normalize(p); Ls += tr * T(Rg, dot(up, sun)) * max(dot(up, sun), 0.0) * 0.3 / PI; }
    L2 += Ls; F += Fs;
  }
  L2 /= float(D); F /= float(D);   // isotropic phase × 4π sphere = the plain average over directions
  gl_FragColor = vec4(L2 / (1.0 - F), 1.0);
}`;

// sky view: longitude = world azimuth (both lights are anywhere), latitude squashed toward the horizon
const SKY = /* glsl */`
${COMMON}
uniform sampler2D tTrans, tMulti;
uniform vec3 uSun, uMoon; uniform float uCamH, uMoonE;
varying vec2 vUv;
vec3 T(float r, float mu){ return texture2D(tTrans, transUV(r, mu)).rgb; }
vec3 MS(float r, float mu){ return texture2D(tMulti, vec2(mu * 0.5 + 0.5, (r - Rg) / (Rt - Rg))).rgb; }
void main(){
  float lon = (vUv.x - 0.5) * 2.0 * PI, v = vUv.y * 2.0 - 1.0, lat = sign(v) * v * v * 0.5 * PI;
  vec3 rd = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
  vec3 ro = vec3(0.0, Rg + uCamH, 0.0);
  float tg = hitSphere(ro, rd, Rg), tt = hitSphere(ro, rd, Rt), t = tg > 0.0 ? tg : tt;
  t = min(t, 400.0);
  float cs = dot(rd, uSun), cm = dot(rd, uMoon);
  vec3 tr = vec3(1.0), L = vec3(0.0); const int N = 32;
  float prev = 0.0;
  for (int i = 0; i < N; i++) {
    float f = (float(i) + 0.3) / float(N), s = t * f * f, dt = s - prev; prev = s;
    vec3 p = ro + rd * s; float r = length(p), h = r - Rg, rr, m, o; dens(h, rr, m, o);
    vec3 up = p / r;
    vec3 sR = RAY_S * rr, sM = mieS() * m, ex = sR + mieE() * m + OZO_A * o, seg = exp(-ex * dt);
    float ms = dot(up, uSun), mm = dot(up, uMoon);
    vec3 S = T(r, ms) * (sR * rayPhase(cs) + sM * miePhase(cs)) + (sR + sM) * MS(r, ms);
    S += uMoonE * (T(r, mm) * (sR * rayPhase(cm) + sM * miePhase(cm)) + (sR + sM) * MS(r, mm));
    L += tr * (S - S * seg) / max(ex, vec3(1e-6));
    tr *= seg;
  }
  gl_FragColor = vec4(L, 1.0);
}`;

// ------------------------------------------------------------------ GLSL read by the scene (fog, sky dome, water, clouds)
export const ATMO_READ = /* glsl */`
#ifndef ATMO_READ_DONE
#define ATMO_READ_DONE
uniform sampler2D tAtmoTrans, tAtmoSky, tAtmoClouds;
uniform vec3 uSunDir, uMoonDir, uFogTint; uniform float uSkyScale, uFogDensity, uFogFalloff, uFogY0, uFogLight, uFlash, uNight, uWet, uRain, uEnvTime; uniform vec2 uWindVec;
vec2 atmoSkyUV(vec3 d){
  d = normalize(d);
  float lat = asin(clamp(d.y, -1.0, 1.0)), v = sign(lat) * sqrt(abs(lat) / 1.5707963);
  return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, v * 0.5 + 0.5);
}
vec3 atmoSky(vec3 d){ return texture2D(tAtmoSky, atmoSkyUV(d)).rgb * uSkyScale; }
vec3 atmoTrans(vec3 d){ float mu = d.y; return texture2D(tAtmoTrans, vec2(0.5 + 0.5 * sign(mu) * sqrt(abs(mu)), sqrt(0.25 / 100.0))).rgb; }
vec2 atmoCloudUV(vec3 d){ return vec2(atan(d.z, d.x) / 6.2831853 + 0.5, sqrt(clamp(asin(clamp(d.y, 0.0, 1.0)) / 1.5707963, 0.0, 1.0))); }
// what the sky dome shows in direction d (sky behind the clouds, then the clouds)
vec3 atmoDome(vec3 d){
  vec3 s = atmoSky(vec3(d.x, max(d.y, 0.0), d.z));
  vec4 c = texture2D(tAtmoClouds, atmoCloudUV(vec3(d.x, max(d.y, 0.002), d.z)));
  return s * c.a + c.rgb * uSkyScale;
}
#endif
`;

const FOG_PARS_VERTEX = /* glsl */`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`;
const FOG_VERTEX = /* glsl */`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;
#endif`;
const FOG_PARS_FRAGMENT = /* glsl */`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
  uniform vec3 fogColor;
  uniform float fogDensity;
  ${ATMO_READ}
  // optical depth of the height fog between the camera and p
  float atmoFogDepth(vec3 p){
    vec3 d = p - cameraPosition; float L = length(d);
    float a = (cameraPosition.y - uFogY0) * uFogFalloff, k = d.y * uFogFalloff;
    float integ = abs(k) > 1e-3 ? (1.0 - exp(-k)) / k : 1.0 - 0.5 * k;
    return uFogDensity * exp(-a) * L * integ + L * 1.2e-5;   // + thin haze everywhere
  }
  vec3 atmoFogColor(vec3 d){
    vec3 c = atmoDome(vec3(d.x, max(d.y, 0.015), d.z));
    return c * uFogLight * uFogTint + uFlash * vec3(0.55, 0.6, 0.8);
  }
#endif`;
const FOG_FRAGMENT = /* glsl */`
#ifdef USE_FOG
  {
    float fogT = exp(-atmoFogDepth(vFogWorld));
    gl_FragColor.rgb = mix(atmoFogColor(normalize(vFogWorld - cameraPosition)), gl_FragColor.rgb, fogT);
  }
#endif`;

/** Every material compiled after this gets the atmosphere's uniforms (by reference) and the new fog. */
export function installAtmosphere() {
  THREE.ShaderChunk.fog_pars_vertex = FOG_PARS_VERTEX;
  THREE.ShaderChunk.fog_vertex = FOG_VERTEX;
  THREE.ShaderChunk.fog_pars_fragment = FOG_PARS_FRAGMENT;
  THREE.ShaderChunk.fog_fragment = FOG_FRAGMENT;
  THREE.Material.prototype.onBeforeCompile = injectAtmosphere;
}
export function injectAtmosphere(shader) { Object.assign(shader.uniforms, ATMO.u); }

// ------------------------------------------------------------------ CPU: the same model, for the colour of the lights
const Rg = 6360, Rt = 6460, RAY = [5.802e-3, 13.558e-3, 33.1e-3], OZO = [0.65e-3, 1.881e-3, 0.085e-3];
function hit(ro, rd, R) {
  const b = ro[0] * rd[0] + ro[1] * rd[1] + ro[2] * rd[2], c = ro[0] ** 2 + ro[1] ** 2 + ro[2] ** 2 - R * R, d = b * b - c;
  if (d < 0) return -1; const s = Math.sqrt(d), t1 = -b - s, t2 = -b + s; return t1 > 0 ? t1 : t2 > 0 ? t2 : -1;
}
/** Transmittance of the atmosphere toward a direction from a height (km): [r, g, b]. */
export function transmittance(dir, hKm, mie = 1) {
  const ro = [0, Rg + hKm, 0], rd = [dir.x, dir.y, dir.z];
  if (hit(ro, rd, Rg) > 0) return [0, 0, 0];
  const t = hit(ro, rd, Rt), N = 48, od = [0, 0, 0];
  for (let i = 0; i < N; i++) {
    const s = (i + 0.5) / N * t, x = rd[0] * s, y = ro[1] + rd[1] * s, z = rd[2] * s, h = Math.hypot(x, y, z) - Rg;
    const r = Math.exp(-h / 8), m = Math.exp(-h / 1.2), o = Math.max(0, 1 - Math.abs(h - 25) / 15);
    for (let c = 0; c < 3; c++) od[c] += (RAY[c] * r + 4.4e-3 * mie * m + OZO[c] * o) * t / N;
  }
  return od.map((v) => Math.exp(-v));
}

// ------------------------------------------------------------------ the GPU side
export class Atmosphere {
  constructor(renderer, { skyW = 256, skyH = 128 } = {}) {
    this.renderer = renderer;
    const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping };
    this.trans = new THREE.WebGLRenderTarget(256, 64, opt);
    this.multi = new THREE.WebGLRenderTarget(32, 32, opt);
    this.sky = new THREE.WebGLRenderTarget(skyW, skyH, { ...opt, wrapS: THREE.RepeatWrapping });
    const vs = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
    const mie = { value: 1 };
    this.mie = mie;
    this.qTrans = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: TRANS, uniforms: { uMie: mie } }));
    this.qMulti = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: MULTI, uniforms: { uMie: mie, tTrans: { value: this.trans.texture } } }));
    this.skyU = { uMie: mie, tTrans: { value: this.trans.texture }, tMulti: { value: this.multi.texture }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: new THREE.Vector3(0, -1, 0) }, uCamH: { value: 0.25 }, uMoonE: { value: 0.0 } };
    this.qSky = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: SKY, uniforms: this.skyU }));
    ATMO.u.tAtmoTrans.value = this.trans.texture;
    ATMO.u.tAtmoSky.value = this.sky.texture;
    this._key = '';
    this.bakeStatic();
  }
  _draw(q, rt) { const r = this.renderer, prev = r.getRenderTarget(); r.setRenderTarget(rt); q.render(r); r.setRenderTarget(prev); }
  /** Transmittance + multiple scattering: only when the haze changes. */
  bakeStatic() { this._draw(this.qTrans, this.trans); this._draw(this.qMulti, this.multi); this._mie = this.mie.value; }
  /** Recompute what changed: sun, moon, haze. Cheap (one 256×128 pass). */
  update(sunDir, moonDir, moonE, mie) {
    const key = `${sunDir.x.toFixed(4)},${sunDir.y.toFixed(4)},${sunDir.z.toFixed(4)},${moonDir.y.toFixed(3)},${moonE.toFixed(5)},${mie.toFixed(3)}`;
    if (key === this._key) return false;
    this._key = key;
    this.mie.value = mie;
    if (Math.abs(this._mie - mie) > 0.02) this.bakeStatic();
    this.skyU.uSun.value.copy(sunDir); this.skyU.uMoon.value.copy(moonDir); this.skyU.uMoonE.value = moonE;
    this._draw(this.qSky, this.sky);
    ATMO.u.uSunDir.value.copy(sunDir); ATMO.u.uMoonDir.value.copy(moonDir);
    return true;
  }
}

/** Sun and moon directions for an hour of the day (latitude 35° N, early autumn), in the scene's axes (+y up). */
export function celestial(hour, out = { sun: new THREE.Vector3(), moon: new THREE.Vector3() }) {
  const lat = 35 * Math.PI / 180, decl = -4 * Math.PI / 180;
  const dir = (ha, dec, v) => {
    // hour angle → horizontal coordinates; azimuth measured from south toward west, scene: south = +z (the path runs south), east = -x
    const alt = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(ha));
    const az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat));
    return v.set(Math.cos(alt) * Math.sin(az), Math.sin(alt), Math.cos(alt) * Math.cos(az));
  };
  const ha = (hour - 12) / 24 * Math.PI * 2;
  dir(ha, decl, out.sun);
  dir(ha + Math.PI * 0.92, 8 * Math.PI / 180, out.moon);
  return out;
}
