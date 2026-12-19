// La flore des rives (hors roseaux, faits par props.js), d'après le cahier des charges du Refuge LPO du lac de
// Vesoul-Vaivre (LPO Franche-Comté, novembre 2008 ; docs/SOURCES.md). Tout est dessiné en code au lancement.
//
//  - Butome en ombelle (Butomus umbellatus), protégé en Franche-Comté : touffes au bord de l'eau, ombelles roses en été.
//    Emplacements exacts non publiés : quelques touffes sur les bords peu profonds (À vérifier).
//  - Tulipe sauvage (Tulipa sylvestris), protégée en France : « plusieurs stations de plusieurs centaines de plantes »,
//    « en bordure de l'ancien cours du Durgeon ». Ici le long du Durgeon de la BD TOPO près du lac (À vérifier).
//  - Mégaphorbiaies (Corine 37.1, 37.71) : reine-des-prés et salicaire en lisière de la ripisylve et des berges.
//  - Magnocariçaies (53.21) : grandes laîches dans les zones humides (le marais, au sud-ouest).
//  - Prairies de fauche inondables (38.22), « environ 80 % » du site : fleurs de prairie en mai et juin, fauchées fin juin.
//    Hors de la pelouse tondue de la base de loisirs.
// Calendrier de floraison : périodes habituelles de ces espèces (À vérifier sur place).
import * as T from 'three';
import {herbesHautes} from './herbes-hautes.js';
import {graminees} from './graminees.js';
import {butomes} from './props/butomes.js';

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

// Les espèces : hauteur (m), largeur (m), saison de végétation et de floraison (jours de l'année), fanée l'hiver.
const PLANTS = [
  {name: 'butome', h: 1.2, w: .7, grow: [130, 290], bloom: [160, 230]},
  {name: 'salicaire', h: 1.2, w: .6, grow: [120, 300], bloom: [185, 245]},
  {name: 'reine-des-prés', h: 1.3, w: .7, grow: [110, 300], bloom: [170, 230]},
  {name: 'laîche', h: 1.0, w: .9, grow: [0, 366], bloom: [120, 170], dry: true},
  {name: 'tulipe sauvage', h: .4, w: .22, grow: [70, 150], bloom: [95, 125]},
  {name: 'renoncule', h: .55, w: .35, grow: [80, 260], bloom: [125, 190], meadow: true},
  {name: 'marguerite', h: .5, w: .3, grow: [60, 300], bloom: [125, 200], meadow: true},
  {name: 'trèfle', h: .25, w: .25, grow: [90, 280], bloom: [140, 220], meadow: true},
  {name: 'cardamine', h: .35, w: .22, grow: [70, 160], bloom: [95, 135], meadow: true},
  {name: 'lychnis', h: .55, w: .3, grow: [100, 220], bloom: [135, 185], meadow: true},
];
const N = PLANTS.length;

