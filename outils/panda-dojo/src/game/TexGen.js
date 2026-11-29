import * as THREE from 'three';

/**
 * Ground materials painted in code, in parallel Web Workers (Blob URLs), into ONE texture array:
 *   layer 0 grass · 1 soil · 2 rock · 3 flagstone path · 4 pebbly shore
 * RGB = albedo (sRGB), A = height (for the shader's bump). Every layer tiles (periodic noise), so the
 * terrain shader can hex-tile them without seams. Nothing is generated while playing.
 */
export const LAYERS = ['grass', 'soil', 'rock', 'path', 'shore'];

function painter() {
  self.onmessage = (e) => {
    const { kind, S, seed } = e.data;
    let s = seed >>> 0;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const P = 256, perm = new Uint16Array(P * 2);
    for (let i = 0; i < P; i++) perm[i] = i;
    for (let i = P - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; const t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    for (let i = 0; i < P; i++) perm[i + P] = perm[i];
    const grad = (h) => (h & 255) / 255;
    // periodic value noise: period `per` cells over the tile
    const vn = (x, y, per) => {
      const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      const x0 = ((xi % per) + per) % per, y0 = ((yi % per) + per) % per, x1 = (x0 + 1) % per, y1 = (y0 + 1) % per;
      const h = (a, b) => grad(perm[perm[a & 255] + (b & 255)]);
      const a = h(x0, y0), b = h(x1, y0), c = h(x0, y1), d = h(x1, y1);
      return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    };
    const fbm = (u, v, base, oct) => { let a = 0.5, t = 0, n = 0; for (let o = 0; o < oct; o++) { const p = base << o; t += a * vn(u * p, v * p, p); n += a; a *= 0.5; } return t / n; };
    // periodic Worley: distance to nearest and second nearest jittered cell centre
    const cellPts = (n) => { const pts = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) pts.push([(i + 0.15 + rnd() * 0.7) / n, (j + 0.15 + rnd() * 0.7) / n, rnd()]); return pts; };
    const worley = (u, v, n, pts) => {
      const ci = Math.floor(u * n), cj = Math.floor(v * n); let d1 = 9, d2 = 9, id = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const i = ci + di, j = cj + dj, ii = ((i % n) + n) % n, jj = ((j % n) + n) % n;
        const p = pts[jj * n + ii], px = p[0] + (i - ii) / n, py = p[1] + (j - jj) / n;
        const d = Math.hypot(u - px, v - py);
        if (d < d1) { d2 = d1; d1 = d; id = p[2]; } else if (d < d2) d2 = d;
      }
      return [d1 * n, d2 * n, id];
    };
    const out = new Uint8Array(S * S * 4);
    const put = (k, r, g, b, h) => { out[k] = Math.max(0, Math.min(255, r * 255)); out[k + 1] = Math.max(0, Math.min(255, g * 255)); out[k + 2] = Math.max(0, Math.min(255, b * 255)); out[k + 3] = Math.max(0, Math.min(255, h * 255)); };
    const pebbles = kind === 'shore' || kind === 'soil' ? cellPts(kind === 'shore' ? 26 : 34) : null;
    const flags = kind === 'path' ? cellPts(5) : null;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u = x / S, v = y / S, k = (y * S + x) * 4;
      if (kind === 'grass') {
        // short meadow grass seen from above: tufts, blade streaks, a little dry straw and clover-dark patches
        const m = fbm(u, v, 4, 4), t = fbm(u, v, 32, 3), st = vn(u * 160, v * 40, 160) * 0.6 + vn(u * 40, v * 170, 40) * 0.4;
        const dry = Math.max(0, fbm(u + 0.3, v, 6, 3) - 0.55) * 2.2;
        let r = 0.19 + 0.08 * m, g = 0.27 + 0.1 * m, b = 0.09 + 0.03 * t;
        r += dry * 0.18; g += dry * 0.08; b += dry * 0.02;
        const sh = 0.72 + 0.5 * st * t;
        put(k, r * sh, g * sh, b * sh, 0.35 + 0.45 * st * t);
      } else if (kind === 'soil') {
        const m = fbm(u, v, 5, 5), [d1, , id] = worley(u, v, 34, pebbles);
        const peb = d1 < 0.28 ? 1 - d1 / 0.28 : 0;
        let r = 0.27 + 0.1 * m, g = 0.2 + 0.07 * m, b = 0.14 + 0.05 * m;
        if (peb > 0) { const c = 0.38 + 0.25 * id; r = r * (1 - peb) + c * 1.02 * peb; g = g * (1 - peb) + c * peb; b = b * (1 - peb) + c * 0.95 * peb; }
        put(k, r, g, b, 0.3 + 0.35 * m + 0.4 * Math.sqrt(peb));
      } else if (kind === 'rock') {
        // layered granite-like rock: strata, cracks from a Worley ridge, lichen spots
        const m = fbm(u, v, 3, 5), strata = 0.5 + 0.5 * Math.sin((v * 9 + fbm(u, v, 4, 3) * 2.2) * Math.PI * 2);
        const [d1, d2] = worley(u, v, 7, flags || (self._rk || (self._rk = cellPts(7))));
        const crack = Math.max(0, 1 - (d2 - d1) * 9);
        const lich = Math.max(0, fbm(u + 0.7, v + 0.2, 8, 3) - 0.62) * 3;
        let c = 0.36 + 0.16 * m + 0.06 * strata;
        let r = c * 1.02, g = c * 0.97, b = c * 0.93;
        r = r * (1 - lich) + 0.42 * lich; g = g * (1 - lich) + 0.45 * lich; b = b * (1 - lich) + 0.28 * lich;
        const dk = 1 - 0.55 * crack;
        put(k, r * dk, g * dk, b * dk, (0.45 + 0.35 * m + 0.15 * strata) * (1 - 0.8 * crack));
      } else if (kind === 'path') {
        // irregular flagstones (Worley cells), mortar in the gaps, wear and moss at the joints
        const [d1, d2, id] = worley(u, v, 5, flags);
        const edge = d2 - d1, m = fbm(u, v, 8, 4);
        const stone = Math.min(1, Math.max(0, (edge - 0.06) / 0.08));
        const moss = Math.max(0, 1 - edge / 0.16) * Math.max(0, fbm(u, v, 12, 3) - 0.35) * 2;
        let c = 0.4 + 0.12 * id + 0.12 * m;
        let r = c * 1.03, g = c, b = c * 0.95;
        const mo = 0.2, mg = 0.17, mb = 0.14;
        r = mo + (r - mo) * stone; g = mg + (g - mg) * stone; b = mb + (b - mb) * stone;
        r = r * (1 - moss) + 0.2 * moss; g = g * (1 - moss) + 0.27 * moss; b = b * (1 - moss) + 0.1 * moss;
        put(k, r, g, b, 0.12 + 0.75 * stone * (0.85 + 0.15 * m));
      } else {
        // pond shore: wet grey pebbles and fine gravel
        const m = fbm(u, v, 6, 4), [d1, , id] = worley(u, v, 26, pebbles);
        const peb = d1 < 0.42 ? 1 - d1 / 0.42 : 0, g0 = 0.33 + 0.1 * m;
        const c = g0 * (1 - peb) + (0.36 + 0.3 * id) * peb;
        put(k, c * 1.01, c, c * 0.97, 0.25 + 0.6 * Math.sqrt(peb));
      }
    }
    self.postMessage({ kind, out }, [out.buffer]);
  };
}

/** Paints every layer in parallel; resolves to a mipmapped, anisotropic DataArrayTexture. */
export async function paintGround(renderer, size = 512) {
  const url = URL.createObjectURL(new Blob([`(${painter.toString()})()`], { type: 'text/javascript' }));
  const jobs = LAYERS.map((kind, i) => new Promise((res, rej) => {
    const w = new Worker(url);
    w.onmessage = (e) => { res(e.data.out); w.terminate(); };
    w.onerror = (e) => { rej(e); w.terminate(); };
    w.postMessage({ kind, S: size, seed: 101 + i * 7919 });
  }));
  const layers = await Promise.all(jobs);
  URL.revokeObjectURL(url);
  const data = new Uint8Array(size * size * 4 * layers.length);
  layers.forEach((l, i) => data.set(l, i * size * size * 4));
  const tex = new THREE.DataArrayTexture(data, size, size, layers.length);
  tex.format = THREE.RGBAFormat; tex.type = THREE.UnsignedByteType;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  tex.needsUpdate = true;
  return tex;
}
