import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ARENA_R, PLATEAU_R, PATH, POND, WATER_Y, pathDist } from './Terrain.js';

/**
 * Everything that stands on the valley floor, placed by rules (not by hand), each with its obstacle circle:
 * pines (3 shapes, instanced), boulders (2 shapes, instanced), stone lanterns along the path, and a small
 * pavilion with a jetty on the pond. Draw calls stay low: one instanced mesh per shape.
 */
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/** A pine: tapered trunk + stacked, jagged needle cones, vertex-coloured (dark inside, warm on the rims). */
function pineGeometry(seed) {
  const r = rng(seed), parts = [];
  const H = 9 + r() * 5;
  const trunk = new THREE.CylinderGeometry(0.12, 0.32, H * 0.45, 7);
  trunk.translate(0, H * 0.225, 0);
  paint(trunk, [0.22, 0.15, 0.11], [0.33, 0.22, 0.15]);
  parts.push(trunk);
  const tiers = 6 + Math.floor(r() * 3);
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers, rad = (1 - t) * (2.4 + r() * 0.6) + 0.35, h = 2.2 + r() * 0.8;
    const c = new THREE.ConeGeometry(rad, h, 11, 3, true);
    const p = c.attributes.position;
    for (let k = 0; k < p.count; k++) {            // jagged rims, droop
      const x = p.getX(k), y = p.getY(k), z = p.getZ(k), a = Math.atan2(z, x);
      if (y < h * 0.4) { const rim = y < -h * 0.45, j = 1 + (rim ? 0.3 : 0.12) * Math.sin(a * 7 + i * 1.7) + (r() - 0.5) * (rim ? 0.32 : 0.12); p.setX(k, x * j); p.setZ(k, z * j); if (rim) p.setY(k, y - 0.35 * j + (r() - 0.5) * 0.3); }
      else if (y > h * 0.45) { p.setX(k, x + (r() - 0.5) * 0.08); p.setZ(k, z + (r() - 0.5) * 0.08); }
    }
    c.computeVertexNormals();
    c.translate(0, H * 0.3 + t * H * 0.66, 0);
    paint(c, [0.07, 0.12, 0.08], [0.2, 0.27, 0.13], h);
    parts.push(c);
  }
  return mergeGeometries(parts.map((g) => g.toNonIndexed()));
}
function paint(g, dark, light, h = 1) {
  g.computeBoundingBox();
  const p = g.attributes.position, col = [], y0 = g.boundingBox.min.y, y1 = g.boundingBox.max.y;
  for (let k = 0; k < p.count; k++) {
    const t = (p.getY(k) - y0) / Math.max(1e-3, y1 - y0), v = h > 1 ? 1 - t : t;
    // colours are written in sRGB (as picked by eye); vertex colours are linear
    for (let c = 0; c < 3; c++) col.push(Math.pow(dark[c] + (light[c] - dark[c]) * v, 2.2));
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
}
function boulderGeometry(seed) {
  const r = rng(seed), g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position;
  const planes = []; for (let i = 0; i < 7; i++) { const n = new THREE.Vector3(r() - 0.5, r() * 0.6 - 0.2, r() - 0.5).normalize(); planes.push([n, 0.62 + r() * 0.3]); }
  const v = new THREE.Vector3();
  for (let k = 0; k < p.count; k++) {
    v.fromBufferAttribute(p, k);
    for (const [n, d] of planes) { const e = v.dot(n) - d; if (e > 0) v.addScaledVector(n, -e); }   // cut along planes: worn faces
    v.y *= 0.7;
    p.setXYZ(k, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  paint(g, [0.36, 0.34, 0.32], [0.55, 0.52, 0.48]);
  return g;
}
function lanternGeometry() {
  const parts = [], add = (g, y, col) => { g.translate(0, y, 0); paint(g, col, col.map((c) => c * 1.15)); parts.push(g); };
  const stone = [0.6, 0.57, 0.52];
  add(new THREE.CylinderGeometry(0.42, 0.5, 0.25, 6), 0.12, stone);
  add(new THREE.CylinderGeometry(0.14, 0.18, 0.9, 8), 0.7, stone);
  add(new THREE.CylinderGeometry(0.38, 0.3, 0.16, 6), 1.22, stone);
  add(new THREE.BoxGeometry(0.42, 0.36, 0.42), 1.48, [0.3, 0.27, 0.24]);
  add(new THREE.ConeGeometry(0.62, 0.42, 6), 1.88, stone);
  add(new THREE.SphereGeometry(0.1, 8, 6), 2.12, stone);
  return mergeGeometries(parts.map((g) => g.index ? g.toNonIndexed() : g));
}

export class Scatter {
  constructor(scene, terrain, preset) {
    this.obstacles = [];          // { x, z, r }
    const T = terrain, r = rng(42);
    const vc = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const free = (x, z, rad) => {
      const d = Math.hypot(x, z);
      if (d < PLATEAU_R + 4) return false;
      if (pathDist(x, z)[0] < 3.5 + rad) return false;
      if (Math.hypot(x - POND.x, z - POND.z) < POND.r + 2 + rad) return false;
      if (T.h(x, z) < WATER_Y + 0.6) return false;
      for (const o of this.obstacles) if (Math.hypot(o.x - x, o.z - z) < o.r + rad + 0.6) return false;
      return true;
    };
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);

    // ---- pines: denser where the splat map says forest, never on steep rock, a few lonely ones near the path
    const shapes = [pineGeometry(1), pineGeometry(2), pineGeometry(3)];
    const lists = [[], [], []];
    for (let tries = 0, n = 0; tries < 20000 && n < preset.trees; tries++) {
      const a = r() * Math.PI * 2, d = PLATEAU_R + 6 + Math.sqrt(r()) * (175 - PLATEAU_R), x = Math.sin(a) * d, z = Math.cos(a) * d;
      const forest = T.splatAt(x, z, 3), sl = T.slope(x, z);
      if (sl > 0.35 || r() > 0.08 + forest * 0.9) continue;
      const sc = 0.75 + r() * 0.55;
      if (!free(x, z, 0.5 * sc)) continue;
      this.obstacles.push({ x, z, r: 0.45 * sc });
      lists[n % 3].push([x, T.h(x, z) - 0.2, z, sc, r() * 6.28]); n++;
    }
    shapes.forEach((g, i) => {
      const im = new THREE.InstancedMesh(g, vc, lists[i].length);
      lists[i].forEach(([x, y, z, sc, yaw], k) => { q.setFromAxisAngle(up, yaw); m.compose(p.set(x, y, z), q, s.set(sc, sc * (0.9 + 0.2 * ((k * 0.37) % 1)), sc)); im.setMatrixAt(k, m); });
      im.castShadow = true; im.receiveShadow = true;
      scene.add(im);
    });
    this.treeCount = lists.reduce((a, l) => a + l.length, 0);

    // ---- boulders: on slopes, at the pond, in small groups
    const rocks = [boulderGeometry(5), boulderGeometry(9)], rl = [[], []];
    for (let tries = 0, n = 0; tries < 8000 && n < preset.rocks; tries++) {
      const a = r() * Math.PI * 2, d = PLATEAU_R + 4 + Math.sqrt(r()) * 150, x = Math.sin(a) * d, z = Math.cos(a) * d;
      const sl = T.slope(x, z), dp = Math.hypot(x - POND.x, z - POND.z);
      if (r() > 0.15 + sl * 1.5 + (dp < POND.r + 6 ? 0.5 : 0)) continue;
      const sc = 0.4 + r() * r() * 2.2;
      if (!free(x, z, sc)) continue;
      this.obstacles.push({ x, z, r: sc * 0.85 });
      rl[n % 2].push([x, T.h(x, z) - sc * 0.25, z, sc, r() * 6.28]); n++;
    }
    rocks.forEach((g, i) => {
      const im = new THREE.InstancedMesh(g, vc, rl[i].length);
      rl[i].forEach(([x, y, z, sc, yaw], k) => { q.setFromAxisAngle(up, yaw); m.compose(p.set(x, y, z), q, s.set(sc, sc, sc)); im.setMatrixAt(k, m); });
      im.castShadow = true; im.receiveShadow = true;
      scene.add(im);
    });

    // ---- stone lanterns every ~11 m along the path, on alternating sides; their windows glow at dusk
    const lg = lanternGeometry(), spots = [];
    let acc = 6;
    for (let i = 0; i < PATH.length - 1; i++) {
      const [ax, az] = PATH[i], [bx, bz] = PATH[i + 1], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L, nz = (bx - ax) / L;
      for (; acc < L; acc += 11) {
        const side = spots.length % 2 ? 1 : -1, x = ax + (bx - ax) * acc / L + nx * 3.1 * side, z = az + (bz - az) * acc / L + nz * 3.1 * side;
        if (Math.hypot(x, z) < PLATEAU_R + 2) continue;
        spots.push([x, T.h(x, z) - 0.05, z]); this.obstacles.push({ x, z, r: 0.5 });
      }
      acc -= L;
    }
    const lm = new THREE.InstancedMesh(lg, vc, spots.length);
    spots.forEach(([x, y, z], k) => { m.compose(p.set(x, y, z), q.identity(), s.set(1, 1, 1)); lm.setMatrixAt(k, m); });
    lm.castShadow = true; scene.add(lm);
    this.glowMat = new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xff8a36, emissiveIntensity: 2.6 });
    const glow = new THREE.InstancedMesh(new THREE.BoxGeometry(0.3, 0.24, 0.44), this.glowMat, spots.length * 2);
    spots.forEach(([x, y, z], k) => {
      m.compose(p.set(x, y + 1.48, z), q.identity(), s.set(1, 1, 1)); glow.setMatrixAt(k * 2, m);
      m.compose(p.set(x, y + 1.48, z), q.setFromAxisAngle(up, Math.PI / 2), s.set(1, 1, 1)); glow.setMatrixAt(k * 2 + 1, m);
    });
    scene.add(glow);
    this.lanterns = spots;

    // ---- pavilion on the pond shore, with a jetty over the water
    this._pavilion(scene, T);
  }

  _pavilion(scene, T) {
    const end = PATH[PATH.length - 1], dir = new THREE.Vector2(POND.x - end[0], POND.z - end[1]).normalize();
    const cx = end[0] + dir.x * 3.5, cz = end[1] + dir.y * 3.5, y = Math.max(T.h(cx, cz), WATER_Y + 0.5);
    const red = new THREE.MeshStandardMaterial({ color: 0x8e1f18, roughness: 0.55 }), dark = new THREE.MeshStandardMaterial({ color: 0x1c1512, roughness: 0.7 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x5a3b28, roughness: 0.8 });
    const g = new THREE.Group(); g.position.set(cx, y, cz); g.rotation.y = Math.atan2(dir.x, dir.y);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5, 0.3, 5), wood); deck.position.y = 0.15; deck.receiveShadow = deck.castShadow = true; g.add(deck);
    for (const [px, pz] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 10), red); c.position.set(px, 1.9, pz); c.castShadow = true; g.add(c);
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 2.4, 10), wood); f.position.set(px, -0.9, pz); g.add(f);
    }
    // a hipped roof: a 4-sided pyramid turned to the deck, a thin eave board under it, a finial on top
    const roof = new THREE.ConeGeometry(4.1, 1.5, 4, 1, false, Math.PI / 4);
    const rm = new THREE.Mesh(roof, dark); rm.position.y = 4.3; rm.castShadow = true; g.add(rm);
    const eave = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.12, 5.9), dark); eave.position.y = 3.58; eave.castShadow = true; g.add(eave);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), red); fin.position.y = 5.1; g.add(fin);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.25, 4.7), red); beam.position.y = 3.4; g.add(beam);
    // jetty out over the water
    const jetty = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.2, 7), wood); jetty.position.set(0, 0.2, 6); jetty.castShadow = jetty.receiveShadow = true; g.add(jetty);
    for (const z of [3.5, 6, 8.5]) for (const x of [-0.7, 0.7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.6, 8), wood); p.position.set(x, -1.1, z); g.add(p); }
    scene.add(g);
    g.updateMatrixWorld(true);
    // walkable decks (raised floors) and their posts as obstacles
    const toW = (x, z) => new THREE.Vector3(x, 0, z).applyMatrix4(g.matrixWorld);
    this.decks = [{ o: g, hx: 2.5, hz: 2.5, cz: 0, y: y + 0.3 }, { o: g, hx: 0.8, hz: 3.5, cz: 6, y: y + 0.3 }];
    for (const [px, pz] of [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]]) { const w = toW(px, pz); this.obstacles.push({ x: w.x, z: w.z, r: 0.3 }); }
    this.pavilion = g;
  }

  /** Height of a raised deck under x, z, or -Infinity. */
  deckAt(x, z) {
    let best = -Infinity;
    for (const d of this.decks || []) {
      const l = d.o.worldToLocal(new THREE.Vector3(x, 0, z));
      if (Math.abs(l.x) <= d.hx && Math.abs(l.z - d.cz) <= d.hz) best = Math.max(best, d.y);
    }
    return best;
  }
}
