import {normalesCompactes} from './compact.js';
import {ombrePiedGLSL} from './assises.js';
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
import {parSecteurs} from './champ.js';
import {indexerPans} from './pans.js';
import {veille,eclairement,interieurGLSL,cheminNuitGLSL,vitrage} from './eclairage.js';
import {passengerCar, van, vehiculeGare} from './vehicles.js';
import {localAire,bardageGLSL} from './kiosque.js';
import {maisonBleue,monde} from './maison-bleue.js';
import {abords} from './jardin.js';
import {fruitiers} from './cerisier.js';
import {impasse, jardin, angleSud, mursImpasse} from './impasse.js';
import {motorhomeArea} from './aire.js';
import {accotements} from './accotements.js';
import {avenueSud} from './avenue-sud.js';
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
  constructor(data) {
    this.data=data;
    this.shrubs = []; this.pos = []; this.nrm = []; this.col = []; this.pat = []; this.uv = [];
  }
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
    let minimum=-.35;
    if (pat === 9) {
      // Même dégagement pour la masse opaque et les feuilles en relief.
      // Un centre hors du chemin ne suffit pas pour une haie de 2 m.
      const sol=this.data.groundAt(x,z);
      if(y-.7*ry-sol<2.6){
        const libre=this.data.bordChemin(x,z).distance-.13;
        const taille=Math.min(1,libre/(1.31*Math.max(rx,rz)));
        if(taille<.34)return;
        rx*=taille; rz*=taille;
      }
      if(y-ry<sol+.16)minimum=-.98;
      this.shrubs.push({x,y,z,rx,ry,rz,color});
      rx *= .91; ry *= .91; rz *= .91;
    }
    const a = ico(detail);
    const v = [], nn = [];
    const bump = new Map();
    for (let i = 0; i < a.count; i++) {
      const key = `${a.getX(i).toFixed(3)},${a.getY(i).toFixed(3)},${a.getZ(i).toFixed(3)}`;
      if (!bump.has(key)) bump.set(key, .9 + .2 * rnd());
      const k = bump.get(key), ay = Math.max(a.getY(i), minimum);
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
    const libre=this.data.bordChemin(x,z).distance-.07;
    if(libre<.11)return;
    r=Math.min(r,libre);h=Math.min(h,libre/.94);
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
    const n = 20, m = 7;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, b0 = j / m * Math.PI / 2, b1 = (j + 1) / m * Math.PI / 2;
      const p = (a, b) => new T.Vector3(x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * r, z + Math.sin(a) * Math.cos(b) * r);
      const v=[[a0,b0],[a0,b1],[a1,b1],[a1,b0]];
      const normal=v.map(([a,b])=>V3(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)));
      const tri=ids=>this.tri(...ids.map(i=>p(...v[i])),color,pat,
        ...ids.map(i=>v[i].map(u=>u*r)),ids.map(i=>normal[i]));
      if(j<m-1)tri([0,1,2]);
      tri([0,2,3]);
    }
  }
  geometry(low) {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute('pat', new T.Float32BufferAttribute(this.pat, 1));
    g.setAttribute('puv', new T.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingSphere();
    indexerPans(g);
    return low?normalesCompactes(g):g;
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
function patterned(material,data) {
  material.onBeforeCompile = shader => {
    shader.uniforms.assises={value:data.ombrePied};
    shader.uniforms.gritMap = {value: aggregate()};
    shader.uniforms.veille=veille;
    shader.uniforms.eclairement=eclairement;
    shader.uniforms.saison = weatherUniforms.saison;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float pat;\nattribute vec2 puv;\nvarying float vPat;\nvarying vec2 vPuv;\nvarying vec3 vWp;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPat = pat; vPuv = puv; vWp = (modelMatrix * vec4(position, 1.)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
${pavementGLSL}
${ombrePiedGLSL}
${interieurGLSL}
${cheminNuitGLSL}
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
    diffuseColor.rgb*=1.-.78*ombrePied(vWp.xz);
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
    vec2 fp=fwidth(u);
    float motif=(.72 + .28 * wave) * mix(.45, 1., edge) * (.86 + .26 * id);
    diffuseColor.rgb *= mix(motif,.819,smoothstep(.35,1.1,max(fp.x,fp.y)));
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
  } else if (pt == 15.) {
    // Chaux vieillie sur les clôtures. Les traces restent au même
    // endroit sur la maçonnerie, indépendamment du calepinage.
    vec2 st = vec2(vWp.x+vWp.z,vWp.y);
    float patine=sfbm(st*vec2(.78,2.1));
    float tache=smoothstep(.52,.81,patine*.66+.5*sfbm(st*12.));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.406,.33),tache*.66)
      *(.828+.31*patine+.139*(sn(st*74.)-.5));
  } else if (pt == 16.) {
    vec3 n=normalize(cross(dFdx(vWp),dFdy(vWp)));
    vec3 dir=normalize(vWp-cameraPosition);
    vec3 r=reflect(dir,n);
    vec2 st=vec2(r.x-r.z,r.y);
    float horizon=smoothstep(-.03,.024,r.y-.06-.146*sfbm(vec2(st.x*14.,st.y*2.)));
    vec3 vue=mix(vec3(.074,.091,.065),vec3(.346,.473,.585),horizon);
    float fresnel=.356+.59*pow(1.-abs(dot(n,dir)),3.);
    float rideau=1.-smoothstep(.113,.414,min(vPuv.x,1.-vPuv.x)+vPuv.y*.048);
    vec3 piece=vec3(.018,.021,.022)+vec3(.205,.198,.176)*rideau*(.67+.33*sin(vPuv.x*93.));
    diffuseColor.rgb=mix(piece,vue,fresnel);
    totalEmissiveRadiance+=pieceEclairee(vPuv,(vPat-16.024)/.416)*(1.-fresnel*.64)*(1.-.33*rideau);
    roughAdd=-.722;
  } else if (pt == 17. || pt == 19.) {
    // Dallage calcaire et petits pavés du jardin, joints légèrement
    // irréguliers. Filtrer la ligne au-delà d'un demi-pixel.
    vec2 q=vPuv/(pt==17.?vec2(.562,.417):vec2(.205,.106));
    vec2 f=fwidth(q);
    q+=.011*(sn(q*8.)-.5);
    q.x+=.5*mod(floor(q.y),2.);
    vec2 d=min(fract(q),1.-fract(q));
    float joint=1.-smoothstep(.004,.023+min(.12,.25*max(f.x,f.y)),min(d.x,d.y));
    joint*=1.-smoothstep(.15,.83,max(f.x,f.y));
    float t=sh1(floor(q));
    diffuseColor.rgb*=mix(1.,.345,joint)*(.71+.31*t+.29*sfbm(vPuv*4.))*mix(vec3(1.),aggregate(vPuv),.51);
  } else if (pt == 18.) {
    float traces=abs(abs(vPuv.x+5.413)-.891);
    float terre=sfbm(vPuv*.94)+.36*sfbm(vPuv*5.);
    float marques=1.-smoothstep(.046,.45,traces+.27*(terre-.616));
    diffuseColor.rgb*=mix(vec3(1.),aggregate(vPuv),.683)*(.54+.56*terre-.114*marques);
  } else if (pt == 20.) {
    // Écorce sombre, lenticelles horizontales et îlots de lichen.
    vec2 p=vec2(vWp.x+.72*vWp.z,vWp.y);
    vec2 q=vec2(vWp.z-.66*vWp.x,vWp.y);
    float b=sn(p*vec2(34.,7.))*.61+sn(q*vec2(78.,17.))*.39;
    float l=sfbm(p*14.30)*.57+sfbm(q*28.)*.55;
    float f=sn(q*vec2(11.,155.));
    diffuseColor.rgb*=.39+.74*b+.34*smoothstep(.64,.83,f);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.371,.38,.301)*(.451+.81*f),smoothstep(.537,.729,l));
  } else if (pt == 21.) {
    // Nervures du tablier. Sous le seuil du pixel elles prennent leur
    // valeur moyenne au lieu de créer un moiré sur la porte blanche.
    float u=vPuv.x/.074;
    float bord=fract(u);
    float ombre=.775+.246*smoothstep(.04,.19,bord)+.08*smoothstep(.79,.98,bord);
    diffuseColor.rgb*=mix(ombre,.989,smoothstep(.26,.88,fwidth(u)));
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
    if(vPat>6.01)totalEmissiveRadiance+=pieceEclairee(vPuv,(vPat-6.024)/.416);
    roughAdd = -.8;
${bardageGLSL}
  } else if (pt == 24.) {
    // Ordonnée locale mesurée à partir de la pelouse ou du dallage.
    float usure=sfbm(vPuv*vec2(4.5,1.66));
    float pied=1.-smoothstep(.0,.13+.238*usure,vPuv.y);
    float poussiere=sn(vWp.xz*36. + vec2(vWp.y*21.,-vWp.y*37.));
    float grain=1.-smoothstep(.012,.065,length(fwidth(vPuv)));
    diffuseColor.rgb*=.973+.128*(usure-.52)+.201*(poussiere-.5)*grain;
    diffuseColor.rgb*=1.-pied*(.44+.187*usure)*vec3(.921,.957,1.);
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
  } else if (pt == 25.) {
    totalEmissiveRadiance+=vec3(1.72,1.31,.88)*veille.x;
  }
  totalEmissiveRadiance+=diffuseColor.rgb*reverberes(vWp)*(1.-smoothstep(2.,6.,vWp.y));`)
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
  data.assises.push(corners.map(([u,v])=>{ const q=at(u,base,v);return [q.x,q.z]; }));
  for (let i = 0; i < 4; i++) {
    const [u0, w0] = corners[i], [u1, w1] = corners[(i + 1) % 4];
    const len = Math.hypot(u1 - u0, w1 - w0);
    const A=at(u0,base,w0),D=at(u1,base,w1);
    const ga=data.groundAt(A.x,A.z),gb=data.groundAt(D.x,D.z);
    B.quad(A,D, at(u1,floor,w1), at(u0,floor,w0), plinth, 24,
      [[0,base-ga],[len,base-gb],[len,floor-gb],[0,floor-ga]]);
    const centre=at((u0+u1)/2,floor-.033,(w0+w1)/2);
    B.box(centre.x,centre.y,centre.z,len-.015,.037,.079,ang+i*Math.PI/2,plinth.clone().multiplyScalar(1.19),7);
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
  // ouvertures : fenêtres à cadre blanc, appui, volet roulant (souvent baissé), porte
  const windowAt = (face, u, y0, w, h, shut) => {
    // face : 0 = long pan w<0, 1 = long pan w>0, 2 = pignon u<0, 3 = pignon u>0
    const n = [[0, -1], [0, 1], [-1, 0], [1, 0]][face];
    const P = (a, y, d) => face < 2 ? at(a, y, n[1] * (W / 2 + d)) : at(n[0] * (L / 2 + d), y, a);
    const glass = srgb(.1, .12, .14), milieu=P(u,y0,0);
    B.quad(P(u - w / 2, y0, .02), P(u + w / 2, y0, .02), P(u + w / 2, y0 + h, .02), P(u - w / 2, y0 + h, .02), glass, vitrage(6,milieu.x,y0,milieu.z), [[0, 0], [1, 0], [1, 1], [0, 1]]);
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
      B.quad(P(u - w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h - hs, .06), P(u + w / 2, y0 + h, .06), P(u - w / 2, y0 + h, .06), srgb(.96, .965, .955), 12, [[0, 0], [w, 0], [w, hs], [0, hs]]);
      const box = P(u, y0+h-.045, .096);
      B.box(box.x,box.y,box.z,w+.02,.08,.105,ang+(face<2?0:Math.PI/2),srgb(.74,.75,.73),7);
    }
  };
  const fw = 1.05, fh = 1.25;
  const storeys = o.storeys;
  for (const face of [0, 1, 2, 3]) {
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
  }
  // cheminées de brique, près du faîtage
  for (const [u, w] of o.chimneys ?? [[L * .3, W * .12]]) {
    const p = at(u, 0, w);
    const yb = eave + (W / 2 - Math.abs(w)) * Math.tan(o.pitch) - .3;
    const chimneyTop = ridge + .75;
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
  data.assises=[];data.piedsMobilier=[];
  const group = new T.Group();
  group.name = 'avenue';
  let seed = 4242;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const B = new Builder(data);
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
  const last = sAtZ(-191.54);

  // --- la chaussée
  band(0, last, -HALF, HALF, (i, d) => roadY[i] + .06, asphalt, 1);
  // axe en tirets serrés (3 m / 1,5 m, relevés sur la BD ORTHO HR), ligne
  // continue dans le virage du nord et de l'arrêt de car jusqu'au passage sud
  const iCurve = sAtZ(-337), passage=sAtZ(-242.45);
  const debutBus=sAtZ(-238.94), finBus=sAtZ(-223.4), finLigne=sAtZ(-217.5);
  for (let i = 0; i < last; i++) {
    if(i>=finLigne)continue;
    const s = S[i].s;
    if (i>=passage-3 && i<passage+4) continue;
    if (i < iCurve || (i>=passage+4 && i<finLigne) || (s % 4.5) < 3)
      band(i, i + 1, -.065, .065, (k) => roadY[k] + .075, paint, 10);
  }
  // Bande axiale claire du passage sud jusqu'à l'aire, prolongée par avenue-sud.js.
  band(sAtZ(-211), last, -.45, .45, (k) => roadY[k] + .066, srgb(.6, .575, .54), 1);
  // Peinture à l'entrée de la base, à la jonction de la voie prioritaire.
  band(sAtZ(-295.6),sAtZ(-285),HALF-.412,HALF-.063,i=>roadY[i]+.124,paint,10);
  // Cinq bandes sur l'orthophoto. Même milieu longitudinal, à un
  // demi-pas près, pour le bateau, les bandes et la paire de bornes.
  for(let k=-2;k<=2;k++)
    band(passage-2,passage+3,k*1.375-.277,k*1.375+.277,i=>roadY[i]+.078,paint,10);

  // Deux demi-zigzags au droit des arrêts, chacun de son côté de l’axe.
  for (const sens of [-1,1]) {
    const i0 = debutBus, i1 = finBus, step = 5;
    for (let i = i0; i < i1; i++) {
      const k = (i - i0) % step, up = Math.floor((i - i0) / step) % 2;
      const f0 = k / step, f1 = (k + 1) / step;
      const zig = f => sens * (.22 + (HALF - .58) * (up ? 1-f : f));
      const d0 = zig(f0), d1 = zig(f1);
      band(i, i + 1, k2 => (k2 === i ? d0 : d1) - .08, k2 => (k2 === i ? d0 : d1) + .08, k2 => roadY[k2] + .078, yellow, 10);
    }
  }
  // bordures de granit des deux côtés (dessus et face), avec caniveau
  const j0=sAtZ(-295.6),j1=sAtZ(-284.8);
  const roadRanges=[[0,j0],[j1,sAtZ(-257.87)],[sAtZ(-247.95),sAtZ(-202.6)]];
  const entreeNord = sAtZ(-221.5), entreeSud = sAtZ(-210.5);
  const ouest = [[0, entreeNord], [entreeSud, last]];
  // Bateaux à plat dans l'axe du passage piéton, des deux côtés.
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
    if (i===entreeSud) return [sud[0] + (angleSud[0]-sud[0])*.43, sud[1] + (angleSud[1]-sud[1])*.43];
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
  for(const [a,b] of [[0,j0],[j1,sAtZ(-257.87)]])
    band(a,b,HALF+.16,HALF+1.79,i=>roadY[i]+.06+.13*T.MathUtils.smoothstep(Math.min(Math.abs(i-a),Math.abs(i-b)),0,5),srgb(.44,.43,.41),1);
  // Interpolation sur l'arête est, pour éviter des marches aux accès.
  const east=S.map((v,i)=>{const [x,z]=off(i,HALF);return {x,z,y:roadY[i]};});
  const interpolate=(z,coord)=>{
    let i=Math.min(last-1,sAtZ(z));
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
  const surTrottoir=(x,z)=>data.accotements.niveau(x,z)??ground(x,z);
  const bornes=[];
  function borne([x,z]) {
    const y=surTrottoir(x,z), pierre=concrete.clone().multiplyScalar(.87+.09*Math.sin(x*77+z));
    B.cyl(x,y-.08,z,.248,.239,.257,pierre,7,20);
    B.dome(x,y+.177,z,.239,pierre);
    bornes.push([x,z]);
  }
  // Le milieu de la paire se projette exactement sur celui du passage,
  // même dans la courbe. Décalage de 1,12 m derrière la bordure ouest.
  const axeBorne=off(passage,-HALF-1.12).map((v,k)=>(v+off(passage+1,-HALF-1.12)[k])/2);
  const tangent=V3(-S[passage].nz-S[passage+1].nz,0,S[passage].nx+S[passage+1].nx).normalize();
  for(const s of [-1.57,1.57]) borne([axeBorne[0]+tangent.x*s,axeBorne[1]+tangent.z*s]);
  for (const z of [-266,-270,-275.5]) borne(off(sAtZ(z),-HALF-.688));
  // Deux autres plots encadrent la traversée de l'impasse.
  for(const d of [1.01,4.78])borne(off(entreeNord-2,-HALF-d));
  const bloqueBorne=(x,z)=>x< -747 && x> -770 && z> -284 && z< -218 &&
    bornes.some(([u,v])=>(x-u)**2+(z-v)**2<.447**2);
  const planter = (x, z, rot) => {
    const y = surTrottoir(x,z);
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
  planter(-756.87,-236.62,.175);
  planter(-753.32,-252.87,.191);
  planter(-741.3, -284, 0);
  const lamps = data.reverberes ??= [];
  const pole = srgb(.24, .28, .27);
  const lamp = (x, z, dir, y=surTrottoir(x,z)) => {
    const H=8.525;
    B.cyl(x,y-.07,z,.087,.048,H+.07,pole,0,12);
    B.cyl(x,y-.049,z,.124,.091,.465,pole,0,12);
    const q=(l,h)=>V3(x+dir[0]*l,y+H+h,z+dir[1]*l);
    const crosse=new T.QuadraticBezierCurve3(q(-.316,-.721),q(.638,-.038),q(1.71,-.214)).getPoints(10);
    for(let i=1;i<crosse.length;i++)cylAxis(B,crosse[i-1],crosse[i],.031,pole,0,8);
    cylAxis(B,q(0,-.753),q(.647,-.249),.022,pole);
    const tete=q(1.823,-.33);
    B.box(tete.x,tete.y,tete.z,.661,.148,.286,Math.atan2(dir[1],dir[0]),pole);
    B.cyl(tete.x,tete.y+.124,tete.z,.189,.078,.073,pole,0,12);
    const v=V3(dir[0]*.258,0,dir[1]*.258), w=V3(-dir[1]*.105,0,dir[0]*.105);
    const dessous=tete.clone().add(V3(0,-.016,0));
    const coin=(a,b)=>dessous.clone().addScaledVector(v,a).addScaledVector(w,b);
    B.quad(coin(-1,-1),coin(1,-1),coin(1,1),coin(-1,1),srgb(.52,.51,.47),25);
    lamps.push({x:tete.x,y:tete.y-.087,z:tete.z,hauteur:H-.417});
  };
  for (const z of [-248.25, -276.8, -205]) {
    const i = sAtZ(z), [x, zz] = off(i, -(HALF + .6));
    lamp(x, zz, [S[i].nx, S[i].nz]);
  }
  for (const z of [-275]) {
    const i = sAtZ(z), [x, zz] = off(i, HALF + 1.2);
    lamp(x, zz, [-S[i].nx, -S[i].nz]);
  }
  // Arrêts jaunes à fiche horaire et plan. Les deux socles blancs ont
  // des positions distinctes sur l'orthophoto récente (le mobilier
  // n'était pas au même endroit sur l'ancienne vue depuis le jardin).
  function arret(x,z,dir,y=surTrottoir(x,z)){
    const rot=.175, co=srgb(.965,.858,.25);
    const vert=srgb(.16,.315,.285);
    B.box(x,y-.029,z,.317,.071,.346,rot,paint,7);
    B.box(x,y+.032,z,.096,2.553,.088,rot,co);
    B.box(x,y+2.602,z,.073,.226,.069,rot,vert);
    const fiche=(ctx,W,H)=>{
      ctx.fillStyle='#414960';
      ctx.fillRect(.112*W,.256*H,.776*W,.083*H);
      ctx.fillStyle='#938e80';
      for(let j=0;j<7;j++)for(let i=0;i<5;i++)
        ctx.fillRect((.12+.157*i)*W,H*(.392+j*.066),W*.102,H*.019);
      ctx.fillStyle='#bbbbaa';ctx.fillRect(.075*W,.891*H,.85*W,.031*H);
    };
    for(const [h,l,d,f] of [[2.329,.484,.527,.133],[1.281,.833,.394,.153]]) {
      B.box(x,y+h-l/2,z,d,l,f,rot,co);
      for(const e of [-1,1]){
        const u=e*dir*Math.sin(rot),v=-e*dir*Math.cos(rot);
        const info=h>2;
        const panneau=signMesh([info?'BUS':'Horaires','','',''],{w:d-.048,h:l-.053,bg:'#e8e8df',fg:'#28355a',
          sizes:[info?.21:.092,.1,.1,.1],picto:fiche});
        group.add(placeSign(panneau,x+u*(f*.5+.004),y+h,z+v*(f*.5+.004),u,v));
      }
    }
  }
  arret(-758.84,-226.89,1);
  arret(-746.92,-234.76,-1);
  // Plaque ronde en fonte, sur le ragréage clair du trottoir.
  {
    const x=-758.07,z=-231.35, y=surTrottoir(x,z)+.023;
    const rond=(t,r,h)=>V3(x+Math.cos(t)*r,y+h,z+Math.sin(t)*r);
    const fonte=srgb(.274,.268,.24);
    for(let i=0;i<28;i++){
      const a=i/28*2*Math.PI,b=(i+1)/28*2*Math.PI;
      B.tri(V3(x,y+.003,z),rond(a,.276,.003),rond(b,.276,.003),fonte,7,[0,0],[.1,0],[0,.1]);
      B.quad(rond(a,.277,0),rond(a,.426+.023*Math.sin(a*7),0),rond(b,.426+.023*Math.sin(b*7),0),rond(b,.277,0),paint,7);
    }
    for(let i=-6;i<=6;i++){
      const l=Math.sqrt(.255**2-(i*.037)**2);
      B.box(x,y+.002,z+i*.037,2*l,.005,.009,0,srgb(.345,.339,.312));
    }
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
    }
    vehiculeGare(data,o);
    group.add(o);
  }
  park(van('atelier'),-694.97,-331.94,-.805,true);
  park(passengerCar(0x3f454e,4.35),-702.36,-316.31,-.877,true);
  park(passengerCar(0x7d3027,4.24),-706.47,-331.22,-.91,true);
  park(passengerCar(0x8c9499,3.96),-704.33,-329.79,2.237,true);
  park(passengerCar(0x743c38,4.13),-722.55,-342.16,-.21,true);
  park(passengerCar(0xb7b9b4,4.06),-722.31,-336.95,2.93,true);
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
    if (key === '-786,-248') {
      replaced.add(bi); replacedObjs.add(b);
      continue;
    }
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
      localAire(B,data,minRect(ring),cylAxis); replaced.add(bi); replacedObjs.add(b);
      // Trois mâts distincts sur le parvis, à l'angle du guichet.
      for (const [x,z,pattern] of [[-731.8,-261.6,'bleu'],[-730.38,-258.27,'blanc'],[-729.14,-255.29,'rouge']]){
        const y=data.groundAt(x,z);
        B.box(x,y-.07,z,.286,.125,.286,.23,srgb(.56,.54,.51),7);
        B.box(x,y+.055,z,.218,.018,.218,.23,srgb(.41,.44,.47));
        B.cyl(x,y+.07,z,.076,.065,.247,srgb(.691,.701,.68),0,12);
        B.cyl(x,y+.317,z,.065,.051,.018,srgb(.59,.62,.62),0,12);
        for(let i=0;i<4;i++)B.cyl(x+.092*Math.cos(i*1.57),y+.072,z+.092*Math.sin(i*1.57),.013,.013,.017,srgb(.53,.54,.53),0,6);
        data.piedsMobilier.push([x,z,.149]);
        B.cyl(x,y+.311,z,.052,.03,6.289,srgb(.84,.84,.83),0,10);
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

  const maison = new Builder(data);
  maisonBleue(maison,cylAxis);
  const {solPortillon,bloque}=abords(maison,group,data,{cylAxis,van,portes,rnd,low});
  const ventJardin=fruitiers(maison,group,data,{cylAxis,low});
  const enduit=patterned(new T.MeshStandardMaterial({vertexColors:true,roughness:.884,side:T.DoubleSide}),data);
  // Les faces des boîtes du constructeur regardent vers l'intérieur.
  // Le dos des volumes ne projette pas sa propre ombre sur la façade.
  enduit.shadowSide=T.FrontSide;
  const habitation=new T.Mesh(maison.geometry(low),enduit);
  habitation.name='maison-bleue';
  group.add(habitation);
  {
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
  // Rejets bas sur la face nord de la haie, à l'écart de l'escalier.
  hedge([monde(2,-9.07),monde(14.5,-9.16)],.81,.558,darkGreen);
  hedge([[-763.25,-250.6],[-764.16,-248.56]],2.03,.944,green);
  hedge([[-764.25,-248.96],[-766.37,-249.62]],1.73,.947,darkGreen);
  hedge([[-799.73,-244.7],[-800.15,-236.44],[-800.6,-232.09],[-798.7,-231.07]],2.48,1.13,green);
  hedge([[-801.1,-242],[-799.8,-252.73],[-797.76,-254.11]],3.06,1.395,darkGreen);
  hedge([[-771.82,-235.57],[-771.93,-237.75]],.839,.624,green);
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
  for (const [x, z, r, h] of [[-760.5, -270, 1.4, 1.2], [-762, -275.5, 1, 1]])
    B.blob(x, ground(x, z) - .1, z, r, h, r, srgb(.2, .33, .1).multiplyScalar(.85 + .3 * rnd()), rnd, 9, 1);
  plantShrubs(group,maison.shrubs,low);
  const sheds = clubAccess(B,group,data,{cylAxis,signMesh,placeSign,rnd,flags,portes});
  for (const b of sheds) replacedObjs.add(b);
  const clotures=avenueSud(B,group,data,low,lamp,arret,S[last],roadY[last]+.06);
  plantShrubs(group, B.shrubs, low);
  const material = patterned(new T.MeshStandardMaterial({vertexColors: true, roughness: .9, metalness: 0, side: T.DoubleSide}),data);
  material.shadowSide=T.FrontSide;
  const mesh = new T.Mesh(B.geometry(low), material);
  // Seul le mobilier porte ombre. Le marquage sur la route est une couche de peinture.
  mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  mesh.customDepthMaterial.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float pat;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nif(pat==1. || pat==10. || pat==14.) gl_Position=vec4(2.,2.,2.,1.);');
  };
  mesh.name = 'avenue-maisons';
  group.add(parSecteurs(mesh,48));

  function update(env, state = {}, time=0, dt=0, camera) {
    flags.update(time,dt,state,camera);
    ventJardin(time,state.wind);
  }
  // skip(b) : vrai pour un bâtiment de la BD TOPO refait ici (à ne pas dessiner par buildings.js)
  return {group, update, replaced, skip: b => replacedObjs.has(b), lamps, triangles: (B.pos.length+maison.pos.length) / 9, portes, solPortillon,
    bloque:(x,z)=>bloque(x,z)||bloqueBorne(x,z)||clotures(x,z)};
}
