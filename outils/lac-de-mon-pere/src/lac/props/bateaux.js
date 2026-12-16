// Bateaux de la rive, tout en code, d'après les photos de référence (docs/REFERENCES.md) :
//  - la Louisette (IMG_6501) : petit canot rotomoulé vert foncé, très large, à l'avant rond, gros plat-bord roulé,
//    cordage blanc passé dans des oreilles moulées, bosse de banc au milieu, planche de bois en travers, nom peint à la main ;
//  - le pédalo Blumarine (IMG_6501) : coque blanche, capot rouge en demi-cylindre, numéro, fanion sur une hampe ;
//  - les pédalos de location (IMG_6511) : coques de couleur, dosseret blanc arrondi ;
//  - le catamaran de sport tiré sur la pelouse (IMG_8212) : deux coques blanches, trampoline, mât de 8 m ;
//  - les Optimist blancs sur leurs chariots (IMG_6511) ;
//  - le bateau rouge à moteur hors-bord au bord du ponton d'amarrage (IMG_8184).
// Dimensions estimées sur les photos et d'après les jauges de série (Optimist : 2,31 x 1,13 m ; catamaran type 16 pieds).
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {loft, tube, bar} from './outils.js';

const V = (x, y, z) => new T.Vector3(x, y, z);

// ---------------------------------------------------------------- écriture peinte à la main
// « Louisette » en cursive d'écolier, tracée trait par trait (pas de police : le rendu est le même partout).
// Unités : hauteur d'x = 1, ligne de base y = 0.
const LOUISETTE = [
  // L : petite boucle en haut, hampe qui descend en biais, boucle au pied, trait qui file vers le o.
  [[.62, 1.95], [.95, 2.38], [.68, 2.55], [.42, 2.3], [.5, 1.9], [.42, 1.2], [.28, .45], [.1, .08], [.3, -.04], [.5, .14], [.32, .26],
    [.55, .06], [.95, .04], [1.3, .42], [1.5, .95]],
  // o
  [[1.5, .95], [1.22, .86], [1.13, .42], [1.33, .02], [1.62, .2], [1.62, .72], [1.5, .95], [1.72, .9], [1.95, .86]],
  // u
  [[1.95, .86], [2.05, .98], [2.02, .5], [2.05, .12], [2.3, .02], [2.58, .35], [2.68, .98], [2.64, .45], [2.7, .1], [2.85, .02], [3.05, .25], [3.17, .98]],
  // i
  [[3.17, .98], [3.14, .45], [3.18, .1], [3.35, .02], [3.55, .25], [3.78, .98]],
  // s
  [[3.78, .98], [3.98, .55], [4.02, .2], [3.85, .0], [3.62, .1], [3.8, .06], [4.05, .1], [4.25, .3], [4.55, .62], [4.52, .95], [4.28, .82],
    [4.22, .38], [4.4, .03], [4.72, .12], [4.9, .4]],
  // t t
  [[4.9, .4], [4.98, 1.7], [4.92, .7], [4.93, .15], [5.1, .01], [5.35, .25], [5.47, 1.7], [5.42, .7], [5.43, .15], [5.6, .01], [5.85, .22]],
  // e
  [[5.85, .22], [6.15, .62], [6.1, .95], [5.86, .82], [5.8, .38], [6.0, .02], [6.35, .1], [6.6, .35]],
];
const LOUISETTE_EXTRA = [[[3.22, 1.42], [3.27, 1.47]], [[4.72, 1.08], [5.12, 1.13], [5.72, 1.1]]];

