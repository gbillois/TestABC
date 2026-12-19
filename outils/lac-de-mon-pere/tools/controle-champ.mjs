// node tools/controle-champ.mjs
// Validation indépendante du découpage de l'eau. Si le miroir est écarté,
// aucune arête d'un triangle ne doit entrer dans le champ et aucune arête
// du volume de vision ne doit traverser un triangle, même en vue aérienne.
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TOUR} from '../src/lac/chemin.js';
import {avecBras} from '../src/lac/hydrologie.js';
import {baiePlage} from '../src/lac/sols-plage.js';
import {geometrieDuLac} from '../src/lac/water.js';
import {champDuLac} from '../src/lac/champ.js';

const meta=JSON.parse(readFileSync(new URL('../../../lac-de-mon-pere/data/lake.json',import.meta.url)));
// Grille de hauteur vide. Seul le tracé du plan d'eau est nécessaire.
const geo=geometrieDuLac(baiePlage({h:0},avecBras(meta.lake)));
const voir=champDuLac(geo);
const camera=new T.PerspectiveCamera(55,16/9,.3,60000);
const volume=new T.Frustum(),vp=new T.Matrix4(),tranches=[];
const sommets=Array.from({length:geo.attributes.position.count},(_,i)=>
  new T.Vector3(geo.attributes.position.getX(i),0,-geo.attributes.position.getY(i)));
for(let i=0;i<geo.index.count;i+=3){
  const tri=new T.Triangle(...[0,1,2].map(j=>sommets[geo.index.getX(i+j)]));
  tranches.push({tri,boite:new T.Box3().setFromPoints([tri.a,tri.b,tri.c]).expandByScalar(.24)});
}
function segment(p,q){
  let a=0,b=1;
  for(const plan of volume.planes){
    const u=plan.distanceToPoint(p),v=plan.distanceToPoint(q);
    if(u<0&&v<0)return false;
    if(u<0)a=Math.max(a,u/(u-v));
    if(v<0)b=Math.min(b,u/(u-v));
    if(a>b)return false;
  }
  return true;
}
function coupeSol(){
  const points=[],p=[];
  for(const z of [1,camera.reversedDepth?0:-1])for(const x of [-1,1])for(const y of [-1,1]){
    p.push(new T.Vector3(x,y,z).unproject(camera));
  }
  for(let i=0;i<8;i++)for(const d of [1,2,4])if(!(i&d)){
    const a=p[i],b=p[i+d];
    if(a.y*b.y<0)points.push(a.clone().lerp(b,a.y/(a.y-b.y)));
  }
  return points;
}
const bilan={cadrages:0,horsChamp:0,boitesSeules:0};
function verifier(x,y,z,cap,pente){
  camera.position.set(x,y,z);
  camera.rotation.set(pente,-cap,0,'YXZ');
  camera.updateMatrixWorld();
  bilan.cadrages++;
  if(voir(camera))return;
  bilan.horsChamp++;
  volume.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),
    camera.coordinateSystem,camera.reversedDepth);
  const sol=coupeSol();
  let ancien=false;
  for(const {tri,boite} of tranches){
    if(volume.intersectsBox(boite))ancien=true;
    const {a,b,c}=tri;
    if(segment(a,b)||segment(b,c)||segment(c,a)||sol.some(v=>tri.containsPoint(v)))
      assert.fail('Lac masqué à tort '+[x,y,z,cap,pente]);
  }
  if(ancien)bilan.boitesSeules++;
}
for(const [inverse,fov,aspect,y,pente] of [
  [false,55,16/9,3.2,-.14],[true,41,4/3,1.52,-.082],[true,67,9/16,46,-.72]
]){
  camera._reversedDepth=inverse;
  camera.fov=fov;camera.aspect=aspect;camera.updateProjectionMatrix();
  for(let j=0;j<TOUR.length-2;j+=2){
    const cap=Math.atan2(TOUR[j+2]-TOUR[j],TOUR[j+1]-TOUR[j+3]);
    for(let i=0;i<8;i++)verifier(TOUR[j],y,TOUR[j+1],cap+i*Math.PI/4,pente);
  }
}
console.log(bilan);
assert.ok(bilan.boitesSeules>2500&&bilan.horsChamp<bilan.cadrages*.5);
