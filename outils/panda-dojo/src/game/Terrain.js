import * as THREE from 'three';
import { injectAtmosphere } from '../env/Atmosphere.js';

/**
 * The valley around the dojo, written once as a height function and read by everything:
 *   the ground meshes (near disc + far rings), the grass, the trees, the water, the character's feet and the camera.
 *
 *   plateau (arena, y = 0) ─ torii (+z) ─ stone path down the slope ─ pond and its pavilion
 *   rolling hills around (walkable), mountains past ~140 m, distant peaks to 2.5 km.
 *
 * Ideas taken from "Ultra-Realistic Blockworld" (ASHLAR): materials painted in workers into a texture ARRAY,
 * hex (stochastic) tiling so nothing repeats, far rings of terrain with the same material, numbered quality presets.
 */
export const ARENA_R = 15;
export const PLATEAU_R = ARENA_R + 6;
export const NEAR = 190;         // radius of the detailed disc (m)
export const FAR = 2600;         // radius of the far rings (m)
export const WALK_R = 150;       // how far the panda may wander
const MAP = 400, HALF = MAP / 2; // baked maps cover -200..200 m

// the path from the gate down to the pond (x, z), and the pond
export const PATH = [[0, 16], [0, 26], [5, 38], [7, 50], [2, 62], [-6, 74], [-7, 86], [-4, 95]];
export const POND = { x: -6, z: 112, r: 17 };

// ---------------------------------------------------------------- noise (deterministic, CPU)
const perm = new Uint8Array(512);
{ let s = 1234567; for (let i = 0; i < 256; i++) perm[i] = i;
  for (let i = 255; i > 0; i--) { s = (s * 1664525 + 1013904223) >>> 0; const j = s % (i + 1); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 256; i++) perm[i + 256] = perm[i]; }
const hv = (x, y) => perm[(perm[x & 255] + y) & 255] / 255;
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hv(xi, yi), b = hv(xi + 1, yi), c = hv(xi, yi + 1), d = hv(xi + 1, yi + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}
const fbm = (x, y, o = 5) => { let a = 0.5, s = 0, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= 0.5; } return s / n; };
const ridged = (x, y, o = 6) => { let a = 0.5, s = 0, n = 0, w = 1; for (let i = 0; i < o; i++) { let v = 1 - Math.abs(vnoise(x, y) * 2 - 1); v *= v * w; w = Math.min(1, v * 1.6); s += a * v; n += a; x = x * 2.07 + 31.3; y = y * 2.07 + 5.1; a *= 0.5; } return s / n; };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Distance to the path polyline and the arc length there. */
export function pathDist(x, z) {
  let best = 1e9, sBest = 0, s = 0;
  for (let i = 0; i < PATH.length - 1; i++) {
    const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz);
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (L * L)));
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; sBest = s + t * L; }
    s += L;
  }
  return [best, sBest];
}
const PATH_LEN = PATH.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]), 0);

/** The terrain before the path, the pond and the plateau are carved into it. */
function wild(x, z) {
  const r = Math.hypot(x, z);
  let h = (fbm(x / 64, z / 64) - 0.45) * 14 + (fbm(x / 23 + 4, z / 23) - 0.5) * 2.5;
  h -= Math.max(0, z - 10) * 0.085;                                // the valley falls away to the south
  h += sm(110, 260, r) * (55 + 210 * ridged(x / 330 + 7, z / 330));   // mountains around
  h += sm(600, 1300, r) * 260 * ridged(x / 700 + 1, z / 700 + 3);   // far peaks
  return h;
}
const POND_Y = (() => { let s = 0; for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; s += wild(POND.x + Math.cos(a) * POND.r, POND.z + Math.sin(a) * POND.r); } return Math.min(s / 16 - 1.2, -6); })();
export const WATER_Y = POND_Y;

/** Height of the centreline of the path at arc length s: eases from the plateau to the pond shore. */
function pathY(s) {
  const t = Math.min(1, s / PATH_LEN), end = WATER_Y + 0.9;
  return end * (t * t * (3 - 2 * t)) * 0.35 + end * t * 0.65;
}

