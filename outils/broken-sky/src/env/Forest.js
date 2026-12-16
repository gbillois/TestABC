import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ATMO, injectAtmosphere } from './Atmosphere.js';
import { paintLeaves, paintBark, LEAF, BARK } from './FoliageTex.js';

/**
 * The forest around the dojo, all in code:
 *   - five Japanese mountain species grown by rules (cedar, fir, red pine, maple, beech), a few variants each,
 *     trunks and limbs as tubes (parallel-transport frames), foliage as cards painted in FoliageTex.js;
 *   - leaves lit like a volume: normals bent away from the crown centre, darker inside (baked per vertex), light
 *     through the leaves when the sun is behind them, wind in the vertex shader (trunk sway ∝ height², flutter);
 *   - three levels of detail: full trees near, lighter trees, then impostors (each variant photographed from 8 sides
 *     into an atlas of colour + normal, lit in the shader) out to the mountains;
 *   - undergrowth (ferns, bamboo grass) near the panda; trees placed by rules (altitude, slope, path, pond, clearings).
 */

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---------------------------------------------------------------- geometry builder
class Builder {
  constructor() { this.p = []; this.n = []; this.uv = []; this.a = []; this.b = []; this.idx = []; }
  get count() { return this.p.length / 3; }
  vert(p, n, u, v, info, wind) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.uv.push(u, v); this.a.push(...info); this.b.push(...wind); return this.count - 1; }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aInfo', new THREE.Float32BufferAttribute(this.a, 4));   // layer (leaves ≥ 0, bark = -1 - layer), shade, translucency, tint shift
    g.setAttribute('aWind', new THREE.Float32BufferAttribute(this.b, 4));   // phase, flex (sway), flutter, height ratio
    g.setIndex(this.idx);
    return g;
  }
}

/** A tapered tube along points, bark layer `bark`; flex[i] how much that point sways. */
function tube(B, pts, radii, segs, bark, flex, H, phase) {
  let T = pts[1].clone().sub(pts[0]).normalize();
  let N = Math.abs(T.y) < 0.9 ? V3(0, 1, 0).cross(T).normalize() : V3(1, 0, 0).cross(T).normalize();
  const base = B.count;
  let len = 0;
  const circ = Math.max(1, Math.round(2 * Math.PI * radii[0] / 0.45));
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) {
      const T2 = (i < pts.length - 1 ? pts[i + 1].clone().sub(pts[i - 1]) : pts[i].clone().sub(pts[i - 1])).normalize();
      const ax = T.clone().cross(T2); const s = ax.length();
      if (s > 1e-6) N.applyAxisAngle(ax.normalize(), Math.asin(Math.min(1, s)));
      T = T2; len += pts[i].distanceTo(pts[i - 1]);
    }
    const Bn = T.clone().cross(N).normalize();
    for (let j = 0; j <= segs; j++) {
      const a = j / segs * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const nrm = N.clone().multiplyScalar(c).addScaledVector(Bn, s);
      const p = pts[i].clone().addScaledVector(nrm, radii[i]);
      B.vert(p, nrm, j / segs * circ, len / 1.2, [-1 - bark, 1, 0, 0], [phase, flex[i], 0, pts[i].y / H]);
    }
  }
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < segs; j++) {
    const a = base + i * (segs + 1) + j, b = a + segs + 1;
    B.idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
}

/**
 * A foliage card: its foot at `at`, growing along `dir`, facing about `face`; normals bent away from the crown centre.
 */
function card(B, at, dir, face, w, h, layer, crown, shade, flex, phase, H, tint) {
  const d = dir.clone().normalize();
  const side = d.clone().cross(face).normalize();
  if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
  const n0 = side.clone().cross(d).normalize();
  const corners = [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]];
  const base = B.count;
  for (const [u, v] of corners) {
    const p = at.clone().addScaledVector(side, u * w).addScaledVector(d, v * h);
    const out = p.clone().sub(crown.c); out.y *= crown.ry > 0 ? crown.rx / crown.ry : 1;
    const n = n0.clone().multiplyScalar(0.25).addScaledVector(out.normalize(), 0.9).normalize();
    B.vert(p, n, u + 0.5, 1 - v, [layer, shade, 1, tint], [phase, flex, 0.6 + v * 0.4, p.y / H]);
  }
  B.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

// ---------------------------------------------------------------- species (rules → one tree)
function crownShade(p, crown) {
  const q = p.clone().sub(crown.c); q.x /= crown.rx; q.z /= crown.rx; q.y /= crown.ry;
  return THREE.MathUtils.clamp(0.3 + 0.75 * q.length() ** 1.6, 0.3, 1) * (0.75 + 0.25 * sm(crown.c.y - crown.ry, crown.c.y + crown.ry, p.y));
}

