import * as THREE from 'three';
import { Terrain, ARENA_R as AR, PLATEAU_R, WALK_R, WATER_Y, POND, height as terrainHeight, pathDist } from './Terrain.js';
import { Forest, FOREST_QUALITY } from '../env/Forest.js';
import { Pond } from '../env/Pond.js';
import { paintGround } from './TexGen.js';
import { Grass } from './Grass.js';
import { Water } from './Water.js';
import { Scatter } from './Scatter.js';
import { installAtmosphere, ATMO } from '../env/Atmosphere.js';
import { Weather } from '../env/Weather.js';

export const SUN_DIR = new THREE.Vector3(-0.42, 0.2, 0.88).normalize();
const ARENA_R = AR;
const GATE_HALF = 2.5;   // half the width of the way out, under the torii (+z)

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/**
 * Dusk courtyard on a plateau, and the valley around it: sky dome, lights, stone arena, lanterns, torii, petals, dummies,
 * then the terrain (Terrain.js), grass, pond, pines, boulders, path lanterns and pavilion. The panda leaves the arena under the torii.
 */
export class World {
  /** Paints the ground materials in workers first (async), then builds everything. */
  static async build(scene, renderer, preset) {
    const groundTex = await paintGround(renderer, preset.texSize);
    return new World(scene, renderer, preset, groundTex);
  }

