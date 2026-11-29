import * as THREE from 'three';

const LIFE = 0.2, MAX = 40, SUB = 4, ROWS = 8; // ROWS: strips along the blade keep attribute interpolation smooth on fan-shaped arcs
const _b = new THREE.Vector3(), _t = new THREE.Vector3();

function catmull(out, p0, p1, p2, p3, u) {
  const u2 = u * u, u3 = u2 * u;
  for (const k of ['x', 'y', 'z']) {
    out[k] = 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3);
  }
  return out;
}

/** Blade ribbon: samples blade base/tip every frame, Catmull-Rom smoothed so 60 Hz arcs stay round. */
export class Trail {
  constructor(scene) {
    this.samples = []; // newest first
    const verts = MAX * SUB * (ROWS + 1);
    this.pos = new Float32Array(verts * 3);
    this.aux = new Float32Array(verts * 2); // age01, side
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('aux', new THREE.BufferAttribute(this.aux, 2).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    const C = ROWS + 1;
    for (let i = 0; i < MAX * SUB - 1; i++) for (let r = 0; r < ROWS; r++) { const k = i * C + r; idx.push(k, k + 1, k + C, k + 1, k + C + 1, k + C); }
    geo.setIndex(idx);
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
      uniforms: { tint: { value: new THREE.Color(1.0, 0.5, 0.16) }, gain: { value: 1 } },
      vertexShader: /* glsl */`attribute vec2 aux; varying vec2 vAux; void main(){ vAux = aux; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */`
        varying vec2 vAux; uniform vec3 tint; uniform float gain;
        void main(){
          float age = clamp(vAux.x, 0.0, 1.0), side = clamp(vAux.y, 0.0, 1.0);
          float fade = pow(1.0 - age, 1.7);
          float edge = smoothstep(0.0, 0.3, side) * (0.2 + 0.8 * side * side);
          float core = pow(side, 6.0) * (1.0 - age);
          vec3 col = mix(tint, vec3(1.0, 0.93, 0.78), core) * (1.2 + 2.6 * core);
          gl_FragColor = vec4(col * fade * edge * gain, 1.0);
        }`,
    });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
    scene.add(this.mesh);
    this.enabled = true;
  }

  update(dt, base, tip, active) {
    const S = this.samples;
    for (const s of S) s.age += dt;
    while (S.length && S[S.length - 1].age > LIFE) S.pop();
    if (active && this.enabled) {
      if (S.length && S[0].age > 0.07) S.length = 0; // a new swing: don't bridge to the old one
      S.unshift({ b: base.clone(), t: tip.clone(), age: 0 });
      if (S.length > MAX) S.pop();
    }
    const n = S.length;
    if (n < 2) { this.mesh.geometry.setDrawRange(0, 0); return; }
    let v = 0;
    for (let i = 0; i < n - 1; i++) {
      const p0 = S[Math.max(0, i - 1)], p1 = S[i], p2 = S[i + 1], p3 = S[Math.min(n - 1, i + 2)];
      const steps = i === n - 2 ? SUB + 1 : SUB;
      for (let k = 0; k < steps; k++) {
        const u = k / SUB;
        catmull(_b, p0.b, p1.b, p2.b, p3.b, u);
        catmull(_t, p0.t, p1.t, p2.t, p3.t, u);
        const age = (p1.age + (p2.age - p1.age) * u) / LIFE;
        for (let r = 0; r <= ROWS; r++, v++) {
          const s = r / ROWS;
          this.pos[v * 3] = _b.x + (_t.x - _b.x) * s; this.pos[v * 3 + 1] = _b.y + (_t.y - _b.y) * s; this.pos[v * 3 + 2] = _b.z + (_t.z - _b.z) * s;
          this.aux[v * 2] = age; this.aux[v * 2 + 1] = s;
        }
      }
    }
    const g = this.mesh.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.aux.needsUpdate = true;
    g.setDrawRange(0, (v / (ROWS + 1) - 1) * ROWS * 6);
  }
}
