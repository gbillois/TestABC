// L'avenue du bord du lac et les maisons en face de l'aire de camping-cars (rive ouest).
// Tout est fait en code : aucune image, aucun modèle téléchargé.
//
// Plan : d'après l'orthophoto et la BD TOPO de l'IGN (emprises des maisons, tracé de l'avenue lu sur
// l'orthophoto). Aspect : d'après une vidéo de la rue fournie par le propriétaire le 16 décembre 2026,
// regardée comme une référence (rien n'en est copié) :
//  - maisons à pignon, enduit clair, toit de tuiles brun-rouge, rives blanches, cheminées de brique,
//    volets roulants blancs, panneaux solaires sur un toit, antenne parabolique ;
//  - le long des jardins : muret blanc surmonté d'une palissade de lattes brun foncé, piliers blancs,
//    portillon de bois, haies libres d'arbustes arrondis, arbuste taillé en dôme ;
//  - un large trottoir d'enrobé sombre entre les jardins et l'avenue : bornes de béton en
//    demi-sphère, bacs à fleurs en bois, grands lampadaires à une crosse ;
//  - l'avenue : enrobé clair, axe en tirets blancs, passage piéton, zigzag jaune de l'arrêt de car
//    et son poteau jaune, bordures de granit ; en face, une bande plantée puis l'aire de camping-cars.
// La « maison bleue » est la maison à étage dont le pignon donne sur l'avenue (emprise BD TOPO
// centrée vers (-786, -248)) : enduit bleu ciel (confirmé par le propriétaire le 16 décembre 2026 ;
// la vidéo, surexposée, la montre presque blanche).
import * as T from 'three';
import {passengerCar, van} from './vehicles.js';
import {impasse, jardin, mursImpasse} from './impasse.js';
import {motorhomeArea} from './aire.js';
import {accotements} from './accotements.js';
import {flagRig} from './flags.js';
import {clubAccess} from './club.js';
import {dansBase} from './basevoile.js';
import {plantShrubs} from './shrubs.js';
import {weatherUniforms, saisonGLSL} from './precip.js';
import {aggregate, pavementGLSL} from './surfaces.js';

// ---------------------------------------------------------------------------------------------
// Petit atelier de géométrie : tout va dans un seul maillage (couleur et motif par sommet).
// pat : 0 uni, 1 enrobé, 2 tuiles, 3 enduit, 4 bois, 5 panneau solaire, 6 vitre, 7 béton / granit,
// 8 brique, 9 feuillage taillé, 10 marquage routier (peinture usée), 11 bardage métallique nervuré.
class Builder {
  constructor() { this.shrubs = []; this.pos = []; this.nrm = []; this.col = []; this.pat = []; this.uv = []; }
  tri(a, b, c, color, pat, ua, ub, uc, normals) {
    const e1 = new T.Vector3().subVectors(b, a), e2 = new T.Vector3().subVectors(c, a);
    const n0 = e1.cross(e2).normalize();
    [[a, ua], [b, ub], [c, uc]].forEach(([p, u], k) => {
      const n = normals ? normals[k] : n0;
      this.pos.push(p.x, p.y, p.z); this.nrm.push(n.x, n.y, n.z);
      this.col.push(color.r, color.g, color.b); this.pat.push(pat); this.uv.push(u[0], u[1]);
    });
  }
  // quadrilatère a b c d (dans l'ordre du tour) ; uv en mètres si non donnés
  quad(a, b, c, d, color, pat = 0, uvs) {
    if (!uvs) {
      const w = a.distanceTo(b), h = a.distanceTo(d);
      uvs = [[0, 0], [w, 0], [w, h], [0, h]];
    }
    this.tri(a, b, c, color, pat, uvs[0], uvs[1], uvs[2]);
    this.tri(a, c, d, color, pat, uvs[0], uvs[2], uvs[3]);
  }
  // boîte orientée : centre du bas, tailles (largeur x, hauteur, profondeur z), angle autour de y
  box(x, y, z, sx, sy, sz, rot, color, pat = 0, top = true) {
    const c = Math.cos(rot), s = Math.sin(rot);
    const P = (u, v, w) => new T.Vector3(x + u * c - w * s, y + v, z + u * s + w * c);
    const hx = sx / 2, hz = sz / 2;
    const p = [P(-hx, 0, -hz), P(hx, 0, -hz), P(hx, 0, hz), P(-hx, 0, hz), P(-hx, sy, -hz), P(hx, sy, -hz), P(hx, sy, hz), P(-hx, sy, hz)];
    this.quad(p[0], p[1], p[5], p[4], color, pat);
    this.quad(p[1], p[2], p[6], p[5], color, pat);
    this.quad(p[2], p[3], p[7], p[6], color, pat);
    this.quad(p[3], p[0], p[4], p[7], color, pat);
    if (top) this.quad(p[4], p[5], p[6], p[7], color, pat);
  }
  // ellipsoïde bosselé (haies, arbustes, plantes)
  blob(x, y, z, rx, ry, rz, color, rnd, pat = 9, detail = 1) {
    if (pat === 9) {
      this.shrubs.push({x,y,z,rx,ry,rz,color});
      rx *= .91; ry *= .91; rz *= .91;
    }
    const a = ico(detail);
    const v = [], nn = [];
    const bump = new Map();
    for (let i = 0; i < a.count; i++) {
      const key = `${a.getX(i).toFixed(3)},${a.getY(i).toFixed(3)},${a.getZ(i).toFixed(3)}`;
      if (!bump.has(key)) bump.set(key, .9 + .2 * rnd());
      const k = bump.get(key), ay = Math.max(a.getY(i), -.35);
      v.push(new T.Vector3(x + a.getX(i) * rx * k, y + ay * ry * k, z + a.getZ(i) * rz * k));
      // normale lisse de l'ellipsoïde (pas de facettes)
      nn.push(new T.Vector3(a.getX(i) / rx, Math.max(ay, 0) / ry + .15 / ry, a.getZ(i) / rz).normalize());
    }
    for (let i = 0; i < v.length; i += 3) {
      const sh = .9 + .2 * rnd();
      const c = color.clone().multiplyScalar(sh * (.7 + .35 * Math.max(0, (v[i].y - y) / ry)));
      this.tri(v[i], v[i + 1], v[i + 2], c, pat, [v[i].x, v[i].y + v[i].z], [v[i + 1].x, v[i + 1].y + v[i + 1].z], [v[i + 2].x, v[i + 2].y + v[i + 2].z], [nn[i], nn[i + 1], nn[i + 2]]);
    }
  }
  // touffe de graminées : lames fines en éventail, pointes arquées
  tuft(x, y, z, h, r, color, rnd, n = 26) {
    for (let k = 0; k < n; k++) {
      const a = rnd() * Math.PI * 2, lean = .25 + .6 * rnd(), hh = h * (.6 + .5 * rnd()), w = .008 + .008 * rnd();
      const dx = Math.cos(a), dz = Math.sin(a);
      const b0 = V3(x + dx * r * rnd() * .4 - dz * w, y, z + dz * r * rnd() * .4 + dx * w);
      const b1 = V3(b0.x + dz * 2 * w, y, b0.z - dx * 2 * w);
      const m = V3(x + dx * hh * lean * .5, y + hh * .7, z + dz * hh * lean * .5);
      const tip = V3(x + dx * hh * lean, y + hh * (.95 - .3 * lean), z + dz * hh * lean);
      const c = color.clone().multiplyScalar(.75 + .5 * rnd());
      const up = V3(dx * .3, 1, dz * .3).normalize();
      // une feuille étroite : la base (2w), le milieu (1,5w), la pointe ; pas un éventail de la base à la pointe
      const m0 = V3(m.x - dz * .75 * w, m.y, m.z + dx * .75 * w), m1 = V3(m.x + dz * .75 * w, m.y, m.z - dx * .75 * w);
      this.tri(b0, b1, m1, c.clone().multiplyScalar(.7), 0, [0, 0], [1, 0], [1, 1], [up, up, up]);
      this.tri(b0, m1, m0, c.clone().multiplyScalar(.85), 0, [0, 0], [1, 1], [0, 1], [up, up, up]);
      this.tri(m0, m1, tip, c, 0, [0, 1], [1, 1], [0, 2], [up, up, up]);
    }
  }
  // cylindre (poteaux), éventuellement effilé
  cyl(x, y, z, r0, r1, h, color, pat = 0, n = 8) {
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      const p = (a, r, yy) => new T.Vector3(x + Math.cos(a) * r, yy, z + Math.sin(a) * r);
      this.quad(p(a0, r0, y), p(a1, r0, y), p(a1, r1, y + h), p(a0, r1, y + h), color, pat, [[a0 * r0, 0], [a1 * r0, 0], [a1 * r0, h], [a0 * r0, h]]);
    }
  }
  // demi-sphère (bornes)
  dome(x, y, z, r, color, pat = 7) {
    const n = 10, m = 4;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, b0 = j / m * Math.PI / 2, b1 = (j + 1) / m * Math.PI / 2;
      const p = (a, b) => new T.Vector3(x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * r, z + Math.sin(a) * Math.cos(b) * r);
      this.quad(p(a0, b0), p(a1, b0), p(a1, b1), p(a0, b1), color, pat, [[a0 * 4, b0 * 4], [a1 * 4, b0 * 4], [a1 * 4, b1 * 4], [a0 * 4, b1 * 4]]);
    }
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute('pat', new T.Float32BufferAttribute(this.pat, 1));
    g.setAttribute('puv', new T.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingSphere();
    return g;
  }
}

const icoCache = [];
const ico = detail => icoCache[detail] ??= new T.IcosahedronGeometry(1, detail).getAttribute('position');
const srgb = (r, g, b) => new T.Color().setRGB(r, g, b, T.SRGBColorSpace);
const V3 = (x, y, z) => new T.Vector3(x, y, z);

// Cylindre d'axe quelconque (roues, mâts couchés) : de p0 à p1, rayon r.
function cylAxis(B, p0, p1, r, color, pat = 0, n = 12, caps = true) {
  const ax = new T.Vector3().subVectors(p1, p0).normalize();
  const t = Math.abs(ax.y) < .9 ? V3(0, 1, 0) : V3(1, 0, 0);
  const e1 = new T.Vector3().crossVectors(ax, t).normalize(), e2 = new T.Vector3().crossVectors(ax, e1);
  const ring = (c, a) => c.clone().addScaledVector(e1, Math.cos(a) * r).addScaledVector(e2, Math.sin(a) * r);
  for (let i = 0; i < n; i++) {
    const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
    B.quad(ring(p0, a0), ring(p0, a1), ring(p1, a1), ring(p1, a0), color, pat);
    if (caps) { B.tri(p0, ring(p0, a1), ring(p0, a0), color, pat, [0, 0], [1, 0], [0, 1]); B.tri(p1, ring(p1, a0), ring(p1, a1), color, pat, [0, 0], [1, 0], [0, 1]); }
  }
}

// Panneau écrit (texte dessiné dans un canevas au chargement : aucune image fournie).
// reserve : part de la largeur gardée à droite pour un logo (le texte se centre dans le reste, sans le chevaucher)
function signMesh(lines, {w, h, bg = '#5b2a86', fg = '#ffffff', border = null, sizes = null, weight = '700', align = 'center', picto = null, reserve = 0}) {
  const k = 256, cv = document.createElement('canvas');
  cv.width = Math.round(k * w); cv.height = Math.round(k * h);
  const g = cv.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, cv.width, cv.height);
  if (border) { g.strokeStyle = border; g.lineWidth = cv.height * .06; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, cv.width - g.lineWidth, cv.height - g.lineWidth); }
  if (picto) picto(g, cv.width, cv.height);
  g.fillStyle = fg; g.textAlign = align; g.textBaseline = 'middle';
  lines.forEach((t, i) => {
    const sz = (sizes ? sizes[i] : .6 / lines.length) * cv.height;
    g.font = `${weight} ${sz}px "Helvetica Neue", Arial, sans-serif`;
    const y = cv.height * (i + .5) / lines.length;
    const W2 = cv.width * (1 - reserve);
    g.fillText(t, align === 'center' ? W2 / 2 : cv.height * .12, y, W2 * .92);
  });
  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
  const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({map: tex, alphaTest: .4, roughness: .6}));
  return m;
}
// Pose un panneau face à la direction (nx, nz), son centre en (x, y, z).
function placeSign(m, x, y, z, nx, nz) {
  m.position.set(x, y, z);
  m.rotation.y = Math.atan2(nx, nz);
  return m;
}

