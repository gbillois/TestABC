// node tools/controle-chiens.mjs
// La pose et les appuis sont mesurés sur le squelette utilisé en jeu.
import assert from 'node:assert/strict';
import * as T from 'three';
import {chenil, marcherChien, nombreRobes} from '../src/lac/fauna/chien.js';

const sol=(x,z)=>1.4+.064*z+.038*Math.sin(2.4*x)+.021*Math.sin(z*1.71);
for(const low of [false,true]){
  const parc=chenil(low),C=parc.creer(),D=parc.creer();
  const g=C.groupe,b=C.os,V=new T.Vector3(),W=new T.Vector3();
  const dernier=C.pattes.map(()=>({point:new T.Vector3(),appui:false}));
  let poses=0,maxGlisse=0,appuis=0,hauteur=0,triangles=0,rebonds=0;
  assert.equal(g.children.length,1);
  assert.notEqual(C.os[0],D.os[0]);
  for(let robe=0;robe<nombreRobes;robe++){
    const k=.85+.25*robe/(nombreRobes-1);
    parc.habiller(C,robe,k,.2);
    parc.habiller(D,robe,1,0);
    const geo=C.corps.geometry;
    assert.equal(geo,D.corps.geometry);
    triangles=Math.max(triangles,geo.index.count/3);
    const {position,normal,skinIndex,skinWeight}=geo.attributes;
    for(const a of Object.values(geo.attributes)){
      assert.equal(a.count,position.count);assert.ok(a.array.every(Number.isFinite));
    }
    assert.ok(geo.index.array.every(j=>j<normal.count));
    assert.ok(skinIndex.array.every(j=>j<b.length));
    for(let i=0;i<position.count;i++)
      assert.ok(Math.abs(skinWeight.getX(i)+skinWeight.getY(i)-1)<1e-5);
    for(const hz of [20,30,60,120]){
      parc.habiller(C,robe,k,.12*robe);
      let deplacement=0;
      const lever=[0,0,0,0],oscillation=[0,0,0,0];
      for(let f=0;f<=5*hz;f++){
        const temps=f/hz,v=temps>2&&temps<3?0:1.13;
        deplacement+=v/hz;
        const yaw=.18*deplacement;
        g.rotation.y=yaw;
        const x=(1-Math.cos(yaw))/.18,z=Math.sin(yaw)/.18;
        g.position.set(x,sol(x,z),z);
        marcherChien(C,1/hz,temps,2.4,v,sol);
        poses++;
        let n=0;
        for(let j=0;j<C.pattes.length;j++){
          const {i,avant,plante,contact}=C.pattes[j];
          const precedent=dernier[j],ecart=contact.y-sol(contact.x,contact.z);
          if(plante){
            assert.ok(Math.abs(ecart)<1e-5);
            if(f>0&&precedent.appui){
              appuis++;
              maxGlisse=Math.max(maxGlisse,contact.distanceTo(precedent.point));
            }
            n++;
          }
          if(!plante&&precedent.appui&&f>0)rebonds++;
          if(temps>2.8&&temps<3)assert.ok(ecart<.001,'Pied suspendu à l’arrêt');
          precedent.point.copy(contact);precedent.appui=plante;
          lever[j]=Math.max(lever[j],ecart);
          V.subVectors(b[i+1].position,b[i].position);
          W.subVectors(b[i+2].position,b[i+1].position);
          const angle=V.angleTo(W);
          oscillation[j]=Math.max(oscillation[j],angle);
          assert.ok((V.z*W.y-V.y*W.z)*(avant?1:-1)>0,'Pli inversé');
          assert.ok(b[i+3].position.y<b[i+2].position.y,'Jarret sous le pied');
        }
        assert.ok(n>=2,'Suspension au pas');
        if(f%8===0){
          g.updateMatrixWorld(true);
          C.corps.skeleton.update();
          for(let i=0;i<position.count;i+=17){
            C.corps.getVertexPosition(i,V);
            assert.ok(C.corps.boundingSphere.containsPoint(V),'Découpe potentielle');
          }
        }
      }
      assert.ok(lever.every(h=>h>.05)&&oscillation.every(a=>a>.61));
      hauteur=Math.max(hauteur,...lever);
    }
  }
  console.log({low,poses,appuis,rebonds,maxGlisse,hauteur,triangles});
  assert.ok(maxGlisse<.001);
  assert.ok(triangles<(low?5500:9000));
}