function conifer(seed, kind, lod) {
  const r = rng(seed), B = new Builder();
  const fir = kind === 'fir';
  const H = fir ? 15 + r() * 6 : 19 + r() * 7, R0 = H * (fir ? 0.021 : 0.019);
  const crown0 = H * (fir ? 0.14 : 0.3), maxL = H * (fir ? 0.27 : 0.17);
  const phase = r() * 6.28;
  // trunk: nearly straight, slight lean
  const lean = V3((r() - 0.5) * 0.4, 0, (r() - 0.5) * 0.4);
  const tp = [], tr = [], tf = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; tp.push(V3(lean.x * t * t, H * t, lean.z * t * t)); tr.push(R0 * (1 - t * 0.92) * (i === 0 ? 1.35 : 1)); tf.push(t * t * 0.35); }
  tube(B, tp, tr, lod ? 6 : 9, fir ? BARK.smooth : BARK.cedar, tf, H, phase);
  const crown = { c: V3(0, (crown0 + H) / 2, 0), rx: maxL * 0.8, ry: (H - crown0) / 2 };
  const layer = fir ? LEAF.fir : LEAF.cedar;
  // branches: whorls (fir) or a spiral (cedar), longest low, drooping low, rising high
  const n = Math.round((fir ? 70 : 90) * (lod ? 0.5 : 1));
  for (let i = 0; i < n; i++) {
    const t = i / n, y = crown0 + (H * 0.97 - crown0) * t;
    const az = fir ? Math.floor(i / 5) * 0.7 + (i % 5) * (Math.PI * 2 / 5) + r() * 0.3 : i * 2.39996 + r() * 0.2;
    const L = maxL * Math.pow(1 - t, 0.85) * (0.75 + r() * 0.4) + 0.3;
    const pitch = THREE.MathUtils.lerp(fir ? -0.12 : -0.3, 0.55, t) + (r() - 0.5) * 0.15;
    const dir = V3(Math.cos(az) * Math.cos(pitch), Math.sin(pitch), Math.sin(az) * Math.cos(pitch));
    const root = V3(lean.x * (y / H) ** 2, y, lean.z * (y / H) ** 2);
    const droop = fir ? 0.15 : 0.28;
    const pts = [root, root.clone().addScaledVector(dir, L * 0.5).add(V3(0, -droop * L * 0.25, 0)), root.clone().addScaledVector(dir, L).add(V3(0, -droop * L, 0))];
    const flex = (y / H) ** 2 * 0.35;
    if (!lod || L > 1.6) tube(B, pts, [R0 * 0.28 * (1 - t * 0.6), R0 * 0.14, 0.015], lod ? 3 : 4, fir ? BARK.smooth : BARK.cedar, [flex, flex + 0.3, flex + 0.6], H, phase);
    // sprays along the branch
    const k = Math.max(1, Math.round(L / (lod ? 1.2 : 0.7)));
    for (let s = 0; s < k; s++) {
      const f = (s + 0.5) / k, at = pts[0].clone().lerp(pts[1], Math.min(1, f * 2)).lerp(pts[2], Math.max(0, f * 2 - 1));
      const sdir = dir.clone().add(V3((r() - 0.5) * 0.5, -droop * 0.6 + (r() - 0.5) * 0.3, (r() - 0.5) * 0.5));
      const face = V3((r() - 0.5) * 0.4, 1, (r() - 0.5) * 0.4).normalize();
      const size = (fir ? 1.9 : 1.6) * (0.8 + r() * 0.45) * (1 - t * 0.4) * (lod ? 1.45 : 1);
      at.addScaledVector(sdir, -size * 0.25);
      // three cards rolled around the spray's axis (flat, and tilted both ways): it reads as a volume from every side
      const rolls = lod ? [-0.75, 0.75] : [-0.95, 0, 0.95];
      for (const roll of rolls) {
        const f2 = face.clone().applyAxisAngle(sdir.clone().normalize(), roll + (r() - 0.5) * 0.3);
        card(B, at, sdir, f2, size * (fir ? 0.8 : 0.85), size, layer, crown, crownShade(at, crown) * (roll === 0 ? 1 : 0.88), flex + 0.4 + f * 0.5, phase + s + roll, H, r() * 0.12 - 0.06);
      }
    }
  }
  // the leader at the top
  for (let i = 0; i < 4; i++) {
    const a = i * 1.57 + r();
    card(B, V3(lean.x, H * 0.9, lean.z), V3(Math.cos(a) * 0.25, 1, Math.sin(a) * 0.25), V3(Math.cos(a + 1.57), 0, Math.sin(a + 1.57)), 0.9, H * 0.12, layer, crown, 1, 0.5, phase, H, 0);
  }
  return { geometry: B.geometry(), H, R: crown.rx + 0.4, trunk: R0 * 1.3 };
}