// Motifs procéduraux, calculés au pixel dans le matériau standard (éclairé par le soleil et le ciel de la scène).
function patterned(material) {
  material.onBeforeCompile = shader => {
    shader.uniforms.gritMap = {value: aggregate()};
    shader.uniforms.saison = weatherUniforms.saison;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float pat;\nattribute vec2 puv;\nvarying float vPat;\nvarying vec2 vPuv;\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
${pavementGLSL}
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;
float sh1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(sh1(i), sh1(i + vec2(1, 0)), f.x), mix(sh1(i + vec2(0, 1)), sh1(i + vec2(1, 1)), f.x), f.y); }
float sfbm(vec2 p) { return .5 * sn(p) + .25 * sn(p * 2.03 + 7.) + .125 * sn(p * 4.1 + 3.) + .125 * sn(p * 8.3 + 11.); }
uniform vec4 saison;
` + saisonGLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float pt = floor(vPat + .5);
  float roughAdd = 0.;
  if (pt == 1.) {
    // enrobé : granulats clairs et sombres, plaques plus usées, traces de pneus
    vec2 p = vWp.xz + vec2(750.,250.);
    float plaque = sfbm(p * .31) + .36 * sfbm(p*2.7);
    float dust = sfbm(p*.75+21.)*sfbm(p*.127);
    diffuseColor.rgb *= aggregate(p) * (.619 + .578 * plaque + .479*dust);
    diffuseColor.rgb += vec3(.069,.051,.035)*smoothstep(.26,.64,dust);
    roughAdd = -.14;
  } else if (pt == 14.) {
    // Béton désactivé du parvis et du chemin blanc.
    vec2 p=vWp.xz;
    float dust=sfbm(p*.67)+sfbm(p*3.27)*.34;
    diffuseColor.rgb *= mix(vec3(1.),aggregate(p),.58)*(.73+.34*dust);
  } else if (pt == 2.) {
    // tuiles mécaniques : rangs de 34 cm, ondes de 22 cm, bord bas de chaque rang dans l'ombre
    vec2 u = vPuv / vec2(.22, .34);
    float row = floor(u.y);
    float x = u.x + .5 * mod(row, 2.);
    float wave = .5 + .5 * cos(fract(x) * 6.2832);
    float edge = smoothstep(.0, .14, fract(u.y));
    float id = sh1(vec2(floor(x), row));
    diffuseColor.rgb *= (.72 + .28 * wave) * mix(.45, 1., edge) * (.86 + .26 * id);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.07, .075, .05), .35 * smoothstep(.55, .8, sfbm(vPuv * 1.5)));
  } else if (pt == 13.) {
    vec2 p = vPuv / vec2(.418,.291);
    p.x += .5*mod(floor(p.y),2.);
    float f = max(.0001,fwidth(p.y));
    float seam = smoothstep(.015,.095+f,fract(p.y));
    float joint = smoothstep(0.,.037+fwidth(p.x),fract(p.x));
    diffuseColor.rgb *= (.98+.145*sh1(floor(p)))*mix(.53,1.13,seam)*mix(.87,1.,joint);
  } else if (pt == 3.) {
    // enduit : grain fin, salissures en pied de mur et sous les appuis
    float n = sfbm(vPuv * 7.) - .5;
    diffuseColor.rgb *= 1. + .08 * n + .04 * (sh1(floor(vPuv * 120.)) - .5);
    diffuseColor.rgb *= mix(.82, 1., smoothstep(.0, .6, vPuv.y));
  } else if (pt == 4.) {
    vec2 fiber = vPuv;
    float grain = sn(fiber*vec2(4.,118.)) + .65*sn(fiber*vec2(19.,278.));
    diffuseColor.rgb *= .6 + .42 * grain + .15 * sn(vWp.xz*1.6);
  } else if (pt == 5.) {
    // panneau solaire : cellules sombres bleutées, fins cadres alu
    vec2 c = fract(vPuv / vec2(.166, .166));
    vec2 f = fract(vPuv / vec2(1.0, 1.7));
    float line = max(step(.94, max(c.x, c.y)) * .4, step(.97, max(f.x, f.y)));
    diffuseColor.rgb = mix(vec3(.025, .03, .05), vec3(.55, .57, .6), line);
    roughAdd = -.6;
  } else if (pt == 6.) {
    // vitre : reflet du ciel en haut, sombre en bas
    diffuseColor.rgb = mix(vec3(.02, .025, .03), vec3(.16, .2, .26), smoothstep(.0, 1.2, vPuv.y));
    roughAdd = -.8;
  } else if (pt == 7.) {
    float g = sh1(floor(vPuv * 60.));
    diffuseColor.rgb *= .85 + .25 * g + .15 * (sfbm(vPuv * 2.) - .5);
  } else if (pt == 8.) {
    vec2 u = vPuv / vec2(.22, .075);
    float row = floor(u.y);
    vec2 f = fract(vec2(u.x + .5 * mod(row, 2.), u.y));
    float joint = step(.9, f.y) + step(.95, f.x);
    diffuseColor.rgb *= mix(.8 + .35 * sh1(vec2(floor(u.x + .5 * mod(row, 2.)), row)), 1.6, min(1., joint));
  } else if (pt == 9.) {
    // feuillage taillé : touffes claires et trous sombres
    float n = sn(vPuv * 9.) * .6 + sn(vPuv * 23.) * .4;
    diffuseColor.rgb *= .22 + .61 * n;
    diffuseColor.rgb = saisonFeuille(diffuseColor.rgb, sh1(floor(vWp.xz * .4) + 7.), saison);
  } else if (pt == 10.) {
    float wear = sfbm(vWp.xz * 3.);
    diffuseColor.rgb *= .8 + .25 * wear;
  } else if (pt == 12.) {
    // Lames des volets roulants avec bord inférieur et ombre du caisson.
    float yy=vPuv.y*25.;
    float shade = mix(.83,1.,smoothstep(.0,.13,fract(yy)));
    diffuseColor.rgb *= mix(shade,.98,smoothstep(.35,1.,fwidth(yy)));
  } else if (pt == 11.) {
    // bardage nervuré (club de la base de voile, IMG_6511) : nervures trapézoïdales tous les 25 cm, un flanc éclairé,
    // l'autre dans l'ombre ; joints de plaques tous les 3 m ; coulures grises sous l'acrotère.
    float u = fract(vPuv.x / .25);
    float rib = smoothstep(.0, .06, u) - smoothstep(.16, .22, u);
    float flank = smoothstep(.22, .26, u) * (1. - smoothstep(.26, .3, u));
    diffuseColor.rgb *= .9 + .12 * rib - .2 * flank;
    diffuseColor.rgb *= 1. - .25 * step(.995, fract(vPuv.x / 3.));
    float drip = sn(vec2(vPuv.x * 3.1, 0.)) * smoothstep(1.2, 4., vPuv.y);
    diffuseColor.rgb *= 1. - .14 * drip * (.5 + .5 * sn(vPuv * vec2(9., .6)));
  }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = clamp(roughnessFactor + roughAdd, .08, 1.);');
  };
  return material;
}

// ---------------------------------------------------------------------------------------------
// Une maison : rectangle (centre, axe du faîtage, longueur, largeur), hauteur à l'égout, pente.
function house(B, data, o, rnd) {
  const {cx, cz, ang, L, W} = o;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  // repère : u le long du faîtage, w en travers
  const at = (u, y, w) => V3(cx + u * ca - w * sa, y, cz + u * sa + w * ca);
  let g0 = Infinity, g1 = -Infinity;
  for (const [u, w] of [[-L / 2, -W / 2], [L / 2, -W / 2], [L / 2, W / 2], [-L / 2, W / 2]]) {
    const p = at(u, 0, w), h = data.heightAt(p.x, p.z);
    g0 = Math.min(g0, h); g1 = Math.max(g1, h);
  }
  const base = g0 - .4, floor = g1 + .25, eave = floor + o.eave;
  const rise = Math.tan(o.pitch) * W / 2, ridge = eave + rise;
  const wall = o.wall, plinth = o.plinth ?? srgb(.55, .54, .5), white = srgb(.93, .93, .9);
  // murs (enduit), soubassement plus sombre
  const corners = [[-L / 2, -W / 2], [L / 2, -W / 2], [L / 2, W / 2], [-L / 2, W / 2]];
  for (let i = 0; i < 4; i++) {
    const [u0, w0] = corners[i], [u1, w1] = corners[(i + 1) % 4];
    const len = Math.hypot(u1 - u0, w1 - w0);
    B.quad(at(u0, base, w0), at(u1, base, w1), at(u1, floor, w1), at(u0, floor, w0), plinth, 7, [[0, 0], [len, 0], [len, floor - base], [0, floor - base]]);
    B.quad(at(u0, floor, w0), at(u1, floor, w1), at(u1, eave, w1), at(u0, eave, w0), i === 1 && o.pignonEst ? o.pignonEst : wall, 3, [[0, 0], [len, 0], [len, eave - floor], [0, eave - floor]]);
  }
  // pignons (aux deux bouts du faîtage)
  for (const s of [-1, 1]) {
    const a = at(s * L / 2, eave, -W / 2), b = at(s * L / 2, eave, W / 2), c = at(s * L / 2, ridge, 0);
    B.tri(a, b, c, s > 0 && o.pignonEst ? o.pignonEst : wall, 3, [0, o.eave], [W, o.eave], [W / 2, o.eave + rise]);
  }
  // toit : deux pans avec débord, épaisseur, rives blanches
  const ov = .45, ovg = .35, th = .18;
  const slope = Math.hypot(W / 2 + ov, (W / 2 + ov) * Math.tan(o.pitch));
  for (const s of [-1, 1]) {
    const ye = eave - ov * Math.tan(o.pitch);
    const p0 = at(-L / 2 - ovg, ye, s * (W / 2 + ov)), p1 = at(L / 2 + ovg, ye, s * (W / 2 + ov));
    const p2 = at(L / 2 + ovg, ridge, 0), p3 = at(-L / 2 - ovg, ridge, 0);
    const up = V3(0, th, 0);
    const t = [p0, p1, p2, p3].map(p => p.clone().add(up));
    B.quad(t[0], t[1], t[2], t[3], o.roof, o.slate ? 13 : 2, [[0, slope], [L + 2 * ovg, slope], [L + 2 * ovg, 0], [0, 0]]);
    B.quad(p0, p1, p2, p3, srgb(.42, .38, .33), 4);                       // sous-face
    B.quad(p0, p1, t[1], t[0], white, 0);                                     // planche d'égout
    for (const e of [0, 1]) {                                                 // rives de pignon, blanches
      const a = e ? p1 : p0, b = e ? p2 : p3;
      B.quad(a, b, b.clone().add(up).add(V3(0, .05, 0)), a.clone().add(up).add(V3(0, .05, 0)), white, 0);
    }
  }
  // Gouttières, descentes avec coude et chevrons sous les débords.
  for(const sign of [-1,1]) {
    const z=sign*(W/2+ov), h=eave-ov*Math.tan(o.pitch);
    const zinc=srgb(.61,.64,.65);
    cylAxis(B,at(-L/2-ovg,h,z),at(L/2+ovg,h,z),.084,zinc,0,9);
    const u=L/2-.14, w=sign*(W/2+.09);
    cylAxis(B,at(u,h,z),at(u,h-.4,w),.057,zinc,0,8);
    cylAxis(B,at(u,h-.4,w),at(u,base,w),.057,zinc,0,8);
    for(let i=0;i<6;i++) {
      const t=i/6, a=at(L/2+.13,ridge-t*(ridge-h)-.13,z*t);
      B.box(a.x,a.y,a.z,.48,.15,.11,ang,srgb(.47,.37,.28),4);
    }
  }
  // faîtage
  B.box(...[at(0, ridge + th - .02, 0)].map(p => [p.x, p.y, p.z])[0], L + 2 * ovg, .14, .26, ang, o.roof.clone().multiplyScalar(.8), 0);
  // fenêtre de toit (velux) sur le pan sud
  if (o.sud?.velux) {
    const [uv, w0, w1, lv] = o.sud.velux, sw = Math.cos(ang) > 0 ? 1 : -1, uu = uv * sw;
    const Y = w => ridge + th + .04 - Math.tan(o.pitch) * w;
    const q = (a, b) => at(uu + a, Y(b), sw * b);
    B.quad(q(-lv / 2 - .06, w1 + .06), q(lv / 2 + .06, w1 + .06), q(lv / 2 + .06, w0 - .06), q(-lv / 2 - .06, w0 - .06), srgb(.3, .3, .3), 0);
    const up = V3(0, .02, 0), r = (a, b) => q(a, b).add(up);
    B.quad(r(-lv / 2, w1), r(lv / 2, w1), r(lv / 2, w0), r(-lv / 2, w0), srgb(.12, .15, .2), 6);
  }
  // ouvertures : fenêtres à cadre blanc, appui, volet roulant (souvent baissé), porte
  const windowAt = (face, u, y0, w, h, shut) => {
    // face : 0 = long pan w<0, 1 = long pan w>0, 2 = pignon u<0, 3 = pignon u>0
    const n = [[0, -1], [0, 1], [-1, 0], [1, 0]][face];
    const P = (a, y, d) => face < 2 ? at(a, y, n[1] * (W / 2 + d)) : at(n[0] * (L / 2 + d), y, a);
    const glass = srgb(.1, .12, .14);
    B.quad(P(u - w / 2, y0, .02), P(u + w / 2, y0, .02), P(u + w / 2, y0 + h, .02), P(u - w / 2, y0 + h, .02), glass, 6, [[0, 0], [w, 0], [w, h], [0, h]]);
    const f = .07;
    if (o.encadrement) {
      // encadrement de pierre claire en saillie autour du cadre blanc (photos de la façade sud)
      const e = f + .14, pierre = srgb(.86, .83, .75);
      for (const [a0, b0, a1, b1] of [[u - w / 2 - e, y0 - e, u + w / 2 + e, y0 - f], [u - w / 2 - e, y0 + h + f, u + w / 2 + e, y0 + h + e],
        [u - w / 2 - e, y0 - f, u - w / 2 - f, y0 + h + f], [u + w / 2 + f, y0 - f, u + w / 2 + e, y0 + h + f]])
        B.quad(P(a0, b0, .045), P(a1, b0, .045), P(a1, b1, .045), P(a0, b1, .045), pierre, 7);
    }
    B.quad(P(u - w / 2 - f, y0 - f, .05), P(u + w / 2 + f, y0 - f, .05), P(u + w / 2 + f, y0, .05), P(u - w / 2 - f, y0, .05), white);
    B.quad(P(u - w / 2 - f, y0 + h, .05), P(u + w / 2 + f, y0 + h, .05), P(u + w / 2 + f, y0 + h + f, .05), P(u - w / 2 - f, y0 + h + f, .05), white);
    B.quad(P(u - w / 2 - f, y0, .05), P(u - w / 2, y0, .05), P(u - w / 2, y0 + h, .05), P(u - w / 2 - f, y0 + h, .05), white);
    B.quad(P(u + w / 2, y0, .05), P(u + w / 2 + f, y0, .05), P(u + w / 2 + f, y0 + h, .05), P(u + w / 2, y0 + h, .05), white);
    if (h > 1) B.quad(P(u - w / 2, y0 + h / 2 - .03, .04), P(u + w / 2, y0 + h / 2 - .03, .04), P(u + w / 2, y0 + h / 2 + .03, .04), P(u - w / 2, y0 + h / 2 + .03, .04), white);
    // appui de fenêtre (pierre claire, en saillie)
    const sill = P(u, y0 - f - .06, .08);
    B.box(sill.x, sill.y, sill.z, w + .3, .06, .16, ang + (face < 2 ? 0 : Math.PI / 2), srgb(.8, .78, .74), 7);
    // volet roulant : lames blanches descendues sur une part de la fenêtre
    if (shut > 0) {
      const hs = h * shut;
      B.quad(P(u - w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h, .06), P(u - w / 2, y0 + h, .06), srgb(.96, .965, .955), 12, [[0, 0], [w, 0], [w, hs], [0, hs]]);
      const box = P(u, y0+h-.045, .096);
      B.box(box.x,box.y,box.z,w+.02,.08,.105,ang+(face<2?0:Math.PI/2),srgb(.74,.75,.73),7);
    }
  };
  const fw = 1.05, fh = 1.25;
  const storeys = o.storeys;
  for (const face of [0, 1, 2, 3]) {
    if (face === 3 && o.blue) {
      // Volets roulants ouverts (demande du propriétaire) : seule la lame du haut reste visible.
      // (vue de l'avenue, mai 2025 : au niveau du trottoir, une petite fenêtre côté sud et la porte du sous-sol, avec son
      // applique, un peu au nord du milieu ; à l'étage deux fenêtres ; au comble une)
      windowAt(face, W * .2, floor + 1.15, .72, .62, 0);
      for (const sign of [-1,1]) windowAt(face,sign*W*.215,floor+3.46,.98,1.52,.06);
      {
        const dp = (a, y) => at(L / 2 + .03, y, a), gd = data.heightAt(dp(-.5, 0).x, dp(-.5, 0).z);
        B.quad(dp(-.05, gd), dp(-.95, gd), dp(-.95, gd + 2.05), dp(-.05, gd + 2.05), srgb(.34, .36, .37), 4, [[0, 0], [.9, 0], [.9, 2.05], [0, 2.05]]);
        B.quad(dp(-.12, gd + .95), dp(-.88, gd + .95), dp(-.88, gd + 1.95), dp(-.12, gd + 1.95), srgb(.12, .15, .18), 6, [[0, 0], [.76, 0], [.76, 1], [0, 1]]);
        const ap = at(L / 2 + .09, gd + 2.35, -.5);
        B.box(ap.x, ap.y, ap.z, .12, .2, .12, ang, srgb(.2, .2, .2), 0);
      }
      windowAt(face,0,eave+.09,.94,1.48,.08);
      continue;
    }
    if(face === 3 && o.solar) {
      for(const sign of [-1,1]) {
        const offset=sign*1.94;
        windowAt(3,offset,floor+1,1.29,1.36,0);
        for(const e of [-1,1]){
          const a=at(L/2+.065,floor+1,offset+e*.97);
          B.box(a.x,a.y,a.z,.085,1.39,.56,ang,white,12);
        }
      }
      continue;
    }
    if (o.sud && face === (Math.cos(ang) > 0 ? 1 : 0)) {
      // façade sud dessinée d'après les photos : ses propres fenêtres (u vers l'est), le reste plein
      const sens = Math.cos(ang) > 0 ? 1 : -1;
      for (const [u, dy, w, h, shut] of o.sud.fenetres) windowAt(face, u * sens, floor + dy, w, h, shut);
      continue;
    }
    const span = face < 2 ? L : W;
    const n = Math.max(1, Math.floor((span - 1.6) / (face < 2 ? 3.2 : 3.4)));
    for (let k = 0; k < storeys; k++) {
      const y0 = floor + .95 + k * 2.75;
      for (let i = 0; i < n; i++) {
        const u = -span / 2 + span * (i + .5) / n;
        if (k === 0 && i === (o.doorAt ?? -1) && face === o.doorFace) continue;
        windowAt(face, u, y0, fw, fh, o.shut ?? (rnd() < .4 ? 1 : rnd() * .6));
      }
    }
    // fenêtre de comble au pignon
    if (face >= 2 && (storeys === 2 || o.attic)) windowAt(face, 0, eave + .45, .8, .9, o.shut ?? .7);
  }
  // au pied du pignon de l'avenue (u > 0) : porte de garage du sous-sol, soupiraux, posés sur le sol
  for (const [a, w, h, kind] of o.sousSol ?? []) {
    const q = (b, y) => at(L / 2 + .03, y, a + b), p0 = q(0, 0), gd = data.heightAt(p0.x, p0.z) + (kind === 'garage' ? .02 : .35);
    B.quad(q(w / 2, gd), q(-w / 2, gd), q(-w / 2, gd + h), q(w / 2, gd + h), kind === 'garage' ? srgb(.95, .95, .93) : srgb(.12, .14, .16), kind === 'garage' ? 12 : 6, [[0, 0], [w, 0], [w, h], [0, h]]);
  }
  // porte d'entrée
  if (o.doorFace != null) {
    const span = o.doorFace < 2 ? L : W;
    const n = Math.max(1, Math.floor((span - 1.6) / (o.doorFace < 2 ? 3.2 : 3.4)));
    const u = -span / 2 + span * ((o.doorAt ?? 0) + .5) / n;
    const nn = [[0, -1], [0, 1], [-1, 0], [1, 0]][o.doorFace];
    const P = (a, y, d) => o.doorFace < 2 ? at(a, y, nn[1] * (W / 2 + d)) : at(nn[0] * (L / 2 + d), y, a);
    B.quad(P(u - .5, floor, .03), P(u + .5, floor, .03), P(u + .5, floor + 2.15, .03), P(u - .5, floor + 2.15, .03), o.door ?? srgb(.36, .24, .16), 4, [[0, 0], [1, 0], [1, 2.15], [0, 2.15]]);
    if (o.perron) {
      // porte vitrée (vitrage dans le haut), perron de 1,5 m, marches de 17 cm le long de la façade vers l'est, rambarde
      // blanche côté jardin, auvent vitré au-dessus de la porte
      B.quad(P(u - .36, floor + .9, .04), P(u + .36, floor + .9, .04), P(u + .36, floor + 2.0, .04), P(u - .36, floor + 2.0, .04), srgb(.12, .15, .18), 6, [[0, 0], [.72, 0], [.72, 1.1], [0, 1.1]]);
      const beton = srgb(.78, .77, .73), side = nn[1], rot = ang;
      const c0 = P(u, 0, .7);
      B.box(c0.x, Math.min(data.heightAt(c0.x, c0.z), floor) - .5, c0.z, 1.6, floor - Math.min(data.heightAt(c0.x, c0.z), floor) + .5, 1.4, rot, beton, 7);
      let k = 0;
      for (let y = floor - .17; k < 14; y -= .17, k++) {
        const c = P(u + .8 + .3 * k + .15, 0, .75), g = data.heightAt(c.x, c.z);
        if (y < g - .05) break;
        B.box(c.x, g - .3, c.z, .3, y - g + .3, 1.1, rot, beton.clone().multiplyScalar(.97 + .05 * rnd()), 7);
      }
      const rail = srgb(.92, .92, .9), r0 = P(u - .75, 0, 1.38), r1 = P(u + .8 + .3 * k, 0, 1.33);
      const y0 = floor + .95, y1 = floor - .17 * k + .95;
      cylAxis(B, V3(r0.x, y0, r0.z), V3(r1.x, y1, r1.z), .025, rail, 0, 6);
      for (let i = 0; i <= 4; i++) { const t = i / 4, x = r0.x + (r1.x - r0.x) * t, z = r0.z + (r1.z - r0.z) * t, y = y0 + (y1 - y0) * t;
        cylAxis(B, V3(x, y - .95, z), V3(x, y, z), .02, rail, 0, 6); }
      const a0 = P(u, floor + 2.45, .55);
      B.box(a0.x, a0.y, a0.z, 1.7, .05, 1.1, rot, srgb(.82, .86, .88), 6);
      void side;
    }
  }
  // cheminées de brique, près du faîtage
  for (const [u, w] of o.chimneys ?? [[L * .3, W * .12]]) {
    const p = at(u, 0, w);
    const yb = eave + (W / 2 - Math.abs(w)) * Math.tan(o.pitch) - .3;
    const chimneyTop = o.blue ? yb + 2.05 : ridge + .75;
    B.box(p.x, yb, p.z, .42, chimneyTop - yb, .42, ang, srgb(.72, .43, .31), 8);
    for (const dh of [0,.24]) B.box(p.x,chimneyTop+dh,p.z,.56,.061,.56,ang,srgb(.3,.31,.3),7);
    B.cyl(p.x,chimneyTop,p.z,.12,.12,.24,srgb(.24,.23,.19),0,8);
  }
  // panneaux solaires sur un pan (le pan s = side), rangée de panneaux noirs
  if (o.solar) {
    const {side, u0, u1, rows} = o.solar;
    const t = Math.tan(o.pitch);
    const d0 = W / 2 - .6, d1 = d0 - rows * 1.7 * Math.cos(o.pitch);
    const P = (u, d) => at(u, eave + (W / 2 - d) * t + .32, side * d);
    B.quad(P(u0, d0), P(u1, d0), P(u1, d1), P(u0, d1), srgb(.05, .06, .08), 5, [[0, 0], [u1 - u0, 0], [u1 - u0, rows * 1.7], [0, rows * 1.7]]);
  }
  if (o.skylights) {
    // Bord en zinc, vitrage légèrement en retrait dans le pan ouvert sur la rue.
    for(const [u,w] of [[-2.27,3.54],[.055,1.57],[3.77,2.4]]) {
      const point = (a,b,offset) => at(a,eave+th+(W/2-b)*Math.tan(o.pitch)+offset,b);
      const slice = (A,D,offset,col,pat) => B.quad(point(u-A,w-D,offset),point(u+A,w-D,offset),
        point(u+A,w+D,offset),point(u-A,w+D,offset),col,pat);
      slice(.651,.58,.051,srgb(.368,.371,.36),7);
      slice(.567,.487,.068,srgb(.2,.32,.334),6);
    }
  }
  // parabole
  if (o.dish) {
    const p = at(o.dish[0], 0, o.dish[1]);
    const y = eave + (W / 2 - Math.abs(o.dish[1])) * Math.tan(o.pitch) + .7;
    B.cyl(p.x, y - .6, p.z, .025, .025, .7, srgb(.6, .6, .6), 0, 5);
    B.blob(p.x, y + .1, p.z, .32, .32, .06, srgb(.85, .85, .83), () => .5, 0, 1);
  }
  return {eave, ridge, floor};
}

// ---------------------------------------------------------------------------------------------
// Le club de la base de voile (BD TOPO : bâtiment de plain-pied, 4,9 m, emprise en redans) : bardage nervuré blanc cassé, murs légèrement
// fruités, toit plat derrière un acrotère. Sur la façade du lac (IMG_6511, regardée comme référence) : deux enseignes
// violettes « Base de Voile », un panneau de bardeaux de bois, l'entrée vitrée, trois hublots, un mât à drapeau.
function inPoly(x, z, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
  }
  return c;
}
function clubhouse(B, group, data, ring, flags) {
  let g0 = Infinity, cx = 0, cz = 0;
  for (const [x, z] of ring) { g0 = Math.min(g0, data.heightAt(x, z)); cx += x / ring.length; cz += z / ring.length; }
  const base = g0 - .3, eave = g0 + 3.7, top = eave + .5;
  // bardage blanc cassé un peu gris (IMG_6511 : sRGB 205, 203, 196 à l'ombre du ciel couvert)
  // bardage crème (photos du club : blanc cassé chaud, net au soleil)
  const white = srgb(.95, .925, .86), cap = srgb(.62, .62, .6);
  // murs fruités : le haut rentre de 12 cm vers l'intérieur
  const inward = ring.map(([x, z]) => { const dx = cx - x, dz = cz - z, d = Math.hypot(dx, dz) || 1; return [dx / d * .12, dz / d * .12]; });
  const edges = [];
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length, [x1, z1] = ring[i], [x2, z2] = ring[j];
    const L = Math.hypot(x2 - x1, z2 - z1);
    let nx = (z2 - z1) / L, nz = -(x2 - x1) / L;
    if (inPoly((x1 + x2) / 2 + nx * .3, (z1 + z2) / 2 + nz * .3, ring)) { nx = -nx; nz = -nz; }
    edges.push({x1, z1, x2, z2, L, nx, nz, i, j});
    const a = V3(x1, base, z1), b = V3(x2, base, z2), c = V3(x2 + inward[j][0], eave, z2 + inward[j][1]), d = V3(x1 + inward[i][0], eave, z1 + inward[i][1]);
    B.quad(a, b, c, d, white, 11, [[0, 0], [L, 0], [L, eave - base], [0, eave - base]]);
    // acrotère (au-dessus du toit plat) et sa couvertine
    const c2 = c.clone().setY(top), d2 = d.clone().setY(top);
    B.quad(d, c, c2, d2, white.clone().multiplyScalar(.97), 3, [[0, 0], [L, 0], [L, .5], [0, .5]]);
    B.quad(d2, c2, c2.clone().add(V3(-nx * .25, .04, -nz * .25)), d2.clone().add(V3(-nx * .25, .04, -nz * .25)), cap, 7);
    // soubassement gris, salissures du bas de mur
    B.quad(a, b, V3(x2 + inward[j][0] * .1, base + .55, z2 + inward[j][1] * .1), V3(x1 + inward[i][0] * .1, base + .55, z1 + inward[i][1] * .1), srgb(.6, .6, .58), 7);
  }
  // toit plat (gravillons), un peu sous l'acrotère
  const shape = ring.map(([x, z]) => new T.Vector2(x, z));
  for (const f of T.ShapeUtils.triangulateShape(shape, [])) {
    const [a, b, c] = f.map(k => V3(ring[k][0] + inward[k][0], top - .35, ring[k][1] + inward[k][1]));
    B.tri(a, c, b, srgb(.33, .33, .32), 7, [a.x, a.z], [c.x, c.z], [b.x, b.z]);
  }
  // façade du lac : arêtes dont la normale regarde vers 121° (± 45°), repérées le long de l'axe du bâtiment (cap 31°)
  const facing = 121 * Math.PI / 180, ax = Math.sin(31 * Math.PI / 180), az = -Math.cos(31 * Math.PI / 180);
  const lake = edges.filter(e => e.L > 1.5 && (e.nx * Math.sin(facing) - e.nz * Math.cos(facing)) > Math.cos(45 * Math.PI / 180));
  const sp = (x, z) => x * ax + z * az;
  let s0 = Infinity, s1 = -Infinity;
  for (const [x, z] of ring) { s0 = Math.min(s0, sp(x, z)); s1 = Math.max(s1, sp(x, z)); }
  // point de façade : fraction f de l'axe (0 au sud, 1 au nord), hauteur y au-dessus du sol, décalage d hors du mur
  const onFacade = (f, y, d = .04) => {
    const s = s0 + f * (s1 - s0);
    let best = null;
    for (const e of lake) {
      const a = sp(e.x1, e.z1), b = sp(e.x2, e.z2);
      const t = (s - a) / (b - a);
      const tt = Math.max(0, Math.min(1, t)), miss = Math.abs(t - tt) * e.L;
      if (!best || miss < best.miss) best = {e, t: tt, miss};
    }
    const {e, t} = best, fr = (y - (base + .3)) / (eave - base - .3);
    // le mur fruité rentre avec la hauteur
    const x = e.x1 + (e.x2 - e.x1) * t - e.nx * .12 * Math.max(0, fr) + e.nx * d, z = e.z1 + (e.z2 - e.z1) * t - e.nz * .12 * Math.max(0, fr) + e.nz * d;
    return {p: V3(x, g0 + y, z), e};
  };
  const panel = (f0, f1, y0, y1, color, pat, d = .05) => {
    const a = onFacade(f0, y0, d), b = onFacade(f1, y0, d), c = onFacade(f1, y1, d), dd = onFacade(f0, y1, d);
    const w = a.p.distanceTo(b.p);
    B.quad(a.p, b.p, c.p, dd.p, color, pat, [[0, 0], [w, 0], [w, y1 - y0], [0, y1 - y0]]);
  };
  // panneau de bardeaux de bois (rangs de bardeaux : motif bois, teinte chaude)
  panel(.375, .53, .3, 3.3, srgb(.5, .34, .2), 4);
  for (let k = 0; k < 12; k++) panel(.375, .53, .3 + k * .25, .32 + k * .25, srgb(.28, .18, .1), 0, .06);
  // entrée vitrée, cadre alu
  panel(.53, .63, 0, 2.6, srgb(.55, .56, .57), 0, .05);
  panel(.537, .623, .05, 2.5, srgb(.1, .12, .14), 6, .06);
  panel(.578, .585, .05, 2.5, srgb(.55, .56, .57), 0, .07);
  // trois hublots
  for (const f of [.7, .755, .81]) {
    const c = onFacade(f, 1.75, .06), e = c.e;
    const ux = (e.x2 - e.x1) / e.L, uz = (e.z2 - e.z1) / e.L;
    const P = (a, r) => V3(c.p.x + ux * Math.cos(a) * r, c.p.y + Math.sin(a) * r, c.p.z + uz * Math.cos(a) * r);
    for (let i = 0; i < 20; i++) {
      const a0 = i / 20 * Math.PI * 2, a1 = (i + 1) / 20 * Math.PI * 2;
      B.quad(P(a0, .3), P(a1, .3), P(a1, .38), P(a0, .38), srgb(.7, .71, .72), 0);
      B.tri(c.p, P(a0, .3), P(a1, .3), srgb(.12, .15, .18), 6, [.3, .3], [.3 + .3 * Math.cos(a0), .3 + .3 * Math.sin(a0)], [.3 + .3 * Math.cos(a1), .3 + .3 * Math.sin(a1)]);
    }
  }
  // deux enseignes violettes « Base de Voile »
  for (const [f, w] of [[.14, 2.6], [.745, 3]]) {
    const c = onFacade(f, 3.05, .08);
    // (photos : « Base de Voile » en grand, « Jean-Marie Savet » en italique dessous, logo Vesoul agglo à droite)
    const m = signMesh(['Base de Voile', 'Jean-Marie Savet'], {w: w * 1.25, h: w * .3, bg: '#6a3a91', fg: '#ffffff', sizes: [.5, .24], reserve: .24,
      picto(c, W, H) { c.fillStyle = '#fff'; c.beginPath(); c.arc(W - H * .52, H * .5, H * .38, 0, 7); c.fill();
        c.fillStyle = '#c42821'; c.beginPath(); c.moveTo(W - H * .62, H * .7); c.lineTo(W - H * .52, H * .22); c.lineTo(W - H * .4, H * .7); c.fill(); }});
    group.add(placeSign(m, c.p.x, c.p.y, c.p.z, c.e.nx, c.e.nz));
  }
  // mât à drapeau devant l'aile nord, drapeau tricolore
  {
    const c = onFacade(.95, 0, 2.2), y = data.heightAt(c.p.x, c.p.z);
    B.cyl(c.p.x, y, c.p.z, .055, .035, 9, srgb(.86, .86, .86), 0, 8);
    flags.add(c.p.x, y + 8.95, c.p.z, 1.89, 1.26);
  }
}

// Kiosque de l'aire (BD TOPO : petit bâtiment de 2,4 m) : bardage de bois à claire-voie, toit plat débordant.
function kiosk(B, data, ring) {
  let g0 = Infinity, cx = 0, cz = 0;
  for (const [x, z] of ring) { g0 = Math.min(g0, data.heightAt(x, z)); cx += x / ring.length; cz += z / ring.length; }
  const r = minRect(ring), y0 = g0 - .2, H = 2.7;
  const wood = srgb(.5, .37, .24);
  B.box(r.cx, y0, r.cz, r.L, H + .2, r.W, r.ang, wood, 4, false);
  // lames verticales (ombres entre les lames)
  const ca = Math.cos(r.ang), sa = Math.sin(r.ang);
  for (const side of [-1, 1]) for (let k = -r.L / 2 + .15; k < r.L / 2; k += .15) {
    B.box(r.cx + ca * k - sa * side * (r.W / 2 + .01), y0 + .1, r.cz + sa * k + ca * side * (r.W / 2 + .01), .025, H, .02, r.ang, srgb(.22, .15, .09), 0);
  }
  // guichet sur la face ouest (vers l'avenue)
  const side = Math.sin(r.ang) > 0 ? 1 : -1;
  B.box(r.cx - sa * side * (r.W / 2 + .03), y0 + 1.1, r.cz + ca * side * (r.W / 2 + .03), 1.4, .9, .03, r.ang, srgb(.08, .09, .1), 6);
  // toit plat débordant, rive sombre
  B.box(r.cx, y0 + H + .2, r.cz, r.L + .7, .22, r.W + .7, r.ang, srgb(.25, .25, .25), 7);
  return {cx, cz, g0};
}

// Rectangle d'aire minimale d'un contour (axe le plus long = faîtage).
function minRect(ring) {
  let best = null;
  for (let i = 0; i < ring.length; i++) {
    const [x1, z1] = ring[i], [x2, z2] = ring[(i + 1) % ring.length];
    const a = Math.atan2(z2 - z1, x2 - x1), c = Math.cos(a), s = Math.sin(a);
    let u0 = Infinity, u1 = -Infinity, w0 = Infinity, w1 = -Infinity;
    for (const [x, z] of ring) { const u = x * c + z * s, w = -x * s + z * c; u0 = Math.min(u0, u); u1 = Math.max(u1, u); w0 = Math.min(w0, w); w1 = Math.max(w1, w); }
    const area = (u1 - u0) * (w1 - w0);
    if (!best || area < best.area) {
      const um = (u0 + u1) / 2, wm = (w0 + w1) / 2;
      best = {area, cx: um * c - wm * s, cz: um * s + wm * c, ang: a, L: u1 - u0, W: w1 - w0};
    }
  }
  if (best.W > best.L) { [best.L, best.W] = [best.W, best.L]; best.ang += Math.PI / 2; }
  if (Math.cos(best.ang) < 0) best.ang += Math.PI;
  return best;
}

// ---------------------------------------------------------------------------------------------
// Tracé de l'avenue, du nord au sud (lu sur l'orthophoto). d > 0 : côté est (le lac).
const AXIS = [[-762.5, -352], [-761.5, -338], [-757.5, -328.5], [-751.8, -320], [-747.3, -310], [-745.8, -302], [-743.32,-295], [-742.39, -289], [-742.75,-280],
  [-744.07,-275.54],[-746.06,-266],[-748.25,-256],[-750.8,-242.49],[-753.42,-227],[-755.59,-215],
  [-757.44,-200],[-759.75,-181],[-762.21,-155]];
const HALF = 3.37;

export function createStreet(data, {low, orthoColor} = {}) {
  const group = new T.Group();
  group.name = 'avenue';
  let seed = 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const B = new Builder();
  const flags=flagRig(group);
  const ground = (x, z) => data.heightAt(x, z);

  // --- l'axe : points réguliers (tous les 0,5 m), tangente et normale
  const curve = new T.CatmullRomCurve3(AXIS.map(([x, z]) => V3(x, 0, z)), false, 'centripetal');
  const len = curve.getLength(), N = Math.ceil(len / .5);
  const S = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = curve.getPointAt(t), d = curve.getTangentAt(t);
    S.push({s: t * len, x: p.x, z: p.z, nx: d.z, nz: -d.x});
  }
  const sAtZ = z => { let best = 0; for (let i = 0; i < S.length; i++) if (Math.abs(S[i].z - z) < Math.abs(S[best].z - z)) best = i; return best; };
  const off = (i, d) => [S[i].x + S[i].nx * d, S[i].z + S[i].nz * d];
  // hauteur de l'enrobé : le relief lissé sur la largeur de la chaussée
  const roadY = S.map((p, i) => {
    let h = 0;
    for (const d of [-HALF, 0, HALF]) h += ground(...off(i, d));
    return h / 3;
  });
  for (let k = 0; k < 3; k++) for (let i = 1; i < S.length - 1; i++) roadY[i] = (roadY[i - 1] + 2 * roadY[i] + roadY[i + 1]) / 4;
  // Le profil moyen ne doit pas faire passer l'enrobé sous le relief du virage.
  for(let i=0;i<=N;i++) for(let d=-HALF;d<=HALF;d+=.5)
    roadY[i]=Math.max(roadY[i],ground(...off(i,d))-.022);
  // bande de i0 à i1 entre d0 et d1 (fonctions possibles de i)
  const band = (i0, i1, d0, d1, y, color, pat) => {
    const D0 = typeof d0 === 'function' ? d0 : () => d0, D1 = typeof d1 === 'function' ? d1 : () => d1;
    const Y = typeof y === 'function' ? y : () => y;
    for (let i = i0; i < i1; i++) {
      const a = off(i, D0(i)), b = off(i, D1(i)), c = off(i + 1, D1(i + 1)), e = off(i + 1, D0(i + 1));
      B.quad(V3(a[0], Y(i, D0(i)), a[1]), V3(b[0], Y(i, D1(i)), b[1]), V3(c[0], Y(i + 1, D1(i + 1)), c[1]), V3(e[0], Y(i + 1, D0(i + 1)), e[1]), color, pat,
        [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [e[0], e[1]]]);
    }
  };
  const asphalt = srgb(.51, .49, .47), darkAsphalt = srgb(.41, .385, .36), granite = srgb(.62, .61, .58), paint = srgb(.92, .92, .88), yellow = srgb(.95, .78, .1);
  const last = S.length - 1;

  // --- la chaussée
  band(0, last, -HALF, HALF, (i, d) => roadY[i] + .06, asphalt, 1);
  // axe en tirets (3 m / 5 m), ligne continue dans le virage du nord
  const iCurve = sAtZ(-300);
  for (let i = 0; i < last; i++) {
    const s = S[i].s;
    if (i < iCurve || (s % 8) < 3) band(i, i + 1, -.065, .065, (k) => roadY[k] + .075, paint, 10);
  }
  // Peinture à l'entrée de la base, à la jonction de la voie prioritaire.
  band(sAtZ(-295.6),sAtZ(-285),HALF-.412,HALF-.063,i=>roadY[i]+.124,paint,10);
  // passages piétons : bandes de 0,5 m parallèles à l'axe, 2,5 m de long
  const zebra = (zc, d0, d1) => {
    const ic = sAtZ(zc), i0 = ic - 2, i1 = ic + 3;
    for (let d = d0 + .25; d + .5 <= d1; d += 1) band(i0, i1, d, d + .5, k => roadY[k] + .078, paint, 10);
  };
  zebra(-242.45, -HALF, HALF);

  // Deux demi-zigzags au droit des arrêts, chacun de son côté de l’axe.
  for (const sens of [-1,1]) {
    const i0 = sAtZ(-238.94), i1 = sAtZ(-223.4), step = 8;
    for (let i = i0; i < i1; i++) {
      const k = (i - i0) % step, up = Math.floor((i - i0) / step) % 2;
      const f0 = k / step, f1 = (k + 1) / step;
      const zig = f => sens * (.22 + (HALF - .58) * (up ? 1-f : f));
      const d0 = zig(f0), d1 = zig(f1);
      band(i, i + 1, k2 => (k2 === i ? d0 : d1) - .08, k2 => (k2 === i ? d0 : d1) + .08, k2 => roadY[k2] + .078, yellow, 10);
    }
    band(i0, i1, sens*(HALF - .42), sens*(HALF - .3), k => roadY[k] + .078, yellow, 10);
  }
  // bordures de granit des deux côtés (dessus et face), avec caniveau
  const j0=sAtZ(-295.6),j1=sAtZ(-284.8);
  const roadRanges=[[0,j0],[j1,sAtZ(-257.87)],[sAtZ(-247.95),sAtZ(-202.6)],[sAtZ(-191.54),last]];
  const entreeNord = sAtZ(-221.5), entreeSud = sAtZ(-210.5);
  const ouest = [[0, entreeNord], [entreeSud, last]];
  // Bateaux à plat dans l'axe du passage piéton, des deux côtés.
  const passage=sAtZ(-242.45);
  const bateau=i=>T.MathUtils.smoothstep(Math.abs(i-passage-.5),2.6,6);
  const trottoir = i => roadY[i]+.06+.14*bateau(i)*T.MathUtils.smoothstep(Math.min(Math.abs(i-entreeNord),Math.abs(i-entreeSud)),0,5);
  for (const side of [-1, 1]) {
    const ranges = side>0 ? roadRanges : ouest;
    const haut = side>0 ? i => roadY[i]+.06+.14*bateau(i) : trottoir;
    const dIn = side * HALF, dOut = side * (HALF + .16);
    for(const [a,b] of ranges) band(a,b,dIn,dOut,haut,granite,7);
    for (let i = 0; i < last; i++) {
      if(!ranges.some(([a,b])=>i>=a&&i<b)) continue;
      const a = off(i, dIn), b = off(i + 1, dIn);
      B.quad(V3(a[0], roadY[i] + .06, a[1]), V3(b[0], roadY[i + 1] + .06, b[1]), V3(b[0], haut(i + 1), b[1]), V3(a[0], haut(i), a[1]), granite, 7);
    }
    // caniveau : bande de pavés plus claire au pied de la bordure
    for (const [a,b] of ranges) band(a, b, side * (HALF - .3), side * HALF, (i) => roadY[i] + .065, srgb(.5, .49, .46), 7);
  }
  // Pas d'arête bleue ou de raccord à nu entre les rubans et le terrain.
  const sidewalkColor = srgb(.45,.431,.41);
  band(sAtZ(-312.2),sAtZ(-298.8),-HALF-3.1,-HALF-.155,i=>roadY[i]+.191,sidewalkColor,1);
  // --- côté ouest : le grand trottoir d'enrobé sombre devant les jardins (de z -279 à -200)
  const iN = sAtZ(-279), iS = sAtZ(-200);
  const nord = off(entreeNord,-HALF), sud = off(entreeSud,-HALF);
  const sol = (x,z) => Math.max(data.groundAt(x,z), ground(x,z)) + (.065 + .095*(1-T.MathUtils.smoothstep(x,-840,-834)));
  const niveau = t => {
    const i = entreeNord + (entreeSud-entreeNord)*t, k = Math.floor(i);
    return T.MathUtils.lerp(roadY[k],roadY[k+1],i-k) + .06;
  };
  impasse(B,{nord,sud,niveau,sol});
  // Les bords extérieurs suivent le pan coupé. La dernière rangée de
  // chaque trottoir est commune à la rive de l'impasse, sans ressaut.
  const contour = [[-757.3,-281],[-757.4,-258.2],[-761,-258],[-761,-251.3], ...jardin];
  const bord = (i, cote) => {
    if (i===entreeNord) return jardin.at(-1);
    if (i===entreeSud) return [sud[0] + (-773.46-sud[0])*.43, sud[1] + (-216.35-sud[1])*.43];
    if (cote === 1) return off(i,-HALF-2 - 4.2*(1-T.MathUtils.smoothstep(i,entreeSud,iS)));
    // Intersection de la normale à la route avec la limite des jardins.
    const {x,z,nx,nz}=S[i];
    for (let k=1; k<contour.length; k++) {
      const [x0,z0]=contour[k-1], [x1,z1]=contour[k];
      const dx=x1-x0, dz=z1-z0, t=((z-z0)*nx-(x-x0)*nz)/(dz*nx-dx*nz);
      if (t>=0 && t<=1) return [x0+t*dx,z0+t*dz];
    }
    return i>entreeNord-5 ? jardin.at(-1) : off(i,-HALF-2);
  };
  for (const [a,b,cote] of [[iN,entreeNord,-1],[entreeSud,iS,1]]) {
    const at = (i,t) => {
      const [x0,z0] = off(i,-HALF-.16), [x1,z1] = bord(i,cote);
      const x = x0+t*(x1-x0), z = z0+t*(z1-z0);
      const u = Math.min(Math.abs(i-entreeNord),Math.abs(i-entreeSud));
      const distance = Math.hypot(x-x0,z-z0)+.16;
      const h = Math.max(sol(x,z)+.04,trottoir(i));
      const surface = T.MathUtils.lerp(trottoir(i),h,Math.min(1,distance/2));
      const seuil = T.MathUtils.lerp(roadY[i]+.06, sol(x,z)+.035*Math.min(1,distance/6), Math.min(1,distance/1.8));
      return V3(x,T.MathUtils.lerp(seuil,surface,Math.min(1,u/4)),z);
    };
    for(let i=a;i<b;i++)for(let j=0;j<20;j++){
      const pts=[at(i,j/20),at(i,(j+1)/20),at(i+1,(j+1)/20),at(i+1,j/20)];
      B.quad(...pts,darkAsphalt,1,pts.map(v=>[v.x,v.z]));
    }
  }
  // trottoir ordinaire ailleurs (1,8 m)
  band(0, iN, -(HALF + 2), -(HALF + .16), (i) => roadY[i] + .2, srgb(.42, .41, .4), 1);
  band(iS, last, -(HALF + 2), -(HALF + .16), (i) => roadY[i] + .2, srgb(.42, .41, .4), 1);
  // L'aire et ses deux raccordements sont indépendants du profil de l'avenue.
  for(const [a,b] of [[0,j0],[j1,sAtZ(-257.87)],[sAtZ(-190),last]])
    band(a,b,HALF+.16,HALF+1.79,i=>roadY[i]+.06+.13*T.MathUtils.smoothstep(Math.min(Math.abs(i-a),Math.abs(i-b)),0,5),srgb(.44,.43,.41),1);
  // Interpolation sur l'arête est, pour éviter des marches aux accès.
  const east=S.map((v,i)=>{const [x,z]=off(i,HALF);return {x,z,y:roadY[i]};});
  const interpolate=(z,coord)=>{
    let i=sAtZ(z);
    while(i>0&&east[i].z>z)i--;
    while(i<last-1&&east[i+1].z<z)i++;
    const a=east[i],b=east[Math.min(i+1,last)];
    return T.MathUtils.lerp(a[coord],b[coord],(z-a.z)/(b.z-a.z||1));
  };
  const finVoirie=motorhomeArea(B,group,data,{signMesh,placeSign,cylAxis,
    roadHeight:z=>interpolate(z,'y'),roadEdge:z=>interpolate(z,'x')});
  const departPassage=B.pos.length;
  // Le passage rejoint l'allée de l'aire par-dessus la bande engazonnée.
  // Couper les deux extrémités selon leurs profils réels.
  const raccord = (i,t) => {
    const [x,z]=off(i,HALF+.16+5.25*t);
    const y0=roadY[i]+.06+.14*bateau(i), y1=data.groundAt(x,z)+.122-.017*T.MathUtils.smoothstep(t,.87,1);
    return V3(x,T.MathUtils.lerp(y0,y1,T.MathUtils.smoothstep(t,0,.92)),z);
  };
  for(let i=passage-2;i<passage+3;i++) for(let j=0;j<10;j++) {
    B.quad(raccord(i,j/10),raccord(i,(j+1)/10),raccord(i+1,(j+1)/10),raccord(i+1,j/10),sidewalkColor,1);
  }

  accotements(data,B,finVoirie,departPassage,low);

  // --- mobilier : bornes, bacs à fleurs, lampadaires, arrêt de car
  const concrete = srgb(.6, .58, .55);
  for (const z of [-249.5, -253.5, -266, -270, -275.5, -240, -236]) {
    const i = sAtZ(z), [x, zz] = off(i, -(HALF + .75));
    B.dome(x, roadY[i] + .2, zz, .27, concrete.clone().multiplyScalar(.9 + .2 * rnd()));
  }
  const planter = (x, z, rot) => {
    const y = Math.max(ground(x,z),roadY[sAtZ(z)]+.19);
    const local=(u,h,w)=>V3(x+u*Math.cos(rot)-w*Math.sin(rot),y+h,z+u*Math.sin(rot)+w*Math.cos(rot));
    const box=(u,h,w,l,v,d,c)=>{const a=local(u,h,w); B.box(a.x,a.y,a.z,l,v,d,rot,c,4);};
    box(0,.1,0,1.1,.58,1.1,srgb(.16,.12,.08));
    for (const sign of [-1,1]) {
      for (const z of [-.55,.55]) box(sign*.55,-.03,z,.075,.76,.075,srgb(.36,.25,.16));
      for(let j=0;j<7;j++){
        const color=srgb(.535,.37,.255).multiplyScalar(.77+.24*Math.cos(17*j+x));
        box(sign*.55,.08+j*.091,0,.038,.086,1.05,color);
        box(0,.08+j*.091,sign*.55,1.05,.086,.038,color);
      }
      box(sign*.57,.715,0,.11,.047,1.24,srgb(.45,.32,.21));
      box(0,.715,sign*.57,1.04,.047,.11,srgb(.45,.32,.21));
    }
    for (let i=0;i<12;i++) {
      const a=i*2.4, radius=.42*Math.sqrt(i/12);
      const apex=local(radius*Math.cos(a),.82+.2*Math.cos(3*a),radius*Math.sin(a));
      B.blob(apex.x,apex.y,apex.z,.18,.29,.15,i%5 ? srgb(.32,.42,.18) : srgb(.34,.115,.175),rnd,9,1);
    }
    // un buis taillé en boule et des graminées (fétuque, pennisetum) en touffes fines
    B.blob(x, y + .72, z, .34, .32, .34, srgb(.16, .27, .08), rnd, 9, 2);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * 6.28 + rnd(), r = .32 + .08 * rnd();
      B.tuft(x + Math.cos(a) * r, y + .72, z + Math.sin(a) * r, .45 + .25 * rnd(), .18, k % 2 ? srgb(.5, .48, .3) : srgb(.36, .45, .25), rnd, 70);
    }
  };
  planter(-760.43, -242.29, -.25);
  planter(-755.86, -255.61, -.11);
  planter(-741.3, -284, 0);
  const lamps = [];
  const pole = srgb(.24, .28, .27);
  const lamp = (x, z, dir) => {
    const y = ground(x, z) + .15, H = 8.5;
    B.cyl(x, y, z, .11, .07, H, pole, 0, 8);
    B.cyl(x, y, z, .14, .14, .5, pole, 0, 8);
    // crosse : deux tronçons vers la chaussée, tête plate
    const hx = x + dir[0] * 1.3, hz = z + dir[1] * 1.3;
    const a = V3(x, y + H - .05, z), b = V3(x + dir[0] * .6, y + H + .2, z + dir[1] * .6), c = V3(hx, y + H + .25, hz);
    for (const [p, q] of [[a, b], [b, c]]) {
      const m = p.clone().add(q).multiplyScalar(.5), l = p.distanceTo(q);
      B.box(m.x, m.y - .04, m.z, l, .08, .08, Math.atan2(q.z - p.z, q.x - p.x), pole, 0);
    }
    B.box(hx, y + H + .12, hz, .65, .16, .3, Math.atan2(dir[1], dir[0]), pole, 0);
    lamps.push(V3(hx, y + H + .08, hz));
  };
  for (const z of [-251.25, -276.8, -224, -205]) {
    const i = sAtZ(z), [x, zz] = off(i, -(HALF + .6));
    lamp(x, zz, [S[i].nx, S[i].nz]);
  }
  for (const z of [-275]) {
    const i = sAtZ(z), [x, zz] = off(i, HALF + 1.2);
    lamp(x, zz, [-S[i].nx, -S[i].nz]);
  }
  {
    // poteau d'arrêt de car, jaune, avec son panneau
    const i = sAtZ(-235.41), [x, z] = off(i, HALF + .55), y = roadY[i] + .2;
    B.cyl(x, y, z, .045, .045, 2.6, yellow, 0, 6);
    B.box(x, y + 2.05, z, .06, .55, .45, Math.atan2(S[i].nz, S[i].nx), srgb(.95, .85, .2), 0);
    B.box(x, y + 1.55, z, .07, .4, .3, Math.atan2(S[i].nz, S[i].nx), srgb(.9, .9, .88), 0);
    // les deux faces du panneau : « BUS » sur un pictogramme d'autocar, « Arrêt » dessous ; fiche horaire en lignes grises
    const bus = (g, W, H) => {
      g.fillStyle = '#1d2a3a'; const bw = W * .56, bh = H * .3, bx = (W - bw) / 2, by = H * .08;
      g.fillRect(bx, by, bw, bh); g.fillStyle = '#f2d43a'; for (let q = 0; q < 3; q++) g.fillRect(bx + bw * (.08 + q * .3), by + bh * .15, bw * .24, bh * .4);
      g.fillStyle = '#1d2a3a'; for (const u of [.22, .78]) { g.beginPath(); g.arc(bx + bw * u, by + bh, bh * .16, 0, 7); g.fill(); }
    };
    const horaire = (g, W, H) => { g.fillStyle = '#9aa0a4'; for (let q = 0; q < 9; q++) g.fillRect(W * .1, H * (.22 + q * .075), W * (.5 + .3 * ((q * 7) % 5) / 5), H * .025); };
    for (const e of [1, -1]) {
      const nx = S[i].nx * e, nz = S[i].nz * e;
      group.add(placeSign(signMesh(['', 'BUS', 'Arrêt'], {w: .43, h: .53, bg: '#f2d43a', fg: '#1d2a3a', sizes: [.2, .2, .15], picto: bus}),
        x + nx * .032, y + 2.05 + .275, z + nz * .032, nx, nz));
      group.add(placeSign(signMesh(['Horaires', '', '', '', '', ''], {w: .28, h: .38, bg: '#f4f4f1', fg: '#2a2f33', sizes: [.1, .01, .01, .01, .01, .01], picto: horaire}),
        x + nx * .037, y + 1.55 + .2, z + nz * .037, nx, nz));
    }
  }

  {
    const i=sAtZ(-226.5), [x,z]=off(i,-HALF-.465), y=roadY[i]+.185;
    B.box(x,y,z,.194,2.573,.206,-.12,yellow);
    B.box(x,y+2.275,z,.229,.32,.384,-.12,granite,7);
    B.box(x,y+.823,z,.214,.55,.324,-.12,srgb(.86,.875,.87),3);
  }

  // Axe vers l'avant du véhicule. Les lignes du parking et l'enrobé suivent
  // des altitudes différentes sur l'aire et devant les ateliers.
  function park(o,x,z,angle,club=false) {
    const solClub=club && x> -739;
    const y = club ? ground(x,z)+(solClub?.009:.108) : Math.max(ground(x,z),roadY[sAtZ(z)])+.1;
    o.position.set(x,y,z);
    o.rotation.y = -angle;
    if(solClub) {
      const c=Math.cos(angle), s=Math.sin(angle);
      const y=(u,v)=>ground(x+u*c-v*s,z+u*s+v*c);
      o.rotation.set(-Math.atan((y(0,.82)-y(0,-.82))/1.64),-angle,Math.atan((y(1.63,0)-y(-1.63,0))/3.26),'YXZ');
      o.userData.obstacle=true;
    }
    group.add(o);
  }
  park(van('atelier'),-694.97,-331.94,-.805,true);
  park(passengerCar(0x3f454e,4.35),-702.6,-317.7,-.86,true);
  park(passengerCar(0x743c38,4.13),-722.55,-342.16,-.21,true);
  park(passengerCar(0xb7b9b4,4.06),-721.44,-336.98,2.93,true);
  park(passengerCar(0x464d55),-759.32,-307.43,-.234,true);

  // Au virage, l'IGN réunit plusieurs pans et garages en une seule emprise.
  // Pignons, faîtages, angles de haies et ouvrants d'après la vue vers le nord.
  const bend = new Set(['-775,-312','-728,-307','-729,-315','-753,-327','-749,-332','-741,-326','-748,-347']);
  const cottage = (cx,cz,ang,L,W,eave,pitch,wall,roof,extra={}) =>
    house(B,data,{cx,cz,ang,L,W,eave,pitch,wall:new T.Color(wall),roof:new T.Color(roof),storeys:1,
      doorFace:1, doorAt:0, chimneys:[],shut:.17,...extra},rnd);
  // Deux pavillons récents aux tuiles plates anthracite et la maison derrière.
  cottage(-731.1,-311.9,-.146,14.4,9.23,3.06,.617,0xf2eee3,0x514f50,{doorFace:3,slate:true});
  cottage(-724.1,-317.8,1.42,11.9,7.77,3.21,.565,0xe8e5df,0x575258,{slate:true});
  cottage(-746.8,-331.5,.118,13.87,10.48,2.96,.513,0xe9e6d9,0x444349,{slate:true});
  cottage(-746.3,-345.4,-1.45,12.76,8.52,3.35,.61,0xe5ddd4,0x685852);
  // Corps de ferme, annexe blanche et garage en toit-terrasse.
  const farm = cottage(-770.8,-311.35,-1.431,13.1,10.75,3.18,.715,0xe6dcc8,0x896e5e,
    {chimneys:[[-3.96,-1.14]],skylights:true});
  const garageY = ground(-765,-305.63);
  B.box(-766.58,garageY-.34,-305.63,6.51,3.64,6.203,.145,srgb(.94,.94,.92),3);
  B.box(-766.58,garageY+3.3,-305.63,6.59,.096,6.28,.145,srgb(.78,.76,.73),7);
  for (let k=0;k<14;k++) {
    const z=-306.93+.26*k;
    B.box(-763.3-.146*(z+305.63),garageY-.12,z,.13,2.69,.251,.145,
      srgb(.28,.306,.315).multiplyScalar(.77+.21*rnd()),11);
  }
  B.box(-763.14,garageY+2.68,-305.925,.22,.11,3.93,.145,srgb(.76,.74,.71),7);
  const bay = (z,k) => {
    const x=-765.3-.141*(z+311.35);
    const y = farm.floor-.16;
    B.box(x,y,z,.107,2.484,k,.14,srgb(.24,.25,.238),6);
    B.box(x+.103,y+2.45,z,.167,.17,k+.316,.14,srgb(.654,.556,.399),7);
    for(const s of [-1,1]) {
      B.box(x-.14*s*k/2,y,z+s*k/2,.161,2.47,.098,.14,srgb(.671,.615,.54),7);
    }
  };
  bay(-310.3,1.42);bay(-313.65,1.27);bay(-315.72,.96);
  // Muret en crépi et portillon à barreaudage torsadé de la cour.
  const wall = (p,q,h=.67) => {
    const [x,z]=p,[X,Z]=q;
    const d=Math.hypot(X-x,Z-z), angle=Math.atan2(Z-z,X-x);
    const m=Math.ceil(d);
    for(let i=0;i<m;i++) {
      const t=(i+.5)/m,u=x+t*(X-x),v=z+t*(Z-z),a=ground(u,v)-.115;
      B.box(u,a,v,d/m+.005,h+.125,.177,angle,srgb(.9,.89,.86),3);
      B.box(u,a+h+.125,v,d/m+.011,.063,.217,angle,srgb(.66,.62,.56),7);
    }
  };
  wall([-767,-299],[-757.52,-298.27]);wall([-756.1,-298.15],[-751.68,-298.76]);
  wall([-751.68,-298.76],[-752.92,-308.8]);
  const gateY=ground(-756.61,-298.22);
  for(const z of [-298.3,-298.16]) B.box(-756.83,gateY+.49,z,1.41,.054,.04,-.08,srgb(.36,.23,.17),4);
  B.box(-756.8,gateY,-298.15,1.47,.48,.045,-.08,srgb(.34,.24,.198),4);
  for(let i=0;i<=12;i++) B.cyl(-757.52+i*.12,gateY+.46,-298.091-i*.01,.017,.017,.78,srgb(.31,.203,.152),4,6);
  B.box(-756.8,gateY+1.231,-298.15,1.47,.055,.067,-.08,srgb(.32,.23,.14),4);
  for(const x of [-757.63,-756.01]) B.box(x,gateY-.19,-298.17,.256,1.61,.269,-.08,srgb(.906,.888,.845),3);
  park(van('atelier',0xb73431),-761.72,-305.55,1.64,true);
  park(passengerCar(0xa6abae,3.67),-762.24,-314.9,-1.28,true);


  // --- maisons en face de l'aire (BD TOPO), refaites : les contours remplacés sont rendus à buildings.js
  const replaced = new Set(), replacedObjs = new Set();
  const specs = {
    // maison à étage, pignon sur l'avenue : la « maison bleue », enduit bleu ciel
    // (enduit bleu ciel franc : demande du propriétaire, « la maison bleue plus bleue »)
    // (couleur reprise des vues de la petite rue, mai 2025 : bleu ciel un peu grisé, soubassement blanc ; façade sud : deux
    // fenêtres à l'étage à encadrement de pierre, un soupirail, un velux)
    '-786,-248': {blue: true, shut: .06, storeys: 2, eave: 5.58, pitch: .545, wall: srgb(.45, .58, .68), roof: srgb(.5, .33, .27), doorFace: 0, doorAt: 2, door: srgb(.55, .6, .62),
      plinth: srgb(.9, .9, .87), encadrement: true,   // (pignon de l'avenue bleu lui aussi : sur la photo de face il était surexposé — le propriétaire ; teinte mesurée sur les vues de côté, sRGB ~ 115, 145, 165)
      sud: {fenetres: [[-2.9, 3.0, .9, 1.3, .06], [.6, 3.0, .9, 1.3, .06], [-.6, .25, .55, .4, 0]], velux: [-3.4, 1.4, 2.4, .66]},
      // souche double de brique sur le pan nord, près du pignon de l'avenue (vue depuis l'avenue) ; porte d'entrée au bout
      // est de la façade nord, perron et escalier qui descend vers l'avenue, auvent vitré
      chimneys: [[5.3, -1.05], [5.72, -1.05]], attic: true, perron: true},
    // maison basse aux panneaux solaires, pignon sur l'avenue
    '-776,-265': {storeys: 1, eave: 3, pitch: .58, wall: srgb(.95, .94, .9), roof: srgb(.66, .375, .25), doorFace: 1, doorAt: 1,
      // (vue de l'avenue : sous-sol à porte de garage blanche et soupirail au pied du pignon, cheminée près de l'avenue)
      chimneys: [[3.2, .7]], solar: {side: 1, u0: -4.54, u1: -.7, rows: 2}, dish: [4.2, -.44], attic: false,
      sousSol: [[-1.3, 2.3, 2.0, 'garage'], [.9, .6, .4, 'fenetre']]},
    // maison basse à véranda, plus au nord
    '-774,-296': {storeys: 1, eave: 3.1, pitch: .7, wall: srgb(.93, .9, .82), roof: srgb(.59, .34, .235), doorFace: 1, doorAt: 0, chimneys: [[-2, .8]]},
  };
  for (let bi = 0; bi < data.buildings.length; bi++) {
    const b = data.buildings[bi];
    let ring = b.r;
    if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    if (bend.has([Math.round(cx),Math.round(cz)].join(','))) {
      replaced.add(bi); replacedObjs.add(b); continue;
    }
    if (!(cx > -836 && cx < -758 && cz > -350 && cz < -195)) continue;
    if (b.u !== 'Résidentiel' || ring.length > 9) continue;
    const r = minRect(ring);
    if (r.L * r.W > 260 || r.W < 6) continue;
    const key = `${Math.round(cx)},${Math.round(cz)}`;
    const sp0 = specs[key];
    if (sp0 && sp0.doorFace === 'avenue') sp0.doorFace = Math.cos(r.ang) > 0 ? 3 : 2;   // le pignon qui regarde l'est
    const sp = sp0 || {
      storeys: b.h > 6.2 ? 2 : 1, eave: b.h > 6.2 ? 5.4 : 3, pitch: .62 + .12 * rnd(), attic: b.h > 5,
      wall: srgb(.9, .87, .8).multiplyScalar(.92 + .1 * rnd()), // couleur du toit lue sur l'orthophoto (vue aérienne : beaucoup de toits gris anthracite, pas que des tuiles rouges)
      roof: (() => { if (!orthoColor) return srgb(.551, .349, .26).multiplyScalar(.75 + .35 * rnd()); const c = new T.Color(); orthoColor(cx, cz, c); const l = c.r * .3 + c.g * .59 + c.b * .11; return c.r - c.b > .06 && c.r > c.g ? srgb(.58, .34, .25).multiplyScalar(.8 + .3 * rnd()) : new T.Color().setScalar(Math.min(.09, l * .55)).add(new T.Color(.008, .01, .014)); })(),
      doorFace: rnd() < .5 ? 0 : 1, doorAt: 0, chimneys: [[r.L * (rnd() - .5) * .5, r.W * .1]],
    };
    house(B, data, {...r, ...sp}, rnd);
    replaced.add(bi);
    replacedObjs.add(b);
  }
  // le club de la base de voile et le kiosque de l'aire, refaits ici
  for (let bi = 0; bi < data.buildings.length; bi++) {
    const b = data.buildings[bi];
    let ring = b.r;
    if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x / ring.length; cz += z / ring.length; }
    // (le pavillon du club est désormais dans la maquette de la base, basevoile.js)
    if (dansBase(cx, cz, 1.5)) { replaced.add(bi); replacedObjs.add(b); }
    else if (Math.hypot(cx + 727.9, cz + 259.4) < 2 && b.h < 3) {
      const k = kiosk(B, data, ring); replaced.add(bi); replacedObjs.add(b);
      // Trois mâts distincts sur le parvis, à l'angle du guichet.
      for (const [x,z,pattern] of [[-731.8,-261.6,'bleu'],[-730.38,-258.27,'blanc'],[-729.14,-255.29,'rouge']]){
        const y=data.groundAt(x,z);
        B.cyl(x,y,z,.052,.03,6.6,srgb(.84,.84,.83),0,10);
        B.cyl(x,y+6.6,z,.055,.05,.058,srgb(.69,.66,.55));
        flags.add(x,y+6.54,z,1.56,1.11,pattern);
      }
    }
  }
  // annexe accolée à la maison basse du nord (garage) : toit plat
  // (gardée telle que la BD TOPO la décrit par buildings.js)

  // --- clôtures : muret blanc enduit, palissade de lattes brun foncé, piliers, portillon
  const portes = [];   // portes animées (portes.js) : portillon du jardin, grille de la base
  const fenceY = (x, z) => ground(x, z);
  const fence = (pts, gates = []) => {
    const wallC = srgb(.92, .92, .89), wood = srgb(.38, .28, .22);
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0] = pts[k], [x1, z1] = pts[k + 1];
      const l = Math.hypot(x1 - x0, z1 - z0), rot = Math.atan2(z1 - z0, x1 - x0);
      const n = Math.max(1, Math.round(l / 1));
      // ouvertures des portails sur ce côté : de l'axe d'un pilier à l'autre (avant, la clôture était coupée par tronçons
      // entiers de 1 m : un tronçon débordait de 50 cm dans l'ouverture et le portillon le traversait en s'ouvrant)
      const ux = (x1 - x0) / l, uz = (z1 - z0) / l, trous = [];
      for (const [gx, gz, gw] of gates) {
        const a = (gx - x0) * ux + (gz - z0) * uz, d = Math.abs((gx - x0) * -uz + (gz - z0) * ux);
        if (d < .4 && a > -gw && a < l + gw) trous.push([a - gw / 2 - .2, a + gw / 2 + .2]);
      }
      for (let j = 0; j < n; j++) {
        // le tronçon, moins les ouvertures (au plus deux morceaux)
        let morceaux = [[j * l / n, (j + 1) * l / n]];
        for (const [a, b] of trous) morceaux = morceaux.flatMap(([u, v]) => b <= u || a >= v ? [[u, v]] : [[u, Math.min(v, a)], [Math.max(u, b), v]].filter(([p, q]) => q - p > .05));
        for (const [u, v] of morceaux) {
        const t0 = u / l, t1 = v / l, tm = (t0 + t1) / 2, lm = v - u;
        const x = x0 + (x1 - x0) * tm, z = z0 + (z1 - z0) * tm;
        const y = Math.max(fenceY(x, z), roadY[sAtZ(z)] + .2) - .15;
        B.box(x, y - .14, z, lm + .001, .76, .22, rot, wallC, 3);
        B.box(x, y + .62, z, lm + .02, .05, .26, rot, srgb(.85, .85, .82), 7);
        // lattes
        const m = Math.max(1, Math.round(lm / .201));
        for (let q = 0; q < m; q++) {
          const tt = t0 + (t1 - t0) * (q + .5) / m;
          B.box(x0 + (x1 - x0) * tt, y + .67, z0 + (z1 - z0) * tt, .075, .72 + .03 * rnd(), .022, rot, wood.clone().multiplyScalar(.85 + .3 * rnd()), 4, true);
        }
        B.box(x, y + .82, z, lm, .07, .03, rot, wood, 4);
        B.box(x, y + 1.22, z, lm, .07, .03, rot, wood, 4);
        }
      }
    }
    for (const [gx, gz, gw, rot, anime] of gates) {
      const c = Math.cos(rot), s = Math.sin(rot), y = Math.max(fenceY(gx, gz), roadY[sAtZ(gz)] + .2) - .15;
      for (const e of [-1, 1]) {
        const px = gx + c * e * (gw / 2 + .2), pz = gz + s * e * (gw / 2 + .2);
        B.box(px, y, pz, .4, 1.55, .4, rot, srgb(.94, .94, .91), 3);
        B.box(px, y + 1.55, pz, .48, .08, .48, rot, srgb(.86, .86, .83), 7);
      }
      // portillon animé (portes.js) : seulement les piliers ici, le vantail est un objet à part qui s'ouvre
      if (gw < 1.6 && anime) portes.push({hinge: [gx - c * gw / 2, gz - s * gw / 2], end: [gx + c * gw / 2, gz + s * gw / 2], y, style: 'bois', hauteur: 1.18, dedans: [gx - 2, gz], nom: 'portillon',
        // (ouvert à 85° : il vient se ranger le long de la main courante de l'escalier, sans la traverser)
        angle: 1.48});
      else if (gw < 1.6) {
        for(let l=0;l<11;l++){
          const d=(l-5)*gw/11;
          B.box(gx+c*d,y+.21,gz+s*d,.074,1.18,.052,rot,srgb(.57,.4,.27),4);
        }
        for(const dh of [.28,1.25]) B.box(gx+s*.031,y+dh,gz-c*.031,gw,.075,.045,rot,wood,4);
        B.box(gx-s*.065+c*.39,y+.98,gz+c*.065+s*.39,.16,.03,.046,rot,srgb(.18,.18,.16));
      }
    }
  };

  // devant la maison à étage (de z -251 à -226), puis le long de la rue transversale
  // portillon face au pignon est (photo prise de l'étage : cap 80° depuis la fenêtre), trois marches qui descendent du jardin
  // (coin sud-est en large pan coupé : orthophoto et vue du coin de la petite rue)
  fence(jardin, [[-762.43, -248.9, 1.1, Math.PI / 2, true]]);
  // Les marches les plus hautes dépassent parfois la limite de 45 cm de
  // la carte des sols. La marche reprend exactement le niveau des dalles.
  const landing = roadY[sAtZ(-248.9)] + .205, bottom=ground(-771.36,-248.9)+.084;
  const hauteurMarche=k=>T.MathUtils.lerp(landing,bottom,k/15);
  const solPortillon=(x,z)=> x>=-771.62 && x<=-762.37 && Math.abs(z+248.9)<.59 ?
    hauteurMarche(T.MathUtils.clamp(Math.round((-762.71-x)/.575),0,15)) : null;
  {
    // Allée en dalles jusqu'au portillon, main courante et petit escalier.
    const atStep=k=>V3(-762.71-k*.575,hauteurMarche(k),-248.9);
    const steel=srgb(.29,.309,.285);
    for(let i=0;i<16;i++) {
      const p=atStep(i);
      B.box(p.x,p.y-.241,p.z,.574,.241,1.18,0,srgb(.637,.62,.56).multiplyScalar(.8+.24*rnd()),7);
    }
    for(const direction of [-1,1]) {
      const end=(i,y)=>atStep(i).add(V3(0,y,direction*.603));
      for(let j=0;j<=15;j+=3) cylAxis(B,end(j,-.04),end(j,.777),.0165,steel,0,6);
      for(const y of [.365,.784])cylAxis(B,end(0,y),end(15,y),.018,steel,0,7);
    }
    for (const [x,z,r,h] of [[-768.8,-247.48,.67,.95],[-769.6,-244.7,.45,.47],
      [-771.33,-241.72,.69,.79],[-773.24,-240.16,1.21,1.45]]) {
      B.blob(x,ground(x,z)+h*.4,z,r,h*.68,r*.93,srgb(.257,.337,.15),rnd);
    }
  }
  {
    // Les chemins autour de la maison bleue, d'après l'orthophoto IGN (WMS en Lambert 93, comparée à la vue de dessus du jeu) :
    //  - du bas de l'escalier du portillon à la façade est, une allée de dalles claires (pas japonais serrés) ;
    //  - le long de la façade sud, une terrasse dallée de 1,4 m ;
    //  - le long du pignon ouest, l'allée gravillonnée (béton désactivé clair) qui descend jusqu'à la rue du sud.
    const dalle = () => srgb(.66, .63, .57).multiplyScalar(.86 + .22 * rnd());
    const pose = (x, z, lx, lz, rot, pat, c) => { const y = ground(x, z) + .03; B.box(x, y - .15, z, lx, .15, lz, rot, c, pat); };
    for (let k = 0; k < 11; k++) {
      const t = k / 10, x = -771.55 - 6.5 * t, z = -248.9 - .35 * t;
      pose(x, z, .5, .95, -.05, 7, dalle());
    }
    // terrasse : la façade sud de l'emprise BD TOPO va de (-780, -242.4) à (-793.6, -245.5), la terrasse de 1,9 m au pied
    {
      const ax = -780.25, az = -241.3, bx = -793.85, bz = -244.4, L = Math.hypot(bx - ax, bz - az), rot = Math.atan2(bz - az, bx - ax);
      const n = Math.round(L / .6);
      for (let k = 0; k < n; k++) for (const w of [-.63, 0, .63]) {
        const t = (k + .5) / n, x = ax + (bx - ax) * t - Math.sin(rot) * w, z = az + (bz - az) * t + Math.cos(rot) * w;
        pose(x, z, .58, .61, rot, 7, dalle());
      }
    }
    // allée ouest : 3 m de large, du coin sud-ouest de la maison à la rue
    // (en carreaux de 1 m sur 1 m posés chacun au niveau du sol : l'allée suit la pente sans faire de marche)
    for (let z = -246; z < -229; z += 1) for (let x = -797.4; x < -793.5; x += 1) {
      const cx = x + .5, cz = z + .5, y = Math.max(ground(x, z), ground(x + 1, z), ground(x, z + 1), ground(x + 1, z + 1)) + .03;
      B.box(cx, y - .4, cz, 1.01, .4, 1.01, 0, srgb(.5, .48, .44).multiplyScalar(.95 + .08 * rnd()), 14);
    }
    // Vues de la petite rue (mai 2025) : le garage en appentis contre le pignon ouest (enduit bleu, soubassement blanc, porte
    // basculante blanche, toit d'une pente vers l'ouest), l'allée en contrebas bordée d'un muret de pierres sèches, le mur
    // blanc et la palissade le long de la petite rue, et le portail coulissant de lattes brunes à l'entrée de l'allée.
    {
      const A = [-793.6, -245.5], g = [.214, -.976], o = [-.976, -.214], P2 = (a, b) => [A[0] + g[0] * a + o[0] * b, A[1] + g[1] * a + o[1] * b];
      const coins = [P2(0, 0), P2(6, 0), P2(6, 3.4), P2(0, 3.4)], sol = Math.max(...coins.map(([x, z]) => ground(x, z))) + .05;
      const bleu = srgb(.45, .58, .68), blanc = srgb(.9, .9, .87), rot = Math.atan2(o[1], o[0]);
      const [mx, mz] = P2(3, 1.7);
      B.box(mx, sol - .6, mz, 3.4, .95, 6, rot, blanc, 3);                                   // soubassement
      B.box(mx, sol + .35, mz, 3.38, 2.0, 5.98, rot, bleu, 3);                                // murs jusqu'à 2,35 m
      // le haut des murs suit la pente du toit : de 2,35 m à l'ouest à 3,05 m contre la maison (pignons en trapèze)
      const V = (a, b, y) => V3(...(([x, z]) => [x, y, z])(P2(a, b))).setY(y);
      const yh = b => sol + 3.05 - .7 * b / 3.4;
      for (const a of [-.01, 6.01]) B.quad(V(a, 0, sol + 2.35), V(a, 3.4, sol + 2.35), V(a, 3.4, yh(3.4)), V(a, 0, yh(0)), bleu, 3);
      // toit de tuiles, débord de 30 cm
      const yr = b => yh(b) + .12;
      B.quad(V(-.3, -0.02, yr(0)), V(6.3, -0.02, yr(0)), V(6.3, 3.7, yr(3.7) ), V(-.3, 3.7, yr(3.7)), srgb(.55, .33, .23), 2, [[0, 0], [6.6, 0], [6.6, 3.7], [0, 3.7]]);
      B.quad(V(-.3, 3.7, yr(3.7)), V(6.3, 3.7, yr(3.7)), V(6.3, 3.7, yr(3.7) - .2), V(-.3, 3.7, yr(3.7) - .2), srgb(.42, .3, .24), 4);
      // porte basculante blanche sur la face sud (a = 0), soupirail de la maison au-dessus
      const d = (b, y) => V(-.03, b, y);
      B.quad(d(.55, sol), d(2.85, sol), d(2.85, sol + 2.05), d(.55, sol + 2.05), srgb(.95, .95, .93), 12, [[0, 0], [2.3, 0], [2.3, 2.05], [0, 2.05]]);
      // muret de pierres sèches à l'est de l'allée (le jardin est plus haut que l'allée)
      for (let z = -244.6; z < -230.5; z += 1) {
        const x = -793.15, top = Math.max(ground(x + .5, z + .5), ground(x - .5, z + .5)) + .2, bot = ground(x - .5, z + .5) - .3;
        B.box(x, bot, z + .5, .4, top - bot, 1.01, 0, srgb(.72, .68, .6).multiplyScalar(.9 + .15 * rnd()), 7);
      }
    }
    // la petite rue : mur blanc et palissade du coin de l'avenue au pilier du portail, puis le portail coulissant de 4 m
    fence([jardin.at(-1), [-792.85, -229.05]]);
    {
      // (il glisse vers l'ouest, derrière le mur du côté du voisin : vue de la petite rue, portail ouvert)
      const hinge = [-797.5, -229.95], end = [-793.3, -229.15], y = ground(-795.4, -229.6) + .02;
      for (const [x, z] of [[-793.05, -229.1], [-797.75, -230.0]]) {
        B.box(x, y - .2, z, .42, 1.75, .42, 0, srgb(.94, .94, .91), 3);
        B.box(x, y + 1.55, z, .5, .08, .5, 0, srgb(.86, .86, .83), 7);
      }
      portes.push({hinge, end, y, style: 'coulissant', hauteur: 1.3, dedans: [-795.4, -235], nom: 'portail-allee'});
      // à l'ouest du portail, le mur et la palissade continuent devant la haie du voisin
      fence([[-797.95, -230.05], [-803.5, -231.1]]);
    }
    // le camping-car garé dans l'allée, nez vers la rue (vue aérienne du propriétaire : à la place de la voiture rouge)
    {
      const cc = van('capucine', 0xf1efe7, 0x3d5c3a), x = -795.4, z = -235.6;
      const av = ground(x, z + 2.8), ar = ground(x, z - 3.2);
      cc.position.set(x, Math.max(av, ar) + .12, z);
      cc.rotation.set(0, -Math.PI / 2, Math.atan((av - ar) / 6), 'YXZ');
      cc.name = 'camping-car-maison';
      group.add(cc);
    }
    // la balançoire du cerisier (photo du propriétaire) : une barre posée sous la grosse branche, deux cordes de chanvre,
    // un siège baquet vert à arceau orange, à 40 cm du sol
    {
      const bx = -772.4, bz = -235.4, g0 = ground(bx, bz), yb = g0 + 2.7, ys = g0 + .42, corde = srgb(.72, .66, .52);
      cylAxis(B, V3(bx, yb, bz - .75), V3(bx, yb, bz + .75), .03, srgb(.35, .3, .24), 0, 6);
      for (const e of [-.21, .21]) cylAxis(B, V3(bx, yb, bz + e * 1.25), V3(bx, ys + .32, bz + e), .011, corde, 0, 5);
      const vert = srgb(.36, .78, .2), orange = srgb(.95, .42, .08);
      B.box(bx, ys - .05, bz, .34, .06, .4, Math.PI / 2, vert);                      // assise
      B.box(bx - .17, ys, bz, .05, .42, .42, Math.PI / 2, vert);                     // dossier
      for (const e of [-.2, .2]) B.box(bx, ys, bz + e, .36, .3, .04, 0, vert);      // flancs
      B.box(bx + .15, ys + .12, bz, .08, .05, .34, 0, orange);                       // arceau de devant
      B.box(bx + .1, ys + .02, bz, .14, .12, .07, 0, orange);
    }
    mursImpasse(B, ground, fence);
    // Mobilier de la rue (vues de mai 2025) : le poteau d'arrêt de bus jaune sur le grand trottoir devant le jardin, le
    // panneau bleu « voie sans issue » au coin de la petite rue (plaque de rue laissée sans nom), les bornes rondes de
    // béton du trottoir devant le voisin, le poteau électrique de bois et sa lanterne dans la petite rue.
    {
      const sx = -770.87, sz = -223.02, sg = ground(sx, sz);
      cylAxis(B, V3(sx, sg, sz), V3(sx, sg + 2.6, sz), .03, srgb(.6, .62, .63), 0, 6);
      const panneau = (avance,hauteur,l,h,prof,c) => {
        const angle = -1.14;
        B.box(sx-Math.sin(angle)*avance, sg+hauteur, sz+Math.cos(angle)*avance,l,h,prof,angle,c);
      };
      panneau(0,2,.6,.6,.03,srgb(.1,.3,.7));
      panneau(.02,2.1,.1,.34,.01,srgb(.95,.95,.95));
      panneau(.02,2.42,.3,.09,.01,srgb(.85,.1,.1));
      panneau(0,1.62,.44,.14,.03,srgb(.1,.3,.7));
      for (const [x, z] of [[-754.2, -259.5], [-754, -263.8], [-753.4, -277.2], [-753.1, -281.6]]) {
        const y = ground(x, z);
        B.cyl(x, y, z, .26, .26, .12, srgb(.6, .6, .58), 7, 12);
        B.cyl(x, y + .12, z, .26, .06, .2, srgb(.6, .6, .58), 7, 12);
      }
      const px = -800.5, pz = -230.05, pg = ground(px, pz);
      cylAxis(B, V3(px, pg, pz), V3(px, pg + 8.5, pz), .13, srgb(.42, .34, .25), 4, 8);
      cylAxis(B, V3(px, pg + 7.2, pz), V3(px + 1.3, pg + 7.4, pz + .3), .03, srgb(.5, .5, .5), 0, 6);
      B.box(px + 1.35, pg + 7.2, pz + .3, .35, .12, .2, 0, srgb(.55, .56, .57));
    }
    // La pelouse vue de la petite rue (mai 2025) : l'arbre taillé en boule aplatie sur un tronc court près de l'angle sud-est
    // de la maison, un jeune arbre sans feuilles au bord du muret de l'allée, le parterre bordé de pierres au pied de la
    // façade côté allée, et le banc blanc sur la terrasse de pierres, de l'autre côté de l'allée.
    {
      const [x, z] = [-777.4, -240.6], g = ground(x, z);
      cylAxis(B, V3(x, g, z), V3(x + .05, g + 1.45, z), .09, srgb(.35, .3, .25), 4, 7);
      B.blob(x, g + 1.95, z, 1.35, .72, 1.3, srgb(.36, .52, .17), rnd, 9, 2);
      const [bx, bz] = [-791.4, -233.2], bg = ground(bx, bz), bois = srgb(.45, .42, .38);
      cylAxis(B, V3(bx, bg, bz), V3(bx + .1, bg + 2.1, bz - .05), .05, bois, 4, 6);
      for (const [dx, dy, dz] of [[.7, .9, .3], [-.6, 1, .2], [.3, 1.1, -.6], [-.2, .9, .7], [.5, 1.3, -.2]])
        cylAxis(B, V3(bx + .08, bg + 1.4 + dy * .3, bz), V3(bx + dx, bg + 1.4 + dy * 1.1, bz + dz), .022, bois, 4, 5);
      const pierre = srgb(.7, .64, .54), terre = srgb(.3, .24, .18);
      for (let k = 0; k < 7; k++) {
        const t = k / 6, ex = -792.8 + 6.2 * t, ez = -244.05 + 1.4 * t, ey = ground(ex, ez);
        B.box(ex, ey - .1, ez + .9, 1.0, .42, .22, .224, pierre.clone().multiplyScalar(.9 + .15 * rnd()), 7);
        B.box(ex, ey - .1, ez + .4, 1.0, .3, .8, .224, terre, 0);
        if (k % 2) B.blob(ex, ey + .35, ez + .4, .35, .25, .3, srgb(.28, .45, .16), rnd, 9, 1);
      }
      const [cx, cz] = [-799.6, -242.8], cg = ground(cx, cz) + .02, blanc = srgb(.93, .93, .91);
      B.box(cx, cg + .42, cz, 1.5, .05, .42, 0, blanc);
      B.box(cx, cg + .62, cz - .2, 1.5, .32, .04, 0, blanc);
      for (const dx of [-.65, .65]) for (const dz of [-.15, .15]) B.box(cx + dx, cg, cz + dz, .05, .42, .05, 0, blanc);
    }
  }
  // décroché, puis devant la maison basse aux panneaux (portillon et portail)
  fence([jardin[0], [-761,-251.3],[-761,-258]], []);
  B.box(-761,ground(-761,-258)-.14,-258,.43,1.62,.43,0,srgb(.96,.96,.93),3);
  B.box(-761,ground(-761,-258)+1.48,-258,.53,.075,.53,0,srgb(.9,.89,.86),7);
  // muret simple à piliers chapeautés de brique devant la maison du nord
  for (const [x0, z0, x1, z1] of [[-761,-258,-757.4,-258],[-757.4,-258,-757.4,-270],[-757.3, -275, -754.3, -297]]) {
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.2), rot = Math.atan2(z1 - z0, x1 - x0);
    for (let j = 0; j < n; j++) {
      const t = (j + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = ground(x, z) - .1;
      B.box(x, y, z, Math.hypot(x1 - x0, z1 - z0) / n + .01, .55, .25, rot, srgb(.92, .92, .89), 3);
    }
    for (const t of [0, .45, 1]) {
      const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = ground(x, z) - .1;
      // piliers de pierre beige en assises (vue de l'avenue, mai 2025), chapeau de même pierre
      B.box(x, y, z, .45, 1.1, .45, rot, srgb(.84, .76, .62), 8);
      B.box(x, y + 1.1, z, .52, .08, .52, rot, srgb(.86, .8, .68), 7);
    }
  }
  // boîtes aux lettres sur les piliers des portails, côté rue
  for (const [x, z, rot] of [[-762.21,-249.65,Math.PI/2]]) {
    const y = ground(x, z) + .95;
    B.box(x, y, z, .38, .34, .16, rot, srgb(.28, .3, .31), 0);
    B.box(x, y + .34, z, .4, .04, .2, rot, srgb(.22, .24, .25), 0);
    B.box(x + .1, y + .2, z - .085, .15, .02, .01, rot, srgb(.9, .9, .88), 0);
  }
  // --- haies, arbustes, arbuste taillé en dôme
  const hedge = (pts, h, w, c) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0] = pts[k], [x1, z1] = pts[k + 1], l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / .9));
      // haie libre (IMG_0957 : arbustes arrondis qui se touchent, pas de haie taillée au cordeau) : des touffes
      // ellipsoïdales bosselées qui se chevauchent, hauteur et largeur variables, quelques pousses qui dépassent
      for (let j = 0; j < n; j++) {
        const t = (j + .2 + .6 * rnd()) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = ground(x, z) - .1;
        const cc = c.clone().multiplyScalar(.85 + .3 * rnd());
        const hh = h * (.75 + .35 * rnd()), rr = w * (.8 + .5 * rnd());
        B.blob(x, y + hh * .5, z, rr, hh * .55, rr, cc, rnd, 9, 2);
        if (rnd() < .5) B.blob(x + (rnd() - .5) * .5, y + hh * .9, z + (rnd() - .5) * .5, rr * .55, hh * .3, rr * .55, cc.clone().multiplyScalar(1.12), rnd, 9, 1);
      }
    }
  };
  const darkGreen = srgb(.24, .3, .11), green = srgb(.28, .4, .115);
  hedge([[-740.27,-313],[-741.45,-319.7]],1.54,1.266,srgb(.32,.43,.22));
  hedge([[-745.3,-323.3],[-747.68,-323.2]],1.86,1.45,srgb(.343,.439,.161));
  hedge([[-753.2,-328.45],[-753.7,-333.2]],1.59,1.33,srgb(.515,.56,.243));
  hedge([[-765.45,-319.34],[-760.67,-320.4]],1.41,1.05,srgb(.451,.56,.165));
  hedge([[-778.5, -253.2], [-766, -252.6]], 2.75, .9, darkGreen);                 // haie haute entre les deux jardins
  hedge([[-763.25, -250.6], [-763.24, -249.85]], 1.38, .7, green);
  hedge([[-767.8,-251.9],[-766.8,-253.35]],1.54,.8,green);
  // (haie le long de la façade sud retirée : l'orthophoto y montre la terrasse, voir les chemins de la maison bleue)
  hedge([[-770,-254],[-766,-255]],1.72,1.25,green);
  // (haie le long de la petite rue retirée : c'est le mur blanc et la palissade, vues de la rue de mai 2025)
  hedge([[-766.98, -233], [-768.13, -228.85]], 1.2, .8, green);
  hedge([[-767.8,-206.5],[-770.86,-213.45],[-774.8,-215.23]],1.54,.82,darkGreen);
  hedge([[-801.4,-224.2],[-793.5,-222.1]],1.35,.72,green);
  hedge([[-763,-254],[-763,-257.45]],1.61,1.36,green);
  hedge([[-768, -258.5], [-768, -253.8]], 1.2, .7, green);
  // haie taillée continue derrière le muret du voisin du nord, côté avenue (vue de l'avenue, vérificateur)
  hedge([[-758.6, -258.8], [-758.6, -269.2]], 1.5, .9, darkGreen);
  for (const [x, z, r, h] of [[-770, -245.5, 1.1, 1.1], [-768.5, -232, 1.3, 1.4], [-772.5, -236, .9, 1], [-760.5, -270, 1.4, 1.2], [-762, -275.5, 1, 1]])
    B.blob(x, ground(x, z) - .1, z, r, h, r, srgb(.2, .33, .1).multiplyScalar(.85 + .3 * rnd()), rnd, 9, 1);
  {
    // arbuste taillé en dôme devant le pignon de la maison à étage
    const x = -775.4, z = -245.64, y = ground(x, z);
    B.cyl(x, y - .1, z, .07, .06, 1.2, srgb(.3, .25, .2), 4, 6);
    for(let i=0;i<11;i++) {
      const a=2.4*i,r=Math.sqrt(i/11)*1.47;
      const X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;
      cylAxis(B,V3(x,y+1,z),V3(X,y+2.1,Z),.04,srgb(.34,.26,.18),4,6);
      B.blob(X,y+2.54-r*.18,Z,.89,.83,.92,srgb(.32,.435,.115),rnd,9,2);
    }
  }

  const sheds = clubAccess(B,group,data,{cylAxis,signMesh,placeSign,rnd,flags,portes});
  for (const b of sheds) replacedObjs.add(b);
  plantShrubs(group, B.shrubs, low);
  const material = patterned(new T.MeshStandardMaterial({vertexColors: true, roughness: .9, metalness: 0, side: T.DoubleSide}));
  const mesh = new T.Mesh(B.geometry(), material);
  // Seul le mobilier porte ombre. Le marquage sur la route est une couche de peinture.
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  mesh.customDepthMaterial.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float pat;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nif(pat==1. || pat==10. || pat==14.) gl_Position=vec4(2.,2.,2.,1.);');
  };
  mesh.name = 'avenue-maisons';
  group.add(mesh);

  // têtes des lampadaires : s'allument la nuit
  const glowMat = new T.MeshBasicMaterial({color: new T.Color(1, .78, .45), toneMapped: false});
  const heads = new T.InstancedMesh(new T.BoxGeometry(.5, .04, .2), glowMat, lamps.length);
  lamps.forEach((p, k) => heads.setMatrixAt(k, new T.Matrix4().makeTranslation(p.x, p.y, p.z)));
  group.add(heads);

  // L'aire et ses deux luminaires éclairent latéralement la carrosserie et le sol.
  const pools = [[-739,-244], [-744,-225]].map(([x,z]) => {
    const light = new T.PointLight(0xffe49b, 0, 29, 2);
    light.position.set(x, ground(x,z) + 7.9, z);
    group.add(light);
    return light;
  });
  function update(env, state = {}, time=0, dt=0) {
    flags.update(time,dt,state);
    const n = state.night || 0;
    for (const l of pools) {
      l.visible = n > .01;
      l.intensity = 66 * n;
    }
    glowMat.color.setRGB(.25 + 3.5 * n, .24 + 2.6 * n, .22 + 1.4 * n);
  }
  // skip(b) : vrai pour un bâtiment de la BD TOPO refait ici (à ne pas dessiner par buildings.js)
  return {group, update, replaced, skip: b => replacedObjs.has(b), lamps, triangles: B.pos.length / 9, portes, solPortillon};
}
