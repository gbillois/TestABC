// Petites pièces de carrosserie et d'accastillage. Les pièces statiques qui
// partagent une finition sont assemblées en une seule géométrie par objet.
import * as T from 'three';
import {arrondiPeint} from './arrondis.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {loft, tube, seeded} from './props/outils.js';

export const V = (x,y,z) => new T.Vector3(x,y,z);
const vec = p => p.isVector3 ? p : V(...p);

// Environnement spéculaire local. Une lisière irrégulière sépare le ciel du sol.
// Les matériaux diffus restent éclairés par le soleil et la voûte de weather.js.
function horizonMap() {
  const width = 512, height = 256, data = new Uint16Array(width * height * 4);
  const rnd = seeded(1083), hf = T.DataUtils.toHalfFloat, c = new T.Color();
  for (let x = 0; x < width; x++) {
    const a = 2 * Math.PI * x / width;
    const tree = .072 + .068*Math.cos(a*18) + .032*Math.sin(41*a) + .017*Math.cos(23*a) + .018*rnd();
    for (let y = 0; y < height; y++) {
      const t = Math.sin(Math.PI * (y / height - .5));
      if (t > tree + .019*rnd()) {
        const haze = 1 - T.MathUtils.smoothstep(t, .07, .9);
        const cloud = Math.max(0, Math.sin(17*t + 1.36*Math.cos(a*11)) + .49*Math.sin(a*19 - t*23) - .4);
        c.setRGB(.42 + .94*haze + cloud, .66 + .85*haze + cloud, 1 + .68*haze + cloud);
      } else if (t < -.06) {
        c.setRGB(.135, .12, .104).multiplyScalar(.73 + .33*(-t));
      } else {
        const window = (Math.cos(a*57) > .3 && t > .007 && t < .046);
        c.setRGB(.06,.069,.055).multiplyScalar(window ? 5 : .41 + .68*rnd());
      }
      const i = 4*(x+y*width);
      data[i] = hf(c.r); data[i+1] = hf(c.g); data[i+2] = hf(c.b); data[i+3] = hf(1);
    }
  }
  const map = new T.DataTexture(data,width,height,T.RGBAFormat,T.HalfFloatType);
  map.mapping = T.EquirectangularReflectionMapping;
  map.magFilter = map.minFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}

let horizon;
export function polish(scene, low) {
  const reflective = new Set();
  scene.traverse(o => {
    const m = o.material;
    if (!m?.isMeshStandardMaterial || m.roughness > .58 || reflective.has(m)) return;
    if (low && m.roughness > .24) return;
    m.envMap = horizon ??= horizonMap();
    reflective.add(m);
  });
  return env => {
    const amount = Math.min(1, .32*env.sunColor.g + .55*env.skyLight.g);
    for (const m of reflective) m.envMapIntensity = (m.userData.gloss ?? .44) * amount;
  };
}

const finishes = {
  body: [.246,.19,.68], lens: [.12,.36,.78], chrome: [.23,.76,.76],
  tissu: [.902,0,0], rubber: [.74,.04,0], trim: [.41,.135,.34], glass: [.083,.32,1.02],
};
const materials = new Map();
function material(kind) {
  if (!materials.has(kind)) {
    const [roughness,metalness,gloss] = finishes[kind];
    const m = new T.MeshStandardMaterial({roughness, metalness, vertexColors: true, side: T.DoubleSide});
    m.userData.gloss = gloss;
    materials.set(kind,m);
  }
  return materials.get(kind);
}

// Choisi une fois, avant la construction du lac. Les éclairages, les
// matériaux et les points d'appui restent communs aux deux profils.
let integre=false;
export function profilDesPieces(low){integre=!!low;}

// Pour un cylindre de rayon r, limiter l'écart radial à 1,6 mm.
// Conserver des multiples de quatre si le cercle passe par ses axes.
function pans(n,r){
  if(!(r>0))return n;
  const pas=n%4===0?4:2;
  const requis=Math.PI/Math.acos(1-Math.min(1,.0016/r));
  return Math.min(n,pas*Math.ceil(Math.max(6,requis)/pas));
}

export function model(leger=false) {
  const reduire=integre&&!leger;
  const parts = new Map();
  function add(g, color, kind = 'trim', center, rotation) {
    if(leger)kind=({chrome:'body',lens:'glass',trim:'rubber'})[kind]??kind;
    if (rotation) g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rotation)));
    if (center) g.translate(...center);
    if (!g.index) {
      const n = g.attributes.position.count;
      g.setIndex(Array.from({length:n}, (_,i)=>i));
    }
    g.deleteAttribute('uv');
    g.clearGroups();
    const n = g.attributes.position.count;
    const col = new T.Color(color);
    const colors = new Float32Array(3*n);
    for (let j = 0; j < n; j++) col.toArray(colors, 3*j);
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    if (!parts.has(kind)) parts.set(kind,[]);
    parts.get(kind).push(g);
    return g;
  }
  function box(center,size,color,kind,radius = 0,rotation) {
    const seuil=leger?.036:reduire?.002:0;
    const sections=leger||reduire&&radius<=.032?1:2;
    const g = radius>seuil ? arrondiPeint(size,sections,radius) : new T.BoxGeometry(...size);
    return add(g,color,kind,center,rotation);
  }
  function cylinder(a,b,r,color,kind,n=12) {
    a = vec(a); b = vec(b);
    const dir = b.clone().sub(a);
    const g = new T.CylinderGeometry(r,r,dir.length(),leger?Math.min(n,r>.15?16:6):reduire?pans(n,r):n);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()));
    return add(g,color,kind,a.clone().lerp(b,.5).toArray());
  }
  function line(points,r,color,kind,n=5,closed=false) {
    const radial=leger?4:reduire?pans(n,r):n;
    // Un tube rectiligne est entièrement défini par ses extrémités.
    const pas=leger||reduire&&points.length===2?1:2;
    return add(tube(points.map(vec),r,radial,closed,pas),color,kind);
  }
  function grid(fn, n, k, outside, color, kind) {
    if(leger){n=Math.max(2,Math.round(n*.4));k=Math.max(2,Math.round(k*.34));}
    return add(loft(fn,n,k,[.5,.5,vec(outside)]),color,kind);
  }
  function finish(name) {
    const root = new T.Group(); root.name = name;
    for (const [kind,list] of parts) {
      const group = new T.Mesh(mergeGeometries(list),material(kind));
      group.name = kind;
      root.add(group);
    }
    parts.clear();
    return root;
  }
  return {add,box,cylinder,line,grid,finish,leger};
}
