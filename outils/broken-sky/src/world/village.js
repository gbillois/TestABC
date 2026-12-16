// Dawnglade provisoire : maisons, fontaine, moulins, pont, écurie, enclos, d'après places.json.
// Ces volumes simples seront remplacés par les modèles exportés d'Unreal (même emplacement).
import * as THREE from 'three';

const pxToM = ([px, py]) => ({x: (px - 800) * 2.5, z: (py - 500) * 2.5});
const M = (c, r = 0.85) => new THREE.MeshStandardMaterial({color: c, roughness: r});
const WALL = M('#e4d6b8'), TIMBER = M('#5a3b24'), ROOF = M('#8e4b33'), ROOF2 = M('#5d6670'), STONE = M('#9d978b'), WOOD = M('#7a5434');

function box(w, h, d, m) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; }

function house(w, d, h, roof = ROOF) {
  const g = new THREE.Group();
  const base = box(w, h, d, WALL); base.position.y = h / 2; g.add(base);
  // colombages
  for (const s of [-1, 1]) {
    const beam = box(w + 0.1, 0.18, 0.12, TIMBER); beam.position.set(0, h * 0.55, s * (d / 2 + 0.03)); g.add(beam);
    for (let i = -1; i <= 1; i++) { const p = box(0.16, h, 0.12, TIMBER); p.position.set(i * w * 0.45, h / 2, s * (d / 2 + 0.03)); g.add(p); }
  }
  const rh = Math.min(w, d) * 0.55;
  const shape = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.5, 0), new THREE.Vector2(d / 2 + 0.5, 0), new THREE.Vector2(0, rh)]);
  const r = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {depth: w + 0.8, bevelEnabled: false}), roof);
  r.rotation.y = Math.PI / 2; r.position.set(-(w + 0.8) / 2, h, 0); r.castShadow = r.receiveShadow = true; g.add(r);
  const door = box(1.1, 2.1, 0.15, TIMBER); door.position.set(0, 1.05, d / 2 + 0.05); g.add(door);
  const win = M('#2b3440', 0.3);
  for (const s of [-1, 1]) { const wdw = box(0.8, 0.8, 0.1, win); wdw.position.set(s * w * 0.28, h * 0.4, d / 2 + 0.05); g.add(wdw); }
  const chimney = box(0.7, rh + 1.2, 0.7, STONE); chimney.position.set(w * 0.3, h + (rh + 1.2) / 2, -d * 0.15); g.add(chimney);
  return g;
}

