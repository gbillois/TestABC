// node tools/controle-debords.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {createBuildings} from '../src/lac/buildings.js';

const contour=[[1532,1532],[1540,1526],[1546,1534],[1538,1540]];
const couleur=(x,z,c)=>c.setRGB(.36,.14,.08);
for(const ring of [contour,contour.slice().reverse()]){
  const data={buildings:[{h:5,r:ring}],assises:[],heightAt:()=>0};
  const groupe=await createBuildings(data,couleur);
  const pans=[],a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
  let enduit;
  groupe.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry,{position,facade,color}=g.attributes;
    for(let i=0;i<g.index.count;i+=3){
      const k=g.index.getX(i),type=facade.getZ(k);
      if(type>0){enduit=new T.Vector3().fromBufferAttribute(color,k);continue;}
      assert.equal(type,-1);
      const dessous=new T.Vector3(facade.getX(k),facade.getY(k),facade.getW(k));
      a.fromBufferAttribute(position,k);
      b.fromBufferAttribute(position,g.index.getX(i+1));
      c.fromBufferAttribute(position,g.index.getX(i+2));
      const pan=new T.Triangle(a.clone(),b.clone(),c.clone());
      assert.ok(pan.getNormal(new T.Vector3()).y>.5);
      pans.push({pan,dessous});
    }
  });
  assert.equal(pans.length,ring.length);
  for(const {pan,dessous} of pans){
    assert.ok(dessous.distanceTo(enduit.clone().multiplyScalar(.45))<1e-6);
    // Chaque angle du mur touche le pan malgré le débord de 45 cm.
    const raccords=ring.filter(([x,z])=>{
      const coin=new T.Vector3(x,5,z);
      return pan.closestPointToPoint(coin,new T.Vector3()).distanceTo(coin)<.00025;
    });
    assert.equal(raccords.length,2);
  }
}
console.log('Deux sens de contour, quatre pans, raccords et teintes de sous-face conservés.');
