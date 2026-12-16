// Relief IGN (RGE ALTI) drapé de l'orthophoto IGN (BD ORTHO), en trois niveaux emboîtés :
// lac (2 m), environs (4 m sur 4 km), lointain (30 m sur 24 km).
import * as T from 'three';

const order = ['lake', 'near', 'far'];

// Grèves de terre et de galets sans herbe, vues sur les photos (x, z, rayon en m).
// IMG_6501 : sous la Louisette, terre sombre couverte de paille, galets calcaires rose-gris, pas de pelouse.
// p : part de plaques de galets (1 : un tiers de la grève ; 0 : terre seule).
// IMG_3092 : rive sud, berge de terre tassée et feuilles mortes, dalle calcaire au bord de l'eau, sans galets.
// p > 1 : gravier continu (IMG_6501 : le premier plan gauche, aux pieds du photographe, est tout en gravier rose-gris).
export const GREVES = [{x: -698.6, z: -258.6, r: 6.5, p: 1}, {x: -367.6, z: 297.2, r: 7, p: 0}, {x: -699.4, z: -259.9, r: 1.9, p: 2}];
export function inGreve(x, z, margin = 0) {
  for (const g of GREVES) if (Math.hypot(x - g.x, z - g.z) < g.r * .82 + margin) return true;
  return false;
}

// Bandes où l'orthophoto montre des bateaux blancs garés sur la rive (pédalos de la base de voile) : leur blanc n'est pas
// de l'enrobé (vérificateur, vue photo1). Segments [x0, z0, x1, z1] et demi-largeur (m).
export const NOPAVE = [[-680, -307, -693, -261.4, 3.5]];
export function noPave(x, z) {
  for (const [x0, z0, x1, z1, r] of NOPAVE) {
    const dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)));
    if (Math.hypot(x - x0 - t * dx, z - z0 - t * dz) < r) return true;
  }
  return false;
}

// Grève de galets au bord de l'eau : seulement sur la rive ouest (base de voile, aire de camping-cars : photo 1,
// IMG_6501, photo 2) et à la plage. Ailleurs (rive sud : IMG_3092, IMG_8184), l'herbe et la terre vont jusqu'à l'eau.
export function gravelAt(x, z) {
  const ss = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  return Math.min(1, ss(-590, -620, x) + ss(180, 140, Math.hypot(x - 790, z - 470)));
}