export function buildVillage(scene, data, terrain) {
  const group = new THREE.Group(); scene.add(group);
  const colliders = [];
  const square = data.place.pl_dawnglade_square;
  const sq = {x: square.cm[0] / 100, z: square.cm[1] / 100};
  const ground = (x, z) => terrain.height(x, z);
  const face = (g, x, z, tx, tz) => { g.rotation.y = Math.atan2(tx - x, tz - z); };

  for (const h of data.places.dawnglade_houses) {
    const p = pxToM(h.px);
    const big = /Sixth Chair|Bannerhouse|trainers|Stable|granary/.test(h.use);
    const w = big ? 12 : 8 + (h.plan_house % 3), d = big ? 9 : 6.5, ht = big ? 5 : 3.6;
    const g = house(w, d, ht, /Bannerhouse|Reeve/.test(h.use) ? ROOF2 : ROOF);
    // fondation pour rattraper la pente
    const y0 = Math.min(ground(p.x - w / 2, p.z - d / 2), ground(p.x + w / 2, p.z + d / 2), ground(p.x - w / 2, p.z + d / 2), ground(p.x + w / 2, p.z - d / 2));
    const y1 = Math.max(ground(p.x - w / 2, p.z - d / 2), ground(p.x + w / 2, p.z + d / 2), ground(p.x - w / 2, p.z + d / 2), ground(p.x + w / 2, p.z - d / 2));
    const plinth = box(w + 0.4, y1 - y0 + 0.6, d + 0.4, STONE); plinth.position.y = -(y1 - y0 + 0.6) / 2 + 0.3; g.add(plinth);
    g.position.set(p.x, y1, p.z);
    face(g, p.x, p.z, sq.x, sq.z);
    if (/Stable/.test(h.use)) face(g, p.x, p.z, p.x - 10, p.z);
    group.add(g);
    colliders.push({x: p.x, z: p.z, r: Math.hypot(w, d) / 2 * 0.85});
    g.userData.use = h.use;
  }

  // fontaine des Cinq Mains
  const f = data.place.pl_five_hands_fountain; const fx = f.cm[0] / 100, fz = f.cm[1] / 100, fy = ground(fx, fz);
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.8, 0.7, 24), STONE); basin.position.set(fx, fy + 0.35, fz); basin.castShadow = basin.receiveShadow = true; group.add(basin);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.3, 0.05, 24), new THREE.MeshStandardMaterial({color: '#4a7f95', roughness: 0.1, metalness: 0.2})); water.position.set(fx, fy + 0.62, fz); group.add(water);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 2.4, 10), STONE); pillar.position.set(fx, fy + 1.2, fz); pillar.castShadow = true; group.add(pillar);
  for (let i = 0; i < 5; i++) {   // cinq mains, une par peuple
    const a = (i / 5) * Math.PI * 2, hand = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M(['#d8a780', '#f1d8c4', '#8c7f9e', '#7d9a5a', '#b0743c'][i]));
    hand.position.set(fx + Math.cos(a) * 0.45, fy + 2.45, fz + Math.sin(a) * 0.45); group.add(hand);
  }
  colliders.push({x: fx, z: fz, r: 2.8});

  // pont de pierre sur le ruisseau du moulin
  const br = data.zone_plan.places.dawnglade_stream_bridge; const bx = br.cm[0] / 100, bz = br.cm[1] / 100;
  const deck = box(13, 0.6, 6.6, STONE); deck.position.set(bx, br.deck_m - 0.3, bz); group.add(deck);
  for (const s of [-1, 1]) { const wall = box(13, 0.7, 0.4, STONE); wall.position.set(bx, br.deck_m + 0.35, bz + s * 3.1); group.add(wall); }

  // moulin à eau (la Vieille Roue) et moulin à vent (les Hautes Voiles)
  const ow = data.place.pl_old_wheel; const wx = ow.cm[0] / 100, wz = ow.cm[1] / 100;
  const mill = house(9, 7, 5, ROOF); mill.position.set(wx - 6, ground(wx - 6, wz), wz); group.add(mill); colliders.push({x: wx - 6, z: wz, r: 5});
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.8, 16, 1, true), WOOD); wheel.rotation.z = Math.PI / 2; wheel.position.set(wx - 0.6, ground(wx, wz) + 2, wz); group.add(wheel);
  const ts = data.place.pl_tall_sails; const tx = ts.cm[0] / 100, tz = ts.cm[1] / 100, ty = ground(tx, tz);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 10, 12), WALL); tower.position.set(tx, ty + 5, tz); tower.castShadow = true; group.add(tower);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.5, 12), ROOF); cap.position.set(tx, ty + 11.2, tz); group.add(cap);
  const sails = new THREE.Group(); sails.position.set(tx, ty + 9.5, tz + 2.6); group.add(sails);
  for (let i = 0; i < 4; i++) { const s = box(0.9, 7, 0.08, M('#efe3c8')); s.position.y = 3.6; const arm = new THREE.Group(); arm.rotation.z = (i * Math.PI) / 2; arm.add(s); sails.add(arm); }
  colliders.push({x: tx, z: tz, r: 3.3});

  // portail de la vallée
  const vg = data.place.pl_valley_gate; const gx = vg.cm[0] / 100, gz = vg.cm[1] / 100, gy = ground(gx, gz);
  for (const s of [-1, 1]) { const post = box(0.6, 5, 0.6, TIMBER); post.position.set(gx, gy + 2.5, gz + s * 3.5); group.add(post); colliders.push({x: gx, z: gz + s * 3.5, r: 0.5}); }
  const lintel = box(0.7, 0.7, 8.4, TIMBER); lintel.position.set(gx, gy + 5, gz); group.add(lintel);

  // la Cour (terrain d'entraînement) et ses mannequins
  for (const o of [data.object.ob_training_dummy]) for (const pt of o.points) {
    const x = pt.cm[0] / 100, z = pt.cm[1] / 100, y = ground(x, z);
    const post = box(0.2, 1.6, 0.2, WOOD); post.position.set(x, y + 0.8, z); group.add(post);
    const sack = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.5, 4, 8), M('#b39a6a', 1)); sack.position.set(x, y + 1.4, z); sack.castShadow = true; group.add(sack);
  }

  // enclos de l'écurie
  const st = data.place.pl_oswins_stable; const sx = st.cm[0] / 100, sz = st.cm[1] / 100;
  const fence = (x0, z0, x1, z1) => {
    const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 2.5);
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n, z = z0 + ((z1 - z0) * i) / n, y = ground(x, z);
      const p = box(0.15, 1.3, 0.15, WOOD); p.position.set(x, y + 0.65, z); group.add(p);
      if (i < n) {
        const xn = x0 + ((x1 - x0) * (i + 1)) / n, zn = z0 + ((z1 - z0) * (i + 1)) / n;
        const rail = box(0.08, 0.1, Math.hypot(xn - x, zn - z), WOOD);
        rail.position.set((x + xn) / 2, (y + ground(xn, zn)) / 2 + 1.0, (z + zn) / 2); rail.rotation.y = Math.atan2(xn - x, zn - z); group.add(rail);
      }
    }
  };
  fence(sx + 6, sz - 14, sx + 26, sz - 14); fence(sx + 26, sz - 14, sx + 26, sz + 10); fence(sx + 26, sz + 10, sx + 6, sz + 10);

  // tables du marché
  const mk = data.place.pl_market_row; const mx = mk.cm[0] / 100, mz = mk.cm[1] / 100;
  const cloths = ['#a33b2b', '#2f6b8f', '#d2a43a', '#5d7d3a'];
  for (let i = 0; i < 4; i++) {
    const x = mx - 6 + i * 4, z = mz + 3, y = ground(x, z), stall = new THREE.Group();
    const t = box(2.6, 0.9, 1.2, WOOD); t.position.y = 0.45; stall.add(t);
    const awn = box(3, 0.08, 1.8, M(cloths[i])); awn.position.y = 2.3; awn.rotation.x = 0.15; stall.add(awn);
    for (const sx2 of [-1.3, 1.3]) { const p = box(0.1, 2.3, 0.1, WOOD); p.position.set(sx2, 1.15, -0.7); stall.add(p); }
    stall.position.set(x, y, z); group.add(stall); colliders.push({x, z, r: 1.3});
  }

  // tableau d'annonces et poteaux
  const nb = data.object.ob_notice_board.points[0]; const nx = nb.cm[0] / 100, nz = nb.cm[1] / 100;
  const board = box(1.6, 1.1, 0.12, WOOD); board.position.set(nx, ground(nx, nz) + 1.6, nz); group.add(board);
  const leg = box(0.12, 2, 0.12, TIMBER); leg.position.set(nx, ground(nx, nz) + 1, nz); group.add(leg);

  return {group, colliders, sails};
}

