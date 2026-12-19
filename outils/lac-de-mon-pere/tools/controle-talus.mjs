// node tools/controle-talus.mjs (sans serveur)
// Écart au contour utilisé par le jeu, pas une mesure indépendante du lac.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import * as T from 'three';
import {TOUR,largeur,createChemin} from '../src/lac/chemin.js';
import {loadData,shoreProfile,sampleGrid} from '../src/lac/data.js';
import {profilerTalus} from '../src/lac/talus.js';
import {blocsNord} from '../src/lac/calcaire.js';

globalThis.document={baseURI:new URL('../../../lac-de-mon-pere/',import.meta.url).href};
globalThis.fetch=async url=>new Response(await readFile(new URL(url)));
const data=await loadData(),g=data.levels.lake,p=data.meta.lake.outline;
const h=data.groundAt;
const stats=a=>{
  a.sort((x,y)=>x-y);
  return {n:a.length,moyenne:a.reduce((x,y)=>x+y,0)/a.length,p95:a[Math.floor(.95*a.length)],max:a.at(-1)};
};

// Une coupe tous les 50 cm sur les talus naturels hauts. Trouver la
// ligne d'eau à 5 cm près et borner la pente de part et d'autre du bord.
const coupes=[],nord=[],pentes=[];
for(let i=1;i<p.length;i++){
  const [a,b]=p[i-1],[x,z]=p[i],l=Math.hypot(x-a,z-b);
  if(!l)continue;
  const nx=-(z-b)/l,nz=(x-a)/l;
  for(let j=0;j<l;j+=.5){
    const u=a+j*nz,v=b-j*nx;
    if(u< -662||v> -383 && !(v>208&&u<600&&u> -614&&Math.abs(u+116)>54))continue;
    const sol=t=>h(u+t*nx,v+t*nz);
    if(sol(5)<.66)continue;
    let k=0;
    while(sol(k)>0&&k> -5)k-=.05;
    while(sol(k)<=0&&k<5)k+=.05;
    coupes.push(Math.abs(k));
    if(i>=188&&i<=201)nord.push(Math.abs(k));
    let pente=0;
    for(let d=-2;d<5;d+=.25)pente=Math.max(pente,4*Math.abs(sol(d+.25)-sol(d)));
    pentes.push(pente);
  }
}
const tout=stats(coupes),anse=stats(nord),pente=stats(pentes);
console.log({tout,anse,pente});
assert(tout.n>=4100&&tout.moyenne<.19&&tout.p95<.61);
assert(anse.n>=665&&anse.moyenne<.15&&anse.max<.4);
assert(pente.max<.78);

// Comparer la grille d'origine lissée à la grille du jeu uniquement
// dans l'emprise du talus. Les ouvrages et le Breuil ont leur propre sol.
const brut={...g.ortho,y:g.ortho.y.slice()};
shoreProfile(brut);
const profile={...brut,y:brut.y.slice()};
profilerTalus(profile,p,sampleGrid);
const points=[];
for(let i=0;i<TOUR.length;i+=2){
  const k=(i+2)%TOUR.length,x=TOUR[i],z=TOUR[i+1];
  const dx=TOUR[k]-x,dz=TOUR[k+1]-z,l=Math.hypot(dx,dz);
  for(let j=0;j<l;j+=.25){
    const w=largeur[i/2]+(largeur[k/2]-largeur[i/2])*j/l;
    for(const d of [0,(w-.07)/2,(-w+.07)/2]){
      const u=x+j*dx/l-d*dz/l,v=z+j*dz/l+d*dx/l;
      const a=sampleGrid(brut,u,v,true),b=sampleGrid(profile,u,v,true);
      if(a!=null)points.push(Math.abs(b-a));
    }
  }
}
const variation=stats(points);
console.log({variation});
assert(variation.n>60000&&variation.max===0);

// Chaque pierre reste dans le sol et à l'écart de la circulation.
// Le test de marche dans le navigateur vérifie la grille affinée.
data.solPieton=h;
data.surChemin=createChemin(g).surChemin;
for(const low of [true,false]){
  const group=new T.Group(),appuis=[],m=new T.Matrix4(),v=new T.Vector3();
  const lod=blocsNord(group,data,low,appuis,{value:null});
  const camera=new T.PerspectiveCamera(51,1.66,.08,9000);
  camera.position.set(-741,3,-288);
  lod(camera);
  assert(!group.children.some(o=>o.visible));
  camera.position.set(190,2,-539);
  lod(camera);
  assert(group.children.some(o=>o.visible));
  let n=0;
  for(const mesh of group.children)for(let i=0;i<mesh.count;i++){
    n++;
    mesh.getMatrixAt(i,m);
    v.setFromMatrixPosition(m);
    const niveau=h(v.x,v.z);
    assert(v.y<niveau&&niveau-v.y<.032);
    assert(!data.surChemin(v.x,v.z,.62));
  }
  console.log({low,n,lots:group.children.length});
  assert(n>380&&n===appuis.length);
}
