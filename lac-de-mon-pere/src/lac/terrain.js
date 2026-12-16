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

export function createTerrain(data, {low, loader, anisotropy}) {
  const group = new T.Group();
  group.name = 'terrain';
  const shared = {
    lakeTint: {value: new T.Color(0x2d3422)},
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
        .replace('#include <common>', '#include <common>\nvarying vec3 vLand;\nuniform vec4 hole;\nuniform vec3 lakeTint;\nuniform float gravelBand;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          if(vLand.x>hole.x&&vLand.x<hole.z&&vLand.z>hole.y&&vLand.z<hole.w)discard;`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          // Sous l'eau, l'orthophoto montre la surface du lac : on la remplace par
          // un fond de vase et de sable, plus clair près des rives.
          float under=smoothstep(.02,-.12,vLand.y);
          vec3 bed=mix(diffuseColor.rgb*1.6,lakeTint,smoothstep(.15,.9,-vLand.y));
          diffuseColor.rgb=mix(diffuseColor.rgb,bed,under);
          // Détail de près : grève de galets ronds au bord de l'eau, pelouse ailleurs.
          float near=smoothstep(120.,6.,distance(cameraPosition,vLand));
          if(near>0.){
            vec2 q=vLand.xz;
            // Galets : cellules de Voronoï (un galet par cellule de ~6 cm), bombés et ombrés sur les bords.
            vec2 c=q*16.;vec2 ci=floor(c);float d1=9.;float id=0.;
            for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
              vec2 o=vec2(float(a),float(b));vec2 r=ci+o;
              vec2 h=fract(sin(vec2(dot(r,vec2(127.1,311.7)),dot(r,vec2(269.5,183.3))))*43758.55);
              float dd=length(o+h-fract(c));if(dd<d1){d1=dd;id=h.x;}
            }
            float stone=smoothstep(.62,.25,d1);
            vec3 pebble=mix(vec3(.52,.42,.30),vec3(.80,.70,.56),id)*(.45+.6*stone);
            pebble*=mix(1.,.55,smoothstep(.05,-.08,vLand.y));
            float n1=fract(sin(dot(floor(q*23.),vec2(12.99,78.23)))*43758.55);
            float n2=fract(sin(dot(floor(q*61.),vec2(39.35,11.13)))*24634.63);
            float blot=.5+.5*sin(q.x*.21+sin(q.y*.17)*2.)*sin(q.y*.23);
            float n3=fract(sin(dot(floor(q*vec2(140.,38.)),vec2(7.13,91.7)))*17345.2);
            vec3 lawn=mix(vec3(.075,.12,.024),vec3(.17,.21,.05),n1*.5+blot*.5)*mix(.55,1.35,n2)*mix(.7,1.25,n3);
            float grassy=smoothstep(.02,.12,diffuseColor.g-diffuseColor.b*.9)*(1.-under);
            vec3 grass=mix(diffuseColor.rgb,lawn,max(grassy,.93)*(1.-under));
            float shore=gravelBand*smoothstep(.56,.44,vLand.y)*smoothstep(-.4,-.1,vLand.y);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,pebble,shore),near);
          }`);
    };
    const mesh = new T.Mesh(geo, mat);
    mesh.name = `terrain-${name}`;
    mesh.receiveShadow = false;
    group.add(mesh);
  });
  return {group, shared};
}