// Repères au loin : Highcrown sur son plateau (tours, flèche), d'après les volumes du plan.
export function buildHighcrown(scene, data, terrain) {
  const g = new THREE.Group(); scene.add(g);
  const hc = data.zone_plan.massing.highcrown;
  const stone = M('#c8c0ae');
  const sp = hc.spire, sx = sp.cm[0] / 100, sz = sp.cm[1] / 100, sy = terrain.height(sx, sz);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(4, sp.base_radius_m * 0.6, sp.height_m, 12), stone); spire.position.set(sx, sy + sp.height_m / 2, sz); g.add(spire);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(6, 30, 12), M('#5d6670')); tip.position.set(sx, sy + sp.height_m + 15, sz); g.add(tip);
  for (const t of hc.towers) {
    const x = t.cm[0] / 100, z = t.cm[1] / 100, y = terrain.height(x, z);
    const tw = new THREE.Mesh(new THREE.CylinderGeometry(t.radius_m, t.radius_m * 1.1, t.height_m, 12), stone); tw.position.set(x, y + t.height_m / 2, z); tw.castShadow = true; g.add(tw);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(t.radius_m * 1.2, t.radius_m * 1.6, 12), M('#5d6670')); cap.position.set(x, y + t.height_m + t.radius_m * 0.8, z); g.add(cap);
  }
  // remparts entre les tours (dans l'ordre du plan)
  const ring = hc.towers.slice(0, 4).map((t) => new THREE.Vector3(t.cm[0] / 100, 0, t.cm[1] / 100));
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], len = a.distanceTo(b);
    const w = new THREE.Mesh(new THREE.BoxGeometry(hc.wall_thickness_m, hc.wall_height_m, len), stone);
    const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2;
    w.position.set(mx, terrain.height(mx, mz) + hc.wall_height_m / 2, mz); w.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); g.add(w);
  }
  return g;
}
