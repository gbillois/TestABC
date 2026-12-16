// L'avenue du bord du lac et les maisons en face de l'aire de camping-cars (rive ouest).
// Tout est fait en code : aucune image, aucun modèle téléchargé.
//
// Plan : d'après l'orthophoto et la BD TOPO de l'IGN (emprises des maisons, tracé de l'avenue lu sur
// l'orthophoto). Aspect : d'après une vidéo de la rue fournie par le propriétaire le 16 décembre 2026,
// regardée comme une référence (rien n'en est copié) :
//  - maisons à pignon, enduit clair, toit de tuiles brun-rouge, rives blanches, cheminées de brique,
//    volets roulants blancs, panneaux solaires sur un toit, antenne parabolique ;
//  - le long des jardins : muret blanc surmonté d'une palissade de lattes brun foncé, piliers blancs,
//    portillon de bois, haies taillées, arbuste taillé en dôme ;
//  - un large trottoir d'enrobé sombre entre les jardins et l'avenue : bornes de béton en
//    demi-sphère, bacs à fleurs en bois, grands lampadaires à une crosse ;
//  - l'avenue : enrobé clair, axe en tirets blancs, passage piéton, zigzag jaune de l'arrêt de car
//    et son poteau jaune, bordures de granit ; en face, une bande plantée puis l'aire de camping-cars.
// La « maison bleue » est la maison à étage dont le pignon donne sur l'avenue (emprise BD TOPO
// centrée vers (-786, -248)) : enduit bleu ciel (confirmé par le propriétaire le 16 décembre 2026 ;
// la vidéo, surexposée, la montre presque blanche).
import * as T from 'three';

