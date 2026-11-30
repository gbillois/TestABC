import * as THREE from 'three';
import { clamp, lerp } from './util.js';
import { shared } from './materials.js';

const RELICS = [
  { p: [5.4, 27.5], line: 'A music box, still wound. Someone meant to come back for it.' },
  { p: [-8.0, -35.5], line: 'A brass key. The door it opened fell a century ago.' },
  { p: [0.5, 97], line: 'A compass whose needle points only toward the plaza.' },
  { p: [2.2, -99], line: 'A lantern of green glass. It was lit for the last evacuation.' },
  { p: [61, 2.6], line: 'A census ledger. The final page is a single name, repeated.' },
  { p: [-67, -1.4], line: 'A seed vault token. The forest outside was not an accident.' },
  { p: [0, -9.4], line: "The founder's seal. The statue has been waiting for it." },
];

const PATH = [
  [[4.6, 2.2, 70], [0, 6, 0]], [[-2.6, 2.5, 44], [0.5, 5, 0]], [[7.5, 2.4, 15], [0, 4.2, 0]], [[9.5, 4.5, -2], [0, 3.6, 0]],
  [[6, 9, -12], [0, 3, 2]], [[2.5, 23, -44], [0, 2, 6]], [[-1, 15, -16], [-6, 3, 0]], [[-13, 7.5, -3], [-40, 4, 0]],
  [[-34, 3.2, 3.5], [-70, 5, -1]], [[-58, 2.0, -3], [-20, 6, 0]], [[-22, 5.5, 2.5], [0, 5, 0]], [[-6, 2.6, 8], [0, 4.5, -4]],
  [[-4.2, 1.6, -24], [1, 7, -80]], [[3.5, 1.8, -62], [0, 9, -120]], [[-2, 12, -84], [0, 4, -20]], [[1, 30, -30], [0, 0, 30]],
  [[5, 16, 30], [0, 3, 70]], [[2, 4, 88], [0, 6, 20]],
];

export class Game {
  constructor(ctx, city, nature) {
    this.ctx = ctx; this.scene = ctx.scene; this.camera = ctx.camera; this.dom = ctx.renderer.domElement;
    this.buildings = city.buildings; this.colliders = nature.colliders;
    this.mode = 'cinematic';
    this.pos = new THREE.Vector3(2.4, 1.72, 54); this.vel = new THREE.Vector3(); this.yaw = 0.04; this.pitch = 0.06;
    this.keys = new Set(); this.bob = 0; this.stride = 0; this.cineT = 0; this.found = 0; this.onGround = true; this.vy = 0;
    this.posCurve = new THREE.CatmullRomCurve3(PATH.map((k) => new THREE.Vector3(...k[0])), true, 'centripetal');
    this.lookCurve = new THREE.CatmullRomCurve3(PATH.map((k) => new THREE.Vector3(...k[1])), true, 'centripetal');
    this.cineSpeed = 1 / 150;
    this.listeners = {};
    this._relics();
    this._input();
    this.audio = new Sound();
  }

  on(name, fn) { this.listeners[name] = fn; }
  emit(name, ...a) { this.listeners[name]?.(...a); }