  constructor(scene, renderer, preset, groundTex) {
    this.scene = scene;
    this.renderer = renderer;
    this._focus = new THREE.Vector3();
    this.time = 0;
    this.preset = preset;
    this.forest = !!preset.forest;
    if (this.forest) installAtmosphere();

    // ---------- sky ----------
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { sunDir: { value: SUN_DIR }, time: { value: 0 } },
      vertexShader: /* glsl */`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: /* glsl */`
        varying vec3 vDir; uniform vec3 sunDir; uniform float time;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
        float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.03; a*=0.5; } return s; }
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.2, 1.0);
          vec3 zenith = vec3(0.045, 0.07, 0.19);
          vec3 mid = vec3(0.33, 0.2, 0.36);
          vec3 horizon = vec3(1.0, 0.44, 0.18);
          vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
          col = mix(col, zenith, smoothstep(0.12, 0.75, h));
          float sd = max(dot(d, normalize(sunDir)), 0.0);
          col += vec3(1.6, 0.62, 0.22) * pow(sd, 8.0) * 0.3;
          col += vec3(1.5, 0.8, 0.35) * pow(sd, 140.0);
          col += vec3(9.0, 5.5, 2.6) * smoothstep(0.9993, 0.99975, sd);
          // high cirrus catching the last light
          vec2 uv = d.xz / (abs(d.y) + 0.22);
          float c = fbm(uv * vec2(1.1, 2.6) + vec2(time * 0.004, 0.0));
          c = smoothstep(0.52, 0.86, c) * smoothstep(0.02, 0.3, h);
          vec3 cloudCol = mix(vec3(0.5, 0.2, 0.3), vec3(1.9, 0.82, 0.4), pow(sd, 2.0) * 0.8 + 0.12);
          col = mix(col, cloudCol, c * 0.55);
          // first stars
          vec2 sp = d.xz / (d.y + 0.6) * 90.0;
          float st = step(0.9965, hash(floor(sp))) * smoothstep(0.35, 0.8, h);
          col += vec3(0.8, 0.85, 1.0) * st * 0.7;
          col = mix(col, vec3(0.12, 0.085, 0.11), smoothstep(0.0, -0.08, d.y));
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.skyMat = skyMat;
    if (!this.forest) {
      const sky = new THREE.Mesh(new THREE.SphereGeometry(2800, 48, 24), skyMat);
      sky.frustumCulled = false;
      scene.add(sky);
      // image-based lighting baked from the same sky, so armour reflections match the scene
      const envScene = new THREE.Scene();
      envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat));
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(envScene, 0.02).texture;
      scene.environmentIntensity = 0.85;
      pmrem.dispose();
    }
    scene.fog = new THREE.FogExp2(0x6b4650, preset.fog);

    // ---------- lights ----------
    const sun = new THREE.DirectionalLight(0xffb070, 4.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(preset.shadow, preset.shadow);
    const sc = sun.shadow.camera;
    sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 80;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 5;
    scene.add(sun, sun.target);
    this.sun = sun;
    this.hemi = new THREE.HemisphereLight(0x7d8fe0, 0x4a2f24, 1.15);
    scene.add(this.hemi);
    if (!this.forest) {
      const rim = new THREE.DirectionalLight(0x8aa0ff, 1.5);
      rim.position.set(5, 6, -8);
      scene.add(rim);
    } else {
      this.weather = new Weather(renderer, scene, { quality: preset.sky, sun, hemi: this.hemi, hour: preset.hour ?? 17.4, weather: preset.weather || 'clair' });
      scene.environmentIntensity = 1.0;
    }

    this._ground(renderer);
    this._props();
    this._petals();

    // ---------- the valley ----------
    if (this.forest) {
      preset.forestDensity = forestDensity;
      preset.trees = 0;   // Scatter's old pines give way to the forest
      sun.shadow.camera.left = sun.shadow.camera.bottom = -18; sun.shadow.camera.right = sun.shadow.camera.top = 18;
      sun.shadow.camera.far = 120; sun.shadow.camera.updateProjectionMatrix();
    }
    this.terrain = new Terrain(renderer, groundTex, preset);
    scene.add(this.terrain.group);
    this.grass = new Grass(this.terrain, preset, SUN_DIR);
    scene.add(this.grass.mesh);
    this.water = this.forest
      ? new Pond(this.terrain, { x: POND.x, z: POND.z, r: POND.r, y: WATER_Y }, { reflect: preset.name !== 'low', scale: preset.name === 'high' ? 0.5 : 0.35 })
      : new Water(this.terrain, SUN_DIR);
    scene.add(this.water.mesh);
    this.scatter = new Scatter(scene, this.terrain, preset);
    if (this.forest) {
      const T = this.terrain, obs = this.scatter.obstacles;
      const rules = {
        density: forestDensity, edge: forestEdge,
        height: (x, z) => (Math.abs(x) < 199 && Math.abs(z) < 199 ? T.h(x, z) : terrainHeight(x, z)),
        slope: (x, z) => T.slope(x, z),
        blocked: (x, z, rad) => {
          const r = Math.hypot(x, z);
          if (r < PLATEAU_R + 3 + rad) return true;
          if (r < 200 && pathDist(x, z)[0] < 2.6 + rad) return true;
          if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 1.5 + rad) return true;
          if (r < 200) for (const o of obs) if (Math.abs(o.x - x) < 6 && Math.abs(o.z - z) < 6 && Math.hypot(o.x - x, o.z - z) < o.r + rad + 0.3) return true;
          return false;
        },
      };
      this.forestMesh = new Forest(renderer, scene, T, rules, FOREST_QUALITY[preset.name || 'high']);
      this.scatter.obstacles.push(...this.forestMesh.obstacles);
    }
    this.sunDir = SUN_DIR; this.waterY = WATER_Y; this.pond = POND;
    this._prev = new THREE.Vector3();
    // the torii's feet stand outside the curb: obstacles too
    for (const sx of [-1, 1]) this.scatter.obstacles.push({ x: sx * 3.5, z: ARENA_R + 1.2, r: 0.55 });

    this.dummies = [
      new Dummy(scene, 0, 7.5), new Dummy(scene, -5.2, 4.8), new Dummy(scene, 5.2, 4.8),
    ];
  }

  _ground(renderer) {
    const S = 2048, m = (2 * ARENA_R) / S; // metres per pixel
    const r = rng(7);
    const col = document.createElement('canvas'); col.width = col.height = S;
    const bump = document.createElement('canvas'); bump.width = bump.height = S;
    const c = col.getContext('2d'), b = bump.getContext('2d');
    c.fillStyle = '#6f675f'; c.fillRect(0, 0, S, S);
    b.fillStyle = '#808080'; b.fillRect(0, 0, S, S);
    // running-bond stone slabs
    const tw = 1.5 / m, th = 0.75 / m;
    for (let y = 0, row = 0; y < S; y += th, row++) {
      for (let x = -(row % 2) * tw * 0.5; x < S; x += tw) {
        const v = 0.78 + r() * 0.34, warm = r() * 14;
        c.fillStyle = `rgb(${(108 * v + warm) | 0},${(101 * v + warm * 0.5) | 0},${(95 * v) | 0})`;
        c.fillRect(x + 2, y + 2, tw - 4, th - 4);
        const g = (118 + r() * 26) | 0;
        b.fillStyle = `rgb(${g},${g},${g})`;
        b.fillRect(x + 3, y + 3, tw - 6, th - 6);
      }
    }
    // grime / speckle
    for (let i = 0; i < 26000; i++) {
      const x = r() * S, y = r() * S, a = r() * 0.1, s = 1 + r() * 3;
      c.fillStyle = r() > 0.5 ? `rgba(20,16,14,${a})` : `rgba(210,200,185,${a * 0.7})`;
      c.fillRect(x, y, s, s);
      b.fillStyle = `rgba(${r() > 0.5 ? 40 : 200},${128},${128},${a})`; b.fillRect(x, y, s, s);
    }
    for (let i = 0; i < 90; i++) {
      const x = r() * S, y = r() * S, rad = 40 + r() * 190;
      const g = c.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, `rgba(30,24,22,${0.1 + r() * 0.14})`); g.addColorStop(1, 'rgba(30,24,22,0)');
      c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // inlaid rings + paw emblem
    const cx = S / 2;
    const ring = (rad, w, style, bs) => {
      c.strokeStyle = style; c.lineWidth = w; c.beginPath(); c.arc(cx, cx, rad, 0, Math.PI * 2); c.stroke();
      b.strokeStyle = bs; b.lineWidth = w; b.beginPath(); b.arc(cx, cx, rad, 0, Math.PI * 2); b.stroke();
    };
    ring(9.5 / m, 0.34 / m, 'rgba(38,28,26,0.85)', '#5a5a5a');
    ring(9.5 / m, 0.07 / m, 'rgba(196,128,72,0.9)', '#a0a0a0');
    ring(3.1 / m, 0.2 / m, 'rgba(38,28,26,0.8)', '#5a5a5a');
    ring(3.1 / m, 0.05 / m, 'rgba(196,128,72,0.9)', '#a0a0a0');
    c.fillStyle = 'rgba(34,24,22,0.82)'; b.fillStyle = '#606060';
    const blob = (x, y, rx, ry) => { for (const k of [c, b]) { k.beginPath(); k.ellipse(cx + x / m, cx + y / m, rx / m, ry / m, 0, 0, Math.PI * 2); k.fill(); } };
    blob(0, 0.35, 1.0, 0.82);
    blob(-1.05, -0.62, 0.36, 0.48); blob(-0.36, -1.08, 0.38, 0.5); blob(0.36, -1.08, 0.38, 0.5); blob(1.05, -0.62, 0.36, 0.48);

    const mk = (cv, srgb) => {
      const t = new THREE.CanvasTexture(cv);
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    const mat = new THREE.MeshStandardMaterial({ map: mk(col, true), bumpMap: mk(bump, false), bumpScale: 1.6, roughness: 0.82, metalness: 0.0 });
    if (this.forest) {
      // rain darkens the flagstones and makes them shine
      mat.onBeforeCompile = (sh) => {
        Object.assign(sh.uniforms, ATMO.u);
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.22, uWet);')
          .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= 1.0 - 0.38 * uWet;');
      };
      mat.customProgramCacheKey = () => 'arena-wet';
    }
    const arena = new THREE.Mesh(new THREE.CircleGeometry(ARENA_R, 96), mat);
    arena.rotation.x = -Math.PI / 2; arena.receiveShadow = true;
    this.scene.add(arena);

    const gap = GATE_HALF / ARENA_R + 0.02;   // the way out under the torii
    const curb = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_R + 0.45, ARENA_R + 0.6, 0.36, 96, 1, true, gap, Math.PI * 2 - 2 * gap),
      new THREE.MeshStandardMaterial({ color: 0x4d4541, roughness: 0.9, side: THREE.DoubleSide }),
    );
    curb.position.y = 0.0; curb.receiveShadow = true; curb.castShadow = true;
    const curbTop = new THREE.Mesh(new THREE.RingGeometry(ARENA_R, ARENA_R + 0.45, 96, 1, Math.PI * 1.5 + gap, Math.PI * 2 - 2 * gap), new THREE.MeshStandardMaterial({ color: 0x5a514b, roughness: 0.85 }));
    curbTop.rotation.x = -Math.PI / 2; curbTop.position.y = 0.18; curbTop.receiveShadow = true;
    this.scene.add(curb, curbTop);

  }

  _props() {
    const wood = new THREE.MeshStandardMaterial({ color: 0x3a2318, roughness: 0.75 });
    const red = new THREE.MeshStandardMaterial({ color: 0x8e1f18, roughness: 0.55 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x18110f, roughness: 0.6 });
    const paper = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xff8a36, emissiveIntensity: 3.2, roughness: 0.9 });
    this.lanternMat = paper;
    this.lanternLights = [];
    const N = 10;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + Math.PI / N;
      if (Math.abs(wrap(a)) < 0.4) continue; // leave the gate side open
      const g = new THREE.Group();
      g.position.set(Math.sin(a) * (ARENA_R + 0.2), 0, Math.cos(a) * (ARENA_R + 0.2));
      g.rotation.y = a;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.4, 10), wood);
      post.position.y = 1.7; post.castShadow = true;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.0), wood);
      arm.position.set(0, 3.25, -0.4);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.2, 6), dark);
      cap.position.set(0, 2.93, -0.8);
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.5, 6), paper);
      lamp.position.set(0, 2.58, -0.8);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 6), dark);
      base.position.set(0, 2.31, -0.8);
      g.add(post, arm, cap, lamp, base);
      this.scene.add(g);
      if (i % 2 === 0) {
        const pl = new THREE.PointLight(0xff9a48, 26, 15, 1.8);
        pl.position.set(Math.sin(a) * (ARENA_R - 0.6), 2.5, Math.cos(a) * (ARENA_R - 0.6));
        this.scene.add(pl); this.lanternLights.push(pl);
      }
    }
    // torii gate
    const gate = new THREE.Group();
    gate.position.set(0, 0, ARENA_R + 1.2);
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 7, 16), red);
      p.position.set(sx * 3.4, 3.5, 0); p.rotation.z = -sx * 0.035; p.castShadow = true;
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.6, 16), dark);
      foot.position.set(sx * 3.5, 0.3, 0);
      gate.add(p, foot);
    }
    const beam1 = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.42, 0.6), red); beam1.position.y = 7.0;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.26, 0.9), dark); roof.position.y = 7.36;
    const beam2 = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.34, 0.42), red); beam2.position.y = 5.7;
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.95, 0.3), dark); tab.position.y = 6.35;
    for (const o of [beam1, roof, beam2]) o.castShadow = true;
    gate.add(beam1, roof, beam2, tab);
    this.scene.add(gate);
  }

  _petals() {
    const N = 260, r = rng(11);
    const geo = new THREE.PlaneGeometry(0.075, 0.05);
    const mat = new THREE.MeshStandardMaterial({ color: 0xffb7c8, emissive: 0xff7a96, emissiveIntensity: 0.35, side: THREE.DoubleSide, roughness: 0.8 });
    const mesh = new THREE.InstancedMesh(geo, mat, N);
    mesh.frustumCulled = false;
    this.petals = { mesh, data: [] };
    for (let i = 0; i < N; i++) this.petals.data.push({ x: (r() - 0.5) * 44, y: r() * 12, z: (r() - 0.5) * 44, p: r() * 6.28, s: 0.5 + r(), w: 0.6 + r() * 0.8 });
    this.scene.add(mesh);
    this._m = new THREE.Matrix4(); this._e = new THREE.Euler(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(1, 1, 1); this._p = new THREE.Vector3();
  }

  update(dt, realDt, focus) {
    this.time += realDt;
    this.skyMat.uniforms.time.value = this.time;
    let glow = 1;
    if (this.weather) {
      // the weather moves the sun, the lights and the exposure; lanterns matter more as the light goes
      this.weather.bolt.camPos = this.camera ? this.camera.position : focus;
      this.weather.rainCenter = this.camera ? this.camera.position : null;
      this.weather.update(realDt, this._focus.set(focus.x, 0, focus.z));
      this.renderer.toneMappingExposure = this.weather.exposure * (this.exposureBias ?? 1);
      glow = 0.25 + 0.75 * Math.max(this.weather.cur.cov * 0.6, ATMO_NIGHT());
      if (this.forestMesh && this.camera) { this.forestMesh.setLight(this.sun, this.hemi, this.camera); this.forestMesh.update(this.camera); }
      if (this.water.setSun) this.water.setSun(this.sun);
      // the grass has its own small lighting: give it this sky's sun and sky light
      const gu = this.grass.uniforms, sd = this.sun.userData.dir;
      if (sd) gu.uSun.value.copy(sd);
      gu.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity / Math.PI * 1.3);
      gu.uSky.value.copy(this.hemi.color).multiplyScalar(this.hemi.intensity / Math.PI);
    } else {
      // shadow frustum follows the player
      this.sun.target.position.set(focus.x, 0, focus.z);
      this.sun.position.copy(this.sun.target.position).addScaledVector(SUN_DIR, 40);
    }
    // lantern flicker
    const f = 0.92 + 0.08 * Math.sin(this.time * 9.0) * Math.sin(this.time * 5.3 + 1.0);
    this.lanternMat.emissiveIntensity = 3.2 * f * glow;
    this.lanternLights.forEach((l, i) => { l.intensity = 26 * glow * (0.9 + 0.1 * Math.sin(this.time * 7 + i * 2.1)); });
    // petals drift
    const P = this.petals, t = this.time;
    for (let i = 0; i < P.data.length; i++) {
      const d = P.data[i];
      d.y -= dt * 0.42 * d.w; d.x += dt * (0.55 + 0.3 * Math.sin(t * 0.7 + d.p)); d.z += dt * 0.22 * Math.cos(t * 0.5 + d.p);
      if (d.y < 0.02) { d.y = 9 + (i % 7); d.x = focus.x + ((i * 37) % 44) - 26; d.z = focus.z + ((i * 53) % 44) - 22; }
      this._e.set(t * d.s + d.p, t * 0.7 * d.s, Math.sin(t * 1.3 + d.p) * 1.2);
      this._q.setFromEuler(this._e);
      this._p.set(d.x + Math.sin(t * 1.1 + d.p) * 0.35, d.y, d.z);
      this._m.compose(this._p, this._q, this._s);
      P.mesh.setMatrixAt(i, this._m);
    }
    P.mesh.instanceMatrix.needsUpdate = true;
    for (const d of this.dummies) d.update(dt);
    this.grass.update(this.time, focus, focus);
    this.water.update(this.time);
    this.scatter.glowMat.emissiveIntensity = 2.6 * f * glow;
  }

  /** Where the feet rest: the arena floor, a raised deck, or the valley. */
  groundAt(x, z) {
    if (Math.hypot(x, z) < ARENA_R + 0.35) return 0;
    return Math.max(this.terrain.h(x, z), this.scatter.deckAt(x, z));
  }

  /** May the panda stand here? (inside the walk radius, not in the pond, not on steep rock) */
  walkable(x, z) {
    const r = Math.hypot(x, z);
    if (r > WALK_R) return false;
    if (r < ARENA_R + 1) return true;
    if (this.scatter.deckAt(x, z) > -Infinity) return true;
    if (this.terrain.h(x, z) < WATER_Y + 0.15) return false;
    return this.terrain.slope(x, z) < 0.2;   // 1 - cos(37°): steeper banks are not walkable
  }

  /**
   * Keep the panda where it may stand: the arena is closed by its lanterns and curb except under the torii (|x| < GATE_HALF, z > 0);
   * outside, the walk radius, the pond, steep slopes and every obstacle (dummies, trees, rocks, lanterns, posts) stop it.
   */
  confine(p, margin = 0.7) {
    const prev = this._prev;
    if (!this._init) { prev.copy(p); this._init = true; }
    const d = Math.hypot(p.x, p.z), dPrev = Math.hypot(prev.x, prev.z);
    const inGate = Math.abs(p.x) < GATE_HALF - 0.4 && p.z > 0;
    const R = ARENA_R - margin, Ro = ARENA_R + 0.75;
    if (!inGate) {
      if (dPrev <= ARENA_R && d > R) { p.x *= R / d; p.z *= R / d; }          // inside: the ring stops you
      else if (dPrev > ARENA_R && d < Ro) { p.x *= Ro / d; p.z *= Ro / d; }   // outside: the curb stops you
    }
    for (const dm of this.dummies) {
      const dx = p.x - dm.x, dz = p.z - dm.z, l = Math.hypot(dx, dz), min = 0.95;
      if (l < min && l > 1e-4) { p.x = dm.x + (dx / l) * min; p.z = dm.z + (dz / l) * min; }
    }
    if (d > ARENA_R - 1) {
      for (const o of this.scatter.obstacles) {
        const dx = p.x - o.x, dz = p.z - o.z, l = Math.hypot(dx, dz), min = o.r + 0.42;
        if (l < min && l > 1e-4) { p.x = o.x + (dx / l) * min; p.z = o.z + (dz / l) * min; }
      }
      if (!this.walkable(p.x, p.z)) {
        // slide along the edge: keep whichever axis is still walkable
        if (this.walkable(p.x, prev.z)) p.z = prev.z;
        else if (this.walkable(prev.x, p.z)) p.x = prev.x;
        else { p.x = prev.x; p.z = prev.z; }
      }
    }
    prev.copy(p);
  }
}

