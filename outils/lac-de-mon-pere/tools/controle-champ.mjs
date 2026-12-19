// node tools/controle-champ.mjs
// Validation indépendante du découpage de l'eau. Si le miroir est écarté,
// aucune arête d'un triangle ne doit entrer dans le champ et aucune arête
// du volume de vision ne doit traverser un triangle, même en vue aérienne.
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TOUR} from '../src/lac/chemin.js';
import {avecBras,biefs} from '../src/lac/hydrologie.js';
import {surfaceBief} from '../src/lac/courant.js';
import {baiePlage} from '../src/lac/sols-plage.js';
import {geometrieDuLac} from '../src/lac/water.js';
import {Champ,champDuLac,fenetreMiroir,PORTEE_BIEF} from '../src/lac/champ.js';

const meta=JSON.parse(readFileSync(new URL('../../../lac-de-mon-pere/data/lake.json',import.meta.url)));
// Grille de hauteur vide. Seul le tracé du plan d'eau est nécessaire.
const geo=geometrieDuLac(baiePlage({h:0},avecBras(meta.lake)));
const voir=champDuLac(geo);
const camera=new T.PerspectiveCamera(55,16/9,.21,60000);
const volume=new T.Frustum(),vp=new T.Matrix4(),tranches=[];
const sommets=Array.from({length:geo.attributes.position.count},(_,i)=>
  new T.Vector3(geo.attributes.position.getX(i),0,-geo.attributes.position.getY(i)));
