// Abords de la base de voile Jean-Marie Savet, d'après OpenStreetMap (rive, ponton, cales, emprises) et les
// descriptions des photos du club et de Wikimedia Commons (aucune image reprise) :
//  - l'enrochement de blocs gris sombre sur toute la face de la pointe tournée vers le lac ;
//  - la plage de gravier de la face nord, qui sert de parc à catamarans (8 coques, mâts dressés, perpendiculaires à l'eau) ;
//  - les planches à voile blanches posées à plat sur la pelouse de l'anse, des dériveurs sur leur chariot ;
//  - des tables de pique-nique en bois grisé sur la pelouse de la pointe ;
//  - les petites bouées blanches de mouillage devant la plage et une bouée orange devant l'enrochement.
import * as T from 'three';
import {createCatamaran, createOptimist} from './props/bateaux.js';
import {deckAt} from './dock.js';

// Repère local d'OpenStreetMap (x vers l'est, y vers le nord, origine au nœud du club 47,63824 N ; 6,10840 E) vers
// le repère du jeu (Lambert 93 décalé : x est, z sud). Club : (-678,8 ; -338,9) ; convergence des méridiens 2,26°.
const CLUB = [-678.78, -338.93], GAMMA = 2.26 * Math.PI / 180;
export function osm(x, y) {
  const c = Math.cos(GAMMA), s = Math.sin(GAMMA);
  return [CLUB[0] + x * c - y * s, CLUB[1] - (x * s + y * c)];
}
// Rive OSM (way 35218858), de la cale sud à la cale nord par la pointe.
// (la face sud-est, de la cale sud au bout de la pointe, est une grève de gravier où sont les pédalos,
// et la face nord est la plage de gravier du parc à catamarans : blocs seulement sur le bout de la pointe)
const POINTE = [[25, -18], [30, -19], [37, -13], [43, -9], [44, -5], [35, 6]];
const PLAGE = [[35, 6], [31, 8], [18, 16], [-3, 34]];
// Plage de gravier de la face nord (cercles pour terrain.js : x, z, rayon, part de galets).
export const GRAVIER_BASE = [[30, 8, 6], [21, 15, 7], [10, 24, 7], [0, 31, 6]].map(([x, y, r]) => { const [gx, gz] = osm(x, y); return {x: gx, z: gz, r, p: 2}; });

const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;

function along(line, step) {
  const pts = [];
  for (let i = 0; i < line.length - 1; i++) {
    const [ax, az] = osm(...line[i]), [bx, bz] = osm(...line[i + 1]);
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / step));
    for (let k = 0; k < n; k++) pts.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n, (bx - ax) / L, (bz - az) / L]);
  }
  return pts;
}

