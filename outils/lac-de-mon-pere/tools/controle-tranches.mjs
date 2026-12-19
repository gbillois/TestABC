// node tools/controle-tranches.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {indexCommun,plagesDeDessin} from '../src/lac/tranches.js';

const tuiles=[],mat=new T.MeshBasicMaterial();
const pos=new T.BufferAttribute(new Float32Array(126),3);
for(let i=0;i<14;i++){
  const g=new T.BufferGeometry();
  g.setAttribute('position',pos);
  g.setIndex([3*i,3*i+1,3*i+2]);
  g.boundingBox=new T.Box3();
  g.boundingSphere=new T.Sphere(new T.Vector3(i-7,1,1),2);
  tuiles.push(new T.Mesh(g,mat));
}
const geos=tuiles.map(t=>t.geometry);
indexCommun(geos.slice(0,7));
indexCommun(geos.slice(7));
const vue=plagesDeDessin(),eau=plagesDeDessin();
function image(){
  const indices=[];
  for(const o of tuiles)if(o.visible&&o.layers.mask){
    const g=o.geometry,{start,count}=g.drawRange;
    const points=g.index.array.subarray(start,start+count);
    for(const i of points){
      indices.push(i);
      assert.ok(g.boundingSphere.containsPoint(geos[Math.floor(i/3)].boundingSphere.center));
    }
  }
  return indices;
}
for(let i=0;i<1000;i++){
  for(const [j,t] of tuiles.entries())t.visible=!!(i&(1<<j%10));
  const origine=image();
  vue.preparer(tuiles);
  assert.deepEqual(image(),origine);
  vue.retablir();
  for(const t of tuiles)t.visible=!t.visible;
  const miroir=image();
  eau.preparer(tuiles);
  assert.deepEqual(image(),miroir);
  eau.retablir();
  for(const t of tuiles)t.visible=!t.visible;
  vue.appliquer();
  assert.deepEqual(image(),origine);
  vue.retablir();
  assert.ok(tuiles.every((o,j)=>o.geometry===geos[j]&&o.layers.mask===1));
}
console.log('1 000 doubles vues, mêmes indices, géométries et calques rétablis.');