function catmull(pts, n = 10) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function nameTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d');
  const s = 125, ox = 40, oy = 345;
  g.strokeStyle = '#fff';
  g.fillStyle = '#fff';
  g.lineCap = g.lineJoin = 'round';
  // Pinceau : trait un peu irrégulier, appuyé dans les descentes, deux passages légèrement décalés.
  for (const pass of [0, 1]) {
    for (const stroke of [...LOUISETTE, ...LOUISETTE_EXTRA]) {
      const pts = catmull(stroke, 12);
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const down = Math.max(0, y0 - y1) / Math.max(1e-3, Math.hypot(x1 - x0, y1 - y0));
        g.lineWidth = s * (.105 + .04 * down + .012 * Math.sin(i * 1.7 + pass)) * (pass ? .8 : 1);
        g.globalAlpha = pass ? .6 : 1;
        g.beginPath();
        g.moveTo(ox + x0 * s + pass * 1.5, oy - y0 * s);
        g.lineTo(ox + x1 * s + pass * 1.5, oy - y1 * s);
        g.stroke();
      }
    }
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function textTexture(draw, w = 256, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Tôle d'aluminium larmée (seuil, marchepied).
let diamondTex;
export function diamondPlate() {
  if (diamondTex) return diamondTex;
  diamondTex = textTexture((g, w, h) => {
    g.fillStyle = '#9ea2a4'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < w; x += 16) {
      g.save(); g.translate(x + 4, y + 8); g.rotate((y / 16) % 2 ? .7 : -.7);
      g.fillStyle = '#c9cdcf'; g.fillRect(-5, -1.5, 10, 3);
      g.fillStyle = '#6f7375'; g.fillRect(-5, 1.5, 10, 1);
      g.restore();
    }
  }, 128, 128);
  diamondTex.wrapS = diamondTex.wrapT = T.RepeatWrapping;
  return diamondTex;
}

// ---------------------------------------------------------------- canot rotomoulé (Louisette, bateau rouge)
// u : de l'arrière (0) à l'avant (1) ; s : de bâbord (-1) à tribord (1) en passant sous la coque.
function dinghyShape({L, B, sheer = .4, bowRise = .08}) {
  const half = u => u < .45 ? B * (.78 + .22 * Math.sin(Math.PI * u / .9)) : B * Math.sqrt(Math.max(0, 1 - Math.pow((u - .45) / .55, 2.3)));
  const sh = u => sheer + bowRise * u * u;
  const keel = u => .025 + .14 * Math.pow(Math.max(0, (u - .6) / .4), 2) + .02 * Math.pow(Math.max(0, (.15 - u) / .15), 2);
  const point = (u, s, out = new T.Vector3()) => {
    const b = half(u), h = sh(u), k = keel(u), a = Math.abs(s);
    let y, z;
    if (a < .5) { y = k + .01 * a; z = b * .74 * s / .5; }
    else {
      const t = (a - .5) / .5;
      y = k + .01 + (h - k - .01) * Math.pow(t, 1.25);
      // Bouchain arrondi puis flanc évasé ; une petite nervure (liston moulé) aux deux tiers de la hauteur.
      z = Math.sign(s) * b * (.74 + .26 * Math.sin(t * Math.PI / 2) + .025 * Math.exp(-(((t - .62) / .05) ** 2)));
    }
    return out.set((u - .5) * L, y, z);
  };
  return {half, sh, keel, point, L, B};
}

