// node tools/controle-glissiere.mjs
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as T from 'three';
import {model} from '../src/lac/models.js';
import {escalier,tour} from '../src/lac/escalier-ludolac.js';
import {libreBassin} from '../src/lac/baignade-ludolac.js';
import {profilGlissiere} from '../src/lac/glissiere.js';
import {accesTour,commencerTour,redescendre,departGlisse,avancerTour} from '../src/lac/descente.js';

const url=new URL('../../../lac-de-mon-pere/modeles/ludolac.glb',import.meta.url);
const {buffer,byteOffset,byteLength}=await readFile(url);
const {scene}=await new GLTFLoader().parseAsync(buffer.slice(byteOffset,byteOffset+byteLength),'');
const profil=profilGlissiere(scene.getObjectByName('T_glissiere_vert').geometry);
assert.ok(profil.longueur>58&&profil.longueur<60);
assert.ok(profil.duree>10&&profil.duree<12);
assert.ok(profil.axe(0).y>7.6&&profil.axe(profil.longueur).y<-.18);
assert.equal(profil.points.length,260);
profil.points.slice(1).forEach((q,i)=>assert.ok(q.y<profil.points[i].y));
let d=-1;
for(let i=0;i<=1000;i++){
  const s=profil.distance(i*profil.duree/1000);
  assert.ok(s>d&&s<=profil.longueur);
  d=s;
}

for(const bas of [true,false]){
  const m=model(bas);
  escalier(m,bas);
  const boite=new T.Box3().setFromObject(m.finish('tour'));
  for(const p of [boite.min,boite.max]){
    assert.ok(Math.abs(p.x-tour.x)<3&&Math.abs(p.z-tour.z)<3,'Pièce de la tour hors de son emprise');
    assert.ok(p.y>=-.21&&p.y<=13.08);
  }
}

function trajet(hz,retour,rapide=false){
  const c={x:599.59,z:509.68,heading:68,pitch:-4};
  const n={origine:{...c},temps:0,y:-.07};
  const glisse={profil},camera=new T.PerspectiveCamera();
  assert.equal(accesTour(c,glisse).type,'monter');
  assert.equal(accesTour({x:c.x-2,z:c.z},glisse),undefined);
  camera.position.set(c.x-3,2.1,c.z+1);
  commencerTour(n,c,glisse,camera,0);
  const dt=1/hz,avant=new T.Vector3(),p=new T.Vector3(),cam=new T.Vector3();
  const phases=new Set();
  let fin,apogee=0,sommet=0,vMax=0,vCam=0;
  while(n.temps<60&&!fin){
    phases.add(n.tour.phase);
    if(retour==='milieu'&&n.temps>6&&n.tour.phase==='montee')assert.ok(redescendre(n));
    if(n.tour.phase==='sommet'){
      sommet+=dt;
      if(sommet>=1.91){
        if(retour)assert.ok(redescendre(n));
        else departGlisse(n);
      }
    }
    n.temps+=dt;
    fin=avancerTour(n,c,glisse,camera,0,dt,0,1,rapide);
    if(fin)break;
    p.set(c.x,c.y,c.z);
    assert.ok(Number.isFinite(p.lengthSq()+camera.position.lengthSq()+c.heading));
    apogee=Math.max(apogee,c.y);
    if(n.temps>dt){
      vMax=Math.max(vMax,p.distanceTo(avant)*hz);
      vCam=Math.max(vCam,camera.position.distanceTo(cam)*hz);
    }
    avant.copy(p);cam.copy(camera.position);
  }
  assert.equal(glisse.utilise,false);
  assert.equal(n.tour,null);
  assert.equal(fin,retour?'sol':'bassin');
  if(retour){
    assert.ok(phases.has('retour')&&!phases.has('glisse'));
    assert.ok(Math.hypot(c.x-n.origine.x,c.z-n.origine.z)<.18);
  }else{
    assert.ok(phases.has('depart')&&phases.has('glisse')&&n.impact);
    assert.ok(libreBassin('S',c.x,c.z));
    assert.equal(n.modele,'brasse');
    assert.ok(n.temps-n.impact.t>1.46&&n.temps-n.impact.t<1.72);
  }
  if(retour!=='milieu')assert.ok(Math.abs(apogee-tour.h)<.001);
  return {duree:n.temps,vMax,vCam,x:c.x,z:c.z};
}
for(const retour of [false,'milieu','sommet']){
  const ref=trajet(120,retour);
  for(const hz of [20,30,60,120]){
    const a=trajet(hz,retour);
    assert.ok(Math.abs(a.duree-ref.duree)<.23);
    assert.ok(Math.hypot(a.x-ref.x,a.z-ref.z)<.12);
    const b=trajet(hz,retour,true);
    if(retour!=='milieu')assert.ok(b.duree<a.duree);
    assert.ok(Math.max(a.vMax,b.vMax)<6.65,'Discontinuité du déplacement du joueur');
    assert.ok(a.vCam<11&&b.vCam<18,'Saut de la caméra');
  }
  console.log(retour||'glisse',ref.duree.toFixed(2),'s, 20 à 120 Hz, vitesse normale et accélérée');
}
