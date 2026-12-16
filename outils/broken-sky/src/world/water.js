// Cours d'eau : un ruban qui suit chaque rivière et ruisseau (water.json), avec des reflets du ciel.
import * as THREE from 'three';

export function buildWater(scene, data, terrain) {
  const mat = new THREE.MeshStandardMaterial({color: '#3f6f86', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.86});
  const meshes = [];
  for (const w of data.water.water) {
    const pts = w.points;
    if (pts.length < 2) continue;
    const pos = [], idx = [], uv = [];
    let along = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x, z, h] = pts[i];
      const [x2, z2] = pts[Math.min(pts.length - 1, i + 1)], [x0, z0] = pts[Math.max(0, i - 1)];
      const dx = x2 - x0, dz = z2 - z0, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l;
      const half = w.width / 2 + 0.6;
      // niveau : celui du fichier s'il est connu, sinon un peu sous la berge
      const y = h || Math.min(terrain.height(x + nx * half, z + nz * half), terrain.height(x - nx * half, z - nz * half)) - 0.35;
      pos.push(x + nx * half, y, z + nz * half, x - nx * half, y, z - nz * half);
      if (i) along += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      uv.push(0, along / 8, 1, along / 8);
      if (i < pts.length - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    scene.add(m); meshes.push(m);
  }
  let t = 0;
  return {meshes, update(dt) { t += dt; mat.color.setHSL(0.55, 0.36, 0.38 + Math.sin(t * 0.7) * 0.01); }};
}
