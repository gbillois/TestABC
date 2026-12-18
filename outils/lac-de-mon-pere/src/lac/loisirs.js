// L'autre rive, face à la base de voile : le Ludolac (centre aquatique : bâtiment rond à coupole de zinc, bassin
// olympique, bassin ludique, pataugeoire ronde, tour des toboggans verts), la plage de sable et sa zone de baignade
// (boudin rouge et bouées orange), les deux pontons de bois ; et sur la rive sud, à la mise à l'eau de la Fédération de
// pêche, des pêcheurs sur la berge et deux autres dans une barque. Positions : OpenStreetMap (loisirs-osm.js) ;
// aspect : photos du propriétaire (dôme gris aux lucarnes, toboggans verts en hélice, plage pleine en été, ponton de
// planches grises sur pieux).
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {OSM} from './loisirs-osm.js';
import {BRAS} from './data.js';
import {BASSINS, createLudolacModele} from './ludolac-modele.js';
import {creerHeros} from './voyageurs/heros.js';
import {habiller} from './equipage.js';
import {createDinghy, createPedalo} from './props/bateaux.js';
import {waterMask} from './props/outils.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const centre = pts => pts.reduce((a, [x, z]) => [a[0] + x / pts.length, a[1] + z / pts.length], [0, 0]);
const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;
function inPoly(x, z, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
  }
  return c;
}
// Un contour (x, z) en forme plate posée à la hauteur y (repère du monde).
function flat(poly, y, mat, inset = 0) {
  const [cx, cz] = centre(poly);
  const shape = new T.Shape(poly.map(([x, z]) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz) || 1; return new T.Vector2(x - dx / d * inset - cx, -(z - dz / d * inset - cz)); }));
  const g = new T.ShapeGeometry(shape, 4);
  g.rotateX(-Math.PI / 2);
  const m = new T.Mesh(g, mat);
  m.position.set(cx, y, cz);
  return m;
}
function edgeTube(poly, y, r, mat) {
  const pts = [...poly, poly[0]].map(([x, z]) => V(x, y, z));
  return new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, false, 'catmullrom', 0), pts.length * 4, r, 5), mat);
}