export function createBase(data, {low} = {}) {
  const group = new T.Group();
  group.name = 'abords-base';
  const rnd = seeded(81);
  const h = (x, z) => data.heightAt(x, z);
  // Le côté terre d'un point de la rive : celui où le sol est le plus haut.
  const landward = (x, z, tx, tz) => {
    const nx = -tz, nz = tx;
    return h(x + nx * 3, z + nz * 3) > h(x - nx * 3, z - nz * 3) ? [nx, nz] : [-nx, -nz];
  };

  // ---- enrochement : blocs anguleux gris sombre, en partie dans l'eau, serrés le long de la pointe
  {
    const geos = [0, 1, 2].map(k => {
      const g = new T.IcosahedronGeometry(1, 1);
      const p = g.attributes.position, r = seeded(11 + k);
      for (let i = 0; i < p.count; i++) {
        const v = new T.Vector3().fromBufferAttribute(p, i);
        v.multiplyScalar(.75 + .45 * r()).multiply(new T.Vector3(1.15, .7, 1));
        p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      return g;
    });
    const mat = new T.MeshStandardMaterial({color: 0x5f625f, roughness: .92, flatShading: true});
    const spots = along(POINTE, low ? 1.3 : .8);
    const meshes = geos.map(g => new T.InstancedMesh(g, mat, spots.length * 2));
    const counts = [0, 0, 0];
    const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), sc = new T.Vector3(), pos = new T.Vector3(), col = new T.Color();
    for (const [x, z, tx, tz] of spots) {
      const [lx, lz] = landward(x, z, tx, tz);
      for (const off of [-.6, .7]) {
        const px = x + lx * off + (rnd() - .5) * .5, pz = z + lz * off + (rnd() - .5) * .5;
        if (deckAt(px, pz) != null) continue;
        const k = Math.floor(rnd() * 3), s = .35 + .45 * rnd();
        e.set(rnd() * .6, rnd() * 6.28, rnd() * .6);
        q.setFromEuler(e);
        sc.set(s, s * (.8 + .4 * rnd()), s);
        pos.set(px, Math.max(h(px, pz), -.25) + s * .25, pz);
        meshes[k].setMatrixAt(counts[k], m.compose(pos, q, sc));
        meshes[k].setColorAt(counts[k]++, col.setScalar(.75 + .45 * rnd()));
      }
    }
    meshes.forEach((mesh, k) => { mesh.count = counts[k]; mesh.name = 'enrochement'; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); });
  }

  // ---- parc à catamarans sur la plage de gravier : étraves vers l'eau, 3,4 m d'écart, sur leurs bers
  {
    const spots = along(PLAGE, 3.4).filter((_, i) => i % 1 === 0).slice(0, low ? 4 : 8);
    for (const [x, z, tx, tz] of spots) {
      const [lx, lz] = landward(x, z, tx, tz);
      let px = x + lx * 5.5, pz = z + lz * 5.5;
      for (let k = 0; k < 8 && h(px, pz) < .25; k++) { px += lx; pz += lz; }
      const cat = createCatamaran(rnd() < .5);
      cat.position.set(px, h(px, pz) + .12, pz);
      // étraves (x local) vers l'eau, c'est-à-dire à l'opposé de la terre
      cat.rotation.y = Math.atan2(lz, -lx) + (rnd() - .5) * .08;
      group.add(cat);
    }
  }

  // ---- anse au nord-ouest : planches à voile posées à plat, voiles couchées, dériveurs sur chariots
  {
    const white = new T.MeshStandardMaterial({color: 0xf2f2ee, roughness: .4});
    const film = new T.MeshStandardMaterial({color: 0xe9eef0, roughness: .3, transparent: true, opacity: .7, side: T.DoubleSide});
    const orange = new T.MeshStandardMaterial({color: 0xee7a24, roughness: .5});
    const [ax, az] = osm(-44, 58);
    for (let i = 0; i < (low ? 3 : 6); i++) {
      const x = ax + (i % 3) * 1.1 + (rnd() - .5) * .3, z = az + Math.floor(i / 3) * 3.4 + (rnd() - .5) * .3;
      if (h(x, z) < .2) continue;
      const board = new T.Mesh(new T.CapsuleGeometry(.33, 2.1, 4, 12), white);
      board.scale.set(.22, 1, 1);
      board.rotation.set(0, 0, Math.PI / 2);
      const g = new T.Group();
      g.add(board);
      board.position.y = .08;
      if (i % 2 === 0) {
        // voile couchée à côté, liseré orange
        const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(4, 0); sh.quadraticCurveTo(2.4, 1.3, .9, 2.1); sh.lineTo(0, 0);
        const sail = new T.Mesh(new T.ShapeGeometry(sh, 8), film);
        sail.rotation.x = -Math.PI / 2;
        sail.position.set(-2, .05, .6);
        const mast = new T.Mesh(new T.CylinderGeometry(.02, .02, 4.2, 6), orange);
        mast.rotation.z = Math.PI / 2; mast.position.set(0, .06, .55);
        g.add(sail, mast);
      }
      g.position.set(x, h(x, z), z);
      g.rotation.y = .7 + (rnd() - .5) * .2;
      group.add(g);
    }
    // deux dériveurs blancs à pont bleu sur leur chariot, sous la rangée d'arbres
    for (const [x, y] of [[-50, 44], [-52, 49]]) {
      const [px, pz] = osm(x, y);
      if (h(px, pz) < .2) continue;
      const o = createOptimist({trolley: true, hull: 0xf3f3ef});
      o.position.set(px, h(px, pz), pz);
      o.rotation.y = 1.9;
      group.add(o);
    }
  }

  // ---- tables de pique-nique en bois grisé sur la pelouse de la pointe, posées sur des dalles
  {
    const wood = new T.MeshStandardMaterial({color: 0x8b8378, roughness: .9});
    const slab = new T.MeshStandardMaterial({color: 0xb9b7b0, roughness: .95});
    for (const [x, y, a] of [[22, -6, .6], [14, 3, .7], [26, -14, .5]]) {
      const [px, pz] = osm(x, y);
      if (h(px, pz) < .3 || deckAt(px, pz) != null) continue;
      const t = new T.Group();
      const box = (w, hh, d, X, Y, Z, m = wood) => { const b = new T.Mesh(new T.BoxGeometry(w, hh, d), m); b.position.set(X, Y, Z); t.add(b); return b; };
      box(2.6, .05, 2.4, 0, .02, 0, slab);
      box(2, .05, .8, 0, .76, 0);
      for (const s of [-1, 1]) {
        box(2, .045, .28, 0, .45, s * .62);
        for (const e of [-1, 1]) { const leg = box(.07, .8, 1.5, e * .78, .4, 0); leg.rotation.x = 0; }
      }
      t.position.set(px, h(px, pz), pz);
      t.rotation.y = a;
      t.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      group.add(t);
    }
  }

  // ---- bouées de mouillage blanches devant la plage, bouée orange devant l'enrochement
  const buoys = [];
  {
    const mats = {w: new T.MeshStandardMaterial({color: 0xf2f2ee, roughness: .35}), o: new T.MeshStandardMaterial({color: 0xf26a1b, roughness: .4})};
    for (const [x, y, c] of [[38, 22, 'w'], [26, 32, 'w'], [14, 41, 'w'], [52, 12, 'w'], [56, -12, 'o']]) {
      const [px, pz] = osm(x, y);
      if (h(px, pz) > -.4) continue;
      const b = new T.Mesh(new T.SphereGeometry(c === 'o' ? .3 : .2, 16, 10), mats[c]);
      b.position.set(px, .05, pz);
      group.add(b);
      buoys.push(b);
    }
  }
  let t = 0;
  function update(dt) {
    t += dt;
    buoys.forEach((b, i) => { b.position.y = .06 + .025 * Math.sin(t * 1.7 + i * 2.1); });
  }
  return {group, update};
}
