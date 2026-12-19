// La Caravelle : dériveur école dessiné par Jean-Jacques Herbulot (1953), une prame à étrave plate.
// Dimensions publiques (À vérifier, les sources divergent) : 4,60 m de long, 1,70 à 1,80 m de large,
// 210 kg lège, 12 m² de voilure bermudienne. La répartition grand-voile / foc (8,7 + 3,3 m²) et
// la hauteur du mât sont estimées : aucune source officielle trouvée (docs/SOURCES.md).
//
// Navigation : modèle à trois degrés de liberté (avance, dérive, lacet) plus la gîte.
//  - vent apparent = vent réel (water.state) moins la vitesse du bateau, avec des risées ;
//  - portance et traînée de la voile selon l'angle d'incidence (coefficients de plaque cambrée) ;
//  - la bôme part sous le vent jusqu'à la limite donnée par l'écoute ; la voile faseye si elle est trop choquée ;
//  - coque : traînée en u² qui se raidit à la vitesse de carène, dérive freinée par la dérive (le plan antidérive) ;
//  - gîte : moment de la force latérale contre le rappel de deux équipiers.
//
// Modèle 3D : coque lissée (sections à bouchain arrondi, tonture relevée vers l'étrave plate),
// gelcoat blanc vernis, virure de tonture et ligne de flottaison bleu marine, plat-bord en acajou ;
// version autovideuse (plancher au-dessus de la flottaison), caissons latéraux, banc de mât, puits de dérive,
// pontage avant et brise-lames ; gouvernail suspendu au tableau, barre et stick ; mât conique à barres de flèche,
// haubans, étai, hale-bas, écoutes ; voiles en Dacron (laizes, lattes, renforts, numéro fictif, penons),
// translucides à contre-jour ; girouette en tête de mât ; écume d'étrave, sillage et ombre au contact de l'eau.
import {normalesToile} from './toile.js';
import * as T from 'three';

export const CARAVELLE = {
  length: 4.6, beam: 1.8, mass: 210, crew: 150, sail: 12, main: 8.7, jib: 3.3,
  mastHeight: 6.4, boom: 2.9, ceHeight: 2.3,
};

import {sailDrive} from './sailing.js';
const deg = Math.PI / 180;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------- Formes de la coque ----------
// t : 0 au tableau arrière, 1 à l'étrave plate. y = 0 à la flottaison. z vers tribord.
const L = CARAVELLE.length;
const keelY = t => t < .4 ? -.17 + .09 * ((.4 - t) / .4) ** 2 : -.17 + .47 * ((t - .4) / .6) ** 2;   // quête : le fond remonte vers la prame
const sheerY = t => t < .45 ? .51 + .05 * ((.45 - t) / .45) ** 2 : .51 + .21 * ((t - .45) / .55) ** 2; // tonture
const beamH = t => t < .5 ? .9 - .28 * ((.5 - t) / .5) ** 2 : .9 - .52 * ((t - .5) / .5) ** 2.2;       // demi-largeur au livet
const stationX = (t, s) => (t - .5) * L + .1 * s * smooth(.9, 1, t) - .07 * s * (1 - smooth(0, .1, t));

// Demi-section à tribord : courbe de Bézier quille -> bouchain arrondi -> livet (s de 0 à 1).
function section(t, s) {
  const K = keelY(t), S = sheerY(t), B = beamH(t);
  const Bc = .84 * B, Yc = K + .06 + .05 * t;
  const p0 = [0, K], c1 = [Bc * .85, K + (Yc - K) * .85], c2 = [B + (Bc - B) * .7, S + (Yc - S) * .7], p3 = [B, S];
  const u = 1 - s;
  const z = u * u * u * p0[0] + 3 * u * u * s * c1[0] + 3 * u * s * s * c2[0] + s * s * s * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * s * c1[1] + 3 * u * s * s * c2[1] + s * s * s * p3[1];
  return [stationX(t, s), y, z];
}
// Demi-largeur intérieure de la coque à la hauteur y (pour poser plancher, bancs, barres).
function halfWidthAt(t, y) {
  let prev = section(t, 0);
  if (y <= prev[1]) return 0;
  for (let i = 1; i <= 64; i++) {
    const p = section(t, i / 64);
    if (p[1] >= y) return prev[2] + (p[2] - prev[2]) * (y - prev[1]) / Math.max(1e-6, p[1] - prev[1]);
    prev = p;
  }
  return prev[2];
}
const tOfX = x => x / L + .5;

