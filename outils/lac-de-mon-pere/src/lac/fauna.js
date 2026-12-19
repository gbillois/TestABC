// La faune du lac, d'après le cahier des charges du Refuge LPO du lac de Vesoul-Vaivre (LPO Franche-Comté,
// novembre 2008 ; docs/SOURCES.md). Tout est fait en code : formes, couleurs, vols (aucun modèle ni son téléchargé).
//
// Ce que dit le document et ce que le jeu en tire :
//  - « environ 260 espèces observées depuis 1992 » ; espèces les plus fréquentes aux points d'écoute de 2008 (100 %) :
//    gallinule poule-d'eau, héron cendré, étourneau, fauvette, pigeon ramier, pinson, mésange ; à 75 % : canard colvert,
//    merle, corneille noire, rossignol, pouillot ;
//  - les plus abondantes : héron cendré (62), hirondelle rustique (49), canard colvert (49), corneille noire (43),
//    martinet noir (41), étourneau (37) ;
//  - l'île aux oiseaux « sert de reposoir », avec « la colonie des hérons » (nids dans les arbres de l'île) ;
//  - nicheurs de la liste rouge régionale : milan noir (nicheur, migrateur), sterne pierregarin (nicheuse),
//    martin-pêcheur (nicheur, hivernant) ;
//  - « le cortège d'odonates est particulièrement riche avec 37 espèces recensées » (agrions, Aeshne isocèle).
// Les cygnes tuberculés (photo du propriétaire, 12 novembre 2021) reprennent les groupes calés sur la photo n° 1.
// Saisons d'après les calendriers habituels de ces espèces en Franche-Comté (dates de présence À vérifier).
// Depuis la demande « augmente de 4 crans la qualité des animaux » : les oiseaux vus de près (colverts, cygnes,
// poules d'eau, hérons) sont sculptés par champs de distance à leurs mesures de guide (fauna/especes.js, vérifiées par
// tools/banc-faune/mesures.mjs), avec plumes, irisation, ligne de flottaison et remous par pixel (fauna/matiere.js) ;
// deux niveaux de détail (de près : moins de 40 m). Têtes, cous et queues bougent : regards, toilette, barbotage,
// hochement de la poule d'eau, coup de bec du héron.
import * as T from 'three';
import {Champ} from './champ.js';
import {fromPhoto1} from './camera.js';
import {mallard, swan, moorhen, heronStanding, heronFlying, kiteFlying, smallFlyer, crowStanding} from './fauna/especes.js';
import {birdMaterial} from './fauna/matiere.js';
import {remousCygne} from './fauna/cygne.js';

function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const TAU = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const lin = hex => new T.Color(hex);   // les couleurs « #rrggbb » sont converties en linéaire par three.js

// ---------------------------------------------------------------------------------------------
// Construction des formes : des volumes simples assemblés, colorés par sommet (avec un léger moucheté).
// Repère d'un oiseau : x vers l'avant, y vers le haut, z vers sa gauche. Les ailes portent un poids
// (0 au corps, 1 au bout) qui sert au battement dans le nuanceur.
class Shape {
  constructor(seed = 1) { this.pos = []; this.nrm = []; this.col = []; this.flap = []; this.r = rng(seed); }
  add(geo, color, {mottle = .08, flap = null} = {}) {
    // normales lisses des volumes (sphères, cylindres, tubes) ; les ailes plates gardent une normale vers le haut
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position, nn = g.attributes.normal;
    const c = color instanceof T.Color ? color : lin(color);
    for (let i = 0; i < p.count; i++) {
      this.pos.push(p.getX(i), p.getY(i), p.getZ(i));
      this.nrm.push(nn.getX(i), nn.getY(i), nn.getZ(i));
      const k = 1 + (this.r() - .5) * 2 * mottle;
      this.col.push(c.r * k, c.g * k, c.b * k);
      this.flap.push(flap ? flap(p.getX(i), p.getY(i), p.getZ(i)) : 0);
    }
    return this;
  }
  ell(rx, ry, rz, x, y, z, color, o = {}) {
    const g = new T.SphereGeometry(1, o.seg || 10, o.seg2 || 7).scale(rx, ry, rz);
    if (o.rz) g.rotateZ(o.rz);
    if (o.ry) g.rotateY(o.ry);
    g.translate(x, y, z);
    return this.add(g, color, o);
  }
  // cylindre de a à b (rayons ra, rb)
  cyl(a, b, ra, rb, color, o = {}) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const g = new T.CylinderGeometry(rb, ra, L, o.seg || 6, 1, false).translate(0, L / 2, 0);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
    g.translate(A.x, A.y, A.z);
    return this.add(g, color, o);
  }
  tube(points, r, color, o = {}) {
    const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)));
    const g = new T.TubeGeometry(curve, o.n || 10, r, o.seg || 6);
    if (o.taper) {
      const p = g.attributes.position, n = (o.seg || 6) + 1;
      for (let i = 0; i < p.count; i++) {
        const t = Math.floor(i / n) / (o.n || 10), c = curve.getPointAt(Math.min(1, t)), k = o.taper(t);
        p.setXYZ(i, c.x + (p.getX(i) - c.x) * k, c.y + (p.getY(i) - c.y) * k, c.z + (p.getZ(i) - c.z) * k);
      }
    }
    return this.add(g, color, o);
  }
  // une aile plate : contour (x, z) pour l'aile gauche (z > 0), recopiée en miroir ; y = hauteur d'attache
  wing(outline, y, color, o = {}) {
    const span = Math.max(...outline.map(p => p[1]));
    for (const side of [1, -1]) {
      const pos = [];
      const c = outline.reduce((a, p) => [a[0] + p[0] / outline.length, a[1] + p[1] / outline.length], [0, 0]);
      for (let i = 0; i < outline.length; i++) {
        const p = outline[i], q = outline[(i + 1) % outline.length];
        pos.push(c[0], y, c[1] * side, p[0], y + (o.droop || 0) * p[1] / span, p[1] * side, q[0], y + (o.droop || 0) * q[1] / span, q[1] * side);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      this.add(g, color, {mottle: o.mottle ?? .05, flap: (x, yy, z) => Math.min(1, Math.abs(z) / span) * (o.flapScale ?? 1)});
    }
    return this;
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aFlap', new T.Float32BufferAttribute(this.flap, 1));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.nrm, 3));
    const n = this.flap.length;
    g.setAttribute('aFeat', new T.Float32BufferAttribute(new Float32Array(n * 4), 4));
    g.setAttribute('aRig', new T.Float32BufferAttribute(new Float32Array(n * 4).map((v, i) => (i % 4 === 2 ? 100 : 0)), 4));
    g.setAttribute('aPiv', new T.Float32BufferAttribute(new Float32Array(n * 3), 3));
    return g;
  }
}

// ---------------------------------------------------------------------------------------------
// Les espèces

