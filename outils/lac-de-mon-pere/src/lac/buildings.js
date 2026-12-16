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

export async function createBuildings(data, roofColor, {skip} = {}) {
  const pos = [], col = [], fac = [];
  const wall = new T.Color(), roof = new T.Color(), tmp = new T.Color(), tile = new T.Color();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const b of data.buildings) {
    if (skip && skip(b)) continue;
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
    if (religious) wall.setHSL(.1, .08, .98);
    else if (industrial) wall.setHSL(.08, .05, .62 + .12 * rnd());
    else wall.setHSL(.09 + .03 * rnd(), .15 + .15 * rnd(), .62 + .3 * rnd());
    wall.convertSRGBToLinear();
    if (religious) wall.multiplyScalar(1.6); // enduit blanc en plein soleil, la chapelle se détache sur le ciel
    // Couleur du toit : moyenne de l'ortho sur quelques points intérieurs.
    roof.setRGB(0, 0, 0);
    const pts = [[cx, cz], ...ring.slice(0, 4).map(([x, z]) => [(x * 2 + cx) / 3, (z * 2 + cz) / 3])];
    for (const [x, z] of pts) roof.add(roofColor(x, z, tmp));
    roof.multiplyScalar(1 / pts.length);
    // Tuiles de terre cuite pour l'habitat : l'ortho, vue d'en haut et voilée, les rend trop pâles.
    if (!industrial && !religious && rnd() < .8) roof.lerp(tile.setRGB(.45, .11, .05), .8);
    for (let n = 0; n < ring.length; n++) {
      const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length];
      const quad = [[x1, base, z1], [x2, base, z2], [x2, top, z2], [x1, base, z1], [x2, top, z2], [x1, top, z1]];
      // façade : abscisse le long du mur (m), hauteur au-dessus du sol (m), genre (1 habitation, 2 autre), graine
      const L = Math.hypot(x2 - x1, z2 - z1), kind = industrial || religious ? 2 : 1, sd = rnd();
      const uv = [[0, -.6], [L, -.6], [L, top - base - .6], [0, -.6], [L, top - base - .6], [0, top - base - .6]];
      for (let q = 0; q < 6; q++) { pos.push(...quad[q]); col.push(wall.r, wall.g, wall.b); fac.push(uv[q][0], uv[q][1], kind, sd); }
    }
    if (religious && b.h > 8) {
      // Clocher : tour blanche carrée au-dessus de la nef, coiffée d'une flèche sombre (photo 1).
      const w = 2.2, tw = top + .35 * b.h, tip = [cx, tw + .5 * b.h, cz];
      const sq = [[cx - w, cz - w], [cx + w, cz - w], [cx + w, cz + w], [cx - w, cz + w]];
      for (let n = 0; n < 4; n++) {
        const [ax, az] = sq[n], [bx, bz] = sq[(n + 1) % 4];
        for (const p of [[ax, top, az], [bx, top, bz], [bx, tw, bz], [ax, top, az], [bx, tw, bz], [ax, tw, az]]) { pos.push(...p); col.push(wall.r, wall.g, wall.b); fac.push(0, 0, 0, 0); }
        for (const p of [[ax, tw, az], [bx, tw, bz], tip]) { pos.push(...p); col.push(.035, .035, .04); fac.push(0, 0, 0, 0); }
      }
    }
    let area = 0;
    for (let n = 0; n < ring.length; n++) { const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length]; area += x1 * z2 - x2 * z1; }
    area = Math.abs(area) / 2;
    if (!industrial && !religious && area < 600 && ring.length <= 12) {
      // Maison : toit à quatre pans vers le centre (pente ~35°), visible depuis la rive.
      const rise = Math.min(5, Math.max(1.5, .32 * Math.sqrt(area)));
      for (let n = 0; n < ring.length; n++) {
        const [x1, z1] = ring[n], [x2, z2] = ring[(n + 1) % ring.length];
        for (const p of [[x1, top, z1], [x2, top, z2], [cx, top + rise, cz]]) { pos.push(...p); col.push(roof.r, roof.g, roof.b); fac.push(0, 0, -1, 0); }
      }
      continue;
    }
    const shape = ring.map(([x, z]) => new T.Vector2(x, z));
    const faces = T.ShapeUtils.triangulateShape(shape, []);
    for (const f of faces) for (const i of f) {
      pos.push(ring[i][0], top, ring[i][1]);
      col.push(roof.r, roof.g, roof.b);
      fac.push(0, 0, -2, 0);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  geo.setAttribute('facade', new T.Float32BufferAttribute(fac, 4));
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: .9, side: T.DoubleSide});
  // Façades dessinées dans le nuanceur : soubassement, fenêtres à encadrement blanc et volets roulants,
  // une porte au rez-de-chaussée des maisons.
  mat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 facade;\nvarying vec4 vFacade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFacade = facade;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec4 vFacade;
      float hb(float n) { return fract(sin(n * 91.7) * 43758.5); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if (vFacade.z > .5) {
        float u = vFacade.x, v = vFacade.y, sd = vFacade.w;
        // soubassement gris
        diffuseColor.rgb *= mix(.55, 1., step(.45, v));
        bool house = vFacade.z < 1.5;
        float bay = house ? 3.4 : 4.2, fl = house ? 2.7 : 3.4;
        float cell = floor(u / bay), fu = fract(u / bay) * bay;
        float floorI = floor((v - .9) / fl), fv = (v - .9) - floorI * fl;
        float present = step(.25, hb(cell * 7.1 + floorI * 3.3 + sd * 50.));
        float ww = house ? 1.1 : 2.2, wh = house ? 1.35 : 1.6;
        float x0 = (bay - ww) * .5;
        float inW = step(x0, fu) * step(fu, x0 + ww) * step(0., fv) * step(fv, wh) * step(0., v - .9);
        float frame = inW * (1. - step(x0 + .08, fu) * step(fu, x0 + ww - .08) * step(.08, fv) * step(fv, wh - .08));
        float shutter = inW * step(wh * (.55 + .4 * hb(cell + sd * 13.)), fv);
        vec3 glass = vec3(.025, .03, .035) + .05 * vec3(.5, .6, .7) * step(.5, fract(fu * .9 + fv * .4));
        vec3 c = diffuseColor.rgb;
        c = mix(c, glass, inW * present);
        c = mix(c, vec3(.55, .55, .53), shutter * present);
        c = mix(c, vec3(.8), frame * present);
        // une porte pleine au rez-de-chaussée, au milieu d'une travée sur trois
        float door = house ? step(abs(fu - bay * .5), .5) * step(v, 2.1) * step(-.5, v) * step(.66, hb(cell * 2.3 + sd * 31.)) * step(floorI, 0.) : 0.;
        c = mix(c, vec3(.16, .11, .07), door);
        diffuseColor.rgb = c;
      }`);
  };
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'batiments';
  return mesh;
}