function hullGeometry() {
  const nT = 48, nS = 18, row = 2 * nS + 1;
  const pos = [], hullAttr = [], idx = [];
  const ring = [];
  for (let i = 0; i <= nT; i++) {
    const t = i / nT;
    const S = sheerY(t);
    const pts = [];
    for (let j = -nS; j <= nS; j++) {
      const p = section(t, Math.abs(j) / nS);
      const q = [p[0], p[1], Math.sign(j) * p[2]];
      pts.push(q);
      pos.push(...q);
      hullAttr.push(q[1], S - q[1]);
    }
    ring.push(pts);
  }
  for (let i = 0; i < nT; i++) for (let j = 0; j < row - 1; j++) {
    const a = i * row + j, b = (i + 1) * row + j, c = a + 1, d = b + 1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('aHull', new T.Float32BufferAttribute(hullAttr, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // Tableaux : éventails plats (arrière vers -x, avant vers +x), fermés par la ligne des livets.
  const cap = (pts, t, bow) => {
    const P = [], A = [];
    const S = sheerY(t);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = (keelY(t) + S) / 2;
    const n = pts.length;
    for (let k = 0; k < n; k++) {
      const p = pts[k], q = pts[(k + 1) % n];
      const tri = bow ? [[cx, cy, 0], q, p] : [[cx, cy, 0], p, q];
      for (const v of tri) { P.push(...v); A.push(v[1], S - v[1]); }
    }
    const cg = new T.BufferGeometry();
    cg.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    cg.setAttribute('aHull', new T.Float32BufferAttribute(A, 2));
    cg.computeVertexNormals();
    return cg;
  };
  return {g, stern: cap(ring[0], 0, false), bow: cap(ring[nT], 1, true), ring};
}

// ---------- Textures dessinées ----------
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) { tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(...repeat); }
  return tex;
}
let seed = 1234;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Acajou verni : veines longitudinales.
function woodTexture(base, planks) {
  return canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const y = rnd() * h, a = .05 + .12 * rnd();
      g.strokeStyle = rnd() < .5 ? `rgba(40,15,5,${a})` : `rgba(255,210,160,${a * .6})`;
      g.lineWidth = .5 + rnd() * 1.8;
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .02 + i) * 2.5 * rnd());
      g.stroke();
    }
    if (planks) {
      g.fillStyle = 'rgba(20,8,2,.85)';
      for (let k = 1; k < planks; k++) g.fillRect(0, k * h / planks - 1.5, w, 3);
    }
  }, [1, 1]);
}

// Voile en Dacron : laizes, couture, ralingue, renforts, lattes, numéro de voile, penons.
function sailTexture({main, number, mirror, numberV, w = 512, h = 1024}) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = '#f2f0e9'; g.fillRect(0, 0, w, h);
    // Trame du tissu.
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},.035)`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    // Laizes horizontales (coupe horizontale, perpendiculaires à la chute).
    g.lineWidth = 2;
    for (let v = .085; v < .97; v += .085) {
      const y = (1 - v) * h;
      g.strokeStyle = 'rgba(120,115,105,.55)';
      g.beginPath(); g.moveTo(0, y + 10); g.lineTo(w, y - 6); g.stroke();
      g.strokeStyle = 'rgba(150,145,135,.35)';
      g.beginPath(); g.moveTo(0, y + 16); g.lineTo(w, y); g.stroke();
    }
    // Ralingue de guindant et gaine de chute.
    g.fillStyle = 'rgba(205,200,190,1)'; g.fillRect(0, 0, w * .025, h);
    g.fillStyle = 'rgba(175,170,160,1)'; g.fillRect(w * .985, 0, w * .015, h);
    g.fillStyle = 'rgba(205,200,190,1)'; g.fillRect(0, h * .985, w, h * .015);
    // Renforts aux trois points (plusieurs épaisseurs).
    const patch = (cx, cy, r) => {
      for (let k = 3; k >= 1; k--) {
        g.fillStyle = `rgba(${215 - k * 8},${210 - k * 8},${198 - k * 8},.95)`;
        g.strokeStyle = 'rgba(130,125,115,.6)';
        g.beginPath(); g.ellipse(cx, cy, r * k / 3, r * k / 3 * .5, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      }
    };
    patch(0, h, w * .13);
    patch(w, h, w * .13);
    g.fillStyle = 'rgba(200,195,183,.95)'; g.fillRect(0, 0, w, h * .06);
    g.strokeStyle = 'rgba(130,125,115,.6)'; g.strokeRect(0, 0, w, h * .06);
    if (main) {
      // Lattes de chute.
      for (const v of [.2, .4, .6, .8]) {
        const y = (1 - v) * h;
        g.fillStyle = 'rgba(225,221,210,1)'; g.fillRect(w * .74, y - 9, w * .26, 18);
        g.strokeStyle = 'rgba(110,105,95,.7)'; g.strokeRect(w * .74, y - 9, w * .26, 18);
      }
    } else {
      // Penons (fils de laine) près du guindant.
      for (const [v, col] of [[.3, '#c0392b'], [.5, '#1e8449'], [.7, '#c0392b']]) {
        g.strokeStyle = col; g.lineWidth = 4;
        g.beginPath(); g.moveTo(w * .14, (1 - v) * h); g.lineTo(w * .24, (1 - v) * h + 6); g.stroke();
      }
    }
    if (number) {
      // Numéro de voile (fictif), d'un côté plus haut que de l'autre comme le veut l'usage.
      g.save();
      g.translate(w * .5, (1 - numberV) * h);
      g.scale(mirror ? -1 : 1, .5);
      g.fillStyle = '#1b2d66';
      g.font = `bold ${w * .26}px Arial, Helvetica, sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(number, 0, 0);
      g.restore();
    }
  });
}

