import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const _m = new THREE.Matrix4();

/** Loads glTF kits once and hands out instanceable parts (geometry + material + local matrix). */
export class ModelLib {
  constructor(manager) { this.loader = new GLTFLoader(manager); this.models = new Map(); }

  async load(ids) {
    await Promise.all(ids.map(async (id) => {
      const g = await this.loader.loadAsync(`assets/models/${id}/${id}.gltf`);
      const nodes = new Map();
      for (const node of g.scene.children) nodes.set(node.name, node);
      this.models.set(id, { scene: g.scene, nodes });
    }));
  }

  nodeNames(id) { return [...this.models.get(id).nodes.keys()]; }

  /**
   * Parts of one top-level node. The catalogue translation is dropped (kits lay pieces out in a row),
   * rotation and scale are kept. ground: rest on y=0, center: centre on x/z.
   */
  parts(id, name, o = {}) {
    const model = this.models.get(id);
    const node = model.nodes.get(name);
    if (!node) throw new Error(`node ${name} missing in ${id}`);
    const key = `${name}|${o.ground ? 1 : 0}${o.center ? 1 : 0}`;
    model.cache ??= new Map();
    if (model.cache.has(key)) return model.cache.get(key);
    const base = new THREE.Matrix4().compose(new THREE.Vector3(), node.quaternion, node.scale);
    const out = [];
    const box = new THREE.Box3();
    const visit = (obj, mat) => {
      if (obj.isMesh) {
        obj.geometry.computeBoundingBox();
        box.union(obj.geometry.boundingBox.clone().applyMatrix4(mat));
        out.push({ geometry: obj.geometry, material: obj.material, matrix: mat.clone(), name: obj.material.name });
      }
      for (const c of obj.children) { c.updateMatrix(); visit(c, mat.clone().multiply(c.matrix)); }
    };
    visit(node, base);
    if (o.ground || o.center) {
      const c = box.getCenter(new THREE.Vector3());
      const t = new THREE.Matrix4().makeTranslation(o.center ? -c.x : 0, o.ground ? -box.min.y : 0, o.center ? -c.z : 0);
      for (const p of out) p.matrix.premultiply(t);
      box.applyMatrix4(t);
    }
    out.box = box;
    model.cache.set(key, out);
    return out;
  }

  materials(id) {
    const set = new Set();
    this.models.get(id).scene.traverse((o) => { if (o.isMesh) set.add(o.material); });
    return [...set];
  }
}

/** Collects instance transforms and emits chunked InstancedMeshes so frustum culling still works. */
export class Instancer {
  constructor(chunk = 64) { this.entries = new Map(); this.chunk = chunk; }

  add(parts, matrix, filter) {
    const cx = Math.floor(matrix.elements[12] / this.chunk), cz = Math.floor(matrix.elements[14] / this.chunk);
    for (const p of parts) {
      if (filter && !filter(p)) continue;
      const key = `${p.geometry.uuid}|${p.material.uuid}|${cx},${cz}`;
      let e = this.entries.get(key);
      if (!e) { e = { part: p, mats: [] }; this.entries.set(key, e); }
      e.mats.push(_m.multiplyMatrices(matrix, p.matrix).clone());
    }
  }

  build(parent, o = {}) {
    const meshes = [];
    for (const e of this.entries.values()) {
      const mesh = new THREE.InstancedMesh(e.part.geometry, e.part.material, e.mats.length);
      for (let i = 0; i < e.mats.length; i++) mesh.setMatrixAt(i, e.mats[i]);
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere(); mesh.computeBoundingBox();
      const ud = e.part.material.userData;
      mesh.castShadow = (o.castShadow ?? true) && !ud.noShadow;
      mesh.receiveShadow = o.receiveShadow ?? true;
      mesh.userData.fullCount = e.mats.length;
      if (o.tag) mesh.userData.tag = o.tag;
      parent.add(mesh); meshes.push(mesh);
    }
    this.entries.clear();
    return meshes;
  }
}

const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _e = new THREE.Euler();
/** Matrix from position, yaw / tilt and scale. */
export function xform(x, y, z, yaw = 0, s = 1, tiltX = 0, tiltZ = 0) {
  _e.set(tiltX, yaw, tiltZ, 'YXZ');
  return new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e), typeof s === 'number' ? _s.set(s, s, s) : _s.copy(s));
}