  _relics() {
    this.relics = [];
    const crystal = new THREE.OctahedronGeometry(0.2, 0).scale(1, 1.9, 1);
    const ringGeo = new THREE.TorusGeometry(0.42, 0.012, 6, 48);
    const beamGeo = new THREE.CylinderGeometry(0.05, 0.22, 34, 16, 1, true).translate(0, 17, 0);
    this.beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      uniforms: { uTime: shared.uTime, uColor: { value: new THREE.Color(0.25, 1.0, 0.8) }, uPower: { value: 1 } },
      vertexShader: `varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP = position; vec4 w = modelMatrix * vec4( position, 1.0 ); vN = normalize( mat3( modelMatrix ) * normal ); vV = normalize( cameraPosition - w.xyz ); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uTime; uniform vec3 uColor; uniform float uPower; varying vec3 vP; varying vec3 vN; varying vec3 vV;
        void main(){ float h = vP.y / 34.0; float f = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 2.0 ); float a = pow( 1.0 - h, 2.2 ) * f * ( 0.75 + 0.25 * sin( uTime * 2.0 - vP.y * 0.8 ) ); gl_FragColor = vec4( uColor * a * 0.55 * uPower, 1.0 ); }`,
    });
    for (const [i, r] of RELICS.entries()) {
      const g = new THREE.Group(); g.position.set(r.p[0], 1.35, r.p[1]);
      const mat = new THREE.MeshStandardMaterial({ color: 0x0a2a24, emissive: 0x2cffd0, emissiveIntensity: 5.5, roughness: 0.15, metalness: 0.2 });
      const gem = new THREE.Mesh(crystal, mat); g.add(gem);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 3.2, 2.6), fog: false })); ring.rotation.x = Math.PI / 2; g.add(ring);
      const ring2 = ring.clone(); ring2.scale.setScalar(0.72); g.add(ring2);
      const beam = new THREE.Mesh(beamGeo, this.beamMat); beam.position.y = -1.2; g.add(beam);
      const light = new THREE.PointLight(0x38ffd2, 14, 11, 1.8); light.position.y = 0.2; g.add(light);
      this.scene.add(g);
      this.relics.push({ g, gem, ring, ring2, light, beam, taken: false, line: r.line, i, t: 0 });
    }
    // the awakening beam above the statue
    const fb = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.5, 34, 24, 1, true).translate(0, 17, 0), this.beamMat.clone());
    fb.material.uniforms.uTime = shared.uTime; fb.material.uniforms.uColor.value.set(1.0, 0.82, 0.45); fb.material.uniforms.uPower.value = 0;
    fb.position.set(0, 6, 0); fb.scale.set(1, 6, 1); fb.visible = false; this.scene.add(fb); this.finalBeam = fb;
    this.finalLight = new THREE.PointLight(0xffc878, 0, 60, 1.6); this.finalLight.position.set(0, 9, 0); this.scene.add(this.finalLight);
  }

  _input() {
    addEventListener('keydown', (e) => { this.keys.add(e.code); if (e.code === 'Space') e.preventDefault(); });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
    document.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement !== this.dom || this.mode !== 'explore') return;
      this.yaw -= e.movementX * 0.0021; this.pitch = clamp(this.pitch - e.movementY * 0.0021, -1.45, 1.45);
    });
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement !== this.dom && this.mode === 'explore') this.emit('pause'); });
    // touch: left half moves, right half looks
    const touches = new Map();
    this.touchMove = new THREE.Vector2();
    this.dom.addEventListener('touchstart', (e) => { for (const t of e.changedTouches) touches.set(t.identifier, { x: t.clientX, y: t.clientY, sx: t.clientX, sy: t.clientY, left: t.clientX < innerWidth / 2 }); }, { passive: true });
    this.dom.addEventListener('touchmove', (e) => {
      if (this.mode !== 'explore') return;
      for (const t of e.changedTouches) { const s = touches.get(t.identifier); if (!s) continue;
        if (s.left) this.touchMove.set(clamp((t.clientX - s.sx) / 60, -1, 1), clamp((t.clientY - s.sy) / 60, -1, 1));
        else { this.yaw -= (t.clientX - s.x) * 0.005; this.pitch = clamp(this.pitch - (t.clientY - s.y) * 0.005, -1.45, 1.45); }
        s.x = t.clientX; s.y = t.clientY; }
    }, { passive: true });
    const end = (e) => { for (const t of e.changedTouches) { if (touches.get(t.identifier)?.left) this.touchMove.set(0, 0); touches.delete(t.identifier); } };
    this.dom.addEventListener('touchend', end); this.dom.addEventListener('touchcancel', end);
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'explore') { this.camera.fov = 62; this.camera.updateProjectionMatrix(); }
    if (mode === 'cinematic') { this.camera.fov = 46; this.camera.updateProjectionMatrix(); }
  }

  _collide(p) {
    const r = 0.42;
    for (const b of this.buildings) {
      if (p.x > b.x0 - r && p.x < b.x1 + r && p.z > b.z0 - r && p.z < b.z1 + r) {
        const dl = p.x - (b.x0 - r), dr = (b.x1 + r) - p.x, dn = p.z - (b.z0 - r), df = (b.z1 + r) - p.z, m = Math.min(dl, dr, dn, df);
        if (m === dl) p.x = b.x0 - r; else if (m === dr) p.x = b.x1 + r; else if (m === dn) p.z = b.z0 - r; else p.z = b.z1 + r;
      }
    }
    for (const c of this.colliders) {
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), rr = c.r + r;
      if (d < rr && d > 1e-4) { p.x = c.x + dx / d * rr; p.z = c.z + dz / d * rr; }
    }
    // fountain rim: you can stand in the basin, but have to step over the wall
    p.x = clamp(p.x, -118, 118); p.z = clamp(p.z, -118, 118);
  }

  floorAt(x, z) {
    const d = Math.hypot(x, z);
    if (d > 6.1 && d < 7.15) return 0.62;
    if (d <= 6.1) return 0.05;
    const m = Math.min(Math.abs(x), Math.abs(z));
    return m > 6 && m < 10 ? 0.17 : 0;
  }

  update(dt, time) {
    const cam = this.camera;
    if (this.mode === 'explore') {
      const k = this.keys;
      let fx = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0) + this.touchMove.x;
      let fz = (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0) - (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) + this.touchMove.y;
      const len = Math.hypot(fx, fz); if (len > 1) { fx /= len; fz /= len; }
      const run = k.has('ShiftLeft') || k.has('ShiftRight');
      const speed = run ? 7.2 : 3.4;
      const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
      const tx = (fx * c + fz * s) * speed, tz = (fz * c - fx * s) * speed;
      const acc = 1 - Math.exp(-dt * 9);
      this.vel.x = lerp(this.vel.x, tx, acc); this.vel.z = lerp(this.vel.z, tz, acc);
      this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
      this._collide(this.pos);
      const floor = this.floorAt(this.pos.x, this.pos.z) + 1.72;
      if (k.has('Space') && this.onGround) { this.vy = 4.6; this.onGround = false; }
      this.vy -= 13 * dt; this.pos.y += this.vy * dt;
      if (this.pos.y <= floor) { this.pos.y = lerp(this.pos.y, floor, 1 - Math.exp(-dt * 18)); if (this.pos.y < floor - 0.25) this.pos.y = floor - 0.25; this.vy = 0; this.onGround = true; }
      const v = Math.hypot(this.vel.x, this.vel.z);
      this.stride += v * dt;
      if (this.stride > (run ? 2.3 : 1.55) && this.onGround) { this.stride = 0; this.audio.step(run ? 0.5 : 0.32); }
      this.bob += v * dt * 1.9;
      const bobY = Math.sin(this.bob * 2) * 0.035 * Math.min(1, v / 3), bobX = Math.cos(this.bob) * 0.02 * Math.min(1, v / 3);
      cam.position.set(this.pos.x + c * bobX, this.pos.y + bobY, this.pos.z - s * bobX);
      cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    } else if (this.mode === 'cinematic') {
      this.cineT = (this.cineT + dt * this.cineSpeed) % 1;
      const p = this.posCurve.getPointAt(this.cineT), l = this.lookCurve.getPointAt(this.cineT);
      cam.position.copy(p); cam.lookAt(l);
      cam.position.y += Math.sin(time * 0.6) * 0.03;
    }

    // relics
    let nearest = null, nd = 1e9;
    for (const r of this.relics) {
      if (r.taken) {
        if (r.t < 1) { r.t = Math.min(1, r.t + dt * 1.2); const s = 1 + r.t * 2.2; r.g.scale.setScalar(s * (1 - r.t)); r.light.intensity = 14 * (1 - r.t) * 4; r.g.position.y += dt * 2.5; if (r.t >= 1) r.g.visible = false; }
        continue;
      }
      r.gem.rotation.y = time * 1.1 + r.i; r.gem.position.y = Math.sin(time * 1.4 + r.i * 1.7) * 0.12;
      r.ring.rotation.z = time * 0.7; r.ring.rotation.x = Math.PI / 2 + Math.sin(time * 0.9 + r.i) * 0.5; r.ring2.rotation.y = time * 1.3; r.ring2.rotation.x = time * 0.8;
      r.light.intensity = 12 + Math.sin(time * 3 + r.i) * 3;
      const d = Math.hypot(r.g.position.x - cam.position.x, r.g.position.z - cam.position.z);
      if (d < nd) { nd = d; nearest = r; }
      if (this.mode === 'explore' && d < 1.7) { r.taken = true; this.found++; this.audio.relic(); this.emit('relic', this.found, this.relics.length, r.line); if (this.found === this.relics.length) this._finale(); }
    }
    this.nearest = nearest; this.nearestDist = nd;
    if (this.finaleT !== undefined) {
      this.finaleT += dt; const f = Math.min(1, this.finaleT / 4);
      this.finalBeam.visible = true; this.finalBeam.material.uniforms.uPower.value = f * 2.2; this.finalLight.intensity = f * 260;
    }
  }

  /** Bearing of the nearest relic relative to where the camera looks, in radians (0 = dead ahead). */
  bearing() {
    if (!this.nearest) return null;
    const dx = this.nearest.g.position.x - this.camera.position.x, dz = this.nearest.g.position.z - this.camera.position.z;
    const fwd = new THREE.Vector3(); this.camera.getWorldDirection(fwd);
    return Math.atan2(dx, -dz) - Math.atan2(fwd.x, -fwd.z);
  }

  _finale() { this.finaleT = 0; setTimeout(() => this.emit('finale'), 2600); }
}

