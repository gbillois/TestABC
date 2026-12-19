// node tools/controle-pans.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {indexerPans} from '../src/lac/pans.js';

// Des murs coplanaires, des dessous de toit, des UV ou motifs disjoints
// et une cassure de normale. Ne perdre aucune couture de ces maillages.
for(const nb of [1,3400]){
  const pos=[],uv=[],n=[],motif=[];
  for(let i=0;i<nb;i++){
    for(let k=0;k<6;k++){
      const ordre=k===0?[0,1,2,0,3,1]:[0,1,2,0,2,3];
      for(const [j,l] of ordre.entries()){
        const x=i+l%2,z=l>>1;
        pos.push(x,k,z);
        uv.push(x,z+(k===1&&j===3?.07:0));
        n.push(0,k===2&&j===4?-1:1,0);
        motif.push(k===3&&j===4?42:k);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setAttribute('motif',new T.Uint8BufferAttribute(motif,1,true));
  const origine=geo.clone();
  indexerPans(geo);
  assert.equal(geo.index.count,origine.attributes.position.count);
  assert.equal(geo.attributes.position.count,nb*30);
  const copie=geo.toNonIndexed();
  for(const [k,v] of Object.entries(origine.attributes)){
    assert.equal(copie.attributes[k].normalized,v.normalized);
    assert.deepEqual(copie.attributes[k].array,v.array);
  }
  console.log({avant:origine.attributes.position.count,apres:geo.attributes.position.count});
}