function buildGrid(g, stride, skirt) {
  const w = Math.floor((g.w - 1) / stride) + 1, h = Math.floor((g.h - 1) / stride) + 1;
  const extra = skirt ? 2 * (w + h) : 0;
  const pos = new Float32Array((w * h + extra) * 3), uv = new Float32Array((w * h + extra) * 2);
  const W = g.x1 - g.x0, H = g.z1 - g.z0;
  let k = 0;
  const put = (i, j, drop) => {
    const x = g.x0 + (i + .5) * g.cell, z = g.z0 + (j + .5) * g.cell;
    pos[k * 3] = x; pos[k * 3 + 1] = g.y[i + j * g.w] - drop; pos[k * 3 + 2] = z;
    uv[k * 2] = (x - g.x0) / W; uv[k * 2 + 1] = 1 - (z - g.z0) / H;
    return k++;
  };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(i * stride, j * stride, 0);
  const index = new Uint32Array((w - 1) * (h - 1) * 6 + extra * 6);
  let q = 0;
  const tri = (...v) => { for (const x of v) index[q++] = x; };
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const a = i + j * w, b = a + 1, c = a + w, d = c + 1;
    tri(a, c, b, b, c, d);
  }
  if (skirt) {
    // Jupe verticale : masque les fentes entre deux niveaux de détail.
    const edge = (list) => {
      const top = list.map(([i, j]) => i + j * w);
      const low = list.map(([i, j]) => put(i * stride, j * stride, skirt));
      for (let n = 0; n < list.length - 1; n++) tri(top[n], low[n], top[n + 1], top[n + 1], low[n], low[n + 1]);
    };
    const range = n => Array.from({length: n}, (_, i) => i);
    edge(range(w).map(i => [i, 0]));
    edge(range(w).map(i => [w - 1 - i, h - 1]));
    edge(range(h).map(j => [0, h - 1 - j]));
    edge(range(h).map(j => [w - 1, j]));
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos.subarray(0, k * 3), 3));
  geo.setAttribute('uv', new T.BufferAttribute(uv.subarray(0, k * 2), 2));
  geo.setIndex(new T.BufferAttribute(index.subarray(0, q), 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

// Distance horizontale (m) à l'eau sur la grille du lac, par chanfrein 3-4 : sert à poser une grève
// de largeur constante le long de la rive (photo n° 1 : 1,5 m de galets entre l'eau et l'herbe).
function shoreTexture(g, lake) {
  const {w, h, cell} = g, d = new Float32Array(w * h);
  // Masque d'eau : contour officiel du lac (BD TOPO) rastérisé sur la grille, îles exclues.
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d', {willReadFrequently: true});
  const ring = r => { ctx.beginPath(); r.forEach(([x, z], k) => ctx[k ? 'lineTo' : 'moveTo']((x - g.x0) / cell, (z - g.z0) / cell)); ctx.closePath(); };
  ctx.fillStyle = '#fff'; ring(lake.outline); ctx.fill();
  ctx.fillStyle = '#000'; for (const r of lake.islands) { ring(r); ctx.fill(); }
  const px = ctx.getImageData(0, 0, w, h).data;
  for (let i = 0; i < d.length; i++) d[i] = px[i * 4] > 127 ? 0 : 1e6;
  const a = cell, b = cell * Math.SQRT2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = i + j * w;
    if (i > 0) d[k] = Math.min(d[k], d[k - 1] + a);
    if (j > 0) { d[k] = Math.min(d[k], d[k - w] + a); if (i > 0) d[k] = Math.min(d[k], d[k - w - 1] + b); if (i < w - 1) d[k] = Math.min(d[k], d[k - w + 1] + b); }
  }
  for (let j = h - 1; j >= 0; j--) for (let i = w - 1; i >= 0; i--) {
    const k = i + j * w;
    if (i < w - 1) d[k] = Math.min(d[k], d[k + 1] + a);
    if (j < h - 1) { d[k] = Math.min(d[k], d[k + w] + a); if (i < w - 1) d[k] = Math.min(d[k], d[k + w + 1] + b); if (i > 0) d[k] = Math.min(d[k], d[k + w - 1] + b); }
  }
  const signed = new Float32Array(w * h), out = new Uint16Array(w * h);
  for (let i = 0; i < d.length; i++) {
    signed[i] = Math.min(60, d[i] === 0 ? -cell / 2 : d[i] - cell / 2);
    out[i] = T.DataUtils.toHalfFloat(signed[i]);
  }
  const tex = new T.DataTexture(out, w, h, T.RedFormat, T.HalfFloatType);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  // Même distance côté processeur (pour poser l'herbe en 3D hors de la grève).
  const at = (x, z) => {
    const fx = (x - g.x0) / cell - .5, fz = (z - g.z0) / cell - .5;
    if (fx < 0 || fz < 0 || fx > w - 2 || fz > h - 2) return 60;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = i + j * w;
    return (signed[k] * (1 - u) + signed[k + 1] * u) * (1 - v) + (signed[k + w] * (1 - u) + signed[k + w + 1] * u) * v;
  };
  return {tex, at};
}

export function createTerrain(data, {low, loader, anisotropy}) {
  const L = data.levels.lake;
  const shore = shoreTexture(L, data.meta.lake);
  const group = new T.Group();
  group.name = 'terrain';
  const shared = {
    lakeTint: {value: new T.Color(0x1c2117)},
    shoreMap: {value: shore.tex},
    shoreRect: {value: new T.Vector4(L.x0, L.z0, L.x1 - L.x0, L.z1 - L.z0)},
  };
  order.forEach((name, n) => {
    const g = data.levels[name];
    const inner = n > 0 ? data.levels[order[n - 1]] : null;
    const stride = low ? (name === 'far' ? 2 : 2) : (name === 'far' ? 1 : 1);
    const geo = buildGrid(g, stride, name !== 'far' ? (name === 'lake' ? 4 : 12) : 0);
    const map = loader.load(data.url(`${name}_ortho${low ? '_small' : ''}.jpg`));
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = anisotropy;
    const mat = new T.MeshStandardMaterial({map, roughness: .96, metalness: 0, side: T.DoubleSide});
    // Un niveau grossier est masqué là où un niveau plus fin le recouvre.
    const hole = inner ? new T.Vector4(inner.x0 + inner.cell, inner.z0 + inner.cell, inner.x1 - inner.cell, inner.z1 - inner.cell)
      : new T.Vector4(1, 1, -1, -1);
    mat.onBeforeCompile = shader => {
      shader.uniforms.hole = {value: hole};
      shader.uniforms.gravelBand = {value: name === 'lake' ? 1 : 0};
      shader.uniforms.greves = {value: GREVES.map(g => new T.Vector4(g.x, g.z, g.r, g.p))};
      shader.uniforms.nopave = {value: NOPAVE.map(([a, b, c, d]) => new T.Vector4(a, b, c, d))};
      shader.uniforms.nopaveR = {value: NOPAVE.map(n => n[4])};
      Object.assign(shader.uniforms, shared);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvLand=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;\nuniform vec4 hole;\nuniform vec3 lakeTint;\nuniform float gravelBand;\nuniform sampler2D shoreMap;\nuniform vec4 shoreRect;\nuniform vec4 greves[' + GREVES.length + '];\nuniform vec4 nopave[' + NOPAVE.length + '];\nuniform float nopaveR[' + NOPAVE.length + '];\nfloat th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
          float lum0=dot(diffuseColor.rgb,vec3(.3,.59,.11));
          vec3 raw=diffuseColor.rgb;
          diffuseColor.rgb=max(vec3(0.),mix(vec3(lum0),diffuseColor.rgb,1.45))*1.12;
          // Sous l'eau, l'orthophoto montre la surface du lac : on la remplace par
          // un fond de vase et de sable, plus clair près des rives.
          float under=smoothstep(.02,-.12,vLand.y);
          // Fond de vase sombre dès 15 cm d'eau (eau turbide : on ne voit plus le fond au-delà).
          vec3 bed=mix(diffuseColor.rgb*.75,lakeTint,smoothstep(.0,.3,-vLand.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,bed,under);
          // Détail de près : grève de galets ronds au bord de l'eau, pelouse ailleurs.
          float near=smoothstep(120.,6.,distance(cameraPosition,vLand));
          if(near>0.){
            vec2 q=vLand.xz;
            // Galets : cellules de Voronoï (un galet par cellule de ~4 cm), bombés et ombrés sur les bords.
            vec2 c=q*24.;vec2 ci=floor(c);float d1=9.;float id=0.;
            for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
              vec2 o=vec2(float(a),float(b));vec2 r=ci+o;
              vec2 h=vec2(th(r),th(r+17.));
              float dd=length(o+h-fract(c));if(dd<d1){d1=dd;id=h.x;}
            }
            float stone=smoothstep(.7,.2,d1)*(.75+.5*th(ci*.37));
            // Galets calcaires jaunes (vérificateur : B-R -57, G-R -23), joints sombres, contraste marqué.
            vec3 pebble=mix(vec3(.74,.56,.27),vec3(1.,.86,.5),id)*(.42+.78*stone);
            pebble*=mix(1.,.4,smoothstep(.05,-.12,vLand.y));
            // Bruits lissés : plus de mosaïque de petits carrés sous les brins d'herbe.
            float n1=vn(q*2.3);
            float n2=vn(q*6.1+7.);
            float blot=.5+.5*sin(q.x*.21+sin(q.y*.17)*2.)*sin(q.y*.23);
            // Brins : bruit lisse étiré, filtré selon la taille du pixel au sol (fwidth) : plus de carrés
            // pixelisés de près ni de moiré de loin (vérificateur, vue de la Louisette).
            float fw=length(fwidth(q));
            float fine=1.-smoothstep(.006,.03,fw);
            float mid=1.-smoothstep(.03,.12,fw);
            float n3=mix(.5,.55*vn(q*vec2(11.,47.))+.45*vn(q*vec2(29.,113.)+3.),fine);
            float n4=mix(.5,vn(q*vec2(3.1,9.)+5.),mid);
            float dry=smoothstep(.74,.86,vn(q*vec2(7.,29.)+19.))*fine+(1.-fine)*.08;
            vec3 lawn=mix(vec3(.07,.11,.022),vec3(.16,.2,.048),n1*.5+blot*.5)*mix(.62,1.32,n3)*mix(.85,1.12,n4)*mix(.85,1.12,n2);
            lawn=mix(lawn,vec3(.3,.28,.1)*mix(.7,1.2,n3),dry*.75);
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            // Enrobé et béton (chemin du bord, allées, parkings) : gris clair peu saturé sur l'orthophoto. On les garde,
            // avec un grain fin de gravillons, au lieu de les couvrir de pelouse (vérificateur, vue du chemin).
            float mx=max(raw.r,max(raw.g,raw.b)),mn=min(raw.r,min(raw.g,raw.b));
            float paved=smoothstep(.2,.1,(mx-mn)/max(mx,1e-3))*smoothstep(.3,.45,lum0)*(1.-under);
            for(int k=0;k<${NOPAVE.length};k++){
              vec2 a=nopave[k].xy,ab=nopave[k].zw-a;
              float t=clamp(dot(vLand.xz-a,ab)/dot(ab,ab),0.,1.);
              paved*=smoothstep(nopaveR[k]*.8,nopaveR[k],length(vLand.xz-a-t*ab));
            }
            float grit=mix(.5,.6*vn(q*90.)+.4*th(floor(q*140.)),fine);
            // L'orthophoto surexpose l'enrobé : teintes d'après IMG_1673 (enrobé sRGB 90 à 135 au soleil), un peu plus claires
            // là où l'orthophoto l'est ; les pixels de bord, mêlés d'herbe, restent de la pelouse (pas de liseré sombre).
            vec3 asphalt=mix(vec3(.08,.08,.082),vec3(.17,.166,.158),smoothstep(.45,.95,lum0))*mix(.82,1.12,grit)*mix(.92,1.06,n2);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            grass=mix(grass,asphalt,paved);
            float sd=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r+.25*(n1-.5);
            float gw=min(1.,smoothstep(-590.,-620.,vLand.x)+smoothstep(180.,140.,distance(vLand.xz,vec2(790.,470.))));
            float shore=gravelBand*smoothstep(mix(.45,1.3,gw),mix(.2,.95,gw),sd)*smoothstep(-1.6,-1.2,sd);
            // Eau turbide : sous 25 cm d'eau, plus de galets visibles, seulement la vase (vérificateur, vue colvert).
            shore*=smoothstep(-.25,-.05,vLand.y);
            // Hors des grèves de galets (gravelAt) : berge de terre humide et de vase, étroite, au ras de l'eau.
            vec3 bankMud=mix(vec3(.1,.085,.058),vec3(.17,.145,.1),vn(q*2.9))*mix(.8,1.15,n2);
            // terre mêlée d'herbe rase vers le haut de la berge
            bankMud=mix(bankMud,lawn*.85,smoothstep(.1,.45,sd+.3*(vn(q*1.7)-.5))*(1.-gw));
            pebble=mix(bankMud,pebble,gw);
            // Ligne mouillée au ras de l'eau : galets plus sombres et plus bruns.
            float wet=smoothstep(.45,.1,sd)*smoothstep(-.7,-.35,sd);
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
            // Grèves de terre (IMG_6501) : terre sombre, paille couchée, galets calcaires rose-gris.
            for(int k=0;k<${GREVES.length};k++){
              float gd=distance(vLand.xz,greves[k].xy)/greves[k].z+.18*(n1-.5)+.12*(n2-.5);
              float gm=smoothstep(1.,.78,gd)*(1.-under);
              if(gm>0.){
                vec3 mud=mix(vec3(.06,.052,.035),vec3(.12,.105,.062),vn(q*3.7))*mix(.8,1.15,n2);
                // Berge sans galets (IMG_3092) : terre tassée sèche, brun gris clair (sRGB 125 à 150, 110 à 128, 88 à 100).
                mud=mix(mix(vec3(.17,.14,.1),vec3(.26,.21,.15),vn(q*3.7))*mix(.85,1.1,n2),mud,min(greves[k].w,1.));
                // Paille : brins fins couchés dans tous les sens (deux réseaux croisés).
                float st1=smoothstep(.93,.99,vn(q*vec2(3.,60.)+vec2(0.,vn(q*1.3)*8.)));
                float st2=smoothstep(.93,.99,vn(mat2(.6,.8,-.8,.6)*q*vec2(3.,55.)+11.));
                mud=mix(mud,vec3(.36,.29,.15)*mix(.7,1.1,n3),max(st1,st2)*fine*.9);
                // Galets de 3 à 5 cm, gris rosé, joints de terre : par plaques.
                vec2 cg=q*30.+vec2(vn(q*9.),vn(q*9.+4.))*.6;vec2 gi=floor(cg);float g1=9.;float gid=0.;
                for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
                  vec2 o=vec2(float(a),float(b));vec2 h=vec2(th(gi+o+5.),th(gi+o+23.));
                  float dd=length(o+h-fract(cg));if(dd<g1){g1=dd;gid=h.x;}
                }
                float pst=smoothstep(.72,.25,g1);
                // Couleur mesurée sur IMG_6501 (galets : sRGB 132, 120, 112) : gris beige, un sur trois rosé.
                vec3 peb=mix(vec3(.16,.14,.125),vec3(.3,.27,.24),gid)*mix(vec3(1.),vec3(1.1,.94,.93),step(.66,fract(gid*7.)))*(.6+.55*pst);
                // Les galets forment des plaques (un tiers de la grève) ; ailleurs terre et paille.
                float plaque=clamp(smoothstep(.6,.7,vn(q*.7+31.)*.75+vn(q*2.3+7.)*.25)*min(greves[k].w,1.)+greves[k].w-1.,0.,1.);
                vec3 bank=mix(mud,mix(mud*.8,peb,smoothstep(.0,.35,pst)),plaque);
                diffuseColor.rgb=mix(diffuseColor.rgb,bank,gm*near);
              }
            }
          }`);
    };
    const mesh = new T.Mesh(geo, mat);
    mesh.name = `terrain-${name}`;
    mesh.receiveShadow = false;
    group.add(mesh);
  });
  return {group, shared, shoreAt: shore.at};
}