/** A broad-leaved or pine tree: recursive limbs, leaf clusters at the twig ends shaped into a crown. */
function deciduous(seed, kind, lod) {
  const r = rng(seed), B = new Builder();
  const pine = kind === 'pine', maple = kind === 'maple';
  const H = pine ? 14 + r() * 6 : maple ? 6 + r() * 3 : 12 + r() * 5;
  const R0 = H * (pine ? 0.022 : maple ? 0.03 : 0.028);
  const bark = pine ? BARK.pine : BARK.smooth;
  const layer = pine ? LEAF.pine : maple ? LEAF.maple : LEAF.beech;
  const phase = r() * 6.28;
  const crown = { c: V3(0, H * (pine ? 0.82 : 0.62), 0), rx: H * (pine ? 0.3 : maple ? 0.55 : 0.36), ry: H * (pine ? 0.16 : maple ? 0.3 : 0.36) };
  const ends = [];
  const limb = (start, dir, L, rad, depth, flex0) => {
    const pts = [start], radii = [rad], flex = [flex0];
    let p = start.clone(), d = dir.clone();
    const segs = depth === 0 ? 7 : 4;
    for (let i = 1; i <= segs; i++) {
      d.add(V3((r() - 0.5) * 0.35, (pine && depth === 0 ? 0.05 : 0.08) * (1 - depth * 0.3), (r() - 0.5) * 0.35)).normalize();
      if (pine && depth === 0) d.x += Math.sin(i * 0.9 + seed) * 0.12;
      p = p.clone().addScaledVector(d, L / segs);
      pts.push(p); radii.push(rad * (1 - i / segs * 0.7)); flex.push(flex0 + (p.y / H) ** 2 * 0.3 + i / segs * 0.25 * depth);
    }
    tube(B, pts, radii, lod ? (depth ? 3 : 6) : (depth ? 5 : 9), bark, flex, H, phase);
    const maxDepth = lod ? 2 : 3;
    if (depth >= maxDepth || L < 0.8) { ends.push([p, d, flex[flex.length - 1]]); return; }
    const kids = depth === 0 ? (pine ? 5 : maple ? 4 : 4) : 3;
    for (let k = 0; k < kids; k++) {
      const at = Math.floor(segs * (pine && depth === 0 ? 0.6 + 0.4 * k / kids : 0.35 + 0.6 * (k + r()) / kids));
      const az = k * 2.39996 + r(), out = V3(Math.cos(az), 0, Math.sin(az));
      const nd = d.clone().multiplyScalar(pine ? 0.35 : 0.55).addScaledVector(out, pine ? 0.9 : 0.75).add(V3(0, pine ? 0.15 : 0.35, 0)).normalize();
      limb(pts[Math.min(at, segs)], nd, L * (pine ? 0.55 : 0.6) * (0.8 + r() * 0.4), radii[Math.min(at, segs)] * 0.6, depth + 1, flex[Math.min(at, segs)]);
    }
    if (depth > 0) ends.push([p, d, flex[flex.length - 1]]);
  };
  if (maple && r() < 0.7) {   // maples often grow two or three stems
    for (let s = 0; s < 2 + (r() < 0.4 ? 1 : 0); s++) { const a = s * 2.2 + r(); limb(V3(), V3(Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35).normalize(), H * 0.55, R0 * 0.75, 0, 0); }
  } else limb(V3(), V3((r() - 0.5) * (pine ? 0.3 : 0.1), 1, (r() - 0.5) * (pine ? 0.3 : 0.1)).normalize(), H * (pine ? 0.78 : 0.6), R0, 0, 0);
  // leaves: clusters around each twig end, flattened into cloud-like pads for the pine
  const per = Math.round((pine ? 12 : maple ? 9 : 10) * (lod ? 0.45 : 1));
  for (const [p, d, f] of ends) {
    for (let k = 0; k < per; k++) {
      const off = V3((r() - 0.5) * 2, (r() - 0.5) * (pine ? 0.6 : 1.6), (r() - 0.5) * 2).multiplyScalar(pine ? 1.1 : 0.9);
      const at = p.clone().add(off);
      // keep the crown's outline: pull points outside the ellipsoid back in
      const q = at.clone().sub(crown.c); const e = Math.hypot(q.x / crown.rx, q.y / crown.ry, q.z / crown.rx);
      if (e > 1.05) at.copy(crown.c).add(q.multiplyScalar(1.05 / e));
      const dir = pine ? V3((r() - 0.5) * 0.6, 1, (r() - 0.5) * 0.6) : d.clone().add(V3((r() - 0.5) * 1.4, 0.4 + r() * 0.5, (r() - 0.5) * 1.4));
      const face = V3(r() - 0.5, pine ? 2 : 0.6 + r(), r() - 0.5).normalize();
      const size = (pine ? 1.3 : maple ? 1.25 : 1.45) * (0.8 + r() * 0.4) * (lod ? 1.5 : 1);
      at.addScaledVector(dir.clone().normalize(), -size * 0.35);
      card(B, at, dir, face, size, size, layer, crown, crownShade(at, crown), f + 0.5, phase + k, H, r() * 0.16 - 0.08);
    }
  }
  return { geometry: B.geometry(), H, R: crown.rx + 0.8, trunk: R0 * 1.2 };
}

function undergrowth(seed, kind) {
  const r = rng(seed), B = new Builder();
  const fern = kind === 'fern', n = fern ? 9 : 12, crown = { c: V3(0, 0.2, 0), rx: 1, ry: 0.6 };
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + r() * 0.4, out = V3(Math.cos(a), 0, Math.sin(a));
    const dir = out.clone().multiplyScalar(fern ? 0.9 : 0.4).add(V3(0, fern ? 0.55 + r() * 0.3 : 1, 0));
    const face = V3(0, 1, 0).addScaledVector(out, fern ? -0.3 : 0.8).normalize();
    const size = fern ? 0.8 + r() * 0.35 : 0.7 + r() * 0.3;
    card(B, out.clone().multiplyScalar(0.05), dir, face, size * (fern ? 0.6 : 0.8), size, fern ? LEAF.fern : LEAF.sasa, crown, 0.55 + r() * 0.35, 0.35, r() * 6, 1, r() * 0.1);
  }
  return { geometry: B.geometry(), H: 1, R: 0.8, trunk: 0 };
}

