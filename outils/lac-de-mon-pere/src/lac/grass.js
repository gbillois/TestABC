import {surMotte} from './relief-motte.js';
import {ombrageGLSL} from './ombrage.js';
// Herbe en 3D autour du promeneur : des dizaines de milliers de brins posés sur le relief IGN,
// plus denses à courte distance. Ils ondulent au vent du lac. Comme sur la photo n° 1
// (vérificateur, passe 5) : pelouse tondue, brins de 6 à 15 cm, souvent couchés, un sur cinq sec,
// quelques pâquerettes, taches de soleil et d'ombre de 1 à 2 m.
// Rien sur l'eau, sur la grève de galets ni sur les chemins (couleur de l'orthophoto).
import * as T from 'three';
import {weatherUniforms, empreinteGLSL} from './precip.js';
import {inGreve, noPave, gravelAt} from './terrain.js';
import {barrage,distanceMur} from './hydrologie.js';
import {prairie,pousse} from './prairie.js';

const vertexShader = /* glsl */`
  attribute vec4 blade;   // x, z, y du sol, hauteur (négative pour un pré de fauche)
  attribute vec4 shape;   // cap, rang dans la tuile, largeur, graine
  uniform float time, windForce, radius, density, snowCover, screenH, poussePre;
  uniform vec2 windDir;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <shadowmap_pars_vertex>
  ` + empreinteGLSL + `
  void main() {
    float t = position.y;                       // 0 au pied, 1 à la pointe
    vec2 dir = vec2(cos(shape.x), sin(shape.x));
    vec3 side = vec3(-dir.y, 0., dir.x);
    vec3 base = vec3(blade.x, blade.z - .012, blade.y);
    float d = distance(cameraPosition.xz, base.xz);
    // Sous la neige, l'herbe disparaît presque (seules les pointes dépassent).
    float reach = radius * (.86 + .14 * fract(shape.w * 19.));
    float size = (1. - smoothstep(.5 * reach, reach, d)) * smoothstep(0., .085, density * 1.085 - shape.y);
    size *= 1. - smoothstep(6., 12., cameraPosition.y - base.y);
    if (size <= .001) { gl_Position = vec4(2.,2.,2.,1.); return; }
    float h = (blade.w<0.?mix(.069,-blade.w,poussePre):blade.w) * size * (1. - .8 * snowCover);
    // les brins couchés dans les pas (dans la neige)
    if (snowCover > .2) h *= 1. - empreinte(base.xz);
    // Courbure naturelle + vent : la pointe se couche dans le sens du vent, par rafales.
    float gust = .55 + .45 * sin(time * 1.7 + base.x * .35 + base.z * .21 + shape.w * 6.28);
    float tilt = fract(shape.w * 93.7);
    vec2 bend = dir * (.2 + 1.1 * tilt * tilt) + windDir * windForce * gust * .5;
    float k = t * t;
    // Un brin n'est jamais plus étroit qu'environ un pixel (sinon il apparaît et disparaît d'une image à l'autre :
    // scintillement) : au loin il s'élargit, et il se raccourcit pour garder la même masse.
    float pix = 1.3 * d / (projectionMatrix[1][1] * screenH);
    float wide = max(shape.z, pix * 1.15) * smoothstep(0., .55, size);
    h *= mix(1., .7, smoothstep(shape.z, shape.z * 3., pix));
    vec3 p = base + side * position.x * wide * (1. - .85 * t)
           + vec3(bend.x * k * h, t * h * (1. - .25 * dot(bend, bend)), bend.y * k * h);
    vNormal = normalize(vec3(dir.x, .55, dir.y) + vec3(bend.x, 0., bend.y) * .5);
    vWorld = p;
    vT = t;
    vSeed = shape.w;
    vec4 worldPosition = vec4(p, 1.);
    vec3 transformedNormal = mat3(viewMatrix) * vNormal;
    #include <shadowmap_vertex>
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
    #include <logdepthbuf_vertex>
  }
`;