export function createDinghy({L = 2.35, B = .66, color = 0x1f4632, inner = 0x2f5843, name = false, motor = false, plank = true, hump = true} = {}) {
  const S = dinghyShape({L, B});
  const boat = new T.Group();
  // Polyéthylène rotomoulé vieilli : satiné, sans reflets durs (IMG_6501).
  const outer = new T.MeshStandardMaterial({color, roughness: .62, side: T.FrontSide});
  const innerM = new T.MeshStandardMaterial({color: inner, roughness: .6, side: T.BackSide});
  const shell = loft((u, v) => S.point(.012 + u * .976, v * 2 - 1), 40, 28, [.5, 0, V(0, -1, 0)]);
  boat.add(new T.Mesh(shell, outer), new T.Mesh(shell, innerM));
  // Tableau arrière (plat) : éventail fermé sur le bord.
  {
    const pts = [];
    for (let i = 0; i <= 28; i++) pts.push(S.point(.012, i / 14 - 1));
    const c = V(S.point(.012, 0).x, (S.sh(0) + S.keel(0)) / 2, 0);
    const pos = [];
    for (let i = 0; i < 28; i++) pos.push(...c.toArray(), ...pts[i + 1].toArray(), ...pts[i].toArray());
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    boat.add(new T.Mesh(g, new T.MeshStandardMaterial({color, roughness: .45, side: T.DoubleSide})));
  }
  // Gros plat-bord roulé tout autour (boudin moulé), un peu débordant.
  const rimPts = [];
  for (let i = 0; i <= 48; i++) { const p = S.point(.012 + .976 * i / 48, 1); p.z += .022; p.y += .005; rimPts.push(p); }
  for (let i = 48; i >= 0; i--) { const p = S.point(.012 + .976 * i / 48, -1); p.z -= .022; p.y += .005; rimPts.push(p); }
  boat.add(new T.Mesh(tube(rimPts, .042, 10, true, 3), outer));
  // Fond intérieur : caillebotis moulé.
  const ribs = textTexture((g, w, h) => {
    g.fillStyle = '#3d6a52'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#244634';
    for (let y = 0; y < h; y += 12) for (let x = (y / 12) % 2 ? 6 : 0; x < w; x += 12) g.fillRect(x, y, 6, 5);
  }, 64, 64);
  ribs.wrapS = ribs.wrapT = T.RepeatWrapping;
  ribs.repeat.set(4, 7);
  const floor = loft((u, v) => { const p = S.point(.1 + u * .72, (v * 2 - 1) * .42); p.y += .03; return p; }, 20, 6, [.5, .5, V(0, 1, 0)], true);
  boat.add(new T.Mesh(floor, new T.MeshStandardMaterial({color: new T.Color(color).lerp(new T.Color(0xffffff), .25), map: ribs, roughness: .75})));
  const innerSolid = new T.MeshStandardMaterial({color: inner, roughness: .55});
  // Banc arrière moulé dans le tableau.
  {
    const w = 2 * S.half(.1) * .92, g = new RoundedBoxGeometry(.32, .12, w, 3, .045);
    const m = new T.Mesh(g, innerSolid);
    m.position.set((.09 - .5) * L, S.sh(.09) - .12, 0);
    boat.add(m);
  }
  // Bosse de banc au milieu, dans l'axe : un bloc moulé arrondi.
  if (hump) {
    const g = new RoundedBoxGeometry(.78, .28, .4, 4, .1);
    const m = new T.Mesh(g, innerSolid);
    m.position.set((.46 - .5) * L, S.keel(.46) + .03 + .14, 0);
    boat.add(m);
  }
  // Planche de bois posée en travers sur le plat-bord, une cale en dessous.
  if (plank) {
    const wood = new T.MeshStandardMaterial({color: 0xa3825a, roughness: .8});
    const w = 2 * S.half(.2) + .1;
    const p = new T.Mesh(new T.BoxGeometry(.17, .032, w), wood);
    p.position.set((.2 - .5) * L, S.sh(.2) + .06, 0);
    p.rotation.y = .03;
    const c = new T.Mesh(new T.BoxGeometry(.08, .05, .7), wood);
    c.position.set((.2 - .5) * L - .05, S.sh(.2) + .02, -w / 2 + .45);
    boat.add(p, c);
    // Tôle larmée sur le tableau.
    const plate = new T.Mesh(new T.BoxGeometry(.12, .006, .32), new T.MeshStandardMaterial({color: 0xffffff, map: diamondPlate(), roughness: .35, metalness: .8}));
    plate.position.set((.01 - .5) * L + .05, S.sh(0) + .045, .28);
    boat.add(plate);
  }
  // Oreilles moulées sous le plat-bord, et le cordage blanc qui y passe en festons tout autour.
  const lugU = [.1, .34, .58, .8];
  const lugMat = outer;
  const lugGeo = new T.SphereGeometry(.05, 12, 8);
  const lugAt = (u, side) => { const p = S.point(u, side * .965); p.z += side * .035; p.y -= .015; return p; };
  for (const side of [-1, 1]) for (const u of lugU) {
    const m = new T.Mesh(lugGeo, lugMat);
    m.position.copy(lugAt(u, side));
    m.scale.set(1.3, .8, .75);
    boat.add(m);
  }
  const rope = [];
  const sag = (a, b, d) => { const m = a.clone().lerp(b, .5); m.y -= d; return m; };
  const L1 = lugU.map(u => lugAt(u, -1)), R1 = lugU.map(u => lugAt(u, 1));
  rope.push(V(L1[0].x - .02, L1[0].y - .02, L1[0].z - .015));
  for (let i = 0; i < L1.length; i++) { rope.push(L1[i]); if (i < L1.length - 1) rope.push(sag(L1[i], L1[i + 1], .075)); }
  const bow = S.point(.985, 0); bow.y = S.sh(1) - .02; bow.x += .03;
  rope.push(sag(L1[L1.length - 1], bow, .05), bow, sag(bow, R1[R1.length - 1], .05));
  for (let i = R1.length - 1; i >= 0; i--) { rope.push(R1[i]); if (i > 0) rope.push(sag(R1[i], R1[i - 1], .075)); }
  rope.push(V(R1[0].x - .04, R1[0].y - .1, R1[0].z + .02), V(R1[0].x - .02, R1[0].y - .28, R1[0].z + .03));
  boat.add(new T.Mesh(tube(rope, .0085, 6, false, 6), new T.MeshStandardMaterial({color: 0xe2e2d8, roughness: .9})));
  // Nom peint à la main au milieu du flanc tribord (le côté vu sur la photo), sous le cordage.
  if (name) {
    const tex = nameTexture();
    const mat = new T.MeshStandardMaterial({map: tex, transparent: true, alphaTest: .3, roughness: .55, polygonOffset: true, polygonOffsetFactor: -2});
    for (const side of [1, -1]) {
      const strip = loft((u, v) => {
        const uu = side > 0 ? .2 + .6 * u : .8 - .6 * u;
        const p = S.point(uu, side * (.6 + .34 * v));
        p.z += side * .004;
        return p;
      }, 30, 6, [.5, .5, V(0, 0, side)], true);
      boat.add(new T.Mesh(strip, mat));
    }
  }
  // Moteur hors-bord sur le tableau.
  if (motor) {
    const m = new T.Group();
    const cowl = new T.Mesh(new RoundedBoxGeometry(.42, .36, .3, 4, .08), new T.MeshStandardMaterial({color: 0xe4e4e0, roughness: .35}));
    cowl.position.set(-.12, .32, 0);
    const band = new T.Mesh(new RoundedBoxGeometry(.43, .1, .31, 3, .03), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .5}));
    band.position.set(-.12, .15, 0);
    const leg = new T.Mesh(new RoundedBoxGeometry(.12, .75, .08, 2, .03), new T.MeshStandardMaterial({color: 0x2a2c2f, roughness: .5}));
    leg.position.set(-.08, -.28, 0);
    const bracket = new T.Mesh(new T.BoxGeometry(.1, .14, .14), new T.MeshStandardMaterial({color: 0x2a2c2f, roughness: .5}));
    bracket.position.set(.02, .05, 0);
    const tiller = new T.Mesh(new T.CylinderGeometry(.022, .022, .5, 8), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .6}));
    tiller.rotation.z = Math.PI / 2 - .25;
    tiller.position.set(.22, .3, 0);
    m.add(cowl, band, leg, bracket, tiller);
    m.position.set(-L / 2 - .05, S.sh(0) - .05, 0);
    boat.add(m);
  }
  boat.userData.size = {halfL: L / 2, halfW: B + .06};
  return boat;
}

