// Chargement des données préparées par tools/bake.py (sources IGN, Licence Ouverte Etalab 2.0).
// Repère du jeu : x = est, z = sud (le nord est -z), y = altitude - niveau du lac (en mètres).

import {OSM} from './loisirs-osm.js';
import {DALLE, surDalle, dansBassin, distanceContour} from './ludolac-modele.js';
import {distBase, NIVEAU_BASE} from './basevoile.js';
const url = name => new URL(`data/${name}`, document.baseURI).href;

async function grid(name, info, meta) {
  const res = await fetch(url(name));
  if (!res.ok) throw Error(`Impossible de charger ${name}`);
  const raw = new Uint16Array(await res.arrayBuffer());
  const y = new Float32Array(raw.length);
  const offset = meta.heightBase - meta.waterLevel;
  for (let i = 0; i < raw.length; i++) y[i] = offset + raw[i] * meta.heightScale;
  return {...info, y};
}

// Interpolation bilinéaire sur les centres des cellules.
function sampleGrid(g, x, z, triangles=false) {
  const fx = (x - g.x0) / g.cell - .5, fz = (z - g.z0) / g.cell - .5;
  if (fx < 0 || fz < 0 || fx > g.w - 1 || fz > g.h - 1) return null;
  const i = Math.min(g.w - 2, Math.floor(fx)), j = Math.min(g.h - 2, Math.floor(fz));
  const u = fx - i, v = fz - j, k = i + j * g.w;
  const a = g.y[k], b = g.y[k + 1], c = g.y[k + g.w], d = g.y[k + g.w + 1];
  // Pour les très petits objets, suivre exactement les deux triangles
  // (a,c,b) et (b,c,d) tracés par terrain.js sur la grille du lac.
  if (triangles) return u+v<=1 ? a+(b-a)*u+(c-a)*v : d+(c-d)*(1-u)+(b-d)*(1-v);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

// Le masque de bathymétrie a une maille de 2 m. Lisser uniquement les
// cellules traversées par la ligne d'eau évite les marches en dents de scie
// sur les talus. La grille IGN sur disque reste inchangée.
export function shoreProfile(g){
  const w=g.w,values=g.y;
  for(let pass=0;pass<2;pass++){
    const y=values.slice();
    for(let j=1;j<g.h-1;j++)for(let i=1;i<w-1;i++){
      const n=j*w+i,mid=y[n];
      if(mid>1.3||mid<-.77)continue;
      let min=mid,max=mid,sum=0;
      for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++){
        const val=y[n+z*w+x];
        if(val<min)min=val;
        if(val>max)max=val;
        sum+=val*(z?1:2)*(x?1:2);
      }
      if(max<-.035||min>.012)continue;
      const weight=Math.min(.93,(max-min)*.88)*(pass?.63:1);
      values[n]=mid+weight*(sum/16-mid);
    }
  }
}

// Le bras d'eau — le Durgeon — qui passe sous le petit pont de bois du chemin de la rive est, longe le camping entre deux
// rangs d'arbres et remonte au nord-est jusqu'au barrage déversoir (orthophoto IGN, BD TOPO, vues aériennes du propriétaire) : [x, z, largeur] le long de son axe. Le fond
// descend à 70 cm sous le lac au milieu, les berges remontent en pente douce sur 2,5 m.
export const BRAS = [[768, 341.5, 13], [776, 341, 11], [792, 339, 10], [811, 332, 10], [830, 324, 10], [845, 313, 10],
  [858, 298, 9], [869, 281, 9], [879, 264, 9], [890, 247, 9], [905, 232, 8],
  // (c'est le Durgeon : il remonte, d'après la BD TOPO, jusqu'au pied du barrage déversoir — le propriétaire)
  [921, 222, 8], [935, 214, 8], [943, 203, 8], [952, 190, 8], [960, 181, 8], [977, 179, 8], [995, 184, 8], [1012, 190, 9]];
