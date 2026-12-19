// node tools/controle-ombres.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {creerContactsSol} from '../src/lac/contacts-sol.js';

const groupe=new T.Group(),cam=new T.PerspectiveCamera();
const sol=(x,z)=>1.2+.07*x-.04*z;
const maj=creerContactsSol({groundAt:sol},groupe,8,sol);
const g=groupe.children[0],geo=g.geometry;
const p=new T.Group(),chien=new T.Group();
p.position.set(1,sol(1,1),1);chien.position.set(1,sol(1,2),2);
const pattes=[];
for(const dx of [-.08,.08])for(const dz of [-.23,.23])
  pattes.push({contact:new T.Vector3(1+dx,sol(1+dx,2+dz),2+dz)});
const A={rig:p,yaw:.71,H:{ou:key=>new T.Vector3(key[0]==='L'?.08:-.08,.04,.05)},chien:{groupe:chien,pattes}};
const sorties=[{actif:true,membres:[A]}];
function essai(n,soleil=false){
  maj(cam,soleil,sorties);
  assert.equal(g.visible,n>0);
  if(!n)return;
  assert.equal(geo.drawRange.count,n*6);
  assert.ok(geo.attributes.poids.array[0]>0);
  const a=geo.attributes.position;
  for(let i=0;i<4*n;i++)assert.ok(Math.abs(a.getY(i)-sol(a.getX(i),a.getZ(i))-.011)<1e-5);
}
assert.equal(g.layers.mask,2);
assert.equal(g.material.depthWrite,false);
essai(8);
pattes[1].contact.y+=.16;
essai(7);
chien.visible=false;essai(3);
essai(0,true);
p.visible=false;essai(0);
p.visible=true;cam.position.set(1,3,200);essai(0);
console.log('Contacts sur pente, lever des pattes et retrait hors de vue validés.');