// ---------------------------------------------------------------- pédalo
// Coque moulée d'un seul tenant (section de « superellipse » : flancs droits, angles très arrondis), pont plat, deux sièges,
// dosseret en demi-cylindre couché en travers ; numéro sur le dosseret, fanion sur une hampe en option.
export function createPedalo({hull = 0xf2f1ec, hood = 0xc8202c, number = null, flag = false} = {}) {
  const g = new T.Group();
  const L = 2.85, B = .78;
  const half = u => u < .55 ? B * (.86 + .14 * Math.sin(Math.PI * u / 1.1)) : B * Math.pow(Math.max(0, 1 - Math.pow((u - .55) / .45, 2.2)), .5) * (1 - .25 * (u - .55) / .45) + .0;
  const top = u => .62 + .1 * Math.pow(Math.max(0, u - .6) / .4, 2);
  const bottom = u => .04 + .2 * Math.pow(Math.max(0, u - .62) / .38, 2);
  const e = 3.6;
  const sp = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p);
  const body = loft((u, v) => {
    const uu = .02 + u * .975, phi = v * Math.PI * 2;
    const y0 = bottom(uu), y1 = top(uu), hw = Math.max(.01, half(uu));
    return V((uu - .5) * L, (y0 + y1) / 2 + (y1 - y0) / 2 * sp(Math.sin(phi), 2 / e), hw * sp(Math.cos(phi), 2 / e));
  }, 36, 40, [.5, .25, V(0, 1, 0)]);
  const hullMat = new T.MeshStandardMaterial({color: hull, roughness: .32});
  g.add(new T.Mesh(body, hullMat));
  // Tableau arrière fermé.
  {
    const pos = [], n = 40, uu = .02;
    const y0 = bottom(uu), y1 = top(uu), hw = half(uu), c = V((uu - .5) * L, (y0 + y1) / 2, 0);
    const P = k => { const phi = k / n * Math.PI * 2; return V((uu - .5) * L, (y0 + y1) / 2 + (y1 - y0) / 2 * sp(Math.sin(phi), 2 / e), hw * sp(Math.cos(phi), 2 / e)); };
    for (let k = 0; k < n; k++) pos.push(...c.toArray(), ...P(k + 1).toArray(), ...P(k).toArray());
    const tg = new T.BufferGeometry();
    tg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    tg.computeVertexNormals();
    g.add(new T.Mesh(tg, new T.MeshStandardMaterial({color: hull, roughness: .32, side: T.DoubleSide})));
  }
  // Baignoire des pieds, plus sombre (ombre du creux), et deux pédaliers.
  const well = new T.Mesh(new RoundedBoxGeometry(.75, .04, 1.05, 3, .02), new T.MeshStandardMaterial({color: new T.Color(hull).multiplyScalar(.55), roughness: .6}));
  well.position.set(.45, top(.66) + .005, 0);
  g.add(well);
  const dark = new T.MeshStandardMaterial({color: 0x2b2d30, roughness: .7});
  for (const z of [-.28, .28]) {
    const p = new T.Mesh(new T.BoxGeometry(.14, .06, .12), dark);
    p.position.set(.55, top(.66) + .05, z);
    g.add(p);
  }
  // Deux sièges moulés (assise et dossier d'une pièce), couleur de la coque.
  for (const z of [-.3, .3]) {
    const seat = new T.Mesh(new RoundedBoxGeometry(.42, .1, .46, 3, .045), hullMat);
    seat.position.set(-.1, top(.4) + .06, z);
    const back = new T.Mesh(new RoundedBoxGeometry(.1, .34, .46, 3, .045), hullMat);
    back.position.set(-.36, top(.4) + .2, z);
    back.rotation.z = -.18;
    g.add(seat, back);
  }
  // Dosseret en demi-cylindre couché en travers, à l'arrière, fermé par deux joues.
  const hoodMat = new T.MeshStandardMaterial({color: hood, roughness: .3});
  const R = .46, W = 1.42;
  const cyl = new T.CylinderGeometry(R, R, W, 28, 1, true, -Math.PI / 2, Math.PI);
  cyl.rotateX(-Math.PI / 2);  // moitié haute (y ≥ 0), ouverte vers le bas
  const hoodMesh = new T.Mesh(cyl, hoodMat);
  const hx = -.88, hy = top(.2) - .04;
  hoodMesh.position.set(hx, hy, 0);
  g.add(hoodMesh);
  for (const z of [-W / 2, W / 2]) {
    const cap = new T.Mesh(new T.CircleGeometry(R, 20, 0, Math.PI), hoodMat);
    cap.position.set(hx, hy, z);
    if (z < 0) cap.rotation.y = Math.PI;
    g.add(cap);
  }
  // Main courante inox devant le dosseret.
  const steel = new T.MeshStandardMaterial({color: 0xd0d3d6, roughness: .25, metalness: .9});
  g.add(new T.Mesh(bar(V(hx + .36, hy + .32, -.64), V(hx + .36, hy + .32, .64), .016), steel));
  if (number != null) {
    // Sur le cylindre couché, u descend de la crête vers l'avant et v (haut de l'image) va vers la droite de qui
    // regarde l'avant : le chiffre est donc dessiné tourné d'un quart de tour dans la toile.
    const tex = textTexture((c, w, h) => {
      c.fillStyle = '#f4f4f2'; c.fillRect(0, 0, w, h);
      c.setTransform(0, -1, 1, 0, 0, h);
      c.fillStyle = '#151515'; c.font = 'bold 120px Arial, Helvetica, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(number), h / 2, w / 2 + 6);
    }, 160, 160);
    const patch = new T.CylinderGeometry(R + .004, R + .004, .4, 10, 1, true, .05, .85);
    patch.rotateX(-Math.PI / 2);
    const m = new T.Mesh(patch, new T.MeshStandardMaterial({map: tex, roughness: .35}));
    m.position.set(hx, hy, -.36);
    g.add(m);
  }
  if (flag) {
    const pole = new T.Group();
    pole.add(new T.Mesh(bar(V(0, 0, 0), V(0, 1.75, 0), .012), steel));
    const tex = textTexture((c, w, h) => {
      c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#c8202c'; c.beginPath(); c.moveTo(0, h * .25); c.lineTo(w * .62, h * .5); c.lineTo(0, h * .82); c.fill();
    }, 128, 160);
    const fg = new T.PlaneGeometry(.42, .55, 8, 4);
    const p = fg.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + .21; p.setZ(i, .05 * Math.sin(x * 9) * x * 2); }
    fg.translate(.21, 0, 0);
    fg.computeVertexNormals();
    const fm = new T.Mesh(fg, new T.MeshStandardMaterial({map: tex, roughness: .9, side: T.DoubleSide}));
    fm.position.set(.012, 1.45, 0);
    fm.rotation.y = .5;
    pole.add(fm);
    pole.position.set(1.0, top(.85), .55);
    pole.rotation.x = .12;
    pole.rotation.z = -.15;
    g.add(pole);
  }
  g.userData.size = {halfL: L / 2, halfW: B};
  return g;
}

