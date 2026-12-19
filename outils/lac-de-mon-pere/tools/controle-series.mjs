// node tools/controle-series.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {assembler} from '../src/lac/serie.js';

const racine=new T.Group(),mat=new T.MeshStandardMaterial(),inclus=new WeakSet();
racine.position.set(-710,.12,-224);
racine.rotation.y=-.86;
const originaux=[];
function faire(i){
  const g=new T.Group(),o=new T.Mesh(new T.BoxGeometry(.8,.9,1),mat);
  racine.add(g);g.add(o);originaux.push(o);
  g.userData.obstacle=true;
  g.position.set(i*2,.3,i*.16);
  o.scale.set(1,1.1,.72);
  o.position.set(.03,1.1,.253);
  o.rotation.y=i*.145;
  return o;
}
const a=faire(1),b=faire(2),c=faire(3);
faire(4).layers.set(1);
faire(5).receiveShadow=true;
faire(6).material=new T.MeshStandardMaterial({transparent:true});
faire(7).onBeforeRender=()=>{};
faire(8).visible=false;
faire(9).material=new T.MeshStandardMaterial({colorWrite:false});
faire(10).geometry.setDrawRange(3,6);
const lots=assembler(racine,'test',originaux,inclus);
assert.equal(lots.length,1);
const [copie]=lots;
let j=0;
function relever(o,k){
  const g=o.geometry,i=g.index.getX(k);
  return new T.Vector3().fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld);
}
for(const o of originaux){
  assert.ok(o.parent.visible&&o.parent.userData.obstacle);
  if(![a,b,c].includes(o)){assert.ok(!inclus.has(o));continue;}
  assert.ok(inclus.has(o)&&!o.visible);
  for(let i=0;i<o.geometry.index.count;i++){
    assert.ok(relever(o,i).distanceTo(relever(copie,j++))<1e-6);
  }
}
assert.equal(j,copie.geometry.index.count);
console.log({dessins:lots.length,triangles:j/3});
