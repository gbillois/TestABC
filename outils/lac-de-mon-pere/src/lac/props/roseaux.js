// Roselières de phragmites (Phragmites australis), tout en code.
// Un roseau : une tige creuse de 1,5 à 3 m, effilée, un peu penchée ; des feuilles rubanées de 20 à 45 cm, alternes sur
// deux rangs (distiques), qui partent à 20-40° de la tige puis retombent ; au sommet, une panicule plumeuse de 20 à 35 cm
// qui penche d'un côté (pourpre-brun en août, beige argenté de l'automne au printemps). Les feuilles jaunissent en octobre
// et tombent l'hiver ; tiges et panicules sèches restent debout jusqu'au printemps.
// Trois niveaux de détail : complet (moins de NEAR m), allégé (jusqu'à MID m), une tige et un plumet au-delà.
// Les roseaux ne poussent qu'en lisière peu profonde (moins de 0,6 m d'eau), en massifs contigus, jamais isolés au large.
import * as T from 'three';
import {deg, segDist, seeded} from './outils.js';

// Décaler chaque limite par tige. À la limite elle-même il ne reste
// exactement que les organes communs aux deux maillages.
const NEAR = 21, MID = 105, MARGIN = 8, ECART = .19;

const reedVertex = /* glsl */`
  attribute vec4 rp;      // partie (0 tige, 1 feuille, 2 plumet), hauteur d'attache, azimut, longueur (m) ou carte face caméra
  attribute vec4 reed;    // x, z, y du pied, hauteur
  attribute vec4 rshape;  // azimut de l'inclinaison, inclinaison, graine, rayon de la tige
  uniform float time, windForce, screenH, plumeAmount, leafAmount, dry, lodMin, lodMax;
  uniform vec2 windDir;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov, vLeaf;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  float h11(float x) { return fract(sin(x * 127.1) * 43758.5453); }
  vec3 stemAt(float t, vec3 base, float H, vec2 bend) {
    return base + vec3(bend.x * t * t * H, t * H * (1. - .12 * dot(bend, bend)), bend.y * t * t * H);
  }
  vec3 stemTan(float t, float H, vec2 bend) {
    return normalize(vec3(2. * bend.x * t * H, H * (1. - .12 * dot(bend, bend)), 2. * bend.y * t * H));
  }
  // Courbe d'une feuille ou de la panicule : l'angle avec la verticale passe de th0 à th0 + droop le long de l'organe.
  vec3 arc(float s, float L, vec2 d, float th0, float droop, out vec3 tg) {
    vec3 q = vec3(0.);
    for (int k = 0; k < 6; k++) {
      float sk = s * (float(k) + .5) / 6.;
      float th = th0 + droop * sk * sk;
      q += vec3(d.x * sin(th), cos(th), d.y * sin(th)) * (L * s / 6.);
    }
    float te = th0 + droop * s * s;
    tg = vec3(d.x * sin(te), cos(te), d.y * sin(te));
    return q;
  }
  void main() {
    vec3 base = vec3(reed.x, reed.z, reed.y);
    float H = reed.w;
    float seed = rshape.z;
    vec3 toCam = cameraPosition - base;
    float dc = length(toCam.xz)*(1.+${ECART}*seed);
    if(dc<=lodMin || dc>lodMax){
      gl_Position=vec4(2.,2.,2.,1.);return;
    }
    float gust = .6 + .4 * sin(time * 1.3 + base.x * .21 + base.z * .17 + seed * 6.28) * sin(time * .37 + seed * 3.);
    vec2 lean = vec2(cos(rshape.x), sin(rshape.x)) * rshape.y;
    vec2 bend = lean + windDir * windForce * gust * .3;
    vec3 side = normalize(vec3(toCam.z, 0., -toCam.x) + 1e-4);
    // Taille d'un pixel à cette distance : un organe plus fin qu'un pixel est élargi et rendu partiellement couvrant.
    float pix = 1.6 * length(toCam) / (projectionMatrix[1][1] * screenH);
    float fin=1.-smoothstep(${NEAR*.47},${NEAR}.0,dc);
    float milieu=1.-smoothstep(${MID*.45},${MID}.0,dc);
    vec3 p;
    vec3 n = normalize(vec3(toCam.x, 0., toCam.z));
    float part = rp.x;
    vLeaf = 0.;
    if (part < .5) {
      float t = position.y;
      float w = 2. * abs(rshape.w) * (1. - .6 * t), we = max(w, pix);
      vCov = w / we;
      // Au loin, réduire progressivement la courbure à une corde.
      p = mix(mix(base,stemAt(1.,base,H,bend),t),stemAt(t,base,H,bend),milieu)
          +side*position.x*we;
      vT = t;
    } else if (part < 1.5) {
      float s = position.y, at = rp.y;
      float hs = h11(seed * 91.7 + at * 13.3);
      // Les feuilles tombent l'hiver, les plus basses d'abord.
      float vie = smoothstep(-.036,.058,leafAmount - (hs*.7 + (1.-at)*.3));
      float poids=vie*(rp.w>0.?milieu:fin);
      float az = seed * 6.2832 + rp.z + (hs - .5) * .7;
      vec2 d = normalize(vec2(cos(az), sin(az)) + windDir * windForce * gust * .55);
      float L = abs(rp.w) * (.87 + .52 * h11(seed * 3.1 + at)) * (rshape.w < 0. ? 1.36 : 1.);
      float th0 = mix(.32 + .75 * hs, .065+.15*hs, (1.-dry)*smoothstep(.42,.88,at));
      float droop = .85 + 1.16 * h11(seed * 7.7 + at * 5.) + .73 * dry;
      vec3 tg;
      vec3 q = arc(s, L, d, th0, droop, tg);
      // Limbe : à plat de part et d'autre de la nervure, il vrille un peu le long de la feuille.
      vec3 a0 = vec3(-d.y, 0., d.x);
      float tw = .35 + (hs - .5) * 1.4 * s;
      vec3 across = normalize(a0 * cos(tw) + cross(tg, a0) * sin(tw));
      float w = (.014 + .014 * hs) * clamp(abs(rshape.w)*238.,1.,1.62) * pow(max(0.,sin(3.14159265 * (.05 + .95 * s))), .55) * (1. - .25 * s), we = max(w, pix);
      vCov = (w / we)*poids;
      vec3 pied=mix(mix(base,stemAt(1.,base,H,bend),at),stemAt(at,base,H,bend),milieu);
      p = pied + (q + across * position.x * we)*sqrt(poids);
      n = normalize(cross(tg, across));
      vT = at + .2 * s;
      vLeaf = hs;
    } else {
      // Panicule : plusieurs cartes autour d'un axe qui part du haut de la tige et retombe d'un côté.
      float t = position.y;
      vec3 top = stemAt(1., base, H, bend);
      vec3 st = stemTan(1., H, bend);
      vec2 nd = normalize(lean + windDir * (.25 + windForce * gust) + vec2(cos(seed * 40.), sin(seed * 40.)) * .3);
      float hp = h11(seed * 5.3);
      float Lp = (.22 + .13 * hp) * clamp(H / 2.2, .75, 1.2);
      vec3 tg;
      vec3 q = arc(t, Lp, nd, acos(clamp(st.y, -1., 1.)) + hp*.27, .61 + .89 * hp, tg);
      vec3 o = rp.w > .5 ? side : vec3(cos(rp.z + seed * 9.), 0., sin(rp.z + seed * 9.));
      o = normalize(o - tg * dot(o, tg));
      // Enveloppe : effilée aux deux bouts, la plus large au tiers supérieur ; plus ébouriffée une fois sèche.
      float env = (.031 + .017 * hp) * (1. + .19 * dry) * pow(max(0.,sin(3.14159265 * pow(t, .7))), .75);
      float poids=plumeAmount*(rp.w>.5?1.:rp.z<.5?milieu:fin);
      if (rshape.w < 0. || seed < .31) poids=0.;
      float w = 2. * env, we = max(w, pix);
      vCov = w / we;
      vCov*=poids;
      p = top + (q + o * position.x * we)*sqrt(poids);
      n = normalize(cross(tg, o));
      vT = t;
    }
    vU = position.x;
    vPart = part;
    vSeed = seed;
    vWorld = p;
    vNormal = n;
    vec4 mvPosition = viewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const reedFragment = /* glsl */`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dry, plumeAmount, hardAlpha;
  varying vec3 vWorld, vNormal;
  varying float vPart, vT, vSeed, vU, vCov, vLeaf;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  void main() {
    #include <logdepthbuf_fragment>
    float s = vSeed;
    // Chaque tige sèche à son rythme ; quelques vieilles tiges sèches restent au printemps.
    float r = fract(s * 7.31);
    float d = clamp(dry + (r - .5) * .3 + step(.9, r) * .6 * (1. - dry), 0., 1.);
    float alpha = clamp(vCov, 0., 1.);
    vec3 col;
    float tr = .35, ao = mix(.38, 1., smoothstep(0., .5, vT));
    if (vPart < .5) {
      vec3 green = mix(vec3(.09, .17, .05), vec3(.16, .26, .08), fract(s * 3.7));
      vec3 straw = mix(vec3(.19, .103, .043), vec3(.55, .431, .201), fract(s * 5.3));
      col = mix(green, straw, d);
      // Nœuds de la tige, plus sombres.
      col *= 1. - .25 * smoothstep(.93, 1., fract(vT * 9. + s * 3.));
      col *= 1. - .35 * abs(vU) * 2.;
    } else if (vPart < 1.5) {
      // Les feuilles du bas sèchent les premières ; certaines restent vertes tard en automne.
      float dl = clamp(d + (vLeaf - .5) * .7 + .25 * (1. - vT) * dry, 0., 1.);
      vec3 green = mix(vec3(.027, .071, .009), vec3(.132, .254, .039), vLeaf);
      vec3 yel = mix(vec3(.48, .42, .17), vec3(.55, .45, .22), fract(vLeaf * 3.1));
      vec3 brown = vec3(.37, .28, .16);
      col = mix(green, mix(yel, brown, step(.55, fract(vLeaf * 5.3))), dl);
      // Nervure médiane claire, bords plus sombres.
      float x = abs(vU) * 2.;
      col *= (1. - .3 * x * x) * (1. + .15 * (1. - smoothstep(0., .12, x)));
      tr = .6;
    } else {
      // Panicule : une multitude de fins rameaux soyeux, plus denses près de l'axe, effilochés au bord.
      float x = abs(vU) * 2.;
      float edge = 1. - x;
      float k = vT * 46. - x * 9. + s * 13.;
      float cell = floor(k);
      float line = (1.-smoothstep(.1,.42, abs(fract(k) - .5))) * step(.25, h21(vec2(cell, floor(x * 6.)) + s * 50.));
      float fray = h21(floor(vec2(vU * 60., vT * 120.)) + s * 17.);
      float core = smoothstep(.15, .7, edge);
      // En novembre la panicule est un plumet clairsemé de fins rameaux : peu de cœur plein, surtout des brins.
      float a = max(core * (.28 + .4 * fray), line * smoothstep(0., .25, edge + .15 * fray) * .9);
      a *= smoothstep(0., .08, vT) * (1.-smoothstep(.9, 1., vT));
      // Fondre les barbes devenues plus fines qu'un échantillon.
      float filtre=smoothstep(.35,1.3,fwidth(k));
      alpha *= mix(a,.49*smoothstep(.0,.56,edge),filtre);
      fray=mix(fray,.5,filtre);
      // Mesuré sur IMG_3092 (novembre, ciel blanc) : panicules brun-gris, sRGB 120 à 140, 100 à 115, 80 à 95.
      vec3 purple = vec3(.2, .11, .11), tawny = vec3(.27, .2, .14), silver = vec3(.32, .26, .2);
      col = mix(mix(purple, tawny, smoothstep(0., .5, d)), silver, smoothstep(.45, 1., d)) * (.8 + .35 * fray);
      // Sèche, la panicule laisse moins passer la lumière : à contre-jour d'un ciel blanc elle reste plus sombre que lui.
      tr = mix(1.3, .55, d);
      ao = 1.;
    }
    if (alpha < mix(.04, .5, hardAlpha)) discard;
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 N = normalize(vNormal);
    if (dot(N, V) < 0.) N = -N;
    float NL = max(0., dot(N, sunDir) * .7 + .3);
    // Lumière qui traverse les feuilles et les panicules à contre-jour.
    float back = pow(max(0., dot(-V, sunDir)), 2.5) * tr;
    vec3 light = sunColor * (NL * .55 + back) + skyLight * (.5 + .25 * N.y);
    gl_FragColor = vec4(col * light * ao, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

// Géométrie d'un roseau, par niveau : 0 complet, 1 allégé, 2 lointain.
function reedGeometry(level) {
  const pos = [], rp = [], idx = [];
  const strip = (segs, part, at, az, len) => {
    const b = pos.length / 3;
    for (let i = 0; i <= segs; i++) { pos.push(-.5, i / segs, 0, .5, i / segs, 0); rp.push(part, at, az, len, part, at, az, len); }
    for (let i = 0; i < segs; i++) { const a = b + i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  };
  if (level === 2) {
    strip(1, 0, 0, 0, 0);
    strip(2, 2, 0, 0, 1);
  } else {
    const full = level === 0;
    strip(5, 0, 0, 0, 0);
    // Mêmes attaches et azimuts aux deux distances. Longueur négative
    // pour les limbes supplémentaires du premier plan.
    const leaves = [[.13,-.40],[.23,.45],[.33,-.45],[.43,-.43],[.53,.38],
      [.63,.38],[.72,-.385],[.79,-.357],[.86,.309],[.92,-.261]];
    leaves.forEach(([at,len],k)=>{
      if(full||len>0)strip(len>0?4:6,1,at,(k%2)*Math.PI,len);
    });
    strip(2,2,0,0,1);
    strip(3,2,0,0,0);
    if(full)strip(4,2,0,Math.PI*.5,0);
  }
  const g = new T.InstancedBufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setAttribute('rp', new T.Float32BufferAttribute(rp, 4));
  g.setIndex(idx);
  return g;
}

export function createReeds(data, shoreAt, low, {clumps, avoid, msaa=true}) {
  const max = low ? 6000 : 18000;
  const lake = data.lacEtBras || data.meta.lake;
  // Roselières vues sur les photos et l'orthophoto (poids relatifs).
  const beds = [
    {x: -692, z: -470, r: 40, w: 1}, {x: -702, z: -432, r: 20, w: .5},   // rive ouest, vue des roseaux (IMG_1649)
    {x: -368, z: 287, r: 45, w: 1}, {x: -330, z: 300, r: 60, w: .5},     // rive sud (IMG_3092)
    {x: -391, z: -585, r: 110, w: .9},                                    // le marais, au nord
  ];
  // Bruit à grande maille : les roseaux poussent par taches, pas en liseré régulier.
  const patch = (x, z) => {
    const v = Math.sin(x * .061 + Math.sin(z * .043) * 2.1) * Math.sin(z * .057 - x * .019 + 1.3);
    return Math.max(0, v - .25) / .75;
  };
  const weight = (x, z) => {
    let w = .12 * patch(x * .7, z * .7) ** 2;
    for (const b of beds) w += b.w * Math.exp(-((x - b.x) ** 2 + (z - b.z) ** 2) / (2 * b.r * b.r)) * (.35 + .65 * patch(x * 2.3, z * 2.3));
    return w;
  };
  const inWedge = (x, z, [cx, cz, h0, h1, dmax]) => {
    const b = (Math.atan2(x - cx, -(z - cz)) / deg + 360) % 360;
    return Math.hypot(x - cx, z - cz) < dmax && b > h0 && b < h1;
  };
  const blocked = (x, z, clump) => avoid.some(a => (clump && a.shoreOnly) ? false
    : a.wedge ? inWedge(x, z, a.wedge)
    : a.seg ? segDist(x, z, a.seg) < a.r
    : Math.hypot(x - a.x, z - a.z) < a.r);
  const rnd = seeded(2024);
  const reedA = new Float32Array(max * 4), shapeA = new Float32Array(max * 4);
  let n = 0;
  const put = (px, pz, H, above, spent=false, lush=false) => {
    if (data.surChemin?.(px,pz,.47) || data.surRoute?.(px,pz) || data.surDalle?.(px,pz,.45)) return;
    if (px>765 && px<818 && pz>395 && pz<490) return;
    const y = data.heightAt(px, pz);
    // Pour les touffes des photos, la hauteur choisie est celle qui dépasse de l'eau.
    if (above && y < 0) H -= y;
    reedA.set([px, pz, y - .05, H], n * 4);
    shapeA.set([rnd() * 6.28, .035 + (lush ? .133 : .389) * rnd() * rnd(), rnd(), (spent ? -1 : 1) * (.0037 + .0026 * rnd()) * (lush ? 1.7 : 1)], n * 4);
    n++;
  };
  // Touffes des photos d'abord (elles doivent y être quoi qu'il arrive), en eau peu profonde ou sur la berge humide.
  for (const c of clumps) {
    for (let k = 0; k < c.n && n < max; k++) {
      // Massif dense au cœur, puis une frange qui s'éclaircit jusqu'à 2,3 fois le rayon, de tiges plus basses et
      // espacées (demande du propriétaire : roseaux moins en paquets, plus diffus sur les bords).
      const a = rnd() * 6.283, core = rnd() < .62;
      const r = core ? c.r * Math.sqrt(rnd()) : c.r * (1 + 1.3 * rnd() ** 1.6);
      const edge = core ? 0 : (r / c.r - 1) / 1.3;
      if (!core && rnd() < edge * .6) continue;
      const px = c.x + Math.cos(a) * r, pz = c.z + Math.sin(a) * r;
      if (blocked(px, pz, true) || data.heightAt(px, pz) < -.75) continue;
      put(px, pz, (c.h[0] + (c.h[1] - c.h[0]) * rnd()) * (1 - .45 * edge), true, c.spent, c.lush);
    }
  }
  // Puis le long des rives officielles (et de l'île) par pas de 0,5 m, seulement là où le massif est assez dense.
  const rings = [lake.outline, ...(lake.islands || [])];
  const steps = [];
  let total = 0;
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length];
    const L = Math.hypot(bx - ax, bz - az);
    const m = Math.max(1, Math.round(L / .5));
    for (let k = 0; k < m; k++) {
      const x = ax + (bx - ax) * k / m, z = az + (bz - az) * k / m;
      const w = weight(x, z);
      // (seuil abaissé : les massifs se prolongent en tiges éparses au lieu de s'arrêter net)
      if (w < .02) continue;
      steps.push([x, z, (bx - ax) / L, (bz - az) / L, w]);
      total += w;
    }
  }
  const perW = (max - n) / Math.max(total, 1e-6);
  for (const [x, z, tx, tz, w] of steps) {
    // densité qui s'éteint doucement en bord de massif (plus de bord franc)
    let count = w * perW * T.MathUtils.smoothstep(w, .02, .16);
    count = Math.floor(count) + (rnd() < count % 1 ? 1 : 0);
    let nx = -tz, nz = tx;
    if (shoreAt(x + nx, z + nz) < shoreAt(x - nx, z - nz)) { nx = -nx; nz = -nz; }
    for (let k = 0; k < count && n < max; k++) {
      // Normale à la rive puis tirage dans la bande -3 à +1 m ; pas plus de 0,6 m d'eau.
      const off = -3.2 + 4.2 * Math.pow(rnd(), .8);
      const along = (rnd() - .5) * .5;
      const px = x + nx * off + tx * along, pz = z + nz * off + tz * along;
      const sd = shoreAt(px, pz);
      if (sd < -3.4 || sd > 1.3 || data.heightAt(px, pz) < -.6 || blocked(px, pz)) continue;
      // Plus hauts au cœur du massif, plus bas en lisière.
      const core = Math.min(1, w / .5);
      put(px, pz, (1.7 + 1.1 * rnd()) * (.72 + .28 * core));
    }
  }
  const uniforms = T.UniformsUtils.merge([T.UniformsLib.fog, {
    time: {value: 0}, windForce: {value: .3}, windDir: {value: new T.Vector2(1, 0)},
    sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, skyLight: {value: new T.Color()},
    dry: {value: 0}, plumeAmount: {value: 1}, leafAmount: {value: 1}, screenH: {value: 900}, hardAlpha: {value: msaa ? 0 : 1},
  }]);
  // Couverture alpha (multi-échantillonnage) : rameaux des panicules et tiges lointaines se fondent au lieu de crénelures.
  // Les trois niveaux partagent les mêmes objets uniformes, sauf les bornes de distance.
  const material = (lodMin, lodMax) => new T.ShaderMaterial({
    uniforms: {...uniforms, lodMin: {value: lodMin}, lodMax: {value: lodMax}}, vertexShader: reedVertex,
    fragmentShader: reedFragment, side: T.DoubleSide, fog: true, alphaToCoverage: msaa});
  const build = (level, rA, sA, count, lodMin, lodMax) => {
    const geo = reedGeometry(level);
    const usage = level === 2 ? T.StaticDrawUsage : T.DynamicDrawUsage;
    geo.setAttribute('reed', new T.InstancedBufferAttribute(rA, 4).setUsage(usage));
    geo.setAttribute('rshape', new T.InstancedBufferAttribute(sA, 4).setUsage(usage));
    geo.instanceCount = count;
    geo.boundingSphere = new T.Sphere(new T.Vector3(), 1e5);
    const m = new T.Mesh(geo, material(lodMin, lodMax));
    m.frustumCulled = false;
    return m;
  };
  // Niveau lointain : tous les roseaux, 6 triangles chacun (ceux qui sont plus près sont réduits à un point).
  const far = build(2, reedA.slice(0, n * 4), shapeA.slice(0, n * 4), n, MID, 1e9);
  far.name = 'roseaux-loin';
  // Niveaux proche et moyen : les roseaux de leur couronne (avec une marge), recopiés quand la caméra s'est déplacée.
  const tier = (level, lodMin, lodMax, name) => {
    const rA = new Float32Array(Math.max(4, n * 4)), sA = new Float32Array(Math.max(4, n * 4));
    const m = build(level, rA, sA, 0, lodMin, lodMax);
    m.name = name;
    return {m, rA, sA, lo: Math.max(0, lodMin/(1+ECART) - MARGIN), hi: lodMax + MARGIN};
  };
  const tiers = [tier(0, -1, NEAR, 'roseaux-pres'), tier(1, NEAR, MID, 'roseaux-moyen')];
  const mesh = new T.Group();
  mesh.name = 'roseaux';
  mesh.add(far, ...tiers.map(t => t.m));
  const cam = new T.Vector3(), last = new T.Vector3(1e9, 0, 1e9);
  // La sélection précède le dessin et utilise la caméra de cette image,
  // même lors du survol initial, d’un changement de lieu ou d’un reflet.
  function select(camera,force=false) {
    if(camera)cam.copy(camera.position);
    if(!force&&Math.hypot(cam.x-last.x,cam.z-last.z)<MARGIN*.5)return;
    last.copy(cam);
    for (const t of tiers) {
      let k = 0;
      const lo2 = t.lo * t.lo, hi2 = t.hi * t.hi;
      for (let i = 0; i < n; i++) {
        const dx = reedA[i * 4] - cam.x, dz = reedA[i * 4 + 1] - cam.z, d2 = dx * dx + dz * dz;
        if (d2 > hi2 || d2 < lo2) continue;
        for (let j = 0; j < 4; j++) { t.rA[k * 4 + j] = reedA[i * 4 + j]; t.sA[k * 4 + j] = shapeA[i * 4 + j]; }
        k++;
      }
      const g = t.m.geometry;
      for(const a of [g.attributes.reed,g.attributes.rshape]){
        a.clearUpdateRanges();
        if(k){a.addUpdateRange(0,k*4);a.needsUpdate=true;}
      }
      g.instanceCount = k;
    }
  }
  // Pour placer la caméra avant la première image (mesures).
  function at(x, z) { cam.set(x, 0, z); select(null,true); }
  return {mesh, uniforms, count: n, select, at, far, tiers: tiers.map(t => t.m), positions: reedA.subarray(0, n * 4)};
}
