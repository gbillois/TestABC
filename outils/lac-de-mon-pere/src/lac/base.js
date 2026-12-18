// Abords de la base de voile Jean-Marie Savet, d'après OpenStreetMap (rive, ponton, cales, emprises) et les
// descriptions des photos du club et de Wikimedia Commons (aucune image reprise) :
//  - l'enrochement de blocs gris sombre sur toute la face de la pointe tournée vers le lac ;
//  - la plage de gravier de la face nord, qui sert de parc à catamarans (8 coques, mâts dressés, perpendiculaires à l'eau) ;
//  - les planches à voile blanches posées à plat sur la pelouse de l'anse, des dériveurs sur leur chariot ;
//  - des tables de pique-nique en bois grisé sur la pelouse de la pointe ;
//  - les petites bouées blanches de mouillage devant la plage et une bouée orange devant l'enrochement.
import * as T from 'three';
import {ConvexGeometry} from 'three/examples/jsm/geometries/ConvexGeometry.js';
import {createCatamaran, createOptimist, createPedalo} from './props/bateaux.js';
import {deckAt} from './dock.js';
import {waterMask} from './props/outils.js';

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
// Les huit emplacements sont devant le hangar nord. À l'est du
// dernier, la pointe est libre pour l'accès à la passerelle du ponton.
const PARC_CATAMARANS = [[18,16],[-3,34]];
// Plage de gravier de la face nord (cercles pour terrain.js : x, z, rayon, part de galets).
export const GRAVIER_BASE = [[30, 8, 6], [15, 13, 7.3], [9, 18.5, 6.8], [2, 24, 7.3], [-4.6, 29, 6.9]].map(([x, y, r]) => { const [gx, gz] = osm(x, y); return {x: gx, z: gz, r, p: 2}; });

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

  // ---- enrochement : blocs de calcaire anguleux (enveloppes convexes de points tirés dans un pavé : de grandes faces planes
  // et des arêtes vives, comme les blocs de carrière), gris clair un peu beige, couchés et enfoncés dans le gravier et l'eau,
  // de tailles mêlées, avec des vides (avant : des boules sombres serrées tous les 80 cm, qu'on prenait pour des buissons)
  {
    const geos = [0, 1, 2, 3].map(k => {
      const r = seeded(11 + k), pts = [];
      for (let i = 0; i < 16; i++) pts.push(new T.Vector3((r() - .5) * 1.5, (r() - .5) * .8, (r() - .5) * 1.1));
      const g = new ConvexGeometry(pts);
      g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0);
      return g;
    });
    const mat = new T.MeshStandardMaterial({color: 0xa49e92, roughness: .9, flatShading: true});
    const spots = along(POINTE, low ? 1.6 : 1.1);
    const meshes = geos.map(g => new T.InstancedMesh(g, mat, spots.length * 2));
    const counts = [0, 0, 0, 0];
    const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), sc = new T.Vector3(), pos = new T.Vector3(), col = new T.Color();
    for (const [x, z, tx, tz] of spots) {
      const [lx, lz] = landward(x, z, tx, tz);
      for (const off of [-.7, .8]) {
        if (rnd() < .25) continue;
        const px = x + lx * off + (rnd() - .5) * .7, pz = z + lz * off + (rnd() - .5) * .7;
        if (deckAt(px, pz) != null) continue;
        const k = Math.floor(rnd() * 4), s = .35 + .55 * rnd() ** 1.5;
        e.set((rnd() - .5) * .35, rnd() * 6.28, (rnd() - .5) * .35);
        q.setFromEuler(e);
        sc.set(s, s * (.7 + .3 * rnd()), s);
        // enfoncé du tiers de sa hauteur dans le gravier (ou le fond, sous l'eau)
        pos.set(px, Math.max(h(px, pz), -.45) - s * .8 * .3, pz);
        meshes[k].setMatrixAt(counts[k], m.compose(pos, q, sc));
        // calcaire : du gris clair au beige, quelques blocs plus sombres (mouillés, lichens)
        const l = .82 + .3 * rnd();
        meshes[k].setColorAt(counts[k]++, col.setRGB(l, l * (.97 + .03 * rnd()), l * (.9 + .06 * rnd())));
      }
    }
    meshes.forEach((mesh, k) => { mesh.count = counts[k]; mesh.name = 'enrochement'; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); });
  }

  // ---- parc à catamarans sur la plage de gravier : étraves vers l'eau, 3,4 m d'écart, sur leurs bers
  {
    const spots = along(PARC_CATAMARANS, 3.4).slice(0, low ? 4 : 8);
    for (const [x, z, tx, tz] of spots) {
      const [lx, lz] = landward(x, z, tx, tz);
      let px = x + lx * 4.65, pz = z + lz * 4.65;
      for (let k = 0; k < 8 && h(px, pz) < .25; k++) { px += lx; pz += lz; }
      const cat = createCatamaran(rnd() < .5); cat.userData.obstacle = true;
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
      // (côte à côte en travers, 1,5 m d'axe à axe, deux rangées à 5 m : elles se chevauchaient)
      const x = ax + Math.floor(i / 3) * 5 + (rnd() - .5) * .2, z = az + (i % 3) * 1.5 + (rnd() - .5) * .2;
      if (h(x, z) < .2) continue;
      const board = new T.Mesh(new T.CapsuleGeometry(.33, 2.1, 4, 12), white);
      board.scale.set(.22, 1, 1);
      board.rotation.set(0, 0, Math.PI / 2);
      const g = new T.Group();
      g.add(board);
      board.position.y = .08;
      if (i % 3 === 0) {
        // voile couchée à côté, liseré orange
        const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(4, 0); sh.quadraticCurveTo(2.4, 1.3, .9, 2.1); sh.lineTo(0, 0);
        const sail = new T.Mesh(new T.ShapeGeometry(sh, 8), film);
        sail.rotation.x = -Math.PI / 2;
        sail.position.set(-2, .05, -1.4);
        const mast = new T.Mesh(new T.CylinderGeometry(.02, .02, 4.2, 6), orange);
        mast.rotation.z = Math.PI / 2; mast.position.set(0, .06, -1.45);
        g.add(sail, mast);
      }
      g.position.set(x, h(x, z), z); g.userData.obstacle = true;
      g.rotation.y = .7 + (rnd() - .5) * .2;
      group.add(g);
    }
    // deux dériveurs blancs à pont bleu sur leur chariot, sous la rangée d'arbres
    for (const [x, y] of [[-48, 44], [-47, 49]]) {
      const [px, pz] = osm(x, y);
      if (h(px, pz) < .2 || data.surChemin(px, pz, 1.65)) continue;
      const o = createOptimist({trolley: true, hull: 0xf3f3ef}); o.userData.obstacle = true;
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
  // ---- la grève de la face sud-est, d'après les photos du club (été) : entre le grand bâtiment et l'eau, une bande de
  // gravier où sont alignés les pédalos colorés et un tapis bleu pour les paddles ; sur la pelouse, deux tentes blanches,
  // des oriflammes bleues, un rack de paddles turquoise, des kayaks jaunes.
  const flags = [];
  {
    const A = osm(-8, -61), Bp = osm(13, -36);
    const L = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]), tx = (Bp[0] - A[0]) / L, tz = (Bp[1] - A[1]) / L;
    // côté terre : la normale qui monte
    let nx = -tz, nz = tx;
    if (h(A[0] + nx * 6, A[1] + nz * 6) < h(A[0] - nx * 6, A[1] - nz * 6)) { nx = -nx; nz = -nz; }
    // point au bord de l'eau à l'abscisse u (m), puis d m vers la terre
    const edge = u => { const x = A[0] + tx * u, z = A[1] + tz * u; for (let d = -6; d < 12; d += .25) if (h(x + nx * d, z + nz * d) > .05) return [x + nx * d, z + nz * d]; return [x, z]; };
    const at = (u, d) => { const [x, z] = edge(u); return [x + nx * d, z + nz * d]; };
    const yaw = Math.atan2(-tz, tx);   // grand axe le long de la rive
    const mat = c => new T.MeshStandardMaterial({color: c, roughness: .45});
    // pédalos colorés, nez vers l'eau, côte à côte
    const couleurs = [0xc2185b, 0x2e9e5b, 0xf2f2ee, 0xf2c418, 0xc2185b, 0x2e9e5b, 0xf2f2ee];
    // (rangée retirée : elle doublait celle des pédalos de location de props.js, au même endroit)
    couleurs.slice(0, 0).forEach((c, i) => {
      const [x, z] = at(2 + i * 2.6, .6);   // (espacés : ils étaient entassés)
      const pd = createPedalo({hull: c, hood: c === 0xf2f2ee ? 0xc8202c : 0xf2f2ee});
      pd.position.set(x, h(x, z) + .02, z);
      pd.rotation.y = Math.atan2(nz, -nx);
      group.add(pd);
      if (pd.position.y < .4) waterMask(pd, 1.45, .8);
    });
    // tapis bleu sur le gravier, au ras de l'eau, avec trois paddles posés dessus
    {
      const [x, z] = at(19, .3);
      // (le tapis bleu des photos est retiré : vu du jeu, il faisait une tache bleue étrange devant les bateaux)
      for (let k = 0; k < 3; k++) {
        const sup = paddle(k === 1 ? .8 : 1);
        const [px, pz] = at(16 + k * 3, .35 + (k % 2) * .4);
        sup.position.set(px, h(px, z) + .08, pz);
        sup.rotation.y = yaw + (k - 1) * .08;
        group.add(sup);
      }
    }
    // rack de paddles turquoise (trois étages, deux de front), près du bâtiment
    {
      const [x, z] = at(13, 10);
      const rack = new T.Group(), steel = mat(0x8a9095);
      for (const sx of [-1.2, 1.2]) for (const sz of [-.5, .5]) { const p = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.2, 6), steel); p.position.set(sx, 1.1, sz); rack.add(p); }
      for (let k = 0; k < 6; k++) { const sup = paddle(1); sup.position.set(0, .45 + Math.floor(k / 2) * .55, (k % 2 - .5) * .62); sup.scale.setScalar(.9); rack.add(sup); }
      rack.position.set(x, h(x, z), z);
      rack.rotation.y = yaw;
      group.add(rack);
    }
    // deux tentes blanches (tonnelles de 3 x 3 m) et deux oriflammes bleues
    for (const [u, d] of [[4, 11], [26, 9]]) {
      const [x, z] = at(u, d);
      const tente = new T.Group(), toile = new T.MeshStandardMaterial({color: 0xf6f6f2, roughness: .7, side: T.DoubleSide});
      const toit = new T.Mesh(new T.ConeGeometry(2.15, 1.1, 4, 1, true), toile);
      toit.rotation.y = Math.PI / 4; toit.position.y = 2.75;
      const jupe = new T.Mesh(new T.CylinderGeometry(2.12, 2.12, .25, 4, 1, true), toile);
      jupe.rotation.y = Math.PI / 4; jupe.position.y = 2.1;
      tente.add(toit, jupe);
      for (const sx of [-1.5, 1.5]) for (const sz of [-1.5, 1.5]) { const p = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.2, 6), mat(0xdedede)); p.position.set(sx, 1.1, sz); tente.add(p); }
      tente.position.set(x, h(x, z), z);
      tente.rotation.y = yaw;
      group.add(tente);
    }
    for (const [u, d] of [[9, 6], [30, 5]]) {
      const [x, z] = at(u, d);
      const of = new T.Group();
      const mat0 = new T.Mesh(new T.CylinderGeometry(.025, .03, 3.6, 6), mat(0x9a9a9a)); mat0.position.y = 1.8; of.add(mat0);
      // voile d'oriflamme : un bord droit le long du mât, l'autre courbe
      const sh = new T.Shape(); sh.moveTo(0, .3); sh.lineTo(0, 3.5); sh.quadraticCurveTo(.75, 3.3, .7, 1.4); sh.lineTo(.55, .3); sh.lineTo(0, .3);
      const fl = new T.Mesh(new T.ShapeGeometry(sh, 10), new T.MeshStandardMaterial({color: 0x23337f, roughness: .6, side: T.DoubleSide}));
      of.add(fl);
      of.position.set(x, h(x, z), z);
      group.add(of);
      flags.push(fl);
    }
    // kayaks jaunes sit-on-top, posés sur l'herbe
    for (let k = 0; k < (low ? 2 : 4); k++) {
      const [x, z] = at(-4 + k * .9, 5 + (k % 2) * .4);
      const ky = new T.Mesh(new T.CapsuleGeometry(.36, 2.5, 4, 12), mat(0xf2c418));
      ky.scale.set(1, 1, .36); ky.rotation.set(0, yaw, Math.PI / 2);
      const g2 = new T.Group(); g2.add(ky); ky.rotation.set(Math.PI / 2, 0, 0); ky.scale.set(1, 1, .36);
      g2.position.set(x, h(x, z) + .12, z); g2.rotation.y = yaw + Math.PI / 2 + .1 * k;
      group.add(g2);
    }
  }
  // ---- photos du club : une cabane de bois avec des parasols rouges et des tables (la buvette), et des dériveurs à voiles
  // orange et vertes posés sur l'herbe de la pointe, avec des oriflammes FFV bleues et rouges.
  {
    const [x, z] = osm(-28, -70);
    if (h(x, z) > .2) {
      const g = new T.Group(), bois = new T.MeshStandardMaterial({color: 0x8a5a36, roughness: .85});
      const caisse = new T.Mesh(new T.BoxGeometry(4, 2.5, 3), bois); caisse.position.y = 1.25; g.add(caisse);
      const toit = new T.Mesh(new T.BoxGeometry(4.6, .15, 3.6), new T.MeshStandardMaterial({color: 0x3f3a36, roughness: .7})); toit.position.y = 2.6; toit.rotation.x = .08; g.add(toit);
      const guichet = new T.Mesh(new T.BoxGeometry(2.2, .9, .1), new T.MeshStandardMaterial({color: 0x15181b})); guichet.position.set(0, 1.5, 1.52); g.add(guichet);
      for (const [dx, dz] of [[-3.2, 3.5], [0, 4.2], [3.2, 3.5]]) {
        const p = new T.Group();
        const m = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.3, 6), new T.MeshStandardMaterial({color: 0xdddddd})); m.position.y = 1.15;
        const t = new T.Mesh(new T.ConeGeometry(1.4, .5, 8, 1, true), new T.MeshStandardMaterial({color: 0xc8262a, roughness: .7, side: T.DoubleSide})); t.position.y = 2.2;
        const tb = new T.Mesh(new T.CylinderGeometry(.55, .55, .05, 16), new T.MeshStandardMaterial({color: 0xf2f2ee})); tb.position.y = .75;
        p.add(m, t, tb); p.position.set(dx, 0, dz); g.add(p);
      }
      g.position.set(x, h(x, z), z); g.rotation.y = 2.3;
      g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      group.add(g);
    }
    // dériveurs à voiles colorées sur la pelouse de la pointe, voiles hissées (en attendant le cours)
    // (photos de la base, été : une rangée d'Optimist au bord de l'eau, voiles fluo jaune vert, corail et vert vif, quelques
    // voiles blanches numérotées ; vues du lac : une douzaine de coques blanches alignées devant les bâtiments)
    const cols = ['#c8f03c', '#ff5b4c', '#ff5b4c', '#9be63a', '#c8f03c', '#f4f4ee', '#ff5b4c', '#9be63a', '#f4f4ee', '#c8f03c'];
    cols.slice(0, low ? 4 : 7).forEach((c, k) => {
      const [px, pz] = osm(8 + k * 3.2, -26 + k * 1.72);
      if (h(px, pz) < .25) return;
      const o = createOptimist({trolley: true, hull: 0xf3f3ef}); o.userData.obstacle = true;
      const mat = new T.Mesh(new T.CylinderGeometry(.03, .03, 3, 6), new T.MeshStandardMaterial({color: 0xcccccc})); mat.position.set(.74, 1.7, 0); o.add(mat);
      const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 2.6); sh.lineTo(-1.7, .3); sh.lineTo(0, 0);
      const fluo = c !== '#f4f4ee';
      const voile = new T.Mesh(new T.ShapeGeometry(sh), new T.MeshStandardMaterial({color: c, roughness: .6, side: T.DoubleSide, emissive: fluo ? c : 0x000000, emissiveIntensity: fluo ? .18 : 0}));
      voile.position.set(.74, .45, 0); voile.rotation.y = .4 + .2 * k; o.add(voile);
      o.position.set(px, h(px, pz), pz); o.rotation.y = 1.2 + .05 * k;
      group.add(o);
      flags.push(voile);
    });
    // oriflammes FFV bleues et rouges le long de la grève
    for (const [u, c] of [[-2, 0x23337f], [1, 0xc8262a], [4, 0x23337f], [7, 0xc8262a]]) {
      const [px, pz] = osm(20 + u, -8 - u * 1.2);
      if (h(px, pz) < .2 || data.surChemin(px, pz, 1.65)) continue;
      const of = new T.Group();
      const m0 = new T.Mesh(new T.CylinderGeometry(.025, .03, 3.4, 6), new T.MeshStandardMaterial({color: 0x9a9a9a})); m0.position.y = 1.7; of.add(m0);
      const sh = new T.Shape(); sh.moveTo(0, .3); sh.lineTo(0, 3.3); sh.quadraticCurveTo(.7, 3.1, .65, 1.3); sh.lineTo(.5, .3); sh.lineTo(0, .3);
      const fl = new T.Mesh(new T.ShapeGeometry(sh, 10), new T.MeshStandardMaterial({color: c, roughness: .6, side: T.DoubleSide}));
      of.add(fl); of.position.set(px, h(px, pz), pz); group.add(of); flags.push(fl);
    }
  }
  // paddle gonflable blanc et turquoise (3,2 m)
  function paddle(f) {
    const g = new T.Group();
    const corps = new T.Mesh(new T.CapsuleGeometry(.4 * f, 2.4 * f, 4, 14), new T.MeshStandardMaterial({color: 0x2cb3c9, roughness: .5}));
    corps.rotation.z = Math.PI / 2; corps.scale.set(.16, 1, 1);
    const dessus = new T.Mesh(new T.PlaneGeometry(2.4 * f, .62 * f), new T.MeshStandardMaterial({color: 0xeeeae0, roughness: .8}));
    dessus.rotation.x = -Math.PI / 2; dessus.position.y = .066 * f;
    g.add(corps, dessus);
    return g;
  }

  // ---- façades des hangars de la base (photos du club : grandes portes ouvertes sur un intérieur sombre où l'on voit les
  // racks de paddles et des coques, fenêtres à cadre blanc, bandeau de bois brun) : bâtiments IGN 2849 et 2850, et 8666.
  {
    const noir = new T.MeshStandardMaterial({color: 0x0f1012, roughness: .95});
    const cadre = new T.MeshStandardMaterial({color: 0xf1efe6, roughness: .6});
    const vitre = new T.MeshStandardMaterial({color: 0x26343e, roughness: .08, metalness: .5});
    const bois = new T.MeshStandardMaterial({color: 0x6e4a30, roughness: .85});
    const sol = new T.MeshStandardMaterial({color: 0x55534f, roughness: .9});
    const turquoise = new T.MeshStandardMaterial({color: 0x2cb3c9, roughness: .5});
    const blanc = new T.MeshStandardMaterial({color: 0xf2f2ee, roughness: .4});
    for (const b of data.buildings) {
      const r = b.r; if (!r || r.length < 4) continue;
      const cx = r.reduce((a, p) => a + p[0], 0) / r.length, cz = r.reduce((a, p) => a + p[1], 0) / r.length;
      // (retiré : ces portes ouvertes collaient une boîte noire contre un mur plein, sans trou — carrés noirs et vitre de
      // travers ; les ateliers ont maintenant leurs fenêtres en bandeau et portes vitrées sur leurs vrais murs, club.js)
      continue;
      if (!(Math.hypot(cx + 678, cz + 333) < 3 || Math.hypot(cx + 688.5, cz + 351) < 3 || Math.hypot(cx + 695.7, cz + 354.5) < 3)) continue;
      // les murs : on équipe ceux qui regardent le lac ou la pelouse (normale vers l'extérieur, longueur > 6 m)
      const ring = r[0][0] === r.at(-1)[0] && r[0][1] === r.at(-1)[1] ? r.slice(0, -1) : r;
      const y0 = Math.min(...ring.map(([x, z]) => h(x, z)));
      for (let i = 0; i < ring.length; i++) {
        const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length];
        const L = Math.hypot(bx - ax, bz - az); if (L < 6) continue;
        let nx = (bz - az) / L, nz = -(bx - ax) / L;
        const mx = (ax + bx) / 2, mz = (az + bz) / 2;
        if (Math.hypot(mx + nx - cx, mz + nz - cz) < Math.hypot(mx - nx - cx, mz - nz - cz)) { nx = -nx; nz = -nz; }
        // seulement côté lac et pelouse (le sol descend devant le mur)
        if (h(mx + nx * 8, mz + nz * 8) > y0 + .5) continue;
        const f = new T.Group();
        f.position.set(mx + nx * .06, y0, mz + nz * .06);
        f.rotation.y = Math.atan2(nx, nz);
        const tx = new T.Vector3(1, 0, 0);
        // une grande porte ouverte tous les 9 m, des fenêtres entre elles
        const n = Math.max(1, Math.floor(L / 9));
        for (let k = 0; k < n; k++) {
          const u = -L / 2 + (k + .5) * L / n;
          if (k % 2 === 0 || L < 10) {
            // porte de hangar ouverte : cadre blanc, intérieur sombre de 3 m de profondeur, racks et coques à l'intérieur
            const w = Math.min(3.4, L / n - 1.2), hh = 2.9;
            const fond = new T.Mesh(new T.BoxGeometry(w, hh, 3), noir); fond.position.set(u, hh / 2, -1.55); f.add(fond);
            const plancher = new T.Mesh(new T.BoxGeometry(w, .05, 3), sol); plancher.position.set(u, .03, -1.5); f.add(plancher);
            for (const [dx, dy, sx, sy] of [[-w / 2, hh / 2, .14, hh + .14], [w / 2, hh / 2, .14, hh + .14], [0, hh + .02, w + .14, .14]]) {
              const c = new T.Mesh(new T.BoxGeometry(sx, sy, .08), cadre); c.position.set(u + dx, dy, .02); f.add(c);
            }
            // rideau roulé en haut
            const rideau = new T.Mesh(new T.CylinderGeometry(.18, .18, w, 12), cadre); rideau.rotation.z = Math.PI / 2; rideau.position.set(u, hh - .1, -.1); f.add(rideau);
            // dedans : un rack de paddles (3 étages) et une coque blanche retournée
            for (let e = 0; e < 3; e++) { const pd = new T.Mesh(new T.BoxGeometry(w * .8, .12, .7), turquoise); pd.position.set(u - w * .05, .5 + e * .6, -2.3); f.add(pd); }
            const coque = new T.Mesh(new T.CapsuleGeometry(.5, 1.6, 4, 10), blanc); coque.rotation.z = Math.PI / 2; coque.scale.set(1, 1, .5); coque.position.set(u + w * .2, .45, -1.2); f.add(coque);
          } else {
            // fenêtres en bande : cadre blanc, vitre sombre ; bandeau de bois brun au-dessus
            for (const dx of [-1.2, 1.2]) {
              const v = new T.Mesh(new T.BoxGeometry(1.5, 1.1, .06), vitre); v.position.set(u + dx, 1.75, .01); f.add(v);
              const c = new T.Mesh(new T.BoxGeometry(1.64, 1.24, .04), cadre); c.position.set(u + dx, 1.75, -.005); f.add(c);
            }
            const band = new T.Mesh(new T.BoxGeometry(L / n - .4, .5, .05), bois); band.position.set(u, 2.75, .02); f.add(band);
          }
        }
        group.add(f);
      }
    }
  }

  let t = 0;
  function update(dt) {
    t += dt;
    buoys.forEach((b, i) => { b.position.y = .06 + .025 * Math.sin(t * 1.7 + i * 2.1); });
    flags.forEach((f, i) => { f.rotation.y = .25 * Math.sin(t * 1.4 + i * 1.7); });
  }
  return {group, update};
}