// Les espèces sculptées sont dans fauna/especes.js (vues de près, et en vol). Restent ici les libellules (et les nids).
// sterne pierregarin : envergure 0,8 m, blanche, manteau gris perle, calotte noire, bec rouge, longue queue fourchue
const tern = () => smallFlyer({len: .34, span: .8, body: '#e8eaec', under: '#f4f4f2', wingCol: '#c6ccd4', wingTip: '#8a9098', tailFork: true, head: '#141414', bill: '#c8281c', billL: .035});
// martin-pêcheur : bleu dessus, roux dessous, long bec noir
const kingfisher = () => smallFlyer({len: .16, span: .25, body: '#1c8ac8', under: '#d8701c', wingCol: '#0e5a8a', head: '#1270a8', billL: .04});
// pigeon ramier : envergure 0,75 m, gris bleuté, barre blanche sur l'aile, bout des ailes sombre
const pigeon = () => smallFlyer({len: .4, span: .75, body: '#7a8090', under: '#9a8a90', wingCol: '#7a8090', wingTip: '#30343c', cover: '#f0f0f0', head: '#7a8090', bill: '#d8b0a0', billL: .02});
function damselfly(color, len, seed) {
  const s = new Shape(seed);
  s.cyl([.0, 0, 0], [-len * .75, 0, 0], len * .025, len * .02, color, {seg: 4, mottle: .1});
  s.ell(len * .12, len * .05, len * .05, len * .1, 0, 0, color);
  s.ell(len * .04, len * .05, len * .08, len * .22, 0, 0, '#1a2a3a');
  const w = [[len * .06, 0], [len * .07, len * .45], [len * .02, len * .5], [-len * .02, len * .45], [-len * .01, 0]];
  s.wing(w, len * .04, '#c8d4dc', {mottle: .02});
  s.wing(w.map(([x, z]) => [x - len * .1, z]), len * .04, '#c8d4dc', {mottle: .02});
  return s.geometry();
}

// ---------------------------------------------------------------------------------------------
function dayOfYear(month, day) { return Math.round((Date.UTC(2001, month, day) - Date.UTC(2001, 0, 1)) / 864e5); }
const between = (d, a, b) => d >= a && d <= b;

