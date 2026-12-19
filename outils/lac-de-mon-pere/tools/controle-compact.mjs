// node tools/controle-compact.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {normalesCompactes} from '../src/lac/compact.js';
import {relierIlots} from '../src/lac/tranches.js';

const g=new T.SphereGeometry(3,256,128);
const normale=g.attributes.normal,p=g.attributes.position,index=g.index;
normalesCompactes(g);
const petite=g.attributes.normal;
assert.equal(petite.array.byteLength*3,normale.array.byteLength);
assert.equal(g.attributes.position,p);
assert.equal(g.index,index);
assert.equal(petite.count,normale.count);
let angle=0;
const a=new T.Vector3(),b=new T.Vector3();
for(let i=0;i<normale.count;i++){
  a.fromBufferAttribute(normale,i);
  b.fromBufferAttribute(petite,i);
  angle=Math.max(angle,a.angleTo(b)*180/Math.PI);
}
assert.ok(angle<.4);
const copie=g.clone();
relierIlots([g,copie]);
const n=copie.attributes.normal;
assert.ok(n.normalized&&n.array instanceof Int8Array&&n.count===petite.count*2);
assert.deepEqual(n.array.subarray(petite.count*4),petite.array);
console.log({sommets:petite.count,angle});
