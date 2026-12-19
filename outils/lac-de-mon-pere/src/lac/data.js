import {solsPlans} from './aires-stade.js';
// Chargement des données préparées par tools/bake.py (sources IGN, Licence Ouverte Etalab 2.0).
// Repère du jeu : x = est, z = sud (le nord est -z), y = altitude - niveau du lac (en mètres).

import {lireMotte,surMotte} from './relief-motte.js';
import {profilerTalus} from './talus.js';
import {avecBras, creuserRives, niveauRiviere} from './hydrologie.js';
import {DALLE, surDalle, dansBassin} from './ludolac-modele.js';
import {distanceContour} from './contour.js';
import {squareSud} from './voirie-rives.js';
import {appuis} from './circulation-ludolac.js';
import {distBase, NIVEAU_BASE} from './basevoile.js';
import {voiePortail} from './entree-voile.js';
import {berth, entrance, pier} from './dock.js';
import {baiePlage, calerPlage} from './sols-plage.js';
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
export function sampleGrid(g, x, z, triangles=false) {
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

// Les abords de l'impasse et le méandre de l'est dépassent la dalle
// détaillée. Prolonger seulement son maillage avec le MNT voisin, au même
// pas de 2 m. Conserver les emprises d'origine pour lire les orthophotos.
function prolonger(g, voisin) {
  const x0=-906, x1=1160, w=(x1-x0)/g.cell, debut=(g.x0-x0)/g.cell;
  const y=new Float32Array(w*g.h);
  for(let j=0;j<g.h;j++) {
    const z=g.z0+(j+.5)*g.cell;
    y.set(g.y.subarray(j*g.w,(j+1)*g.w), j*w+debut);
    for(const [a,b] of [[0,debut],[debut+g.w,w]]) for(let i=a;i<b;i++)
      y[j*w+i]=sampleGrid(voisin,x0+(i+.5)*g.cell,z);
  }
  return {...g,x0,x1,w,y,ortho:g};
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
      const pied=Math.min(...appuis.map(([a,b])=>Math.hypot(a-x,b-z)));
      if (d >= 9 && pied>=5.9) continue;
      const t = Math.max(0, (d - 3) / 6), a = t * t * (3 - 2 * t);
      const k = i + j * g.w;
      const sol = niveau - (dansBassin(x, z, g.cell * 1.45) ? .16 : .04);
      g.y[k] = sol * (1 - a) + g.y[k] * a;
      if (pied<5.9 && d>0) {
        const q=Math.max(0,(pied-3.1)/2.8);
        g.y[k]=niveau-.006+(g.y[k]-niveau+.006)*q*q*(3-2*q);
      }
    }
  }
  return niveau;
}