// ---------------------------------------------------------------- materials
const WIND_VERTEX = /* glsl */`
  // wind: the whole tree sways (∝ height²), branches lag, leaves flutter; phase per instance from its position
  {
    #ifdef USE_INSTANCING
      vec3 ip = instanceMatrix[3].xyz; mat3 im = mat3(instanceMatrix);
    #else
      vec3 ip = vec3(0.0); mat3 im = mat3(1.0);
    #endif
    float strength = length(uWindVec);
    vec3 wdir = strength > 0.01 ? vec3(uWindVec.x, 0.0, uWindVec.y) / strength : vec3(1.0, 0.0, 0.0);
    vec3 wo = transpose(im) * wdir; wo /= max(dot(wo, wo), 1e-4);   // world direction in the tree's own axes
    float k = clamp(strength / 12.0, 0.0, 1.2);
    float ph = aWind.x + dot(ip.xz, vec2(0.071, 0.053));
    float t = uEnvTime;
    float gust = 0.55 + 0.45 * sin(t * 0.37 + ip.x * 0.013) * sin(t * 0.23 + ip.z * 0.011);
    float sway = (sin(t * 1.1 + ph) * 0.35 + 0.65) * gust;
    transformed += wo * aWind.y * sway * k * 0.9;
    transformed.y -= aWind.y * aWind.y * sway * k * 0.25;
    transformed += normal * aWind.z * sin(t * (6.0 + 3.0 * k) + ph * 7.0 + position.y * 2.0) * 0.045 * k;
  }`;

function patchCommon(sh, leaves, bark, isDepth) {
  injectAtmosphere(sh);
  sh.uniforms.tLeaves = { value: leaves }; sh.uniforms.tBark = { value: bark };
  sh.uniforms.uSunView = FOREST_U.uSunView; sh.uniforms.uSunCol = FOREST_U.uSunCol;
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>
      attribute vec4 aInfo; attribute vec4 aWind;
      uniform vec2 uWindVec; uniform float uEnvTime;
      varying vec4 vInfo; varying vec2 vUv2;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      vInfo = aInfo; vUv2 = uv;
      ${WIND_VERTEX}`);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    precision highp sampler2DArray;
    uniform sampler2DArray tLeaves, tBark; uniform vec3 uSunView, uSunCol;
    varying vec4 vInfo; varying vec2 vUv2;
    float leafAlpha(){
      if (vInfo.x < -0.5) return 1.0;
      float a = texture(tLeaves, vec3(vUv2, vInfo.x)).a;
      return a;
    }`);
}

export const FOREST_U = { uSunView: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) } };

