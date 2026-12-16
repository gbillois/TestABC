// Relief : lecture de la hauteur (bilinéaire) et morceaux de terrain à niveau de détail variable.
import * as THREE from 'three';

export class Terrain {
  constructor(data, scene) {
    const t = data.terrain;
    this.n = t.size;
    this.extent = t.extent_m;
    this.step = (2 * this.extent) / (this.n - 1);
    this.h = new Float32Array(this.n * this.n);
    for (let i = 0; i < this.h.length; i++) this.h[i] = data.height[i] / 100 - 200;
    this.ground = data.ground;
    this.scene = scene;
    this.chunks = new Map();
    this.chunkSize = 128;
    this.material = makeMaterial();
  }

  // Hauteur du sol en (x, z), mètres.
  height(x, z) {
    const fx = (x + this.extent) / this.step, fz = (z + this.extent) / this.step;
    const i = Math.max(0, Math.min(this.n - 2, Math.floor(fx))), j = Math.max(0, Math.min(this.n - 2, Math.floor(fz)));
    const u = Math.min(1, Math.max(0, fx - i)), v = Math.min(1, Math.max(0, fz - j));
    const n = this.n, h = this.h, k = j * n + i;
    return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + n] * (1 - u) + h[k + n + 1] * u) * v;
  }

  normal(x, z, out = new THREE.Vector3()) {
    const e = 1.5;
    return out.set(this.height(x - e, z) - this.height(x + e, z), 2 * e, this.height(x, z - e) - this.height(x, z + e)).normalize();
  }

  // Masque du sol au plus proche : [route, champ, bois, eau] de 0 à 1.
  mask(x, z) {
    const i = Math.round((x + this.extent) / this.step), j = Math.round((z + this.extent) / this.step);
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return [0, 0, 0, 0];
    const o = (j * this.n + i) * 4, g = this.ground;
    return [g[o] / 255, g[o + 1] / 255, g[o + 2] / 255, g[o + 3] / 255];
  }

  // Met à jour les morceaux autour du point de vue.
  update(cx, cz) {
    const S = this.chunkSize, R = 1500;
    const want = new Map();
    const i0 = Math.floor((cx - R) / S), i1 = Math.floor((cx + R) / S);
    const j0 = Math.floor((cz - R) / S), j1 = Math.floor((cz + R) / S);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = (i + 0.5) * S, z = (j + 0.5) * S;
      if (Math.abs(x) > this.extent + S || Math.abs(z) > this.extent + S) continue;
      const d = Math.hypot(x - cx, z - cz);
      if (d > R) continue;
      const step = d < 260 ? 2 : d < 600 ? 4 : d < 1000 ? 8 : 16;
      want.set(`${i},${j}`, step);
    }
    for (const [key, c] of this.chunks) {
      if (want.get(key) !== c.step) { this.scene.remove(c.mesh); c.mesh.geometry.dispose(); this.chunks.delete(key); }
    }
    let built = 0;
    for (const [key, step] of want) {
      if (this.chunks.has(key)) continue;
      if (built++ > 6) break;   // quelques morceaux par image, pour ne pas saccader
      const [i, j] = key.split(',').map(Number);
      const mesh = this.buildChunk(i * S, j * S, S, step);
      this.scene.add(mesh);
      this.chunks.set(key, {mesh, step});
    }
  }

  buildChunk(x0, z0, S, step) {
    const n = Math.round(S / step) + 1;
    const pos = new Float32Array((n * n + 8 * n) * 3);
    const col = new Float32Array((n * n + 8 * n) * 3);
    const nor = new Float32Array((n * n + 8 * n) * 3);
    const uv = new Float32Array((n * n + 8 * n) * 2);
    const idx = [];
    const v = new THREE.Vector3(), c = new THREE.Color();
    let k = 0;
    const put = (x, y, z) => {
      pos.set([x, y, z], k * 3);
      this.normal(x, z, v); nor.set([v.x, v.y, v.z], k * 3);
      groundColour(this, x, z, y, v.y, c); col.set([c.r, c.g, c.b], k * 3);
      uv.set([x / 4, z / 4], k * 2);
      return k++;
    };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = x0 + i * step, z = z0 + j * step;
      put(x, this.height(x, z), z);
    }
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
      const a = j * n + i, b = a + 1, c2 = a + n, d = c2 + 1;
      idx.push(a, c2, b, b, c2, d);
    }
    // jupes sur les bords, pour cacher les fentes entre niveaux de détail
    const skirt = (list) => {
      for (let q = 0; q < list.length - 1; q++) {
        const a = list[q], b = list[q + 1];
        const a2 = put(pos[a * 3], pos[a * 3 + 1] - step * 1.5, pos[a * 3 + 2]);
        const b2 = put(pos[b * 3], pos[b * 3 + 1] - step * 1.5, pos[b * 3 + 2]);
        idx.push(a, b, a2, b, b2, a2, a, a2, b, b, a2, b2);
      }
    };
    const row = (j) => Array.from({length: n}, (_, i) => j * n + i);
    const colm = (i) => Array.from({length: n}, (_, j) => j * n + i);
    const before = k;
    skirt(row(0)); skirt(row(n - 1)); skirt(colm(0)); skirt(colm(n - 1));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, k * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor.subarray(0, k * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(col.subarray(0, k * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv.subarray(0, k * 2), 2));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.material);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    void before;
    return mesh;
  }
}

const GRASS = new THREE.Color('#6f8f3e'), GRASS2 = new THREE.Color('#8a9c46'), DRY = new THREE.Color('#a79a5a');
const ROAD = new THREE.Color('#a38a64'), FIELD = new THREE.Color('#c9b261'), ROCK = new THREE.Color('#8b8478');
const WOOD = new THREE.Color('#4f6a31'), SNOW = new THREE.Color('#e8ecef'), BED = new THREE.Color('#6b6450');

function groundColour(t, x, z, y, up, c) {
  const [road, field, wood, water] = t.mask(x, z);
  const n = noise(x * 0.05, z * 0.05);
  c.copy(GRASS).lerp(GRASS2, n);
  if (y > 150) c.lerp(DRY, Math.min(1, (y - 150) / 80) * 0.6);
  if (wood) c.lerp(WOOD, 0.7);
  if (field) c.lerp(FIELD, 0.75 + 0.2 * noise(x * 0.4, z * 0.02));
  if (road) c.lerp(ROAD, road);
  if (water) c.lerp(BED, 0.8);
  const slope = 1 - up;
  if (slope > 0.25) c.lerp(ROCK, Math.min(1, (slope - 0.25) * 4));
  if (y > 330) c.lerp(SNOW, Math.min(1, (y - 330) / 40));
  return c;
}

function noise(x, y) {
  const s = Math.sin(x * 1.7 + Math.sin(y * 1.3)) * Math.cos(y * 1.1 - Math.sin(x * 0.7));
  return 0.5 + 0.5 * s;
}

// Matériau du sol : couleurs par sommet, plus une fine texture de détail faite en code.
function makeMaterial() {
  const size = 256, cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d'), img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = 200 + Math.random() * 55;
    img.data.set([v, v, v, 255], i * 4);
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return new THREE.MeshStandardMaterial({vertexColors: true, map: tex, roughness: 0.95, metalness: 0});
}
