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

  // ---------------------------------------------------------------- Ludolac : bassins
  {
    const eau = new T.MeshStandardMaterial({color: 0x34b9d8, roughness: .08, metalness: .1, emissive: 0x0a3a48, emissiveIntensity: .35});
    const margelle = new T.MeshStandardMaterial({color: 0xe8e2d2, roughness: .8});
    const ligne = new T.MeshStandardMaterial({color: 0xd23b2b, roughness: .5});
    for (const k of ['bassin1', 'bassin2', 'bassin3', 'bassin4']) {
      const poly = OSM[k], [cx, cz] = centre(poly), y = Math.max(...poly.map(([x, z]) => h(x, z)), h(cx, cz)) + .06;
      const w = flat(poly, y, eau, .25); w.name = k; group.add(w);
      group.add(edgeTube(poly, y + .05, .22, margelle));
      // lignes d'eau du bassin olympique (rectangle de 50 m)
      if (k === 'bassin1') {
        const [a, b, c, d] = poly;
        for (let i = 1; i < 8; i++) {
          const t = i / 8, p = V(a[0] + (d[0] - a[0]) * t, y + .03, a[1] + (d[1] - a[1]) * t), q = V(b[0] + (c[0] - b[0]) * t, y + .03, b[1] + (c[1] - b[1]) * t);
          const L = p.distanceTo(q), m = new T.Mesh(new T.CylinderGeometry(.06, .06, L, 6), ligne);
          m.position.copy(p).lerp(q, .5); m.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize());
          group.add(m);
        }
      }
    }
    // grille verte autour du parc aquatique (le long du chemin du bord du lac)
  }

  // ---------------------------------------------------------------- Ludolac : bâtiment rond à coupole
  {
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
    // passerelle de bois sur pilotis qui fait le tour (photo aérienne du propriétaire)
    const bois = new T.MeshStandardMaterial({color: 0x8a6a4a, roughness: .85});
    const pas = new T.Mesh(new T.RingGeometry(R + .4, R + 2.2, 48, 1, Math.PI * .1, Math.PI * 1.3), bois);
    pas.rotation.x = -Math.PI / 2; pas.position.y = 3.2;
    b.add(pas);
    for (let i = 0; i <= 14; i++) {
      const a = Math.PI * .1 + Math.PI * 1.3 * i / 14;
      const p = new T.Mesh(new T.CylinderGeometry(.09, .09, 3.2, 6), new T.MeshStandardMaterial({color: 0x3c6e8f, roughness: .5}));
      p.position.set(Math.cos(a) * (R + 2.1), 1.6, -Math.sin(a) * (R + 2.1)); b.add(p);
    }
    b.position.set(cx, y - .1, cz);
    b.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
    b.name = 'ludolac';
    group.add(b);
  }

  // ---------------------------------------------------------------- tour des toboggans et toboggans verts en hélice
  {
    const arr = centre(OSM.bassin4), [px, pz] = [arr[0] - 9, arr[1] - 5];
    const y0 = h(px, pz);
    const beton = new T.MeshStandardMaterial({color: 0xb7b3aa, roughness: .8});
    const vert = new T.MeshStandardMaterial({color: 0x3fae5a, roughness: .35});
    const tour = new T.Group();
    const fut = new T.Mesh(new T.CylinderGeometry(1.4, 1.6, 11, 8), beton); fut.position.y = 5.5;
    const plate = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, .3, 8), beton); plate.position.y = 11;
    const garde = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 1.1, 8, 1, true), new T.MeshStandardMaterial({color: 0x9aa5ad, roughness: .5, metalness: .4, side: T.DoubleSide, transparent: true, opacity: .7})); garde.position.y = 11.7;
    const toit = new T.Mesh(new T.ConeGeometry(3, 1.4, 8), new T.MeshStandardMaterial({color: 0x6e7479, roughness: .6})); toit.position.y = 13.8;
    for (let i = 0; i < 4; i++) { const p = new T.Mesh(new T.CylinderGeometry(.08, .08, 2, 6), beton); const a = i * Math.PI / 2 + .4; p.position.set(Math.cos(a) * 2.4, 12.2, Math.sin(a) * 2.4); tour.add(p); }
    tour.add(fut, plate, garde, toit);
    tour.position.set(px, y0, pz);
    group.add(tour);
    // deux toboggans : hélices qui descendent de la plate-forme jusqu'au bassin d'arrivée
    for (const [sens, r0, tours] of [[1, 5.5, 1.6], [-1, 7.5, 1.2]]) {
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const t = i / 80, a = sens * t * tours * Math.PI * 2;
        const r = r0 * (1 - .35 * t);
        const cx = px + (arr[0] - px) * t * t, cz = pz + (arr[1] - pz) * t * t;
        pts.push(V(cx + Math.cos(a) * r * (1 - t * .8), y0 + 10.6 * (1 - t) + .5, cz + Math.sin(a) * r * (1 - t * .8)));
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
    }
    // des pédalos amarrés le long du ponton de la plage, côté sud, nez vers le ponton (demande du propriétaire)
    {
      const [[ax, az], [bx, bz]] = OSM.ponton2, L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L;
      const couleurs = [0xf2c418, 0xc2185b, 0x2e9e5b, 0xf2f2ee];
      couleurs.slice(0, low ? 2 : 4).forEach((c, i) => {
        const d = 3 + i * 2.1, x = ax + tx * d - tz * 2.1, z = az + tz * d + tx * 2.1;
        if (h(x, z) > -.3) return;
        const pd = createPedalo({hull: c, hood: c === 0xf2f2ee ? 0xc8202c : 0xf2f2ee});
        pd.position.set(x, .02, z);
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
    data.pontAt = (x, z) => {
      const dx = x - S[0], dz = z - S[1], u = dx * ca + dz * sa, v = -dx * sa + dz * ca;
      return u > -.3 && u < L + .3 && Math.abs(v) < W / 2 - .15 ? yDeck(u) + .03 : null;
    };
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
    const sable = OSM.plage, bassins = ['bassin1', 'bassin2', 'bassin3'].map(k => OSM[k]);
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
    tire(px, pz, 60, (x, z) => inPoly(x, z, sable) && h(x, z) > .15, low ? 6 : 14, ['allonge', 'assis', 'allonge', 'debout']);
    tire(px, pz, 70, (x, z) => inPoly(x, z, OSM.baignade) && h(x, z) < -.4 && h(x, z) > -1.4, low ? 3 : 7, ['nage']);
    for (const b of bassins) { const [bx, bz] = centre(b); tire(bx, bz, 30, (x, z) => inPoly(x, z, b), low ? 2 : 5, ['bassin']); }
    const [lx, lz] = centre(OSM.bassin2);
    tire(lx, lz, 45, (x, z) => !bassins.some(b => inPoly(x, z, b)) && !inPoly(x, z, OSM.ludolac) && h(x, z) > .5 && Math.hypot(x - lx, z - lz) > 18, low ? 3 : 8, ['allonge', 'assis']);
    places.forEach((pl, i) => {
      const g = new T.Group(); g.visible = false; group.add(g);
      const y0 = pl.kind === 'nage' ? -1.15 : pl.kind === 'bassin' ? Math.max(...OSM.bassin1.map(([x, z]) => h(x, z))) + .06 - 1.25 : h(pl.x, pl.z);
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
