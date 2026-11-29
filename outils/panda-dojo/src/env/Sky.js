import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { ATMO, ATMO_READ } from './Atmosphere.js';

/**
 * The sky dome (atmosphere + cloud panorama + sun, moon, stars, lightning flash), a tiny probe pass that measures
 * the light the sky gives (for the hemisphere light and the exposure, read back without stalling), and the
 * environment map (PMREM) rebuilt from the same dome when the sky has changed enough.
 */

const DOME_FS = /* glsl */`
${ATMO_READ}
uniform float uSunDisc, uMoonPhase, uStars, uTime;
varying vec3 vDir;
vec3 hash33(vec3 p){ p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float stars(vec3 d){
  vec3 p = d * 260.0, i = floor(p), f = fract(p);
  vec3 h = hash33(i);
  float on = step(0.985, h.x);
  float r = length(f - (0.25 + 0.5 * h.yzx));
  float tw = 0.75 + 0.25 * sin(uTime * (2.0 + h.y * 4.0) + h.z * 40.0);
  return on * smoothstep(0.09, 0.0, r) * (0.3 + 2.5 * h.y * h.y) * tw;
}
void main(){
  vec3 d = normalize(vDir);
  vec3 col = atmoDome(d);
  vec4 cl = texture2D(tAtmoClouds, atmoCloudUV(vec3(d.x, max(d.y, 0.002), d.z)));
  float up = smoothstep(-0.02, 0.03, d.y);
  // sun: limb-darkened disc seen through the air and the clouds
  float cs = dot(d, uSunDir);
  float disc = smoothstep(0.99996, 0.999985, cs);
  if (disc > 0.0) {
    float mu = clamp((cs - 0.99996) / 0.00004, 0.0, 1.0);
    col += atmoTrans(uSunDir) * uSunDisc * disc * (0.55 + 0.45 * sqrt(mu)) * cl.a * up * uSkyScale;
  }
  // moon: a lit sphere (phase from the sun's side), seen through clouds
  float cm = dot(d, uMoonDir);
  if (cm > 0.99993) {
    vec3 mx = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0))), my = cross(mx, uMoonDir);
    vec2 q = vec2(dot(d, mx), dot(d, my)) / 0.0118;
    float r2 = dot(q, q);
    if (r2 < 1.0) {
      vec3 n = normalize(mx * q.x + my * q.y - uMoonDir * sqrt(1.0 - r2));   // the face turned to us
      float lit = max(dot(n, uSunDir), 0.0) * 0.85 + 0.03;                     // lit from the sun's side: the phase
      float mare = 0.75 + 0.25 * fract(sin(dot(floor(q * 6.0), vec2(12.9, 78.2))) * 437.5);
      col += vec3(1.0, 0.97, 0.9) * lit * mare * 1.6 * cl.a * up * (0.25 + 0.75 * uNight);
    }
  }
  col += vec3(0.85, 0.9, 1.0) * stars(d) * uStars * cl.a * up * smoothstep(0.0, 0.25, d.y);
  col += uFlash * vec3(0.5, 0.55, 0.75) * (1.0 - cl.a * 0.6);
  // below the horizon: the haze colour (the terrain hides it)
  col = mix(atmoFogColor0(d), col, up);
  gl_FragColor = vec4(col, 1.0);
}`;

const PROBE_FS = /* glsl */`
${ATMO_READ}
varying vec2 vUv;
void main(){
  int k = int(gl_FragCoord.x);
  if (k == 0) {
    // irradiance on an upward surface (cosine weighted over the upper hemisphere)
    vec3 E = vec3(0.0); const int N = 96;
    for (int i = 0; i < N; i++) {
      float u = (float(i) + 0.5) / float(N), r = sqrt(u), a = float(i) * 2.39996;
      vec3 dir = vec3(cos(a) * r, sqrt(1.0 - u), sin(a) * r);
      E += atmoDome(dir);
    }
    gl_FragColor = vec4(E / float(N) * 3.14159265, 1.0);
  } else if (k == 1) {
    // the horizon ring (light bounced back up by the valley)
    vec3 E = vec3(0.0);
    for (int i = 0; i < 16; i++) { float a = float(i) / 16.0 * 6.2831853; E += atmoDome(vec3(cos(a), 0.06, sin(a))); }
    gl_FragColor = vec4(E / 16.0, 1.0);
  } else if (k == 2) {
    gl_FragColor = vec4(texture2D(tAtmoClouds, atmoCloudUV(vec3(uSunDir.x, max(uSunDir.y, 0.002), uSunDir.z))).a,
                        texture2D(tAtmoClouds, atmoCloudUV(vec3(uMoonDir.x, max(uMoonDir.y, 0.002), uMoonDir.z))).a, 0.0, 1.0);
  } else {
    gl_FragColor = vec4(0.0);
  }
}`;

export class Sky {
  constructor(renderer, scene) {
    this.renderer = renderer;
    const fogColor0 = /* glsl */`vec3 atmoFogColor0(vec3 d){ return atmoDome(vec3(d.x, 0.015, d.z)) * uFogLight * uFogTint; }`;
    this.u = { uSunDisc: { value: 60 }, uMoonPhase: { value: 0 }, uStars: { value: 0 }, uTime: { value: 0 } };
    this.material = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
      uniforms: { ...ATMO.u, ...this.u },
      vertexShader: /* glsl */`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: DOME_FS.replace('void main(){', `${fogColor0}\nvoid main(){`),
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 64, 32), this.material);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
    this.mesh.onBeforeRender = (r, s, cam) => this.mesh.position.copy(cam.position);
    scene.add(this.mesh);

    // probe: 4×1 float pixels, read back asynchronously
    this.probeRT = new THREE.WebGLRenderTarget(4, 1, { type: THREE.FloatType, depthBuffer: false });
    this.probe = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { ...ATMO.u }, vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`, fragmentShader: PROBE_FS }));
    this.probeData = new Float32Array(16);
    this.measured = { sky: new THREE.Color(0.3, 0.35, 0.45), horizon: new THREE.Color(0.3, 0.3, 0.3), sunT: 1, moonT: 1, ready: false };
    this._busy = false;

    // environment map from the dome alone
    this.envScene = new THREE.Scene();
    const envMesh = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), this.material);
    envMesh.frustumCulled = false;
    this.envScene.add(envMesh);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envRT = null;
  }
  /** Measure the sky's light. With sync = true the result is there at once (start, tests); otherwise next frames. */
  measure(sync = false) {
    if (this._busy) return;
    const r = this.renderer, prev = r.getRenderTarget();
    r.setRenderTarget(this.probeRT); this.probe.render(r); r.setRenderTarget(prev);
    const apply = (px) => {
      this.measured.sky.setRGB(px[0], px[1], px[2]);
      this.measured.horizon.setRGB(px[4], px[5], px[6]);
      this.measured.sunT = px[8]; this.measured.moonT = px[9]; this.measured.ready = true;
    };
    if (sync || !r.readRenderTargetPixelsAsync) { r.readRenderTargetPixels(this.probeRT, 0, 0, 4, 1, this.probeData); apply(this.probeData); return; }
    this._busy = true;
    r.readRenderTargetPixelsAsync(this.probeRT, 0, 0, 4, 1, this.probeData).then((px) => { apply(px); this._busy = false; }, () => { this._busy = false; });
  }
  /** Rebuild the reflections (a few ms): only when asked. */
  rebuildEnv(scene) {
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 100);
    scene.environment = this.envRT.texture;
    if (old) old.dispose();
  }
}