// Atlas : une case par espèce, en haut en fleur, en bas en feuilles. Couleurs en sRVB.
function atlas() {
  const CW = 128, CH = 256, Wd = CW * N, Hd = CH * 2;
  const mk = () => { const c = document.createElement('canvas'); c.width = Wd; c.height = Hd; return [c, c.getContext('2d')]; };
  const [cc, col] = mk(), [ca, alp] = mk();
  col.fillStyle = '#4a5a2a'; col.fillRect(0, 0, Wd, Hd);
  alp.fillStyle = '#000'; alp.fillRect(0, 0, Wd, Hd);
  const both = f => { f(col, false); f(alp, true); };
  const W = c => c ? '#fff' : null;
  const stroke = (pts, w, color) => both((g, a) => { g.strokeStyle = W(a) || color; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
  const blade = (x0, y0, x1, y1, w, color, bend = 0) => both((g, a) => {
    const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
    const nx = -(y1 - y0), ny = x1 - x0, l = Math.hypot(nx, ny) || 1;
    g.fillStyle = W(a) || color; g.beginPath(); g.moveTo(x0 - nx / l * w, y0 - ny / l * w);
    g.quadraticCurveTo(mx - nx / l * w * .8, my - ny / l * w * .8, x1, y1);
    g.quadraticCurveTo(mx + nx / l * w * .8, my + ny / l * w * .8, x0 + nx / l * w, y0 + ny / l * w); g.fill();
  });
  const dot = (x, y, rr, color) => both((g, a) => { g.fillStyle = W(a) || color; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill(); });
  const star = (x, y, rr, n, color, center) => {
    both((g, a) => { g.fillStyle = W(a) || color; g.beginPath(); for (let k = 0; k < n * 2; k++) { const ang = k / (n * 2) * TAU, R = k % 2 ? rr * .45 : rr; g.lineTo(x + Math.cos(ang) * R, y + Math.sin(ang) * R); } g.fill(); });
    if (center) dot(x, y, rr * .3, center);
  };
  const greens = ['#3f5a22', '#4d6a2a', '#5a7430', '#36501e', '#62803a'];
  for (let t = 0; t < N; t++) for (let row = 0; row < 2; row++) {
    const r = rng(t * 17 + row * 5 + 3), ox = t * CW, oy = row * CH, flower = row === 0;
    const bx = ox + CW / 2, by = oy + CH - 2, gr = () => greens[Math.floor(r() * greens.length)];
    const name = PLANTS[t].name;
    // Le premier type est désormais modélisé en trois dimensions.
    if (!t) continue;
    // Les brins longs des laîches ne doivent pas déborder dans
    // les cases voisines des salicaires et des tulipes.
    both(g=>{g.save();g.beginPath();g.rect(ox+2,oy+2,CW-4,CH-4);g.clip();});
    if (name === 'salicaire' || name === 'reine-des-prés') {
      const n = 4 + Math.floor(r() * 3);
      for (let s = 0; s < n; s++) {
        const x0 = bx + (r() - .5) * 30, top = oy + 15 + r() * 40, x1 = x0 + (r() - .5) * 30;
        stroke([[x0, by], [x1, top]], 2.2, name === 'salicaire' ? '#5a4a2a' : '#6a3a2a');
        for (let y = by - 20; y > top + 50; y -= 14) { const f = (by - y) / (by - top), x = x0 + (x1 - x0) * f;
          blade(x, y, x - 22 - r() * 8, y - 8 - r() * 10, 3.5, gr(), 3); blade(x, y, x + 22 + r() * 8, y - 8 - r() * 10, 3.5, gr(), -3); }
        if (flower && name === 'salicaire') for (let y = top; y < top + 70; y += 3) { const f = (by - y) / (by - top), x = x0 + (x1 - x0) * f, w = 3 + 5 * (y - top) / 70;
          dot(x + (r() - .5) * w * 2, y, 2.4 + r(), r() < .5 ? '#a02c86' : '#b8489c'); }
        // corymbe irrégulier : quelques rameaux portant chacun un nuage de petites fleurs crème
        if (flower && name === 'reine-des-prés') for (let c = 0; c < 5; c++) {
          const cx = x1 + (r() - .5) * 34, cy = top + 4 + r() * 22;
          stroke([[x1, top + 30], [cx, cy]], 1.2, '#5a4a2a');
          for (let k = 0; k < 26; k++) { const a = r() * TAU, d = Math.sqrt(r()) * 9;
            dot(cx + Math.cos(a) * d * 1.3, cy + Math.sin(a) * d * .6, 1.2 + r() * 1.1, r() < .6 ? '#efe6c2' : r() < .7 ? '#e2d6a6' : '#f6f0da'); } }
      }
    } else if (name === 'laîche') {
      for (let k = 0; k < 34; k++) { const a = (r() - .5) * 2.45, l = 93 + r() * 137, dead = r() < .15;
        blade(bx + (r() - .5) * 20, by, bx + Math.sin(a) * 59, by - Math.cos(a) * l, 1.65, dead ? '#8a7a4a' : (r() < .5 ? '#4f6a3a' : '#5d7a44'), -a * 14); }
      if (flower) for (let k = 0; k < 6; k++) { const x = bx + (r() - .5) * 40, top = oy + 20 + r() * 40;
        stroke([[bx, by], [x, top]], 1.5, '#5a6a3a'); for (let j = 0; j < 3; j++) blade(x, top + j * 14, x + (r() - .5) * 6, top + j * 14 - 12, 2.6, '#3a2a1a'); }
    } else if (name === 'tulipe sauvage') {
      for (let k = 0; k < 3; k++) blade(bx + (r() - .5) * 10, by, bx + (r() - .5) * 70, by - 90 - r() * 50, 4, '#6a8a6a', (r() - .5) * 16);
      if (flower) { const tx = bx + (r() - .5) * 20, ty = oy + 40; stroke([[bx, by], [tx + 8, ty - 6], [tx + 14, ty + 6]], 2, '#6a8a5a');
        for (let k = 0; k < 6; k++) { const a = Math.PI / 2 + (k - 2.5) * .35; blade(tx + 14, ty + 4, tx + 14 + Math.cos(a) * 26, ty + 4 + Math.sin(a) * 30, 5, k % 2 ? '#f2d21e' : '#e8c414'); } }
    } else {
      // fleurs de prairie : une rosette et des tiges ; la fleur selon l'espèce
      for (let k = 0; k < 9; k++) { const a = (r() - .5) * 2.2; blade(bx, by, bx + Math.sin(a) * 40, by - 12 - r() * 30, 4, gr(), a * 10); }
      const n = flower ? 3 + Math.floor(r() * 4) : 0;
      for (let s = 0; s < n; s++) {
        const tx = bx + (r() - .5) * 70, ty = oy + 20 + r() * 60;
        stroke([[bx + (r() - .5) * 8, by], [tx, ty]], 1.6, '#4a6a2a');
        if (name === 'renoncule') { dot(tx, ty, 8, '#f5d200'); dot(tx, ty, 3, '#d8a800'); }
        else if (name === 'marguerite') { for (let k = 0; k < 16; k++) { const a = k / 16 * TAU; blade(tx, ty, tx + Math.cos(a) * 13, ty + Math.sin(a) * 9, 2.2, '#f8f8f2'); } dot(tx, ty, 4, '#e8b800'); }
        else if (name === 'trèfle') { for (let k = 0; k < 24; k++) dot(tx + (r() - .5) * 11, ty + (r() - .5) * 11, 2.2, r() < .5 ? '#c85a8a' : '#d880a8'); }
        else if (name === 'cardamine') { for (let k = 0; k < 6; k++) star(tx + (r() - .5) * 14, ty + (r() - .5) * 10, 5, 4, '#e2d0ee', '#c0a0d0'); }
        else if (name === 'lychnis') { for (let k = 0; k < 3; k++) star(tx + (r() - .5) * 12, ty + (r() - .5) * 10, 7, 5, '#e0709e', '#a03060'); }
      }
    }
    both(g=>g.restore());
  }
  const c = cc.getContext('2d').getImageData(0, 0, Wd, Hd).data, a = ca.getContext('2d').getImageData(0, 0, Wd, Hd).data;
  const out = new Uint8Array(Wd * Hd * 4);
  for (let i = 0; i < out.length; i += 4) { out[i] = c[i]; out[i + 1] = c[i + 1]; out[i + 2] = c[i + 2]; out[i + 3] = a[i]; }
  const tex = new T.DataTexture(out, Wd, Hd, T.RGBAFormat);
  tex.flipY = false; tex.generateMipmaps = true; tex.minFilter = T.LinearMipmapLinearFilter; tex.magFilter = T.LinearFilter; tex.anisotropy = 4; tex.needsUpdate = true;
  return tex;
}

const vertexShader = /* glsl */`
  attribute vec4 iPos;    // x, y, z, rotation
  attribute vec4 iData;   // espèce, hauteur, largeur, graine
  uniform float grow[${N}], bloom[${N}], time, wind, maxDist, detail;
  varying vec2 vUv;
  varying float vType, vFlower, vSeed, vDry;
  varying vec3 vWorld, vN;
  uniform float dry;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    int t = int(iData.x + .5);
    float g = grow[t];
    float d = distance(iPos.xyz, cameraPosition);
    // La prairie est préparée à 70 m, les dernières fleurs finissent
    // leur fondu avant la prochaine mise à jour des cases (10 m).
    g *= 1. - smoothstep(t >= 5 ? 34. : 300., t >= 5 ? 55. : maxDist, d);
    if (g <= .01 || d > maxDist) { gl_Position = vec4(2., 2., 2., 1.); return; }
    float lo=detail*(1.-.145*iData.w);
    float lointain=t>0&&t<4?smoothstep(.57*lo,.91*lo,d):1.;
    if(lointain<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
    float c = cos(iPos.w), s = sin(iPos.w);
    vec3 p = vec3(position.x * iData.z, position.y * iData.y * g, position.z * iData.z);
    p*=vec3(lointain,sqrt(lointain),lointain);
    p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
    float sway = g*lointain*position.y * position.y * iData.y * (.04 + .06 * wind);
    p.x += sway * sin(time * 1.7 + iData.w * 6.3 + iPos.x * .3);
    p.z += sway * .6 * sin(time * 1.3 + iData.w * 4.1 + iPos.z * .3);
    vec3 world = iPos.xyz + p;
    vec4 mvPosition = viewMatrix * vec4(world, 1.);
    gl_Position = projectionMatrix * mvPosition;
    vUv = uv;
    vType = iData.x;
    vFlower = step(fract(iData.w * 7.77), bloom[t]);
    vSeed = iData.w;
    vWorld = world;
    vN = normalize(vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z));
    vDry = dry * step(2.5, iData.x) * step(iData.x, 3.5);
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const fragmentShader = /* glsl */`
  uniform sampler2D map;
  uniform vec3 sunDir, sunColor, skyLight;
  varying vec2 vUv;
  varying float vType, vFlower, vSeed, vDry;
  varying vec3 vWorld, vN;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    float row = 1. - vFlower;
    vec2 uv = vec2((vType + clamp(vUv.x, .01, .99)) / ${N}., (row + 1. - clamp(vUv.y, .005, .995)) * .5);
    vec4 A = texture2D(map, uv);
    vec2 g = fwidth(uv * vec2(${128 * N}., 512.));
    float lod = max(0., log2(max(g.x, g.y)));
    float couverture=smoothstep(.13,.82,A.a*(1.+.23*lod));
    if(couverture<.06) discard;
    vec3 col = pow(A.rgb, vec3(2.2)) * (.85 + .3 * fract(vSeed * 13.1));
    col = mix(col, vec3(.198, .146, .056) * (.54 + .52 * fract(vSeed * 5.3)), vDry*.8);
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(mix(vN * sign(dot(vN, V) + 1e-4), vec3(0., 1., 0.), .55));
    float diff = max(0., dot(N, sunDir)) * .7 + .3;
    float trans = pow(max(0., dot(-V, sunDir)), 3.) * .35;
    float ao = .55 + .45 * smoothstep(0., .6, vUv.y);
    vec3 light = sunColor * (diff + trans) * .55 * ao + skyLight * (.6 + .4 * ao);
    gl_FragColor = vec4(col * light, couverture);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

function crossGeometry() {
  const pos = [], nrm = [], uv = [], idx = [];
  for (const [ax, az, nx, nz] of [[1, 0, 0, 1], [0, 1, 1, 0]]) {
    const b = pos.length / 3;
    for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
      pos.push((u - .5) * ax, v, (u - .5) * az); nrm.push(nx, 0, nz); uv.push(u, v);
    }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(nrm, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export async function createFlora(data, {low, shoreAt, orthoColor, roseaux=[]} = {}) {
  const group = new T.Group();
  group.name = 'flore';
  const r = rng(1992);
  const lake = data.lacEtBras || data.meta.lake;
  const H = (x, z) => data.heightAt(x, z);
  const isWater = (x, z) => H(x, z) < -.15;
  const pois = data.meta.pois || {};
  const base = pois['base de voile'] || [-678.7, -289.2];
  const marsh = pois['le marais'] || [-391, -585];
  const mown = (x, z) => Math.hypot(x - base[0], z - base[1]) < 150;        // pelouse tondue de la base de loisirs

  // arbres (pour la lisière de la ripisylve)
  let trees = [];
  try { trees = await (await fetch(data.url('trees.json'))).json(); } catch (e) { /* sans arbres */ }
  const tgrid = new Map(), TC = 20;
  for (const t of trees) { const k = Math.floor(t[0] / TC) + ',' + Math.floor(t[1] / TC); (tgrid.get(k) || tgrid.set(k, []).get(k)).push(t); }
  const nearTree = (x, z, d) => {
    const i0 = Math.floor(x / TC), j0 = Math.floor(z / TC);
    for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (const t of tgrid.get(i + ',' + j) || []) if (Math.hypot(t[0] - x, t[1] - z) < d + t[3]) return true;
    return false;
  };

  const inst = [];   // [x, y, z, rot, type, h, w, seed]
  // pas de plante sur un chemin : gravillons ou enrobé, clairs et peu saturés sur l'orthophoto (vue du chemin de la rive est)
  const cPave = new T.Color();
  const surChemin = (x, z) => {
    if (!orthoColor || H(x, z) < .15) return false;
    orthoColor(x, z, cPave);
    const mx = Math.max(cPave.r, cPave.g, cPave.b), mn = Math.min(cPave.r, cPave.g, cPave.b);
    return (mx - mn) / Math.max(mx, 1e-3) < .16 && (cPave.r * .3 + cPave.g * .59 + cPave.b * .11) > .3;
  };
  const sansPlantes = (x, z) => data.surDalle(x, z, .55) || data.surChemin?.(x, z, .45) ||
    data.surRoute?.(x, z) || data.niveauRiviere(x,z)!=null || data.inBuilding?.(x,z);
  const plant = (type, x, z, s = 1) => {
    x=Math.fround(x); z=Math.fround(z);
    if (sansPlantes(x, z) || surChemin(x,z))return;
    const P = PLANTS[type], y = data.groundAt(x,z);
    if(y<.046)return;
    inst.push([x, y-.023, z, r() * TAU, type, P.h * s * (.75 + .5 * r()), P.w * s * (.8 + .4 * r()), r()]);
  };
  // points le long d'une ligne, tous les pas mètres, avec la normale
  function along(line, step, cb) {
    for (let i = 0; i < line.length - 1; i++) {
      const [x0, z0] = line[i], [x1, z1] = line[i + 1], L = Math.hypot(x1 - x0, z1 - z0);
      if (!L) continue;
      const nx = -(z1 - z0) / L, nz = (x1 - x0) / L;
      for (let d = 0; d < L; d += step) cb(x0 + (x1 - x0) * d / L, z0 + (z1 - z0) * d / L, nx, nz);
    }
  }
  const rings = [lake.outline, ...(lake.islands || [])].map(r0 => [...r0, r0[0]]);

  // Mégaphorbiaies : lisière des berges boisées (ripisylve) et bords du Durgeon, par taches
  const mega = (x, z) => {
    if (isWater(x, z) || mown(x, z)) return;
    const h = H(x, z);
    if (h < .05 || h > 2.5) return;
    // une tache dense (une plante tous les 40 cm environ), dominée par une espèce, comme sur le terrain
    const n = 10 + Math.floor(r() * 12), q0 = r(), main = q0 < .45 ? 2 : q0 < .75 ? 1 : 3;
    for (let j = 0; j < n; j++) {
      const a = r() * TAU, d = Math.sqrt(r()) * 2.2, px = x + Math.cos(a) * d * 1.4, pz = z + Math.sin(a) * d;
      if (isWater(px, pz)) continue;
      const q = r();
      plant(q < .7 ? main : q < .85 ? 2 : q < .95 ? 1 : 3, px, pz, 1 - d * .08);
    }
  };
  for (const ring of rings) along(ring, 3, (x, z, nx, nz) => {
    if (r() > .45) return;
    for (const sgn of [1, -1]) { const d = 1.5 + r() * 3.5, px = x + nx * d * sgn, pz = z + nz * d * sgn;
      if (!isWater(px, pz) && nearTree(px, pz, 10)) mega(px, pz); }
  });
  const near = ([x, z]) => x > -1200 && x < 1300 && z > -900 && z < 900;
  const durgeon = (data.meta.rivers || []).filter(rv => rv.name && rv.name.includes('Durgeon') && rv.line.some(near)).map(rv => rv.line);
  for (const line of durgeon) along(line, 4, (x, z, nx, nz) => {
    if (r() > .5) return;
    for (const sgn of [1, -1]) mega(x + nx * (2 + r() * 4) * sgn, z + nz * (2 + r() * 4) * sgn);
  });

  // Grandes laîches : la zone humide du marais (au sud-ouest), sur les terres basses
  for (let k = 0; k < (low ? 250 : 600); k++) {
    const a = r() * TAU, d = Math.sqrt(r()) * 320, x = marsh[0] + Math.cos(a) * d, z = marsh[1] + Math.sin(a) * d, h = H(x, z);
    if (h > .05 && h < 1.2 && !isWater(x, z) && !mown(x, z)) plant(3, x, z);
  }

  // Tulipes sauvages : cinq stations de quelques centaines de pieds en bordure du Durgeon (À vérifier)
  const durgeonPts = [];
  for (const line of durgeon) along(line, 10, (x, z, nx, nz) => { if (near([x, z])) durgeonPts.push([x, z, nx, nz]); });
  for (let st = 0; st < 5 && durgeonPts.length; st++) {
    const [x, z, nx, nz] = durgeonPts[Math.floor((st + .5) / 5 * durgeonPts.length)];
    const cx = x + nx * 7, cz = z + nz * 7;
    for (let j = 0; j < (low ? 80 : 220); j++) {
      const px = cx + (r() + r() + r() - 1.5) * 8, pz = cz + (r() + r() + r() - 1.5) * 8;
      if (!isWater(px, pz) && H(px, pz) > .1) plant(4, px, pz);
    }
  }

  const tex = atlas();
  const uniforms = {
    ...T.UniformsUtils.clone(T.UniformsLib.fog),
    map: {value: tex}, detail:{value:low?23:35}, grow: {value: new Array(N).fill(1)}, bloom: {value: new Array(N).fill(0)},
    time: {value: 0}, wind: {value: .5}, maxDist: {value: 400}, dry: {value: 0},
    sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color(1, 1, 1)}, skyLight: {value: new T.Color(.4, .45, .55)},
  };
  const mat = new T.ShaderMaterial({uniforms, vertexShader, fragmentShader, fog: true, side: T.DoubleSide, alphaToCoverage:true});

  function mesh(count) {
    const g = crossGeometry();
    const iPos = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4), iData = new T.InstancedBufferAttribute(new Float32Array(count * 4), 4);
    g.setAttribute('iPos', iPos); g.setAttribute('iData', iData);
    g.instanceCount = 0;
    g.boundingSphere = new T.Sphere(new T.Vector3(), 1e6);
    const m = new T.Mesh(g, mat);
    m.frustumCulled = false;
    group.add(m);
    return {g, iPos, iData, fill(list) {
      list.forEach((v, i) => { iPos.setXYZW(i, v[0], v[1], v[2], v[3]); iData.setXYZW(i, v[4], v[5], v[6], v[7]); });
      g.instanceCount = list.length; iPos.needsUpdate = iData.needsUpdate = true;
    }};
  }
  const fixed = mesh(inst.length);
  fixed.fill(inst);
  const lisiere=herbesHautes(group,inst,uniforms,low);
  const pre=graminees(data,group,low,uniforms);
  const stations=butomes(data,roseaux,sansPlantes,rng(19377),low,uniforms);
  group.add(stations);

  // Fleurs des prairies de fauche : générées autour de l'observateur, par cases de 5 m, toujours les mêmes à un endroit.
  const MAXM = low ? 2500 : 7000, CELL = 5, RAD = 70;
  const meadow = mesh(MAXM);
  const tmp = new T.Color();
  const last = new T.Vector3(1e9, 0, 0);
  function meadowAround(cam) {
    if (cam.position.distanceTo(last) < 10) return;
    last.copy(cam.position);
    const list = [];
    const i0 = Math.floor((cam.position.x - RAD) / CELL), i1 = Math.floor((cam.position.x + RAD) / CELL);
    const j0 = Math.floor((cam.position.z - RAD) / CELL), j1 = Math.floor((cam.position.z + RAD) / CELL);
    for (let i = i0; i <= i1 && list.length < MAXM; i++) for (let j = j0; j <= j1 && list.length < MAXM; j++) {
      const cr = rng((i * 73856093) ^ (j * 19349663));
      const cx = (i + .5) * CELL, cz = (j + .5) * CELL;
      if (Math.hypot(cx - cam.position.x, cz - cam.position.z) > RAD) continue;
      if (mown(cx, cz) || isWater(cx, cz)) continue;
      const h = H(cx, cz);
      if (h < .2 || h > 10) continue;
      if (shoreAt && shoreAt(cx, cz) < 10) continue;                 // grève, chemin, roseaux
      if (orthoColor) { orthoColor(cx, cz, tmp); if (tmp.g - Math.max(tmp.r, tmp.b) < .005) continue; }   // pas un pré
      if (nearTree(cx, cz, 2)) continue;
      // une espèce dominante par tache, quelques autres mêlées
      const dom = 5 + Math.floor(cr() * 5), n = Math.floor(cr() * cr() * 14);
      for (let k = 0; k < n; k++) {
        const t = cr() < .65 ? dom : 5 + Math.floor(cr() * 5);
        const x = Math.fround(cx + (cr() - .5) * CELL), z = Math.fround(cz + (cr() - .5) * CELL), P = PLANTS[t];
        if (sansPlantes(x, z) || surChemin(x, z)) continue;
        const y=data.groundAt(x,z);
        if(y<.055) continue;
        list.push([x, y-.015, z, cr() * TAU, t, P.h * (.7 + .5 * cr()), P.w * (.8 + .4 * cr()), cr()]);
      }
    }
    meadow.fill(list);
  }

  const doyOf = (m, d) => Math.round((Date.UTC(2001, m, d) - Date.UTC(2001, 0, 1)) / 864e5);
  const ramp = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  const clock = new T.Clock();
  function update(env, state, camera) {
    if (camera) {meadowAround(camera);lisiere(camera);}
    const doy = doyOf(state.month ?? 5, state.day ?? 20);
    if(camera)pre(camera,doy,state);
    PLANTS.forEach((P, i) => {
      // pousse au printemps, sèche et couchée à la fin de la saison
      let g = P.grow[0] === 0 ? 1 : Math.min(ramp(P.grow[0], P.grow[0] + 25, doy), 1 - ramp(P.grow[1] - 10, P.grow[1] + 10, doy));
      // la fauche des prés fin juin : les fleurs de prairie disparaissent, puis un regain
      if (P.meadow && doy > 178) g *= doy < 200 ? .08 : .3;
      const k=state.partSaison??1;
      uniforms.grow.value[i]+=(g-uniforms.grow.value[i])*k;
      const fleur = Math.min(ramp(P.bloom[0], P.bloom[0] + 12, doy), 1 - ramp(P.bloom[1] - 12, P.bloom[1], doy)) * .85;
      uniforms.bloom.value[i]+=(fleur-uniforms.bloom.value[i])*k;
    });
    const sec = doy > 300 || doy < 90 ? 1 : ramp(260, 300, doy);
    uniforms.dry.value+=(sec-uniforms.dry.value)*(state.partSaison??1);
    uniforms.time.value = clock.getElapsedTime();
    if (state.windSpeed != null) uniforms.wind.value = Math.min(2, state.windSpeed / 5);
    if (env) { uniforms.sunDir.value.copy(env.sunDir); uniforms.sunColor.value.copy(env.sunColor); uniforms.skyLight.value.copy(env.skyLight); }
  }
  return {group, update, count: inst.length+stations.geometry.instanceCount};
}