// ---------------------------------------------------------------------------------------------
// Petit atelier de géométrie : tout va dans un seul maillage (couleur et motif par sommet).
// pat : 0 uni, 1 enrobé, 2 tuiles, 3 enduit, 4 bois, 5 panneau solaire, 6 vitre, 7 béton / granit,
// 8 brique, 9 feuillage taillé, 10 marquage routier (peinture usée).
class Builder {
  constructor() { this.pos = []; this.nrm = []; this.col = []; this.pat = []; this.uv = []; }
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
      const a = rnd() * Math.PI * 2, lean = .25 + .6 * rnd(), hh = h * (.6 + .5 * rnd()), w = .006 + .007 * rnd();
      const dx = Math.cos(a), dz = Math.sin(a);
      const b0 = V3(x + dx * r * rnd() * .4 - dz * w, y, z + dz * r * rnd() * .4 + dx * w);
      const b1 = V3(b0.x + dz * 2 * w, y, b0.z - dx * 2 * w);
      const m = V3(x + dx * hh * lean * .5, y + hh * .7, z + dz * hh * lean * .5);
      const tip = V3(x + dx * hh * lean, y + hh * (.95 - .3 * lean), z + dz * hh * lean);
      const c = color.clone().multiplyScalar(.75 + .5 * rnd());
      const up = V3(dx * .3, 1, dz * .3).normalize();
      this.tri(b0, b1, m, c.clone().multiplyScalar(.7), 0, [0, 0], [1, 0], [0, 1], [up, up, up]);
      this.tri(b0, m, tip, c, 0, [0, 0], [0, 1], [0, 2], [up, up, up]);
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

// Motifs procéduraux, calculés au pixel dans le matériau standard (éclairé par le soleil et le ciel de la scène).
function patterned(material) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float pat;\nattribute vec2 puv;\nvarying float vPat;\nvarying vec2 vPuv;\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vPat;
varying vec2 vPuv;
varying vec3 vWp;
float sh1(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(sh1(i), sh1(i + vec2(1, 0)), f.x), mix(sh1(i + vec2(0, 1)), sh1(i + vec2(1, 1)), f.x), f.y); }
float sfbm(vec2 p) { return .5 * sn(p) + .25 * sn(p * 2.03 + 7.) + .125 * sn(p * 4.1 + 3.) + .125 * sn(p * 8.3 + 11.); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float pt = floor(vPat + .5);
  float roughAdd = 0.;
  if (pt == 1.) {
    // enrobé : granulats clairs et sombres, plaques plus usées, traces de pneus
    float g = sh1(floor(vWp.xz * 40.));
    float plaque = sfbm(vWp.xz * .35);
    diffuseColor.rgb *= .82 + .22 * g + .25 * (plaque - .5);
    diffuseColor.rgb *= 1. + .5 * step(.985, sh1(floor(vWp.xz * 90.) + 3.));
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
  } else if (pt == 3.) {
    // enduit : grain fin, salissures en pied de mur et sous les appuis
    float n = sfbm(vPuv * 7.) - .5;
    diffuseColor.rgb *= 1. + .08 * n + .04 * (sh1(floor(vPuv * 120.)) - .5);
    diffuseColor.rgb *= mix(.82, 1., smoothstep(.0, .6, vPuv.y));
  } else if (pt == 4.) {
    float grain = sn(vec2(vPuv.x * 30., vPuv.y * 2.5));
    diffuseColor.rgb *= .75 + .4 * grain;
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
    diffuseColor.rgb *= .55 + .8 * n;
  } else if (pt == 10.) {
    float wear = sfbm(vWp.xz * 3.);
    diffuseColor.rgb *= .8 + .25 * wear;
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
  const wall = o.wall, plinth = srgb(.55, .54, .5), white = srgb(.93, .93, .9);
  // murs (enduit), soubassement plus sombre
  const corners = [[-L / 2, -W / 2], [L / 2, -W / 2], [L / 2, W / 2], [-L / 2, W / 2]];
  for (let i = 0; i < 4; i++) {
    const [u0, w0] = corners[i], [u1, w1] = corners[(i + 1) % 4];
    const len = Math.hypot(u1 - u0, w1 - w0);
    B.quad(at(u0, base, w0), at(u1, base, w1), at(u1, floor, w1), at(u0, floor, w0), plinth, 7, [[0, 0], [len, 0], [len, floor - base], [0, floor - base]]);
    B.quad(at(u0, floor, w0), at(u1, floor, w1), at(u1, eave, w1), at(u0, eave, w0), wall, 3, [[0, 0], [len, 0], [len, eave - floor], [0, eave - floor]]);
  }
  // pignons (aux deux bouts du faîtage)
  for (const s of [-1, 1]) {
    const a = at(s * L / 2, eave, -W / 2), b = at(s * L / 2, eave, W / 2), c = at(s * L / 2, ridge, 0);
    B.tri(a, b, c, wall, 3, [0, o.eave], [W, o.eave], [W / 2, o.eave + rise]);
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
    B.quad(t[0], t[1], t[2], t[3], o.roof, 2, [[0, slope], [L + 2 * ovg, slope], [L + 2 * ovg, 0], [0, 0]]);
    B.quad(p0, p1, p2, p3, srgb(.42, .38, .33), 4);                       // sous-face
    B.quad(p0, p1, t[1], t[0], white, 0);                                     // planche d'égout
    for (const e of [0, 1]) {                                                 // rives de pignon, blanches
      const a = e ? p1 : p0, b = e ? p2 : p3;
      B.quad(a, b, b.clone().add(up).add(V3(0, .05, 0)), a.clone().add(up).add(V3(0, .05, 0)), white, 0);
    }
  }
  // faîtage
  B.box(...[at(0, ridge + th - .02, 0)].map(p => [p.x, p.y, p.z])[0], L + 2 * ovg, .14, .26, ang, o.roof.clone().multiplyScalar(.8), 0);
  // ouvertures : fenêtres à cadre blanc, appui, volet roulant (souvent baissé), porte
  const windowAt = (face, u, y0, w, h, shut) => {
    // face : 0 = long pan w<0, 1 = long pan w>0, 2 = pignon u<0, 3 = pignon u>0
    const n = [[0, -1], [0, 1], [-1, 0], [1, 0]][face];
    const P = (a, y, d) => face < 2 ? at(a, y, n[1] * (W / 2 + d)) : at(n[0] * (L / 2 + d), y, a);
    const glass = srgb(.1, .12, .14);
    B.quad(P(u - w / 2, y0, .02), P(u + w / 2, y0, .02), P(u + w / 2, y0 + h, .02), P(u - w / 2, y0 + h, .02), glass, 6, [[0, 0], [w, 0], [w, h], [0, h]]);
    const f = .07;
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
      B.quad(P(u - w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h, .06), P(u - w / 2, y0 + h, .06), srgb(.92, .92, .9), 4, [[0, 0], [w * .02, 0], [w * .02, hs * 18], [0, hs * 18]]);
    }
  };
  const fw = 1.05, fh = 1.25;
  const storeys = o.storeys;
  for (const face of [0, 1, 2, 3]) {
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
  // porte d'entrée
  if (o.doorFace != null) {
    const span = o.doorFace < 2 ? L : W;
    const n = Math.max(1, Math.floor((span - 1.6) / (o.doorFace < 2 ? 3.2 : 3.4)));
    const u = -span / 2 + span * ((o.doorAt ?? 0) + .5) / n;
    const nn = [[0, -1], [0, 1], [-1, 0], [1, 0]][o.doorFace];
    const P = (a, y, d) => o.doorFace < 2 ? at(a, y, nn[1] * (W / 2 + d)) : at(nn[0] * (L / 2 + d), y, a);
    B.quad(P(u - .5, floor, .03), P(u + .5, floor, .03), P(u + .5, floor + 2.15, .03), P(u - .5, floor + 2.15, .03), o.door ?? srgb(.36, .24, .16), 4, [[0, 0], [1, 0], [1, 2.15], [0, 2.15]]);
  }
  // cheminées de brique, près du faîtage
  for (const [u, w] of o.chimneys ?? [[L * .3, W * .12]]) {
    const p = at(u, 0, w);
    const yb = eave + (W / 2 - Math.abs(w)) * Math.tan(o.pitch) - .3;
    B.box(p.x, yb, p.z, .5, ridge - yb + .9, .5, ang, srgb(.55, .27, .18), 8);
    B.box(p.x, ridge + .9, p.z, .62, .1, .62, ang, srgb(.5, .5, .48), 7);
    B.cyl(p.x, ridge + 1, p.z, .09, .08, .35, srgb(.45, .3, .25), 0, 6);
  }
  // panneaux solaires sur un pan (le pan s = side), rangée de panneaux noirs
  if (o.solar) {
    const {side, u0, u1, rows} = o.solar;
    const t = Math.tan(o.pitch);
    const d0 = W / 2 - .6, d1 = d0 - rows * 1.7 * Math.cos(o.pitch);
    const P = (u, d) => at(u, eave + (W / 2 - d) * t + .32, side * d);
    B.quad(P(u0, d0), P(u1, d0), P(u1, d1), P(u0, d1), srgb(.05, .06, .08), 5, [[0, 0], [u1 - u0, 0], [u1 - u0, rows * 1.7], [0, rows * 1.7]]);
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
const AXIS = [[-762.5, -352], [-761.5, -338], [-757.5, -328.5], [-751.8, -320], [-747.6, -310], [-746, -298], [-745.7, -285],
  [-746.6, -270], [-747.6, -258], [-748.8, -246], [-750.2, -233], [-751.6, -220], [-753.2, -205], [-754.6, -190]];
const HALF = 3.7;

export function createStreet(data, {low} = {}) {
  const group = new T.Group();
  group.name = 'avenue';
  let seed = 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const B = new Builder();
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
  const lift = (i, d, extra) => Math.max(roadY[i], ground(...off(i, d))) + extra;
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
  const asphalt = srgb(.38, .38, .37), darkAsphalt = srgb(.27, .27, .265), granite = srgb(.62, .61, .58), paint = srgb(.92, .92, .88), yellow = srgb(.95, .78, .1);
  const last = S.length - 1;

  // --- la chaussée
  band(0, last, -HALF, HALF, (i, d) => roadY[i] + .06, asphalt, 1);
  // axe en tirets (3 m / 5 m), ligne continue dans le virage du nord
  const iCurve = sAtZ(-300);
  for (let i = 0; i < last; i++) {
    const s = S[i].s;
    if (i < iCurve ? true : (s % 8) < 3) band(i, i + 1, -.065, .065, (k) => roadY[k] + .075, paint, 10);
  }
  // passages piétons : bandes de 0,5 m parallèles à l'axe, 2,5 m de long
  const zebra = (zc, d0, d1) => {
    const ic = sAtZ(zc), i0 = ic - 2, i1 = ic + 3;
    for (let d = d0 + .25; d + .5 <= d1; d += 1) band(i0, i1, d, d + .5, k => roadY[k] + .078, paint, 10);
  };
  zebra(-246, -HALF, HALF);
  zebra(-221, -HALF, HALF);
  // arrêt de car : zigzag jaune côté est, le long de la bordure
  {
    const i0 = sAtZ(-262), i1 = sAtZ(-238), step = 8;
    for (let i = i0; i < i1; i++) {
      const k = (i - i0) % step, up = Math.floor((i - i0) / step) % 2;
      const f0 = k / step, f1 = (k + 1) / step;
      const d0 = up ? 1.6 + 1.9 * f0 : 3.5 - 1.9 * f0, d1 = up ? 1.6 + 1.9 * f1 : 3.5 - 1.9 * f1;
      band(i, i + 1, k2 => (k2 === i ? d0 : d1) - .08, k2 => (k2 === i ? d0 : d1) + .08, k2 => roadY[k2] + .078, yellow, 10);
    }
    band(i0, i1, HALF - .45, HALF - .33, k => roadY[k] + .078, yellow, 10);
  }
  // bordures de granit des deux côtés (dessus et face), avec caniveau
  for (const side of [-1, 1]) {
    const dIn = side * HALF, dOut = side * (HALF + .16);
    band(0, last, dIn, dOut, (i) => roadY[i] + .2, granite, 7);
    for (let i = 0; i < last; i++) {
      const a = off(i, dIn), b = off(i + 1, dIn);
      B.quad(V3(a[0], roadY[i] + .06, a[1]), V3(b[0], roadY[i + 1] + .06, b[1]), V3(b[0], roadY[i + 1] + .2, b[1]), V3(a[0], roadY[i] + .2, a[1]), granite, 7);
    }
    // caniveau : bande de pavés plus claire au pied de la bordure
    band(0, last, side * (HALF - .3), side * HALF, (i) => roadY[i] + .065, srgb(.5, .49, .46), 7);
  }
  // --- côté ouest : le grand trottoir d'enrobé sombre devant les jardins (de z -279 à -200)
  // limite des jardins : palissade à x -765 devant la maison à étage, x -757 devant la maison basse (décroché à z -251)
  const fenceX = z => z > -251 ? -764.8 + (z + 251) * .012 : -757.2 + (z + 251) * .02;
  const iN = sAtZ(-279), iS = sAtZ(-200);
  const westEdge = i => (fenceX(S[i].z) - S[i].x) / Math.max(.5, S[i].nx);
  band(iN, iS, i => westEdge(i), -(HALF + .16), (i) => roadY[i] + .2, darkAsphalt, 1);
  // trottoir ordinaire ailleurs (1,8 m)
  band(0, iN, -(HALF + 2), -(HALF + .16), (i) => roadY[i] + .2, srgb(.42, .41, .4), 1);
  band(iS, last, -(HALF + 2), -(HALF + .16), (i) => roadY[i] + .2, srgb(.42, .41, .4), 1);
  // --- côté est : trottoir, bande plantée (haie basse et graminées), voie de l'aire
  const iE0 = sAtZ(-266), iE1 = sAtZ(-205);
  band(0, last, HALF + .16, HALF + 2.6, (i) => roadY[i] + .2, srgb(.44, .43, .41), 1);
  band(iE0, iE1, HALF + 2.6, HALF + 2.75, (i) => roadY[i] + .28, granite, 7);
  band(iE0, iE1, HALF + 2.75, HALF + 6.2, (i) => roadY[i] + .24, srgb(.18, .16, .11), 0);
  band(iE0, iE1, HALF + 6.2, HALF + 6.35, (i) => roadY[i] + .28, granite, 7);
  for (let i = iE0 + 2; i < iE1 - 2; i += 2) {
    const [x, z] = off(i, HALF + 4.4 + (rnd() - .5) * 1.2);
    const y = roadY[i] + .24, r = rnd();
    if (r < .6) B.blob(x, y, z, .9 + .4 * rnd(), .55 + .35 * rnd(), .9 + .4 * rnd(), srgb(.19, .3, .09).multiplyScalar(.8 + .4 * rnd()), rnd, 9, 2);
    else B.tuft(x, y, z, 1.1 + .5 * rnd(), .5, srgb(.5, .52, .22), rnd, 90);   // graminées
  }
  // l'aire : enrobé et places de camping-cars (lignes blanches)
  band(iE0, iE1, HALF + 6.35, HALF + 21, (i, d) => Math.max(roadY[i], ground(...off(i, d))) + .1, srgb(.4, .4, .39), 1);
  for (let i = iE0 + 6; i < iE1; i += 9) band(i, i + 1, HALF + 8, HALF + 15, (k, d) => Math.max(roadY[k], ground(...off(k, d))) + .12, paint, 10);

  // --- mobilier : bornes, bacs à fleurs, lampadaires, arrêt de car
  const concrete = srgb(.6, .58, .55);
  for (const z of [-249.5, -253.5, -266, -270, -275.5, -240, -236]) {
    const i = sAtZ(z), [x, zz] = off(i, -(HALF + .75));
    B.dome(x, roadY[i] + .2, zz, .27, concrete.clone().multiplyScalar(.9 + .2 * rnd()));
  }
  const planter = (x, z, rot) => {
    const y = Math.max(ground(x, z), roadY[sAtZ(z)] + .2);
    B.box(x, y, z, 1.2, .7, 1.2, rot, srgb(.4, .25, .15), 4);
    B.box(x, y + .7, z, 1.28, .06, 1.28, rot, srgb(.36, .22, .13), 4);
    for (let k = 0; k < 5; k++) {
      const a = rnd() * 6.28, r = rnd() * .35;
      const c = rnd() < .3 ? srgb(.3, .12, .2) : srgb(.24, .38, .12);
      if (k < 2) B.blob(x + Math.cos(a) * r, y + .7, z + Math.sin(a) * r, .25 + .1 * rnd(), .35 + .2 * rnd(), .25 + .1 * rnd(), c, rnd, 9, 1);
      else B.tuft(x + Math.cos(a) * r, y + .72, z + Math.sin(a) * r, .7 + .3 * rnd(), .2, c, rnd, 40);
    }
  };
  planter(-760.5, -243.5, .2);
  planter(-756.5, -261.5, .15);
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
  for (const z of [-257.5, -291, -228, -205]) {
    const i = sAtZ(z), [x, zz] = off(i, -(HALF + .6));
    lamp(x, zz, [S[i].nx, S[i].nz]);
  }
  for (const z of [-275, -240]) {
    const i = sAtZ(z), [x, zz] = off(i, HALF + 1.2);
    lamp(x, zz, [-S[i].nx, -S[i].nz]);
  }
  {
    // poteau d'arrêt de car, jaune, avec son panneau
    const i = sAtZ(-249.5), [x, z] = off(i, HALF + .55), y = roadY[i] + .2;
    B.cyl(x, y, z, .045, .045, 2.6, yellow, 0, 6);
    B.box(x, y + 2.05, z, .06, .55, .45, Math.atan2(S[i].nz, S[i].nx), srgb(.95, .85, .2), 0);
    B.box(x, y + 1.55, z, .07, .4, .3, Math.atan2(S[i].nz, S[i].nx), srgb(.9, .9, .88), 0);
  }

  // --- camping-cars (cellule blanche, cabine, vitres, roues)
  const camper = (x, z, rot, c) => {
    const y = Math.max(ground(x, z), roadY[sAtZ(z)]) + .1;
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const at = (u, w) => [x + u * ca - w * sa, z + u * sa + w * ca];
    const B3 = (u, yy, w, sx, sy, sz, col, pat = 0) => { const [a, b] = at(u, w); B.box(a, y + yy, b, sx, sy, sz, rot, col, pat); };
    B3(-1, .45, 0, 5, 2.55, 2.3, c);                                   // cellule
    B3(1.75, 2.2, 0, 1.1, .75, 2.2, c.clone().multiplyScalar(.97));    // capucine au-dessus de la cabine
    B3(2.35, .45, 0, 1.6, 1.15, 2.1, srgb(.9, .9, .9));                // cabine (bas)
    B3(2.15, 1.6, 0, 1.2, .62, 2.04, srgb(.08, .09, .1), 6);           // pare-brise et vitres de cabine
    B3(3.1, .5, 0, .2, .45, 2.0, srgb(.15, .15, .16));                 // calandre
    B3(-1, .4, 0, 5.2, .12, 2.34, srgb(.6, .62, .65));                 // jupe
    B3(-1, 1.5, 0, 5.04, .1, 2.34, srgb(.55, .58, .62));               // bande décorative
    for (const [u, w] of [[-2, 1], [2.3, 1], [-2, -1], [2.3, -1]]) {
      const [wx, wz] = at(u, w);
      B.box(wx, y + .02, wz, .72, .66, .28, rot, srgb(.04, .04, .04), 0);
    }
    for (const [u, w, l] of [[-1.8, 1.16, 1.2], [.2, 1.16, .7], [-1.8, -1.16, 1.2], [-3.52, 0, 1]]) {
      const [wx, wz] = at(u, w);
      B.box(wx, y + 1.75, wz, w ? l : .03, .55, w ? .03 : l, rot, srgb(.09, .1, .11), 6);
    }
    const [dx, dz] = at(-.4, 1.16);
    B.box(dx, y + .55, dz, .6, 1.85, .03, rot, srgb(.85, .85, .85), 0);   // porte de la cellule
  };
  camper(-726.5, -237, 1.45, srgb(.92, .92, .9));
  camper(-728.5, -228, 1.5, srgb(.94, .93, .9));
  camper(-731.5, -218.5, 1.55, srgb(.9, .9, .88));

  // --- maisons en face de l'aire (BD TOPO), refaites : les contours remplacés sont rendus à buildings.js
  const replaced = new Set(), replacedObjs = new Set();
  const specs = {
    // maison à étage, pignon sur l'avenue : la « maison bleue », enduit bleu ciel
    '-786,-248': {storeys: 2, eave: 5.6, pitch: .7, wall: new T.Color(.47, .62, .78), roof: srgb(.38, .17, .12), shut: 1, doorFace: 0, doorAt: 1,
      chimneys: [[-3, -1.2], [-4.3, -1.2]], attic: true},
    // maison basse aux panneaux solaires, pignon sur l'avenue
    '-776,-265': {storeys: 1, eave: 3, pitch: .66, wall: srgb(.95, .94, .9), roof: srgb(.6, .27, .16), doorFace: 1, doorAt: 1,
      chimneys: [[1.2, -.9]], solar: {side: 1, u0: -5.5, u1: -1.2, rows: 2}, dish: [4.2, -2.6], attic: true},
    // maison basse à véranda, plus au nord
    '-774,-296': {storeys: 1, eave: 3.1, pitch: .7, wall: srgb(.93, .9, .82), roof: srgb(.58, .25, .17), doorFace: 1, doorAt: 0, chimneys: [[-2, .8]]},
  };
  for (let bi = 0; bi < data.buildings.length; bi++) {
    const b = data.buildings[bi];
    let ring = b.r;
    if (ring.length > 3 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring = ring.slice(0, -1);
    let cx = 0, cz = 0;
    for (const [x, z] of ring) { cx += x; cz += z; }
    cx /= ring.length; cz /= ring.length;
    if (!(cx > -836 && cx < -758 && cz > -350 && cz < -195)) continue;
    if (b.u !== 'Résidentiel' || ring.length > 9) continue;
    const r = minRect(ring);
    if (r.L * r.W > 260 || r.W < 6) continue;
    const key = `${Math.round(cx)},${Math.round(cz)}`;
    const sp = specs[key] || {
      storeys: b.h > 6.2 ? 2 : 1, eave: b.h > 6.2 ? 5.4 : 3, pitch: .62 + .12 * rnd(), attic: b.h > 5,
      wall: srgb(.9, .87, .8).multiplyScalar(.92 + .1 * rnd()), roof: srgb(.55, .25, .16).multiplyScalar(.75 + .35 * rnd()),
      doorFace: rnd() < .5 ? 0 : 1, doorAt: 0, chimneys: [[r.L * (rnd() - .5) * .5, r.W * .1]],
    };
    house(B, data, {...r, ...sp}, rnd);
    replaced.add(bi);
    replacedObjs.add(b);
  }
  // annexe accolée à la maison basse du nord (garage) : toit plat
  // (gardée telle que la BD TOPO la décrit par buildings.js)

  // --- clôtures : muret blanc enduit, palissade de lattes brun foncé, piliers, portillon
  const fenceY = (x, z) => ground(x, z);
  const fence = (pts, gates = []) => {
    const wallC = srgb(.92, .92, .89), wood = srgb(.24, .15, .1);
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0] = pts[k], [x1, z1] = pts[k + 1];
      const l = Math.hypot(x1 - x0, z1 - z0), rot = Math.atan2(z1 - z0, x1 - x0);
      const n = Math.max(1, Math.round(l / 1));
      for (let j = 0; j < n; j++) {
        const t0 = j / n, t1 = (j + 1) / n, tm = (t0 + t1) / 2;
        const x = x0 + (x1 - x0) * tm, z = z0 + (z1 - z0) * tm;
        if (gates.some(([gx, gz, gw]) => Math.hypot(gx - x, gz - z) < gw / 2)) continue;
        const y = Math.max(fenceY(x, z), roadY[sAtZ(z)] + .2) - .15;
        B.box(x, y, z, l / n + .01, .62, .22, rot, wallC, 3);
        B.box(x, y + .62, z, l / n + .02, .05, .26, rot, srgb(.85, .85, .82), 7);
        // lattes
        const m = Math.round(l / n / .13);
        for (let q = 0; q < m; q++) {
          const tt = t0 + (t1 - t0) * (q + .5) / m;
          B.box(x0 + (x1 - x0) * tt, y + .67, z0 + (z1 - z0) * tt, .075, .72 + .03 * rnd(), .022, rot, wood.clone().multiplyScalar(.85 + .3 * rnd()), 4, true);
        }
        B.box(x, y + .82, z, l / n, .07, .03, rot, wood, 4);
        B.box(x, y + 1.22, z, l / n, .07, .03, rot, wood, 4);
      }
    }
    for (const [gx, gz, gw, rot] of gates) {
      const c = Math.cos(rot), s = Math.sin(rot), y = Math.max(fenceY(gx, gz), roadY[sAtZ(gz)] + .2) - .15;
      for (const e of [-1, 1]) {
        const px = gx + c * e * (gw / 2 + .2), pz = gz + s * e * (gw / 2 + .2);
        B.box(px, y, pz, .4, 1.55, .4, rot, srgb(.94, .94, .91), 3);
        B.box(px, y + 1.55, pz, .48, .08, .48, rot, srgb(.86, .86, .83), 7);
      }
      if (gw < 1.6) B.box(gx, y + .1, gz, gw, 1.25, .05, rot, srgb(.45, .32, .22), 4);
    }
  };
  const fz = z => [fenceX(z), z];
  // devant la maison à étage (de z -251 à -226), puis le long de la rue transversale
  fence([[-764.7, -251], [-764.4, -226.5], [-766.5, -224.8], [-778, -224.5]]);
  // décroché, puis devant la maison basse aux panneaux (portillon et portail)
  fence([[-764.7, -251], [-757.4, -251.3], fz(-278.5)], [[-761.3, -251.15, 1.1, 0], [-757.2, -262.5, 3, Math.PI / 2]]);
  // muret simple à piliers chapeautés de brique devant la maison du nord
  for (const [x0, z0, x1, z1] of [[-757.3, -279, -754.3, -297]]) {
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 1.2), rot = Math.atan2(z1 - z0, x1 - x0);
    for (let j = 0; j < n; j++) {
      const t = (j + .5) / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = ground(x, z) - .1;
      B.box(x, y, z, Math.hypot(x1 - x0, z1 - z0) / n + .01, .55, .25, rot, srgb(.92, .92, .89), 3);
    }
    for (const t of [0, .45, 1]) {
      const x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, y = ground(x, z) - .1;
      B.box(x, y, z, .45, 1.1, .45, rot, srgb(.9, .89, .85), 3);
      B.box(x, y + 1.1, z, .55, .12, .55, rot, srgb(.55, .3, .2), 8);
    }
  }
  // --- haies, arbustes, arbuste taillé en dôme
  const hedge = (pts, h, w, c) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0] = pts[k], [x1, z1] = pts[k + 1], l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / .9));
      for (let j = 0; j <= n; j++) {
        const t = j / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
        B.blob(x, ground(x, z) - .1, z, w * (.85 + .3 * rnd()), h * (.92 + .1 * rnd()), w * (.85 + .3 * rnd()), c.clone().multiplyScalar(.85 + .3 * rnd()), rnd, 9, 1);
      }
    }
  };
  const darkGreen = srgb(.12, .2, .08), green = srgb(.2, .32, .1);
  hedge([[-778.5, -253.2], [-766, -252.6]], 2.4, .9, darkGreen);                 // haie haute entre les deux jardins
  hedge([[-765.5, -250], [-765.6, -244]], 1.1, .7, green);
  hedge([[-765.4, -233], [-765.6, -228]], 1.2, .8, green);
  hedge([[-758.3, -264.5], [-758.3, -276]], 1.4, .8, green);
  hedge([[-768, -258.5], [-768, -253.8]], 1.2, .7, green);
  for (const [x, z, r, h] of [[-770, -245.5, 1.1, 1.1], [-768.5, -232, 1.3, 1.4], [-772.5, -236, .9, 1], [-760.5, -270, 1.4, 1.2], [-762, -275.5, 1, 1]])
    B.blob(x, ground(x, z) - .1, z, r, h, r, srgb(.2, .33, .1).multiplyScalar(.85 + .3 * rnd()), rnd, 9, 1);
  {
    // arbuste taillé en dôme devant le pignon de la maison à étage
    const x = -775.6, z = -248.6, y = ground(x, z);
    B.cyl(x, y - .1, z, .07, .06, 1.2, srgb(.3, .25, .2), 4, 6);
    B.blob(x, y + .9, z, 1.6, 1.15, 1.45, srgb(.27, .45, .1), rnd, 9, 2);
  }

  const material = patterned(new T.MeshStandardMaterial({vertexColors: true, roughness: .9, metalness: 0, side: T.DoubleSide}));
  const mesh = new T.Mesh(B.geometry(), material);
  mesh.name = 'avenue-maisons';
  group.add(mesh);

  // têtes des lampadaires : s'allument la nuit
  const glowMat = new T.MeshBasicMaterial({color: new T.Color(1, .78, .45), toneMapped: false});
  const heads = new T.InstancedMesh(new T.BoxGeometry(.5, .04, .2), glowMat, lamps.length);
  lamps.forEach((p, k) => heads.setMatrixAt(k, new T.Matrix4().makeTranslation(p.x, p.y, p.z)));
  group.add(heads);

  function update(env, state = {}) {
    const n = state.night || 0;
    glowMat.color.setRGB(.25 + 3.5 * n, .24 + 2.6 * n, .22 + 1.4 * n);
  }
  // skip(b) : vrai pour un bâtiment de la BD TOPO refait ici (à ne pas dessiner par buildings.js)
  return {group, update, replaced, skip: b => replacedObjs.has(b), lamps, triangles: B.pos.length / 9};
}
