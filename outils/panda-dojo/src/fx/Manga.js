import * as THREE from 'three';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/**
 * Manga style for the dojo, drawn live on the graphics card (28 November 2026).
 *
 * The PRINCIPLES are those of an inker, as written down by the aibrush manga mode (github.com/mikemil828/aibrushmanga,
 * AGPL-3.0: none of its code is used here, only its rules, rewritten for a real-time shader):
 *   - black ink on warm paper; black is kept for the few things that should hold the eye (the panda's black fur, the deepest shade);
 *   - one continuous outline round each figure, heavier than the inner lines (depth jumps = silhouette, normal folds = inner lines);
 *   - screentone: a dot grid fixed to the sheet (here: to the screen), at 45°, dots growing with darkness;
 *   - hatching: hand-length strokes with small gaps, layers adding directions only where the tone gets darker;
 *   - effects: speed / focus lines toward the action, a flash on impact, lettered sound effects, a ruled panel border.
 *
 * A normal + depth pre-pass (MeshNormalMaterial over the whole scene) gives the lines; the colour image gives the tones.
 */
const MangaShader = {
  uniforms: {
    tDiffuse: { value: null }, tNormal: { value: null }, tDepth: { value: null },
    uNear: { value: 0.1 }, uFar: { value: 3200 }, uRes: { value: new THREE.Vector2(1, 1) }, uDpr: { value: 1 },
    uTime: { value: 0 }, uFocus: { value: new THREE.Vector2(0.5, 0.55) }, uSpeed: { value: 0 }, uFlash: { value: 0 },
    uRed: { value: 0 }, uExposure: { value: 5.0 }, uColor: { value: 1 },
    uProjInv: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uWaterY: { value: -1e9 }, uPond: { value: new THREE.Vector3(0, 0, 0) },
    uSunUV: { value: new THREE.Vector2(-9, -9) }, uCamPos: { value: new THREE.Vector3() },
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    #include <packing>
    uniform sampler2D tDiffuse, tNormal, tDepth;
    uniform float uNear, uFar, uDpr, uTime, uSpeed, uFlash, uRed, uExposure, uColor;
    uniform vec2 uRes, uFocus, uSunUV;
    uniform mat4 uProjInv, uCamWorld; uniform float uWaterY; uniform vec3 uPond, uCamPos;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float viewZ(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
    vec3 nrm(vec2 uv){ return texture2D(tNormal, uv).xyz * 2.0 - 1.0; }
    // ink coverage of an anti-aliased band: d = distance to the line centre (px), w = half width (px)
    float band(float d, float w){ return 1.0 - smoothstep(w - 0.7, w + 0.7, d); }

    // hatching: hand-length strokes along direction a, spacing s px, broken by small gaps; wob = hand tremor
    float hatch(vec2 p, float a, float s, float w, float seed){
      vec2 dir = vec2(cos(a), sin(a)), nor = vec2(-dir.y, dir.x);
      float along = dot(p, dir), across = dot(p, nor);
      float row = floor(across / s);
      across += (vnoise(vec2(along * 0.035, row * 3.1 + seed)) - 0.5) * s * 0.35;   // tremor
      float d = abs(fract(across / s) - 0.5) * s;
      float len = 26.0 * uDpr + hash(vec2(row, seed)) * 30.0 * uDpr;                // a stroke is 26 to 56 px long
      float k = fract((along + hash(vec2(row + 7.0, seed)) * 97.0) / len);
      float gap = smoothstep(0.0, 0.06, k) * (1.0 - smoothstep(0.9, 0.96, k));       // small gaps between strokes
      float taper = 0.55 + 0.45 * sin(3.14159 * k);                                  // pressure: thin at both ends
      return band(d, w * taper) * gap;
    }

    void main(){
      vec2 px = vUv * uRes, e = vec2(1.0) / uRes;
      // the colour image is read a little blurred: a tone covers a shape, it does not copy every texture speck
      vec3 hdr = texture2D(tDiffuse, vUv).rgb * 0.2;
      for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398; vec2 o = vec2(cos(a), sin(a)) * (i % 2 == 0 ? 3.5 : 2.0) * uDpr * e; hdr += texture2D(tDiffuse, vUv + o).rgb * 0.1; }
      // the colour image only says how dark a place is: a soft film curve, brightened (dusk would read all black)
      vec3 c = 1.0 - exp(-hdr * uExposure);
      float L = dot(c, vec3(0.2126, 0.7152, 0.0722));
      L = pow(L, 0.72);
      float z = viewZ(vUv);
      float far = smoothstep(60.0, 200.0, z);
      bool sky = texture2D(tDepth, vUv).x > 0.99999;

      // ---------------- lines: depth jumps (silhouettes) and normal folds (inner lines)
      float ink = 0.0;
      float r1 = 1.0 * uDpr;
      float dz = 0.0, dn = 0.0;
      vec3 n0 = nrm(vUv);
      for (int i = 0; i < 4; i++) {
        vec2 o = (i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1)) * r1 * e;
        float zn = viewZ(vUv + o);
        dz = max(dz, (zn - z) / max(z, 0.1));                 // only the near side of a jump is inked: one line, not two
        dn = max(dn, 1.0 - dot(n0, nrm(vUv + o)));
      }
      float silhouette = smoothstep(0.035, 0.09, dz);
      // the outline is heavier: look again at twice the distance for a big jump
      float dz2 = 0.0;
      for (int i = 0; i < 4; i++) {
        vec2 o = (i == 0 ? vec2(1.4, 1.4) : i == 1 ? vec2(-1.4, 1.4) : i == 2 ? vec2(1.4, -1.4) : vec2(-1.4, -1.4)) * r1 * e;
        dz2 = max(dz2, (viewZ(vUv + o) - z) / max(z, 0.1));
      }
      silhouette = max(silhouette, smoothstep(0.25, 0.6, dz2) * (1.0 - far));
      float inner = smoothstep(0.32, 0.6, dn) * (1.0 - smoothstep(25.0, 70.0, z)) * 0.85;
      ink = max(silhouette * (1.0 - far * 0.6), inner);
      if (sky) ink = 0.0;

      // ---------------- water: the paddies of the example read as still water because they get their OWN screen,
      // horizontal line tone; here the pond is found by casting the pixel's ray onto the water plane (the pre-pass has no water)
      vec4 ndc = vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
      vec4 vp = uProjInv * ndc; vec3 rd = normalize((uCamWorld * vec4(vp.xyz / vp.w, 0.0)).xyz);
      vec3 ro = uCamPos;
      float tw = (uWaterY - ro.y) / rd.y;
      vec3 hit = ro + rd * tw;
      bool isWater = rd.y < 0.0 && tw > 0.0 && tw < z / max(1e-3, dot(rd, (uCamWorld * vec4(0.0, 0.0, -1.0, 0.0)).xyz)) && length(hit.xz - uPond.xy) < uPond.z;

      // ---------------- tones from darkness: paper, dots, hatching, solid black
      float D = 1.0 - L;
      // dot screentone, 45°, fixed to the sheet (a fine screen, as the example's 60 lpi)
      // the 45° lattice lands on whole pixels ((n, n) steps): an unsnapped screen beats against the pixel grid into moiré bands
      float cell = max(3.0, floor(3.0 * uDpr + 0.5)) * 1.41421356;
      vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * px / cell;
      vec2 f = fract(q) - 0.5;
      // flat screens, as a tone artist lays them: paper, light, mid, dark, then black (few levels, crisp edges between them)
      float level = 0.13 * smoothstep(0.33, 0.35, D) + 0.15 * smoothstep(0.52, 0.54, D) + 0.17 * smoothstep(0.68, 0.70, D);
      float rad = sqrt(level / 3.14159) * 1.02;
      float dots = 1.0 - smoothstep(rad - 0.06, rad + 0.06, length(f));
      dots *= step(0.02, level);
      // hatching only in the darkest shade (the example hatches a few lines of its darkest forest), solid black for the
      // few things that hold the eye: dark silhouettes (trees, the panda's fur) close by
      float s = max(4.0, floor(4.0 * uDpr + 0.5)) * 1.41421356, w = 0.5 * uDpr;
      float h1 = hatch(px, 0.785, s, w, 1.0) * 0.0;   // (no hatching: the example keeps it to a few lines, our flat screens and blacks read better)
      float near = 1.0 - smoothstep(18.0, 40.0, z);
      // dark things in front of the mist are black silhouettes (the example's pines and house walls); far ones stay tone
      float black = smoothstep(mix(0.79, 0.74, near), mix(0.83, 0.78, near), D) * (1.0 - far);
      float tone = max(dots, max(h1, black));
      // distance and mist: far ranges in flat, lighter tones that fade toward paper (mountains of the example)
      float mist = smoothstep(40.0, 900.0, z);
      tone = mix(tone, dots * 0.92, far) * (1.0 - mist * 0.55);
      // the sky: a dot gradient, darkest at the top, opening to paper around the sun; the sun itself bare paper with a hairline
      if (sky) {
        float g = clamp(0.32 - 0.3 * (1.0 - vUv.y) * 1.6, 0.03, 0.32);
        float dsun = length((vUv - uSunUV) * vec2(uRes.x / uRes.y, 1.0));
        g *= pow(clamp((dsun - 0.05) / 0.4, 0.0, 1.0), 0.7);
        float lvl = clamp(g + smoothstep(0.55, 0.75, D) * 0.14, 0.0, 0.45);       // clouds one step darker
        float rs = sqrt(lvl / 3.14159) * 1.02;
        tone = (1.0 - smoothstep(rs - 0.06, rs + 0.06, length(f))) * step(0.01, lvl);
        ink = max(ink, band(abs(dsun - 0.045) * uRes.y, 0.45 * uDpr) * step(-9.0, uSunUV.x));
      }
      // water: horizontal line tone by the reflected light, the brightest glints scraped to paper
      if (isWater) {
        float lw = max(3.0, floor(3.0 * uDpr + 0.5));
        float lvlW = 0.25 * smoothstep(0.3, 0.32, D) + 0.2 * smoothstep(0.5, 0.52, D) + 0.2 * smoothstep(0.68, 0.7, D);
        float ly = abs(fract(px.y / lw) - 0.5) * lw;
        tone = band(ly, lvlW * lw * 0.5) * (1.0 - smoothstep(0.82, 0.92, L)) * (1.0 - mist * 0.4);
        ink *= 0.5;
      }
      // black clothes and fur: their folds are drawn in WHITE lines (the walker's haori in the example)
      float onBlack = black * (1.0 - far);
      float whiteFold = onBlack * smoothstep(0.25, 0.5, dn) * (1.0 - silhouette);

      // ---------------- effects: focus / speed lines toward the action, flash
      vec2 rel = (vUv - uFocus) * vec2(uRes.x / uRes.y, 1.0);
      float ang = atan(rel.y, rel.x), rr = length(rel);
      float rays = 180.0, id = floor((ang + 3.14159) / 6.28318 * rays);
      float pick = step(0.45, hash(vec2(id, floor(uTime * 12.0))));              // redrawn on twos: 12 drawings a second
      float centre = mix(0.62, 0.3, uFlash);
      float ray = band(abs(fract((ang + 3.14159) / 6.28318 * rays) - 0.5) * 6.28318 / rays * rr * uRes.y, (0.5 + 1.6 * smoothstep(centre, 1.1, rr)) * uDpr);
      float lines = ray * pick * smoothstep(centre, centre + 0.25, rr + hash(vec2(id, 3.0)) * 0.12) * max(uSpeed, uFlash);
      tone = max(tone * (1.0 - uFlash * 0.85), lines);

      float cover = max(ink, tone);
      cover = mix(cover, 0.0, whiteFold);
      // paper with a little tooth; ink is not quite black
      vec3 paper = vec3(0.953, 0.933, 0.886) * (0.97 + 0.03 * vnoise(px * 0.45));
      vec3 inkCol = vec3(0.07, 0.06, 0.065);
      // one spot colour (the torii, the pavilion, lacquer): printed as a flat red under the ink
      float red = uRed * smoothstep(0.35, 0.6, c.r - max(c.g, c.b)) * smoothstep(0.08, 0.2, c.r) * (1.0 - far);
      paper = mix(paper, vec3(0.86, 0.2, 0.16), red * 0.85);
      vec3 col = mix(paper, inkCol, cover * (1.0 - red * 0.6));
      // colour edition (the owner's reference is a colour illustration): flat colours laid under the ink, as a colour manga page.
      // The hue comes from the scene, white-balanced against the dusk light so grass stays green and lacquer red; the value is
      // flattened into a few steps; the screentone is printed in a darker shade of the same colour; lines and solid blacks stay ink.
      if (uColor > 0.5) {
        vec3 wb = c / vec3(1.0, 0.9, 0.8);
        float mx = max(wb.r, max(wb.g, wb.b));
        vec3 hue = wb / max(mx, 1e-3);
        float g0 = dot(hue, vec3(0.3333));
        hue = clamp(mix(vec3(g0), hue, 1.1), 0.0, 1.0);
        // dusk shadows are blue-lit: printed violet they look wrong; pull magenta back toward a cool grey-green
        float mag = max(0.0, min(hue.r, hue.b) - hue.g);
        hue.g += mag * 0.85; hue.r -= mag * 0.25;
        float Lc = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float v = 0.62 + 0.38 * smoothstep(0.08, 0.45, pow(Lc, 0.72));   // flats stay light: the dots carry the shade
        if (sky) {
          vec3 top = vec3(0.34, 0.5, 0.78), low = vec3(0.98, 0.78, 0.55);
          hue = mix(low, top, smoothstep(0.35, 1.0, vUv.y));
          v = 1.0;
        }
        if (isWater) { hue = mix(hue, vec3(0.42, 0.62, 0.72), 0.6); }
        vec3 flatC = paper * mix(vec3(1.0), hue, mix(0.5, 0.3, mist)) * v;
        vec3 shade = flatC * vec3(0.42, 0.42, 0.5);
        float blk = (sky || isWater) ? 0.0 : black * (1.0 - far) * (1.0 - mist * 0.55);
        float dotOnly = clamp(tone - blk, 0.0, 1.0);
        col = mix(flatC, shade, dotOnly * (1.0 - whiteFold));
        col = mix(col, inkCol, max(ink, max(blk, lines)) * (1.0 - whiteFold));
      }
      // the panel: a ruled border inside a white gutter
      vec2 bpx = min(px, uRes - px);
      float gut = 10.0 * uDpr, bw = 2.6 * uDpr;
      float edgeD = min(bpx.x, bpx.y);
      col = mix(col, vec3(0.953, 0.933, 0.886), 1.0 - smoothstep(gut - 0.5, gut + 0.5, edgeD));
      col = mix(col, inkCol, band(abs(edgeD - gut - bw * 0.5), bw * 0.5));
      // the output pass only encodes sRGB: write linear values
      gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
    }`,
};

const WORDS = {
  light: ['バシッ', 'ビシッ', 'パシッ'], heavy: ['ドンッ', 'ズバッ', 'ガツッ'], slam: ['ドゴォン!!', 'ズドン!!'],
  jump: ['シュッ', 'ヒュッ'], land: ['ドッ', 'ズン'], spin: ['ブォン', 'ザンッ'],
};

export class Manga {
  constructor(renderer, scene, camera, hide = []) {
    this.renderer = renderer; this.scene = scene; this.camera = camera; this.hide = hide;
    this.enabled = false;
    this.normalMat = new THREE.MeshNormalMaterial();
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    this.rt = new THREE.WebGLRenderTarget(size.x, size.y, { depthTexture: new THREE.DepthTexture(size.x, size.y), type: THREE.UnsignedByteType });
    this.pass = new ShaderPass(MangaShader);
    this.pass.uniforms.tNormal.value = this.rt.texture;
    this.pass.uniforms.tDepth.value = this.rt.depthTexture;
    this.pass.enabled = false;
    this.speed = 0; this.flash = 0; this._v = new THREE.Vector3();
    // lettered sound effects (DOM, above the canvas)
    this.layer = document.createElement('div');
    this.layer.className = 'manga-sfx';
    document.body.appendChild(this.layer);
    this.n = 0;
  }
  setSize(w, h, pr) {
    this.rt.setSize(Math.round(w * pr), Math.round(h * pr));
    this.pass.uniforms.uRes.value.set(Math.round(w * pr), Math.round(h * pr));
    this.pass.uniforms.uDpr.value = pr;
  }
  set(on) {
    this.enabled = on; this.pass.enabled = on;
    document.body.classList.toggle('manga', on);
  }
  /** Normal + depth of the whole scene, before the colour pass (shadow maps are not redrawn for it). */
  prepass() {
    if (!this.enabled) return;
    const r = this.renderer, s = this.scene, au = r.shadowMap.autoUpdate;
    const vis = this.hide.map((o) => o.visible);
    this.hide.forEach((o) => { o.visible = false; });
    r.shadowMap.autoUpdate = false;
    s.overrideMaterial = this.normalMat;
    r.setRenderTarget(this.rt); r.clear(); r.render(s, this.camera);
    r.setRenderTarget(null);
    s.overrideMaterial = null;
    r.shadowMap.autoUpdate = au;
    this.hide.forEach((o, i) => { o.visible = vis[i]; });
  }
  /** Per frame: where the action is on screen, how fast, the time (lines are redrawn on twos). */
  update(realDt, time, focus, speedFrac) {
    const u = this.pass.uniforms;
    u.uTime.value = time; u.uNear.value = this.camera.near; u.uFar.value = this.camera.far;
    u.uProjInv.value.copy(this.camera.projectionMatrixInverse); u.uCamPos.value.copy(this.camera.position); u.uCamWorld.value.copy(this.camera.matrixWorld);
    if (this.sunDir) { this._v.copy(this.sunDir).multiplyScalar(2000).add(this.camera.position).project(this.camera);
      u.uSunUV.value.set(this._v.z < 1 ? this._v.x * 0.5 + 0.5 : -99, this._v.z < 1 ? this._v.y * 0.5 + 0.5 : -99); }
    this._v.copy(focus).project(this.camera);
    u.uFocus.value.set(this._v.x * 0.5 + 0.5, this._v.y * 0.5 + 0.5);
    this.speed += (speedFrac - this.speed) * Math.min(1, realDt * 6);
    u.uSpeed.value = this.speed;
    this.flash = Math.max(0, this.flash - realDt * 4.5);
    u.uFlash.value = this.flash;
  }
  impact(a) { this.flash = Math.min(1, this.flash + a); }
  /** A lettered sound effect at a world point: black letters with a white edge, popped in at an angle, gone in 0.7 s. */
  word(kind, at, size = 1) {
    if (!this.enabled) return;
    const list = WORDS[kind] || WORDS.light, txt = list[(this.n++) % list.length];
    this._v.copy(at).project(this.camera);
    if (this._v.z > 1) return;
    const el = document.createElement('div');
    el.className = 'manga-word';
    el.textContent = txt;
    el.style.left = `${(this._v.x * 0.5 + 0.5) * 100}%`;
    el.style.top = `${(-this._v.y * 0.5 + 0.5) * 100}%`;
    el.style.setProperty('--rot', `${(Math.random() - 0.5) * 24}deg`);
    el.style.setProperty('--size', `${(34 + 26 * size).toFixed(0)}px`);
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 750);
  }
}
