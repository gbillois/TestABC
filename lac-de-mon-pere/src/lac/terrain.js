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
          // Détail de près : grève de galets au bord de l'eau, herbe ailleurs.
          float near=smoothstep(90.,8.,distance(cameraPosition,vLand));
          if(near>0.){
            vec2 q=vLand.xz;
            float n1=fract(sin(dot(floor(q*14.),vec2(12.99,78.23)))*43758.55);
            float n2=fract(sin(dot(floor(q*41.),vec2(39.35,11.13)))*24634.63);
            float shore=gravelBand*smoothstep(.55,.2,vLand.y)*smoothstep(-.35,-.05,vLand.y);
            vec3 pebble=mix(vec3(.42,.36,.31),vec3(.72,.64,.58),n1)*mix(.75,1.1,n2);
            pebble*=mix(1.,.62,smoothstep(.05,-.1,vLand.y));
            vec3 grass=diffuseColor.rgb*(.78+.4*n2)*mix(vec3(1.),vec3(.9,1.08,.86),n1);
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