/** The final height (m) at x, z: one definition for meshes, maps and collisions. */
export function height(x, z) {
  const r = Math.hypot(x, z);
  let h = wild(x, z);
  // the path: a flattened corridor, 3 m wide, with soft shoulders
  const [d, s] = pathDist(x, z);
  const w = 1 - sm(2.0, 10, d);    // wide soft shoulders: the banks stay gentle
  if (w > 0) h += (pathY(s) - 0.05 - h) * w;
  // the pond: a bowl below the water line
  const dp = Math.hypot(x - POND.x, z - POND.z);
  if (dp < POND.r + 9) {
    const bowl = WATER_Y - 2.6 * Math.max(0, 1 - (dp / POND.r) ** 2) + 0.25;
    h += (Math.min(h, bowl) - h) * (1 - sm(POND.r - 2, POND.r + 9, dp));
    if (dp < POND.r) h = Math.min(h, bowl);
  }
  // the plateau of the dojo
  const k = 1 - sm(PLATEAU_R - 2, PLATEAU_R + 9, r);
  h += (-0.03 - h) * k;
  if (r < PLATEAU_R - 2) h = -0.03;
  return h;
}

/**
 * Bakes the maps every shader and the collisions read:
 *   heights (Float32, 1 texel per CELL m) · splat RGBA (R path, G grass density, B shore/wet, A forest)
 */
export class Terrain {
  constructor(renderer, groundTex, preset) {
    this.preset = preset;
    const N = 401, CELL = MAP / (N - 1);
    this.N = N; this.CELL = CELL;
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = height(-HALF + i * CELL, -HALF + j * CELL);
    this.H = H;
    this.heightTex = new THREE.DataTexture(H, N, N, THREE.RedFormat, THREE.FloatType);
    this.heightTex.needsUpdate = true;

    // splat map, 1 texel = 0.5 m
    const S = 800, sp = new Uint8Array(S * S * 4);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const x = -HALF + (i + 0.5) * MAP / S, z = -HALF + (j + 0.5) * MAP / S, k = (j * S + i) * 4;
      const [d] = pathDist(x, z), r = Math.hypot(x, z);
      const path = Math.max(1 - sm(1.3, 2.3, d + (vnoise(x * 0.9, z * 0.9) - 0.5) * 0.7), r < PLATEAU_R ? 1 - sm(PLATEAU_R - 3, PLATEAU_R, r) : 0);
      const hh = this.h(x, z), sl = this.slope(x, z);
      const dp = Math.hypot(x - POND.x, z - POND.z);
      const shore = 1 - sm(0.3, 2.2, hh - WATER_Y) * sm(POND.r - 1, POND.r + 3, dp);
      const forest = preset.forestDensity ? preset.forestDensity(x, z) : sm(0.42, 0.62, fbm(x / 40 + 3, z / 40 + 8, 4)) * sm(30, 60, r);
      let grass = (1 - path) * (1 - shore) * (1 - sm(0.45, 0.8, sl)) * (r > ARENA_R + 0.8 ? 1 : 0) * (preset.forestDensity ? 1 - forest * 0.85 : 1);
      grass *= 0.45 + 0.55 * sm(0.25, 0.6, fbm(x / 9 + 2, z / 9, 3));
      sp[k] = path * 255; sp[k + 1] = grass * 255; sp[k + 2] = shore * 255; sp[k + 3] = forest * 255;
    }
    this.splat = sp; this.S = S;
    this.splatTex = new THREE.DataTexture(sp, S, S, THREE.RGBAFormat);
    this.splatTex.minFilter = this.splatTex.magFilter = THREE.LinearFilter;
    this.splatTex.needsUpdate = true;