// ---------------------------------------------------------------- Optimist
// Prame de 2,31 x 1,13 m : fond plat à bouchains vifs, tableaux plats à l'avant (étroit) et à l'arrière.
export function createOptimist({trolley = false, hull = 0xf3f3ef} = {}) {
  const g = new T.Group();
  const L = 2.31;
  const bs = u => .5 + .065 * Math.sin(Math.PI * u) - .2 * u * u;
  const k = u => .05 * (2 * u - 1) ** 2 + .1 * u ** 3;
  const sh = u => .36 + .06 * u;
  const point = (u, s) => {
    const a = Math.abs(s), b = bs(u), bc = b - .1;
    if (a < .55) return V((u - .5) * L, k(u), bc * s / .55);
    const t = (a - .55) / .45;
    return V((u - .5) * L, k(u) + (sh(u) - k(u)) * t, Math.sign(s) * (bc + (b - bc) * t));
  };
  const shell = loft((u, v) => point(u, v * 2 - 1), 20, 22, [.5, 0, V(0, -1, 0)]);
  g.add(new T.Mesh(shell, new T.MeshStandardMaterial({color: hull, roughness: .35, side: T.FrontSide})),
    new T.Mesh(shell, new T.MeshStandardMaterial({color: 0xd8d9d4, roughness: .5, side: T.BackSide})));
  for (const u of [0, 1]) {
    const pts = [];
    for (let i = 0; i <= 22; i++) pts.push(point(u, i / 11 - 1));
    const c = V((u - .5) * L, (k(u) + sh(u)) / 2, 0), pos = [];
    for (let i = 0; i < 22; i++) pos.push(...c.toArray(), ...pts[i].toArray(), ...pts[i + 1].toArray());
    const tg = new T.BufferGeometry();
    tg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    tg.computeVertexNormals();
    g.add(new T.Mesh(tg, new T.MeshStandardMaterial({color: hull, roughness: .35, side: T.DoubleSide})));
  }
  // Liston de plat-bord gris, banc de mât, puits de dérive, deux sacs de flottabilité.
  const grey = new T.MeshStandardMaterial({color: 0x8d9094, roughness: .5});
  const rim = [];
  for (let i = 0; i <= 20; i++) rim.push(point(i / 20, 1));
  for (let i = 20; i >= 0; i--) rim.push(point(i / 20, -1));
  g.add(new T.Mesh(tube(rim, .018, 6, true, 2), grey));
  const thwart = new T.Mesh(new T.BoxGeometry(.2, .03, 2 * bs(.62) - .02), new T.MeshStandardMaterial({color: 0xe8e8e3, roughness: .4}));
  thwart.position.set((.62 - .5) * L, sh(.62) - .03, 0);
  const box = new T.Mesh(new T.BoxGeometry(.4, .25, .08), new T.MeshStandardMaterial({color: 0xe8e8e3, roughness: .4}));
  box.position.set((.5 - .5) * L, k(.5) + .13, 0);
  g.add(thwart, box);
  const bag = new T.MeshStandardMaterial({color: 0x3c5f8c, roughness: .8});
  for (const z of [-.33, .33]) {
    const b = new T.Mesh(new RoundedBoxGeometry(.7, .2, .18, 3, .07), bag);
    b.position.set(-.05, k(.45) + .14, z);
    g.add(b);
  }
  if (trolley) {
    const alu = new T.MeshStandardMaterial({color: 0xb9bdc0, roughness: .35, metalness: .7});
    const tyre = new T.MeshStandardMaterial({color: 0x1b1c1e, roughness: .85});
    const t = new T.Group();
    for (const z of [-.3, .3]) t.add(new T.Mesh(bar(V(-.9, .32, z), V(.75, .32, z), .02), alu));
    t.add(new T.Mesh(bar(V(-.1, .2, -.62), V(-.1, .2, .62), .018), alu));
    for (const z of [-.3, .3]) t.add(new T.Mesh(bar(V(-.1, .2, z), V(-.1, .32, z), .018), alu));
    t.add(new T.Mesh(bar(V(.75, .32, 0), V(1.55, .62, 0), .02), alu));
    for (const z of [-.66, .66]) {
      const w = new T.Mesh(new T.CylinderGeometry(.2, .2, .1, 20), tyre);
      w.rotation.x = Math.PI / 2;
      w.position.set(-.1, .2, z);
      t.add(w);
    }
    t.position.y = -.34;
    g.add(t);
    g.userData.lift = .34;
  }
  g.userData.size = {halfL: L / 2, halfW: .57};
  return g;
}

