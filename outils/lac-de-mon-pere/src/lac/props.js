// Objets de la rive et de l'eau, d'après les photos de référence (docs/REFERENCES.md) :
//  - la Louisette, le petit canot à rames vert (IMG_6501, 26 mai 2022), sur la grève de la base de voile ;
//  - les pédalos alignés devant la base de voile (IMG_6511) ;
//  - le ponton d'amarrage en bois à garde-corps de la rive sud (IMG_8184, 9 novembre 2025) ;
//  - le ponton flottant en cubes noirs de la base de voile (IMG_8188) ;
//  - les feuilles mortes de novembre au pied des pontons ;
//  - les roselières (phragmites) : rive ouest près des roseaux, rive sud, marais au nord, quelques touffes ailleurs.
// Dimensions estimées sur les photos (À vérifier), positions d'après le GPS des photos et le relief IGN.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const deg = Math.PI / 180;
const fwdOf = h => [Math.sin(h * deg), -Math.cos(h * deg)];
// Rotation y d'un objet dont l'axe local x doit pointer vers le cap h (0 = nord, 90 = est).
const yawOf = h => Math.PI / 2 - h * deg;

// Distance d'un point au segment [[x0, z0], [x1, z1]].
function segDist(x, z, [[x0, z0], [x1, z1]]) {
  const dx = x1 - x0, dz = z1 - z0;
  const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - x0 - t * dx, z - z0 - t * dz);
}

function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function dayOfYear(month, day) {
  return Math.round((Date.UTC(2001, month, day) - Date.UTC(2001, 0, 1)) / 864e5);
}
const ramp = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));

// Surface paramétrée (u, v) -> point, en grille, normales lissées ; orientée vers l'extérieur grâce à un point témoin.
function loft(fn, nu, nv, outside) {
  const pos = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (outside) {
    const [u, v, dir] = outside;
    const k = Math.round(v * nv) * (nu + 1) + Math.round(u * nu);
    const n = new T.Vector3().fromBufferAttribute(g.attributes.normal, k);
    if (n.dot(dir) < 0) { for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]]; g.setIndex(idx); g.computeVertexNormals(); }
  }
  return g;
}

// ---------------------------------------------------------------- la Louisette
// Canot à rames rotomoulé d'environ 2,65 m (type annexe), coque vert foncé, intérieur vert-gris moulé,
// boudin de cordage le long du plat-bord, banc en bois à l'avant, nom écrit en blanc à la main près de l'arrière.
const LOU = {L: 2.5};
function louHalfBeam(u) {
  return u < .5 ? .68 * (.8 + .2 * Math.sin(Math.PI * u)) : .68 * (1 - .5 * Math.pow((u - .5) / .5, 1.8));
}
const louSheer = u => .44 + .1 * u * u;
const louKeel = u => .035 * (1 - u) * (1 - u) + .22 * Math.pow(Math.max(0, (u - .55) / .45), 2);
// u : de l'arrière (0) à l'avant (1) ; s : de bâbord (-1) à tribord (1) en passant sous la coque.
function louPoint(u, s, out = new T.Vector3()) {
  const b = louHalfBeam(u), sh = louSheer(u), k = louKeel(u);
  const a = Math.abs(s);
  return out.set((u - .5) * LOU.L, k + (sh - k) * Math.pow(a, 2.4), b * s * (1 + .04 * (1 - a)));
}