// Lumière qui traverse le tissu quand le soleil est derrière la voile.
function translucent(mat, amount) {
  mat.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        { float bl = max(0., -dot(normal, directionalLights[0].direction));
          reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * bl * ${amount.toFixed(2)}; }
      #endif`);
  };
  return mat;
}

// ---------- Voiles ----------
// Grille (fu le long de la corde, fv le long du guindant). Recalculée à chaque image : creux, vrillage, faseyement.
function sailMesh(mats, opts) {
  const {nu, nv} = opts;
  const g = new T.BufferGeometry();
  const P = new Float32Array((nu + 1) * (nv + 1) * 3), UV = new Float32Array((nu + 1) * (nv + 1) * 2);
  const idx = [];
  let k = 0;
  for (let v = 0; v <= nv; v++) for (let u = 0; u <= nu; u++) { UV[k++] = u / nu; UV[k++] = v / nv; }
  for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++) {
    const a = v * (nu + 1) + u, b = a + 1, c = a + nu + 1, d = c + 1;
    idx.push(a, b, d, a, d, c);
  }
  g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('normal',new T.BufferAttribute(new Float32Array(P.length),3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('uv', new T.BufferAttribute(UV, 2));
  g.setIndex(idx);
  const group = new T.Group();
  for (const m of mats) group.add(new T.Mesh(g, m));
  group.userData = {...opts, geo: g};
  return group;
}

// side : côté de la bôme (+1 tribord). twist : vrillage en tête (degrés). depth : creux relatif.
function shapeSail(sail, side, depth, twist, flutter, leechFlick, time) {
  const {nu, nv, luff, chord, elev, geo} = sail.userData;
  const P = geo.attributes.position.array;
  const ce = Math.cos(elev), se = Math.sin(elev);
  let k = 0;
  for (let v = 0; v <= nv; v++) {
    const fv = v / nv;
    const c = chord(fv);
    const tw = twist * deg * Math.pow(fv, 1.2);
    const ct = Math.cos(tw), st = Math.sin(tw);
    // Creux maximal vers 40 % de la corde, un peu plus plein à mi-hauteur.
    const d = depth * (1 + .25 * Math.sin(Math.PI * fv)) * (1 - .35 * fv);
    for (let u = 0; u <= nu; u++) {
      const fu = u / nu;
      const along = fu * c;
      const camber = d * c * Math.sin(Math.PI * Math.pow(fu, .85));
      const wob = flutter * .07 * c * Math.sin(fu * 11 - time * 24 + fv * 6) * Math.sin(Math.PI * fu)
                + leechFlick * .012 * Math.sin(time * 31 + fv * 13) * fu ** 4;
      const off = camber + wob;
      P[k++] = -ce * ct * along + st * off;
      P[k++] = fv * luff + se * along;
      P[k++] = side * (ce * st * along + ct * off);
    }
  }
  geo.attributes.position.needsUpdate = true;
  normalesToile(geo);
}

export function createBoat(data, water) {
  const group = new T.Group();
  const hull = new T.Group(); // repère du bateau : x avant, y haut, z tribord
  group.add(hull);
  seed = 1234;

  // ---------- Matériaux ----------
  const gelcoat = new T.MeshPhysicalMaterial({color: 0xffffff, roughness: .32, clearcoat: 1, clearcoatRoughness: .12});
  // Bandes peintes : virure de tonture et liseré de flottaison bleu marine, carène légèrement teintée sous l'eau.
  gelcoat.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aHull;\nvarying vec2 vHull;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHull = aHull;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vHull;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 navy = vec3(.025, .05, .14);
        float aa = fwidth(vHull.x) + fwidth(vHull.y);
        float band = smoothstep(.105 + aa, .105 - aa, vHull.y);
        float boot = smoothstep(.025 + aa, .025 - aa, abs(vHull.x - .055));
        vec3 hc = mix(vec3(.93, .93, .91), navy, max(band, boot));
        hc = mix(hc, vec3(.62, .66, .62), smoothstep(.03, .0, vHull.x));
        diffuseColor.rgb = hc;`);
  };
  const inside = new T.MeshStandardMaterial({color: 0xe7e5df, roughness: .7, side: T.BackSide});
  const deckMat = new T.MeshStandardMaterial({color: 0xeeece6, roughness: .75, side: T.DoubleSide});
  const mahogany = new T.MeshPhysicalMaterial({map: woodTexture('#6e3417'), roughness: .38, clearcoat: .8, clearcoatRoughness: .2});
  const floorTex = woodTexture('#a06a3a', 6);
  floorTex.wrapS = floorTex.wrapT = T.RepeatWrapping;
  floorTex.repeat.set(3, 1);
  const floorMat = new T.MeshPhysicalMaterial({map: floorTex, roughness: .5, clearcoat: .5, clearcoatRoughness: .3, side: T.DoubleSide});
  const alu = new T.MeshStandardMaterial({color: 0xcfd4da, roughness: .32, metalness: .25});
  const black = new T.MeshStandardMaterial({color: 0x1b1c1f, roughness: .55});
  const wire = new T.MeshStandardMaterial({color: 0x8a9098, roughness: .3, metalness: .4});
  const rope = new T.MeshStandardMaterial({color: 0xe9e3d2, roughness: .9});
  const ropeBlue = new T.MeshStandardMaterial({color: 0x2a4f9a, roughness: .85});

  // Maille posée à une position.
  const at = (mesh, x, y, z) => { if (Array.isArray(x)) mesh.position.set(...x); else mesh.position.set(x, y, z); return mesh; };

  // ---------- Coque ----------
  const {g: hullG, stern, bow, ring} = hullGeometry();
  for (const g of [hullG, stern, bow]) hull.add(new T.Mesh(g, gelcoat), new T.Mesh(g, inside));

  // Cylindre unitaire étiré entre deux points (cordages, câbles, barres).
  const unitCyl = new T.CylinderGeometry(1, 1, 1, 6, 1);
  unitCyl.translate(0, .5, 0);
  const yAxis = new T.Vector3(0, 1, 0), va = new T.Vector3(), vb = new T.Vector3(), vd = new T.Vector3();
  function stretch(mesh, a, b, r) {
    va.set(...a); vb.set(...b);
    vd.subVectors(vb, va);
    const len = vd.length();
    mesh.position.copy(va);
    mesh.quaternion.setFromUnitVectors(yAxis, vd.normalize());
    mesh.scale.set(r, len, r);
    return mesh;
  }
  const strut = (a, b, r, mat, parent = hull) => { const m = stretch(new T.Mesh(unitCyl, mat), a, b, r); parent.add(m); return m; };

  // Plat-bord en acajou le long des livets, et lisses sur les tableaux.
  for (const sgn of [-1, 1]) {
    const pts = ring.map(r => { const p = r[sgn < 0 ? 0 : r.length - 1]; return new T.Vector3(p[0], p[1] + .012, p[2] + sgn * .012); });
    hull.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 60, .024, 7), mahogany));
  }
  for (const r of [ring[0], ring[ring.length - 1]]) {
    const a = r[0], b = r[r.length - 1];
    strut([a[0], a[1] + .012, a[2] - .012], [b[0], b[1] + .012, b[2] + .012], .022, mahogany);
  }

  // Plancher autovideur au-dessus de la flottaison (il masque aussi l'eau dans le bateau).
  const FLOOR = .1;
  {
    const nx = 30, P = [], UV = [], I = [];
    const x0 = -2.28, x1 = 1.72;
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0) * i / nx, w = Math.max(.05, halfWidthAt(tOfX(x), FLOOR) - .004);
      P.push(x, FLOOR, -w, x, FLOOR, w);
      UV.push(x / 1.2, 0, x / 1.2, 1);
      if (i < nx) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const fg = new T.BufferGeometry();
    fg.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    fg.setAttribute('uv', new T.Float32BufferAttribute(UV, 2));
    fg.setIndex(I); fg.computeVertexNormals();
    hull.add(new T.Mesh(fg, floorMat));
  }

  // Caissons latéraux (bancs) : face intérieure blanche, assise en acajou, épousant la coque.
  const SEAT = .4;
  for (const sgn of [-1, 1]) {
    const nx = 20, P = [], I = [], TP = [], TI = [];
    const x0 = -2.25, x1 = .35;
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0) * i / nx, t = tOfX(x);
      const wo = halfWidthAt(t, SEAT) - .01, wi = wo - .3;
      P.push(x, SEAT, sgn * wi, x, FLOOR, sgn * (wi + .02));
      TP.push(x, SEAT + .012, sgn * wi, x, SEAT + .012, sgn * wo);
      if (i < nx) {
        const a = i * 2;
        sgn > 0 ? I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3) : I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        TI.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const fg = new T.BufferGeometry();
    fg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); fg.setIndex(I); fg.computeVertexNormals();
    hull.add(new T.Mesh(fg, deckMat));
    const tg = new T.BufferGeometry();
    tg.setAttribute('position', new T.Float32BufferAttribute(TP, 3));
    tg.setAttribute('uv', new T.Float32BufferAttribute(TP.flatMap((v, k) => k % 3 === 0 ? [v / 1.5, (k / 3) % 2] : []), 2));
    tg.setIndex(TI); tg.computeVertexNormals();
    hull.add(new T.Mesh(tg, new T.MeshPhysicalMaterial({map: mahogany.map, roughness: .4, clearcoat: .7, side: T.DoubleSide})));
  }
  // Caisson arrière transversal.
  {
    const x = -2.12, w = halfWidthAt(tOfX(x), SEAT) - .01;
    const b = new T.Mesh(new T.BoxGeometry(.28, SEAT - FLOOR, 2 * w), deckMat);
    b.position.set(x, (SEAT + FLOOR) / 2, 0); hull.add(b);
  }
  // Banc de mât et puits de dérive.
  const mastX = .95;
  {
    const w = halfWidthAt(tOfX(mastX), .44) - .005;
    const th = new T.Mesh(new T.BoxGeometry(.24, .035, 2 * w), mahogany);
    th.position.set(mastX, .44, 0); hull.add(th);
    const trunk = new T.Mesh(new T.BoxGeometry(.85, .36 - FLOOR, .07), mahogany);
    trunk.position.set(.35, (FLOOR + .36) / 2, 0); hull.add(trunk);
    const cap = new T.Mesh(new T.BoxGeometry(.9, .02, .11), mahogany);
    cap.position.set(.35, .37, 0); hull.add(cap);
    // Dérive (sous la coque, visible à travers l'eau claire de près).
    const cb = new T.Shape([[0, 0], [.68, 0], [.62, -.85], [.35, -1.0], [.08, -.9]].map(p => new T.Vector2(...p)));
    const cbg = new T.ExtrudeGeometry(cb, {depth: .02, bevelEnabled: false});
    cbg.translate(0, 0, -.01);
    const cbm = new T.Mesh(cbg, new T.MeshPhysicalMaterial({color: 0xf4f3ef, roughness: .3, clearcoat: .8}));
    cbm.position.set(.02, keelY(tOfX(.35)) + .02, 0); hull.add(cbm);
  }
  // Pontage avant bombé et brise-lames en V.
  {
    const t0 = tOfX(1.72), nT = 10, nZ = 10, P = [], I = [];
    for (let i = 0; i <= nT; i++) {
      const t = t0 + (1 - t0) * i / nT, S = sheerY(t), B = beamH(t);
      for (let j = 0; j <= nZ; j++) {
        const z = (j / nZ * 2 - 1) * B;
        P.push(stationX(t, 1), S + .006 + .04 * (1 - (z / B) ** 2), z);
      }
    }
    for (let i = 0; i < nT; i++) for (let j = 0; j < nZ; j++) {
      const a = i * (nZ + 1) + j, b = a + nZ + 1;
      I.push(a, a + 1, b, a + 1, b + 1, b);
    }
    const dg = new T.BufferGeometry();
    dg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); dg.setIndex(I); dg.computeVertexNormals();
    hull.add(new T.Mesh(dg, deckMat));
    const S0 = sheerY(t0), B0 = beamH(t0);
    for (const sgn of [-1, 1]) {
      const bw = new T.Mesh(new T.BoxGeometry(Math.hypot(.22, B0 * .75), .07, .018), mahogany);
      bw.position.set(1.72 + .11, S0 + .07, sgn * B0 * .375);
      bw.rotation.y = -sgn * Math.atan2(.22, B0 * .75);
      hull.add(bw);
    }
  }
  // Ferrures d'étrave et cadènes.
  const bowTop = section(1, 1);
  const stemhead = [bowTop[0] - .02, sheerY(1) + .05, 0];
  hull.add(at(new T.Mesh(new T.BoxGeometry(.08, .04, .05), wire), ...stemhead));
  const chain = sgn => { const t = tOfX(mastX - .12); return [mastX - .12, sheerY(t) + .03, sgn * (beamH(t) + .005)]; };

  // ---------- Gréement ----------
  const MH = CARAVELLE.mastHeight, gooseY = 1.42, top = 6.55;
  const mastG = new T.CylinderGeometry(.028, .045, top - FLOOR, 12);
  mastG.translate(0, (top - FLOOR) / 2 + FLOOR, 0);
  const mast = new T.Mesh(mastG, alu); mast.position.x = mastX; mast.scale.z = .8; hull.add(mast);
  // Barres de flèche, haubans, étai.
  const hounds = [mastX, 5.35, 0], spY = 3.55;
  for (const sgn of [-1, 1]) {
    const tip = [mastX - .1, spY, sgn * .42];
    strut([mastX, spY, 0], tip, .012, alu);
    strut(hounds, tip, .0035, wire);
    strut(tip, chain(sgn), .0035, wire);
    hull.add(at(new T.Mesh(new T.BoxGeometry(.03, .08, .012), wire), ...chain(sgn)));
  }
  strut(stemhead, [mastX, 5.0, 0], .0035, wire);
  // Drisses le long du mât.
  strut([mastX + .04, .55, .02], [mastX + .04, top - .05, .02], .003, rope);
  // Girouette en tête de mât.
  const vane = new T.Group();
  vane.position.set(mastX, top + .02, 0);
  vane.add(at(new T.Mesh(new T.BoxGeometry(.32, .004, .004), black), .08, 0, 0));
  const fin = new T.Mesh(new T.BoxGeometry(.07, .05, .003), new T.MeshStandardMaterial({color: 0xd0302a, roughness: .6}));
  fin.position.set(.22, .02, 0); vane.add(fin);
  hull.add(vane);

  const rig = new T.Group(); // tourne avec la bôme
  rig.position.set(mastX - .04, gooseY, 0);
  hull.add(rig);
  const boomLen = CARAVELLE.boom;
  const boomG = new T.CylinderGeometry(.032, .032, boomLen, 10);
  boomG.rotateZ(Math.PI / 2); boomG.translate(-boomLen / 2, 0, 0);
  const boom = new T.Mesh(boomG, alu); boom.scale.z = .75; rig.add(boom);
  rig.add(at(new T.Mesh(new T.BoxGeometry(.08, .06, .05), black), -.02, 0, 0));
  const blockG = new T.SphereGeometry(.028, 8, 6);
  const boomEndBlock = new T.Mesh(blockG, black); boomEndBlock.position.set(-boomLen + .12, -.06, 0); rig.add(boomEndBlock);

  // Voiles (Dacron). Grand-voile : guindant 5,1 m, bordure 2,84 m, rond de chute (environ 8,7 m²).
  const mainFront = translucent(new T.MeshStandardMaterial({map: sailTexture({main: true, number: 'F 1953', numberV: .6}), roughness: .8, side: T.FrontSide}), .45);
  const mainBack = translucent(new T.MeshStandardMaterial({map: sailTexture({main: true, number: 'F 1953', mirror: true, numberV: .5}), roughness: .8, side: T.BackSide}), .45);
  const footLen = boomLen * .98;
  const main = sailMesh([mainFront, mainBack], {
    nu: 14, nv: 26, luff: 5.08, elev: 0,
    chord: fv => footLen * (1 - fv) + .13 * fv + .46 * Math.sin(Math.PI * Math.pow(fv, .9)) * (1 - .55 * fv),
  });
  main.position.set(-.03, .05, 0);
  rig.add(main);
  // Foc : point d'amure à l'étrave, guindant sur l'étai, bordure qui remonte vers le point d'écoute.
  const tack = [stemhead[0] - .06, stemhead[1] + .04, 0], head = [mastX + .03, 4.95, 0];
  const jibRig = new T.Group();
  jibRig.position.set(...tack);
  const jibTilt = Math.atan2(tack[0] - head[0], head[1] - tack[1]);
  jibRig.rotation.z = jibTilt;
  hull.add(jibRig);
  const jibLuff = Math.hypot(tack[0] - head[0], head[1] - tack[1]) * .98;
  const jibMat = translucent(new T.MeshStandardMaterial({map: sailTexture({main: false, w: 256}), roughness: .8, side: T.DoubleSide}), .45);
  const jib = sailMesh([jibMat], {nu: 10, nv: 20, luff: jibLuff, elev: jibTilt + 8 * deg, chord: fv => 1.3 * (1 - fv) + .04 * fv});
  jibRig.add(jib);

  // Écoute de grand-voile (palan sur le tableau), hale-bas, écoutes de foc.
  const traveller = [-2.18, SEAT + .04, 0];
  hull.add(at(new T.Mesh(blockG, black), ...traveller));
  strut([-2.18, SEAT + .02, -.5], [-2.18, SEAT + .02, .5], .008, wire);
  const mainsheet = [0, 1].map(() => { const m = new T.Mesh(unitCyl, rope); hull.add(m); return m; });
  const vang = new T.Mesh(unitCyl, black); hull.add(vang);
  const jibSheet = new T.Mesh(unitCyl, ropeBlue); hull.add(jibSheet);
  const lazySheet = new T.Mesh(unitCyl, ropeBlue); hull.add(lazySheet);

  // ---------- Gouvernail suspendu, barre et stick ----------
  const rudder = new T.Group();
  const sternTop = section(0, 1);
  rudder.position.set(sternTop[0] - .06, 0, 0);
  hull.add(rudder);
  {
    const shape = new T.Shape([[0, .62], [0, -.62], [-.05, -.74], [-.2, -.78], [-.31, -.66], [-.32, -.25], [-.2, .12], [-.14, .3], [-.12, .62]]
      .map(p => new T.Vector2(...p)));
    const bg = new T.ExtrudeGeometry(shape, {depth: .022, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2, curveSegments: 4});
    bg.translate(0, 0, -.011);
    const bladeMat = new T.MeshPhysicalMaterial({color: 0xf4f3ef, roughness: .3, clearcoat: .8});
    rudder.add(new T.Mesh(bg, bladeMat));
    const cheek = new T.Mesh(new T.BoxGeometry(.16, .34, .075), mahogany);
    cheek.position.set(-.04, .5, 0); rudder.add(cheek);
  }
  const tillerG = new T.CylinderGeometry(.017, .026, 1.12, 8);
  tillerG.rotateZ(-Math.PI / 2); tillerG.translate(.56, 0, 0);
  const tiller = new T.Mesh(tillerG, mahogany); tiller.position.set(-.02, .6, 0); tiller.rotation.z = .07;
  rudder.add(tiller);
  const extension = new T.Mesh(unitCyl, black); hull.add(extension);
  const extGrip = new T.Mesh(new T.SphereGeometry(.018, 8, 6), black); hull.add(extGrip);

  const drive = sailDrive(data,water,'caravelle'), s = drive.state;
  const tmpV=new T.Vector3();
  let time=0;
  function launch(x,z,heading,u=0){
    group.visible=true;
    drive.reset(x,z,heading,u);
  }
  group.visible=false;
  function update(dt,input) {
    drive.update(dt,input);
    presenter(dt);
  }
  function presenter(dt){
    time+=dt;
    const nh=s.heading*deg, steer=s.rudder*32*deg;
    // ---------- Pose de l'objet 3D ----------
    group.position.set(s.x, s.y, s.z);
    group.rotation.order = 'YXZ';
    group.rotation.set(0, Math.PI / 2 - nh, 0);
    hull.rotation.set(s.heel, 0, s.pitch);
    rig.rotation.y = s.side * s.boomAngle * deg;
    // Le foc suit, un peu plus bordé que la grand-voile.
    const jibAngle = Math.max(7, s.boomAngle * .78);
    jib.rotation.y = s.side * jibAngle * deg;
    const flutter = s.luff;
    const flick = Math.min(1, s.aws / 4) * (1 - s.luff);
    const twist = 5 + 12 * s.boomAngle / 85;
    shapeSail(main, s.side, s.luff > .9 ? .025 : .1, twist, flutter, flick, time);
    shapeSail(jib, s.side, s.luff > .9 ? .025 : .11, twist * .8, flutter, flick, time + .3);
    rudder.rotation.y = steer;
    // Girouette : elle indique d'où vient le vent apparent.
    vane.rotation.y = Math.PI - s.awa * deg;

    // Manœuvres courantes recalculées dans le repère de la coque.
    // Le gréement, le foc et la barre sont déjà dans le repère
    // de la coque. Inutile de recalculer la coque et son équipage.
    rig.updateMatrix();jibRig.updateMatrix();jib.updateMatrix();
    rudder.updateMatrix();tiller.updateMatrix();
    const toHull=(obj,x,y,z)=>{
      tmpV.set(x,y,z);
      for(let o=obj;o!==hull;o=o.parent)tmpV.applyMatrix4(o.matrix);
      return tmpV.toArray();
    };
    const boomEnd = toHull(rig, -boomLen + .12, -.08, 0);
    stretch(mainsheet[0], boomEnd, [traveller[0], traveller[1] + .02, -.015], .006);
    stretch(mainsheet[1], boomEnd, [traveller[0], traveller[1] + .02, .015], .006);
    stretch(vang, toHull(rig, -.62, -.03, 0), [mastX + .02, .55, 0], .007);
    // Point d'écoute du foc : dernier sommet de la bordure.
    const jp = jib.userData.geo.attributes.position.array, nu = jib.userData.nu;
    const clew = toHull(jib, jp[nu * 3], jp[nu * 3 + 1], jp[nu * 3 + 2]);
    const leeLead = [.05, SEAT + .03, s.side * (halfWidthAt(tOfX(.05), SEAT) - .08)];
    stretch(jibSheet, clew, leeLead, .005);
    const windLead = [.05, SEAT + .03, -s.side * (halfWidthAt(tOfX(.05), SEAT) - .08)];
    stretch(lazySheet, clew, [windLead[0] - .3, FLOOR + .02, windLead[2] * .7], .005);
    // Stick de barre : vers le barreur, assis au vent.
    const tipT = toHull(tiller, 1.1, 0, 0);
    const grip = [-1.43+.094*s.rudder, .866, -s.side*.304];
    stretch(extension, tipT, grip, .007);
    extGrip.position.set(...grip);
    s.grip=grip;

  }

  // Point de vue : à la barre (assis au vent, à l'arrière) ou en poursuite.
  const tmp = new T.Vector3();
  function eye(camera, look, chase) {
    if (chase) {
      const h = (s.heading + look.heading) * deg;
      camera.position.set(s.x - Math.sin(h) * 11, s.y + 3.4, s.z + Math.cos(h) * 11);
      camera.rotation.set(0, 0, 0, 'YXZ');
      camera.rotation.y = -h;
      camera.rotation.x = (look.pitch - 9) * deg;
      return;
    }
    const windward = -s.side; // côté opposé à la bôme
    tmp.set(-1.5, 1.12, windward * .72);
    hull.localToWorld(tmp);
    camera.position.copy(tmp);
    camera.rotation.set(0, 0, 0, 'YXZ');
    camera.rotation.y = -(s.heading + look.heading) * deg;
    camera.rotation.x = (look.pitch + s.pitch / deg * .6) * deg;
    camera.rotation.z = -s.heel * .8;
  }

  return {group,deck:hull,update,eye,launch,state:s,avancer:drive.update,presenter};
}
