// node tools/controle-arrondis.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {arrondiPeint} from '../src/lac/arrondis.js';

for(const finesse of [1,2]){
  let avant=0,apres=0,erreur=0;
  for(const [l,h,p,r] of [[.35,.04,.14,.012],[1.83,.21,.6,.098],[1.5,.87,2.1,.157],[1,.1,.2,.6]]){
    const a=new RoundedBoxGeometry(l,h,p,finesse,r);
    const b=arrondiPeint([l,h,p],finesse,r);
    assert.equal(a.attributes.position.count,b.index.count);
    avant+=a.attributes.position.count;
    apres+=b.attributes.position.count;
    const u=new T.Vector3(),v=u.clone();
    for(let i=0;i<b.index.count;i++){
      const j=b.index.getX(i);
      u.fromBufferAttribute(a.attributes.position,i);
      v.fromBufferAttribute(b.attributes.position,j);
      erreur=Math.max(erreur,u.distanceTo(v));
      u.fromBufferAttribute(a.attributes.normal,i);
      v.fromBufferAttribute(b.attributes.normal,j);
      assert.ok(u.equals(v));
    }
    b.rotateZ(.43);
  }
  assert.ok(erreur<2e-7&&apres<avant*.33);
  console.log({finesse,avant,apres,erreur});
}
