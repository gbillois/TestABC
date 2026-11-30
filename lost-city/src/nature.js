import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { rng } from './util.js';
import { foliage, shared, weather, pbrMaterial } from './materials.js';
import { Instancer, xform } from './assets.js';
import { ROAD, LINE, DEPTH, EXTENT } from './city.js';

// leaf rectangles in the scanned atlas (pixels in a 1024 square, stem at the bottom edge)
const LEAVES = [[15, 20, 150, 410], [165, 20, 345, 400], [370, 30, 495, 370], [530, 50, 665, 370], [710, 20, 835, 420], [15, 640, 185, 1000], [220, 590, 365, 1000], [430, 615, 575, 1005]];

export function buildNature(ctx, city) {
  const { scene, bank, lib, growth } = ctx;
  const R = rng(9917);
  const colliders = [];   // { x, z, r }
  const inBuilding = (x, z, pad = 0) => city.buildings.some((b) => x > b.x0 - pad && x < b.x1 + pad && z > b.z0 - pad && z < b.z1 + pad);

  // ------------------------------------------------------------------ materials
  const gl = (url, srgb) => { const t = bank.tex(url, srgb); t.flipY = false; return t; };
  const T = 'assets/models/tree/';
  const leafTex = gl(T + 'leaf.png', true);
  const [trunkP, leafP, twigP] = lib.parts('tree', 'tree');
  const trunkMat = new THREE.MeshStandardMaterial({ map: gl(T + 'trunk_diff.jpg', true), normalMap: gl(T + 'trunk_nor.jpg'), roughnessMap: gl(T + 'trunk_arm.jpg'), roughness: 1, color: 0xb9ad9c });
  const leafMat = foliage(new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8, envMapIntensity: 0.5, color: 0xa9c47e }), { sway: 0.05, swayBase: 1.1, swayHeight: 2.2, translucency: 0.55 });
  const twigTex = gl(T + 'twig_diff.jpg', true); twigTex.repeat.set(15, 3.4); twigTex.offset.set(0, -2.4);
  const twigMat = foliage(new THREE.MeshStandardMaterial({ map: twigTex, roughness: 0.9, color: 0x9c8f7c, side: THREE.DoubleSide }), { sway: 0.05, swayBase: 1.1, swayHeight: 2.2, translucency: 0 });
  trunkP.material = trunkMat; leafP.material = leafMat; twigP.material = twigMat;

  const plantMats = new Map();
  const plant = (id, o = {}) => {
    for (const m of lib.materials(id)) {
      if (plantMats.has(m)) continue;
      m.transparent = false; m.alphaTest = 0; m.depthWrite = true; m.side = THREE.DoubleSide; m.roughness = Math.max(m.roughness, 0.6);
      if (o.color) m.color.set(o.color);
      foliage(m, { sway: o.sway ?? 0.02, swayBase: 0, swayHeight: o.height ?? 0.3, translucency: o.trans ?? 0.35 });
      m.userData.noShadow = o.noShadow ?? false;
      plantMats.set(m, true);
    }
  };
  plant('fern_02', { sway: 0.012, height: 0.4 });
  plant('weed_plant_02', { sway: 0.004, height: 0.1, noShadow: true });
  plant('nettle_plant', { sway: 0.012, height: 0.2, noShadow: true });
  plant('periwinkle_plant', { sway: 0.02, height: 0.4, noShadow: true, trans: 0.25 });
  plant('shrub_02', { sway: 0.05, height: 1.4, color: 0xd6e8b0 });

  // ------------------------------------------------------------------ trees
  const trees = new Instancer(90);
  const treeList = [];
  const addTree = (x, z, s, y = 0, solid = true) => {
    const yaw = R.range(0, Math.PI * 2);
    trees.add([trunkP, leafP, twigP], xform(x, y - 0.06 * s, z, yaw, new THREE.Vector3(s, s * R.range(0.9, 1.2), s), R.range(-0.05, 0.05), R.range(-0.05, 0.05)));
    treeList.push({ x, z, s, y });
    if (solid) colliders.push({ x, z, r: 0.34 * s });
  };
  // plaza guardians
  for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2 + R.range(-0.12, 0.12); addTree(Math.cos(a) * 11.6, Math.sin(a) * 11.6, R.range(2.7, 3.5)); }
  // trees that broke through the avenue and the cross street
  for (const axis of [0, 1]) for (let t = 20; t < EXTENT - 4; t += R.range(13, 22)) for (const s of [-1, 1]) {
    if (R.chance(0.25)) continue;
    const off = R.pick([-1, 1]) * R.range(3.6, 8.2), along = s * (t + R.range(-3, 3));
    const [x, z] = axis === 0 ? [off, along] : [along, off];
    addTree(x, z, R.range(2.2, 3.9));
  }
  // lots between houses and the wild ground behind them
  for (const l of city.lots) { addTree(l.x + R.range(-2, 2), l.z + R.range(-1, 1), R.range(2.4, 3.6)); }
  for (let i = 0; i < 46; i++) {
    const x = R.range(-150, 150), z = R.range(-150, 150);
    if (Math.abs(x) < LINE + DEPTH + 5 || Math.abs(z) < LINE + DEPTH + 5) continue;
    if (city.towers.some((t) => Math.abs(x - t.x) < t.hw + 3 && Math.abs(z - t.z) < t.hd + 3)) continue;
    addTree(x, z, R.range(3.0, 4.8), 0, false);
  }
  // saplings that took root on the roofs
  for (const b of city.buildings) if (R.chance(0.3)) addTree(R.range(b.x0 + 2.5, b.x1 - 2.5), R.range(b.z0 + 2.5, b.z1 - 2.5), R.range(0.9, 1.7), b.h - 0.9, false);
  const treeMeshes = trees.build(scene, { tag: 'tree' });

  // ------------------------------------------------------------------ ivy
  const ivy = buildIvy(city, R, leafTex);
  scene.add(ivy);

  // ------------------------------------------------------------------ ground cover
  const grassMat = foliage(new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.78, envMapIntensity: 0.5 }), { sway: 0.07, swayBase: 0.02, swayHeight: 0.6, translucency: 0.55 });
  grassMat.userData.noShadow = true;
  const grassSets = [[0.42, 15, 0.16], [0.6, 17, 0.2], [0.85, 13, 0.24], [0.3, 20, 0.2], [0.55, 16, 0.18]].map(([h, n, r], i) => [{ geometry: grassClump(rng(31 + i), h, n, r), material: grassMat, matrix: new THREE.Matrix4(), name: 'grass' }]);
  const ferns = ['a', 'b', 'c', 'd'].map((n) => lib.parts('fern_02', `fern_02_${n}`));
  const weeds = ['a', 'b', 'c', 'd', 'e'].map((n) => lib.parts('weed_plant_02', `weed_plant_02_${n}_LOD0`));
  const nettles = ['medium_a', 'medium_b', 'tall_a', 'tall_b'].map((n) => lib.parts('nettle_plant', `nettle_plant_${n}_LOD0`));
  const flowers = ['01', '02', '03', '04', '05'].map((n) => lib.parts('periwinkle_plant', `periwinkle_plant_${n}_LOD0`));
  const shrubs = ['a', 'b', 'c', 'd'].map((n) => lib.parts('shrub_02', `shrub_02_${n}`, { ground: true, center: true }));
  const cover = new Instancer(44), grass = new Instancer(44);
  let placed = 0;
  for (let i = 0; i < 400000 && placed < 34000; i++) {
    const along = R.range(-EXTENT - 4, EXTENT + 4), across = R.range(-25, 25);
    const [x, z] = R.chance(0.5) ? [across, along] : [along, across];
    const g = growth(x, z);
    if (g < 0.555 + R() * 0.1) continue;
    if (inBuilding(x, z, 0.15) || Math.hypot(x, z) < 7.3) continue;
    const yaw = R.range(0, 6.283), k = R();
    if (k < 0.86) grass.add(R.pick(grassSets), xform(x, 0, z, yaw, R.range(0.75, 1.5) * (0.8 + (g - 0.55) * 1.6)));
    else if (k < 0.89) cover.add(R.pick(ferns), xform(x, 0, z, yaw, R.range(0.7, 1.5)));
    else if (k < 0.92) cover.add(R.pick(weeds), xform(x, 0.01, z, yaw, R.range(1.8, 3.2)));
    else if (k < 0.955) cover.add(R.pick(nettles), xform(x, 0, z, yaw, R.range(3, 5.5)));
    else if (k < 0.985) { for (let j = 0; j < 3; j++) cover.add(R.pick(flowers), xform(x + R.range(-0.5, 0.5), 0, z + R.range(-0.5, 0.5), R.range(0, 6.28), R.range(1.2, 2.2))); }
    else cover.add(R.pick(shrubs), xform(x, 0, z, yaw, R.range(0.8, 1.6)));
    placed++;
  }
  // tufts in the pavement joints along the walls
  for (const f of city.facades) for (let X = 0.3; X < f.len; X += R.range(0.25, 1.1)) {
    if (R.chance(0.45)) continue;
    const off = R.range(0.05, 0.45), x = f.o.x + f.r.x * X + f.n.x * off, z = f.o.z + f.r.z * X + f.n.z * off;
    if (inBuilding(x, z, 0.02)) continue;
    if (R.chance(0.8)) grass.add(R.pick(grassSets), xform(x, 0.1, z, R.range(0, 6.28), R.range(0.7, 1.4)));
    else cover.add(R.pick(R.chance(0.5) ? ferns : nettles), xform(x, 0.1, z, R.range(0, 6.28), R.range(0.8, 1.4) * (R.chance(0.5) ? 1 : 3)));
  }
  const grassMeshes = grass.build(scene, { castShadow: false, tag: 'grass' });
  const coverMeshes = cover.build(scene, { tag: 'cover' });

  // ------------------------------------------------------------------ props
  const props = new Instancer(80);
  const one = (id, o) => lib.parts(id, id, o);
  const lampParts = one('street_lamp_01');
  for (const m of lib.materials('street_lamp_01')) if (/glass/.test(m.name)) { m.transparent = true; m.opacity = 0.35; m.depthWrite = false; m.userData.noShadow = true; }
  for (let t = 18; t < EXTENT; t += 24) for (const s of [-1, 1]) for (const e of [-1, 1]) {
    const lean = R.chance(0.3) ? R.range(0.08, 0.3) : R.range(0, 0.04);
    props.add(lampParts, xform(e * 6.6, 0.1, s * t, e > 0 ? Math.PI / 2 : -Math.PI / 2, 1.5, R.range(-1, 1) * lean, R.range(-1, 1) * lean));
    colliders.push({ x: e * 6.6, z: s * t, r: 0.3 });
    if (t > 24) { props.add(lampParts, xform(s * t, 0.1, e * 6.6, e > 0 ? 0 : Math.PI, 1.5, R.range(-1, 1) * lean, R.range(-1, 1) * lean)); colliders.push({ x: s * t, z: e * 6.6, r: 0.3 }); }
  }
  const car = lib.models.get('covered_car').nodes;
  const carParts = []; for (const n of car.keys()) { const node = car.get(n); for (const p of lib.parts('covered_car', n)) carParts.push({ ...p, matrix: new THREE.Matrix4().makeTranslation(node.position.x, node.position.y, node.position.z).multiply(p.matrix) }); }
  const cars = [[4.4, 26, 0.06], [-4.5, 44, 3.2], [4.1, 61, -0.12], [-3.9, -22, 3.05], [1.2, -48, 0.9], [4.6, -71, 0.02], [-4.4, 84, 3.3], [33, 4.3, 1.62], [58, -4.4, -1.5], [-41, 4.5, 1.5], [-70, -4.2, -1.66], [-2.5, 92, 0.6]];
  for (const [x, z, yaw] of cars) { props.add(carParts, xform(x, -0.05, z, yaw, 1.12, 0, R.range(-0.03, 0.03))); colliders.push({ x, z, r: 1.5 }, { x: x + Math.sin(yaw) * 1.5, z: z + Math.cos(yaw) * 1.5, r: 1.2 }, { x: x - Math.sin(yaw) * 1.5, z: z - Math.cos(yaw) * 1.5, r: 1.2 }); }
  const barrier = one('concrete_road_barrier', { ground: true, center: true });
  for (let i = 0; i < 6; i++) { const x = -5 + i * 1.9 + R.range(-0.1, 0.1), z = 36 + R.range(-0.5, 0.5) + (i > 3 ? 1.6 : 0); if (i === 2) continue; props.add(barrier, xform(x, 0, z, R.range(-0.25, 0.25), 1.15, 0, i === 4 ? 1.2 : 0)); colliders.push({ x, z, r: 0.8 }); }
  for (let i = 0; i < 4; i++) { const x = -52 + R.range(-0.4, 0.4), z = -4.5 + i * 1.9; props.add(barrier, xform(x, 0, z, Math.PI / 2 + R.range(-0.2, 0.2), 1.15)); colliders.push({ x, z, r: 0.8 }); }
  const hydrant = ['fire_hydrant_aged', 'fire_hydrant_cap_01_aged', 'fire_hydrant_cap_02_aged', 'fire_hydrant_cap_03_aged', 'fire_hydrant_chain_aged'].flatMap((n) => lib.parts('fire_hydrant', n));
  for (const m of lib.materials('fire_hydrant')) m.color.multiplyScalar(0.55);
  for (const [x, z] of [[6.7, 14], [-6.7, -33], [6.8, -64], [-6.7, 52], [28, 6.8], [-46, -6.7]]) { props.add(hydrant, xform(x, 0.12, z, R.range(0, 6), 1.25, R.range(-0.08, 0.08), R.range(-0.08, 0.08))); colliders.push({ x, z, r: 0.3 }); }
  const can = ['metal_trash_can_rust', 'metal_trash_can_rust_lid'].map((n) => lib.parts('metal_trash_can', n, { ground: true, center: true }));
  const bag = one('trashbag', { ground: true, center: true }), tyre = one('old_tyre', { center: true });
  const rocks = lib.nodeNames('rock_moss_set_01').map((n) => lib.parts('rock_moss_set_01', n, { center: true }));
  const stump = one('tree_stump_01', { center: true }), log = one('dead_tree_trunk', { center: true });
  const branches = lib.nodeNames('dry_branches_medium_01').map((n) => lib.parts('dry_branches_medium_01', n, { center: true }));
  for (const f of city.facades) {
    if (!f.front) continue;
    for (let X = 1.5; X < f.len; X += R.range(4, 11)) {
      const off = R.range(0.5, 1.6), x = f.o.x + f.r.x * X + f.n.x * off, z = f.o.z + f.r.z * X + f.n.z * off, k = R();
      if (k < 0.2) { props.add(can[0], xform(x, 0.16, z, R.range(0, 6))); if (R.chance(0.6)) props.add(can[1], xform(x + R.range(-0.8, 0.8), 0.2, z + R.range(-0.8, 0.8), R.range(0, 6), 1, R.range(-0.4, 0.4))); colliders.push({ x, z, r: 0.35 }); }
      else if (k < 0.42) { for (let j = 0; j < R.int(1, 4); j++) props.add(bag, xform(x + R.range(-0.5, 0.5), 0.14, z + R.range(-0.5, 0.5), R.range(0, 6), R.range(0.9, 1.3))); }
      else if (k < 0.55) { for (let j = 0; j < R.int(1, 3); j++) props.add(tyre, xform(x + R.range(-0.3, 0.3), 0.26 + j * 0.2, z + R.range(-0.3, 0.3), R.range(0, 6), 1.1, Math.PI / 2 + R.range(-0.15, 0.15))); }
      else if (k < 0.9) { // fallen masonry
        for (let j = 0; j < R.int(2, 6); j++) props.add(R.pick(rocks), xform(x + R.range(-1.4, 1.4), R.range(0.0, 0.25), z + R.range(-1.4, 1.4), R.range(0, 6), R.range(0.16, 0.62), R.range(-0.6, 0.6), R.range(-0.6, 0.6)));
      }
    }
  }
  // rubble heaps in the roadway, fallen trunks, stumps, dead wood
  for (const [x, z, n, s] of [[-2.5, 12, 7, 0.7], [3, -15, 9, 0.8], [-1, 70, 12, 1.0], [2.5, -92, 14, 1.1], [44, 1, 9, 0.8], [-63, -1.5, 11, 0.9], [-4.2, -56, 6, 0.6], [12.5, -12.5, 8, 0.7]]) {
    for (let j = 0; j < n; j++) { const a = R.range(0, 6.28), d = R.range(0, 2.6) * s; props.add(R.pick(rocks), xform(x + Math.cos(a) * d, R.range(0, 0.45) * s * (1 - d / (3 * s)), z + Math.sin(a) * d, R.range(0, 6), R.range(0.25, 1.0) * s, R.range(-0.7, 0.7), R.range(-0.7, 0.7))); }
    colliders.push({ x, z, r: 1.3 * s });
  }
  for (const [x, z, yaw, s] of [[-1.5, -31, 1.25, 3.6], [3.2, 52, 0.3, 3.0], [-24, 2.5, 0.1, 3.2], [72, -2, 1.9, 2.8]]) { props.add(log, xform(x, 0.42 * s / 3, z, yaw, s, 0, 0.04)); for (let k = -1; k <= 1; k++) colliders.push({ x: x + Math.cos(yaw) * k * s * 0.9, z: z - Math.sin(yaw) * k * s * 0.9, r: 0.55 }); }
  for (const [x, z] of [[7.8, -8], [-8.4, 31], [8.1, 77], [-7.7, -79], [36, 8.2], [-30, -8]]) { props.add(stump, xform(x, 0.2, z, R.range(0, 6), R.range(1.0, 1.5))); colliders.push({ x, z, r: 0.8 }); }
  for (let i = 0; i < 90; i++) {
    const t = treeList[R.int(0, treeList.length - 1)]; if (t.y > 0) continue;
    const a = R.range(0, 6.28), d = R.range(1, 5);
    props.add(R.pick(branches), xform(t.x + Math.cos(a) * d, 0.08, t.z + Math.sin(a) * d, R.range(0, 6), R.range(1.2, 2.6), R.range(-0.1, 0.1)));
  }
  // air-conditioning units still clinging to the walls
  const ac = lib.parts('exterior_aircon_unit', 'exterior_aircon_unit_rusted');
  for (const m of lib.materials('exterior_aircon_unit')) if (m.transparent) { m.transparent = false; m.alphaTest = 0.5; }
  for (const f of city.facades) {
    if (!f.front) continue;
    for (let i = 0; i < f.len / 3; i++) for (let fl = 1; fl < (f.h - 1) / 3; fl++) {
      if (!R.chance(0.07)) continue;
      const X = i * 3 + 2.72, x = f.o.x + f.r.x * X + f.n.x * 0.24, z = f.o.z + f.r.z * X + f.n.z * 0.24;
      props.add(ac, xform(x, fl * 3 + 0.75, z, f.yaw, 1.0, 0, R.range(-0.12, 0.12)));
    }
  }
  // the statue the city was built around
  const statue = one('gothic_statue', { ground: true, center: true });
  for (const m of lib.materials('gothic_statue')) { m.envMapIntensity = 0.8; }
  props.add(statue, xform(0, 2.45, 0, Math.PI, 2.3));
  colliders.push({ x: 0, z: 0, r: 2.5 });
  const propMeshes = props.build(scene, { tag: 'prop' });

  // ------------------------------------------------------------------ fire escapes
  const fe = lib.models.get('modular_fire_escape').scene;
  fe.updateMatrixWorld(true);
  const feBox = new THREE.Box3().setFromObject(fe);
  let feCount = 0;
  for (const f of city.facades) {
    if (!f.front || f.len < 12 || f.h < 13 || feCount >= 7 || !R.chance(0.45)) continue;
    const g = fe.clone(true);
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    const holder = new THREE.Group(); holder.add(g);
    g.position.set(-(feBox.min.x + feBox.max.x) / 2, -feBox.min.y, -feBox.min.z);
    const X = 3 * R.int(1, Math.floor(f.len / 3) - 1);
    holder.position.set(f.o.x + f.r.x * X + f.n.x * 0.05, 3.4, f.o.z + f.r.z * X + f.n.z * 0.05);
    holder.rotation.y = f.yaw;
    scene.add(holder); feCount++;
  }

  // ------------------------------------------------------------------ water in the old fountain
  const wn = waterNormals();
  const water = new Water(new THREE.CircleGeometry(6.25, 64), {
    textureWidth: 1024, textureHeight: 1024, waterNormals: wn, sunDirection: shared.uSunDir.value.clone(),
    sunColor: 0xffc890, waterColor: 0x0b1f1a, distortionScale: 0.55, fog: false, alpha: 1,
  });
  water.rotation.x = -Math.PI / 2; water.position.y = 0.34;
  water.material.uniforms.size.value = 3.2;
  scene.add(water);
  const pond = new THREE.Mesh(new THREE.CircleGeometry(6.25, 64).rotateX(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: 0x0c1f1b, roughness: 0.04, metalness: 0, normalMap: wn, normalScale: new THREE.Vector2(0.12, 0.12) }));
  pond.position.y = 0.34; pond.visible = false; pond.material.normalMap.repeat?.set(3, 3); scene.add(pond);

  // lily pads and duckweed on the basin
  const padGeo = new THREE.CircleGeometry(1, 14, 0.35, Math.PI * 2 - 0.5).rotateX(-Math.PI / 2);
  const pads = new THREE.InstancedMesh(padGeo, new THREE.MeshStandardMaterial({ color: 0x4d7a2c, roughness: 0.5, side: THREE.DoubleSide }), 90);
  for (let i = 0; i < 90; i++) { const a = R.range(0, 6.28), d = 2.6 + Math.pow(R(), 0.6) * 3.4; pads.setMatrixAt(i, xform(Math.cos(a) * d, 0.348, Math.sin(a) * d, R.range(0, 6.28), R.range(0.08, 0.3))); pads.setColorAt(i, new THREE.Color().setHSL(R.range(0.2, 0.3), R.range(0.45, 0.7), R.range(0.18, 0.32))); }
  pads.receiveShadow = true; scene.add(pads);

  // ------------------------------------------------------------------ atmosphere: motes, drifting leaves, birds
  const motes = buildMotes(R);
  scene.add(motes);
  const leavesFx = buildFallingLeaves(R, leafTex);
  scene.add(leavesFx);
  const birds = buildBirds(R);
  scene.add(birds);

  return { colliders, water, pond, treeMeshes, grassMeshes, coverMeshes, propMeshes, ivy, motes, leavesFx, birds, treeList };
}

