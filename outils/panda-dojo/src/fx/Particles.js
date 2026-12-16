import * as THREE from 'three';

/** Small CPU particle pool rendered as soft points. */
class PointPool {
  constructor(scene, max, additive) {
    this.max = max; this.n = 0;
    this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4); this.s = new Float32Array(max);
    this.items = [];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color4', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { scale: { value: 600 } },
      vertexShader: /* glsl */`attribute vec4 color4; attribute float size; uniform float scale; varying vec4 vC;
        void main(){ vC = color4; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: /* glsl */`varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, ${additive ? '0.0' : '0.15'}, d); gl_FragColor = vec4(vC.rgb, vC.a * a); }`,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false; this.points.renderOrder = additive ? 6 : 4;
    scene.add(this.points);
  }
  emit(o) { if (this.items.length < this.max) this.items.push({ age: 0, drag: 1, grav: 0, grow: 0, ...o }); }
  update(dt) {
    const it = this.items;
    let n = 0;
    for (let i = 0; i < it.length; i++) {
      const q = it[i];
      q.age += dt;
      if (q.age >= q.life) continue;
      const k = Math.exp(-q.drag * dt);
      q.vx *= k; q.vy = q.vy * k - q.grav * dt; q.vz *= k;
      q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt;
      if (q.y < 0.02 && q.grav > 0) { q.y = 0.02; q.vy *= -0.35; q.vx *= 0.6; q.vz *= 0.6; }
      const u = q.age / q.life;
      this.p[n * 3] = q.x; this.p[n * 3 + 1] = q.y; this.p[n * 3 + 2] = q.z;
      this.c[n * 4] = q.r; this.c[n * 4 + 1] = q.g; this.c[n * 4 + 2] = q.b;
      this.c[n * 4 + 3] = q.a * (q.fadeIn ? Math.min(1, u / q.fadeIn) : 1) * (1 - u) * (1 - u);
      this.s[n] = q.size * (1 + q.grow * u);
      it[n++] = q;
    }
    it.length = n;
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = g.attributes.color4.needsUpdate = g.attributes.size.needsUpdate = true;
    g.setDrawRange(0, n);
  }
}

export class Particles {
  constructor(scene) {
    this.sparks = new PointPool(scene, 700, true);
    this.dust = new PointPool(scene, 400, false);
    // shockwave rings
    this.rings = [];
    const geo = new THREE.RingGeometry(0.86, 1, 64);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 5;
      scene.add(m); this.rings.push({ m, age: 1, life: 1, size: 1 });
    }
  }
  setViewport(h, fovDeg) {
    const s = h / (2 * Math.tan((fovDeg * Math.PI) / 360));
    this.sparks.mat.uniforms.scale.value = s; this.dust.mat.uniforms.scale.value = s;
  }
  hitBurst(p, dir, power) {
    const n = 18 + power * 12;
    for (let i = 0; i < n; i++) {
      const sp = 3 + Math.random() * 9 * (0.6 + power * 0.3);
      const a = Math.random() * 6.283, e = (Math.random() - 0.3) * 1.6;
      this.sparks.emit({
        x: p.x, y: p.y, z: p.z,
        vx: dir.x * sp * 0.55 + Math.cos(a) * Math.cos(e) * sp * 0.6, vy: Math.sin(e) * sp * 0.6 + 2, vz: dir.z * sp * 0.55 + Math.sin(a) * Math.cos(e) * sp * 0.6,
        life: 0.25 + Math.random() * 0.4, size: 0.035 + Math.random() * 0.05, r: 3.2, g: 1.5 + Math.random(), b: 0.45, a: 1, grav: 16, drag: 2.2,
      });
    }
    // straw chips
    for (let i = 0; i < 10 + power * 5; i++) {
      const a = Math.random() * 6.283, sp = 1.5 + Math.random() * 4;
      this.dust.emit({ x: p.x, y: p.y, z: p.z, vx: dir.x * 3 + Math.cos(a) * sp, vy: 1.5 + Math.random() * 4, vz: dir.z * 3 + Math.sin(a) * sp, life: 0.7 + Math.random() * 0.6, size: 0.04 + Math.random() * 0.04, r: 0.72, g: 0.58, b: 0.33, a: 1, grav: 14, drag: 1.2 });
    }
    this.sparks.emit({ x: p.x, y: p.y, z: p.z, vx: 0, vy: 0, vz: 0, life: 0.12, size: 1.2 + power * 0.5, r: 2.4, g: 1.5, b: 0.8, a: 0.9 });
  }
  dustPuff(p, amount = 1, spread = 1) {
    const n = Math.round(5 * amount);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, sp = (0.4 + Math.random() * 1.6) * spread;
      this.dust.emit({ x: p.x + Math.cos(a) * 0.15 * spread, y: 0.06 + Math.random() * 0.1, z: p.z + Math.sin(a) * 0.15 * spread, vx: Math.cos(a) * sp, vy: 0.25 + Math.random() * 0.7, vz: Math.sin(a) * sp, life: 0.6 + Math.random() * 0.7, size: 0.22 + Math.random() * 0.25, grow: 2.4, r: 0.62, g: 0.52, b: 0.45, a: 0.2, drag: 2.6, fadeIn: 0.12 });
    }
  }
  shockwave(p, size = 3, color = 0xffb070) {
    const r = this.rings.reduce((a, b) => (a.age / a.life > b.age / b.life ? a : b));
    r.age = 0; r.life = 0.45; r.size = size; r.m.position.set(p.x, 0.05, p.z); r.m.material.color.set(color); r.m.visible = true;
  }
  update(dt) {
    this.sparks.update(dt); this.dust.update(dt);
    for (const r of this.rings) {
      if (!r.m.visible) continue;
      r.age += dt;
      const u = r.age / r.life;
      if (u >= 1) { r.m.visible = false; continue; }
      const e = 1 - Math.pow(1 - u, 3);
      r.m.scale.setScalar(0.3 + e * r.size);
      r.m.material.opacity = (1 - u) * (1 - u) * 1.6;
    }
  }
}
