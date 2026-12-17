// La chapelle Notre-Dame de la Motte, au sommet de la Motte de Vesoul (378 m), refaite d'après :
//  - l'emprise et la hauteur de la BD TOPO (IGN) : quadrilatère de 7,6 × 9,3 m tourné de 17° environ, hauteur 12,8 m
//    (le haut des murs, au pied des pignons) ;
//  - les photos de Wikimedia Commons (élévation de face de mars 2013, vues après la restauration de 2014) et celles du
//    propriétaire (depuis le lac ; IMG_5277 : la mise en lumière de nuit) ; l'orthophoto IGN pour le parvis et les chemins.
// Ce n'est pas une nef : c'est un grand édicule néogothique (1855-1857) ouvert sur ses quatre faces. Quatre piles d'angle
// sur un soubassement de pierre de taille portent quatre grands arcs brisés à voussures, sous quatre pignons aigus à
// oculus aveugle ; des pinacles coiffés d'ardoise aux quatre angles ; des toits en croix d'où monte une flèche octogonale
// d'ardoise (boule de cuivre et croix de fer forgé, 28 m au-dessus du parvis). Dedans, sous un plafond à caissons ocre,
// la Vierge de bronze peint en blanc (3,5 m, fonderies du Val d'Osne) sur un haut piédestal, derrière des grilles
// gothiques. Le tout sur un emmarchement de pierre, au milieu d'un parvis gravillonné bordé d'une barrière de bois.
// Mesures relevées sur l'élévation de 2013 à 0,0164 m par pixel : l'échelle tombe juste à la fois sur la largeur du
// soubassement (9,3 m, comme l'emprise), sur la hauteur des murs (12,8 m, comme la BD TOPO) et sur la statue (3,5 m).
// Enduit crème depuis la restauration (avant : gris), ardoise gris bleu, intérieur ocre jaune.
// Coût : quatre appels de dessin (pierre et enduit, ardoise et zinc, fer, gravier), quelques milliers de triangles ;
// matériaux standard, donc reflet dans le lac, neige et pluie (weatherizeScene) sans rien de plus.
import * as T from 'three';

// ---------------------------------------------------------------- mesures (m, repère local de l'édicule)
// x : le long du petit côté de l'emprise (vers l'est-nord-est), z : le long du grand côté (vers le sud-sud-est),
// y : au-dessus du parvis (haut de l'emmarchement, pied du soubassement).
export const CHAPELLE = {
  A: 4.0, B: 4.65,          // demi-côtés du soubassement (8 × 9,3 m)
  ret: .2,                  // retrait de l'enduit sur le soubassement
  socle: 3.0,               // soubassement de pierre de taille
  ox: 1.6, oz: 1.9,         // demi-largeurs des ouvertures (faces ±z : 3,2 m ; faces ±x : 3,8 m)
  naissance: 8.2,           // naissance des arcs
  clef: 11.0,               // clé des arcs, plafond à caissons
  mur: 12.8,                // haut des murs (BD TOPO), pied des pignons et des pinacles
  pente: 1.42,              // pente des pignons (55°)
  pinacle: [14.6, 15.3, 16.8],
  fleche: [14.5, 23.9, 2.0], // pied, pointe, rayon au pied (octogone)
  croix: 27.6,
  marches: 5, contre: .17, giron: .4, palier: .6,
};
const C = CHAPELLE;
C.gx = C.B - C.ret - 1.55;   // demi-largeur des pignons des faces ±x (3,1 m : sommet à 17,2 m)
C.gz = C.A - C.ret - 1.55;   // et des faces ±z (2,25 m)

// L'emprise BD TOPO de la chapelle (usage religieux, sommet de la Motte).
export const estChapelle = b => b.u === 'Religieux' && b.r?.length && Math.hypot(
  b.r.reduce((t, p) => t + p[0], 0) / b.r.length - 2657.5, b.r.reduce((t, p) => t + p[1], 0) / b.r.length - 525) < 30;

// Repère de l'édicule dans le jeu : centre et orientation tirés de l'emprise, niveau du parvis tiré du relief.
export function chapelleRepere(data) {
  const b = data.buildings.find(estChapelle);
  let ring = b ? b.r : [[2652.9, 522], [2660.4, 519.4], [2662.5, 528.6], [2655.6, 530.7]];
  if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
  const cx = ring.reduce((t, p) => t + p[0], 0) / ring.length, cz = ring.reduce((t, p) => t + p[1], 0) / ring.length;
  // orientation moyenne des côtés, ramenée modulo 90° (côtés à peu près d'équerre)
  let sx = 0, sz = 0;
  for (let i = 0; i < ring.length; i++) {
    const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], L = Math.hypot(bx - ax, bz - az);
    const a = Math.atan2(bz - az, bx - ax) * 4;
    sx += Math.cos(a) * L; sz += Math.sin(a) * L;
  }
  const theta = Math.atan2(sz, sx) / 4;            // angle du côté x local (rad, depuis l'est vers le sud)
  const ux = Math.cos(theta), uz = Math.sin(theta); // axe x local dans le jeu
  const toWorld = (x, z) => [cx + x * ux - z * uz, cz + x * uz + z * ux];
  // Parvis : 15 cm au-dessus du point le plus haut du relief sous l'emmarchement (le sommet est arrondi).
  const R = C.palier + C.marches * C.giron;
  let top = -Infinity;
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const [x, z] = toWorld((C.A + R) * i / 4, (C.B + R) * j / 4);
    top = Math.max(top, data.heightAt(x, z));
  }
  return {cx, cz, theta, ux, uz, y0: top + .15, toWorld, rotY: -theta};
}