export function distBras(x, z) {
  let best = 1e9, w = 0;
  for (let i = 0; i < BRAS.length - 1; i++) {
    const [ax, az, aw] = BRAS[i], [bx, bz, bw] = BRAS[i + 1], dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) { best = d; w = aw + (bw - aw) * t; }
  }
  return [best, w];
}
function creuserBras(g) {
  for (let j = 0; j < g.h; j++) {
    const z = g.z0 + (j + .5) * g.cell;
    if (z < 165 || z > 356) continue;
    for (let i = 0; i < g.w; i++) {
      const x = g.x0 + (i + .5) * g.cell;
      if (x < 762 || x > 1020) continue;
      const [d, w] = distBras(x, z), m = w / 2;
      if (d > m + 2.5) continue;
      const fond = -.7 * Math.max(0, 1 - (d / m) ** 2), t = Math.min(1, Math.max(0, (d - m + .5) / 3));
      const k = i + j * g.w;
      g.y[k] = Math.min(g.y[k], fond * (1 - t) + g.y[k] * t - (1 - t) * .15);
    }
  }
}

// Les coques de la maquette ne descendent qu'à -14 cm. Le terrain est
// légèrement décaissé sous elles. Le niveau de marche est celui de la dalle,
// y compris dans les angles rentrants, jamais celui du fond.
function aplanirLudolac(grilles, h0) {
  const xs = DALLE.map(p => p[0]), zs = DALLE.map(p => p[1]);
  const x0 = Math.min(...xs) - 9, x1 = Math.max(...xs) + 9;
  const z0 = Math.min(...zs) - 9, z1 = Math.max(...zs) + 9;
  let s = 0, n = 0;
  for (let x = x0; x <= x1; x += 2) for (let z = z0; z <= z1; z += 2) {
    if (surDalle(x, z)) { s += h0(x, z); n++; }
  }
  const niveau = s / n;
  for (const g of grilles) for (let j = 0; j < g.h; j++) {
    const z = g.z0 + (j + .5) * g.cell;
    if (z < z0 || z > z1) continue;
    for (let i = 0; i < g.w; i++) {
      const x = g.x0 + (i + .5) * g.cell;
      if (x < x0 || x > x1) continue;
      const d = distanceContour(x, z, DALLE);
      if (d >= 9) continue;
      const t = Math.max(0, (d - 3) / 6), a = t * t * (3 - 2 * t);
      const k = i + j * g.w;
      const sol = niveau - (dansBassin(x, z, g.cell * 1.45) ? .16 : .04);
      g.y[k] = sol * (1 - a) + g.y[k] * a;
    }
  }
  return niveau;
}

export async function loadData(progress) {
  const meta = await (await fetch(url('lake.json'))).json();
  progress?.(.1, 'Relief IGN du lac');
  const [lake, near, far] = await Promise.all(['lake', 'near', 'far'].map(k =>
    grid(`${k}_dem.bin`, meta.levels[k], meta)));
  progress?.(.2, 'Bâtiments de la BD TOPO');
  const buildings = await (await fetch(url('buildings.json'))).json();
  shoreProfile(lake);
  // Le bras d'eau de la rive est (absent du relief IGN, qui prend sa surface pour le sol) : creusé dans les grilles.
  for (const g of [lake, near]) creuserBras(g);
  // Le parc aquatique du Ludolac est une plage de béton plane : le relief y est aplani au niveau moyen (raccord en 6 m).
  const ludoSol = aplanirLudolac([lake, near], (x, z) => sampleGrid(lake, x, z) ?? sampleGrid(near, x, z) ?? 0);
  // La base de voile (maquette du propriétaire) est posée sur une plate-forme plane au pied de ses façades : le relief y est
  // ramené à ce niveau sous les bâtiments et 3 m autour, avec un raccord sur 6 m (il plongeait de 75 cm côté lac).
  for (const g of [lake, near]) for (let j = 0; j < g.h; j++) {
    const z = g.z0 + (j + .5) * g.cell; if (z < -380 || z > -260) continue;
    for (let i = 0; i < g.w; i++) {
      const x = g.x0 + (i + .5) * g.cell; if (x < -740 || x > -630) continue;
      const d = distBase(x, z); if (d > 9) continue;
      const t = Math.max(0, (d - 3) / 6), s2 = t * t * (3 - 2 * t), k = i + j * g.w;
      g.y[k] = (NIVEAU_BASE - .03) * (1 - s2) + g.y[k] * s2;
    }
  }
  const levels = {lake, near, far};
  const heightAt = (x, z) => sampleGrid(lake, x, z) ?? sampleGrid(near, x, z) ?? sampleGrid(far, x, z) ?? 40;
  const groundAt = (x,z) => sampleGrid(lake,x,z,true) ?? heightAt(x,z);
  return {meta, levels, buildings, heightAt, groundAt, url, ludoSol, surDalle, dansBassin};
}
