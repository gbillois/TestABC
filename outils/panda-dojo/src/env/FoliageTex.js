import * as THREE from 'three';

/**
 * Foliage and bark painted in code (Canvas 2D), at load, into two texture arrays:
 *   leaves  (512², RGBA, A = coverage): 0 cedar spray · 1 fir spray · 2 pine tufts · 3 maple · 4 beech · 5 fern · 6 bamboo grass
 *   bark    (256×512, RGBA, A = height): 0 cedar (fibrous strips) · 1 pine (plates) · 2 smooth grey (maple, beech)
 * Transparent texels get the colour of their neighbours (bled), so the mip-maps never darken the edges of the leaves.
 */
export const LEAF = { cedar: 0, fir: 1, pine: 2, maple: 3, beech: 4, fern: 5, sasa: 6 };
export const BARK = { cedar: 0, pine: 1, smooth: 2 };

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const hsl = (h, s, l, a = 1) => `hsla(${h},${s}%,${l}%,${a})`;

// ---------------------------------------------------------------- leaves
function needleSpray(c, S, r, { hue, sat, light, len, density, flat }) {
  // a branchlet: a curved stem, side shoots, needles along every shoot (short strokes pointing forward)
  const stems = [];
  const stem = (x, y, ang, L, depth) => {
    const pts = []; let a = ang, px = x, py = y;
    for (let i = 0; i <= 12; i++) { pts.push([px, py]); a += (r() - 0.5) * 0.08 + (flat ? 0 : 0.012); px += Math.cos(a) * L / 12; py += Math.sin(a) * L / 12; }
    stems.push({ pts, depth, L });
    if (depth < 2) for (let i = 2; i < 11; i += 1 + (r() * 2 | 0)) {
      const [sx, sy] = pts[i], side = (i % 2 ? 1 : -1), la = ang + side * (0.75 + r() * 0.35);
      stem(sx, sy, la, L * (0.48 - i * 0.022) * (0.8 + r() * 0.4), depth + 1);
    }
  };
  stem(S * 0.5, S * 0.97, -Math.PI / 2 + (r() - 0.5) * 0.2, S * 0.9, 0);
  // a dark mass of needles under everything (seen through the gaps), then the stems, then the needles batched by tone
  c.lineCap = 'round'; c.lineJoin = 'round';
  for (const s of stems) {
    c.strokeStyle = hsl(hue, sat, light * 0.7); c.lineWidth = len * (s.depth === 2 ? 1.5 : 1.9) * (flat ? 1.1 : 1.3);
    c.beginPath(); s.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  }
  for (const s of stems) {
    c.strokeStyle = hsl(hue - 50, 30, 22); c.lineWidth = s.depth === 0 ? 5 : s.depth === 1 ? 2.6 : 1.4;
    c.beginPath(); s.pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  }
  const tones = 5, paths = Array.from({ length: tones }, () => new Path2D());
  for (const s of stems) {
    const n = Math.round(s.L / S * density * (s.depth === 2 ? 1.4 : 1));
    for (let k = 0; k < n; k++) {
      const t = k / n, i = Math.min(11, Math.floor(t * 12)), f = t * 12 - i;
      const [ax, ay] = s.pts[i], [bx, by] = s.pts[i + 1];
      const x = ax + (bx - ax) * f, y = ay + (by - ay) * f, dir = Math.atan2(by - ay, bx - ax);
      for (const side of flat ? [-1, 1] : [-1, 1, 0]) {
        const a = dir + side * (flat ? 1.25 : 0.65) + (r() - 0.5) * 0.35, l = len * (0.7 + r() * 0.5) * (1 - t * 0.35);
        const p = paths[Math.min(tones - 1, Math.floor(r() * tones * (0.4 + 0.6 * t)))];
        p.moveTo(x, y); p.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      }
    }
  }
  for (let k = 0; k < tones; k++) {
    c.strokeStyle = hsl(hue + k * 3, sat, light + k * 5); c.lineWidth = flat ? 3.2 : 2.8;
    c.stroke(paths[k]);
  }
}
function pineTufts(c, S, r) {
  // bundles of long needles fanning out of short twigs
  for (let b = 0; b < 9; b++) {
    const cx = S * (0.2 + r() * 0.6), cy = S * (0.2 + r() * 0.6), base = -Math.PI / 2 + (r() - 0.5) * 1.6;
    c.strokeStyle = hsl(25, 35, 25); c.lineWidth = 4;
    c.beginPath(); c.moveTo(S * 0.5, S * 0.98); c.quadraticCurveTo(S * 0.5, (S + cy) / 2, cx, cy + 20); c.stroke();
    for (let k = 0; k < 4; k++) {
      const p = new Path2D(); c.strokeStyle = hsl(95 + k * 4, 34, 18 + k * 7); c.lineWidth = 2.6;
      for (let i = 0; i < 120; i++) {
        const a = base + (r() - 0.5) * 2.8, l = S * (0.1 + r() * 0.12);
        p.moveTo(cx, cy); p.quadraticCurveTo(cx + Math.cos(a) * l * 0.5, cy + Math.sin(a) * l * 0.5 - 6, cx + Math.cos(a) * l, cy + Math.sin(a) * l);
      }
      c.stroke(p);
    }
  }
}
function leafShape(c, x, y, ang, size, kind, fill, vein) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(size, size);
  c.beginPath();
  if (kind === 'maple') {
    // seven pointed lobes, deep sinuses
    const lobes = 7;
    for (let i = 0; i <= lobes * 2; i++) {
      const a = -Math.PI / 2 + (i / (lobes * 2) - 0.5) * Math.PI * 1.75, rad = i % 2 ? 0.32 : (i === lobes ? 1 : 0.78 + 0.18 * Math.cos(a + Math.PI / 2));
      const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
  } else if (kind === 'beech') {
    c.moveTo(0, 0.05); c.bezierCurveTo(0.42, -0.15, 0.35, -0.75, 0, -1); c.bezierCurveTo(-0.35, -0.75, -0.42, -0.15, 0, 0.05);
  } else {   // bamboo grass: long blade
    c.moveTo(0, 0); c.bezierCurveTo(0.16, -0.25, 0.14, -0.8, 0, -1.3); c.bezierCurveTo(-0.14, -0.8, -0.16, -0.25, 0, 0);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
  c.strokeStyle = vein; c.lineWidth = 0.035;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, kind === 'sasa' ? -1.2 : -0.9); c.stroke();
  if (kind === 'maple') for (const a of [-1.1, -0.5, 0.5, 1.1]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 0.7, -Math.cos(a) * 0.7); c.stroke(); }
  c.restore();
}
function leafCluster(c, S, r, kind) {
  // twigs from the bottom centre carrying leaves; front leaves lighter (the cluster reads as a volume)
  const n = kind === 'maple' ? 34 : kind === 'beech' ? 44 : 22;
  c.strokeStyle = kind === 'sasa' ? hsl(70, 35, 30) : hsl(20, 25, 24); c.lineWidth = 3;
  const tips = [];
  for (let t = 0; t < (kind === 'sasa' ? 5 : 6); t++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 1.9, l = S * (0.32 + r() * 0.16);
    const ex = S * 0.5 + Math.cos(a) * l, ey = S * 0.96 + Math.sin(a) * l;
    c.beginPath(); c.moveTo(S * 0.5, S * 0.98); c.quadraticCurveTo(S * 0.5 + Math.cos(a) * l * 0.3, S * 0.8, ex, ey); c.stroke();
    tips.push([ex, ey, a]);
  }
  for (let i = 0; i < n; i++) {
    const [tx, ty, ta] = tips[i % tips.length], f = r();
    const x = S * 0.5 + (tx - S * 0.5) * (0.35 + 0.65 * f) + (r() - 0.5) * S * 0.12, y = S * 0.96 + (ty - S * 0.96) * (0.35 + 0.65 * f) + (r() - 0.5) * S * 0.1;
    const depth = i / n;   // later leaves are in front: lighter
    let fill;
    if (kind === 'maple') { const h = [2, 8, 14, 22, 30][(r() * 5) | 0]; fill = hsl(h, 70 + r() * 15, 30 + depth * 18 + r() * 6); }
    else if (kind === 'beech') fill = hsl(78 + r() * 18, 45 + r() * 15, 24 + depth * 16 + r() * 5);
    else fill = hsl(85 + r() * 15, 38, 26 + depth * 14 + r() * 5);
    const size = S * (kind === 'maple' ? 0.075 : kind === 'beech' ? 0.07 : 0.15) * (0.75 + r() * 0.5);
    leafShape(c, x, y, ta + Math.PI / 2 + (r() - 0.5) * 1.2, size, kind, fill, 'rgba(0,0,0,0.25)');
  }
}
function fern(c, S, r) {
  for (let f = 0; f < 3; f++) {
    const a0 = -Math.PI / 2 + (f - 1) * 0.5 + (r() - 0.5) * 0.2, L = S * (0.78 - Math.abs(f - 1) * 0.12);
    let x = S * 0.5, y = S * 0.98, a = a0;
    const pts = [];
    for (let i = 0; i <= 24; i++) { pts.push([x, y, a]); a += 0.018 * (f - 1 || 0.6); x += Math.cos(a) * L / 24; y += Math.sin(a) * L / 24; }
    c.strokeStyle = hsl(80, 35, 24); c.lineWidth = 2.5; c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.stroke();
    for (let i = 2; i < 24; i++) {
      const [px, py, pa] = pts[i], l = S * 0.16 * Math.sin((i / 24) * Math.PI) * (1 - i / 30);
      for (const side of [-1, 1]) {
        const la = pa + side * 1.15;
        c.fillStyle = hsl(92 + r() * 10, 42, 24 + r() * 14);
        c.beginPath(); c.moveTo(px, py);
        // leaflet with little lobes
        for (let k = 0; k <= 6; k++) { const t = k / 6, w = Math.sin(t * Math.PI) * l * 0.22 * (k % 2 ? 0.7 : 1); c.lineTo(px + Math.cos(la) * l * t + Math.cos(la + 1.57) * w, py + Math.sin(la) * l * t + Math.sin(la + 1.57) * w); }
        for (let k = 6; k >= 0; k--) { const t = k / 6, w = Math.sin(t * Math.PI) * l * 0.22; c.lineTo(px + Math.cos(la) * l * t - Math.cos(la + 1.57) * w, py + Math.sin(la) * l * t - Math.sin(la + 1.57) * w); }
        c.fill();
      }
    }
  }
}