function nameTexture(text) {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = "italic 400 150px 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', 'Apple Chancery', cursive";
  g.fillText(text, 512, 132);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function createLouisette() {
  const boat = new T.Group();
  boat.name = 'Louisette';
  const shell = loft((u, v) => louPoint(u, v * 2 - 1), 36, 24, [.5, 1, new T.Vector3(0, 0, 1)]);
  const outer = new T.MeshStandardMaterial({color: 0x1b3a2a, roughness: .5, side: T.FrontSide});
  const inner = new T.MeshStandardMaterial({color: 0x4b6455, roughness: .75, side: T.BackSide});
  boat.add(new T.Mesh(shell, outer), new T.Mesh(shell, inner));
  // Tableaux arrière et avant (petite étrave plate).
  for (const u of [0, 1]) {
    const pts = [];
    for (let i = 0; i <= 24; i++) pts.push(louPoint(u, i / 12 - 1));
    const pos = [];
    const c = new T.Vector3((u - .5) * LOU.L, louSheer(u), 0);
    for (let i = 0; i < 24; i++) pos.push(...c.toArray(), ...pts[i].toArray(), ...pts[i + 1].toArray());
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    boat.add(new T.Mesh(g, new T.MeshStandardMaterial({color: 0x1d3d2c, roughness: .55, side: T.DoubleSide})));
  }
  // Fond intérieur : caillebotis moulé, un peu plus clair, avec rainures.
  const floor = loft((u, v) => {
    const p = louPoint(.08 + u * .78, (v * 2 - 1) * .5);
    p.y += .025;
    return p;
  }, 20, 6, [.5, .5, new T.Vector3(0, 1, 0)]);
  const ribs = document.createElement('canvas');
  ribs.width = 64; ribs.height = 256;
  const rg = ribs.getContext('2d');
  rg.fillStyle = '#5d7867'; rg.fillRect(0, 0, 64, 256);
  rg.fillStyle = '#34483b';
  for (let y = 4; y < 256; y += 16) rg.fillRect(0, y, 64, 4);
  const ribTex = new T.CanvasTexture(ribs);
  ribTex.colorSpace = T.SRGBColorSpace;
  ribTex.wrapS = ribTex.wrapT = T.RepeatWrapping;
  ribTex.repeat.set(1, 3);
  const uv = [];
  for (let j = 0; j <= 6; j++) for (let i = 0; i <= 20; i++) uv.push(j / 6, i / 20);
  floor.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  boat.add(new T.Mesh(floor, new T.MeshStandardMaterial({color: 0xffffff, map: ribTex, roughness: .8})));
  // Bancs moulés (arrière et central), même plastique que l'intérieur.
  const seatMat = new T.MeshStandardMaterial({color: 0x587263, roughness: .7});
  // Banc arrière : dalle moulée sous le plat-bord ; banc central : bloc étroit qui ne traverse pas la coque.
  const seat = (u0, u1, w, h, top) => {
    const g = new RoundedBoxGeometry((u1 - u0) * LOU.L, h, w, 3, .04);
    const m = new T.Mesh(g, seatMat);
    m.position.set(((u0 + u1) / 2 - .5) * LOU.L, top - h / 2, 0);
    boat.add(m);
  };
  seat(.02, .2, .84, .09, louSheer(.1) - .05);
  seat(.4, .55, .44, .17, .26);
  // Banc avant en bois (planche posée en travers).
  const wood = new T.MeshStandardMaterial({color: 0x9c7a52, roughness: .6});
  const plank = new T.Mesh(new T.BoxGeometry(.2, .03, 2 * louHalfBeam(.68) - .04), wood);
  plank.position.set((.68 - .5) * LOU.L, louSheer(.68) - .05, 0);
  boat.add(plank);
  // Boudin de cordage tout autour du plat-bord, tenu par des pontets.
  const ring = [];
  // Le boudin court à mi-hauteur du bord, un peu décollé de la coque.
  for (let i = 0; i <= 40; i++) ring.push(louPoint(i / 40, .86).add(new T.Vector3(0, 0, .022)));
  for (let i = 40; i >= 0; i--) ring.push(louPoint(i / 40, -.86).add(new T.Vector3(0, 0, -.022)));
  const rope = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ring, true), 160, .014, 6, true),
    new T.MeshStandardMaterial({color: 0x28352c, roughness: .9}));
  boat.add(rope);
  const rim = [];
  for (let i = 0; i <= 40; i++) rim.push(louPoint(i / 40, 1));
  for (let i = 40; i >= 0; i--) rim.push(louPoint(i / 40, -1));
  boat.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(rim, true), 160, .02, 6, true), outer));
  // Le nom, en blanc, sur les deux bords près de l'arrière : une bande collée à la coque.
  const tex = nameTexture('Louisette');
  // Peinture blanche : un peu d'émissif pour qu'elle reste lisible sur le flanc incliné, souvent à l'ombre.
  const nameMat = new T.MeshStandardMaterial({map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .22,
    transparent: true, alphaTest: .35, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2});
  for (const side of [1, -1]) {
    const strip = loft((u, v) => {
      const uu = .1 + .42 * (side > 0 ? u : 1 - u);
      const s = side * (.66 + .2 * v);
      const p = louPoint(uu, s);
      const q = louPoint(uu, s * 1.01);
      return p.add(new T.Vector3(0, 0, side * .006)).add(q.sub(p).multiplyScalar(0));
    }, 24, 4, [.5, .5, new T.Vector3(0, 0, side)]);
    const uvs = [];
    for (let j = 0; j <= 4; j++) for (let i = 0; i <= 24; i++) uvs.push(i / 24, j / 4);
    strip.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    boat.add(new T.Mesh(strip, nameMat));
  }
  // Une paire d'avirons couchés dans le canot.
  const alu = new T.MeshStandardMaterial({color: 0xb7bbbe, roughness: .35, metalness: .7});
  const blade = new T.MeshStandardMaterial({color: 0x202326, roughness: .6});
  for (const z of [-.18, .2]) {
    const oar = new T.Group();
    const shaft = new T.Mesh(new T.CylinderGeometry(.018, .018, 1.6, 8), alu);
    shaft.rotation.z = Math.PI / 2;
    const bl = new T.Mesh(new RoundedBoxGeometry(.5, .012, .14, 2, .006), blade);
    bl.position.x = 1.0;
    const grip = new T.Mesh(new T.CylinderGeometry(.022, .022, .14, 8), blade);
    grip.rotation.z = Math.PI / 2;
    grip.position.x = -.78;
    oar.add(shaft, bl, grip);
    oar.position.set(.05, .33, z);
    oar.rotation.y = z * .12;
    oar.rotation.x = z > 0 ? .25 : -.2;
    boat.add(oar);
  }
  return boat;
}

// ---------------------------------------------------------------- pédalos
// Pédalo de location à deux places (2,6 x 1,5 m) : deux flotteurs blancs, coque supérieure de couleur, sièges baquets.
function createPedalo(color) {
  const g = new T.Group();
  const white = new T.MeshStandardMaterial({color: 0xf1f0ec, roughness: .4});
  const shell = new T.MeshStandardMaterial({color, roughness: .35});
  const dark = new T.MeshStandardMaterial({color: 0x2b2d30, roughness: .7});
  // Deux flotteurs fuselés (avant pincé et relevé), en plastique blanc.
  for (const z of [-.48, .48]) {
    const f = loft((u, v) => {
      const a = v * Math.PI * 2;
      const x = (u - .5) * 2.6;
      const nose = u > .7 ? 1 - Math.pow((u - .7) / .3, 2) * .75 : u < .08 ? .75 + .25 * Math.sin(u / .08 * Math.PI / 2) : 1;
      const ry = .2 * nose, rz = .24 * nose;
      return new T.Vector3(x, .03 + Math.sin(a) * ry + (u > .7 ? .14 * Math.pow((u - .7) / .3, 2) : 0), Math.cos(a) * rz);
    }, 20, 10, [.5, .25, new T.Vector3(0, 1, 0)]);
    const m = new T.Mesh(f, white);
    m.position.z = z;
    g.add(m);
  }
  // Coque supérieure de couleur : baignoire arrondie à rebord.
  const top = loft((u, v) => {
    const x = (u - .5) * 2.25, a = (v - .5) * 2;
    const w = .72 * (1 - .35 * Math.pow(Math.max(0, u - .65) / .35, 2));
    const rim = Math.pow(Math.abs(a), 6);
    return new T.Vector3(x, .26 + .16 * rim + .04 * Math.pow(Math.abs(u - .5) * 2, 4), a * w);
  }, 16, 12, [.5, .5, new T.Vector3(0, 1, 0)]);
  g.add(new T.Mesh(top, new T.MeshStandardMaterial({color, roughness: .35, side: T.DoubleSide})));
  // Capot avant arrondi.
  const nose = new T.Mesh(new T.SphereGeometry(.5, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2), shell);
  nose.scale.set(.75, .45, 1.35);
  nose.position.set(.75, .27, 0);
  g.add(nose);
  // Deux sièges baquets : assise arrondie et dossier en demi-coque.
  for (const z of [-.32, .32]) {
    const seat = new T.Mesh(new RoundedBoxGeometry(.46, .08, .46, 2, .035), shell);
    seat.position.set(-.3, .42, z);
    // Dossier : portion de cylindre ouverte vers l'avant, derrière l'assise, un peu renversée.
    const back = new T.Mesh(new T.CylinderGeometry(.27, .25, .4, 12, 1, true, Math.PI * .62, Math.PI * .76),
      new T.MeshStandardMaterial({color, roughness: .35, side: T.DoubleSide}));
    back.position.set(-.3, .64, z);
    back.rotation.z = .2;
    g.add(seat, back);
    const ped = new T.Mesh(new T.BoxGeometry(.16, .05, .12), dark);
    ped.position.set(.3, .36, z);
    g.add(ped);
  }
  return g;
}

