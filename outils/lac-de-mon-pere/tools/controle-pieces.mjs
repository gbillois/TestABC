// node tools/controle-pieces.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {profilDesPieces} from '../src/lac/models.js';
import {passengerCar,van} from '../src/lac/vehicles.js';
import {createOptimist} from '../src/lac/props/optimist.js';
import {createPedalo} from '../src/lac/props/pedalo.js';

for(const fabriquer of [()=>passengerCar(0x513744),()=>van('profilé'),()=>van('capucine'),
  ()=>createOptimist({trolley:true}),()=>createPedalo({detail:false}),()=>createPedalo({pilot:true})]){
  function mesure(low){
    profilDesPieces(low);
    const modele=fabriquer();
    let faces=0;
    const finitions=[];
    modele.traverse(o=>{
      if(!o.isMesh)return;
      const g=o.geometry;
      finitions.push([o.name,o.material.type,o.material.roughness]);
      faces+=(g.index?.count??g.attributes.position.count)/3;
    });
    return {nom:modele.name,faces,finitions,b:new T.Box3().setFromObject(modele,true)};
  }
  const plein=mesure(false),leger=mesure(true);
  assert.deepEqual(plein.finitions,leger.finitions);
  assert.ok(leger.faces<=plein.faces);
  const ecart=Math.max(plein.b.min.distanceTo(leger.b.min),plein.b.max.distanceTo(leger.b.max));
  console.log({nom:plein.nom,plein:plein.faces,leger:leger.faces,ecart});
  assert.ok(ecart<.003);
}
