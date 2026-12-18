// node tools/contacts.mjs — tests physiques sans WebGL
import {strict as assert} from 'node:assert';
import * as T from 'three';
import {creerContacts,ecartJoueur} from '../src/lac/contacts.js';
import {createGate} from '../src/lac/portes.js';

const monde=new T.Group(),m=new T.MeshBasicMaterial();
const c=creerContacts();
const banc=new T.InstancedMesh(new T.BoxGeometry(.012,.49,1.9),m,2);
banc.name='banc';
banc.setMatrixAt(0,new T.Matrix4().makeTranslation(3,.51,0));
banc.setMatrixAt(1,new T.Matrix4().makeTranslation(-3,.51,0));
monde.add(banc);
monde.position.set(1,1,1);
c.decor(monde);
const compte=c.etat().faces;
assert(compte>=16);
c.decor(monde);
assert.equal(c.etat().faces,compte,'réindexation au chargement du GLB');
const proche=(a,b,tol=.001)=>assert(Math.abs(a-b)<tol,a+' ≠ '+b);
const marche=(x,z,dx,dz,y=1,n=39)=>{
  let choc;
  for(let i=0;i<n;i++){
    const q=c.avancer(x,y,z,dx,dz);
    x+=q.x;z+=q.z;choc??=q.objet;
  }
  return {x,z,choc};
};
for(const sens of [-1,1]) {
  const x=marche(1,1,sens*.124,.01);
  proche(x.x,1+sens*(3-.288));proche(x.z,1.39);
  assert.equal(x.choc,'banc');
  assert(!marche(1,1,sens*.124,0,2).choc,'passage en hauteur');
}
c.tronc(0,1,6,.22,6);
proche(marche(0,3,0,.13).z,6-.502);
assert(c.recul(0,2.4,3,0,3.8,7)<.68);
proche(c.recul(1,2.4,1,5,3.8,1),1);
const passager=new T.Group();
passager.name='allongé';
passager.position.set(0,1,12);
passager.rotation.y=Math.PI/2;
monde.add(passager);
c.personne(passager,.28,.66,.66,.37);
c.preparer({x:0,z:10});
proche(marche(.58,9,0,.13).z,12-.562);
assert(!marche(.58,9,0,.13,1.8).choc);
passager.visible=false;
c.preparer({x:0,z:10});
assert(!marche(.58,9,0,.13).choc);
c.boite(new T.Matrix4().makeRotationY(Math.PI/2).setPosition(7,1,0),[0,.6,0],[4.28,.866,1.79],'voiture');
const voiture=marche(7,4,0,-.125);
assert.equal(voiture.choc,'voiture');
proche(voiture.z,2.14+.282);
const porte=createGate({contacts:c},{hinge:[9,7],end:[11,7],y:1,dedans:[10,8],nom:'essai'});
c.preparer({x:10,z:4});
proche(marche(10,4,0,.13).z,7-.326);
for(let i=0;i<70;i++)porte.update(.016,10,6);
c.preparer({x:10,z:4});
assert(!marche(10,4,0,.13).choc);
const velo={mode:'autour',x:0,z:0,fx:0,fz:1,av:.82,ar:-.51,largeur:.338};
proche(ecartJoueur(velo,-1,.3,.2,2,0),-.538);
proche(ecartJoueur(velo,.8,-1,.2,0,2),.262);
proche(ecartJoueur(velo,-1,2,.2,2,0),.642);
console.log('Poteaux, bancs, serviettes, grille, roues et dénivelé vérifiés');