// ---------------------------------------------------------------- ponton d'amarrage en bois
function createJetty(len, width, platLen, platWidth) {
  const g = new T.Group();
  const deckMat = new T.MeshStandardMaterial({color: 0x9d9384, roughness: .85});
  const woodDark = new T.MeshStandardMaterial({color: 0x4e4438, roughness: .9});
  const steel = new T.MeshStandardMaterial({color: 0xc3c7c9, roughness: .35, metalness: .65});
  const rnd = seeded(31);
  // Lames en travers, 14 cm, joints de 1 cm, teinte un peu différente d'une lame à l'autre.
  const planks = [];
  const plank = (x, z, w, l) => { const b = new T.BoxGeometry(l, .035, w); b.translate(x, 0, z); planks.push(b); };
  for (let x = 0; x < len; x += .15) plank(x + .07, 0, width, .14);
  for (let x = len; x < len + platLen; x += .15) plank(x + .07, -(platWidth - width) / 2, platWidth, .14);
  const deck = mergeGeometries(planks);
  const col = new Float32Array(deck.attributes.position.count * 3);
  for (let i = 0, n = deck.attributes.position.count; i < n; i += 24) {
    const k = .85 + .25 * rnd();
    for (let j = 0; j < 24 && i + j < n; j++) col.set([k, k * (.98 + .03 * rnd()), k * .97], (i + j) * 3);
  }
  deck.setAttribute('color', new T.BufferAttribute(col, 3));
  deckMat.vertexColors = true;
  g.add(new T.Mesh(deck, deckMat));
  // Longerons et pieux.
  const beams = [];
  for (const z of [-width / 2 + .08, width / 2 - .08]) { const b = new T.BoxGeometry(len + platLen, .18, .08); b.translate((len + platLen) / 2, -.11, z); beams.push(b); }
  for (let x = 1; x <= len + platLen; x += 2.5) for (const z of [-width / 2 - .05, width / 2 + .05]) {
    const p = new T.CylinderGeometry(.09, .1, 3, 8); p.translate(x, -1.5, z); beams.push(p);
  }
  for (let x = len + .5; x < len + platLen; x += 2) { const p = new T.CylinderGeometry(.09, .1, 3, 8); p.translate(x, -1.5, -platWidth + width / 2 - .05); beams.push(p); }
  g.add(new T.Mesh(mergeGeometries(beams), woodDark));
  // Garde-corps galvanisés des deux côtés de la passerelle : montants tous les 1,5 m, trois lisses.
  const rails = [];
  for (const z of [-width / 2, width / 2]) {
    for (let x = .05; x <= len + .01; x += 1.5) { const p = new T.CylinderGeometry(.022, .022, 1.0, 8); p.translate(x, .5, z); rails.push(p); }
    for (const y of [.33, .66, .98]) {
      const r = new T.CylinderGeometry(.018, .018, len, 8); r.rotateZ(Math.PI / 2); r.translate(len / 2, y, z); rails.push(r);
    }
  }
  g.add(new T.Mesh(mergeGeometries(rails), steel));
  return g;
}

// ---------------------------------------------------------------- ponton flottant en cubes noirs
function createFloatingPontoon(len, width, armLen) {
  const g = new T.Group();
  const cube = new RoundedBoxGeometry(.49, .4, .49, 1, .05);
  const cells = [];
  for (let i = 0; i < Math.round(len / .5); i++) for (let j = 0; j < Math.round(width / .5); j++) cells.push([i * .5 + .25, (j - (width / .5 - 1) / 2) * .5]);
  // Bras en équerre au bout, vers la droite (tribord).
  const end = Math.round(len / .5) * .5;
  for (let i = 0; i < Math.round(width / .5); i++) for (let j = 1; j <= Math.round(armLen / .5); j++) cells.push([end - width + i * .5 + .25, width / 2 + (j - .5) * .5]);
  const mat = new T.MeshStandardMaterial({color: 0x141617, roughness: .55});
  const inst = new T.InstancedMesh(cube, mat, cells.length);
  const m = new T.Matrix4();
  const rnd = seeded(5);
  cells.forEach(([x, z], i) => inst.setMatrixAt(i, m.makeTranslation(x, -.02 + .015 * rnd(), z)));
  g.add(inst);
  // Taquets d'amarrage (gris).
  const cleat = new T.MeshStandardMaterial({color: 0x8d9196, roughness: .4, metalness: .5});
  for (let x = 2; x < len; x += 4) for (const z of [-width / 2 + .15, width / 2 - .15]) {
    const c = new T.Mesh(new T.BoxGeometry(.22, .06, .06), cleat);
    c.position.set(x, .22, z);
    g.add(c);
  }
  return g;
}

function createArm(len) {
  const g = new T.Group();
  const steel = new T.MeshStandardMaterial({color: 0xa9adb1, roughness: .35, metalness: .65});
  const parts = [];
  const tube = new T.CylinderGeometry(.045, .045, len, 12); tube.rotateZ(Math.PI / 2); tube.translate(len / 2, .32, 0); parts.push(tube);
  for (const x of [.15, len * .45]) { const leg = new T.CylinderGeometry(.03, .03, .34, 8); leg.translate(x, .16, 0); parts.push(leg); }
  const plate = new T.BoxGeometry(.25, .02, .25); plate.translate(.15, .01, 0); parts.push(plate);
  g.add(new T.Mesh(mergeGeometries(parts), steel));
  return g;
}