function treeMaterial(leaves, bark) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, side: THREE.DoubleSide, alphaToCoverage: true });
  m.onBeforeCompile = (sh) => {
    patchCommon(sh, leaves, bark, false);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <map_fragment>', `
        float isLeaf = step(-0.5, vInfo.x);
        vec4 tex;
        if (isLeaf > 0.5) {
          tex = texture(tLeaves, vec3(vUv2, vInfo.x));
          // crisp, coverage-preserving alpha at every distance (alpha to coverage under MSAA)
          tex.a = clamp((tex.a - 0.42) / max(fwidth(tex.a), 1e-4) + 0.5, 0.0, 1.0);
          if (tex.a < 0.02) discard;
          tex.rgb *= 1.0 + vInfo.w * vec3(1.6, 0.6, -0.8);   // a little hue drift per card
          tex.rgb *= mix(0.32, 1.0, vInfo.y);                 // darker inside the crown
        } else {
          tex = texture(tBark, vec3(vUv2, -1.0 - vInfo.x));
          tex.a = 1.0;
        }
        diffuseColor *= tex;`)
      .replace('#include <normal_fragment_begin>', `
        float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
        vec3 normal = normalize(vNormal);
        if (vInfo.x < -0.5) normal *= faceDirection;   // bark: as usual; leaves keep their crown normal on both sides
        vec3 nonPerturbedNormal = normal;`)
      .replace('#include <aomap_fragment>', `#include <aomap_fragment>
        // leaves are matt and scatter light: little mirror-like sheen (it whitened the crowns against the light)
        if (vInfo.x > -0.5) { reflectedLight.directSpecular *= 0.2; reflectedLight.indirectSpecular *= 0.15; }`)
      .replace('#include <opaque_fragment>', `
        // light through the leaves when the sun is behind them
        if (vInfo.x > -0.5) {
          float back = pow(clamp(dot(normalize(vViewPosition), uSunView), 0.0, 1.0), 3.0);
          outgoingLight += diffuseColor.rgb * uSunCol * back * (0.25 + 0.75 * vInfo.y) * 0.55;
        }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'forest-tree';
  return m;
}
function depthMaterial(leaves, bark) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    patchCommon(sh, leaves, bark, true);
    sh.fragmentShader = sh.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (leafAlpha() < 0.5) discard;`);
  };
  m.customProgramCacheKey = () => 'forest-depth';
  return m;
}

// ---------------------------------------------------------------- impostors
const BAKE_VS = /* glsl */`
  attribute vec4 aInfo; varying vec4 vInfo; varying vec2 vUv2; varying vec3 vN;
  void main(){ vInfo = aInfo; vUv2 = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const BAKE_FS = /* glsl */`
  precision highp sampler2DArray;
  uniform sampler2DArray tLeaves, tBark;
  in vec4 vInfo; in vec2 vUv2; in vec3 vN;
  layout(location = 0) out vec4 gColor;
  layout(location = 1) out vec4 gNormal;
  void main(){
    vec4 tex;
    if (vInfo.x > -0.5) {
      tex = texture(tLeaves, vec3(vUv2, vInfo.x));
      if (tex.a < 0.5) discard;
      tex.rgb *= (1.0 + vInfo.w * vec3(1.6, 0.6, -0.8)) * mix(0.32, 1.0, vInfo.y);
    } else tex = texture(tBark, vec3(vUv2, -1.0 - vInfo.x));
    vec3 n = normalize(vN); if (vInfo.x < -0.5 && !gl_FrontFacing) n = -n;
    gColor = vec4(tex.rgb, 1.0);
    gNormal = vec4(n * 0.5 + 0.5, vInfo.x > -0.5 ? 1.0 : 0.0);
  }`;

const IMP_VS = /* glsl */`
  attribute vec4 aPos;      // x, y, z, scale
  attribute vec4 aData;     // yaw, variant, tint, fade
  uniform vec4 uVar[16];    // per variant: half width, height, row, 0
  uniform vec4 uStrip[128]; // per variant, 8 bands fitted to the tree: x0, x1, y0, y1 in the cell (0..1)
  uniform float uFrames;
  varying vec2 vUvA, vUvB; varying float vMix, vTint, vYaw; varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main(){
    vec4 V = uVar[int(aData.y + 0.5)];
    vec3 base = aPos.xyz; float s = aPos.w;
    vec3 toCam = cameraPosition - base; vec2 tc = normalize(toCam.xz + 1e-5);
    vec3 right = vec3(tc.y, 0.0, -tc.x);
    // position: x, y = corner of the band (0/1), z = band; the band hugs the tree's outline in every photograph
    vec4 S = uStrip[int(aData.y + 0.5) * 8 + int(position.z + 0.5)];
    vec2 cell = vec2(mix(S.x, S.y, position.x), mix(S.z, S.w, position.y));
    vec3 w = base + right * (cell.x * 2.0 - 1.0) * V.x * s + vec3(0.0, cell.y * V.y * s, 0.0);
    // which photographs: the view azimuth in the tree's own frame
    float az = atan(tc.x, tc.y) - aData.x;
    float f = fract(az / 6.2831853) * uFrames, f0 = floor(f);
    vMix = f - f0;
    float c0 = mod(f0, uFrames), c1 = mod(f0 + 1.0, uFrames);
    vUvA = vec2((c0 + cell.x) / uFrames, V.z + cell.y * V.w);
    vUvB = vec2((c1 + cell.x) / uFrames, V.z + cell.y * V.w);
    vTint = aData.z; vYaw = aData.x; vWorld = w;
    vec4 mvPosition = viewMatrix * vec4(w, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`;
const IMP_FS = /* glsl */`
  uniform sampler2D tColor, tNormal; uniform vec3 uSunW, uSunCol, uSkyUp, uSkyDown;
  varying vec2 vUvA, vUvB; varying float vMix, vTint, vYaw; varying vec3 vWorld;
  #include <fog_pars_fragment>
  void main(){
    vec4 ca = texture2D(tColor, vUvA), cb = texture2D(tColor, vUvB);
    vec4 na = texture2D(tNormal, vUvA), nb = texture2D(tNormal, vUvB);
    float a = mix(ca.a, cb.a, vMix);
    a = clamp((a - 0.5) / max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0);
    if (a < 0.02) discard;
    vec3 col = mix(ca.rgb, cb.rgb, vMix) * (1.0 + vTint * vec3(1.2, 0.5, -0.6));
    vec3 n = normalize(mix(na.rgb, nb.rgb, vMix) * 2.0 - 1.0);
    float cy = cos(vYaw), sy = sin(vYaw); n = vec3(cy * n.x + sy * n.z, n.y, -sy * n.x + cy * n.z);
    float leaf = mix(na.a, nb.a, vMix);
    float ndl = dot(n, uSunW);
    float diff = leaf > 0.5 ? clamp(ndl * 0.6 + 0.4, 0.0, 1.0) : max(ndl, 0.0);
    vec3 V = normalize(cameraPosition - vWorld);
    float back = pow(clamp(dot(-V, uSunW), 0.0, 1.0), 3.0) * leaf * 0.55;
    vec3 amb = mix(uSkyDown, uSkyUp, n.y * 0.5 + 0.5);
    vec3 light = uSunCol * (diff * 0.82 + back) / 3.14159 + amb;
    gl_FragColor = vec4(col * light, a);
    #include <fog_fragment>
  }`;

// ---------------------------------------------------------------- the forest
const SPECIES = [
  { name: 'cedar', make: (s, l) => conifer(s, 'cedar', l), n: 3 },
  { name: 'fir', make: (s, l) => conifer(s, 'fir', l), n: 3 },
  { name: 'pine', make: (s, l) => deciduous(s, 'pine', l), n: 3 },
  { name: 'maple', make: (s, l) => deciduous(s, 'maple', l), n: 2 },
  { name: 'beech', make: (s, l) => deciduous(s, 'beech', l), n: 3 },
];

export const FOREST_QUALITY = {
  low: { near: 30, mid: 90, far: 650, spacingNear: 6.5, spacingFar: 17, cell: [64, 128], under: 45, underStep: 2.2 },
  medium: { near: 40, mid: 120, far: 1000, spacingNear: 5.8, spacingFar: 14, cell: [96, 192], under: 60, underStep: 1.8 },
  high: { near: 55, mid: 150, far: 1400, spacingNear: 5.2, spacingFar: 12, cell: [128, 256], under: 75, underStep: 1.5 },
};

export class Forest {
  /**
   * terrain: { h(x,z), slope(x,z) }; rules: { blocked(x,z,r) → true where nothing may grow, density(x,z) → 0..1, height(x,z) far }
   */
  constructor(renderer, scene, terrain, rules, q = FOREST_QUALITY.high) {
    this.q = q; this.scene = scene;
    const leaves = paintLeaves(512), bark = paintBark();
    this.mat = treeMaterial(leaves, bark);
    this.depth = depthMaterial(leaves, bark);
    // ---- variants: full + light geometry, size
    this.variants = [];
    let seed = 11;
    for (const sp of SPECIES) for (let i = 0; i < sp.n; i++, seed += 7) {
      const full = sp.make(seed, 0), light = sp.make(seed, 1);
      this.variants.push({ species: sp.name, full, light, H: full.H, R: full.R, trunk: full.trunk });
    }
    this.under = [undergrowth(3, 'fern'), undergrowth(5, 'fern'), undergrowth(9, 'sasa')];
    this._bakeImpostors(renderer, leaves, bark);

    // ---- instances
    const mk = (geo, cast) => {
      const im = new THREE.InstancedMesh(geo, this.mat, 4096);
      im.customDepthMaterial = this.depth; im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; im.count = 0;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(im); return im;
    };
    for (const v of this.variants) { v.imFull = mk(v.full.geometry, true); v.imLight = mk(v.light.geometry, false); }
    this.underMeshes = this.under.map((u) => { const im = mk(u.geometry, false); return im; });

    this.trees = []; this.obstacles = [];
    this._place(terrain, rules);
    this._impostorMesh(scene);
    this._last = new THREE.Vector3(1e9, 0, 0);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._p = new THREE.Vector3(); this._c = new THREE.Color();
  }

  _place(T, rules) {
    const r = rng(2026), q = this.q, list = this.trees;
    const cx = q.centre?.x || 0, cz = q.centre?.z || 0;   // centre of the forest's rings (Broken Sky: the village)
    const choose = (x, z, y, sl, near) => {
      // altitude and slope decide the species; maples where the light reaches (edges of the path, the pond, clearings)
      const edge = rules.edge(x, z);
      const u = r();
      if (edge > 0.5 && y < 60) return u < 0.6 ? 'maple' : u < 0.85 ? 'beech' : 'cedar';
      if (y > 210) return u < 0.65 ? 'pine' : 'fir';
      if (y > 120) return u < 0.45 ? 'fir' : u < 0.8 ? 'cedar' : 'pine';
      if (sl > 0.3) return u < 0.5 ? 'pine' : 'cedar';
      return u < 0.55 ? 'cedar' : u < 0.75 ? 'beech' : u < 0.88 ? 'fir' : u < 0.95 ? 'maple' : 'pine';
    };
    const byName = {}; this.variants.forEach((v, i) => (byName[v.species] = byName[v.species] || []).push(i));
    const grid = (R0, R1, step) => {
      for (let gz = -R1; gz <= R1; gz += step) for (let gx = -R1; gx <= R1; gx += step) {
        const x = cx + gx + (r() - 0.5) * step * 0.9, z = cz + gz + (r() - 0.5) * step * 0.9, d = Math.hypot(x - cx, z - cz);
        if (d < R0 || d > R1) continue;
        const dens = rules.density(x, z);
        if (r() > dens) continue;
        const y = rules.height(x, z), sl = rules.slope(x, z);
        if (sl > 0.62 || y > 330 + (r() - 0.5) * 60) continue;
        const sp = choose(x, z, y, sl, d < 300), vs = byName[sp], vi = vs[(r() * vs.length) | 0], V = this.variants[vi];
        const scale = (0.78 + r() * 0.45) * (y > 200 ? 0.8 : 1);
        if (rules.blocked(x, z, V.trunk * scale + 0.6)) continue;
        list.push({ x, y: y - 0.15, z, s: scale, yaw: r() * Math.PI * 2, v: vi, tint: (r() - 0.5) * 0.14 });
        if (d < 175) this.obstacles.push({ x, z, r: V.trunk * scale + 0.15 });
      }
    };
    grid(0, 260, q.spacingNear);
    grid(260, q.far, q.spacingFar);
    // undergrowth: a fine grid near the dojo, only in the wood and on the shaded banks
    this.undergrowthSpots = [];
    for (let gz = -q.under; gz <= q.under; gz += q.underStep) for (let gx = -q.under; gx <= q.under; gx += q.underStep) {
      const x = cx + gx + (r() - 0.5) * q.underStep, z = cz + gz + (r() - 0.5) * q.underStep;
      if (Math.hypot(x - cx, z - cz) > q.under) continue;
      const dens = rules.density(x, z) * 0.85 + rules.edge(x, z) * 0.2;
      if (r() > dens * 0.75 || rules.blocked(x, z, 0.4) || rules.slope(x, z) > 0.4) continue;
      this.undergrowthSpots.push({ x, y: rules.height(x, z) - 0.05, z, s: 0.7 + r() * 0.7, yaw: r() * 6.28, k: r() < 0.6 ? (r() < 0.5 ? 0 : 1) : 2 });
    }
  }

  _bakeImpostors(renderer, leaves, bark) {
    const [cw, ch] = this.q.cell, F = 8, nV = this.variants.length;
    const rt = new THREE.WebGLRenderTarget(cw * F, ch * nV, { count: 2, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    const mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: BAKE_VS, fragmentShader: BAKE_FS, uniforms: { tLeaves: { value: leaves }, tBark: { value: bark } }, side: THREE.DoubleSide });
    const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, 0, 0.1, 200);
    const prev = renderer.getRenderTarget(), prevClear = renderer.getClearColor(new THREE.Color()), prevAlpha = renderer.getClearAlpha();
    renderer.setRenderTarget(rt);
    renderer.setClearColor(0x22301c, 0); renderer.clear();
    const sc = renderer.getScissorTest(); renderer.setScissorTest(true);
    this.varUniform = [];
    this.variants.forEach((v, row) => {
      const mesh = new THREE.Mesh(v.light.geometry, mat); scene.add(mesh);
      const R = v.R, H = v.H * 1.04;
      cam.left = -R; cam.right = R; cam.top = H; cam.bottom = 0; cam.updateProjectionMatrix();
      for (let f = 0; f < F; f++) {
        const a = f / F * Math.PI * 2;
        cam.position.set(Math.sin(a) * 100, 0, Math.cos(a) * 100); cam.lookAt(0, 0, 0); cam.position.y = 0; cam.updateMatrixWorld();
        renderer.setViewport(f * cw, row * ch, cw, ch); renderer.setScissor(f * cw, row * ch, cw, ch);
        renderer.render(scene, cam);
      }
      scene.remove(mesh);
      this.varUniform.push(new THREE.Vector4(R, H, row / nV, 1 / nV));
    });
    renderer.setScissorTest(sc); renderer.setRenderTarget(prev); renderer.setClearColor(prevClear, prevAlpha);
    renderer.setViewport(0, 0, renderer.domElement.width / renderer.getPixelRatio(), renderer.domElement.height / renderer.getPixelRatio());
    this.atlas = rt;
    mat.dispose();
    this._fitStrips(renderer, rt, cw, ch, F, nV);
  }

  /**
   * Cut each impostor into 8 horizontal bands that just hold the tree (idea from a Godot forest test after GTA 6's trees):
   * per row of the cell, the leftmost and rightmost covered texel over all 8 photographs, then the 8 row ranges that make
   * the smallest total area (dynamic programming). Fewer transparent pixels drawn for the same picture. ?strips=0: one card.
   */
  _fitStrips(renderer, rt, cw, ch, F, nV, K = 8) {
    this.strips = Array.from({ length: 128 }, () => new THREE.Vector4(0, 0, 0, 0));
    this.stripRatio = [];
    const off = new URLSearchParams(location.search).get('strips') === '0';
    const W = cw * F, px = off ? null : new Uint8Array(W * ch * nV * 4);
    if (px) renderer.readRenderTargetPixels(rt, 0, 0, W, ch * nV, px);
    const pad = 2;
    for (let v = 0; v < nV; v++) {
      if (off) { this.strips[v * 8].set(0, 1, 0, 1); this.stripRatio.push(1); continue; }
      const L = new Int32Array(ch).fill(cw), R = new Int32Array(ch).fill(-1);
      for (let y = 0; y < ch; y++) {
        const row = (v * ch + y) * W;
        for (let f = 0; f < F; f++) for (let x = 0; x < cw; x++) {
          if (px[(row + f * cw + x) * 4 + 3] > 4) { if (x < L[y]) L[y] = x; if (x > R[y]) R[y] = x; }
        }
      }
      // vertical padding: a row also holds what its neighbours hold (filtering reaches a texel or two)
      const L2 = Int32Array.from(L), R2 = Int32Array.from(R);
      for (let y = 0; y < ch; y++) for (let d = -pad; d <= pad; d++) { const k = y + d; if (k < 0 || k >= ch) continue; L2[y] = Math.min(L2[y], L[k]); R2[y] = Math.max(R2[y], R[k]); }
      // cost table, then dp[k][b] = best area covering rows 0..b with k bands
      const C = new Float64Array((ch + 1) * (ch + 1));
      for (let a = 0; a < ch; a++) { let lo = cw, hi = -1; for (let b = a + 1; b <= ch; b++) { if (L2[b - 1] < lo) lo = L2[b - 1]; if (R2[b - 1] > hi) hi = R2[b - 1]; C[a * (ch + 1) + b] = hi < lo ? 0 : (b - a) * (Math.min(cw - 1, hi + pad) - Math.max(0, lo - pad) + 1); } }
      const INF = 1e18, dp = Array.from({ length: K + 1 }, () => new Float64Array(ch + 1).fill(INF)), from = Array.from({ length: K + 1 }, () => new Int32Array(ch + 1));
      dp[0][0] = 0;
      for (let k = 1; k <= K; k++) for (let b = 1; b <= ch; b++) for (let a = k - 1; a < b; a++) {
        const c = dp[k - 1][a] + C[a * (ch + 1) + b];
        if (c < dp[k][b]) { dp[k][b] = c; from[k][b] = a; }
      }
      const bands = []; let b = ch;
      for (let k = K; k >= 1; k--) { const a = from[k][b]; bands.unshift([a, b]); b = a; }
      let area = 0;
      bands.forEach(([a, bb], i) => {
        let lo = cw, hi = -1; for (let y = a; y < bb; y++) { lo = Math.min(lo, L2[y]); hi = Math.max(hi, R2[y]); }
        if (hi < lo) { this.strips[v * 8 + i].set(0.5, 0.5, a / ch, bb / ch); return; }
        const x0 = Math.max(0, lo - pad), x1 = Math.min(cw, hi + pad + 1);
        this.strips[v * 8 + i].set(x0 / cw, x1 / cw, a / ch, bb / ch);
        area += (bb - a) * (x1 - x0);
      });
      this.stripRatio.push(area / (cw * ch));
    }
  }

  _impostorMesh(scene) {
    const n = this.trees.length;
    const g = new THREE.InstancedBufferGeometry();
    const pos = [], idx = [];
    for (let b = 0; b < 8; b++) { const o = b * 4; pos.push(0, 0, b, 1, 0, b, 1, 1, b, 0, 1, b); idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    this.impPos = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.impData = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aPos', this.impPos); g.setAttribute('aData', this.impData);
    g.instanceCount = 0;
    const vars = this.varUniform.concat(Array.from({ length: 16 - this.varUniform.length }, () => new THREE.Vector4()));
    this.impU = { tColor: { value: this.atlas.textures[0] }, tNormal: { value: this.atlas.textures[1] }, uVar: { value: vars }, uStrip: { value: this.strips }, uFrames: { value: 8 },
      uSunW: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uSkyUp: { value: new THREE.Color() }, uSkyDown: { value: new THREE.Color() } };
    const mat = new THREE.ShaderMaterial({ uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...ATMO.u, ...this.impU }, vertexShader: IMP_VS, fragmentShader: IMP_FS, fog: true, alphaToCoverage: true, side: THREE.DoubleSide });
    this.impostors = new THREE.Mesh(g, mat);
    this.impostors.frustumCulled = false;
    scene.add(this.impostors);
  }

  /** Light the impostors and the translucency like the rest of the scene. */
  setLight(sun, hemi, camera) {
    const dir = sun.userData.dir || sun.position.clone().sub(sun.target.position).normalize();
    this.impU.uSunW.value.copy(dir);
    this.impU.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
    this.impU.uSkyUp.value.copy(hemi.color).multiplyScalar(hemi.intensity / Math.PI);
    this.impU.uSkyDown.value.copy(hemi.groundColor).multiplyScalar(hemi.intensity / Math.PI);
    FOREST_U.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity / Math.PI);
    FOREST_U.uSunView.value.copy(dir).transformDirection(camera.matrixWorldInverse);
  }

  /** Sort the trees into near / light / impostor when the camera has moved a few metres. */
  update(camera, force = false) {
    const cp = camera.position;
    if (!force && cp.distanceToSquared(this._last) < 9) return;
    this._last.copy(cp);
    const q = this.q, near2 = q.near ** 2, mid2 = q.mid ** 2, far2 = q.far ** 2;
    for (const v of this.variants) { v.imFull.count = 0; v.imLight.count = 0; }
    let ni = 0;
    const P = this.impPos.array, D = this.impData.array, m = this._m, qq = this._q, s = this._s, p = this._p, up = V3(0, 1, 0), c = this._c;
    for (const t of this.trees) {
      const dx = t.x - cp.x, dz = t.z - cp.z, d2 = dx * dx + dz * dz;
      if (d2 > far2) continue;
      if (d2 < mid2) {
        const v = this.variants[t.v], im = d2 < near2 ? v.imFull : v.imLight;
        if (im.count >= 4096) continue;
        qq.setFromAxisAngle(up, t.yaw); m.compose(p.set(t.x, t.y, t.z), qq, s.set(t.s, t.s, t.s));
        im.setMatrixAt(im.count, m);
        im.setColorAt(im.count, c.setRGB(1 + t.tint, 1 + t.tint * 0.4, 1 - t.tint * 0.5));
        im.count++;
      } else {
        P[ni * 4] = t.x; P[ni * 4 + 1] = t.y; P[ni * 4 + 2] = t.z; P[ni * 4 + 3] = t.s;
        D[ni * 4] = t.yaw; D[ni * 4 + 1] = t.v; D[ni * 4 + 2] = t.tint; D[ni * 4 + 3] = 1;
        ni++;
      }
    }
    for (const v of this.variants) for (const im of [v.imFull, v.imLight]) { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }
    this.impostors.geometry.instanceCount = ni;
    this.impPos.needsUpdate = true; this.impData.needsUpdate = true;
    // undergrowth near the camera
    const ul = q.under ** 2;
    for (const im of this.underMeshes) im.count = 0;
    for (const u of this.undergrowthSpots) {
      const dx = u.x - cp.x, dz = u.z - cp.z;
      if (dx * dx + dz * dz > ul) continue;
      const im = this.underMeshes[u.k];
      if (im.count >= 4096) continue;
      qq.setFromAxisAngle(up, u.yaw); m.compose(p.set(u.x, u.y, u.z), qq, s.set(u.s, u.s, u.s));
      im.setMatrixAt(im.count, m); im.count++;
    }
    for (const im of this.underMeshes) im.instanceMatrix.needsUpdate = true;
    let cover = 0; for (let i = 0; i < ni; i++) cover += this.stripRatio[D[i * 4 + 1] | 0] * P[i * 4 + 3] * P[i * 4 + 3] * this.variants[D[i * 4 + 1] | 0].R * this.variants[D[i * 4 + 1] | 0].H;
    let full = 0; for (let i = 0; i < ni; i++) full += P[i * 4 + 3] * P[i * 4 + 3] * this.variants[D[i * 4 + 1] | 0].R * this.variants[D[i * 4 + 1] | 0].H;
    this.stats = { trees: this.trees.length, impostors: ni, stripArea: +(cover / Math.max(1e-9, full)).toFixed(3) };
  }
}