// ---------------------------------------------------------------- géométrie
const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;
const M4 = () => new T.Matrix4();
const at = (x, y, z) => M4().makeTranslation(x, y, z);

// Lot de triangles d'une même matière : position, normale, couleur et « genre » (attribut lu par le nuanceur).
// La couleur peut dépendre du triangle (centre et normale, repère local) : c'est ainsi qu'on sépare l'ocre du dedans
// de l'enduit du dehors sur une même pièce extrudée.
class Lot {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; }
  add(geo, color, {m = null, kind = 0, flat = false} = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv');
    if (m) g.applyMatrix4(m);
    if (flat || !g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    const col = new T.Color(), ce = new T.Vector3(), fn = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
    for (let i = 0; i < p.length; i += 9) {
      ce.set((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 1] + p[i + 4] + p[i + 7]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3);
      e1.set(p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]);
      e2.set(p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]);
      fn.crossVectors(e1, e2).normalize();
      let kk = kind;
      if (typeof color === 'function') { const r = color(ce, fn); col.copy(r.c || r); if (r.k !== undefined) kk = r.k; }
      else col.copy(color);
      for (let v = 0; v < 3; v++) {
        this.p.push(p[i + 3 * v], p[i + 3 * v + 1], p[i + 3 * v + 2]);
        this.n.push(n[i + 3 * v], n[i + 3 * v + 1], n[i + 3 * v + 2]);
        this.c.push(col.r, col.g, col.b);
        this.k.push(kk);
      }
    }
    g.dispose();
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setAttribute('kind', new T.Float32BufferAttribute(this.k, 1));
    g.computeBoundingSphere();
    return g;
  }
}

// Arc brisé à deux centres : points de la naissance gauche à la naissance droite, par la clé.
// w : portée, ys : naissance, h : flèche ; t : épaisseur ajoutée (arc concentrique extérieur).
function ogive(w, ys, h, t = 0, n = 9) {
  const r = (w * w / 4 + h * h) / w, c = r - w / 2, R = r + t;
  const top = Math.sqrt(R * R - c * c);
  const a0 = Math.PI, a1 = Math.atan2(top, -c);
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([c + R * Math.cos(a), ys + R * Math.sin(a)]); }
  for (let i = n - 1; i >= 0; i--) { const [x, y] = pts[i]; pts.push([-x, y]); }
  return pts;
}
const shape = pts => new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)));
const extrude = (pts, depth, holes = []) => {
  const s = shape(pts);
  for (const h of holes) s.holes.push(new T.Path(h.map(([x, y]) => new T.Vector2(x, y))));
  return new T.ExtrudeGeometry(s, {depth, bevelEnabled: false, curveSegments: 6});
};
// Prisme triangulaire (pignon, petit toit) : base de -g à g, hauteur h, épaisseur d le long de z.
const triangle = (g, h, d) => extrude([[-g, 0], [g, 0], [0, h]], d);