// ---------------------------------------------------------------- feuilles mortes
function leafAtlas() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  const rnd = seeded(77);
  for (let k = 0; k < 4; k++) {
    g.save();
    g.translate(32 + k * 64, 32);
    g.fillStyle = '#e6e6e6';
    g.beginPath();
    if (k % 2 === 0) {
      // Feuille de platane / érable : cinq lobes.
      for (let i = 0; i <= 10; i++) {
        const a = -Math.PI / 2 + i / 10 * Math.PI * 2, r = i % 2 === 0 ? 27 : 13 + 4 * rnd();
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r * .95);
      }
    } else {
      // Feuille de chêne ou de peuplier : ovale à lobes doux.
      for (let i = 0; i <= 24; i++) {
        const a = i / 24 * Math.PI * 2, r = (k === 1 ? 1 + .12 * Math.sin(a * 7) : 1);
        g.lineTo(Math.cos(a) * 14 * r, Math.sin(a) * 27 * r);
      }
    }
    g.fill();
    g.strokeStyle = 'rgba(90,70,50,.7)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, 26); g.lineTo(0, -24); g.stroke();
    g.restore();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

function createLeaves(data, sites, max) {
  const geo = new T.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  // Coordonnées de texture remappées par instance : une des quatre feuilles de l'atlas (via 4 maillages).
  const tex = leafAtlas();
  const group = new T.Group();
  const meshes = [];
  const rnd = seeded(123);
  const colors = [[.52, .3, .12], [.62, .38, .14], [.45, .27, .14], [.7, .5, .2], [.38, .22, .1], [.58, .26, .1]];
  for (let k = 0; k < 4; k++) {
    const g = geo.clone();
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (k + uv.getX(i)) / 4);
    const mat = new T.MeshStandardMaterial({map: tex, alphaTest: .5, side: T.DoubleSide, roughness: .85});
    const inst = new T.InstancedMesh(g, mat, Math.ceil(max / 4));
    let n = 0;
    const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), p = new T.Vector3(), s = new T.Vector3(), c = new T.Color();
    for (const {x, z, heading, radius, spread} of sites) {
      const per = Math.ceil(max / 4 / sites.length);
      let tries = 0;
      for (let i = 0; i < per && tries < per * 6; tries++) {
        const a = (heading + (rnd() * 2 - 1) * spread) * deg, r = 1 + Math.pow(rnd(), .7) * radius;
        const px = x + Math.sin(a) * r, pz = z - Math.cos(a) * r;
        const y = data.heightAt(px, pz);
        if (y < .12) continue;
        p.set(px, y + .045 + .05 * rnd(), pz);
        e.set((rnd() - .5) * .6, rnd() * 6.28, (rnd() - .5) * .6);
        q.setFromEuler(e);
        const sz = .09 + .08 * rnd();
        s.set(sz, 1, sz * (.8 + .4 * rnd()));
        inst.setMatrixAt(n, m.compose(p, q, s));
        const cc = colors[Math.floor(rnd() * colors.length)];
        c.setRGB(cc[0], cc[1], cc[2]).multiplyScalar(.8 + .4 * rnd());
        inst.setColorAt(n, c);
        n++; i++;
      }
    }
    inst.count = n;
    inst.userData.total = n;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.computeBoundingSphere();
    group.add(inst);
    meshes.push(inst);
  }
  return {group, meshes};
}