const DEG = Math.PI / 180;
export async function createFauna(data, water, {low, shoreAt} = {}) {
  const group = new T.Group();
  group.name = 'faune';
  const time = {value: 0};
  const mat = birdMaterial(time);
  const r = rng(2008);

  // Carte de l'eau à 4 m : distance au bord (m) pour chaque case d'eau, par une transformée de chanfrein.
  const L = data.levels.lake, cell = 4;
  const W = Math.ceil((L.x1 - L.x0) / cell), H = Math.ceil((L.z1 - L.z0) / cell);
  const dist = new Float32Array(W * H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = L.x0 + (i + .5) * cell, z = L.z0 + (j + .5) * cell;
    dist[i + j * W] = data.heightAt(x, z) < -.15 ? 1e6 : 0;
  }
  const a1 = cell, a2 = cell * Math.SQRT2;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const k = i + j * W; if (!dist[k]) continue;
    if (i > 0) dist[k] = Math.min(dist[k], dist[k - 1] + a1);
    if (j > 0) { dist[k] = Math.min(dist[k], dist[k - W] + a1); if (i > 0) dist[k] = Math.min(dist[k], dist[k - W - 1] + a2); if (i < W - 1) dist[k] = Math.min(dist[k], dist[k - W + 1] + a2); }
  }
  for (let j = H - 1; j >= 0; j--) for (let i = W - 1; i >= 0; i--) {
    const k = i + j * W; if (!dist[k]) continue;
    if (i < W - 1) dist[k] = Math.min(dist[k], dist[k + 1] + a1);
    if (j < H - 1) { dist[k] = Math.min(dist[k], dist[k + W] + a1); if (i < W - 1) dist[k] = Math.min(dist[k], dist[k + W + 1] + a2); if (i > 0) dist[k] = Math.min(dist[k], dist[k + W - 1] + a2); }
  }
  const waterDist = (x, z) => {
    const i = Math.floor((x - L.x0) / cell), j = Math.floor((z - L.z0) / cell);
    if (i < 0 || j < 0 || i >= W || j >= H) return 0;
    return dist[i + j * W];
  };
  const cellsIn = (dmin, dmax) => {
    const out = [];
    for (let k = 0; k < dist.length; k++) if (dist[k] >= dmin && dist[k] <= dmax) out.push(k);
    return out;
  };
  const cellXZ = k => [L.x0 + ((k % W) + .5) * cell, L.z0 + (Math.floor(k / W) + .5) * cell];
  // (distances de centre de case à centre de case : la première rangée d'eau est à 4 m)
  const shoreCells = cellsIn(4, 16), openCells = cellsIn(40, 1e5), edgeCells = cellsIn(3, 6), farCells = cellsIn(8, 200);
  const pick = (list, rr = r) => cellXZ(list[Math.floor(rr() * list.length)]);
  const waterY = (x, z) => (water ? water.heightAt(x, z) : 0);

  // Les maillages : un InstancedMesh par forme, avec son attribut d'animation.
  const m4 = new T.Matrix4(), q = new T.Quaternion(), qb = new T.Quaternion(), p = new T.Vector3(), sc = new T.Vector3(), up = new T.Vector3(0, 1, 0), fwd = new T.Vector3(1, 0, 0);
  const ZERO = new T.Matrix4().makeScale(0, 0, 0);
  // Un vol (ou une troupe) : l'état de chaque oiseau (matrice, battement, pose de la tête et de la queue) ; à chaque image,
  // les plus proches (moins de `lod` m, `cap` au plus) sont dessinés avec le modèle de près, les autres avec celui de loin.
  const champ = new Champ();
  const camPos = new T.Vector3(1e9, 0, 0);
  const regard=new T.Vector3(),attitude=new T.Euler(0,0,0,'ZXY');
  let focale=Infinity;
  // Celui qui dérange les oiseaux : le personnage (ou son bateau), pas la caméra, 3,6 m derrière lui (ou 11 m derrière le
  // bateau) ; rien en vue aérienne. Les oiseaux ne réagissent qu'une fois qu'il a bougé (les vues de référence restent
  // telles quelles).
  const gene = {x: 1e9, z: 0, actif: false, x0: null, z0: null};
  function instanced(geo, n, name) {
    const g = geo.clone();
    const anim = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4), pose = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    g.setAttribute('iAnim', anim); g.setAttribute('iPose', pose);
    const mesh = new T.InstancedMesh(g, mat, n);
    mesh.name = name; mesh.frustumCulled = false;
    for (let i = 0; i < n; i++) mesh.setMatrixAt(i, ZERO);
    group.add(mesh);
    return {mesh, anim, pose};
  }
  // far : au-delà (m), l'oiseau n'est plus dessiné. Un petit oiseau à 200 m tient dans un pixel : dessiné, il ferait
  // une poussière noire sur l'image (vérificateur, vue des roseaux) ; l'œil, lui, ne le distingue plus.
  function flock(geo, n, name, near = null, {lod = 40, cap = 6, far = Infinity} = {}) {
    const F = instanced(geo, n, name), N = near ? instanced(near, Math.min(cap, n), name + '-pres') : null;
    const M = new Float32Array(n * 16), vis = new Uint8Array(n), A = new Float32Array(n * 4), P = new Float32Array(n * 4);
    const tmp = new T.Matrix4();
    const simple=geo.userData.sansMasque;
    let portrait=true;
    function ajouter(lot,i,j) {
      lot.mesh.setMatrixAt(j,tmp.fromArray(M,i*16));
      const a=i*4;
      lot.anim.setXYZW(j,A[a],A[a+1],A[a+2],A[a+3]);
      lot.pose.setXYZW(j,P[a],P[a+1],P[a+2],P[a+3]);
    }
    function afficher(lot,nombre){
      lot.mesh.count=nombre;
      lot.mesh.visible=nombre>0;
      if(!nombre)return;
      lot.mesh.instanceMatrix.needsUpdate=true;
      lot.anim.needsUpdate=lot.pose.needsUpdate=true;
    }
    return {n, set(i, x, y, z, yaw, pitch = 0, roll = 0, s = 1) {
      q.setFromAxisAngle(up, yaw);
      if (pitch || roll) q.multiply(qb.setFromEuler(attitude.set(roll,0,pitch)));
      m4.compose(p.set(x, y, z), q, sc.set(s, s, s)).toArray(M, i * 16); vis[i] = 1;
    }, hide(i) { vis[i] = 0; }, flap(i, w, amp, ph, rest) { A[i * 4] = w; A[i * 4 + 1] = amp; A[i * 4 + 2] = ph; A[i * 4 + 3] = rest; },
    pose(i, yaw = 0, pitch = 0, tail = 0, bend = 0) { P[i*4+3]=bend; P[i * 4] = yaw; P[i * 4 + 1] = pitch; P[i * 4 + 2] = tail; },
    done() {
      // Les oiseaux visibles sont rangés en tête du tableau et seuls ceux-là sont dessinés (count) : les cachés ne
      // coûtent plus rien (avant, chacun gardait ses triangles, réduit à zéro).
      let k = 0, j = 0, distance=Infinity;
      const L2 = lod * lod, F2 = far * far;
      for (let i = 0; i < n; i++) {
        if (!vis[i]) continue;
        const dx = M[i * 16 + 12] - camPos.x, dy = M[i * 16 + 13] - camPos.y, dz = M[i * 16 + 14] - camPos.z;
        const d2=dx*dx+dy*dy+dz*dz;
        if (d2 > F2 || !champ.contient(dx,dz,2.4)) continue;
        if (N && k < N.mesh.instanceMatrix.count && d2 < L2) {
          ajouter(N,i,k++);
        } else {
          ajouter(F,i,j++);
          // Dans le lac, l'oiseau réfléchi se projette à l'ordonnée
          // opposée. Conserver la plus petite profondeur des deux vues.
          if(simple)distance=Math.min(distance,dx*regard.x+dz*regard.z-
            camPos.y*regard.y-Math.abs(M[i*16+13]*regard.y));
        }
      }
      if(simple&&j){
        // Le masque de 6 cm et les yeux restent dessinés dès qu'un seul
        // cygne du groupe les montre sur un pixel, y compris au zoom.
        // Le bec, le cou et les ailes ne changent jamais de géométrie.
        portrait=distance-2<focale*(portrait?.085:.067);
        F.mesh.geometry.setDrawRange(0,portrait?geo.index.count:simple);
      }
      afficher(F,j);
      if(N)afficher(N,k);
    }};
  }
  // Cap d'un oiseau : son x local suit la direction (dx, dz) ; yaw = rotation autour de y.
  const yawOf = (dx, dz) => Math.atan2(-dz, dx);

  // ---- Nageurs : cygnes, colverts, poules d'eau. Ils errent dans une bande de distance au bord.
  function swimmers(list, mesh, band, speed, opts = {}) {
    const cygne=opts.kind==='cygne';
    for (const b of list) { b.a = r() * TAU; b.v = speed * (.6 + .8 * r()); b.ph = r() * 100; }
    return dt => {
      list.forEach((b, i) => {
        const debutX=b.x,debutZ=b.z;
        // Poussée de chaque patte et glisse, déphasées d'un oiseau à l'autre.
        const cadence=(3.47+.41*Math.sin(b.ph))*time.value+b.ph;
        // Envol : un canard dérangé (promeneur ou bateau à moins de 9 m) s'enfuit en volant, monte à 9-15 m, file une
        // quinzaine de secondes, puis plane et se repose sur l'eau plus loin (demande du propriétaire).
        if (opts.fly && (!b.fix || gene.actif)) {
          const dx = b.x - gene.x, dz = b.z - gene.z;
          if (!b.vol && gene.actif && dx * dx + dz * dz < 81) {
            b.fix = null;   // (un oiseau posé pour une vue, une fois dérangé, vit sa vie)
            b.vol = {t: 0, y: 0, a: Math.atan2(dz, dx) + (r() - .5) * .6, h: 9 + 6 * r(), v: 8 + 3 * r()};
          }
          if (b.vol) {
            const f = b.vol; f.t += dt;
            // vire doucement ; au-dessus de la terre après 14 s, il cherche l'eau libre (vers le large)
            if (f.t > 14 && waterDist(b.x, b.z) < 6) { const gx = waterDist(b.x + 8, b.z) - waterDist(b.x - 8, b.z), gz = waterDist(b.x, b.z + 8) - waterDist(b.x, b.z - 8); f.a += Math.atan2(Math.sin(Math.atan2(gz, gx) - f.a), Math.cos(Math.atan2(gz, gx) - f.a)) * Math.min(1, dt * .8); }
            else f.a += Math.sin(f.t * .4 + b.ph) * dt * .15;
            const landing = f.t > 14 && waterDist(b.x, b.z) > 6;
            f.y += ((landing ? 0 : f.h) - f.y) * Math.min(1, dt * (landing ? .55 : .9));
            const v = landing ? Math.max(1.5, f.v * Math.min(1, f.y / 4)) : f.v * Math.min(1, .35 + f.t * .5);
            b.x += Math.cos(f.a) * v * dt; b.z += Math.sin(f.a) * v * dt;
            mesh.hide(i);
            opts.fly.set(i, b.x, waterY(b.x, b.z) + .15 + f.y, b.z, yawOf(Math.cos(f.a), Math.sin(f.a)), landing ? -.08 : Math.min(.35, .9 / (1 + f.t)), Math.sin(f.t * .4 + b.ph) * -.25, 1);
            opts.fly.flap(i, landing && f.y < 3 ? 6 : 17, landing && f.y < 3 ? .2 : .6, b.ph, landing ? .15 : 0);
            if (landing && f.y < .25) { b.vol = null; b.a = f.a; opts.fly.hide(i); }
            return;
          }
          opts.fly.hide(i);
        }
        // poule d'eau : nage saccadée (la tête va et vient)
        const jerk = cygne ? 1+.115*Math.sin(2*cadence) : opts.jerky ? .55 + .45 * Math.sin(time.value * 9 + b.ph) : 1;
        const pause = opts.pause ? (Math.sin(time.value * .05 + b.ph) > .3 ? .05 : 1) : 1;
        let velocity = b.v * jerk * pause;
        // Dérangé à pied ou en bateau (sans s'envoler) : le cygne s'éloigne en nageant, la poule d'eau file en battant
        // l'eau vers la rive, quelques secondes, puis reprend sa nage.
        if (opts.fuir && gene.actif) {
          const fx = b.x - gene.x, fz = b.z - gene.z;
          if (!b.fuite && fx * fx + fz * fz < opts.fuir.r ** 2) { b.fuite = {t: opts.fuir.t * (.8 + .4 * r())}; b.fix = null; }
        }
        if (b.fuite) {
          const f = b.fuite; f.t -= dt;
          const loin = Math.atan2(b.z - gene.z, b.x - gene.x);
          let da = loin - b.a; da = Math.atan2(Math.sin(da), Math.cos(da)); b.a += Math.sign(da) * Math.min(Math.abs(da), dt * 3.5);
          const v = opts.fuir.v * Math.min(1, f.t + .3);
          const nx = b.x + Math.cos(b.a) * v * dt, nz = b.z + Math.sin(b.a) * v * dt;
          if (waterDist(nx, nz) > .5) { b.x = nx; b.z = nz; } else b.a += dt * 4;
          velocity = v;
          if (f.t <= 0) b.fuite = null;
        } else if (b.fix && opts.kind === 'cygne') {
          // Boucle elliptique, avec le cap tangent à la trajectoire : pas de marche arrière.
          const f=b.fix,t=time.value*.083+(f.still?0:b.ph)-.00133*Math.cos(2*cadence);
          const along=f.drift*Math.sin(t), across=.31*f.drift*(1-Math.cos(t));
          b.x=f.x+Math.cos(f.a)*along-Math.sin(f.a)*across;
          b.z=f.z+Math.sin(f.a)*along+Math.cos(f.a)*across;
          b.a=f.a+Math.atan2(.31*Math.sin(t),Math.cos(t));
          velocity=.083*jerk*f.drift*Math.hypot(Math.cos(t),.31*Math.sin(t));
        } else if (b.fix) {
          // oiseau posé pour une vue : il glisse lentement d'avant en arrière sur son cap, sans quitter sa place
          const f = b.fix, u = Math.sin(time.value * .05 + b.ph) * f.drift;
          b.x = f.x + Math.cos(f.a) * u; b.z = f.z + Math.sin(f.a) * u; b.a = f.a;
        } else {
        const d = waterDist(b.x, b.z);
        // revenir dans la bande : on tourne vers le large ou vers le bord (gradient de la distance)
        const gx = waterDist(b.x + 6, b.z) - waterDist(b.x - 6, b.z), gz = waterDist(b.x, b.z + 6) - waterDist(b.x, b.z - 6);
        const want = d < band[0] ? Math.atan2(gz, gx) : d > band[1] ? Math.atan2(-gz, -gx) : null;
        if (want !== null && (gx || gz)) { let da = want - b.a; da = Math.atan2(Math.sin(da), Math.cos(da)); b.a += Math.sign(da) * Math.min(Math.abs(da), dt * .8); }
        else b.a += Math.sin(time.value * .07 + b.ph) * dt * .25;
        const nx = b.x + Math.cos(b.a) * b.v * dt * jerk * pause, nz = b.z + Math.sin(b.a) * b.v * dt * jerk * pause;
        if (waterDist(nx,nz)>.5) { b.x=nx; b.z=nz; }
        else b.a+=cygne?dt*1.35:Math.PI*.6;
        }
        // colvert qui barbote : la tête sous l'eau, la queue en l'air, quelques secondes
        let pitch = 0;
        const t = time.value;
        if (opts.dabble && !b.fix?.still) { const k = Math.sin(t * .21 + b.ph * 3); if (k > .93) pitch = -1.1 * Math.min(1, (k - .93) * 25); }
        // la tête : regards de côté (deux sinus lents), et selon l'espèce toilette, plongée du cou, hochement
        let hy = .35 * Math.sin(t * .23 + b.ph) + .25 * Math.sin(t * .61 + b.ph * 2.3), hp = 0, tail = 0;
        if (opts.kind === 'canard' && !pitch && !b.fix?.still) {
          const pr = Math.sin(t * .11 + b.ph * 5);                         // toilette : la tête se tourne vers le dos
          if (pr > .9) { const w = Math.min(1, (pr - .9) * 30); hy = mix(hy, 2.5 * Math.sign(Math.sin(b.ph)) + .15 * Math.sin(t * 7), w); hp = .55 * w; }
        }
        let bend=0, roulis=0, yEau=waterY(b.x,b.z);
        if(cygne) {
          const repos=.5+.5*Math.sin(b.ph*1.72+t*.22);
          const mange=b.fix?.still||b.fuite ? 0:T.MathUtils.smoothstep(Math.sin(t*.106+b.ph*4),.875,.987);
          // La tête se redresse avant la fuite. Ne pas couper un plongeon
          // en cours, même au moment où le bateau franchit le rayon d'alerte.
          b.plonge=mix(b.plonge??mange,mange,1-Math.exp(-dt*5.2));
          b.alerte=mix(b.alerte??0,b.fuite?1:0,1-Math.exp(-dt*3.1));
          const calme=1-b.alerte;
          const pose=b.fix?.still && b.fix.drift>3 ? .063 : .106+.847*repos;
          bend=mix(.041,pose,calme*(1-b.plonge));
          hp=.019*Math.sin(b.ph+t*1.6)+.041*repos+1.414*b.plonge;
          hy*=1-.76*b.plonge;
          hy+=.115*Math.sin(b.ph+t*1.28)*calme;
          tail=.24+.075*Math.sin(b.ph+t*1.73)+.71*b.alerte+.112*b.plonge;
          pitch=.0065*Math.sin(2*cadence)-.034*b.plonge;
          roulis=.009*Math.sin(cadence);
          // Poser le corps sur la pente des rides sous la poitrine et la
          // queue. La silhouette lointaine conserve la même oscillation.
          const pres=1-T.MathUtils.smoothstep(Math.hypot(camPos.x-b.x,camPos.z-b.z),24,47);
          if(pres>0){
            const dx=.283*Math.cos(b.a),dz=.283*Math.sin(b.a);
            const avant=waterY(b.x+dx,b.z+dz),arriere=waterY(b.x-dx,b.z-dz);
            yEau=mix(yEau,.5*(avant+arriere),.63*pres);
            pitch+=pres*T.MathUtils.clamp((avant-arriere)*1.25,-.124,.124);
          }
          // Suivre le déplacement réel plutôt que la consigne de vitesse.
          // L'onde continue de s'écarter quand les pattes s'arrêtent.
          if(dt>0 && b.vitesse!=null)velocity=Math.min(1.05,Math.hypot(b.x-debutX,b.z-debutZ)/dt);
          b.vitesse=mix(b.vitesse??velocity,velocity,1-Math.exp(-dt*3.8));
          velocity=b.vitesse;
          remousCygne(b,b.x-debutX,b.z-debutZ,dt);
        }
        if (opts.kind === 'poule') {
          const mv = jerk * pause;
          hp = .22 * Math.max(0, Math.sin(t * 9 + b.ph)) * (pause > .5 ? 1 : 0);      // la tête hoche à chaque poussée
          tail = .35 * Math.pow(Math.max(0, Math.sin(t * 4.5 + b.ph * 2)), 6) * (mv > .1 ? 1 : .4);   // la queue se relève
          hy *= .6;
        }
        const yaw = yawOf(Math.cos(b.a), Math.sin(b.a));
        mesh.set(i, b.x, yEau - (opts.sink || 0), b.z, yaw, pitch, roulis, b.s || 1);
        mesh.pose(i,hy,hp,tail,bend);
        water?.wake?.(b.x,b.z,b.a,opts.len || .45,velocity,b.ph,cygne ? b.remous : null);
      });
      mesh.done();
      opts.fly?.done();
    };
  }

  // Cygnes tuberculés : les groupes de la photo n° 1 (une dizaine, entre 700 et 850 m), plus le cygne de la photo
  // du 12 novembre 2021 (vue « cygne », à une trentaine de mètres dans l'axe), plus quelques couples ailleurs.
  const swanList = [];
  for (const [xf, count] of [[.12, 2], [.2, 3], [.29, 2], [.38, 3], [.46, 2], [.53, 2]]) {
    const [cx, cz] = fromPhoto1(xf, 700 + r() * 150);
    // fixés : la file de cygnes de la photo reste le long de la rive d'en face au lieu de se disperser
    for (let k = 0; k < count; k++) { const x = cx + (r() - .5) * 8, z = cz + (r() - .5) * 8; swanList.push({x, z, fix: {x, z, a: r() * TAU, drift: 2}}); }
  }
  // Oiseaux posés pour les vues (camera.js) : à un cap (0 = nord) et une distance (m) du photographe, nageant vers un cap.
  const at = (x, z, cap, d, vers, drift = 1.2, still = false) => {
    const c = cap * DEG, v = vers * DEG;
    return {x: x + Math.sin(c) * d, z: z - Math.cos(c) * d, fix: {x: x + Math.sin(c) * d, z: z - Math.cos(c) * d, a: Math.atan2(-Math.cos(v), Math.sin(v)), drift, still}};
  };
  // Le cygne de novembre nage de gauche à droite devant l'alignement LiDAR des peupliers.
  swanList.push(at(-732.9,-187.8,101.2,28.5,194,3.8,true));
  swanList.push(at(-732,-177,98,11.8,7,1.94,true));
  // Vue du ponton d'amarrage : deux cygnes au loin, à gauche (3 % de la largeur), devant la rive d'en face.
  swanList.push(at(-557.4, 261.1, 344, 120, 80, 1.5), at(-557.4, 261.1, 345.5, 124, 85, 1.5));
  for (let k = 0; k < 3; k++) {
    const [x,z]=pick(shoreCells), s=waterDist(x+3,z+2)>1.4?1:-1;
    swanList.push({x,z},{x:x+3*s,z:z+2*s});
  }
  const swans = flock(swan(0), swanList.length, 'cygnes', low ? null : swan(1), {cap: 4});
  const swanStep = swimmers(swanList, swans, [6, 400], .17, {kind: 'cygne', len: 1.05, sink: .039, fuir: {r: 8, v: .9, t: 9}});

  // Canards colverts : couples et petits groupes près des rives (mâles et femelles).
  const duckM = [], duckF = [];
  for (let g = 0; g < (low ? 8 : 16); g++) {
    const [x, z] = pick(shoreCells), n = 2 + Math.floor(r() * 4);
    for (let k = 0; k < n; k++) (k % 2 ? duckF : duckM).push({x: x + (r() - .5) * 6, z: z + (r() - .5) * 6});
  }
  // Vue « colvert » : un couple à 3,5 et 4,3 m du photographe accroupi au bord, de profil (ils longent la rive vers le sud).
  duckM.push(at(-730, -200.4, 97, 3.6, 195, .35, true));
  duckF.push(at(-730, -200.4, 106, 4.4, 192, .35, true));
  const ducksM = flock(mallard(true, 0), duckM.length, 'colverts', low ? null : mallard(true, 1), {far: 260}), ducksF = flock(mallard(false, 0), duckF.length, 'canes', low ? null : mallard(false, 1), {far: 260});
  // En vol (quand on s'approche à moins de 9 m, ils s'envolent) : mâle tête verte et corps gris, cane brune.
  const flyM = flock(smallFlyer({len: .58, span: .92, body: '#8d8b84', under: '#a39d90', wingCol: '#6c6a63', head: '#1d5a2f', bill: '#d9b53a', cover: '#2f4f9c'}), duckM.length, 'colverts-en-vol', null, {far: 600});
  const flyF = flock(smallFlyer({len: .56, span: .9, body: '#7a5f43', under: '#8f7556', wingCol: '#5f4a35', head: '#6e563d', bill: '#b4772f', cover: '#2f4f9c'}), duckF.length, 'canes-en-vol', null, {far: 600});
  const duckStepM = swimmers(duckM, ducksM, [4, 30], .25, {dabble: true, kind: 'canard', len: .44, fly: flyM});
  const duckStepF = swimmers(duckF, ducksF, [4, 30], .25, {dabble: true, kind: 'canard', len: .44, fly: flyF});

  // Gallinules poules-d'eau : tout près du bord (roselières, berges), nage saccadée.
  const hens = [];
  for (let k = 0; k < (low ? 8 : 18); k++) { const [x, z] = pick(edgeCells); hens.push({x, z}); }
  const henMesh = flock(moorhen(0), hens.length, 'poules-d-eau', low ? null : moorhen(1), {cap: 4, far: 200});
  const henStep = swimmers(hens, henMesh, [3, 9], .3, {jerky: true, pause: true, kind: 'poule', len: .27, fuir: {r: 9, v: 2.4, t: 3.5}});

  // ---- Hérons cendrés : colonie sur l'île aux oiseaux (perchés sur les arbres, nids), pêcheurs à l'affût au bord
  // de l'eau, et quelques-uns en vol lent entre l'île et les rives.
  const island = data.meta.lake.islands[0] || [];
  const inPoly = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  const ic = island.reduce((a, [x, z]) => [a[0] + x / island.length, a[1] + z / island.length], [0, 0]);
  const perches = [];
  try {
    const trees = await (await fetch(data.url('trees.json'))).json();
    for (const [x, z, h, rad] of trees) if (island.length && inPoly(x, z, island)) {
      const a = r() * TAU, g = data.heightAt(x, z);
      perches.push({x: x + Math.cos(a) * rad * .45, y: g + h * .9, z: z + Math.sin(a) * rad * .45});
    }
  } catch (e) { /* pas d'arbres : les hérons restent au bord */ }
  if (!perches.length && island.length) for (let k = 0; k < 6; k++) perches.push({x: ic[0] + (r() - .5) * 30, y: 6, z: ic[1] + (r() - .5) * 10});
  // nids : plates-formes de branchages sous les perchoirs
  const nestGeo = new Shape(21).add(new T.CylinderGeometry(.45, .3, .22, 9).translate(0, -.1, 0), '#3a2c1e', {mottle: .3}).geometry();
  const nests = flock(nestGeo, Math.min(perches.length, 14), 'nids');
  perches.slice(0, 14).forEach((pp, i) => nests.set(i, pp.x, pp.y - .15, pp.z, r() * TAU));
  nests.done();
  const fishSpots = [];
  for (let k = 0; k < 40; k++) { const [x, z] = pick(edgeCells); fishSpots.push({x, z}); }
  const herons = [];
  const nh = low ? 10 : 18;
  for (let k = 0; k < nh; k++) {
    const perched = k < Math.min(8, perches.length);
    const spot = perched ? perches[k] : fishSpots[k % fishSpots.length];
    herons.push({mode: 'stand', at: {...spot, y: perched ? spot.y : null}, yaw: r() * TAU, wait: 10 + r() * 120, perched, ph: r() * 100});
  }
  const heronStand = flock(heronStanding(0), nh, 'herons', low ? null : heronStanding(1), {cap: 3}), heronFly = flock(heronFlying(), nh, 'herons-en-vol', null, {far: 450});
  function heronStep(dt, active) {
    herons.forEach((h, i) => {
      if (h.mode === 'stand') {
        h.wait -= dt;
        const y = h.at.y ?? waterY(h.at.x, h.at.z) - .25;
        // à l'affût : immobile, la tête suit lentement, parfois le cou se détend d'un coup (coup de bec)
        const sk = Math.sin(time.value * .3 + h.ph), strike = sk > .97 ? Math.min(1, (sk - .97) * 60) : 0;
        heronStand.set(i, h.at.x, y, h.at.z, h.yaw);
        heronStand.pose(i, .3 * Math.sin(time.value * .09 + h.ph), .15 + 1.0 * strike, 0);
        heronFly.hide(i);
        // un héron pêcheur au bord s'envole quand on approche à moins de 15 m (ceux de l'île, perchés, restent)
        const dg = !h.perched && gene.actif && Math.hypot(h.at.x - gene.x, h.at.z - gene.z) < 15;
        if (dg || h.wait < 0 && active) {
          // départ : de l'île vers un poste de pêche, ou l'inverse
          let to = h.perched ? fishSpots[Math.floor(r() * fishSpots.length)] : perches.length ? perches[Math.floor(r() * perches.length)] : fishSpots[0];
          // (dérangé : il va vers l'île, ou un poste de pêche loin de nous)
          if (dg && !perches.length) to = fishSpots.reduce((a, s) => Math.hypot(s.x - gene.x, s.z - gene.z) > Math.hypot(a.x - gene.x, a.z - gene.z) ? s : a);
          const from = {x: h.at.x, y, z: h.at.z}, ty = to.y ?? waterY(to.x, to.z) - .25;
          const d = Math.hypot(to.x - from.x, to.z - from.z);
          h.mode = 'fly'; h.from = from; h.to = {x: to.x, y: ty, z: to.z}; h.t = 0; h.dur = Math.max(6, d / 8.5); h.top = Math.min(35, 8 + d * .06);
          h.perched = to.y != null;
          heronFly.flap(i, 13.5, .55, h.ph, .05);
        } else if (h.wait < 0) h.wait = 30;
      } else {
        h.t += dt / h.dur;
        const t = Math.min(1, h.t), f = h.from, to = h.to;
        const x = f.x + (to.x - f.x) * t, z = f.z + (to.z - f.z) * t;
        const y = f.y + (to.y - f.y) * t + h.top * 4 * t * (1 - t) + 1.2;
        const yaw = yawOf(to.x - f.x, to.z - f.z);
        heronFly.set(i, x, y, z, yaw, (1 - 2 * t) * .12);
        heronStand.hide(i);
        if (t >= 1) { h.mode = 'stand'; h.at = to; h.yaw = yaw; h.wait = 60 + r() * 240; }
      }
    });
    heronStand.done(); heronFly.done();
  }

  // ---- Oiseaux en l'air autour de l'observateur : hirondelles rustiques (au ras de l'eau), martinets noirs (haut),
  // milans noirs (cercles lents très haut), sternes pierregarins (vol sur place et plongeons), martin-pêcheur (éclair bleu
  // le long de la rive), corneilles et pigeons ramiers, bande d'étourneaux.
  const swallowGeo = smallFlyer({len: .18, span: .33, body: '#101a3a', under: '#e2d2b8', wingCol: '#0c1228', tailFork: true, head: '#6a2a1a'});
  const swiftGeo = smallFlyer({len: .17, span: .42, body: '#1c1814', under: '#2a241e', wingCol: '#16120e', tailFork: false, sickle: true});
  const starlingGeo = smallFlyer({len: .2, span: .38, body: '#16181a', under: '#202224', wingCol: '#1a1c20', tailFork: false});
  const crowFlyGeo = smallFlyer({len: .46, span: .95, body: '#121316', under: '#16171a', wingCol: '#101114', tailFork: false});
  const NS = low ? 12 : 26, NW = low ? 10 : 22, NST = low ? 20 : 50;
  const swallows = flock(swallowGeo, NS, 'hirondelles', null, {far: 140}), swifts = flock(swiftGeo, NW, 'martinets', null, {far: 160});
  const kites = flock(kiteFlying(), 2, 'milans', null, {far: 350}), terns = flock(tern(), 3, 'sternes', null, {far: 220}), kf = flock(kingfisher(), 1, 'martin-pecheur', null, {far: 80});
  const crowsUp = flock(crowFlyGeo, 6, 'corneilles-envol', null, {far: 260});
  const crows = flock(crowStanding(), 6, 'corneilles', null, {far: 160}), crowsFly = flock(crowFlyGeo, 3, 'corneilles-en-vol', null, {far: 220}), pigeons = flock(pigeon(), 3, 'pigeons', null, {far: 160});
  const starlings = flock(starlingGeo, NST, 'etourneaux', null, {far: 260});
  const dragon = [flock(damselfly('#2a6ad8', .035, 41), 10, 'agrions'), flock(damselfly('#8a6a3a', .07, 42), 4, 'aeschnes')];
  const fly = (n, w0) => Array.from({length: n}, () => ({p: [r() * TAU, r() * TAU, r() * TAU, r() * TAU], w: w0 * (.7 + .6 * r()), k: r()}));
  const swA = fly(NS, .35), swfA = fly(NW, .25), stA = fly(NST, 1);
  const kiteA = [{c: [0, 0], R: 90, w: .05, ph: 0, h: 110}, {c: [0, 0], R: 70, w: -.065, ph: 2, h: 150}];
  const ternA = [0, 1, 2].map(k => ({ph: r() * TAU, c: pick(openCells), R: 40 + 30 * r()}));
  const anchor = {swallow: null, crow: [], last: new T.Vector3(1e9, 0, 0)};
  const prev = new Map();

  function nearestWater(cx, cz, list) {
    let best = null, bd = 1e12;
    for (let s = 0; s < 500; s++) { const [x, z] = cellXZ(list[Math.floor(r() * list.length)]); const d = (x - cx) ** 2 + (z - cz) ** 2; if (d < bd) { bd = d; best = [x, z]; } }
    return best;
  }
  function reanchor(cam) {
    anchor.last.copy(cam.position);
    anchor.swallow = nearestWater(cam.position.x, cam.position.z, farCells.length ? farCells : openCells);
    // corneilles : sur l'herbe, entre 25 et 120 m, hors de l'eau et loin du bord
    anchor.crow = [];
    for (let s = 0; s < 200 && anchor.crow.length < 6; s++) {
      const a = r() * TAU, d = 25 + r() * 95, x = cam.position.x + Math.cos(a) * d, z = cam.position.z + Math.sin(a) * d;
      const y = data.heightAt(x, z);
      if (y > .5 && y < 8 && (!shoreAt || shoreAt(x, z) > 8) &&
          !data.surDalle(x,z,.65) && !data.inBuilding(x,z) && !data.surRoute(x,z) && !data.surChemin(x,z,.63))
        anchor.crow.push({x, y, z, yaw: r() * TAU, ph: r() * 50});
    }
    // martin-pêcheur et libellules : le bord d'eau le plus proche
    anchor.edge = nearestWater(cam.position.x, cam.position.z, edgeCells);
  }
  // position d'un oiseau qui tourne autour d'un point : somme de cercles de fréquences différentes
  function orbit(o, t, R, h0, hA) {
    const [a, b, c, d] = o.p, w = o.w;
    return [R * (Math.sin(w * t + a) * .7 + .3 * Math.sin(2.3 * w * t + b)),
      h0 + hA * (.5 + .5 * Math.sin(1.7 * w * t + c)),
      R * (Math.cos(w * t + a) * .7 + .3 * Math.sin(1.9 * w * t + d))];
  }
  let pasVol=0;
  function moveFlyer(mesh, i, key, x, y, z, roll = 0) {
    const pv = prev.get(key);
    if (pv) {
      const dx = x - pv[0], dz = z - pv[2], dy = y - pv[1], hz = Math.hypot(dx, dz);
      const yaw = hz > 1e-5 ? yawOf(dx, dz) : pv[3];
      // Le virage dépend de la vitesse angulaire en rad/s. À 25 Hz un
      // oiseau ne doit pas se coucher deux fois plus qu'à 50 Hz.
      const dyaw=yaw-pv[3],delta=Math.atan2(Math.sin(dyaw),Math.cos(dyaw));
      const continu=pasVol>0 && hz<Math.max(1.7,40*pasVol) && pv[5];
      const cible=continu?Math.atan2(hz*delta,9.81*pasVol*pasVol):0;
      const bank=pv[4]+(Math.max(-.91,Math.min(.91,cible))-pv[4])*-Math.expm1(-pasVol*9);
      mesh.set(i,x,y,z,yaw,Math.atan2(dy,hz+1e-4)*.8,-bank-roll);
      pv[0]=x;pv[1]=y;pv[2]=z;pv[3]=yaw;pv[4]=bank;pv[5]=true;
    } else { prev.set(key,[x,y,z,0,0,false]); mesh.set(i,x,y,z,0); }
  }

  function airStep(dt, t, cam, doy, day) {
    pasVol=dt;
    if (cam && cam.position.distanceTo(anchor.last) > 150) reanchor(cam);
    const cx = cam ? cam.position.x : 0, cz = cam ? cam.position.z : 0;
    // Hirondelles rustiques : avril à septembre, de jour, chasse au ras de l'eau
    const swOn = day && between(doy, 100, 265) && anchor.swallow;
    for (let i = 0; i < NS; i++) {
      if (!swOn) { swallows.hide(i); continue; }
      const o = swA[i], [x, y, z] = orbit(o, t, 70 + 40 * o.k, .6, 3);
      const u=anchor.swallow[0]+x,v=anchor.swallow[1]+z;
      moveFlyer(swallows, i, 'sw' + i, u, Math.max(waterY(u,v)+y,data.heightAt(u,v)+.96), v);
      swallows.flap(i, 55, .038+.71*T.MathUtils.smoothstep(Math.sin(t*1.3+o.p[0]),-.53,-.07), o.p[1], 0);
    }
    swallows.done();
    // Martinets noirs : début mai à début août, plus haut, en bandes
    const swfOn = day && between(doy, 120, 218);
    for (let i = 0; i < NW; i++) {
      if (!swfOn) { swifts.hide(i); continue; }
      const o = swfA[i], [x, y, z] = orbit(o, t, 160, 25, 60);
      moveFlyer(swifts, i, 'sf' + i, cx + x, y + 5, cz + z);
      swifts.flap(i, 48, .028+.52*T.MathUtils.smoothstep(Math.sin(t*.9+o.p[2]),-.23,.23), o.p[1], 0);
    }
    swifts.done();
    // Milans noirs : mars à août, deux qui spiralent haut au-dessus du lac
    const kOn = day && between(doy, 70, 232);
    kiteA.forEach((k, i) => {
      if (!kOn) { kites.hide(i); return; }
      const a = k.ph + k.w * t, x = 150 + Math.cos(a) * k.R + 200 * Math.sin(t * .004 + i), z = -100 + Math.sin(a) * k.R;
      moveFlyer(kites, i, 'k' + i, x, k.h + 10 * Math.sin(t * .03 + i), z, 0);
      kites.flap(i, 3, .04+.4*T.MathUtils.smoothstep(Math.sin(t*.07+i*3),.95,.99), i, -.06);
    });
    kites.done();
    // Sternes pierregarins : mai à mi-août, vol au-dessus de l'eau libre, vol sur place puis plongeon
    const tOn = day && between(doy, 122, 228);
    ternA.forEach((o, i) => {
      if (!tOn) { terns.hide(i); return; }
      const cyc = (t * .05 + o.ph) % 1;
      const a = o.ph + t * .12, bx = o.c[0] + Math.cos(a) * o.R, bz = o.c[1] + Math.sin(a * 1.3) * o.R;
      let y = 7 + 2 * Math.sin(t * .5 + i);
      let ampl = .6;
      if (cyc > .8 && cyc < .9) { ampl = .8; }                                       // vol sur place
      if (cyc >= .9) { const u = (cyc - .9) / .1; y = 7 * (1 - Math.sin(u * Math.PI)) + .1; ampl = .1; }   // plongeon
      moveFlyer(terns, i, 't' + i, bx, Math.max(waterY(bx,bz)+y,data.heightAt(bx,bz)+.64), bz);
      terns.flap(i, 20, ampl, o.ph, .1);
    });
    terns.done();
    // Martin-pêcheur : toute l'année, rare : un passage rapide le long de la rive toutes les une à deux minutes
    const cycle = (t % 97) / 97;
    if (day && anchor.edge && cycle < .06) {
      const u = cycle / .06, a = 1.1, x = anchor.edge[0] + Math.cos(a) * (u - .5) * 80, z = anchor.edge[1] + Math.sin(a) * (u - .5) * 80;
      moveFlyer(kf, 0, 'kf', x, Math.max(waterY(x,z)+.9,data.heightAt(x,z)+.89), z);
      kf.flap(0, 70, .7, 0, 0);
    } else kf.hide(0);
    kf.done();
    // Corneilles noires sur l'herbe (elles picorent) et deux en vol ; pigeons ramiers d'un bosquet à l'autre
    for (let i = 0; i < 6; i++) {
      const c = anchor.crow[i];
      if (!day || !c || c.parti) { crows.hide(i); crowsUp.hide(i); continue; }
      // Dérangée à moins de 10 m (personnage, vélo ou bateau) : elle s'envole en croassant d'aile, monte à 10-14 m, file à
      // l'opposé, puis se repose dans l'herbe 40 à 70 m plus loin (ou disparaît si elle n'y trouve pas de place).
      if (!c.vol && gene.actif && Math.hypot(c.x - gene.x, c.z - gene.z) < 10)
        c.vol = {t: 0, y: 0, a: Math.atan2(c.z - gene.z, c.x - gene.x) + (r() - .5) * .8, h: 10 + 4 * r(), d: 40 + 30 * r(), parcouru: 0};
      if (c.vol) {
        const f = c.vol; f.t += dt;
        const pose = f.parcouru > f.d;
        const sol = data.heightAt(c.x, c.z);
        f.y += ((pose ? 0 : f.h) - f.y) * Math.min(1, dt * (pose ? 1.1 : 1.4));
        const v = pose ? Math.max(1.2, 9 * Math.min(1, f.y / 5)) : 9 * Math.min(1, .3 + f.t * .8);
        c.x += Math.cos(f.a) * v * dt; c.z += Math.sin(f.a) * v * dt; f.parcouru += v * dt;
        crows.hide(i);
        moveFlyer(crowsUp, i, 'cu' + i, c.x, Math.max(sol, 0) + .1 + f.y, c.z);
        crowsUp.flap(i, pose && f.y < 2 ? 8 : 16, pose && f.y < 2 ? .25 : .6, c.ph, pose ? .1 : 0);
        if (pose && f.y < .2) {
          const ok = sol > .5 && sol < 8 && (!shoreAt || shoreAt(c.x, c.z) > 8) && !data.surDalle(c.x, c.z, .65) && !data.inBuilding(c.x, c.z) && !data.surRoute(c.x, c.z) && !data.surChemin(c.x, c.z, .63);
          if (ok) { c.vol = null; c.yaw = f.a; prev.delete('cu' + i); crowsUp.hide(i); }
          else if (f.parcouru > f.d + 60) { c.parti = true; crowsUp.hide(i); }
          else f.d = f.parcouru + 12;   // pas de place ici : encore un peu plus loin
        }
        continue;
      }
      crowsUp.hide(i);
      if(Math.sin(t*.4+c.ph)>.5){
        const x=c.x+Math.cos(c.yaw)*.15*dt,z=c.z+Math.sin(c.yaw)*.15*dt;
        // (elle picore dans l'herbe : demi-tour devant une dalle, l'eau, un bâtiment, la route ou le chemin)
        if(data.surDalle(x,z,.65)||data.heightAt(x,z)<.06||data.inBuilding(x,z)||data.surRoute(x,z)||data.surChemin(x,z,.63))c.yaw+=Math.PI;
        else {c.x=x;c.z=z;}
      }
      c.yaw += Math.sin(t * .2 + c.ph) * dt * .4;
      crows.set(i, c.x, data.heightAt(c.x, c.z), c.z, yawOf(Math.cos(c.yaw), Math.sin(c.yaw)), Math.sin(t * 2.1 + c.ph) > .6 ? -.6 : 0);
    }
    crows.done(); crowsUp.done();
    for (let i = 0; i < 3; i++) {
      if (!day) { crowsFly.hide(i); pigeons.hide(i); continue; }
      const o = {p: [i, i * 2, i * 3, i * 4], w: .02 + .01 * i};
      const [x, y, z] = orbit(o, t, 260, 18, 25);
      moveFlyer(crowsFly, i, 'cf' + i, cx + x, data.heightAt(cx + x, cz + z) + y, cz + z);
      crowsFly.flap(i, 18, .5, i, 0);
      const [x2, y2, z2] = orbit({p: [i + 5, i, i + 1, i + 2], w: .03 + .01 * i}, t, 220, 14, 20);
      moveFlyer(pigeons, i, 'pg' + i, cx - x2, data.heightAt(cx - x2, cz + z2) + y2, cz + z2);
      pigeons.flap(i, 24, .03+.57*T.MathUtils.smoothstep(Math.sin(t*.8+i),-.71,-.29), i, .05);
    }
    crowsFly.done(); pigeons.done();
    // Étourneaux : en bande de septembre à mars, un passage de temps en temps (vol groupé qui ondule)
    const stOn = day && (doy > 250 || doy < 80), sc2 = (t % 180) / 180;
    for (let i = 0; i < NST; i++) {
      if (!stOn || sc2 > .3) { starlings.hide(i); continue; }
      const u = sc2 / .3, o = stA[i];
      const bx = cx - 400 + 800 * u, bz = cz - 150 + 60 * Math.sin(u * 6), by = 40 + 10 * Math.sin(u * 9);
      const x = bx + 14 * Math.sin(o.p[0] + t * .9) + 6 * Math.sin(o.p[1] + t * 2.1), y = by + 6 * Math.sin(o.p[2] + t * 1.3), z = bz + 14 * Math.cos(o.p[3] + t * .8);
      moveFlyer(starlings, i, 'st' + i, x, y, z);
      starlings.flap(i, 40, .6, o.p[0], 0);
    }
    starlings.done();
    // Libellules et agrions : de mai à septembre, de jour, sur les quelques mètres du bord le plus proche
    const odOn = day && between(doy, 125, 265) && anchor.edge && cam;
    dragon.forEach((mesh, kind) => {
      for (let i = 0; i < mesh.n; i++) {
        if (!odOn) { mesh.hide(i); continue; }
        // près de l'observateur seulement : on les place entre lui et le bord, à moins de 25 m
        const seed = i * 7.1 + kind * 3.3;
        const hop = Math.floor(t / (1.5 + (i % 3)) + seed);
        const hr = rng(hop * 31 + i);
        const bx = cx + (anchor.edge[0] - cx) * Math.min(1, 18 / Math.max(1, Math.hypot(anchor.edge[0] - cx, anchor.edge[1] - cz)));
        const bz = cz + (anchor.edge[1] - cz) * Math.min(1, 18 / Math.max(1, Math.hypot(anchor.edge[0] - cx, anchor.edge[1] - cz)));
        const x = bx + (hr() - .5) * 14 + .05 * Math.sin(t * 7 + seed), z = bz + (hr() - .5) * 14 + .05 * Math.cos(t * 6 + seed);
        const ground = Math.max(waterY(x, z), data.heightAt(x, z));
        mesh.set(i, x, ground + .3 + hr() * .7 + .03 * Math.sin(t * 5 + seed), z, hr() * TAU, 0, 0, kind ? 1.4 : 1);
        mesh.flap(i, 120, .5, seed, 0);
      }
      mesh.done();
    });
  }

  function update(dt, t, env, state, camera, hauteur=1080) {
    time.value = t;
    if (camera) {
      camPos.copy(camera.position);
      champ.cadrer(camera,.002);
      regard.copy(champ.axe);
      const p=camera.projectionMatrix.elements;
      focale=.5*hauteur*p[5]*Math.hypot(1,1/p[0],1/p[5]);
    }
    const g = api.derangeur?.();
    if (g) {
      if (gene.x0 === null) { gene.x0 = g.x; gene.z0 = g.z; }
      if (!gene.actif && Math.hypot(g.x - gene.x0, g.z - gene.z0) > 1) gene.actif = true;
      gene.x = g.x; gene.z = g.z;
    } else { gene.x = 1e9; gene.z = 0; }
    const doy = dayOfYear(state.month ?? 5, state.day ?? 20);
    const day = (state.night || 0) < .5 && (env?.sunDir ? env.sunDir.y > -.05 : true);
    swanStep(dt); duckStepM(dt); duckStepF(dt); henStep(dt);
    heronStep(dt, day);
    airStep(dt, t, camera, doy, day);
  }
  const api = {group, update, derangeur: null};
  return api;
}

// Pour le banc d'essai : toutes les formes, et la matière.
export function faunaShapes() {
  const time = {value: 0};
  return {time, material: birdMaterial(time), shapes: {
    cygne: swan(), colvert: mallard(true), cane: mallard(false), 'poule-d-eau': moorhen(), heron: heronStanding(), 'heron-vol': heronFlying(),
    hirondelle: smallFlyer({len: .18, span: .33, body: '#101a3a', under: '#e2d2b8', wingCol: '#0c1228', tailFork: true, head: '#6a2a1a'}),
    martinet: smallFlyer({len: .17, span: .42, body: '#1c1814', under: '#2a241e', wingCol: '#16120e', tailFork: false, sickle: true}),
    milan: kiteFlying(), sterne: tern(), 'martin-pecheur': kingfisher(), corneille: crowStanding(), pigeon: pigeon(),
    agrion: damselfly('#2a6ad8', .035, 41), aeschne: damselfly('#8a6a3a', .07, 42)}};
}
