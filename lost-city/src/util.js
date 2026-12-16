import * as THREE from 'three';

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + f() * (hi - lo);
  f.int = (lo, hi) => Math.floor(lo + f() * (hi - lo + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.chance = (p) => f() < p;
  return f;
}

/**
 * Tileable 4-channel fbm value noise. Lives both on the GPU (as a repeating texture) and on the CPU
 * (sample()), so that placement logic in JS agrees exactly with what the shaders draw.
 */
export class NoiseField {
  constructor(size = 256, seed = 1337) {
    this.size = size;
    const data = new Uint8Array(size * size * 4);
    const tmp = new Float32Array(size * size);
    for (let ch = 0; ch < 4; ch++) {
      tmp.fill(0);
      let amp = 1, total = 0;
      for (let oct = 0; oct < 6; oct++) {
        const period = 4 << oct;
        if (period > size) break;
        const r = rng(seed + ch * 101 + oct * 977);
        const lat = new Float32Array(period * period);
        for (let i = 0; i < lat.length; i++) lat[i] = r();
        const cell = size / period;
        for (let y = 0; y < size; y++) {
          const fy = y / cell, iy = Math.floor(fy), ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
          const y0 = (iy % period) * period, y1 = ((iy + 1) % period) * period;
          for (let x = 0; x < size; x++) {
            const fx = x / cell, ix = Math.floor(fx), tx = fx - ix, sx = tx * tx * (3 - 2 * tx);
            const x0 = ix % period, x1 = (ix + 1) % period;
            const a = lat[y0 + x0], b = lat[y0 + x1], c = lat[y1 + x0], d = lat[y1 + x1];
            tmp[y * size + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
          }
        }
        total += amp; amp *= 0.5;
      }
      let mn = Infinity, mx = -Infinity;
      for (let i = 0; i < tmp.length; i++) { mn = Math.min(mn, tmp[i]); mx = Math.max(mx, tmp[i]); }
      for (let i = 0; i < tmp.length; i++) data[i * 4 + ch] = Math.round(((tmp[i] - mn) / (mx - mn)) * 255);
    }
    this.data = data;
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    this.texture = tex;
  }

  /** Bilinear sample with wrap, matching GL texture lookup at (u, v). */
  sample(u, v, ch) {
    const n = this.size;
    let x = u * n - 0.5, y = v * n - 0.5;
    const ix = Math.floor(x), iy = Math.floor(y), tx = x - ix, ty = y - iy;
    const w = (k) => ((k % n) + n) % n;
    const x0 = w(ix), x1 = w(ix + 1), y0 = w(iy), y1 = w(iy + 1), d = this.data;
    const a = d[(y0 * n + x0) * 4 + ch], b = d[(y0 * n + x1) * 4 + ch], c = d[(y1 * n + x0) * 4 + ch], e = d[(y1 * n + x1) * 4 + ch];
    return (a + (b - a) * tx + (c - a) * ty + (a - b - c + e) * tx * ty) / 255;
  }
}

export const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;

/** Growable geometry buffer of quads with UVs expressed in metres. */
export class QuadBuffer {
  constructor() { this.p = []; this.n = []; this.uv = []; this.idx = []; }
  /** origin o, edge vectors a (u direction) and b (v direction), normal n, uv origin and uv extents. */
  quad(o, a, b, n, u0, v0, ul, vl) {
    const i = this.p.length / 3;
    this.p.push(o.x, o.y, o.z, o.x + a.x, o.y + a.y, o.z + a.z, o.x + a.x + b.x, o.y + a.y + b.y, o.z + a.z + b.z, o.x + b.x, o.y + b.y, o.z + b.z);
    for (let k = 0; k < 4; k++) this.n.push(n.x, n.y, n.z);
    this.uv.push(u0, v0, u0 + ul, v0, u0 + ul, v0 + vl, u0, v0 + vl);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
  get empty() { return this.idx.length === 0; }
}
