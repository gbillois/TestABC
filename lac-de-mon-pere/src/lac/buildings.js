// Bâtiments de la BD TOPO (IGN) : emprise et hauteur réelles, toit teinté par l'orthophoto.
import * as T from 'three';

export async function orthoSampler(src, level) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.width; c.height = img.height;
  const g = c.getContext('2d', {willReadFrequently: true});
  g.drawImage(img, 0, 0);
  const {data} = g.getImageData(0, 0, c.width, c.height);
  return (x, z, out) => {
    const u = (x - level.x0) / (level.x1 - level.x0), v = (z - level.z0) / (level.z1 - level.z0);
    const i = Math.max(0, Math.min(c.width - 1, Math.round(u * c.width)));
    const j = Math.max(0, Math.min(c.height - 1, Math.round(v * c.height)));
    const k = 4 * (i + j * c.width);
    return out.setRGB(data[k] / 255, data[k + 1] / 255, data[k + 2] / 255, T.SRGBColorSpace);
  };
}

export async function createBuildings(data, roofColor) {
  const pos = [], col = [];
  const wall = new T.Color(), roof = new T.Color(), tmp = new T.Color(), tile = new T.Color();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const b of data.buildings) {
    let ring = b.r;
    if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
    if (ring.length < 3) continue;
    let base = Infinity, cx = 0, cz = 0;
    for (const [x, z] of ring) { base = Math.min(base, data.heightAt(x, z)); cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    base -= .6;
    const top = base + .6 + Math.max(2.5, b.h);
    const industrial = b.u === 'Industriel' || b.u === 'Commercial et services' || b.n === 'Industriel, agricole ou commercial';
    const religious = b.u === 'Religieux';
    if (religious) wall.setHSL(.1, .1, .97);
    else if (industrial) wall.setHSL(.08, .05, .62 + .12 * rnd());
    else wall.setHSL(.09 + .03 * rnd(), .22 + .15 * rnd(), .7 + .12 * rnd());
    wall.convertSRGBToLinear();
    // Couleur du toit : moyenne de l'ortho sur quelques points intérieurs.
    roof.setRGB(0, 0, 0);
    const pts = [[cx, cz], ...ring.slice(0, 4).map(([x, z]) => [(x * 2 + cx) / 3, (z * 2 + cz) / 3])];
    for (const [x, z] of pts) roof.add(roofColor(x, z, tmp));
    roof.multiplyScalar(1 / pts.length);
    // Tuiles de terre cuite pour l'habitat : l'ortho, vue d'en haut et voilée, les rend trop pâles.
    if (!industrial && !religious && rnd() < .75) roof.lerp(tile.setRGB(.42, .12, .06), .7);
    for (let n = 0; n < ring.length; n++) {
      const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length];
      const quad = [[x1, base, z1], [x2, base, z2], [x2, top, z2], [x1, base, z1], [x2, top, z2], [x1, top, z1]];
      for (const p of quad) { pos.push(...p); col.push(wall.r, wall.g, wall.b); }
    }
    if (religious && b.h > 8) {
      // Clocher : tour blanche carrée au-dessus de la nef, coiffée d'une flèche sombre (photo 1).
      const w = 2.2, tw = top + .35 * b.h, tip = [cx, tw + .5 * b.h, cz];
      const sq = [[cx - w, cz - w], [cx + w, cz - w], [cx + w, cz + w], [cx - w, cz + w]];
      for (let n = 0; n < 4; n++) {
        const [ax, az] = sq[n], [bx, bz] = sq[(n + 1) % 4];
        for (const p of [[ax, top, az], [bx, top, bz], [bx, tw, bz], [ax, top, az], [bx, tw, bz], [ax, tw, az]]) { pos.push(...p); col.push(wall.r, wall.g, wall.b); }
        for (const p of [[ax, tw, az], [bx, tw, bz], tip]) { pos.push(...p); col.push(.035, .035, .04); }
      }
    }
    const shape = ring.map(([x, z]) => new T.Vector2(x, z));
    const faces = T.ShapeUtils.triangulateShape(shape, []);
    for (const f of faces) for (const i of f) {
      pos.push(ring[i][0], top, ring[i][1]);
      col.push(roof.r, roof.g, roof.b);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: .9, side: T.DoubleSide});
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'batiments';
  return mesh;
}