const fragmentShader = /* glsl */`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dull, snowCover;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  #include <packing>
  uniform bool receiveShadow;
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    if (dot(N, V) < 0.) N = -N;
    // Teinte : vert sombre au pied (ombre des autres brins), vert-jaune à la pointe, brins secs, pâquerettes.
    float s = vSeed;
    vec3 green = mix(vec3(.06, .095, .01), vec3(.21, .26, .035), fract(s * 7.13));
    vec3 dry = mix(vec3(.2, .19, .05), vec3(.36, .32, .1), fract(s * 3.7));
    vec3 col = mix(green, dry, step(.8, fract(s * 13.7)));
    float daisy = step(.993, fract(s * 29.3)) * smoothstep(.86, .92, vT);
    col = mix(col, vec3(.85, .85, .8), daisy * (1. - dull));
    // Hiver et fin d'automne : herbe plus sombre, olive et nettement moins saturée.
    float lum = dot(col, vec3(.3, .59, .11));
    col = mix(col, mix(vec3(lum), col, .34) * vec3(1.11, .97, .71) * .87, dull);
    col = mix(col, vec3(.8, .83, .88), snowCover * .85);
    float ao = mix(.1, 1., smoothstep(0., .9, vT));
    float NL = max(0., dot(N, sunDir));
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .5;   // lumière à travers le brin
    // Plaques de soleil et d'ombre (relief fin, herbe couchée) : grandes taches douces.
    vec2 q = vWorld.xz * 2.4;
    float sunPatch = .5 + .22 * sin(q.x * 1.3 + sin(q.y * .9) * 1.7) + .18 * sin(q.y * 1.1 - q.x * .4)
                   + .1 * sin(vWorld.x * .4 + vWorld.z * .3);
    float direct = getShadowMask();
    vec3 light = direct * sunColor * (.13 + NL * .75 + back) * mix(.66, 1.36, smoothstep(.15, .85, sunPatch)) + skyLight * .84;
    #ifdef COUVERT
    light*=ombrage(vWorld.xz,sunPatch-.5);
    #endif
    gl_FragColor = vec4(col * light * ao, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Masque des surfaces dures (enrobé, trottoirs, bordures, aire des camping-cars) : les faces presque
// horizontales des objets donnés, rastérisées en cellules de 20 cm. Aucun brin n'y pousse.
export function coverMask(objects) {
  const cell = .2, tris = [];
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
  for (const root of objects) {
    root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || !o.geometry?.attributes.position || o.isInstancedMesh) return;
      const p = o.geometry.attributes.position, idx = o.geometry.index;
      const n = idx ? idx.count : p.count;
      for (let k = 0; k + 2 < n; k += 3) {
        const i0 = idx ? idx.getX(k) : k, i1 = idx ? idx.getX(k + 1) : k + 1, i2 = idx ? idx.getX(k + 2) : k + 2;
        a.fromBufferAttribute(p, i0).applyMatrix4(o.matrixWorld);
        b.fromBufferAttribute(p, i1).applyMatrix4(o.matrixWorld);
        c.fromBufferAttribute(p, i2).applyMatrix4(o.matrixWorld);
        e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);
        const len = e1.length();
        if (len < 1e-6 || Math.abs(e1.y) / len < .6) continue;
        tris.push(a.x, a.z, b.x, b.z, c.x, c.z);
        x0 = Math.min(x0, a.x, b.x, c.x); x1 = Math.max(x1, a.x, b.x, c.x);
        z0 = Math.min(z0, a.z, b.z, c.z); z1 = Math.max(z1, a.z, b.z, c.z);
      }
    });
  }
  if (!tris.length) return () => false;
  const W = Math.ceil((x1 - x0) / cell) + 1, H = Math.ceil((z1 - z0) / cell) + 1;
  if (W * H > 4e7) return () => false;
  const m = new Uint8Array(W * H);
  for (let t = 0; t < tris.length; t += 6) {
    const ax=tris[t],az=tris[t+1],bx=tris[t+2],bz=tris[t+3],cx=tris[t+4],cz=tris[t+5];
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) continue;
    // Intersection triangle / cellule complète. Un seuil barycentrique
    // fixe débordait de plusieurs mètres sur un grand triangle et laissait
    // repousser l'herbe au milieu d'une bordure étroite.
    const i0 = Math.floor((Math.min(ax, bx, cx) - x0) / cell), i1 = Math.floor((Math.max(ax, bx, cx) - x0) / cell);
    const j0 = Math.floor((Math.min(az, bz, cz) - z0) / cell), j1 = Math.floor((Math.max(az, bz, cz) - z0) / cell);
    const k=cell*.5/Math.abs(d);
    const u=k*(Math.abs(bz-cz)+Math.abs(cx-bx)),v=k*(Math.abs(cz-az)+Math.abs(ax-cx));
    const w=k*(Math.abs(az-bz)+Math.abs(bx-ax));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = x0 + (i + .5) * cell, pz = z0 + (j + .5) * cell;
      const l1 = ((bz - cz) * (px - cx) + (cx - bx) * (pz - cz)) / d, l2 = ((cz - az) * (px - cx) + (ax - cx) * (pz - cz)) / d;
      if (l1 >= -u && l2 >= -v && l1+l2 <= 1+w) m[i + j * W] = 1;
    }
  }
  return (x, z) => {
    const i = Math.floor((x - x0) / cell), j = Math.floor((z - z0) / cell);
    return i >= 0 && j >= 0 && i < W && j < H && m[i + j * W] === 1;
  };
}

export function createGrass(data, {low, shoreAt, orthoColor, covers = []}) {
  const covered = data.surRoute ?? coverMask(covers);
  const max = low ? 60000 : 380000;
  const mesh = new T.Group();
  mesh.name = 'herbe';
  const density = {value: 1};
  const uniforms = {
      ...data.ombrage?.uniforms,
      ...T.UniformsUtils.clone(T.UniformsLib.lights),
      time: {value: 0}, windForce: {value: .3}, windDir: {value: new T.Vector2(1, 0)},
      density, screenH: {value: 900},poussePre:{value:1},
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, skyLight: {value: new T.Color()}, dull: {value: 0}, snowCover: weatherUniforms.snowCover, pas: weatherUniforms.pas,
  };
  const tmp = new T.Color();
  // Générateur pseudo-aléatoire stable par cellule : la même herbe revient au même endroit.
  const hash = (x, z, k) => {
    let h = (Math.imul(x | 0, 73856093) ^ Math.imul(z | 0, 19349663) ^ Math.imul(k, 83492791)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  function grassy(x, z) {
    if(surMotte(x,z))return data.motte.herbe?.(x,z)??null;
    if(x>995&&x<1056&&z>138&&z<204){
      const u=barrage.u(x,z),v=barrage.v(x,z);
      if((Math.abs(u)<16.23&&Math.abs(v)<1.02)||distanceMur(u,v)<.49)return null;
    }
    const y = data.groundAt(x, z);
    if (y < .12 || data.niveauRiviere(x,z)!=null) return null;    // eau ou rive mouillée
    if (shoreAt(x, z) < (gravelAt(x, z) > .5 ? 1.1 : .4) + .25 * hash(x * 9, z * 9, 7)) return null;   // grève de galets, berge de terre
    if (covered(x, z) || data.surDalle(x, z, .3) || data.surChemin?.(x, z, .18) || inGreve(x, z, .3 * hash(x * 7, z * 7, 3))) return null;   // enrobé, grève de terre
    // Chemin, route, toit : pas vert sur l'orthophoto, au point et chez au moins trois voisins à 1,2 m. Un pixel isolé
    // (ombre, tache de terre) ne fait plus de carré sans brins dans la pelouse (vérificateur, vue du ponton).
    const bord = data.surChemin(x,z,.49) ? .52 : data.surChemin(x,z,.92) ? .80 : 1;
    if (x>-739 && x< -638 && z> -382 && z< -234) {
      if (data.inBuilding?.(x,z)) return null;
      return bord;
    }
    if (!bare(x, z)) return bord;
    if (paved) return null;
    let n = 0;
    for (const [dx, dz] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) n += bare(x + dx, z + dz);
    return n >= 3 ? null : bord;
  }
  let paved = false;
  function bare(x, z) {
    // Point lu décalé au hasard de ±40 cm : le bord des allées n'est plus en escalier de pixels de l'orthophoto.
    orthoColor(x + .8 * (hash(x * 31, z * 31, 11) - .5), z + .8 * (hash(x * 37, z * 37, 13) - .5), tmp);
    // Enrobé et béton : gris clair peu saturé (même règle que le sol, terrain.js).
    const mx = Math.max(tmp.r, tmp.g, tmp.b), mn = Math.min(tmp.r, tmp.g, tmp.b);
    paved = (mx - mn) / Math.max(mx, 1e-3) < .15 && (tmp.r * .3 + tmp.g * .59 + tmp.b * .11) > .3;
    if (paved && noPave(x, z)) paved = false;
    if (paved) return 1;
    const green = tmp.g - Math.max(tmp.r, tmp.b) * .92;
    return green < -.02 && tmp.r + tmp.g + tmp.b > .35 ? 1 : 0;
  }

  // Cinq couches de densité se recouvrent. Les tuiles sont fixes dans
  // le monde. On prépare toute tuile que la caméra pourrait voir avant de
  // sortir de sa case, dans toutes les directions, y compris derrière elle.
  // Les brins entrent et sortent du cache uniquement à taille nulle.
  function couche(taille, part, index) {
    const rayon = 6 * taille, offsets = [];
    // Fenêtre centrée sur le nœud de grille le plus proche. Les passages
    // se font à 0,25 + k × 0,5 m, 0,5 + k × 1 m, 1 + k × 2 m, etc.
    // On ne renouvelle donc plus les cinq couches d'un coup tous les 8 m.
    for (let i = -7; i < 7; i++) for (let j = -7; j < 7; j++) {
      if (Math.hypot(Math.max(0, Math.abs(i+.5)-1), Math.max(0, Math.abs(j+.5)-1)) <= 6) offsets.push([i,j]);
    }
    const n = Math.floor(max * part / offsets.length), capacite = n * offsets.length;
    const geo = new T.InstancedBufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute([-.5,0,0, .5,0,0, -.5,.58,0, .5,.58,0, 0,1,0], 3));
    geo.setIndex([0,1,2, 1,3,2, 2,3,4]);
    const attr = () => new T.InstancedBufferAttribute(new Float32Array(capacite * 4), 4).setUsage(T.DynamicDrawUsage);
    const blade = attr(), shape = attr();
    geo.setAttribute('blade', blade);
    geo.setAttribute('shape', shape);
    geo.instanceCount = 0;
    const mat = new T.ShaderMaterial({
      lights: true, uniforms: {...uniforms, radius: {value: rayon}}, vertexShader, fragmentShader: low&&data.ombrage?"#define COUVERT\n"+ombrageGLSL+fragmentShader:fragmentShader, side: T.DoubleSide,
    });
    const terrain = new T.Mesh(geo, mat);
    terrain.name = 'brins-' + rayon + 'm';
    terrain.receiveShadow = true;
    terrain.frustumCulled = false;
    mesh.add(terrain);

    // Sous-échantillonnage progressif régulier. Même un petit budget couvre
    // le disque entier. Le rang de chaque brin et sa position ne dépendent
    // ni du budget ni de la trajectoire suivie pour arriver à cet endroit.
    const largeur = taille * 4, masque = new Uint8Array(largeur * largeur);
    const pre = new Uint8Array(masque.length);
    function remplir(i, j, tuile) {
      const {B, S} = tuile;
      const u0 = hash(i, j, 131 + index * 2), v0 = hash(i, j, 132 + index * 2);
      masque.fill(0);
      let count = 0;
      for (let k = 0; k < n; k++) {
        const u = (u0 + k * .7548776662) % 1, v = (v0 + k * .5698402910) % 1;
        const gx = Math.floor(u * largeur), gz = Math.floor(v * largeur), cell = gz * largeur + gx;
        if (!masque[cell]) {
          const x=i*taille+(gx+.5)*.25,z=j*taille+(gz+.5)*.25;
          const force = grassy(x,z);
          masque[cell] = force == null ? 1 : Math.round(force*255);
          pre[cell]=Math.round(255*prairie(x,z));
        }
        if (masque[cell] === 1) continue;
        // Tester la coordonnée Float32 qui sera effectivement envoyée à
        // la carte graphique. À la limite d'une cellule l'arrondi peut
        // déplacer la racine sur la bordure du trottoir.
        const x = Math.fround((i + u) * taille), z = Math.fround((j + v) * taille);
        // Aux bordures le centre d'une case de 25 cm peut être sur la
        // pelouse alors que le pied réel du brin se trouve sur la dalle.
        if (covered(x,z)||surMotte(x,z)&&!data.motte.herbe?.(x,z)) continue;
        const seed = hash(i, j, 1703 * (index+1) + k);
        const a = count++ * 4;
        B[a] = x; B[a+1] = z; B[a+2] = data.groundAt(x, z);
        B[a+3] = (.06 + .09 * hash(i,j,k+9971) ** 1.5 + (seed > .993 ? .03 : 0)) * (masque[cell]/255);
        if(pre[cell])B[a+3]=-B[a+3]*(1+4.81*pre[cell]/255);
        S[a] = hash(i,j,k+11557) * Math.PI * 2;
        S[a+1] = (k + .5) / n;
        S[a+2] = .005 + .006 * hash(i,j,k+14071) + (seed > .993 ? .012 : 0);
        S[a+3] = seed;
      }
      tuile.count = count;
    }

    // Une paire de tampons par tuile, réemployée pour la tuile entrante.
    // Pas de nouvelles allocations de brins quand on parcourt la rive.
    const cache = new Map(), libres = [], attendues = new Set();
    const cle = (i,j) => i*100000+j;
    let ix, iz, budget;
    return (x, z, cible) => {
      const i = Math.round(x / taille), j = Math.round(z / taille);
      if (ix === i && iz === j && budget === cible) return;
      ix = i; iz = j; budget = cible;
      let count = 0;
      attendues.clear();
      for (const [di,dj] of offsets) attendues.add(cle(i+di,j+dj));
      for (const [id,t] of cache) if (!attendues.has(id)) {
        libres.push(t);
        cache.delete(id);
      }
      for (const [di, dj] of offsets) {
        const a = i + di, b = j + dj, key = cle(a,b);
        let tile = cache.get(key);
        if (!tile) {
          tile = libres.pop() || {B: new Float32Array(n*4), S: new Float32Array(n*4), count: 0};
          remplir(a, b, tile);
          cache.set(key, tile);
        }
        let m = tile.count;
        if (budget < 1) while (m && tile.S[4 * (m-1)+1] > budget * 1.085) m--;
        if (!m) continue;
        blade.array.set(tile.B.subarray(0, 4*m), count*4);
        shape.array.set(tile.S.subarray(0, 4*m), count*4);
        count += m;
      }
      geo.instanceCount = count;
      for (const a of [blade, shape]) {
        a.clearUpdateRanges();
        if (count) { a.addUpdateRange(0, count*4); a.needsUpdate = true; }
      }
    };
  }

  const couches = [.245, .245, .195, .17, .145].map((part,i) => couche(.5 * (2**i), part, i));
  let budget = 1, reserve = 1, derniereHeure;
  function update(camera, time, env, water, state, screenH) {
    const u = uniforms;
    if (state) {
      // Herbe terne de septembre à mars (jour de l'année).
      const doy = (Date.UTC(2001, state.month, state.day) - Date.UTC(2001, 0, 1)) / 864e5;
      const cible = doy > 200 ? T.MathUtils.smoothstep(doy, 248, 308) : 1 - T.MathUtils.smoothstep(doy, 70, 110);
      u.poussePre.value+=(pousse(doy)-u.poussePre.value)*(state.partSaison??1);
      u.dull.value+=(cible-u.dull.value)*(state.partSaison??1);
    }
    u.time.value = time;
    u.screenH.value = screenH;
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
    if (water) {
      u.windDir.value.copy(water.state.dir);
      u.windForce.value = Math.min(1, .15 + water.state.U / 8);
    }
    const ground = data.heightAt(camera.position.x, camera.position.z);
    mesh.visible = camera.position.y - ground < 12;
    if (!mesh.visible) return;
    const dt = derniereHeure == null ? 1 : Math.min(.1, time - derniereHeure);
    derniereHeure = time;
    density.value += T.MathUtils.clamp(budget - density.value, -dt * .55, dt * .55);
    if (Math.abs(density.value - budget) < .001) reserve = density.value = budget;
    for (const placer of couches) placer(camera.position.x, camera.position.z, reserve);
  }
  function setDensity(f) {
    budget = T.MathUtils.clamp(f, 0, 1);
    reserve = Math.max(reserve, budget);
    if (derniereHeure == null) density.value = reserve = budget;
  }
  return {mesh, update, setDensity};
}