// ---------------------------------------------------------------- roseaux
// Au-delà de LOD_DIST (m), un roseau n'est plus qu'une tige et un plumet ; la sélection des proches est refaite
// quand la caméra a bougé de LOD_MARGIN / 2.
const LOD_DIST = 40, LOD_MARGIN = 10;
const reedVertex = /* glsl */`
  attribute vec4 rp;      // partie (0 tige, 1 feuille, 2 plumet), hauteur d'attache, azimut, longueur
  attribute vec4 reed;    // x, z, y du pied, hauteur
  attribute vec4 rshape;  // azimut de l'inclinaison, inclinaison, graine, épaisseur
  uniform float time, windForce, screenH, plumeAmount, lod, lodDist;
  uniform vec2 windDir;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  vec3 stemAt(float t, vec3 base, float H, vec2 bend) {
    return base + vec3(bend.x * t * t * H, t * H * (1. - .12 * dot(bend, bend)), bend.y * t * t * H);
  }
  void main() {
    vec3 base = vec3(reed.x, reed.z, reed.y);
    float H = reed.w;
    float seed = rshape.z;
    float gust = .6 + .4 * sin(time * 1.3 + base.x * .21 + base.z * .17 + seed * 6.28) * sin(time * .37 + seed * 3.);
    vec2 lean = vec2(cos(rshape.x), sin(rshape.x)) * rshape.y;
    vec2 bend = lean + windDir * windForce * gust * .32;
    vec3 toCam = cameraPosition - base;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x) + 1e-4);
    // Taille d'un pixel à cette distance : une tige plus fine qu'un pixel est élargie et rendue partiellement couvrante.
    float pix = 2. * length(toCam) / (projectionMatrix[1][1] * screenH);
    vec3 p;
    float part = rp.x;
    vec3 n = normalize(vec3(toCam.x, 0., toCam.z));
    if (part < .5) {
      float t = position.y;
      float w = rshape.w * (1. - .55 * t), we = max(w, pix);
      vCov = w / we;
      p = stemAt(t, base, H, bend) + side * position.x * we;
      vT = t;
    } else if (part < 1.5) {
      // Feuille rubanée : part de la tige, s'écarte puis retombe ; elle se couche dans le vent.
      float s = position.y;
      vec3 a = stemAt(rp.y, base, H, bend);
      vec2 d = normalize(vec2(cos(rp.z), sin(rp.z)) + windDir * windForce * gust * .6);
      float L = rp.w * H * 1.25;
      // Le limbe vrille : à moitié dressé, il se voit aussi de côté et pas seulement de dessus.
      vec3 across = vec3(-d.y, .4, d.x);
      float w = .034 * (1. - s * .8) * (.6 + .6 * sin(s * 3.14)), we = max(w, pix);
      vCov = w / we;
      p = a + vec3(d.x, 0., d.y) * s * L + vec3(0., (.5 * s - 1.05 * s * s) * L, 0.)
        + normalize(across) * position.x * we;
      n = normalize(vec3(0., 1., 0.) + vec3(d.x, 0., d.y) * (.9 * s - .3));
      vT = rp.y + s * .1;
    } else {
      // Plumet : deux cartes croisées en haut de la tige, penchées comme la tige.
      float t = position.y;
      vec3 top = stemAt(.86 + .2 * t, base, H, bend * 1.15);
      // rp.w = 1 : carte unique tournée vers la caméra (roseaux lointains).
      vec3 o3 = rp.w > .5 ? side : vec3(cos(rp.z), 0., sin(rp.z));
      float w = .09 * H * (.4 + .6 * sin(t * 3.14)), we = max(w, pix);
      vCov = w / we;
      p = top + o3 * position.x * we;
      vT = .9 + .1 * t;
    }
    // Deux niveaux de détail : le maillage complet près de la caméra, une tige et un plumet au-delà de lodDist.
    // Les triangles de l'autre niveau, et les plumets hors saison, sont réduits à un point que la carte ne dessine pas.
    float dc = length(toCam.xz);
    if ((lod < .5 ? dc > lodDist : dc <= lodDist) || (part > 1.5 && plumeAmount < .05)) p = base;
    vU = position.x;
    vPart = part;
    vSeed = seed;
    vWorld = p;
    vNormal = n;
    vec4 mvPosition = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const reedFragment = /* glsl */`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dry, plumeAmount;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main() {
    #include <logdepthbuf_fragment>
    float s = vSeed;
    // Chaque tige sèche à son rythme ; quelques vieilles tiges sèches restent au printemps.
    float r = fract(s * 7.31);
    float d = clamp(dry + (r - .5) * .3 + step(.9, r) * .6 * (1. - dry), 0., 1.);
    vec3 green = mix(vec3(.07, .15, .045), vec3(.15, .25, .07), fract(s * 3.7));
    vec3 straw = mix(vec3(.42, .34, .2), vec3(.58, .48, .3), fract(s * 5.3));
    vec3 col = mix(green, straw, d) * mix(.55, 1., smoothstep(.0, .5, vT));
    if (vPart > 1.5) {
      // Plumet plumeux : bords effilochés, pourpre-brun en fin d'été, beige grisé en hiver.
      float edge = 1. - abs(vU) * 2.;
      float fluff = h21(floor(vec2(vU * 40., vT * 160.)) + s * 50.);
      if (plumeAmount < .05 || edge * (.6 + .6 * fluff) < .35) discard;
      col = mix(vec3(.24, .16, .15), vec3(.44, .37, .3), d);
    }
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    if (dot(N, V) < 0.) N = -N;
    float NL = max(0., dot(N, sunDir) * .7 + .3);
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .55;
    float ao = mix(.35, 1., smoothstep(0., .45, vT));
    // Tige ronde et feuille à nervure : bords plus sombres que le milieu.
    float round = vPart > 1.5 ? 1. : 1. - .45 * vU * vU * 4.;
    // Une touffe dense s'ombre elle-même : la lumière du ciel n'arrive qu'en partie.
    vec3 light = sunColor * (NL * .55 + back) + skyLight * .6;
    gl_FragColor = vec4(col * light * ao * round, clamp(vCov, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

function reedGeometry(simple) {
  const pos = [], rp = [], idx = [];
  const quad = (a, b, c, d) => idx.push(a, b, d, a, d, c);
  if (simple) {
    // Roseau lointain : une tige d'un segment et un plumet face à la caméra, 4 triangles.
    pos.push(-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0); rp.push(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    quad(0, 1, 2, 3);
    pos.push(-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0); rp.push(2, 0, 0, 1, 2, 0, 0, 1, 2, 0, 0, 1, 2, 0, 0, 1);
    quad(4, 5, 6, 7);
  } else {
  // Tige : bande de 3 segments.
  for (let i = 0; i <= 3; i++) { pos.push(-.5, i / 3, 0, .5, i / 3, 0); rp.push(0, 0, 0, 0, 0, 0, 0, 0); }
  for (let i = 0; i < 3; i++) quad(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  // Quatre feuilles de 2 segments.
  for (const [at, az, len] of [[.28, 0, .26], [.42, 2.4, .25], [.56, 4.3, .22], [.7, 1.1, .17]]) {
    const b = pos.length / 3;
    for (let i = 0; i <= 2; i++) { pos.push(-.5, i / 2, 0, .5, i / 2, 0); rp.push(1, at, az, len, 1, at, az, len); }
    for (let i = 0; i < 2; i++) quad(b + i * 2, b + i * 2 + 1, b + i * 2 + 2, b + i * 2 + 3);
  }
  // Plumet : deux cartes croisées.
  for (const az of [0, 1.5708]) {
    const b = pos.length / 3;
    for (let i = 0; i <= 1; i++) { pos.push(-.5, i, 0, .5, i, 0); rp.push(2, 0, az, 0, 2, 0, az, 0); }
    quad(b, b + 1, b + 2, b + 3);
  }
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('rp', new T.Float32BufferAttribute(rp, 4));
  g.setIndex(idx);
  return g;
}

function createReeds(data, shoreAt, low, {clumps, avoid}) {
  const max = low ? 6000 : 18000;
  const lake = data.meta.lake;
  // Roselières vues sur les photos et l'orthophoto (poids relatifs) ; ailleurs, rares touffes éparses.
  const beds = [
    {x: -692, z: -470, r: 40, w: 1}, {x: -702, z: -432, r: 20, w: .5},   // rive ouest, vue des roseaux (IMG_1649)
    {x: -368, z: 287, r: 45, w: 1}, {x: -330, z: 300, r: 60, w: .5},     // rive sud (IMG_3092)
    {x: -391, z: -585, r: 110, w: .9},                                    // le marais, au nord
  ];
  // Bruit à grande maille : les roseaux poussent par taches, pas en liseré régulier.
  const patch = (x, z) => {
    const v = Math.sin(x * .061 + Math.sin(z * .043) * 2.1) * Math.sin(z * .057 - x * .019 + 1.3);
    return Math.max(0, v - .25) / .75;
  };
  const weight = (x, z) => {
    let w = .02 * patch(x, z);
    for (const b of beds) w += b.w * Math.exp(-((x - b.x) ** 2 + (z - b.z) ** 2) / (2 * b.r * b.r)) * (.35 + .65 * patch(x * 2.3, z * 2.3));
    return w;
  };
  const inWedge = (x, z, [cx, cz, h0, h1, dmax]) => {
    const b = (Math.atan2(x - cx, -(z - cz)) / deg + 360) % 360;
    return Math.hypot(x - cx, z - cz) < dmax && b > h0 && b < h1;
  };
  const blocked = (x, z, clump) => avoid.some(a => (clump && a.shoreOnly) ? false
    : a.wedge ? inWedge(x, z, a.wedge)
    : a.seg ? segDist(x, z, a.seg) < a.r
    : Math.hypot(x - a.x, z - a.z) < a.r);
  const rnd = seeded(2024);
  const reedA = new Float32Array(max * 4), shapeA = new Float32Array(max * 4);
  let n = 0;
  const put = (px, pz, H, above) => {
    const y = Math.max(-1.2, data.heightAt(px, pz));
    // Pour les touffes des photos, la hauteur choisie est celle qui dépasse de l'eau.
    if (above && y < 0) H -= y;
    reedA.set([px, pz, y - .05, H], n * 4);
    shapeA.set([rnd() * 6.28, .03 + .12 * rnd() * rnd(), rnd(), .011 + .007 * rnd()], n * 4);
    n++;
  };
  // Touffes des photos d'abord (elles doivent y être quoi qu'il arrive).
  for (const c of clumps) {
    for (let k = 0; k < c.n && n < max; k++) {
      const a = rnd() * 6.283, r = c.r * Math.sqrt(rnd());
      const px = c.x + Math.cos(a) * r, pz = c.z + Math.sin(a) * r;
      if (blocked(px, pz, true)) continue;
      put(px, pz, c.h[0] + (c.h[1] - c.h[0]) * rnd(), true);
    }
  }
  // Puis le long des rives officielles (et de l'île) par pas de 0,5 m.
  const rings = [lake.outline, ...(lake.islands || [])];
  const steps = [];
  let total = 0;
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length];
    const L = Math.hypot(bx - ax, bz - az);
    const m = Math.max(1, Math.round(L / .5));
    for (let k = 0; k < m; k++) {
      const x = ax + (bx - ax) * k / m, z = az + (bz - az) * k / m;
      const w = weight(x, z);
      steps.push([x, z, (bx - ax) / L, (bz - az) / L, w]);
      total += w;
    }
  }
  const perW = (max - n) / total;
  for (const [x, z, tx, tz, w] of steps) {
    let count = w * perW;
    count = Math.floor(count) + (rnd() < count % 1 ? 1 : 0);
    for (let k = 0; k < count && n < max; k++) {
      // Normale à la rive (côté eau ou terre : on teste avec la distance signée) puis tirage dans la bande -3 à +1 m.
      const off = -3.2 + 4.2 * Math.pow(rnd(), .8);
      const along = (rnd() - .5) * .5;
      let nx = -tz, nz = tx;
      if (shoreAt(x + nx, z + nz) < shoreAt(x - nx, z - nz)) { nx = -nx; nz = -nz; }
      const px = x + nx * off + tx * along, pz = z + nz * off + tz * along;
      const sd = shoreAt(px, pz);
      if (sd < -3.4 || sd > 1.3 || blocked(px, pz)) continue;
      put(px, pz, 1.5 + 1.0 * rnd() * (sd < 0 ? 1 : .8));
    }
  }
  const uniforms = T.UniformsUtils.merge([T.UniformsLib.fog, {
    time: {value: 0}, windForce: {value: .3}, windDir: {value: new T.Vector2(1, 0)},
    sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, skyLight: {value: new T.Color()},
    dry: {value: 0}, plumeAmount: {value: 1}, screenH: {value: 900}, lod: {value: 0}, lodDist: {value: LOD_DIST},
  }]);
  // Couverture alpha (multi-échantillonnage) : les tiges lointaines se fondent au lieu de faire des traits blancs.
  // Les deux niveaux partagent les mêmes objets uniformes, sauf lod.
  const material = lod => new T.ShaderMaterial({uniforms: {...uniforms, lod: {value: lod}}, vertexShader: reedVertex,
    fragmentShader: reedFragment, side: T.DoubleSide, fog: true, alphaToCoverage: true});
  const build = (simple, rA, sA, count) => {
    const geo = reedGeometry(simple);
    geo.setAttribute('reed', new T.InstancedBufferAttribute(rA, 4).setUsage(simple ? T.StaticDrawUsage : T.DynamicDrawUsage));
    geo.setAttribute('rshape', new T.InstancedBufferAttribute(sA, 4).setUsage(simple ? T.StaticDrawUsage : T.DynamicDrawUsage));
    geo.instanceCount = count;
    geo.boundingSphere = new T.Sphere(new T.Vector3(), 1e5);
    const m = new T.Mesh(geo, material(simple ? 1 : 0));
    m.frustumCulled = false;
    return m;
  };
  // Niveau lointain : tous les roseaux, 4 triangles chacun.
  const far = build(true, reedA.slice(0, n * 4), shapeA.slice(0, n * 4), n);
  far.name = 'roseaux-loin';
  // Niveau proche : seuls les roseaux à moins de LOD_DIST + LOD_MARGIN de la caméra, recopiés quand elle s'est déplacée.
  const nearR = new Float32Array(Math.max(4, n * 4)), nearS = new Float32Array(Math.max(4, n * 4));
  const near = build(false, nearR, nearS, 0);
  near.name = 'roseaux-pres';
  const mesh = new T.Group();
  mesh.name = 'roseaux';
  mesh.add(far, near);
  const cam = new T.Vector3(), last = new T.Vector3(1e9, 0, 1e9);
  let seen = false;
  // La caméra n'est pas passée à update() : on retient celle de la dernière image (une image de retard, couverte par la marge).
  far.onBeforeRender = (r, s, camera) => { camera.getWorldPosition(cam); seen = true; };
  const R2 = (LOD_DIST + LOD_MARGIN) ** 2;
  function select() {
    if (!seen || Math.hypot(cam.x - last.x, cam.z - last.z) < LOD_MARGIN * .5) return;
    last.copy(cam);
    let k = 0;
    for (let i = 0; i < n; i++) {
      const dx = reedA[i * 4] - cam.x, dz = reedA[i * 4 + 1] - cam.z;
      if (dx * dx + dz * dz > R2) continue;
      for (let j = 0; j < 4; j++) { nearR[k * 4 + j] = reedA[i * 4 + j]; nearS[k * 4 + j] = shapeA[i * 4 + j]; }
      k++;
    }
    const g = near.geometry;
    g.attributes.reed.needsUpdate = true;
    g.attributes.rshape.needsUpdate = true;
    g.instanceCount = k;
  }
  return {mesh, uniforms, count: n, select, near, far};
}

// ---------------------------------------------------------------- assemblage
function placeOnShore(data, x, z, heading, minDepth) {
  // Avance depuis (x, z) dans la direction heading jusqu'à trouver au moins minDepth d'eau.
  const [fx, fz] = fwdOf(heading);
  for (let d = 0; d < 60; d += .25) if (-data.heightAt(x + fx * d, z + fz * d) >= minDepth) return [x + fx * d, z + fz * d, d];
  return [x, z, 0];
}

// Pose un objet à terre : hauteur moyenne du sol sous l'avant, l'arrière et les deux flancs, assiette et gîte suivant la pente.
// lift : hauteur de l'origine de l'objet au-dessus du point le plus bas de sa coque.
function restOnGround(data, obj, x, z, heading, halfL, halfW, lift) {
  const [fx, fz] = fwdOf(heading), [sx, sz] = fwdOf(heading + 90);
  const g = (a, b) => data.heightAt(x + fx * a + sx * b, z + fz * a + sz * b);
  const bow = g(halfL, 0), stern = g(-halfL, 0), stbd = g(0, halfW), port = g(0, -halfW);
  obj.position.set(x, Math.max((bow + stern + stbd + port) / 4, -.05) + lift, z);
  obj.rotation.order = 'YZX';
  obj.rotation.y = yawOf(heading);
  obj.rotation.z = Math.atan2(bow - stern, 2 * halfL);
  obj.rotation.x = -Math.atan2(stbd - port, 2 * halfW);
  // Posé pour de vrai : la quille s'enfonce de quelques centimètres dans l'herbe ou les galets, quelle que soit
  // la hauteur de l'origine du modèle, et une ombre de contact (lumière du ciel bouchée sous la coque) l'ancre au sol.
  const ground = obj.position.y - lift;
  obj.updateMatrixWorld(true);
  const box = new T.Box3().setFromObject(obj);
  obj.position.y += ground - .09 - box.min.y;
  const shadow = contactShadow(halfL, halfW);
  shadow.position.y = ground + .05 - obj.position.y;
  obj.add(shadow);
}

// Ombre de contact : une tache sombre et floue sous un objet posé (occlusion du ciel, visible même par temps gris).
let contactTex;
function contactShadow(halfL, halfW) {
  if (!contactTex) {
    const n = 64, d = new Uint8Array(n * n * 4);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const u = (i + .5) / n * 2 - 1, v = (j + .5) / n * 2 - 1;
      const r = Math.hypot(u, v);
      const a = Math.pow(Math.max(0, 1 - r), 1.6);
      d.set([0, 0, 0, Math.round(255 * a)], (i + j * n) * 4);
    }
    contactTex = new T.DataTexture(d, n, n);
    contactTex.needsUpdate = true;
    contactTex.magFilter = contactTex.minFilter = T.LinearFilter;
  }
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({map: contactTex, transparent: true, opacity: .85, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -4}));
  m.name = 'ombre-contact';
  m.rotation.x = -Math.PI / 2;
  // Le repère de l'objet : x le long de la coque (cap), z en travers.
  m.scale.set(halfL * 2.5, halfW * 2.9, 1);
  m.renderOrder = 1;
  return m;
}

export function createProps(data, water, {low, shoreAt, orthoColor}) {
  const group = new T.Group();
  group.name = 'objets';
  const bobbers = [];
  const avoid = [];   // zones sans roseaux (objets, devant les photographes)
  const clumps = [];  // touffes de roseaux vues sur les photos

  // La Louisette (IMG_6501) : posée sur la grève, au sec juste au bord de l'eau, parallèle à la rive, l'avant vers
  // le sud-sud-est (cap 165). Le photographe est 2,5 m derrière, regard au cap 110 : il voit le flanc et le nom,
  // l'avant à droite de l'image et un peu fuyant. Un pédalo tiré à terre à gauche, des roseaux à droite.
  {
    const x = -697.9, z = -258.2, H = 165;
    const lou = createLouisette();
    lou.name = 'Louisette';
    restOnGround(data, lou, x, z, H, 1.05, .6, -.03);
    group.add(lou);
    const [cx, cz] = fwdOf(110);
    const cam = [x - cx * 2.5, z - cz * 2.5];
    avoid.push({x, z, r: 2.1}, {seg: [cam, [x, z]], r: 1.5});
    // Pédalo tiré sur la grève, à gauche du canot vu du photographe, l'avant le long de la rive.
    const [px, pz] = fwdOf(70);
    const ped = createPedalo(0xc8213a);
    ped.name = 'pedalo-greve';
    restOnGround(data, ped, cam[0] + px * 4.6, cam[1] + pz * 4.6, 30, 1.1, .6, .17);
    group.add(ped);
    avoid.push({x: ped.position.x, z: ped.position.z, r: 2});
    // Roseaux derrière, à droite du canot, au bord de l'eau.
    const [rx, rz] = fwdOf(140);
    clumps.push({x: cam[0] + rx * 5.6, z: cam[1] + rz * 5.6, r: 1.5, n: 260, h: [1.4, 2.2]});
  }

  // Pédalos : alignés le long de la rive devant la base de voile, l'avant tourné vers la berge.
  {
    // Rangée serrée (1,7 m d'entraxe) au bord de l'eau, en face du photographe d'IMG_6511.
    const palette = [0xc8213a, 0x2f8f3e, 0xf2c419, 0xd63c2a, 0x2a6fb8, 0xf2c419, 0xb0283f, 0x2f8f3e];
    const [ax, az] = fwdOf(38.7);
    for (let i = 0; i < palette.length; i++) {
      const o = (i - (palette.length - 1) / 2) * 1.7;
      const sx = -681 + ax * o - 6 * Math.sin(129 * deg), sz = -279 + az * o + 6 * Math.cos(129 * deg);
      // Le long de la normale à la rive (vers l'eau, sud-est), on cherche 0,35 m de fond.
      const [x, z] = placeOnShore(data, sx, sz, 129, .35);
      const p = createPedalo(palette[i]);
      p.name = `pedalo${i}`;
      p.position.set(x, 0, z);
      p.rotation.y = yawOf(309 + (i % 3 - 1) * 3);
      group.add(p);
      bobbers.push({obj: p, x, z, base: -.05, k: .9, phase: i});
      avoid.push({x, z, r: 2.2});
    }
  }

  // Ponton d'amarrage de la rive sud (IMG_8184) : passerelle de 15 m dans l'axe de la photo, plateforme au bout vers la gauche.
  {
    const cam = [-557.4, 261.1], h = 10;
    const [fx, fz] = fwdOf(h), [rx, rz] = fwdOf(h + 90);
    const start = 7;
    const jetty = createJetty(15, 1.6, 2.8, 5.5);
    jetty.name = 'ponton-amarrage';
    const x0 = cam[0] + fx * start, z0 = cam[1] + fz * start;
    jetty.position.set(x0, .95, z0);
    jetty.rotation.y = yawOf(h);
    group.add(jetty);
    avoid.push({seg: [[x0, z0], [x0 + fx * 18, z0 + fz * 18]], r: 1.4}, {seg: [cam, [x0, z0]], r: 2});
    // Roseaux à droite de la passerelle, contre la berge.
    clumps.push({x: x0 + rx * 2.6 + fx * 3, z: z0 + rz * 2.6 + fz * 3, r: 1.8, n: 320, h: [1.3, 2.1]});
  }

  // Ponton flottant de la base de voile (IMG_8188) : il part de la berge, devant à gauche, et file vers l'est-sud-est.
  {
    const cam = [-649, -321.5], hd = 112;
    const [fx, fz] = fwdOf(85), [lx, lz] = fwdOf(-5), [px, pz] = fwdOf(hd);
    const sx = cam[0] + fx * 1.2 + lx * 1.6, sz = cam[1] + fz * 1.2 + lz * 1.6;
    const [x, z, d] = placeOnShore(data, sx, sz, hd, .12);
    const pont = createFloatingPontoon(20, 2.5, 8);
    pont.name = 'ponton-flottant';
    pont.position.set(x, 0, z);
    pont.rotation.y = yawOf(hd);
    group.add(pont);
    bobbers.push({obj: pont, x: x + px * 10, z: z + pz * 10, base: 0, k: .35, phase: 0});
    avoid.push({seg: [[x, z], [x + px * 21, z + pz * 21]], r: 2}, {seg: [cam, [x, z]], r: 2});
    // Bras d'amarrage : un tube galvanisé de la berge au ponton, posé sur deux pieds.
    const arm = createArm(Math.max(2.5, d + 2.5));
    const [ax, az] = [sx - px * 1.5 + 1.1 * fwdOf(hd + 90)[0], sz - pz * 1.5 + 1.1 * fwdOf(hd + 90)[1]];
    arm.position.set(ax, Math.max(.15, data.heightAt(ax, az)), az);
    arm.rotation.y = yawOf(hd + 8);
    group.add(arm);
  }

  // Feuilles mortes au pied des deux pontons (novembre), plus serrées près du photographe.
  const leaves = createLeaves(data, [
    {x: -557.4, z: 261.1, heading: 10, radius: 8, spread: 80},
    {x: -557.4, z: 261.1, heading: 10, radius: 4, spread: 70},
    {x: -649, z: -321.5, heading: 110, radius: 4, spread: 80},
  ], low ? 3000 : 9000);
  group.add(leaves.group);

  // Roseaux, dont quelques tiges au premier plan à gauche de la vue des roseaux (IMG_1649).
  {
    const cam = [-697.2, -452.3];
    // L'œil est à 2,7 m au-dessus de l'eau : la touffe est à 6 m pour que ses pointes entrent dans le bas de l'image.
    const [fx, fz] = fwdOf(99);
    clumps.push({x: cam[0] + fx * 6, z: cam[1] + fz * 6, r: 1.9, n: 260, h: [1.1, 1.8]});
    // Sur la vidéo, rien ne masque le lac du milieu au bord droit (caps 109 à 135).
    avoid.push({wedge: [cam[0], cam[1], 109, 140, 40], shoreOnly: true});
  }
  const reeds = createReeds(data, shoreAt, low, {clumps, avoid});
  group.add(reeds.mesh);

  // Positions des objets (pour caler les vues et les vérifier).
  group.userData.where = {};
  for (const o of group.children) if (o.name) group.userData.where[o.name] = [+o.position.x.toFixed(1), +o.position.z.toFixed(1)];
  group.userData.reeds = reeds.count;

  function update(dt, time, env, state) {
    const u = reeds.uniforms;
    reeds.select();
    u.time.value = time;
    u.screenH.value = innerHeight * Math.min(devicePixelRatio, 2);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
    if (water?.state) {
      u.windDir.value.copy(water.state.dir);
      u.windForce.value = Math.min(1.2, .1 + water.state.U / 7);
    }
    const doy = dayOfYear(state.month, state.day);
    // Roseaux : verts de mi-mai à fin août, secs de mi-octobre à avril ; plumets d'août à mars.
    u.dry.value = doy < 200 ? 1 - ramp(105, 150, doy) * .85 : ramp(235, 290, doy);
    u.plumeAmount.value = doy >= 215 || doy < 100 ? 1 : 0;
    // Feuilles au sol de mi-octobre à janvier.
    const f = doy >= 200 ? ramp(285, 310, doy) : 1 - ramp(0, 35, doy);
    for (const m of leaves.meshes) m.count = Math.round(m.userData.total * f);
    leaves.group.visible = f > 0;
    // Flottaison des pédalos et du ponton.
    for (const b of bobbers) {
      const w = water.heightAt(b.x, b.z);
      b.obj.position.y = b.base + w * b.k + .01 * Math.sin(time * 1.1 + b.phase);
    }
  }
  return {group, update};
}