for(let i=0;i<geo.index.count;i+=3){
  const tri=new T.Triangle(...[0,1,2].map(j=>sommets[geo.index.getX(i+j)]));
  tranches.push({tri,boite:new T.Box3().setFromPoints([tri.a,tri.b,tri.c]).expandByScalar(.24)});
}
const coupe=new T.Vector3(),image=new T.Vector3();
function inclus(point){
  const u=.5-.5*image.copy(point).applyMatrix4(vp).x;
  assert.ok(u>=voir.gauche-1e-6&&u<=voir.droite+1e-6);
  bilan.projections++;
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
  inclus(coupe.lerpVectors(p,q,a));
  inclus(coupe.lerpVectors(p,q,b));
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
const bilan={cadrages:0,horsChamp:0,boitesSeules:0,projections:0,bras:0,reprises:0};
function verifier(x,y,z,cap,pente){
  camera.position.set(x,y,z);
  camera.rotation.set(pente,-cap,0,'YXZ');
  camera.updateMatrixWorld();
  bilan.cadrages++;
  const visible=voir(camera);
  if(visible&&voir.gauche===0&&voir.droite===1)return;
  if(!visible)bilan.horsChamp++;
  volume.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse),
    camera.coordinateSystem,camera.reversedDepth);
  const sol=coupeSol();
  let ancien=false;
  for(const {tri,boite} of tranches){
    if(!volume.intersectsBox(boite))continue;
    ancien=true;
    const {a,b,c}=tri;
    segment(a,b);segment(b,c);segment(c,a);
    for(const v of sol)if(tri.containsPoint(v))inclus(v);
  }
  if(ancien&&!visible)bilan.boitesSeules++;
}
for(const [inverse,fov,aspect,y,pente] of [
  [false,55,16/9,3.2,-.14],[true,41,4/3,1.52,-.082],[true,67,9/16,46,-.72]
]){
  camera._reversedDepth=inverse;
  camera.near=fov===41?.075:.21;
  camera.fov=fov;camera.aspect=aspect;camera.updateProjectionMatrix();
  for(let j=0;j<TOUR.length-2;j+=2){
    const cap=Math.atan2(TOUR[j+2]-TOUR[j],TOUR[j+1]-TOUR[j+3]);
    for(let i=0;i<8;i++)verifier(TOUR[j],y,TOUR[j+1],cap+i*Math.PI/4,pente);
  }
}
// Même miroir pour les fossés et la rivière, y compris derrière le lac.
// Projeter les points du relevé avant et après un petit mouvement de tête.
const surfaces=biefs.map(surfaceBief);
const eaux=champDuLac(geo,surfaces);
const cible={width:317,height:173,viewport:new T.Vector4()};
const fenetre=fenetreMiroir(cible,eaux);
const bias=new T.Matrix4().set(-.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
const monde=new T.Matrix4().set(1,0,0,0,0,0,-1,0,0,-1,0,0,0,0,0,1);
const reflet=new T.Matrix4();
const points=surfaces.flatMap(g=>Array.from({length:g.attributes.position.count},
  (_,i)=>new T.Vector3().fromBufferAttribute(g.attributes.position,i)));
camera.aspect=16/9;camera.fov=55;camera.updateProjectionMatrix();
for(let j=0;j<TOUR.length-2;j+=10){
  camera.position.set(TOUR[j],2.2,TOUR[j+1]);
  const voisins=points.filter(p=>p.distanceTo(camera.position)<PORTEE_BIEF);
  if(!voisins.length)continue;
  for(let i=0;i<8;i++){
    camera.rotation.set(-.19,i*Math.PI/4,0,'YXZ');
    let ancienne=false;
    for(let k=0;k<2;k++){
      if(k)camera.rotation.y+=.031;
      camera.updateMatrixWorld();
      const visible=eaux(camera,reflet);
      vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      volume.setFromProjectionMatrix(vp,camera.coordinateSystem,camera.reversedDepth);
      const reprise=ancienne&&visible&&fenetre.reutilisable(camera);
      if(visible&&!reprise){
        fenetre.cadrer(camera);
        reflet.multiplyMatrices(bias,vp).multiply(monde);
      }
      ancienne=visible;
      for(const p of voisins){
        if(!volume.containsPoint(p))continue;
        assert.ok(visible);
        const u=image.set(p.x,-p.z,-p.y).applyMatrix4(reflet).x;
        const {x,z}=cible.viewport;
        assert.ok((x===0||(u-.045)*cible.width>x+1)&&
          (x+z===cible.width||(u+.045)*cible.width<x+z-1));
        bilan.bras++;
        if(reprise)bilan.reprises++;
      }
    }
  }
}
console.log(bilan);
assert.ok(bilan.projections>100000&&bilan.bras>10000&&bilan.reprises>5000);
assert.ok(bilan.boitesSeules>2500&&bilan.horsChamp<bilan.cadrages*.5);

// La vue, le miroir et les ombres partagent les mêmes positions d'arbres.
// Déprojeter le cadre sans reprendre les calculs angulaires du tri. Tourner
// ensuite jusqu'à la limite du mouvement autorisé entre deux mises à jour.
{
  const c=new T.PerspectiveCamera(54,1,.1,10000),champ=new Champ(),p=new T.Vector3();
  const axe=new T.Vector3(.37,.91,-.22).normalize();
  let rayons=0,rejets=0;
  for(const format of [.48,1,1.77,2.38])for(const fov of [9,30,55,80])
    for(let i=0;i<101;i++)for(const garde of [0,.063,.175]){
      c.aspect=format;c.fov=fov;
      c.rotation.set((i/100-.5)*Math.PI,i*.418,.34*Math.sin(i),'YXZ');
      c.updateProjectionMatrix();c.updateMatrixWorld(true);
      c.projectionMatrix.elements[8]=.002*Math.cos(i);
      c.projectionMatrix.elements[9]=.003*Math.sin(i);
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
      champ.cadrer(c,garde);
      for(const x of [-1,-.82,-.1,.35,1])for(const y of [-1,-.5,0,.7,1])
        for(const sens of [-1,1]){
          p.set(x,y,.23).unproject(c).normalize().applyAxisAngle(axe,sens*garde).multiplyScalar(118);
          if(!champ.contient(p.x,p.z,1e-6))throw Error('Rayon visible écarté '+[format,fov,i,garde,x,y]);
          if(!champ.contient(p.x+1.79,p.z-.18,1.81))throw Error('Marge de déplacement insuffisante');
          rayons++;
        }
      if(!champ.contient(-50,0,1.3))rejets++;
    }
  assert.ok(rejets>750);
  console.log({rayons,rejets});

  // Portrait et paysage à diagonale constante, puis zoom, roulis et
  // décentrage. Ne jamais réutiliser un tri au-delà de sa réserve.
  c.aspect=.5;c.fov=64;c.rotation.set(0,0,0);c.updateProjectionMatrix();
  champ.cadrer(c,.063);
  assert.ok(champ.conserve(c));
  c.aspect=2;c.fov=2*Math.atan(.5*Math.tan(32*Math.PI/180))*180/Math.PI;
  c.updateProjectionMatrix();
  assert.ok(!champ.conserve(c));
  champ.cadrer(c,.063);
  c.rotation.z=.049;c.projectionMatrix.elements[8]=.002;
  assert.ok(champ.conserve(c));
  c.projectionMatrix.elements[8]=-.08;
  assert.ok(!champ.conserve(c));
  c.zoom=1.5;c.updateProjectionMatrix();
  assert.ok(!champ.conserve(c));
  champ.cadrer(c,.063);
  c.rotation.z+=.072;
  assert.ok(!champ.conserve(c));
}