export function createChapelle(data, {low = false} = {}) {
  const R = chapelleRepere(data);
  const group = new T.Group();
  group.name = 'chapelle';
  group.position.set(R.cx, R.y0, R.cz);
  group.rotation.y = R.rotY;
  const rnd = seeded(1857);
  const srgb = (r, g, b) => new T.Color().setRGB(r, g, b, T.SRGBColorSpace);

  // Couleurs (sRGB lues sur les photos d'après la restauration, ramenées à un éclairage neutre)
  const ENDUIT = srgb(.93, .89, .77), MOULURE = srgb(.95, .92, .81), OCRE = srgb(.82, .62, .36), CAISSON = srgb(.93, .85, .6);
  const TAILLE = srgb(.79, .77, .71), MARCHE = srgb(.69, .67, .62), STATUE = srgb(.9, .9, .87);
  const ARDOISE = srgb(.2, .215, .245), ZINC = srgb(.56, .59, .62), FER = srgb(.07, .072, .075), BRONZE = srgb(.24, .27, .22);
  const BOIS = srgb(.33, .25, .18), GRAVIER = srgb(.76, .73, .66), OR = srgb(.83, .66, .3);

  const pierre = new Lot(), ardoise = new Lot(), fer = new Lot(), sol = new Lot();
  const {A, B, ret, socle, ox, oz, naissance, clef, mur, pente} = C;
  const a = A - ret, b = B - ret;                    // demi-côtés de l'enduit
  const K = {enduit: 0, taille: 1, dedans: 2, statue: 3, bois: 4};

  // Dedans : ocre (voûtains, intrados, faces des piles tournées vers le vide) ; dehors : enduit crème.
  const dedans = (c, n) => {
    const outX = Math.abs(n.x) > .9 && Math.abs(c.x) > a - .05, outZ = Math.abs(n.z) > .9 && Math.abs(c.z) > b - .05;
    // faces tournées vers le vide (envers des piles et des tympans) : ocre en entier ; intrados et jambages : ocre
    const vers = Math.abs(n.x) > .9 ? n.x * c.x < 0 : Math.abs(n.z) > .9 ? n.z * c.z < 0 : false;
    const inside = !outX && !outZ && (vers || c.y < clef + .05 && (Math.abs(c.x) < ox + .02 || Math.abs(c.z) < oz + .02));
    return inside ? {c: OCRE, k: K.dedans} : {c: ENDUIT, k: K.enduit};
  };

  // ---- soubassement : quatre blocs d'angle en pierre de taille, assises de 0,5 m légèrement décalées
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x0 = ox, z0 = oz, w = A - x0, d = B - z0;
    for (let y = 0, i = 0; y < socle - .01; y += .5, i++) {
      const h = Math.min(.5, socle - y), inset = i % 2 ? .012 : 0;
      const g = new T.BoxGeometry(w - inset * 2 + (i % 2 ? 0 : .0), h - .015, d - inset * 2);
      const tone = TAILLE.clone().multiplyScalar(.95 + .08 * rnd());
      pierre.add(g, tone, {m: at(sx * (x0 + w / 2), y + h / 2, sz * (z0 + d / 2)), kind: K.taille});
    }
    // bandeau de couronnement du soubassement (larmier)
    pierre.add(new T.BoxGeometry(w + .1, .14, d + .1), TAILLE, {m: at(sx * (x0 + w / 2 + .05), socle - .07, sz * (z0 + d / 2 + .05)), kind: K.taille});
  }

  // ---- piles et arcs : faces ±x (ouverture 3,8 m) et faces ±z (ouverture 3,2 m)
  const archX = ogive(2 * oz, naissance, clef - naissance), archZ = ogive(2 * ox, naissance, clef - naissance);
  for (const s of [-1, 1]) {
    // faces ±x : une dalle épaisse percée de l'arc, de l'enduit (x = a) jusqu'au vide (x = ox)
    const outline = [[-b, socle], [-oz, socle], ...archX.map(([u, y]) => [u, y]), [oz, socle], [b, socle], [b, mur], [-b, mur]];
    const g = extrude(outline, a - ox);
    // dessin dans (z, y), extrusion le long de +z -> on fait tourner pour que l'extrusion suive x
    const m = M4().makeRotationY(s > 0 ? Math.PI / 2 : -Math.PI / 2);
    m.premultiply(at(s * ox, 0, 0));
    pierre.add(g, dedans, {m});
    // tympan des faces ±z, au-dessus de l'arc brisé, de l'enduit (z = b) jusqu'au vide (z = oz)
    const gz = extrude([...archZ, [ox, mur], [-ox, mur]], b - oz);
    const mz = M4().makeTranslation(0, 0, s > 0 ? oz : -b);
    pierre.add(gz, dedans, {m: mz});
  }
  // plafond à caissons, au niveau de la clé : panneau ocre clair et nervures croisées
  {
    const ceil = new T.PlaneGeometry(2 * ox + .1, 2 * oz + .1); ceil.rotateX(Math.PI / 2);
    pierre.add(ceil, CAISSON, {m: at(0, clef, 0), kind: K.dedans});
    if (!low) {
      for (let x = -ox + .4; x < ox - .1; x += .4) pierre.add(new T.BoxGeometry(.07, .12, 2 * oz), CAISSON.clone().multiplyScalar(.82), {m: at(x, clef - .06, 0), kind: K.dedans});
      for (let z = -oz + .4; z < oz - .1; z += .4) pierre.add(new T.BoxGeometry(2 * ox, .12, .07), CAISSON.clone().multiplyScalar(.82), {m: at(0, clef - .06, z), kind: K.dedans});
    }
  }

  // ---- voussures : deux rouleaux en ressaut autour de chaque arc, descendus le long des jambages jusqu'au soubassement
  const voussure = (w, t0, t1, proj) => {
    const outer = ogive(w, naissance, clef - naissance, t1), inner = ogive(w, naissance, clef - naissance, t0);
    const L = w / 2;
    const pts = [[-L - t1, socle], ...outer, [L + t1, socle], [L + t0, socle], ...inner.slice().reverse(), [-L - t0, socle]];
    return extrude(pts, proj);
  };
  for (let f = 0; f < 4; f++) {
    const alongX = f % 2 === 0;               // faces ±x
    const w = 2 * (alongX ? oz : ox), off = alongX ? a : b;
    const rot = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][f];
    for (const [t0, t1, proj] of [[0, .28, .16], [.28, .55, .08]]) {
      const m = M4().makeRotationY(rot).multiply(at(0, 0, off));
      pierre.add(voussure(w, t0, t1, proj), MOULURE, {m});
    }
  }

  // ---- contreforts d'angle : saillants jusqu'au glacis (8,3 m), puis dosseret jusqu'à la corniche
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = 1.3, p = .16;
    const cxB = sx * (a + p - w / 2), czB = sz * (b + p - w / 2);
    pierre.add(new T.BoxGeometry(w, 8.3 - socle, w), ENDUIT, {m: at(cxB, (socle + 8.3) / 2, czB)});
    // glacis : larmier en deux ressauts
    pierre.add(new T.BoxGeometry(w + .06, .16, w + .06), MOULURE, {m: at(cxB, 8.38, czB)});
    pierre.add(new T.BoxGeometry(w - .12, .22, w - .12), MOULURE, {m: at(sx * (a + p * .4 - w / 2), 8.57, sz * (b + p * .4 - w / 2))});
    pierre.add(new T.BoxGeometry(w - .2, mur - .5 - 8.6, w - .2), ENDUIT, {m: at(sx * (a + .06 - (w - .2) / 2), (8.6 + mur - .5) / 2, sz * (b + .06 - (w - .2) / 2))});
    // consoles sous la corniche, aux angles
    for (const [dx, dz] of [[1, 0], [0, 1]]) pierre.add(new T.BoxGeometry(dx ? .5 : .3, .35, dz ? .5 : .3), MOULURE,
      {m: at(sx * (a + (dx ? .2 : 0) - .45), mur - .75, sz * (b + (dz ? .2 : 0) - .45))});
  }
  // ---- corniche : bandeau saillant tout autour, filet en dessous
  for (const [h, y, p] of [[.5, mur - .25, .24], [.14, mur - .57, .12]]) {
    pierre.add(new T.BoxGeometry(2 * (a + p), h, .5), MOULURE, {m: at(0, y, b + p - .25)});
    pierre.add(new T.BoxGeometry(2 * (a + p), h, .5), MOULURE, {m: at(0, y, -(b + p - .25))});
    pierre.add(new T.BoxGeometry(.5, h, 2 * (b + p) - 1), MOULURE, {m: at(a + p - .25, y, 0)});
    pierre.add(new T.BoxGeometry(.5, h, 2 * (b + p) - 1), MOULURE, {m: at(-(a + p - .25), y, 0)});
  }
  // dessus plat des angles, sous les pinacles
  { const top = new T.PlaneGeometry(2 * (a + .24), 2 * (b + .24)); top.rotateX(-Math.PI / 2); pierre.add(top, MOULURE, {m: at(0, mur + .002, 0)}); }

  // ---- pignons : murs triangulaires à oculus aveugle, rampants couverts de zinc
  for (let f = 0; f < 4; f++) {
    const alongX = f % 2 === 0, g = alongX ? C.gx : C.gz, off = alongX ? a : b, h = g * pente;
    const rot = [Math.PI / 2, 0, -Math.PI / 2, Math.PI][f];
    const base = M4().makeRotationY(rot);
    // le mur (0,45 m d'épais) : la face dans le plan de l'enduit
    pierre.add(triangle(g, h, .45), ENDUIT, {m: base.clone().multiply(at(0, mur, off - .45))});
    // oculus : anneau mouluré et disque en léger retrait
    const r = alongX ? .95 : .72, cy = mur + h * .36;
    // (anneau saillant de 12 cm, épais : on le voit de profil ; disque en retrait plus sombre, dans l'ombre de l'anneau)
    const ring = extrude(Array.from({length: 24}, (_, i) => [r * Math.cos(i / 24 * 6.2832), r * Math.sin(i / 24 * 6.2832)]), .12,
      [Array.from({length: 24}, (_, i) => [(r - .16) * Math.cos(-i / 24 * 6.2832), (r - .16) * Math.sin(-i / 24 * 6.2832)])]);
    pierre.add(ring, MOULURE, {m: base.clone().multiply(at(0, cy, off - .02))});
    pierre.add(new T.CircleGeometry(r - .14, 24), ENDUIT.clone().multiplyScalar(.84), {m: base.clone().multiply(at(0, cy, off + .01))});
    // rampants : couvertine de zinc sur l'arête, 0,3 m au-dessus du pan de toit
    const L = Math.hypot(g, h), ang = Math.atan2(h, g);
    for (const s of [-1, 1]) {
      const cop = new T.BoxGeometry(L + .25, .16, .62);
      const m = base.clone().multiply(at(s * g / 2, mur + h / 2 + .1, off - .22)).multiply(M4().makeRotationZ(-s * ang));
      ardoise.add(cop, ZINC, {m, kind: 1});
      // sommier au pied du rampant
      pierre.add(new T.BoxGeometry(.45, .4, .6), MOULURE, {m: base.clone().multiply(at(s * (g + .05), mur + .2, off - .25))});
    }
    // petit fleuron au sommet du pignon
    pierre.add(new T.BoxGeometry(.22, .5, .22), MOULURE, {m: base.clone().multiply(at(0, mur + h + .25, off - .22))});
  }

  // ---- toits en croix : deux toits à deux pans qui se croisent (les noues naissent de l'intersection)
  {
    const roof = (g, len, alongZ) => {
      const h = g * pente - .16, e = .12;
      const pos = [];
      for (const s of [-1, 1]) {
        // pan : du faîtage (y = h) à l'égout (s * (g + e), légèrement sous le mur)
        const q = [[-len, h, 0], [len, h, 0], [len, -e * pente, s * (g + e)], [-len, -e * pente, s * (g + e)]];
        pos.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      const m = at(0, mur, 0);
      if (alongZ) m.multiply(M4().makeRotationY(Math.PI / 2));
      ardoise.add(geo, ZINC.clone().lerp(ARDOISE, .55), {m, kind: 2, flat: true});
    };
    roof(C.gx, a - .3, false);   // faîtage le long de x, entre les pignons des faces ±x
    roof(C.gz, b - .3, true);    // faîtage le long de z
  }

  // ---- flèche octogonale d'ardoise, épi de cuivre, boule et croix de fer forgé
  {
    const [y0, y1, r] = C.fleche;
    const sp = new T.CylinderGeometry(.03, r, y1 - y0, 8, 6, true, Math.PI / 8);
    ardoise.add(sp, ARDOISE, {m: at(0, (y0 + y1) / 2, 0), kind: 0, flat: true});
    // arêtiers : fines baguettes de zinc sur les huit arêtes
    const up = new T.Vector3(0, 1, 0), q = new T.Quaternion();
    for (let i = 0; i < 8; i++) {
      const th = Math.PI / 8 + i * Math.PI / 4, base = new T.Vector3(r * Math.sin(th), y0, r * Math.cos(th)), tip = new T.Vector3(0, y1, 0);
      const dir = tip.clone().sub(base), L = dir.length();
      q.setFromUnitVectors(up, dir.normalize());
      const m = M4().compose(base.clone().lerp(tip, .5), q, new T.Vector3(1, 1, 1));
      ardoise.add(new T.BoxGeometry(.07, L, .07), ZINC.clone().multiplyScalar(.75), {m, kind: 1});
    }
    fer.add(new T.CylinderGeometry(.07, .14, .5, 8), BRONZE, {m: at(0, y1 + .1, 0)});
    fer.add(new T.SphereGeometry(.36, 14, 10), BRONZE, {m: at(0, y1 + .62, 0)});
    const cy = C.croix;
    fer.add(new T.BoxGeometry(.08, cy - (y1 + .9), .08), FER, {m: at(0, (cy + y1 + .9) / 2, 0)});
    // (la croix se présente de face sur les grandes faces ±x, comme sur l'élévation de 2013)
    const rc = M4().makeRotationY(Math.PI / 2);
    fer.add(new T.BoxGeometry(1.3, .08, .08), FER, {m: at(0, cy - 1.05, 0).multiply(rc)});
    // fleurons trilobés aux bouts des bras et en tête : petits losanges
    for (const [x, y] of [[-.68, cy - 1.05], [.68, cy - 1.05], [0, cy + .02]]) {
      const d = new T.OctahedronGeometry(.11); d.scale(1, 1.3, .5);
      fer.add(d, FER, {m: rc.clone().premultiply(at(0, y, 0)).multiply(at(x, 0, 0))});
    }
    // cercle de fer au croisement et paratonnerre
    fer.add(new T.TorusGeometry(.26, .025, 4, 16), FER, {m: at(0, cy - 1.05, 0).multiply(rc)});
    fer.add(new T.CylinderGeometry(.008, .015, .8, 4), FER, {m: at(0, cy + .45, 0)});
  }

  // ---- pinacles d'angle : fût carré, quatre gâbles, aiguille d'ardoise
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = sx * (a - .5), pz = sz * (b - .5), [y1, y2, y3] = C.pinacle, w = .9;
    pierre.add(new T.BoxGeometry(w, y1 - mur, w), ENDUIT, {m: at(px, (mur + y1) / 2, pz)});
    pierre.add(new T.BoxGeometry(w + .12, .12, w + .12), MOULURE, {m: at(px, y1 - .3, pz)});
    // gâbles : deux prismes en croix
    for (const r of [0, Math.PI / 2]) {
      const g = triangle(w / 2 + .04, y2 - y1, w + .08);
      pierre.add(g, MOULURE, {m: at(px, y1, pz).multiply(M4().makeRotationY(r)).multiply(at(0, 0, -(w + .08) / 2))});
    }
    // aiguille : pyramide à quatre pans et petit bouton
    ardoise.add(new T.CylinderGeometry(.015, .36, y3 - y1 - .3, 4, 1, true, Math.PI / 4), ARDOISE, {m: at(px, (y1 + .3 + y3) / 2, pz), flat: true});
    fer.add(new T.SphereGeometry(.06, 6, 4), BRONZE, {m: at(px, y3 + .02, pz)});
  }

  // ---- la Vierge sur son piédestal (au centre, sous le plafond à caissons)
  {
    // piédestal octogonal : socle, dé, corniche (3,4 m)
    pierre.add(new T.CylinderGeometry(.95, 1.0, .5, 8, 1, false, Math.PI / 8), TAILLE, {m: at(0, .25, 0), kind: K.taille, flat: true});
    pierre.add(new T.CylinderGeometry(.62, .7, 2.5, 8, 1, false, Math.PI / 8), MOULURE, {m: at(0, 1.75, 0), flat: true});
    pierre.add(new T.CylinderGeometry(.8, .66, .4, 8, 1, false, Math.PI / 8), MOULURE, {m: at(0, 3.2, 0), flat: true});
    // la statue (3,5 m) : robe en cloche, manteau, voile, bras tendus vers la vieille ville (face +z)
    const s = 3.5 / 3.45, y0 = 3.4;
    const prof = [[0, 0], [.5, 0], [.52, .1], [.46, .5], [.4, 1.2], [.34, 1.9], [.3, 2.35], [.33, 2.6], [.27, 2.78], [.12, 2.88],
      [.12, 2.95], [.17, 3.05], [.18, 3.2], [.15, 3.33], [.08, 3.42], [0, 3.45]].map(([r, y]) => new T.Vector2(r * s, y * s));
    const robe = new T.LatheGeometry(prof, low ? 8 : 14);
    robe.scale(1, 1, .82);
    pierre.add(robe, STATUE, {m: at(0, y0, 0), kind: K.statue});
    // bras : du coude aux mains ouvertes, vers l'avant et le bas
    for (const sx of [-1, 1]) {
      const arm = new T.CylinderGeometry(.075, .1, .95, 6);
      const m = at(sx * .4 * s, y0 + 2.3 * s, .16).multiply(M4().makeRotationZ(sx * .55)).multiply(M4().makeRotationX(.75));
      pierre.add(arm, STATUE, {m, kind: K.statue});
      pierre.add(new T.SphereGeometry(.085, 6, 4), STATUE, {m: at(sx * .63 * s, y0 + 1.98 * s, .48), kind: K.statue});
    }
    // couronne de fleurs dorée
    fer.add(new T.TorusGeometry(.15, .035, 4, 12), OR, {m: at(0, y0 + 3.36 * s, 0).multiply(M4().makeRotationX(Math.PI / 2))});
  }

  // ---- grilles gothiques de fer forgé (2,2 m) entre les blocs du soubassement
  if (!low) for (let f = 0; f < 4; f++) {
    const alongX = f % 2 === 0, half = alongX ? oz : ox, off = (alongX ? A : B) - .35;
    const base = M4().makeRotationY([Math.PI / 2, 0, -Math.PI / 2, Math.PI][f]);
    for (const y of [.12, 1.75, 2.0]) fer.add(new T.BoxGeometry(2 * half, .05, .04), FER, {m: base.clone().multiply(at(0, y, off))});
    const n = Math.round(2 * half / .14);
    for (let i = 0; i <= n; i++) {
      const u = -half + 2 * half * i / n, tall = i % 3 === 0 ? 2.45 : 2.2;
      fer.add(new T.BoxGeometry(.028, tall, .028), FER, {m: base.clone().multiply(at(u, tall / 2, off))});
      const tip = new T.ConeGeometry(.045, .16, 4); fer.add(tip, FER, {m: base.clone().multiply(at(u, tall + .07, off))});
    }
    // arceaux brisés entre les montants hauts (le dessin gothique de la grille)
    for (let i = 0; i + 3 <= n; i += 3) {
      const u0 = -half + 2 * half * i / n, u1 = -half + 2 * half * (i + 3) / n;
      const arc = ogive(u1 - u0, 1.8, .3).map(([x, y]) => new T.Vector3(x + (u0 + u1) / 2, y, 0));
      const tube = new T.TubeGeometry(new T.CatmullRomCurve3(arc), 8, .014, 3);
      fer.add(tube, FER, {m: base.clone().multiply(at(0, 0, off))});
    }
  }

  // ---- emmarchement de pierre tout autour, puis talus de pierre sèche jusqu'au relief
  {
    const toGround = (x, z) => { const [wx, wz] = R.toWorld(x, z); return data.heightAt(wx, wz) - R.y0; };
    let low_ = 0;
    const Rm = C.palier + C.marches * C.giron;
    for (let i = -6; i <= 6; i++) for (const [x, z] of [[(A + Rm) * i / 6, B + Rm], [(A + Rm) * i / 6, -B - Rm], [A + Rm, (B + Rm) * i / 6], [-A - Rm, (B + Rm) * i / 6]])
      low_ = Math.min(low_, toGround(x, z));
    for (let k = 0; k <= C.marches; k++) {
      const hx = A + C.palier + k * C.giron, hz = B + C.palier + k * C.giron, ytop = -k * C.contre;
      const ybot = k === C.marches ? Math.min(ytop - .3, low_ - .4) : ytop - C.contre - .02;
      const tone = MARCHE.clone().multiplyScalar(.96 + .06 * rnd());
      pierre.add(new T.BoxGeometry(2 * hx, ytop - ybot, 2 * hz), tone, {m: at(0, (ytop + ybot) / 2, 0), kind: K.taille});
    }
  }

  // ---- parvis gravillonné drapé sur le relief (orthophoto : plage claire qui s'étire vers le sud-est, vers la
  // table d'orientation et le belvédère au-dessus de la grotte)
  {
    const X0 = -9, X1 = 9, Z0 = -8, Z1 = 15, st = low ? 1.5 : .75;
    const inside = (x, z) => {
      const rx = x < 0 ? -x / -X0 : x / X1, rz = z < 0 ? -z / -Z0 : z / Z1;
      return Math.pow(Math.abs(rx), 3) + Math.pow(Math.abs(rz), 3) < 1;
    };
    const nx = Math.round((X1 - X0) / st), nz = Math.round((Z1 - Z0) / st);
    const pos = [], col = [], tmp = new T.Color();
    const Rm = C.palier + C.marches * C.giron;
    const vtx = (x, z) => {
      const [wx, wz] = R.toWorld(x, z);
      // (hors de l'emmarchement, le gravier épouse le relief à 6 cm au-dessus)
      return [x, data.heightAt(wx, wz) - R.y0 + .06, z];
    };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = X0 + i * st, z = Z0 + j * st, xc = x + st / 2, zc = z + st / 2;
      if (!inside(xc, zc) || (Math.abs(xc) < A + Rm - .1 && Math.abs(zc) < B + Rm - .1)) continue;
      const q = [vtx(x, z), vtx(x, z + st), vtx(x + st, z + st), vtx(x + st, z)];
      for (const v of [q[0], q[1], q[2], q[0], q[2], q[3]]) {
        pos.push(...v);
        const n = Math.sin(v[0] * 3.1 + v[2] * 1.7) * Math.sin(v[2] * 2.3 - v[0] * .9);
        tmp.copy(GRAVIER).multiplyScalar(.9 + .08 * n + .05 * rnd());
        col.push(tmp.r, tmp.g, tmp.b);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    geo.computeVertexNormals();
    sol.add(geo, (c) => GRAVIER, {flat: true});
    // la couleur par sommet est plus riche que celle du Lot : on la remet
    sol.c = col;
    // barrière de bois (poteaux et deux lisses) au bord du parvis, ouverte au nord-ouest (chemin goudronné) et au sud
    const fence = [];
    for (let t = 0; t < 1; t += 1 / 64) {
      const ang = t * Math.PI * 2, cs = Math.cos(ang), sn = Math.sin(ang);
      const e = (u) => Math.sign(u) * Math.pow(Math.abs(u), 2 / 3);
      fence.push([e(cs) * (cs < 0 ? -X0 : X1) * .97, e(sn) * (sn < 0 ? -Z0 : Z1) * .97]);
    }
    for (let i = 0; i < fence.length; i++) {
      const [x1, z1] = fence[i], [x2, z2] = fence[(i + 1) % fence.length];
      const ang = Math.atan2(z1 + z2, x1 + x2);
      if (Math.abs(ang + 2.0) < .4 || Math.abs(ang - 1.86) < .25) continue;  // passages
      const y1 = vtx(x1, z1)[1], y2 = vtx(x2, z2)[1], L = Math.hypot(x2 - x1, z2 - z1);
      pierre.add(new T.BoxGeometry(.12, 1.2, .12), BOIS, {m: at(x1, y1 + .5, z1), kind: K.bois});
      for (const hh of [.45, .95]) {
        const m = at((x1 + x2) / 2, (y1 + y2) / 2 + hh, (z1 + z2) / 2).multiply(M4().makeRotationY(-Math.atan2(z2 - z1, x2 - x1)))
          .multiply(M4().makeRotationZ(Math.atan2(y2 - y1, L)));
        pierre.add(new T.BoxGeometry(L + .1, .09, .06), BOIS, {m, kind: K.bois});
      }
    }
  }

  // ---------------------------------------------------------------- matières
  const uni = {nuit: {value: 0}};
  const patch = (mat, frag) => {
    mat.onBeforeCompile = sh => {
      sh.uniforms.uNuit = uni.nuit;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float kind;\nvarying float vKind;\nvarying vec3 vLoc;\nvarying vec3 vNl;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvKind = kind;\nvLoc = position;\nvNl = normal;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uNuit;\nvarying float vKind;\nvarying vec3 vLoc;\nvarying vec3 vNl;\n' +
          'float hc(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }')
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + frag.color)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (frag.emissive || ''));
    };
    mat.customProgramCacheKey = () => 'chapelle-' + mat.name;
  };
  const matPierre = new T.MeshStandardMaterial({vertexColors: true, roughness: .86, side: T.DoubleSide, name: 'pierre'});
  patch(matPierre, {
    color: /* glsl */`{
      // coordonnées dans le plan de la face : (u, v) pour un mur, (x, z) pour un dessus
      vec3 an = abs(vNl);
      vec2 q = an.y > .7 ? vLoc.xz : vec2(an.x > an.z ? vLoc.z : vLoc.x, vLoc.y);
      float px = max(fwidth(q.x), fwidth(q.y));
      float far = 1. - smoothstep(.03, .09, px);
      vec3 c = diffuseColor.rgb;
      if (vKind > .5 && vKind < 1.5) {
        // pierre de taille : joints d'assise tous les 0,5 m, joints montants décalés d'une assise à l'autre
        float row = floor(q.y / .5);
        float jx = abs(fract(q.x / .9 + .5 * mod(row, 2.)) - .5) * .9;
        float jy = abs(fract(q.y / .5) - .5) * .5;
        float j = 1. - smoothstep(.006, .006 + px, min(.25 - jy, jx));
        if (an.y > .7) j = 1. - smoothstep(.006, .006 + px, abs(fract(q.x / .6) - .5) * .6);
        c *= mix(1., .9 + .2 * hc(floor(vec2(q.x / .9 + .5 * mod(row, 2.), row))), far);
        c = mix(c, c * .62, j * far);
      } else if (vKind < .5) {
        // enduit : taches légères et coulures grises sous les saillies, salissure au pied
        float n = hc(floor(q * 1.7)) * .5 + hc(floor(q * 4.3)) * .5;
        c *= mix(1., .96 + .06 * n, far);
        c *= .9 + .1 * smoothstep(3., 4.5, vLoc.y);
      } else if (vKind > 3.5) {
        // bois de la barrière : fil du bois
        c *= .85 + .3 * hc(vec2(floor(q.y * 9.), floor(q.x * 2.)));
      }
      diffuseColor.rgb = c;
    }`,
    emissive: /* glsl */`
      // nuit : mise en lumière (projecteurs au pied, lumière chaude sous la voûte, Vierge éclairée)
      if (uNuit > .01) {
        float k = vKind;
        vec3 e = k > 1.5 && k < 2.5 ? vec3(1., .72, .34) * (.55 + .45 * smoothstep(4., 11., vLoc.y))
               : k > 2.5 && k < 3.5 ? vec3(.85, .9, 1.) * 1.1
               : k > 3.5 ? vec3(0.)
               : vec3(.55, .62, .78) * (.16 * (1. - smoothstep(3., 14., vLoc.y)) + .03);
        // (IMG_5277 : de loin, les piles restent sombres entre les arcs jaunes ; seules les diodes dessinent le haut)
        totalEmissiveRadiance += e * diffuseColor.rgb * uNuit;
      }`,
  });
  const matArdoise = new T.MeshStandardMaterial({vertexColors: true, roughness: .52, metalness: .05, side: T.DoubleSide, name: 'ardoise'});
  matArdoise.userData.gloss = .3;
  patch(matArdoise, {
    color: /* glsl */`{
      // ardoises : rangs horizontaux de 16 cm, joints montants décalés ; zinc : agrafes verticales
      float px = max(fwidth(vLoc.y), fwidth(vLoc.x + vLoc.z));
      float far = 1. - smoothstep(.02, .07, px);
      vec3 c = diffuseColor.rgb;
      if (vKind < .5 || vKind > 1.5) {
        float ang = atan(vLoc.z, vLoc.x) * 2.;
        float row = floor(vLoc.y / .16);
        float s = hc(vec2(row, floor(ang * 3. + .5 * mod(row, 2.))));
        c *= mix(1., .88 + .22 * s, far);
        c *= mix(1., .7, far * (1. - smoothstep(0., px * 1.2 + .004, fract(vLoc.y / .16) * .16 - .012)));
      }
      diffuseColor.rgb = c;
    }`,
  });
  const matFer = new T.MeshStandardMaterial({vertexColors: true, roughness: .42, metalness: .65, name: 'fer'});
  matFer.userData.gloss = .5;
  const matSol = new T.MeshStandardMaterial({vertexColors: true, roughness: .97, name: 'gravier',
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2});

  for (const [lot, mat, name] of [[pierre, matPierre, 'chapelle-pierre'], [ardoise, matArdoise, 'chapelle-ardoise'],
    [fer, matFer, 'chapelle-fer'], [sol, matSol, 'chapelle-parvis']]) {
    const mesh = new T.Mesh(lot.geometry(), mat);
    mesh.name = name;
    mesh.castShadow = name !== 'chapelle-parvis';
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  group.updateMatrixWorld(true);

  function update(night = 0) {
    uni.nuit.value = night;
  }
  return {group, update, repere: R};
}