    this.material = terrainMaterial(groundTex, this.splatTex, !!preset.forest);
    this.group = new THREE.Group();
    this.group.add(this._nearMesh(), ...this._farRings());
  }

  /** Bilinear height from the baked grid (inside the map), the analytic one outside. */
  h(x, z) {
    const N = this.N, u = (x + HALF) / this.CELL, v = (z + HALF) / this.CELL;
    if (u < 0 || v < 0 || u >= N - 1 || v >= N - 1) return height(x, z);
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j, H = this.H, k = j * N + i;
    return (H[k] * (1 - fu) + H[k + 1] * fu) * (1 - fv) + (H[k + N] * (1 - fu) + H[k + N + 1] * fu) * fv;
  }
  /** 1 - normal.y of the ground (0 flat, 1 vertical). */
  slope(x, z) {
    const e = 0.75, dx = (this.h(x + e, z) - this.h(x - e, z)) / (2 * e), dz = (this.h(x, z + e) - this.h(x, z - e)) / (2 * e);
    return 1 - 1 / Math.sqrt(1 + dx * dx + dz * dz);
  }
  splatAt(x, z, c) {
    const S = this.S, i = Math.min(S - 1, Math.max(0, Math.floor((x + HALF) / MAP * S))), j = Math.min(S - 1, Math.max(0, Math.floor((z + HALF) / MAP * S)));
    return this.splat[(j * S + i) * 4 + c] / 255;
  }

  _nearMesh() {
    // a disc of rings in a square grid: triangles fully outside NEAR are dropped
    const step = this.preset.terrainStep, n = Math.round((2 * NEAR) / step);
    const pos = [], idx = [], map = new Int32Array((n + 1) * (n + 1)).fill(-1);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const x = -NEAR + i * step, z = -NEAR + j * step;
      if (Math.hypot(x, z) > NEAR + step * 1.5) continue;
      map[j * (n + 1) + i] = pos.length / 3;
      pos.push(x, this.h(x, z), z);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const a = map[j * (n + 1) + i], b = map[j * (n + 1) + i + 1], c = map[(j + 1) * (n + 1) + i], d = map[(j + 1) * (n + 1) + i + 1];
      if (a < 0 || b < 0 || c < 0 || d < 0) continue;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.material);
    m.receiveShadow = true;
    return m;
  }

  _farRings() {
    // polar rings from just inside NEAR to FAR, spacing growing with distance (each ring a little lower so it never pokes through)
    const out = [], A = 256;
    const radii = []; for (let r = NEAR - 6; r < FAR; r *= 1.045) radii.push(r); radii.push(FAR);
    const pos = [], idx = [];
    for (let k = 0; k < radii.length; k++) for (let a = 0; a <= A; a++) {
      const t = (a / A) * Math.PI * 2, r = radii[k], x = Math.sin(t) * r, z = Math.cos(t) * r;
      pos.push(x, height(x, z) - (k === 0 ? 0.6 : 0.25), z);
    }
    for (let k = 0; k < radii.length - 1; k++) for (let a = 0; a < A; a++) {
      const p = k * (A + 1) + a, q = p + A + 1;
      // (the forest turns the triangles up: the old order faced down, so the far rings were culled and the sky showed through)
      if (this.preset.forest) idx.push(p, q, p + 1, p + 1, q, q + 1); else idx.push(p, p + 1, q, p + 1, q + 1, q);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.material);
    m.frustumCulled = false;
    out.push(m);
    return out;
  }
}

/**
 * MeshStandardMaterial (so shadows, fog and lights stay three's) with the albedo, roughness and bump
 * replaced by: 5 hex-tiled layers from the texture array, chosen by the splat map, slope and height.
 */
