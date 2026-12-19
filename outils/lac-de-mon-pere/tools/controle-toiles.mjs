// node tools/controle-toiles.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {normalesToile} from '../src/lac/toile.js';

let sommets=0;
for(const [largeur,hauteur] of [[17,26],[10,20],[21,10],[11,16]]){
  const g=new T.PlaneGeometry(1,1,largeur,hauteur);
  const {position:p,normal,uv}=g.attributes;
  for(let pas=0;pas<128;pas++){
    const t=pas*.16;
    for(let i=0;i<p.count;i++){
      const u=uv.getX(i),v=uv.getY(i);
      // Inclure des plis inversés et des triangles d'aire nulle.
      const k=pas%21===0||v===1?0:1;
      p.setXYZ(i,k*(1-v)*u,3*v,k*(.12*u*Math.sin(13*u+2*v-t)+.3*t*v));
    }
    g.computeVertexNormals();
    const reference=normal.array.slice();
    normalesToile(g);
    assert.deepEqual(normal.array,reference);
    sommets+=p.count;
  }
}
console.log(sommets, 'normales de toile identiques à celles de Three.js');