// ---------------------------------------------------------------------- ivy
function buildIvy(city, R, leafTex) {
  const p = [], n = [], uv = [], idx = [], col = [];
  const a = new THREE.Vector3(), tip = new THREE.Vector3(), wv = new THREE.Vector3(), c = new THREE.Vector3(), nn = new THREE.Vector3();
  const leaf = (f, X, Y, size) => {
    const ang = R.range(-1.2, 1.2) + Math.PI;                 // tips hang downwards
    const tilt = R.range(0.15, 0.8);
    a.set(f.r.x * Math.sin(ang), Math.cos(ang), f.r.z * Math.sin(ang));
    tip.copy(a).multiplyScalar(Math.cos(tilt)).addScaledVector(f.n, Math.sin(tilt)).normalize();
    wv.crossVectors(f.n, a).normalize();
    c.set(f.o.x + f.r.x * X, Y, f.o.z + f.r.z * X).addScaledVector(f.n, R.range(0.03, 0.2));
    nn.copy(f.n).multiplyScalar(0.75).add(new THREE.Vector3(0, 0.55, 0)).addScaledVector(wv, R.range(-0.3, 0.3)).normalize();
    const L = LEAVES[R.int(0, LEAVES.length - 1)], hw = size * 0.5 * (L[2] - L[0]) / (L[3] - L[1]) * 1.25;
    const i = p.length / 3;
    p.push(c.x - wv.x * hw, c.y - wv.y * hw, c.z - wv.z * hw, c.x + wv.x * hw, c.y + wv.y * hw, c.z + wv.z * hw,
      c.x + wv.x * hw + tip.x * size, c.y + wv.y * hw + tip.y * size, c.z + wv.z * hw + tip.z * size, c.x - wv.x * hw + tip.x * size, c.y - wv.y * hw + tip.y * size, c.z - wv.z * hw + tip.z * size);
    for (let k = 0; k < 4; k++) n.push(nn.x, nn.y, nn.z);
    const u0 = L[0] / 1024, u1 = L[2] / 1024, v0 = L[1] / 1024, v1 = L[3] / 1024;
    uv.push(u0, v1, u1, v1, u1, v0, u0, v0);
    const shade = R.range(0.55, 1.0), warm = R.chance(0.08) ? 1 : 0;
    for (let k = 0; k < 4; k++) col.push(shade * (warm ? 1.25 : 0.62), shade * (warm ? 0.75 : 0.95), shade * (warm ? 0.3 : 0.42));
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  };
  for (const f of city.facades) {
    const amount = f.front ? (R.chance(0.7) ? R.range(0.15, 0.8) : 0) : R.range(0.5, 1.2);
    if (amount <= 0) continue;
    const vines = Math.round(f.len * 1.0 * amount);
    for (let v = 0; v < vines; v++) {
      const fromTop = R.chance(0.3);
      let X = R.range(0.2, f.len - 0.2), Y = fromTop ? f.h : 0.1, dir = 0;
      const reach = fromTop ? R.range(2, f.h * 0.6) : R.range(3, f.h * R.range(0.5, 1.05));
      const spread = R.range(0.3, 0.9);
      for (let s = 0; s < reach / 0.2; s++) {
        dir = dir * 0.9 + R.range(-0.35, 0.35);
        X += Math.sin(dir) * 0.2; Y += (fromTop ? -1 : 1) * Math.cos(dir) * 0.2;
        if (X < 0.1 || X > f.len - 0.1 || Y < 0.05 || Y > f.h + 0.3) break;
        const k = R.int(1, 3);
        for (let j = 0; j < k; j++) leaf(f, X + R.range(-spread, spread), Y + R.range(-0.25, 0.25), R.range(0.26, 0.52));
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  const mat = foliage(new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.4, side: THREE.DoubleSide, vertexColors: true, roughness: 0.85, envMapIntensity: 0.35 }), { sway: 0.012, swayBase: -1, swayHeight: 0.5, translucency: 0.3 });
  const mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = true; mesh.castShadow = false; mesh.userData.leafCount = idx.length / 6;
  return mesh;
}

// ---------------------------------------------------------------------- grass
function grassClump(R, height, blades, radius) {
  const p = [], n = [], c = [], idx = [], SEG = 4;
  for (let b = 0; b < blades; b++) {
    const a = R.range(0, 6.283), d = Math.sqrt(R()) * radius, bx = Math.cos(a) * d, bz = Math.sin(a) * d;
    const h = height * R.range(0.55, 1.15), w = R.range(0.008, 0.016) * (0.6 + height), face = R.range(0, 6.283);
    const lean = R.range(0.05, 0.55) * h, la = a + R.range(-0.8, 0.8), dry = R.chance(0.14) ? 1 : 0, tone = R.range(0.75, 1.15);
    const sx = Math.cos(face), sz = Math.sin(face), lx = Math.cos(la), lz = Math.sin(la), base = p.length / 3;
    for (let s = 0; s <= SEG; s++) {
      const t = s / SEG, y = h * t, off = lean * t * t, ww = w * (1 - t * t * 0.92);
      const cx = bx + lx * off, cz = bz + lz * off;
      p.push(cx - sx * ww, y, cz - sz * ww, cx + sx * ww, y, cz + sz * ww);
      const nx = -sz * 0.35 + lx * 0.25 * t, nz = sx * 0.35 + lz * 0.25 * t, l = Math.hypot(nx, 0.9, nz);
      n.push(nx / l, 0.9 / l, nz / l, nx / l, 0.9 / l, nz / l);
      const g0 = [0.035, 0.07, 0.018], g1 = dry ? [0.36, 0.30, 0.11] : [0.15, 0.25, 0.055];
      const k = Math.pow(t, 0.8);
      for (let q = 0; q < 2; q++) c.push((g0[0] + (g1[0] - g0[0]) * k) * tone, (g0[1] + (g1[1] - g0[1]) * k) * tone, (g0[2] + (g1[2] - g0[2]) * k) * tone);
      if (s < SEG) { const i = base + s * 2; idx.push(i, i + 1, i + 3, i, i + 3, i + 2); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  g.setIndex(idx); g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

// ---------------------------------------------------------------------- water normal map
function waterNormals() {
  const n = 256, h = new Float32Array(n * n), r = rng(5);
  for (let o = 0; o < 5; o++) {
    const f = 3 << o, amp = 1 / (1 << o), ph = [r() * 6.28, r() * 6.28, r() * 6.28, r() * 6.28];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / n * 6.2832, v = y / n * 6.2832;
      h[y * n + x] += amp * (Math.sin(u * f + ph[0] + Math.sin(v * (f - 1) + ph[1]) * 1.3) + Math.cos(v * f + ph[2] + Math.cos(u * (f + 1) + ph[3]) * 1.1));
    }
  }
  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n], dy = h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x];
    const v = new THREE.Vector3(-dx * 1.6, -dy * 1.6, 1).normalize(), i = (y * n + x) * 4;
    d[i] = (v.x * 0.5 + 0.5) * 255; d[i + 1] = (v.y * 0.5 + 0.5) * 255; d[i + 2] = (v.z * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------------- sunlit dust and pollen
function buildMotes(R) {
  const N = 2600, pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = R.range(-1, 1); pos[i * 3 + 1] = R.range(0, 1); pos[i * 3 + 2] = R.range(-1, 1); seed[i] = R(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uTime: shared.uTime, uSunDir: shared.uSunDir, uSunColor: shared.uSunColor, uScale: { value: 1 }, uAmount: { value: 1 } },
    vertexShader: /* glsl */`
      uniform float uTime; uniform float uScale; attribute float aSeed; varying float vA; varying float vS;
      void main() {
        vec3 box = vec3( 34.0, 16.0, 34.0 );
        vec3 p = position * box;
        p.x += sin( uTime * 0.13 + aSeed * 40.0 ) * 1.6 + uTime * 0.22;
        p.y += sin( uTime * 0.21 + aSeed * 71.0 ) * 0.9 - uTime * 0.03 * ( aSeed - 0.3 );
        p.z += cos( uTime * 0.11 + aSeed * 23.0 ) * 1.6;
        vec3 c = cameraPosition;
        p.xz = mod( p.xz - c.xz + box.xz, box.xz * 2.0 ) - box.xz + c.xz;
        p.y = mod( p.y, box.y ) + 0.1;
        vec4 mv = viewMatrix * vec4( p, 1.0 );
        gl_Position = projectionMatrix * mv;
        float d = - mv.z;
        gl_PointSize = uScale * ( 1.4 + aSeed * 2.6 ) * 20.0 / max( d, 0.5 );
        vA = smoothstep( 0.6, 3.0, d ) * ( 1.0 - smoothstep( 22.0, 34.0, d ) );
        vS = aSeed;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uSunColor; uniform float uTime; uniform float uAmount; varying float vA; varying float vS;
      void main() {
        float r = length( gl_PointCoord - 0.5 );
        float a = smoothstep( 0.5, 0.0, r );
        float tw = 0.55 + 0.45 * sin( uTime * ( 1.0 + vS * 2.0 ) + vS * 90.0 );
        gl_FragColor = vec4( uSunColor * 0.5 * a * a * vA * tw * uAmount, 1.0 );
      }`,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 5;
  return pts;
}

// ---------------------------------------------------------------------- leaves drifting down the avenue
function buildFallingLeaves(R, leafTex) {
  const N = 220, L = LEAVES[1];
  const quad = new THREE.PlaneGeometry(0.085, 0.16);
  const uv = quad.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (L[0] + uv.getX(i) * (L[2] - L[0])) / 1024, (L[3] - uv.getY(i) * (L[3] - L[1])) / 1024);
  const g = new THREE.InstancedBufferGeometry().copy(quad); g.instanceCount = N;
  const off = new Float32Array(N * 4); for (let i = 0; i < N; i++) { off[i * 4] = R(); off[i * 4 + 1] = R(); off[i * 4 + 2] = R(); off[i * 4 + 3] = R(); }
  g.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 4));
  const m = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: { uTime: shared.uTime, tMap: { value: leafTex }, uSunColor: shared.uSunColor, fogColor: { value: new THREE.Color() } }, fog: false,
    vertexShader: /* glsl */`
      uniform float uTime; attribute vec4 aOff; varying vec2 vUv; varying float vShade;
      mat2 rot( float a ) { float s = sin( a ), c = cos( a ); return mat2( c, - s, s, c ); }
      void main() {
        vUv = uv;
        float t = uTime * ( 0.25 + aOff.w * 0.3 ) + aOff.x * 100.0;
        vec3 box = vec3( 30.0, 18.0, 30.0 );
        vec3 base = vec3( aOff.x, aOff.y, aOff.z ) * 2.0 - 1.0;
        vec3 c = base * box;
        c.y = box.y - mod( t * 1.6 + aOff.y * box.y, box.y );
        c.x += sin( t * 1.3 + aOff.z * 9.0 ) * 1.4 + uTime * 0.35;
        c.z += cos( t * 1.1 + aOff.x * 7.0 ) * 1.4;
        c.xz = mod( c.xz - cameraPosition.xz + box.xz, box.xz * 2.0 ) - box.xz + cameraPosition.xz;
        vec3 p = position;
        p.yz = rot( t * 2.3 + aOff.w * 6.0 ) * p.yz;
        p.xz = rot( t * 1.7 ) * p.xz;
        vShade = 0.55 + 0.45 * abs( sin( t * 2.3 + aOff.w * 6.0 ) );
        gl_Position = projectionMatrix * viewMatrix * vec4( c + p, 1.0 );
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tMap; uniform vec3 uSunColor; varying vec2 vUv; varying float vShade;
      void main() {
        vec4 t = texture2D( tMap, vUv );
        if ( t.a < 0.4 ) discard;
        gl_FragColor = vec4( t.rgb * vec3( 1.5, 1.05, 0.45 ) * vShade * ( 0.35 + uSunColor * 0.5 ), 1.0 );
      }`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
  return mesh;
}

// ---------------------------------------------------------------------- birds wheeling above the rooftops
function buildBirds(R) {
  const N = 26;
  const g0 = new THREE.BufferGeometry();
  g0.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.25, 0, 0, -0.25, -0.75, 0, -0.05, 0, 0, 0.25, 0.75, 0, -0.05, 0, 0, -0.25], 3));
  g0.setAttribute('aWing', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 0], 1));
  const g = new THREE.InstancedBufferGeometry().copy(g0); g.instanceCount = N;
  const off = new Float32Array(N * 4); for (let i = 0; i < N; i++) { off[i * 4] = R(); off[i * 4 + 1] = R(); off[i * 4 + 2] = R(); off[i * 4 + 3] = R(); }
  g.setAttribute('aOff', new THREE.InstancedBufferAttribute(off, 4));
  const m = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, fog: false, uniforms: { uTime: shared.uTime },
    vertexShader: /* glsl */`
      uniform float uTime; attribute vec4 aOff; attribute float aWing;
      void main() {
        float flock = floor( aOff.x * 3.0 );
        float t = uTime * ( 0.10 + flock * 0.02 ) + flock * 2.1 + aOff.y * 0.5;
        float rad = 34.0 + flock * 22.0 + aOff.z * 9.0;
        vec3 c = vec3( cos( t ) * rad + flock * 20.0 - 20.0, 34.0 + flock * 9.0 + aOff.w * 7.0 + sin( t * 3.0 + aOff.y * 6.0 ) * 2.0, sin( t ) * rad - 30.0 );
        vec3 fwd = vec3( - sin( t ), 0.0, cos( t ) ), side = vec3( fwd.z, 0.0, - fwd.x );
        vec3 p = position;
        float flap = sin( uTime * ( 7.0 + aOff.w * 3.0 ) + aOff.y * 20.0 );
        p.y += aWing * flap * 0.42;
        vec3 w = c + side * p.x * 1.1 + vec3( 0.0, p.y, 0.0 ) + fwd * p.z * 1.1;
        gl_Position = projectionMatrix * viewMatrix * vec4( w, 1.0 );
      }`,
    fragmentShader: `void main() { gl_FragColor = vec4( 0.012, 0.012, 0.016, 1.0 ); }`,
  });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
  return mesh;
}