function terrainMaterial(layers, splat, forestMode) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0 });
  if (forestMode) mat.defines = { FOREST_MODE: 1 };
  mat.customProgramCacheKey = () => 'terrain' + (forestMode ? '-forest' : '');
  mat.onBeforeCompile = (sh) => {
    injectAtmosphere(sh);
    sh.uniforms.tLayers = { value: layers };
    sh.uniforms.tSplat = { value: splat };
    sh.uniforms.uWater = { value: WATER_Y };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec3 vNw;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vNw = normalize(mat3(modelMatrix) * objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray tLayers; uniform sampler2D tSplat; uniform float uWater;
        varying vec3 vW; varying vec3 vNw;
        float th_hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        vec2 th_hash2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        float th_noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(th_hash(i), th_hash(i+vec2(1,0)), f.x), mix(th_hash(i+vec2(0,1)), th_hash(i+vec2(1,1)), f.x), f.y); }
        // hex (stochastic) tiling: three samples of the same layer, each with its own offset and turn, blended on a triangle grid
        vec4 hexTile(float layer, vec2 uv){
          vec2 g = vec2(uv.x - uv.y * 0.57735, uv.y * 1.1547) * 2.2;
          vec2 b = floor(g), f = fract(g);
          float s = step(1.0, f.x + f.y);
          vec2 v0 = b + s, v1 = b + vec2(1.0 - s, s), v2 = b + vec2(s, 1.0 - s);
          vec3 w = s > 0.5 ? vec3(f.x + f.y - 1.0, 1.0 - f.y, 1.0 - f.x) : vec3(1.0 - f.x - f.y, f.x, f.y);
          w = pow(w, vec3(5.0)); w /= dot(w, vec3(1.0));
          vec2 dx = dFdx(uv), dy = dFdy(uv);
          vec4 acc = vec4(0.0);
          for (int k = 0; k < 3; k++) {
            vec2 v = k == 0 ? v0 : (k == 1 ? v1 : v2);
            vec2 h = th_hash2(v); float a = h.x * 6.2831;
            mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
            acc += textureGrad(tLayers, vec3(R * uv + h * 7.0, layer), R * dx, R * dy) * w[k];
          }
          return acc;
        }
        vec4 layerAt(float layer, vec2 uv, float far){ return far > 0.5 ? texture(tLayers, vec3(uv, layer)) : hexTile(layer, uv); }
        float puddle = 0.0;`)
      .replace('#include <map_fragment>', `
        vec2 sUv = (vW.xz + 200.0) / 400.0;
        vec4 sp = texture2D(tSplat, sUv);
        float inMap = step(0.0, sUv.x) * step(sUv.x, 1.0) * step(0.0, sUv.y) * step(sUv.y, 1.0);
        sp *= inMap;
        float dist = length(vW - cameraPosition), far = step(120.0, dist);
        vec3 n = normalize(vNw);
        float slope = 1.0 - n.y;
        float macro = th_noise(vW.xz * 0.045) * 0.6 + th_noise(vW.xz * 0.011) * 0.4;
        // weights
        float wRock = smoothstep(0.32, 0.55, slope + (macro - 0.5) * 0.25) + smoothstep(80.0, 160.0, vW.y) * 0.6;
        float wPath = sp.r, wShore = sp.b * (1.0 - wPath);
        float wSoil = smoothstep(0.55, 0.8, th_noise(vW.xz * 0.12 + 7.0)) * (1.0 - wPath) * 0.7;
        vec2 uvg = vW.xz / 3.2, uvr = vec2(vW.x + vW.z * 0.3, vW.y * 1.6 + vW.z * 0.15) / 5.0;
        vec4 cG = layerAt(0.0, uvg, far), cS = layerAt(1.0, uvg * 1.2, far), cR = layerAt(2.0, mix(uvr, uvg * 0.8, n.y * n.y), far);
        vec4 cP = layerAt(3.0, vW.xz / 2.6, far), cH = layerAt(4.0, vW.xz / 1.6, far);
        vec4 col = mix(cG, cS, wSoil);
        col = mix(col, cH, wShore);
        col = mix(col, cP, wPath);
        col = mix(col, cR, clamp(wRock * (1.0 - wPath), 0.0, 1.0));
        // forest floor seen from afar: darker, cooler canopy tone on the far hills
        float forest = max(sp.a, (1.0 - inMap) * smoothstep(0.45, 0.62, th_noise(vW.xz * 0.006 + 3.0)) * (1.0 - smoothstep(0.45, 0.7, slope)) * (1.0 - smoothstep(170.0, 260.0, vW.y)));
        col.rgb = mix(col.rgb, col.rgb * vec3(0.42, 0.55, 0.4), forest * smoothstep(40.0, 140.0, dist));
        // wet band at the water line, dark under water
        float wet = 1.0 - smoothstep(0.0, 0.6, vW.y - uWater);
        col.rgb *= 1.0 - 0.38 * wet;
        col.rgb *= 0.86 + 0.28 * macro;
        float tRough = mix(0.95, 0.7, wet);
        #ifdef FOREST_MODE
        {
          // under the trees: needles, dead leaves and moss instead of grass
          float fd = sp.a * (1.0 - wPath);
          vec3 litter = cS.rgb * vec3(0.62, 0.48, 0.36) * (0.8 + 0.4 * th_noise(vW.xz * 0.6));
          vec3 moss = vec3(0.12, 0.17, 0.06) * (0.7 + 0.6 * th_noise(vW.xz * 0.35 + 4.0));
          vec3 floorCol = mix(litter, moss, smoothstep(0.45, 0.75, th_noise(vW.xz * 0.09 + 2.0)) * 0.7);
          col.rgb = mix(col.rgb, floorCol, smoothstep(0.15, 0.6, fd) * (1.0 - wRock));
          col.rgb = mix(col.rgb, col.rgb * vec3(0.5, 0.52, 0.5), clamp(wRock * (1.0 - wPath), 0.0, 1.0));   // wet dark mountain rock, not pale limestone
          // far away: colours worked out here (no tiled texture to shimmer), the same layers by the same rules
          float k = smoothstep(70.0, 150.0, dist);
          if (k > 0.0) {
            float n1 = th_noise(vW.xz * 0.013), n2 = th_noise(vW.xz * 0.05 + 3.0), n3 = th_noise(vec2(vW.x + vW.z, vW.y * 3.0) * 0.04);
            vec3 meadow = mix(vec3(0.055, 0.08, 0.025), vec3(0.11, 0.11, 0.04), n1) * (0.85 + 0.3 * n2);
            vec3 rock = mix(vec3(0.075, 0.072, 0.066), vec3(0.15, 0.14, 0.125), n3) * (0.8 + 0.35 * n2);
            float fFar = max(sp.a, (1.0 - inMap) * smoothstep(0.4, 0.55, th_noise(vW.xz * 0.008 + 3.0) * 0.6 + n2 * 0.4) * (1.0 - smoothstep(280.0, 360.0, vW.y)));
            vec3 under = mix(vec3(0.025, 0.035, 0.015), vec3(0.045, 0.04, 0.022), n2);
            vec3 c = mix(meadow, under, fFar);
            float rk = clamp(smoothstep(0.38, 0.62, slope + (n1 - 0.5) * 0.3) + smoothstep(300.0, 420.0, vW.y + n2 * 60.0), 0.0, 1.0);
            c = mix(c, rock, rk);
            col.rgb = mix(col.rgb, c, k);
          }
          // wet ground: darker, glossy, puddles in the hollows and on the path; rings where drops fall
          float pud = smoothstep(0.62, 0.72, th_noise(vW.xz * 0.21) * 0.7 + (1.0 - slope * 4.0) * 0.3 + wPath * 0.12) * uWet * (1.0 - smoothstep(0.08, 0.2, slope));
          col.rgb *= 1.0 - 0.3 * uWet - 0.25 * pud;
          tRough = mix(tRough, 0.42, uWet * 0.8);
          tRough = mix(tRough, 0.04, pud);
          puddle = pud;
        }
        #endif
        diffuseColor.rgb *= col.rgb;
        float tHeight = col.a;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = tRough;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          // bump from the layer height (screen-space derivatives), faded with distance
          float bs = 0.045 * (1.0 - smoothstep(25.0, 90.0, dist));
          vec3 pos = -vViewPosition;
          vec3 dpx = dFdx(pos), dpy = dFdy(pos);
          float dhx = dFdx(tHeight) * bs, dhy = dFdy(tHeight) * bs;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
          float det = dot(dpx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          normal = normalize(abs(det) * normal - grad);
          #ifdef FOREST_MODE
          // puddles are flat mirrors; raindrops ring them
          if (puddle > 0.01) {
            vec3 nFlat = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
            vec2 cell = floor(vW.xz * 1.6), f = fract(vW.xz * 1.6) - 0.5;
            float h = th_hash(cell), age = fract(uEnvTime * 0.9 + h);
            float ring = sin((length(f - (th_hash2(cell) - 0.5) * 0.5) - age * 0.5) * 60.0) * (1.0 - age) * step(0.3, uRain) * smoothstep(0.5, 0.0, length(f));
            vec3 rip = normalize((viewMatrix * vec4(dFdx(ring) * 0.0 + ring * 0.08, 1.0, ring * 0.05, 0.0)).xyz);
            normal = normalize(mix(normal, mix(nFlat, rip, 0.6), puddle));
          }
          #endif
        }`);
  };
  return mat;
}