export async function loadData(progress) {
  const meta = await (await fetch(url('lake.json'))).json();
  progress?.(.1, 'Relief IGN du lac');
  const berges=fetch(url('berges.bin')).then(async r=>{
    if(!r.ok)throw Error('Relief des berges indisponible');
    return new Int16Array(await r.arrayBuffer());
  });
  const sommet=fetch(url('motte.bin')).then(r=>{
    if(!r.ok)throw Error('Relief de la Motte indisponible');
    return r.arrayBuffer();
  });
  const [centre,near,far,lit,relief]=await Promise.all([
    ...['lake','near','far'].map(k=>grid(`${k}_dem.bin`,meta.levels[k],meta)),berges,sommet]);
  const motte=near.motte=lireMotte(relief,near);
  progress?.(.2, 'Bâtiments de la BD TOPO');
  const buildings = await (await fetch(url('buildings.json'))).json();
  const lake = prolonger(centre,near);
  shoreProfile(lake);
  profilerTalus(lake,meta.lake.outline,sampleGrid);
  // Resserrement sur la digue est. Sur trois mailles, le filtre du trait
  // de rive rongeait l'accotement. Continuité du chemin à +22 cm, sans
  // déplacer le pied du talus ni niveler les roseaux en contrebas.
  for (let z=36; z<=46; z+=2) for (const x of [451,453]) {
    const k=(x-lake.x0)/lake.cell-.5+((z-lake.z0)/lake.cell-.5)*lake.w;
    const min = x===453 ? .22 : z<=40 ? .14 : z===42 ? .07 : -.075;
    lake.y[k] = Math.max(min, lake.y[k]);
  }
  creuserRives(lake,lit,sampleGrid);
  const lacEtBras = baiePlage(lake,avecBras(meta.lake));
  calerPlage(lake);
  // Le parc aquatique du Ludolac est une plage de béton plane : le relief y est aplani au niveau moyen (raccord en 6 m).
  const ludoSol = aplanirLudolac([lake, near], (x, z) => sampleGrid(lake, x, z) ?? sampleGrid(near, x, z) ?? 0);
  // Niveler les plateaux de jeu et inclure les sommets qui interpolent
  // le bord du revêtement, puis rejoindre doucement la rue et le pré.
  for(const contour of [squareSud,...solsPlans]){
    const place=contour.reduce((a,[x,z])=>a+sampleGrid(lake,x,z),0)/contour.length;
    const X=contour.map(p=>p[0]),Z=contour.map(p=>p[1]);
    const i0=Math.floor((Math.min(...X)-lake.x0-9)/lake.cell),i1=Math.ceil((Math.max(...X)-lake.x0+9)/lake.cell);
    const j0=Math.floor((Math.min(...Z)-lake.z0-9)/lake.cell),j1=Math.ceil((Math.max(...Z)-lake.z0+9)/lake.cell);
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
      const x=lake.x0+(i+.5)*lake.cell,z=lake.z0+(j+.5)*lake.cell;
      const t=Math.max(0,Math.min(1,(distanceContour(x,z,contour)-2.84)/5));
      if(t>=1)continue;
      const k=i+j*lake.w;
      lake.y[k]=place+(lake.y[k]-place)*t*t*(3-2*t);
    }
  }
  // La base de voile (maquette du propriétaire) est posée sur une plate-forme plane au pied de ses façades : le relief y est
  // ramené à ce niveau sous les bâtiments et 3 m autour, avec un raccord sur 6 m (il plongeait de 75 cm côté lac).
  for (const g of [lake, near]) for (let j = 0; j < g.h; j++) {
    const z = g.z0 + (j + .5) * g.cell; if (z < -380 || z > -260) continue;
    for (let i = 0; i < g.w; i++) {
      const x = g.x0 + (i + .5) * g.cell; if (x < -740 || x > -630) continue;
      const d = distBase(x, z);
      const t = Math.max(0, Math.min(1,(d - 3) / 6)), s2 = t * t * (3 - 2 * t), k = i + j * g.w;
      g.y[k] = (NIVEAU_BASE - .03) * (1 - s2) + g.y[k] * s2;
      if(x< -706&&z> -298)g.y[k]=voiePortail(x,z,g.y[k]);
    }
  }
  // Petit remblai sous la tête de la passerelle. Pas de marche de 26 cm
  // entre le stabilisé et la première dalle, ni de terre sous le ponton.
  const pied = pier.at(berth, entrance+1.5);
  for (let j=0;j<lake.h;j++) {
    const z=lake.z0+(j+.5)*lake.cell;
    if (Math.abs(z-pied.z)>5) continue;
    for(let i=0;i<lake.w;i++){
      const x=lake.x0+(i+.5)*lake.cell;
      const d=Math.hypot(x-pied.x,z-pied.z);
      if(d>4.5 || pier.local(x,z)[1]<8.5) continue;
      const k=j*lake.w+i;
      lake.y[k]+=(.472-lake.y[k])*Math.min(1,(4.5-d)/2);
    }
  }
  const levels = {lake, near, far};
  const {fin,masque}=lake.berges;
  function local(x,z) {
    if(x<fin.x0||z<fin.z0||x>=fin.x1||z>=fin.z1)return lake;
    const i=Math.floor((x-lake.x0)*.5-.5),j=Math.floor((z-lake.z0)*.5-.5);
    return masque[i+j*lake.w]?fin:lake;
  }
  const heightAt = (x, z) => surMotte(x,z)?motte.hauteur(x,z):sampleGrid(local(x,z), x, z) ?? sampleGrid(near, x, z) ?? sampleGrid(far, x, z) ?? 40;
  const groundAt = (x,z) => sampleGrid(local(x,z),x,z,true) ?? heightAt(x,z);
  return {meta, levels, motte, lacEtBras, buildings, heightAt, groundAt, url, ludoSol, surDalle, dansBassin, niveauRiviere};
}
