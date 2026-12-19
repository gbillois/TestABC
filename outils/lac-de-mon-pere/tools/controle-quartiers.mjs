// node tools/controle-quartiers.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {cadrerTuiles,parSecteurs,secteursFixes} from '../src/lac/champ.js';
import {relierIlots} from '../src/lac/tranches.js';

const scene=new T.Scene(),soleil=new T.DirectionalLight(),sol=new T.Group();
const vue=new T.PerspectiveCamera(54,16/9,.2,900),reflet=vue.clone();
const mat=new T.MeshStandardMaterial({vertexColors:true});
const ilots=[];
for(let i=-6;i<=6;i++){
  const g=new T.BoxGeometry(7,5,8).translate(i*14,2,-30);
  const c=new Uint8Array(g.attributes.position.count*3).fill(96+i*5);
  g.setAttribute('color',new T.BufferAttribute(c,3,true));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  ilots.push(new T.Mesh(g,mat));
}
function attributs(lots){
  const triangles=[];
  for(const o of lots){
    if(!o.visible||!(o.layers.mask&1))continue;
    const g=o.geometry,{start,count}=g.drawRange;
    const {position,normal,color}=g.attributes;
    for(const i of g.index.array.subarray(start,start+count)){
      triangles.push(position.getX(i),position.getY(i),position.getZ(i),
        normal.getX(i),normal.getY(i),normal.getZ(i),color.getX(i));
    }
  }
  return triangles;
}
const origine=attributs(ilots);
relierIlots(ilots.map(o=>o.geometry));
secteursFixes(ilots);
assert.deepEqual(attributs(ilots),origine);
const seuls=ilots.map(o=>o.geometry);
const source=new T.Mesh(new T.BoxGeometry(24,7,23).translate(1,1,-11),mat);
const decoupe=parSecteurs(source,9);
assert.ok(decoupe.children.length>=4);
assert.equal(decoupe.children.reduce((n,o)=>n+o.geometry.index.count,0),source.geometry.index.count);
scene.add(...ilots,decoupe,sol);
cadrerTuiles(scene,sol,vue,reflet,soleil);
let dessins=0,demandes=0;
function reference(cam){
  const frustum=new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
  const visibles=ilots.filter(o=>soleil.castShadow||frustum.intersectsBox(o.geometry.boundingBox));
  demandes+=visibles.length;
  return attributs(visibles);
}
function verifier(t){
  assert.deepEqual(attributs(ilots),t);
  dessins+=ilots.filter(o=>o.visible&&(o.layers.mask&1)).length;
}
for(let i=0;i<220;i++){
  const a=1.6*Math.sin(i*.091);
  vue.rotation.y=a;
  reflet.rotation.y=-a;
  vue.updateMatrixWorld();reflet.updateMatrixWorld();
  soleil.castShadow=i%5===0;
  const v=reference(vue),r=reference(reflet);
  scene.onBeforeRender(null,scene,vue);
  verifier(v);
  scene.onBeforeRender(null,scene,reflet);
  verifier(r);
  scene.onAfterRender(null,scene,reflet);
  assert.deepEqual(attributs(ilots),v);
  scene.onAfterRender(null,scene,vue);
  assert.ok(ilots.every((o,j)=>o.geometry===seuls[j]&&o.visible&&o.layers.mask===1));
}
assert.ok(dessins<demandes*.65);
console.log({dessins,demandes});