export function createLoisirs(data, {low} = {}) {
  const group = new T.Group();
  group.name = 'loisirs';
  const h = (x, z) => data.heightAt(x, z);
  const rnd = seeded(907);
  const anim = [];

  // ---------------------------------------------------------------- Ludolac : plage minérale et bassins encastrés
  // Photos du propriétaire (été, vues de la tour et du drone) : tout le parc aquatique est une grande plage de béton
  // désactivé beige (pas de pelouse entre les bassins) ; les bassins sont au ras de cette plage, bordés d'une margelle
  // blanche de 40 cm, le fond est clair (l'eau paraît turquoise), lignes bleu sombre au fond du bassin de 50 m, échelles
  // inox, plots de départ ; une grille verte entoure le tout. Dalle extrudée percée des bassins (un appel de dessin), parois
  // et fonds de bassins, eau translucide.
  let ludoEau = 0, ludoSol = 0;
  {
    const ouvert = poly => poly.length > 3 && poly[0][0] === poly.at(-1)[0] && poly[0][1] === poly.at(-1)[1] ? poly.slice(0, -1) : poly;
    const ks = Object.keys(BASSINS), polys = ks.map(k => ouvert(BASSINS[k]));
    // enveloppe convexe des bassins, élargie de 7 m
    const pts = polys.flat().map(([x, z]) => [x, z]);
    pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const cr = (o, a2, b2) => (a2[0] - o[0]) * (b2[1] - o[1]) - (a2[1] - o[1]) * (b2[0] - o[0]);
    const lo = [], hi = [];
    for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of [...pts].reverse()) { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    const env0 = lo.slice(0, -1).concat(hi.slice(0, -1)), [ex, ez] = centre(env0);
    const grossir = (poly, d, [cx, cz] = centre(poly)) => poly.map(([x, z]) => { const dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz) || 1; return [x + dx / l * d, z + dz / l * d]; });
    const env = grossir(env0, 7, [ex, ez]);
    // (le relief est aplani sous le parc à data.ludoSol, data.js)
    ludoSol = (data.ludoSol ?? Math.max(...env.concat(pts).map(([x, z]) => h(x, z)))) + .04;
    ludoEau = ludoSol - .22;
    const fond = ludoSol - 1.5;
    // (dalle en carreaux de 50 cm qui évitent les bassins : le découpage des trous par triangulation échouait sur les
    // bassins arrondis ; la margelle couvre les bords en escalier)
    const D = .5, pas = .5, cases = [];
    const xs = env.map(p => p[0]), zs = env.map(p => p[1]);
    const presDe = (x, z, poly, m) => { if (inPoly(x, z, poly)) return true; for (let i = 0; i < poly.length; i++) { const [ax, az] = poly[i], [bx, bz] = poly[(i + 1) % poly.length], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < m) return true; } return false; };
    for (let x = Math.min(...xs); x < Math.max(...xs); x += pas) for (let z = Math.min(...zs); z < Math.max(...zs); z += pas) {
      const cx = x + pas / 2, cz = z + pas / 2;
      if (!inPoly(cx, cz, env) || Object.values(BASSINS).some(pl => presDe(cx, cz, pl, .12))) continue;
      cases.push(x, z);
    }
    const dpos = new Float32Array(cases.length / 2 * 12), duv = new Float32Array(cases.length / 2 * 8), didx = [];
    for (let i = 0; i < cases.length / 2; i++) {
      const x = cases[i * 2], z = cases[i * 2 + 1];
      dpos.set([x, ludoSol, z, x + pas, ludoSol, z, x + pas, ludoSol, z + pas, x, ludoSol, z + pas], i * 12);
      duv.set([x, z, x + pas, z, x + pas, z + pas, x, z + pas], i * 8);
      const o = i * 4; didx.push(o, o + 2, o + 1, o, o + 3, o + 2);
    }
    const dalleGeo = new T.BufferGeometry();
    dalleGeo.setAttribute('position', new T.BufferAttribute(dpos, 3)); dalleGeo.setAttribute('uv', new T.BufferAttribute(duv, 2));
    dalleGeo.setAttribute('normal', new T.BufferAttribute(new Float32Array(dpos.length).map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    dalleGeo.setIndex(didx);
    // dalles de 1 m, joints fins : texture de béton désactivé beige
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g2 = cv.getContext('2d');
    g2.fillStyle = '#d8c6a3'; g2.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2600; i++) { const v = 180 + rnd() * 60; g2.fillStyle = `rgb(${v + 20},${v + 8},${v - 18})`; g2.fillRect(rnd() * 128, rnd() * 128, 1.5, 1.5); }
    g2.strokeStyle = '#b8a582'; g2.lineWidth = 2; g2.strokeRect(0, 0, 128, 128);
    const tex = new T.CanvasTexture(cv); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const dalle = new T.Mesh(dalleGeo, new T.MeshStandardMaterial({map: tex, roughness: .9}));
    dalle.receiveShadow = true; dalle.name = 'ludolac-plage';
    group.add(dalle);
    // bassins : parois carrelées, fond clair, margelle blanche, eau translucide
    const carrelage = new T.MeshStandardMaterial({color: 0xbfe9f2, roughness: .35});
    const fondMat = new T.MeshStandardMaterial({color: 0x63cfe3, roughness: .4});
    const margelle = new T.MeshStandardMaterial({color: 0xf1efe8, roughness: .7});
    const eau = new T.MeshStandardMaterial({color: 0x12aecb, roughness: .04, metalness: .05, transparent: true, opacity: .74, envMapIntensity: .7});
    const bleu = new T.MeshStandardMaterial({color: 0x1b3e78, roughness: .5});
    const inox = new T.MeshStandardMaterial({color: 0xd6dadd, roughness: .25, metalness: .9});
    // (bassins, lignes et margelles : désormais ceux de la maquette du Ludolac, ludolac-modele.js)
    group.add(createLudolacModele(ludoSol));
    if (false) polys.forEach((poly, n) => {
      const [cx, cz] = centre(poly);
      const profond = n === 0 ? 1.8 : n === 3 ? 1.2 : .9;      // bassin de 50 m, arrivée des toboggans, ludique, pataugeoire
      const f = flat(poly, ludoSol - profond, fondMat); group.add(f);
      const parois = [], m = poly.length;
      for (let i = 0; i < m; i++) {
        const [x0, z0] = poly[i], [x1, z1] = poly[(i + 1) % m];
        parois.push(x0, ludoSol, z0, x1, ludoSol, z1, x1, ludoSol - profond, z1, x0, ludoSol, z0, x1, ludoSol - profond, z1, x0, ludoSol - profond, z0);
      }
      const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(parois, 3)); pg.computeVertexNormals();
      group.add(new T.Mesh(pg, new T.MeshStandardMaterial({color: 0xbfe9f2, roughness: .35, side: T.DoubleSide})));
      const w = flat(poly, ludoEau, eau); w.name = ks[n]; w.renderOrder = 2; group.add(w);
      // margelle : anneau de 40 cm au ras de la plage
      const mf = new T.Shape(grossir(poly, .62).map(([x, z]) => new T.Vector2(x - cx, -(z - cz))));
      mf.holes.push(new T.Path(poly.map(([x, z]) => new T.Vector2(x - cx, -(z - cz)))));
      const mg = new T.Mesh(new T.ShapeGeometry(mf).rotateX(-Math.PI / 2), margelle); mg.position.set(cx, ludoSol + .015, cz); group.add(mg);
      if (n === 0) {
        // bassin de 50 m : huit couloirs, lignes au fond, lignes d'eau flottantes, plots de départ, échelles
        const [A, B, C, Dd] = poly;
        for (let i = 0; i <= 8; i++) {
          const t = (i + .5) / 9, p = V(A[0] + (Dd[0] - A[0]) * t, 0, A[1] + (Dd[1] - A[1]) * t), q = V(B[0] + (C[0] - B[0]) * t, 0, B[1] + (C[1] - B[1]) * t);
          const L = p.distanceTo(q) - 4, mid = p.clone().lerp(q, .5), ang = Math.atan2(q.z - p.z, q.x - p.x);
          const ligneFond = new T.Mesh(new T.BoxGeometry(L, .02, .25), bleu); ligneFond.position.set(mid.x, ludoSol - profond + .02, mid.z); ligneFond.rotation.y = -ang; group.add(ligneFond);
          if (i > 0) {
            const t2 = i / 9, p2 = V(A[0] + (Dd[0] - A[0]) * t2, 0, A[1] + (Dd[1] - A[1]) * t2), q2 = V(B[0] + (C[0] - B[0]) * t2, 0, B[1] + (C[1] - B[1]) * t2);
            const corde = new T.Mesh(new T.CylinderGeometry(.06, .06, p2.distanceTo(q2), 6).rotateZ(Math.PI / 2), new T.MeshStandardMaterial({color: i % 2 ? 0xd23b2b : 0x1f5fb8, roughness: .5}));
            corde.position.set((p2.x + q2.x) / 2, ludoEau + .03, (p2.z + q2.z) / 2); corde.rotation.y = -Math.atan2(q2.z - p2.z, q2.x - p2.x); group.add(corde);
            const plot = new T.Mesh(new T.BoxGeometry(.5, .7, .5), margelle);
            plot.position.set(p2.x + (q2.x - p2.x) * -.012, ludoSol + .35, p2.z + (q2.z - p2.z) * -.012); plot.rotation.y = -Math.atan2(q2.z - p2.z, q2.x - p2.x); group.add(plot);
          }
        }
        for (const t of [.25, .75]) for (const [P0, P1] of [[A, B], [Dd, C]]) {
          const x = P0[0] + (P1[0] - P0[0]) * t, z = P0[1] + (P1[1] - P0[1]) * t;
          for (const e of [-.3, .3]) { const r = new T.Mesh(new T.TorusGeometry(.35, .025, 6, 12, Math.PI), inox); r.position.set(x + e, ludoSol, z); r.rotation.y = Math.atan2(C[1] - B[1], C[0] - B[0]); group.add(r); }
        }
      }
    });
    // grille verte autour du parc (poteaux et panneaux à mailles), à 2 m de la plage
    const clo = grossir(env0, 9, [ex, ez]), poteau = new T.MeshStandardMaterial({color: 0x2f6b3a, roughness: .5, metalness: .3});
    const cvg = document.createElement('canvas'); cvg.width = cvg.height = 32; const gg = cvg.getContext('2d'); gg.strokeStyle = '#2f6b3a'; gg.lineWidth = 2; gg.strokeRect(0, 0, 32, 32);
    const tg = new T.CanvasTexture(cvg); tg.wrapS = tg.wrapT = T.RepeatWrapping;
    for (let i = 0; i < clo.length; i++) {
      const [x0, z0] = clo[i], [x1, z1] = clo[(i + 1) % clo.length], L = Math.hypot(x1 - x0, z1 - z0);
      if (OSM.ludolac && inPoly((x0 + x1) / 2, (z0 + z1) / 2, OSM.ludolac)) continue;
      const tl = tg.clone(); tl.repeat.set(L / .2, 1.5 / .2); tl.needsUpdate = true;
      const pan = new T.Mesh(new T.PlaneGeometry(L, 1.5), new T.MeshStandardMaterial({map: tl, transparent: true, alphaTest: .3, side: T.DoubleSide, roughness: .5}));
      const y = Math.max(h(x0, z0), h(x1, z1)) + .75;
      pan.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); pan.rotation.y = -Math.atan2(z1 - z0, x1 - x0); group.add(pan);
      for (let d = 0; d < L; d += 2.5) { const x = x0 + (x1 - x0) * d / L, z = z0 + (z1 - z0) * d / L; const p = new T.Mesh(new T.CylinderGeometry(.03, .03, 1.6, 6), poteau); p.position.set(x, h(x, z) + .8, z); group.add(p); }
    }
  }

  // ---------------------------------------------------------------- Ludolac : bâtiment rond à coupole
  // (remplacé par le pavillon de la maquette du propriétaire)
  if (false) {
    const poly = OSM.ludolac, [cx, cz] = centre(poly);
    const R = Math.max(...poly.map(([x, z]) => Math.hypot(x - cx, z - cz))) * .92, y = h(cx, cz);
    const zinc = new T.MeshStandardMaterial({color: 0x8d9398, roughness: .45, metalness: .55});
    const mur = new T.MeshStandardMaterial({color: 0xd9dbd6, roughness: .7});
    const vitre = new T.MeshStandardMaterial({color: 0x2c3e4a, roughness: .15, metalness: .4});
    const b = new T.Group();
    const socle = new T.Mesh(new T.CylinderGeometry(R, R, 4.2, 48, 1), mur); socle.position.y = 2.1;
    const bande = new T.Mesh(new T.CylinderGeometry(R + .03, R + .03, 1.6, 48, 1, true), vitre); bande.position.y = 2.4;
    const toit = new T.Mesh(new T.ConeGeometry(R * 1.04, 4.2, 48, 1), zinc); toit.position.y = 4.2 + 2.1;
    const lanterne = new T.Mesh(new T.CylinderGeometry(R * .28, R * .3, 1.4, 24), zinc); lanterne.position.y = 4.2 + 3.9;
    const chapeau = new T.Mesh(new T.ConeGeometry(R * .32, 1.2, 24), zinc); chapeau.position.y = 4.2 + 5.2;
    b.add(socle, bande, toit, lanterne, chapeau);
    // lucarnes rectangulaires sur la coupole (photos : une couronne de huit)
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + .2, rr = R * .62;
      const l = new T.Mesh(new T.BoxGeometry(1.6, .5, 1.2), new T.MeshStandardMaterial({color: 0xbfd2dc, roughness: .2, metalness: .3}));
      l.position.set(Math.cos(a) * rr, 4.2 + 2.1 + 4.2 * (.5 - .62 / 1.04 * .5) , Math.sin(a) * rr);
      l.rotation.y = -a; l.rotation.z = -.38;
      b.add(l);
    }
    // passerelle de bois sur pilotis qui fait tout le tour (photos aériennes du propriétaire et vue de drone) : 2,2 m de
    // large à 3,2 m de haut, garde-corps à deux lisses, pilotis tous les 2 m, et une rampe droite qui descend vers l'entrée
    const bois = new T.MeshStandardMaterial({color: 0x9c7c5a, roughness: .85});
    const pilier = new T.MeshStandardMaterial({color: 0x6f5a46, roughness: .85});
    const pas = new T.Mesh(new T.RingGeometry(R + .4, R + 2.6, 64, 1), bois);
    pas.rotation.x = -Math.PI / 2; pas.position.y = 3.2;
    b.add(pas);
    for (const [rr, yy] of [[R + 2.55, 4.2], [R + 2.55, 3.7]]) { const l = new T.Mesh(new T.TorusGeometry(rr, .04, 4, 72), bois); l.rotation.x = Math.PI / 2; l.position.y = yy; b.add(l); }
    const nP = Math.round(2 * Math.PI * (R + 2.5) / 2);
    for (let i = 0; i < nP; i++) {
      const a2 = i / nP * Math.PI * 2;
      const p = new T.Mesh(new T.CylinderGeometry(.1, .1, 3.2, 6), pilier); p.position.set(Math.cos(a2) * (R + 2.4), 1.6, -Math.sin(a2) * (R + 2.4)); b.add(p);
      const m = new T.Mesh(new T.BoxGeometry(.06, 1.05, .06), bois); m.position.set(Math.cos(a2) * (R + 2.55), 3.72, -Math.sin(a2) * (R + 2.55)); b.add(m);
    }
    // rampe vers l'entrée (au sud, vers le parking) : 22 m de long, 2,2 m de large, de la passerelle au sol
    {
      const L = 22, a0 = Math.PI * 1.55, x0 = Math.cos(a0) * (R + 1.5), z0 = -Math.sin(a0) * (R + 1.5);
      const dx = Math.cos(a0), dz = -Math.sin(a0), yb = h(cx + x0 + dx * L, cz + z0 + dz * L) - (y - .1);
      const pente = Math.atan2(3.2 - yb, L);
      const r = new T.Mesh(new T.BoxGeometry(2.2, .12, Math.hypot(L, 3.2 - yb)), bois);
      r.position.set(x0 + dx * L / 2, (3.2 + yb) / 2, z0 + dz * L / 2); r.rotation.set(pente * (dz > 0 ? 1 : -1) * 0, Math.atan2(dx, dz), 0, 'YXZ'); r.rotateX(pente);
      b.add(r);
      for (const sgn of [-1, 1]) {
        const g2 = new T.Mesh(new T.BoxGeometry(.06, .06, Math.hypot(L, 3.2 - yb)), bois);
        g2.position.copy(r.position).add(new T.Vector3(dz * sgn * 1.05, 1, -dx * sgn * 1.05)); g2.rotation.copy(r.rotation); b.add(g2);
      }
      for (let k = 1; k < 6; k++) { const t = k / 6, hh = 3.2 + (yb - 3.2) * t; const p = new T.Mesh(new T.CylinderGeometry(.1, .1, Math.max(.2, hh - yb + .1), 6), pilier); p.position.set(x0 + dx * L * t, (hh + yb) / 2 - .05, z0 + dz * L * t); b.add(p); }
    }
    b.position.set(cx, y - .1, cz);
    b.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
    b.name = 'ludolac';
    group.add(b);
  }

  // ---------------------------------------------------------------- tour des toboggans et toboggans verts en hélice
  // (remplacés par la tour et les deux boucles de la maquette du propriétaire)
  if (false) {
    const arr = centre(OSM.bassin4), [px, pz] = [arr[0] - 9, arr[1] - 5];
    const y0 = Math.max(h(px, pz), ludoSol);
    const beton = new T.MeshStandardMaterial({color: 0xb7b3aa, roughness: .8});
    const vert = new T.MeshStandardMaterial({color: 0x3fae5a, roughness: .35});
    // la tour des toboggans (photos) : treillis de poutres grises, paliers d'escalier tous les 3 m, cabine octogonale à
    // garde-corps blancs au sommet (12 m), petit toit, mât et drapeau
    const gris = new T.MeshStandardMaterial({color: 0x8c8f8f, roughness: .6, metalness: .3});
    const blanc = new T.MeshStandardMaterial({color: 0xe9ebe8, roughness: .5});
    const tour = new T.Group();
    const c = 1.7;
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = new T.Mesh(new T.BoxGeometry(.28, 12.2, .28), gris); p.position.set(sx * c, 6.1, sz * c); tour.add(p); }
    for (let y = 1.5; y < 12; y += 3) {
      const pal = new T.Mesh(new T.BoxGeometry(2 * c + .3, .14, 2 * c + .3), gris); pal.position.y = y + 1.5; tour.add(pal);
      for (let f = 0; f < 4; f++) for (const sgn of [-1, 1]) {
        const b2 = new T.Mesh(new T.BoxGeometry(.1, Math.hypot(2 * c, 3), .1), gris);
        b2.position.y = y; b2.rotation.z = sgn * Math.atan2(2 * c, 3);
        const g3 = new T.Group(); g3.add(b2); g3.rotation.y = f * Math.PI / 2; b2.position.z = c; tour.add(g3);
      }
    }
    const cab = new T.Mesh(new T.CylinderGeometry(2.9, 2.9, .3, 8), gris); cab.position.y = 12.2; tour.add(cab);
    // (plate-forme ajourée : lisses et barreaux, pas de cabine pleine — vérificateur, photos)
    for (const yy of [12.75, 13.35]) { const l = new T.Mesh(new T.TorusGeometry(2.85, .045, 4, 8), blanc); l.rotation.x = Math.PI / 2; l.rotation.z = Math.PI / 8; l.position.y = yy; tour.add(l); }
    for (let i = 0; i < 40; i++) { const a2 = i / 40 * Math.PI * 2, bb = new T.Mesh(new T.BoxGeometry(.04, .9, .04), blanc); bb.position.set(Math.cos(a2) * 2.82, 12.85, Math.sin(a2) * 2.82); tour.add(bb); }
    for (let i = 0; i < 8; i++) { const a2 = i * Math.PI / 4 + Math.PI / 8, p = new T.Mesh(new T.BoxGeometry(.12, 2.4, .12), gris); p.position.set(Math.cos(a2) * 2.8, 13.5, Math.sin(a2) * 2.8); tour.add(p); }
    const toit = new T.Mesh(new T.ConeGeometry(3.2, 1.1, 8), new T.MeshStandardMaterial({color: 0x6e7479, roughness: .6})); toit.position.y = 15.2; toit.rotation.y = Math.PI / 8; tour.add(toit);
    const mat2 = new T.Mesh(new T.CylinderGeometry(.04, .04, 3.5, 6), blanc); mat2.position.y = 17.3; tour.add(mat2);
    const drap = new T.Mesh(new T.PlaneGeometry(1.1, .7), new T.MeshStandardMaterial({color: 0x9fd3b0, roughness: .7, side: T.DoubleSide})); drap.position.set(.58, 18.6, 0); tour.add(drap);
    anim.push(t => { drap.rotation.y = Math.sin(t * 2.1) * .25; });
    tour.position.set(px, Math.max(y0, ludoSol), pz);
    group.add(tour);
    // second toboggan (photos : structure bleue et blanche à l'ouest de la tour) : escalier et plate-forme de 5 m, glissière
    // ouverte bleue qui descend en courbe dans le bassin ludique
    {
      const bleuT = new T.MeshStandardMaterial({color: 0x2f6fc4, roughness: .35}), blancT = new T.MeshStandardMaterial({color: 0xeef0f0, roughness: .5});
      const [qx, qz] = [600, 517], yq = Math.max(h(qx, qz), ludoSol);
      for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p2 = new T.Mesh(new T.BoxGeometry(.18, 5.2, .18), blancT); p2.position.set(qx + dx * 1.2, yq + 2.6, qz + dz * 1.2); group.add(p2); }
      const pf = new T.Mesh(new T.BoxGeometry(2.8, .15, 2.8), bleuT); pf.position.set(qx, yq + 5.1, qz); group.add(pf);
      for (let k = 0; k < 12; k++) { const m = new T.Mesh(new T.BoxGeometry(.9, .08, .3), blancT); m.position.set(qx - 2 + k * .02, yq + .42 * k, qz + 1.6 + k * .25); group.add(m); }
      const ptsB = [];
      for (let i = 0; i <= 40; i++) { const t = i / 40; ptsB.push(V(qx + 1.4 + 9 * t, yq + 5.1 - (5.1 - (ludoEau - yq) - .15) * Math.pow(t, .8), qz - 1 - 4 * Math.sin(t * Math.PI))); }
      const gl = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ptsB), 60, .5, 10, false), bleuT); group.add(gl);
    }
    // deux toboggans : hélices qui descendent de la plate-forme jusqu'au bassin d'arrivée
    // (boucles amples qui s'écartent de la tour, comme sur les photos — vérificateur)
    for (const [sens, r0, tours] of [[1, 8, 1.25], [-1, 10.5, .95]]) {
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const t = i / 80, a = sens * t * tours * Math.PI * 2;
        const r = r0 * (1 - .35 * t);
        const cx = px + (arr[0] - px) * t * t, cz = pz + (arr[1] - pz) * t * t;
        pts.push(V(cx + Math.cos(a) * r * (1 - t * .8), y0 + 11.6 * (1 - t) + .35 * (1 - t) + (ludoEau - y0 + .3) * t, cz + Math.sin(a) * r * (1 - t * .8)));
      }
      const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 160, .55, 10), vert);
      tube.castShadow = true;
      group.add(tube);
      for (let i = 4; i < 80; i += 9) { const p = pts[i], pied = new T.Mesh(new T.CylinderGeometry(.1, .1, p.y - y0, 6), beton); pied.position.set(p.x, (p.y + y0) / 2, p.z); group.add(pied); }
    }
  }

  // ---------------------------------------------------------------- plage : zone de baignade, parasols, serviettes
  {
    // boudin rouge flottant et bouées orange, le long du côté « large » de la zone de baignade
    // (seulement le côté du large : les cinq premiers points du contour OSM, du nord au sud ; les deux bouts, ancrés près
    // du bord, sont ramenés dans l'eau s'ils tombent sur le sable ; le long de la plage, pas de boudin)
    const zone = OSM.baignade.slice(0, 5).map(p => p.slice());
    for (const [a, b] of [[0, 1], [4, 3]]) for (let k = 0; k < 20 && h(...zone[a]) > -.15; k++) { zone[a][0] += (zone[b][0] - zone[a][0]) * .08; zone[a][1] += (zone[b][1] - zone[a][1]) * .08; }
    const rouge = new T.MeshStandardMaterial({color: 0xc8262a, roughness: .5}), orange = new T.MeshStandardMaterial({color: 0xf07a1e, roughness: .45});
    if (zone.length > 1) {
      const pts = zone.map(([x, z]) => V(x, .08, z));
      const ligne = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), zone.length * 10, .16, 8), rouge);
      group.add(ligne);
      const curve = new T.CatmullRomCurve3(pts), L = curve.getLength();
      const bouees = [];
      for (let s = 0; s < L; s += 3.2) { const p = curve.getPointAt(s / L), b = new T.Mesh(new T.SphereGeometry(.24, 12, 8), orange); b.position.copy(p); group.add(b); bouees.push(b); }
      anim.push(t => bouees.forEach((b, i) => { b.position.y = .1 + .04 * Math.sin(t * 1.6 + i * .7); }));
    }
    // parasols et serviettes sur le sable (seulement dans le contour de la plage, au sec)
    const sable = OSM.plage, [cx, cz] = centre(sable);
    const couleurs = [0xd8342c, 0x2f7fd0, 0xf2c418, 0x2e9e5b, 0xf28ab0, 0xffffff];
    let n = 0;
    for (let k = 0; k < 400 && n < (low ? 10 : 22); k++) {
      const x = cx + (rnd() - .5) * 110, z = cz + (rnd() - .5) * 110;
      if (!inPoly(x, z, sable) || h(x, z) < .15) continue;
      const y = h(x, z), c = couleurs[n % couleurs.length];
      const serv = new T.Mesh(new T.PlaneGeometry(.9, 1.8), new T.MeshStandardMaterial({color: couleurs[(n + 2) % couleurs.length], roughness: .9}));
      serv.rotation.set(-Math.PI / 2, 0, rnd() * Math.PI); serv.position.set(x, y + .02, z); group.add(serv);
      if (n % 2 === 0) {
        const p = new T.Group();
        const mat = new T.Mesh(new T.CylinderGeometry(.025, .025, 2.2, 6), new T.MeshStandardMaterial({color: 0xdddddd})); mat.position.y = 1.1;
        const toile = new T.Mesh(new T.ConeGeometry(1.1, .45, 8, 1, true), new T.MeshStandardMaterial({color: c, roughness: .7, side: T.DoubleSide})); toile.position.y = 2.1;
        p.add(mat, toile); p.position.set(x + .7, y, z); p.rotation.z = (rnd() - .5) * .25; group.add(p);
      }
      n++;
    }
  }

  // ---------------------------------------------------------------- pontons de bois (planches grises sur pieux)
  {
    const planche = new T.MeshStandardMaterial({color: 0x8a8378, roughness: .9}), pieu = new T.MeshStandardMaterial({color: 0x4a4038, roughness: .9});
    for (const k of ['ponton1', 'ponton2']) {
      const [[ax, az], [bx, bz]] = OSM[k];
      // le bout à terre est celui qui est au sec
      const [s0, e] = h(ax, az) > h(bx, bz) ? [[ax, az], [bx, bz]] : [[bx, bz], [ax, az]];
      // (raccordé à la rive : on recule le bout à terre jusqu'au sec, sinon le ponton flottait à un mètre du bord)
      const ux = (s0[0] - e[0]) / Math.hypot(s0[0] - e[0], s0[1] - e[1]), uz = (s0[1] - e[1]) / Math.hypot(s0[0] - e[0], s0[1] - e[1]);
      const s = s0.slice();
      for (let k = 0; k < 40 && h(...s) < .25; k++) { s[0] += ux * .25; s[1] += uz * .25; }
      s[0] += ux * .6; s[1] += uz * .6;
      const L = Math.hypot(e[0] - s[0], e[1] - s[1]) + 1.5, ang = Math.atan2(e[1] - s[1], e[0] - s[0]);
      const g = new T.Group();
      for (let i = 0; i < L / .22; i++) { const p = new T.Mesh(new T.BoxGeometry(.18, .05, 1.4), planche); p.position.set(i * .22, .55, 0); p.material = planche; g.add(p); }
      for (let i = 0; i <= L / 2.4; i++) for (const sz of [-.62, .62]) { const p = new T.Mesh(new T.CylinderGeometry(.08, .08, 2, 6), pieu); p.position.set(i * 2.4, -.45, sz); g.add(p); }
      for (const sz of [-.66, .66]) { const l = new T.Mesh(new T.BoxGeometry(L, .12, .08), pieu); l.position.set(L / 2, .47, sz); g.add(l); }
      g.position.set(s[0], 0, s[1]);
      g.rotation.y = -ang;
      g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
      g.name = 'ponton-bois';
      group.add(g);
      // on marche sur les planches (dessus à 0,575 m), pas dans l'eau
      { const ca = Math.cos(ang), sa = Math.sin(ang), sx = s[0], sz = s[1];
        (data.ponts = data.ponts || []).push((x, z) => { const dx = x - sx, dz = z - sz, u = dx * ca + dz * sa, v = -dx * sa + dz * ca;
          return u > -.2 && u < L - .1 && Math.abs(v) < .62 ? .575 : null; }); }
    }
    // des pédalos amarrés le long du ponton de la plage, côté sud, nez vers le ponton (demande du propriétaire)
    {
      const [[ax, az], [bx, bz]] = OSM.ponton2, L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L;
      const couleurs = [0xf2c418, 0xc2185b, 0x2e9e5b, 0xf2f2ee];
      couleurs.slice(0, low ? 2 : 4).forEach((c, i) => {
        const d = 3 + i * 2.1, x = ax + tx * d - tz * 2.1, z = az + tz * d + tx * 2.1;
        if (h(x, z) > -.3) return;
        const pd = createPedalo({hull: c, hood: c === 0xf2f2ee ? 0xc8202c : 0xf2f2ee});
        pd.position.set(x, -.16, z);   // (à flot : la coque enfoncée de 16 cm, comme les pédalos de la base)
        pd.rotation.y = Math.atan2(-tz, tx) + Math.PI / 2 + (i % 2 ? .05 : -.04);
        waterMask(pd, 1.45, .8);
        group.add(pd);
      });
    }
  }

  // ---------------------------------------------------------------- le petit pont de bois du chemin de la rive est
  // (vue aérienne et coordonnées du propriétaire, 47°37'53.9"N 6°07'38.8"E ; orthophoto IGN) : juste avant la plage, le chemin
  // passe sur un bras d'eau qui relie l'étang de l'est au lac, par un pont de bois nord-sud de 17 m : tablier de planches
  // grises en travers, deux longerons, pieux dans l'eau, garde-corps de bois des deux côtés. Pièces fusionnées : deux maillages.
  {
    const S = [775.0, 332.5], E = [776.6, 349.5], L = Math.hypot(E[0] - S[0], E[1] - S[1]), ang = Math.atan2(E[1] - S[1], E[0] - S[0]);
    // (photo du propriétaire : pont neuf en mélèze clair, garde-corps pleins de lattes verticales serrées sous une lisse plate,
    // gros poteaux aux bouts, tablier un peu bombé)
    // Le tablier part du chemin au ras du sol à chaque bout et monte en pente douce (5° au plus) jusqu'à 60-75 cm au-dessus
    // de l'eau au milieu : y(u) = pente entre les deux bouts + bosse en sinus.
    const W = 2.4, gS = h(...S), gE = h(...E), bosse = Math.max(.35, .75 - (gS + gE) / 2);
    const yDeck = u => { const t = Math.min(1, Math.max(0, u / L)); return gS + (gE - gS) * t + .05 + bosse * Math.sin(Math.PI * t); };
    const bois = [], sombre = [];
    const bx = (arr, sx, sy, sz, x, y, z, ry = 0) => arr.push(new T.BoxGeometry(sx, sy, sz).rotateY(ry).translate(x, y, z));
    // (chaque pièce penchée comme la pente locale du tablier)
    const pente = u => Math.atan2(yDeck(u + .2) - yDeck(u - .2), .4);
    const bxp = (arr, sx, sy, sz, x, y, z) => arr.push(new T.BoxGeometry(sx, sy, sz).rotateZ(pente(x)).translate(x, y, z));
    for (let u = .1; u < L; u += .17) bx(bois, .15, .05, W, u, yDeck(u), 0);
    for (const v of [-.9, .9]) for (let u = 0; u < L; u += L / 10) bxp(sombre, L / 10 + .03, .22, .16, u + L / 20, yDeck(u + L / 20) - .14, v);
    for (let u = L / 4; u < L - .1; u += L / 4) for (const v of [-.95, .95]) sombre.push(new T.CylinderGeometry(.11, .11, 2.6, 6).translate(u, yDeck(u) - 1.4, v));
    for (const v of [-W / 2 + .06, W / 2 - .06]) {
      for (let u = .05; u < L; u += .1) bx(bois, .075, .92, .03, u, yDeck(u) + .52, v);                       // lattes serrées
      for (let u = 0; u < L; u += L / 14) {
        const m = u + L / 28;
        bxp(bois, L / 14 + .03, .05, .16, m, yDeck(m) + 1.0, v);                                              // lisse plate
        bxp(bois, L / 14 + .03, .1, .06, m, yDeck(m) + .1, v);                                                // lisse basse
      }
      for (const u of [0, L]) bx(bois, .18, 1.3, .18, u, yDeck(u) + .5, v);                                   // poteaux d'about
    }
    // le pont se marche : hauteur du tablier là où l'on est dessus (camera.js, avec les pontons)
    const ca = Math.cos(ang), sa = Math.sin(ang);
    // (plusieurs ouvrages marchables : le pont et les pontons de la plage ; data.pontAt les interroge tous)
    data.ponts = data.ponts || [];
    data.pontAt = (x, z) => { for (const f of data.ponts) { const y = f(x, z); if (y != null) return y; } return null; };
    data.ponts.push((x, z) => {
      const dx = x - S[0], dz = z - S[1], u = dx * ca + dz * sa, v = -dx * sa + dz * ca;
      return u > -.3 && u < L + .3 && Math.abs(v) < W / 2 - .15 ? yDeck(u) + .03 : null;
    });
    const g = new T.Group();
    g.add(new T.Mesh(mergeGeometries(bois), new T.MeshStandardMaterial({color: 0xc4895a, roughness: .85})));
    g.add(new T.Mesh(mergeGeometries(sombre), new T.MeshStandardMaterial({color: 0x4a4038, roughness: .9})));
    g.position.set(S[0], 0, S[1]);
    g.rotation.y = -ang;
    g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
    g.name = 'petit-pont';
    group.add(g);
    // le bras d'eau (creusé dans le relief par data.js, BRAS) : un ruban d'eau verte et calme au niveau du lac, de la rive
    // jusqu'au nord-est, un peu plus large que le lit pour mourir dans les berges
    const pts = [], idx = [];
    for (let i = 0; i < BRAS.length; i++) {
      const [x, z, w] = BRAS[i], [px, pz] = BRAS[Math.max(0, i - 1)], [nx, nz] = BRAS[Math.min(BRAS.length - 1, i + 1)];
      let tx = nx - px, tz = nz - pz; const l = Math.hypot(tx, tz); tx /= l; tz /= l;
      const hw = w / 2 + 1.2;
      // (3 cm sous le niveau du lac : là où le ruban passe sous le lac, à l'embouchure, c'est l'eau du lac qu'on voit)
      pts.push(x - tz * hw, -.03, z + tx * hw, x + tz * hw, -.03, z - tx * hw);
      if (i) idx.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pts, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    // (eau verte, à l'ombre des arbres : peu de reflet du ciel, comme sur les vues aériennes)
    const eau = new T.Mesh(geo, new T.MeshStandardMaterial({color: 0x1f2c18, roughness: .1, metalness: 0, envMapIntensity: .55, side: T.DoubleSide}));
    eau.receiveShadow = true; eau.name = 'bras-d-eau';
    group.add(eau);
  }

  // ---------------------------------------------------------------- aire de jeux pour enfants (rive est, derrière la plage)
  // D'après l'orthophoto IGN (demande du propriétaire) : une aire en sable clair bordée de rondins, entre la plage et le
  // parking ; une balançoire double (portique en A), une tour à toboggan, une pyramide de cordes, des jeux à ressort, un banc.
  function aireDeJeux({zone, balancoire, tour, pyramide, ressorts, banc, sols = [], fond = 0xd9c7a2}) {
    const y0 = zone.reduce((a, [x, z]) => a + h(x, z), 0) / zone.length + .03;
    const sableJ = new T.MeshStandardMaterial({color: fond, roughness: .95});
    // sable drapé sur le relief (carreaux de 50 cm dans le contour), bordure de rondins posée au sol
    {
      const xs = zone.map(p => p[0]), zs = zone.map(p => p[1]), pos = [], idx = [];
      for (let x = Math.min(...xs); x < Math.max(...xs); x += .5) for (let z = Math.min(...zs); z < Math.max(...zs); z += .5) {
        if (!inPoly(x + .25, z + .25, zone)) continue;
        const o = pos.length / 3;
        for (const [a, b] of [[0, 0], [.5, 0], [.5, .5], [0, .5]]) pos.push(x + a, h(x + a, z + b) + .04, z + b);
        idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const sol = new T.Mesh(g, sableJ); sol.receiveShadow = true; group.add(sol);
      const rondin = new T.MeshStandardMaterial({color: 0x7a5a3c, roughness: .9});
      for (let i = 0; i < zone.length; i++) {
        const [ax, az] = zone[i], [bx, bz] = zone[(i + 1) % zone.length], L = Math.hypot(bx - ax, bz - az);
        for (let d = 0; d < L; d += 1) { const t0 = d / L, t1 = Math.min(1, (d + 1) / L), x0 = ax + (bx - ax) * t0, z0 = az + (bz - az) * t0, x1 = ax + (bx - ax) * t1, z1 = az + (bz - az) * t1;
          const a = V(x0, h(x0, z0) + .1, z0), b = V(x1, h(x1, z1) + .1, z1), dd = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(.1, .1, dd.length() + .02, 6), rondin);
          m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), dd.normalize()); group.add(m); }
      }
    }
    const boisJ = new T.MeshStandardMaterial({color: 0x9a6b42, roughness: .85}), rougeJ = new T.MeshStandardMaterial({color: 0xd33a2c, roughness: .5});
    const jaune = new T.MeshStandardMaterial({color: 0xf2c21b, roughness: .5}), vertJ = new T.MeshStandardMaterial({color: 0x3fa34d, roughness: .5});
    const bleuJ = new T.MeshStandardMaterial({color: 0x2a6fc0, roughness: .5}), acierJ = new T.MeshStandardMaterial({color: 0x9aa3a8, roughness: .4, metalness: .7});
    const corde = new T.MeshStandardMaterial({color: 0xc9b48a, roughness: .9});
    const mk = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = m.receiveShadow = true; group.add(m); return m; };
    const poutre = (a, b, r, mat) => { const d = b.clone().sub(a), m = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 8), mat); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; group.add(m); return m; };
    // balançoire double
    {
      const [cx, cz] = balancoire, L = 2.4, H = 2.3;
      for (const e of [-1, 1]) for (const f of [-.75, .75]) poutre(V(cx + e * L / 2 + f * .25, y0, cz + f), V(cx + e * L / 2, y0 + H, cz), .07, boisJ);
      poutre(V(cx - L / 2 - .1, y0 + H, cz), V(cx + L / 2 + .1, y0 + H, cz), .08, boisJ);
      for (const [dx, mat] of [[-.55, rougeJ], [.55, bleuJ]]) {
        for (const g of [-.22, .22]) poutre(V(cx + dx + g, y0 + H, cz), V(cx + dx + g, y0 + .45, cz), .012, acierJ);
        mk(new T.BoxGeometry(.5, .05, .2), mat, cx + dx, y0 + .44, cz);
      }
    }
    // tour à toboggan : quatre poteaux, plate-forme à 1,5 m, toit en pointe, échelle, glissière jaune
    {
      const [cx, cz] = tour, P = 1.5;
      for (const [a, b] of [[-.7, -.7], [.7, -.7], [.7, .7], [-.7, .7]]) poutre(V(cx + a, y0, cz + b), V(cx + a, y0 + 3, cz + b), .07, boisJ);
      mk(new T.BoxGeometry(1.5, .08, 1.5), boisJ, cx, y0 + P, cz);
      mk(new T.ConeGeometry(1.15, .9, 4), rougeJ, cx, y0 + 3.4, cz, 0, Math.PI / 4, 0);
      for (const z2 of [-.72, .72]) mk(new T.BoxGeometry(1.4, .5, .05), vertJ, cx, y0 + P + .35, cz + z2);
      for (let k = 0; k < 5; k++) mk(new T.BoxGeometry(.55, .04, .04), boisJ, cx - .95, y0 + .3 * (k + 1), cz);
      poutre(V(cx - 1, y0, cz - .3), V(cx - .75, y0 + P, cz - .3), .03, boisJ); poutre(V(cx - 1, y0, cz + .3), V(cx - .75, y0 + P, cz + .3), .03, boisJ);
      const gl = mk(new T.BoxGeometry(.55, .06, 3), jaune, cx + 1.85, y0 + P / 2 + .05, cz);
      gl.rotation.set(Math.atan2(P, 2.7), Math.PI / 2, 0, 'YXZ');
      for (const e of [-.29, .29]) { const b2 = mk(new T.BoxGeometry(.05, .2, 3), jaune, cx + 1.85, y0 + P / 2 + .15, cz + e); b2.rotation.copy(gl.rotation); }
    }
    // pyramide de cordes
    {
      const [cx, cz] = pyramide, R = 2, H2 = 3.2, top = V(cx, y0 + H2, cz);
      poutre(V(cx, y0, cz), top, .06, acierJ);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; poutre(V(cx + Math.cos(a) * R, y0 + .05, cz + Math.sin(a) * R), top, .025, corde); }
      for (const t of [.3, .55, .8]) { const r = R * (1 - t), yy = y0 + H2 * t; const anneau = mk(new T.TorusGeometry(r, .02, 4, 6), corde, cx, yy, cz, Math.PI / 2, 0, 0); anneau.rotation.z = Math.PI / 6; }
    }
    // jeux à ressort et banc
    for (const [[x, z], mat] of ressorts.map((r, i) => [r, [rougeJ, vertJ, bleuJ][i % 3]])) {
      poutre(V(x, y0, z), V(x, y0 + .45, z), .06, acierJ);
      mk(new T.CapsuleGeometry(.18, .5, 4, 8), mat, x, y0 + .62, z, 0, 0, Math.PI / 2);
      mk(new T.SphereGeometry(.14, 10, 8), mat, x + .35, y0 + .85, z);
    }
    for (const [bx, bz] of banc) { mk(new T.BoxGeometry(1.8, .06, .4), boisJ, bx, y0 + .45, bz, 0, -.2, 0);
    for (const e of [-.75, .75]) mk(new T.BoxGeometry(.08, .45, .38), boisJ, bx + e * Math.cos(.2), y0 + .22, bz + e * Math.sin(.2), 0, -.2, 0); }
    // sols souples colorés (taches de l'orthophoto), posés sur le sable
    for (const [poly, c] of sols) { const m = flat(poly, Math.max(...poly.map(([x, z]) => h(x, z))) + .07, new T.MeshStandardMaterial({color: c, roughness: .9})); m.receiveShadow = true; group.add(m); }
  }
  // L'aire de jeux du sud du lac, entre la promenade et les immeubles (celle dont parle le propriétaire, près de la
  // pharmacie ; OpenStreetMap et orthophoto IGN) : un triangle bordé par la rue, sols souples rouge, bleu et vert.
  aireDeJeux({
    zone: [[-328.5, 321.5], [-311, 320], [-299, 327], [-297, 334], [-305, 345], [-316, 352], [-328, 352]], fond: 0xcfc6b4,
    sols: [[[[-327, 329.5], [-319.5, 328.5], [-318.5, 337], [-322, 340], [-327, 338.5]], 0xc4553a],
           [[[-326, 342.5], [-317, 341.5], [-314.5, 345.5], [-317.5, 349.5], [-325, 349]], 0x5d93c9],
           [[[-313, 337.5], [-310.5, 336.5], [-307.5, 338], [-307.5, 341.5], [-310, 343], [-313, 341.5]], 0x8fc77d]],
    balancoire: [-323, 333.5], tour: [-321.5, 345.5], pyramide: [-310.3, 339.8], ressorts: [[-311.5, 334.8], [-306, 331], [-303.5, 335]],
    banc: [[-318, 324.8], [-311, 327.4]],
  });
  // et celle de la rive est, derrière la plage (orthophoto)
  aireDeJeux({
    zone: [[733.1, 510.1], [750.2, 513.8], [748.9, 532.2], [723.1, 525.5], [723.1, 519.3]],
    balancoire: [726.5, 521.5], tour: [742.3, 516.8], pyramide: [745.5, 526.5], ressorts: [[738.9, 523], [736.5, 526.3], [740.8, 528.6]], banc: [[731, 512.6]],
  });

  // ---------------------------------------------------------------- pêcheurs
  const pecheurs = [];
  {
    // Rive sud, à la mise à l'eau de la Fédération de pêche (OSM) : deux pêcheurs sur la berge, un debout, un assis sur
    // un pliant ; plus au large, une barque verte de pêche (photo : barque à fond plat, moteur, deux pêcheurs assis).
    const canne = () => {
      const g = new T.Group();
      const brin = new T.Mesh(new T.CylinderGeometry(.006, .018, 3.6, 6), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .4})); brin.position.y = 1.8;
      const moulinet = new T.Mesh(new T.CylinderGeometry(.04, .04, .05, 10), new T.MeshStandardMaterial({color: 0x9a9fa3, metalness: .6, roughness: .4})); moulinet.position.set(0, .35, .05); moulinet.rotation.z = Math.PI / 2;
      g.add(brin, moulinet);
      const fil = new T.Mesh(new T.CylinderGeometry(.002, .002, 1, 3), new T.MeshBasicMaterial({color: 0xdddddd}));
      g.userData.fil = fil;
      return g;
    };
    // point de berge au bord de l'eau près de (x, z), et cap vers le large
    const berge = (x, z) => {
      let best = [x, z], d0 = 1e9;
      for (let a = 0; a < 24; a++) for (let r = 0; r < 25; r += 1) {
        const px = x + Math.cos(a / 24 * 6.283) * r, pz = z + Math.sin(a / 24 * 6.283) * r;
        if (h(px, pz) > .25 && h(px, pz) < .8) { const near = [0, 1, 2, 3].some(k => h(px + Math.cos(k * 1.57) * 2.5, pz + Math.sin(k * 1.57) * 2.5) < -.1); if (near && r < d0) { d0 = r; best = [px, pz]; } }
      }
      const gx = h(best[0] + 3, best[1]) - h(best[0] - 3, best[1]), gz = h(best[0], best[1] + 3) - h(best[0], best[1] - 3);
      return {x: best[0], z: best[1], vers: Math.atan2(-gx, -gz)};   // rotation y du modèle (+z) vers l'eau
    };
    const places = [berge(-122, 268), berge(-112, 272)];
    places.forEach((pl, i) => {
      const g = new T.Group(); g.position.set(pl.x, h(pl.x, pl.z), pl.z); g.rotation.y = pl.vers; group.add(g);
      const c = canne(); g.add(c, c.userData.fil);
      if (i === 1) { const pliant = new T.Mesh(new T.BoxGeometry(.45, .42, .4), new T.MeshStandardMaterial({color: 0x2e4a30, roughness: .8})); pliant.position.set(0, .21, -.1); g.add(pliant); }
      const seau = new T.Mesh(new T.CylinderGeometry(.16, .14, .3, 12), new T.MeshStandardMaterial({color: 0xd9d4c8, roughness: .6})); seau.position.set(.55, .15, -.3); g.add(seau);
      creerHeros(i ? 'arlen' : 'aventurier', {base: './personnages/', mouvements: i === 0}).then(H => {
        habiller(H, {cheveux: i ? '#7d7a76' : '#4a2f1b', haut: i ? '#3f5a3a' : '#5b4a2e', bas: '#2e3a2a'});
        g.add(H.groupe);
        pecheurs.push({H, g, c, debout: i === 0});
      }).catch(() => {});
    });
    // la barque, ancrée à 35 m du bord
    const pl = places[0], bx = pl.x + Math.sin(pl.vers) * 35, bz = pl.z + Math.cos(pl.vers) * 35;
    const barque = createDinghy({L: 3.6, B: .8, color: 0x4f5e3a, inner: 0x5d6b45, motor: true, plank: true, hump: false});
    const bg = new T.Group(); bg.add(barque); bg.position.set(bx, -.02, bz); bg.rotation.y = pl.vers + 1.2; group.add(bg);
    anim.push(t => { bg.position.y = -.02 + .03 * Math.sin(t * 1.3); bg.rotation.z = .02 * Math.sin(t * .9); });
    [[-.7, 'aventurier', '#c8302a'], [.55, 'arlen', '#e8602a']].forEach(([u, nom, gilet], i) => {
      const g = new T.Group(); g.position.set(u, .32, 0); g.rotation.y = i ? Math.PI : 0; barque.add(g);
      const c = canne(); g.add(c, c.userData.fil);
      creerHeros(nom, {base: './personnages/'}).then(H => {
        habiller(H, {cheveux: i ? '#141414' : '#8a6a3a', haut: gilet, bas: '#3d4a2a'});
        g.add(H.groupe); pecheurs.push({H, g, c, debout: false, barque: true});
      }).catch(() => {});
    });
  }

  // ---------------------------------------------------------------- du monde l'été (plage et Ludolac)
  // Photos du propriétaire : la plage pleine en juillet (allongés sur les serviettes, assis, baigneurs dans la zone de
  // baignade), les pelouses et les bassins du Ludolac. Les deux héros des Voyageurs du temps en maillot (tenue recolorée),
  // posés une fois pour toutes (allongés, assis en tailleur, debout) ; les baigneurs ont de l'eau jusqu'à la poitrine.
  // Visibles de juin à août, de 10 h à 19 h, par beau temps ; dessinés seulement à moins de 300 m.
  const gens = [];
  {
    const sable = OSM.plage, bassins = Object.values(BASSINS);
    const maillots = ['#d8342c', '#1f3fbf', '#111111', '#f2c418', '#2e9e5b', '#f28ab0', '#4a2a7a'];
    const peaux = ['#e9c4a8', '#c99877', '#8d5a3c'];
    const places = [];
    const tire = (cx, cz, rr, ok, n, kinds) => {
      for (let k = 0, m = 0; k < 600 && m < n; k++) {
        const x = cx + (rnd() - .5) * 2 * rr, z = cz + (rnd() - .5) * 2 * rr;
        if (!ok(x, z) || places.some(p => Math.hypot(p.x - x, p.z - z) < 2.2)) continue;
        places.push({x, z, kind: kinds[m % kinds.length]}); m++;
      }
    };
    const [px, pz] = centre(sable);
    tire(px, pz, 60, (x, z) => inPoly(x, z, sable) && h(x, z) > .15, low ? 6 : 18, ['allonge', 'assis', 'allonge', 'debout']);
    tire(px, pz, 70, (x, z) => inPoly(x, z, OSM.baignade) && h(x, z) < -.4 && h(x, z) > -1.4, low ? 3 : 7, ['nage']);
    for (const b of bassins) { const [bx, bz] = centre(b); tire(bx, bz, 30, (x, z) => inPoly(x, z, b), low ? 2 : 6, ['bassin']); }
    const [lx, lz] = centre(OSM.bassin2);
    tire(lx, lz, 45, (x, z) => !bassins.some(b => inPoly(x, z, b)) && !inPoly(x, z, OSM.ludolac) && h(x, z) > .5 && Math.hypot(x - lx, z - lz) > 18, low ? 3 : 12, ['allonge', 'assis', 'debout']);
    places.forEach((pl, i) => {
      const g = new T.Group(); g.visible = false; group.add(g);
      const y0 = pl.kind === 'nage' ? -1.15 : pl.kind === 'bassin' ? ludoSol - .2 - 1.05 : Math.hypot(pl.x - centre(OSM.bassin2)[0], pl.z - centre(OSM.bassin2)[1]) < 42 ? Math.max(h(pl.x, pl.z), ludoSol) : h(pl.x, pl.z);
      g.position.set(pl.x, y0, pl.z); g.rotation.y = rnd() * 6.28;
      if (pl.kind === 'allonge' || pl.kind === 'assis') {
        const serv = new T.Mesh(new T.PlaneGeometry(.9, 1.9), new T.MeshStandardMaterial({color: maillots[(i + 3) % maillots.length], roughness: .9}));
        serv.rotation.x = -Math.PI / 2; serv.position.set(0, .02, pl.kind === 'allonge' ? -1.35 : .1); g.add(serv);
      }
      creerHeros(i % 2 ? 'arlen' : 'aventurier', {base: './personnages/', mouvements: true, ombre: false}).then(H => {
        // en maillot : haut et bas de la couleur du maillot, ou torse « peau » pour les hommes
        const m = maillots[i % maillots.length], peau = peaux[i % peaux.length];
        // femmes (Arlen) : maillot en haut, jambes nues ; hommes : torse nu, short de bain
        habiller(H, {cheveux: ['#2a1c12', '#4a2f1b', '#c9a860', '#141414', null][i % 5], haut: i % 2 ? m : peau, bas: i % 2 ? peau : m});
        const q = H.groupe;
        H.allure(.016, 0);
        if (pl.kind === 'allonge') { q.rotation.x = -Math.PI / 2; q.position.set(0, .14, -.5); }
        if (pl.kind === 'assis') {
          H.asseoir({bassin: V(0, H.hanche.y * .14, 0), dos: new T.Euler(.15, 0, 0, 'YXZ'), tete: new T.Euler(-.1, 0, 0, 'YXZ'), jambes: 'tailleur',
            mainG: V(.25, H.hanche.y * .3, .3), mainD: V(-.25, H.hanche.y * .3, .3), poleG: V(1, -1, 0), poleD: V(-1, -1, 0), serre: .3});
        }
        g.add(q);
        gens.push({g, H, kind: pl.kind, ph: rnd() * 6});
      }).catch(() => {});
    });
  }

  // ---------------------------------------------------------------- rochers calcaires du bord (photo du héron)
  // Blocs de calcaire ocre clair, posés en petits amas au bord de l'eau sur la rive sud-ouest, avec des herbes et des
  // coquelicots entre eux.
  {
    const geos = [0, 1, 2].map(k => {
      const gg = new T.IcosahedronGeometry(1, 1), p = gg.attributes.position, r2 = seeded(70 + k);
      for (let i = 0; i < p.count; i++) { const v = V().fromBufferAttribute(p, i).multiplyScalar(.75 + .4 * r2()); v.y *= .55; v.x *= 1.3; p.setXYZ(i, v.x, v.y, v.z); }
      gg.computeVertexNormals(); return gg;
    });
    const calcaire = new T.MeshStandardMaterial({color: 0xcdb689, roughness: .95, flatShading: true});
    const coquelicot = new T.MeshStandardMaterial({color: 0xd2231d, roughness: .6, side: T.DoubleSide});
    const tige = new T.MeshStandardMaterial({color: 0x4f6b2a, roughness: .8});
    const berge = (x, z) => {
      for (let r = 0; r < 30; r += 1) for (let a = 0; a < 16; a++) {
        const px = x + Math.cos(a / 16 * 6.28) * r, pz = z + Math.sin(a / 16 * 6.28) * r;
        if (h(px, pz) > .1 && h(px, pz) < .6 && [0, 1, 2, 3].some(k => h(px + Math.cos(k * 1.57) * 2, pz + Math.sin(k * 1.57) * 2) < -.05)) return [px, pz];
      }
      return null;
    };
    for (const [x, z] of [[-470, 330], [-560, 250], [-230, 300], [-40, 310], [-760, -150]]) {
      const b = berge(x, z); if (!b) continue;
      for (let k = 0; k < 7; k++) {
        const px = b[0] + (rnd() - .5) * 5, pz = b[1] + (rnd() - .5) * 5, s2 = .35 + .6 * rnd();
        const m = new T.Mesh(geos[k % 3], calcaire);
        m.scale.setScalar(s2); m.position.set(px, Math.max(h(px, pz), -.3) + s2 * .2, pz); m.rotation.set(rnd() * .4, rnd() * 6.28, rnd() * .3);
        m.castShadow = m.receiveShadow = true; group.add(m);
      }
      for (let k = 0; k < (low ? 6 : 16); k++) {
        const px = b[0] + (rnd() - .5) * 7, pz = b[1] + (rnd() - .5) * 7; if (h(px, pz) < .1) continue;
        const ht = .35 + .3 * rnd();
        const st = new T.Mesh(new T.CylinderGeometry(.006, .008, ht, 4), tige); st.position.set(px, h(px, pz) + ht / 2, pz); group.add(st);
        const fl = new T.Mesh(new T.CircleGeometry(.045, 8), coquelicot); fl.position.set(px, h(px, pz) + ht, pz); fl.rotation.x = -Math.PI / 2 + .4; group.add(fl);
      }
    }
  }

  const e = new T.Euler(0, 0, 0, 'YXZ'), et = new T.Euler(0, 0, 0, 'YXZ');
  let t = 0;
  function update(dt, camera, weather) {
    t += dt;
    // l'été, de 10 h à 19 h, par beau temps : du monde
    const st = weather?.state, mois = st ? st.month : 6, heure = st ? st.hours : 15;
    const ete = mois >= 5 && mois <= 7 && heure > 10 && heure < 19 && !['pluie', 'neige', 'orage', 'brume', 'couvert', 'sombre'].includes(st?.sky);
    for (const p of gens) {
      const proche = camera && camera.position.distanceTo(p.g.position) < 300;
      p.g.visible = ete && proche;
      // les baigneurs bougent un peu (la tête dodeline, le corps tangue)
      if (p.g.visible && (p.kind === 'nage' || p.kind === 'bassin')) { p.g.position.y += Math.sin(t * 1.3 + p.ph) * .002; p.g.rotation.y += Math.sin(t * .3 + p.ph) * .002; }
    }
    for (const f of anim) f(t);
    for (const p of pecheurs) {
      const {H, c} = p;
      const pres = !camera || camera.position.distanceTo(p.g.getWorldPosition(V())) < 160;
      if (!pres) continue;
      const touche = Math.sin(t * .3 + (p.debout ? 0 : 2)) > .97;      // de temps en temps, il ferre
      if (p.debout) {
        H.allure(dt, 0);
        const m = H.ou('RightHand'), m2 = H.ou('LeftHand') || m;
        c.position.copy(m).lerp(m2, .4);
      } else {
        e.set(.18, 0, 0, 'YXZ'); et.set(-.15 + .05 * Math.sin(t * .4), .2 * Math.sin(t * .23), 0, 'YXZ');
        const hy = p.barque ? .05 : .32;
        H.asseoir({bassin: V(0, H.hanche.y * .52 + hy * 0, -.05), dos: e, tete: et, jambes: 'banc',
          mainG: V(.08, H.hanche.y * .52 + .25, .38), mainD: V(-.06, H.hanche.y * .52 + .3, .3),
          poleG: V(.7, -1, -.3), poleD: V(-.7, -1, -.3), paumeG: V(0, 1, 0), paumeD: V(0, 1, 0), serre: 1.2});
        c.position.set(0, H.hanche.y * .52 + .25, .35);
      }
      // la canne : vers le large, levée de 35° (55° quand il ferre)
      c.rotation.set(Math.PI / 2 - (touche ? .95 : .62), 0, 0);
      // le fil, du scion jusqu'à l'eau, 4 m devant
      const tip = V(0, 3.6, 0).applyEuler(c.rotation).add(c.position), eau = V(0, -p.g.position.y - (p.barque ? .3 : 0) + .02, tip.z + 3.5);
      const fil = c.userData.fil, d = eau.clone().sub(tip);
      fil.position.copy(tip).lerp(eau, .5); fil.scale.set(1, d.length(), 1); fil.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    }
  }
  return {group, update};
}