// ---------------------------------------------------------------- catamaran de sport
// Deux coques de 5 m à forte quête, poutres en aluminium, trampoline noir, mât profilé de 8 m, étai et haubans.
export function createCatamaran() {
  const g = new T.Group();
  const L = 5.0, beam = 2.3;
  const white = new T.MeshStandardMaterial({color: 0xf4f4f1, roughness: .28});
  // Profil d'une coque de Dart 16 : tonture qui remonte nettement vers l'étrave (haute et presque verticale), tableau
  // bas, quille cintrée (fond relevé aux deux bouts), bordé le plus large un peu en arrière du milieu.
  const half = u => .21 * Math.pow(Math.sin(Math.PI * (.06 + .94 * u)), .5) * (1 - .35 * u * u);
  const deck = u => .5 + .08 * u + .22 * Math.pow(u, 4);
  const keel = u => .02 + .2 * Math.pow(Math.max(0, 2 * u - 1.1), 2) + .1 * Math.pow(Math.max(0, .35 - u) / .35, 2);
  const e = 2.4;
  const sp = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p);
  const hullGeo = loft((u, v) => {
    const uu = .01 + .98 * u, phi = v * Math.PI * 2, y0 = keel(uu), y1 = deck(uu), hw = Math.max(.008, half(uu));
    // Coque asymétrique : un peu plus pleine côté extérieur, étrave droite.
    return V((uu - .5) * L, (y0 + y1) / 2 + (y1 - y0) / 2 * sp(Math.sin(phi), 2 / e), hw * sp(Math.cos(phi), 2 / e));
  }, 44, 24, [.5, .25, V(0, 1, 0)]);
  const tillers = [];
  const alu0 = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
  for (const z of [-beam / 2, beam / 2]) {
    const h = new T.Mesh(hullGeo, white);
    h.position.z = z;
    g.add(h);
    // Liston bleu le long du pont.
    const stripe = [];
    for (let i = 0; i <= 30; i++) { const u = .02 + .96 * i / 30; stripe.push(V((u - .5) * L, deck(u) - .06, z + Math.sign(z) * (half(u) + .003))); }
    g.add(new T.Mesh(tube(stripe, .012, 4, false, 2), new T.MeshStandardMaterial({color: 0x2c5aa0, roughness: .4})));
    // Safran relevé (bateau à terre) : la mèche, une chape noire fixée au tableau par deux ferrures, porte la pale qui
    // pivote vers l'arrière ; la barre part du haut de la chape vers l'avant (vérificateur : pales qui semblaient flotter).
    const dark = new T.MeshStandardMaterial({color: 0x23262a, roughness: .45});
    const pivot = new T.Group();
    pivot.position.set(-L / 2 - .07, deck(0) - .02, z);
    const stock = new T.Mesh(new T.BoxGeometry(.1, .32, .07), dark);
    stock.position.y = -.08;
    pivot.add(stock);
    const blade = new T.Mesh(new RoundedBoxGeometry(.26, .8, .025, 2, .01).translate(0, -.42, 0), dark);
    blade.rotation.z = -1.25;
    pivot.add(blade);
    g.add(pivot);
    for (const y of [.12, .42]) {
      const pin = new T.Mesh(new T.BoxGeometry(.09, .035, .05), alu0);
      pin.position.set(-L / 2 - .02, y, z);
      g.add(pin);
    }
    tillers.push(V(-L / 2 - .07, deck(0) + .1, z));
  }
  // Barres de safran et barre de liaison en travers (alu), qui relie les deux barres à 60 cm du tableau.
  {
    const a = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
    const ends = tillers.map(t => V(t.x + .6, t.y + .02, t.z * .92));
    tillers.forEach((t, i) => g.add(new T.Mesh(bar(t, ends[i], .016, 6), a)));
    g.add(new T.Mesh(bar(ends[0], ends[1], .014, 6), a));
  }
  const alu = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
  const xf = .9, xr = -1.55;
  for (const x of [xf, xr]) g.add(new T.Mesh(bar(V(x, deck(.5 + x / L) + .02, -beam / 2), V(x, deck(.5 + x / L) + .02, beam / 2), .05, 12), alu));
  // Trampoline tendu entre les poutres et les coques.
  const tramp = new T.Mesh(new T.PlaneGeometry(xf - xr, beam - .3), new T.MeshStandardMaterial({color: 0x26292d, roughness: .85, side: T.DoubleSide}));
  tramp.rotation.x = -Math.PI / 2;
  tramp.position.set((xf + xr) / 2, deck(.45) - .01, 0);
  g.add(tramp);
  // Mât (un peu de quête vers l'arrière), étai vers la patte d'oie entre les étraves, haubans vers les coques.
  const mastFoot = V(xf, deck(.68) + .05, 0), H = 8.0, rake = .07;
  const mastTop = V(xf - H * rake, mastFoot.y + H, 0);
  g.add(new T.Mesh(bar(mastFoot, mastTop, .045, 10), alu));
  const wire = new T.MeshStandardMaterial({color: 0x8e9295, roughness: .4, metalness: .8});
  const hounds = mastTop.clone().lerp(mastFoot, .12);
  const bridle = V(L / 2 - .3, deck(.95) + .3, 0);
  g.add(new T.Mesh(bar(hounds, bridle, .004, 4), wire));
  for (const z of [-beam / 2, beam / 2]) {
    g.add(new T.Mesh(bar(bridle, V(L / 2 - .15, deck(.97), z), .004, 4), wire));
    g.add(new T.Mesh(bar(hounds, V(.15, deck(.53) + .02, z), .004, 4), wire));
  }
  // Bôme, bordée, posée de travers.
  const boomA = V(xf - .1, mastFoot.y + .7, 0), boomB = V(xf - 2.6, mastFoot.y + .55, .4);
  g.add(new T.Mesh(bar(boomA, boomB, .035, 8), alu));
  g.userData.size = {halfL: L / 2, halfW: beam / 2 + .2};
  return g;
}