/** Copy the colour of opaque texels into the transparent ones around them (pull-push), keep the alpha. */
function bleed(img, S) {
  const d = img.data, N = S * S;
  const col = new Float32Array(N * 3), w = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = d[i * 4 + 3] / 255; w[i] = a > 0.5 ? 1 : 0; col[i * 3] = d[i * 4] * w[i]; col[i * 3 + 1] = d[i * 4 + 1] * w[i]; col[i * 3 + 2] = d[i * 4 + 2] * w[i]; }
  // pull: average down a pyramid, push: fill holes from coarser levels
  const levels = [{ s: S, c: col, w }];
  while (levels[levels.length - 1].s > 1) {
    const { s, c, w: ww } = levels[levels.length - 1], h = s >> 1, nc = new Float32Array(h * h * 3), nw = new Float32Array(h * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < h; x++) {
      let sw = 0, r = 0, g = 0, b = 0;
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const k = (y * 2 + dy) * s + x * 2 + dx; sw += ww[k]; r += c[k * 3]; g += c[k * 3 + 1]; b += c[k * 3 + 2]; }
      const k = y * h + x; nw[k] = sw; nc[k * 3] = r; nc[k * 3 + 1] = g; nc[k * 3 + 2] = b;
    }
    levels.push({ s: h, c: nc, w: nw });
  }
  { const top = levels[levels.length - 1]; if (top.w[0] > 0) { top.c[0] /= top.w[0]; top.c[1] /= top.w[0]; top.c[2] /= top.w[0]; } }
  for (let l = levels.length - 2; l >= 0; l--) {
    const { s, c, w: ww } = levels[l], up = levels[l + 1];
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const k = y * s + x;
      if (ww[k] > 0) { c[k * 3] /= ww[k]; c[k * 3 + 1] /= ww[k]; c[k * 3 + 2] /= ww[k]; ww[k] = 1; continue; }
      const u = (y >> 1) * up.s + (x >> 1);
      c[k * 3] = up.c[u * 3]; c[k * 3 + 1] = up.c[u * 3 + 1]; c[k * 3 + 2] = up.c[u * 3 + 2]; ww[k] = 1;
    }
  }
  for (let i = 0; i < N; i++) if (d[i * 4 + 3] < 128) { d[i * 4] = col[i * 3]; d[i * 4 + 1] = col[i * 3 + 1]; d[i * 4 + 2] = col[i * 3 + 2]; }
}