class Sound {
  constructor() { this.ready = false; this.volume = 0.8; this.buffers = {}; }
  async start() {
    if (this.ctx) { this.ctx.resume(); return; }
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain(); this.master.gain.value = this.volume; this.master.connect(this.ctx.destination);
      const load = async (n) => { const r = await fetch(`assets/audio/${n}.mp3`); this.buffers[n] = await this.ctx.decodeAudioData(await r.arrayBuffer()); };
      await Promise.all(['ambience', 'relic', 'steps'].map(load));
      const src = this.ctx.createBufferSource(); src.buffer = this.buffers.ambience; src.loop = true;
      const g = this.ctx.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(0.85, this.ctx.currentTime + 3);
      src.connect(g).connect(this.master); src.start();
      this.ready = true;
    } catch (e) { console.warn('audio unavailable', e); }
  }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  _play(name, gain, rate = 1) {
    if (!this.ready || !this.buffers[name]) return;
    const s = this.ctx.createBufferSource(); s.buffer = this.buffers[name]; s.playbackRate.value = rate;
    const g = this.ctx.createGain(); g.gain.value = gain; s.connect(g).connect(this.master); s.start();
  }
  step(g) { this._play('steps', g, 0.85 + Math.random() * 0.35); }
  relic() { this._play('relic', 0.9); }
}
