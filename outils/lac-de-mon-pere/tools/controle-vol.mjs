// node tools/controle-vol.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {volDeMouettes} from '../src/lac/fauna/mouettes.js';
import {smallFlyer,heronFlying,kiteFlying} from '../src/lac/fauna/especes.js';

for(const low of [true,false]){
  let etat=6;
  const {mesh,update}=volDeMouettes(low,()=>((etat=Math.imul(etat,1664525)+1013904223>>>0)/4294967296));
  const {position:p,plume:f,vol:a}=mesh.geometry.attributes;
  const ailes=[[],[]];
  for(let i=0;i<f.count;i++){
    const s=f.getX(i);
    if(!s)continue;
    assert.equal(Math.sign(p.getZ(i)),s);
    ailes[+(s>0)].push(i);
  }
  assert.ok(ailes[0].length===ailes[1].length&&ailes[0].length>100);
  for(const cote of ailes){
    const bouts=cote.map(i=>Math.abs(p.getZ(i)));
    assert.ok(Math.max(...bouts)>.45&&Math.min(...bouts)<.025);
  }
  const m=new T.Matrix4(),v=new T.Vector3(),w=new T.Vector3(),avant=[];
  let minZ=1,maxY=0,minY=1;
  for(let k=0;k<1200;k++){
    update(k/60,5);
    assert.equal(mesh.count,low?6:12);
    for(let i=0;i<mesh.count;i++){
      mesh.getMatrixAt(i,m);
      v.setFromMatrixPosition(m);
      assert.ok(mesh.boundingSphere.radius>v.distanceTo(mesh.boundingSphere.center)+.5);
      if(k){
        w.copy(v).sub(avant[i]).normalize();
        const ex=new T.Vector3().setFromMatrixColumn(m,0);
        assert.ok(w.dot(ex)>.96,'Bec hors du sens du vol');
      }else avant.push(new T.Vector3());
      avant[i].copy(v);
      // Le déploiement latéral de chaque extrémité reste sensible même
      // en plein battement. Vérifier également l'arc vertical.
      const z=.018+.228*a.getX(i)-.003*a.getY(i)+.214*a.getZ(i)+.028*a.getW(i);
      const h=.012+.228*a.getY(i)+.003*a.getX(i)+.214*a.getW(i)-.028*a.getZ(i);
      minZ=Math.min(minZ,z);minY=Math.min(minY,h);maxY=Math.max(maxY,h);
    }
  }
  assert.ok(minZ>.26&&minY<-.24&&maxY>.24);
  update(21,27);assert.equal(mesh.count,low?2:4);
  update(22,-6);assert.ok(!mesh.visible);
  console.log(low?'léger':'élevé',{minZ,minY,maxY,triangles:mesh.geometry.index.count/3});
}

for(const g of [heronFlying(),kiteFlying(),smallFlyer({len:.34,span:.8,body:'#fff',wingCol:'#ddd',under:'#ccc',tailFork:true})]){
  const {position:p,aFlap:f}=g.attributes;
  let gauche=0,droite=0;
  for(let i=0;i<f.count;i++){
    if(!f.getX(i))continue;
    assert.ok(p.getX(i)>-.21,'La queue bat comme une aile');
    if(p.getZ(i)>0)gauche++;else droite++;
  }
  assert.ok(gauche===droite&&gauche>25);
}