const ATMO_NIGHT = () => ATMO.u.uNight.value;

// ---------- the forest's rules (one definition for the trees, the undergrowth and the ground under them)
const hash2 = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function vnoise(x, z) {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j), b = hash2(i + 1, j), c = hash2(i, j + 1), d = hash2(i + 1, j + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
const fbm2 = (x, z) => vnoise(x, z) * 0.55 + vnoise(x * 2.1 + 5.2, z * 2.1 + 1.3) * 0.3 + vnoise(x * 4.3 + 9.1, z * 4.3 + 7.7) * 0.15;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** 0..1: how thick the wood is here (clearings, the path, the pond and the plateau stay open). */
function forestDensity(x, z) {
  const r = Math.hypot(x, z);
  let d = 0.95;
  d *= smooth(0.28, 0.42, fbm2(x / 75 + 3, z / 75 - 2));          // meadows
  d *= smooth(PLATEAU_R + 3, PLATEAU_R + 11, r);
  if (r < 220) d *= smooth(3, 9, pathDist(x, z)[0]);
  d *= smooth(POND.r + 2, POND.r + 9, Math.hypot(x - POND.x, z - POND.z));
  return d;
}
/** 0..1: the light edges of the wood (along the path, around the pond and the plateau), where maples grow. */
function forestEdge(x, z) {
  const r = Math.hypot(x, z), dp = Math.hypot(x - POND.x, z - POND.z);
  const band = (d, a, b) => smooth(a - 2, a, d) * (1 - smooth(b, b + 3, d));
  return Math.max(band(r, PLATEAU_R + 4, PLATEAU_R + 14), r < 220 ? band(pathDist(x, z)[0], 3, 11) : 0, band(dp, POND.r + 2, POND.r + 12));
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Straw training dummy on a sprung post. */
export class Dummy {
  constructor(scene, x, z) {
    this.x = x; this.z = z;
    this.radius = 0.52; this.height = 2.5;
    this.lastHitId = -1;
    this.tx = { x: 0, v: 0 }; this.tz = { x: 0, v: 0 }; this.spin = { x: 0, v: 0 };
    this.flash = 0; this.hits = 0;

    const g = new THREE.Group(); g.position.set(x, 0, z);
    this.pivot = new THREE.Group(); g.add(this.pivot);
    const wood = new THREE.MeshStandardMaterial({ color: 0x4a2d1c, roughness: 0.8 });
    this.straw = new THREE.MeshStandardMaterial({ color: 0xb89454, roughness: 0.95, emissive: 0xffb060, emissiveIntensity: 0 });
    const rope = new THREE.MeshStandardMaterial({ color: 0x9b241b, roughness: 0.7 });
    const add = (geo, mat, px, py, pz, parent = this.pivot) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
    };
    add(new THREE.CylinderGeometry(0.62, 0.7, 0.16, 20), wood, 0, 0.08, 0, g);
    add(new THREE.CylinderGeometry(0.11, 0.13, 2.3, 12), wood, 0, 1.15, 0);
    add(new THREE.CylinderGeometry(0.4, 0.34, 1.1, 18), this.straw, 0, 1.35, 0);
    add(new THREE.SphereGeometry(0.33, 18, 14), this.straw, 0, 2.3, 0);
    const arms = add(new THREE.CylinderGeometry(0.075, 0.075, 1.9, 10), wood, 0, 1.72, 0);
    arms.rotation.z = Math.PI / 2;
    for (const sx of [-1, 1]) add(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 12), this.straw, sx * 0.82, 1.72, 0).rotation.z = Math.PI / 2;
    for (const y of [0.95, 1.75, 2.02]) {
      const t = add(new THREE.TorusGeometry(y > 2 ? 0.2 : 0.39, 0.035, 8, 24), rope, 0, y, 0);
      t.rotation.x = Math.PI / 2;
    }
    scene.add(g);
    this.group = g;
  }

  /** dir: horizontal push direction (world), power 1..3 */
  hit(dir, power) {
    this.tz.v += dir.x * -5.5 * power * 0.5; // rotation.z tilts toward -x for positive angles
    this.tx.v += dir.z * 5.5 * power * 0.5;
    this.spin.v += (dir.x * 0.6 - dir.z * 0.4) * 7 * power;
    this.flash = 1; this.hits++;
  }

  update(dt) {
    // under-damped spring so the post wobbles and settles
    const k = 150, c = 5.5, n = Math.max(1, Math.ceil(dt / 0.008)), h = dt / n;
    for (let i = 0; i < n; i++) {
      for (const s of [this.tx, this.tz]) { s.v += (-k * s.x - c * s.v) * h; s.x += s.v * h; }
      this.spin.v += (-60 * this.spin.x - 4 * this.spin.v) * h; this.spin.x += this.spin.v * h;
    }
    this.pivot.rotation.set(this.tx.x * 0.28, this.spin.x * 0.15, this.tz.x * 0.28);
    this.flash = Math.max(0, this.flash - dt * 7);
    this.straw.emissiveIntensity = this.flash * 0.3;
  }
}