export function paintLeaves(S = 512) {
  const painters = [
    (c, r) => needleSpray(c, S, r, { hue: 100, sat: 38, light: 14, len: S * 0.04, density: 220, flat: false }),   // cedar
    (c, r) => needleSpray(c, S, r, { hue: 120, sat: 30, light: 13, len: S * 0.055, density: 190, flat: true }),      // fir
    (c, r) => pineTufts(c, S, r),
    (c, r) => leafCluster(c, S, r, 'maple'),
    (c, r) => leafCluster(c, S, r, 'beech'),
    (c, r) => fern(c, S, r),
    (c, r) => leafCluster(c, S, r, 'sasa'),
  ];
  const data = new Uint8Array(S * S * 4 * painters.length);
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d', { willReadFrequently: true });
  painters.forEach((paint, i) => {
    c.clearRect(0, 0, S, S);
    paint(c, rng(101 + i * 17));
    const img = c.getImageData(0, 0, S, S);
    bleed(img, S);
    data.set(img.data, i * S * S * 4);
  });
  const t = new THREE.DataArrayTexture(data, S, S, painters.length);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------- bark (tiles in both directions)
export function paintBark(W = 256, H = 512) {
  const out = new Uint8Array(W * H * 4 * 3);
  const r0 = rng(7);
  // periodic value noise
  const P = 64, perm = new Float32Array(P * P); for (let i = 0; i < P * P; i++) perm[i] = r0();
  const vn = (x, y, px, py) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const g = (i, j) => perm[(((j % py) + py) % py % P) * P + (((i % px) + px) % px % P)];
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
  const kinds = [
    // cedar: long reddish fibres, shallow vertical furrows
    (u, v) => { const f = vn(u * 24, v * 3, 24, 3) * 0.6 + vn(u * 64, v * 6, 64, 6) * 0.4; const h = Math.pow(f, 1.4); return [[0.36 + h * 0.2, 0.2 + h * 0.12, 0.13 + h * 0.08], h]; },
    // pine: plates separated by dark cracks, orange-grey
    (u, v) => {
      const cu = u * 6, cv = v * 5 + vn(u * 6, v * 5, 6, 5) * 0.8, iu = Math.floor(cu), iv = Math.floor(cv + (iu % 2) * 0.5);
      const fu = cu - iu, fv = cv + (iu % 2) * 0.5 - iv, edge = Math.min(fu, 1 - fu, fv * 0.6, (1 - fv) * 0.6);
      const crack = Math.min(1, edge * 9), n = vn(u * 40, v * 40, 40, 40);
      const h = crack * (0.6 + 0.4 * n);
      return [[0.2 + h * 0.36, 0.13 + h * 0.2, 0.1 + h * 0.12], h];
    },
    // smooth grey with darker patches and lenticels
    (u, v) => { const n = vn(u * 8, v * 8, 8, 8) * 0.6 + vn(u * 32, v * 16, 32, 16) * 0.4; const len = vn(u * 48, v * 90, 48, 90) > 0.86 ? 0.15 : 0; const h = 0.5 + n * 0.3 - len; return [[0.33 + n * 0.12 - len, 0.32 + n * 0.11 - len, 0.29 + n * 0.1 - len], h]; },
  ];
  kinds.forEach((k, l) => {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const [c, h] = k(x / W, y / H), o = (l * W * H + y * W + x) * 4;
      out[o] = Math.min(255, c[0] * 255); out[o + 1] = Math.min(255, c[1] * 255); out[o + 2] = Math.min(255, c[2] * 255);
      out[o + 3] = Math.max(0, Math.min(255, h * 255));
    }
  });
  const t = new THREE.DataArrayTexture(out, W, H, kinds.length);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
