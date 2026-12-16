// Relief IGN (RGE ALTI) drapé de l'orthophoto IGN (BD ORTHO), en trois niveaux emboîtés :
// lac (2 m), environs (4 m sur 4 km), lointain (30 m sur 24 km).
import * as T from 'three';

const order = ['lake', 'near', 'far'];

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
      Object.assign(shader.uniforms, shared);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvLand=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;\nuniform vec4 hole;\nuniform vec3 lakeTint;\nuniform float gravelBand;\nuniform sampler2D shoreMap;\nuniform vec4 shoreRect;\nfloat th(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}\nfloat vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(th(i),th(i+vec2(1.,0.)),f.x),mix(th(i+vec2(0.,1.)),th(i+vec2(1.,1.)),f.x),f.y);}')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          // L'orthophoto est prise d'avion à travers la brume : couleurs ternes. On les ravive.
          float lum0=dot(diffuseColor.rgb,vec3(.3,.59,.11));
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
            // Brins : cellules longues dans l'axe de la visée (x), fines en travers ; 20 % de brins secs.
            vec2 bq=q*vec2(26.,150.);
            float n3=th(floor(bq)+vec2(0.,floor(th(vec2(floor(bq.y),3.))*4.)));
            float dry=step(.8,th(floor(bq*vec2(1.,1.))+19.));
            vec3 lawn=mix(vec3(.07,.11,.022),vec3(.16,.2,.048),n1*.5+blot*.5)*mix(.45,1.5,n3)*mix(.8,1.15,n2);
            lawn=mix(lawn,vec3(.3,.28,.1)*mix(.6,1.3,n3),dry*.85);
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            float sd=texture2D(shoreMap,(vLand.xz-shoreRect.xy)/shoreRect.zw).r+.25*(n1-.5);
            float shore=gravelBand*smoothstep(1.3,.95,sd)*smoothstep(-1.6,-1.2,sd);
            // Ligne mouillée au ras de l'eau : galets plus sombres et plus bruns.
            float wet=smoothstep(.45,.1,sd)*smoothstep(-.7,-.35,sd);
            pebble*=mix(vec3(1.),vec3(.55,.5,.45),wet);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
          }`);
    };
    const mesh = new T.Mesh(geo, mat);
    mesh.name = `terrain-${name}`;
    mesh.receiveShadow = false;
    group.add(mesh);
  });
  return {group, shared, shoreAt: shore.at};
}
