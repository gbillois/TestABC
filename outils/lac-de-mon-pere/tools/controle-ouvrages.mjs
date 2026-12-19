// node tools/controle-ouvrages.mjs
import assert from 'node:assert/strict';
import * as T from 'three';
import {ouvragesLointains} from '../src/lac/ouvrages-loin.js';
import {seriesDuClub} from '../src/lac/serie.js';

for(const bas of [true,false]){
  const parc=new T.Group(),club=new T.Group(),plage=new T.Group(),objets=new T.Group();
  const mat=new T.MeshStandardMaterial({color:0x736047});
  const originale=new T.BoxGeometry(1,.5,2);
  const sol=new T.Mesh(originale,mat);
  sol.name='petit-pont';
  sol.layers.enable(7);
  parc.add(sol);
  const ouvrages=ouvragesLointains(parc,bas,plage,{places:[]});
  for(let i=0;i<2;i++){
    const g=new T.Group();
    g.name='catamaran-parc-'+i;
    g.userData.obstacle=true;
    const coque=new T.Mesh(originale,mat);
    coque.layers.enable(6);
    coque.position.x=i*2;
    g.add(coque);
    club.add(g);
  }
  seriesDuClub(objets,club,new T.Group(),ouvrages);
  const modele=parc.getObjectByName('parc des catamarans • loin');
  const pont=parc.getObjectByName('passerelle-lointaine');
  const vrai=club.getObjectByName('parc des catamarans');
  assert.ok(ouvrages.inclus.has(vrai)&&modele.userData.sansContact);
  const cam=new T.PerspectiveCamera(54,16/9,.1,6000);
  function aller(z,zoom=1){
    cam.position.z=z;
    cam.zoom=zoom;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    ouvrages.choisir(cam,900,175);
  }
  aller(22);
  assert.ok(!modele.visible&&!pont.visible);
  assert.equal(vrai.layers.mask,65);
  aller(230);
  assert.ok(!modele.visible&&!pont.visible);
  ouvrages.reflet(true);
  assert.ok(modele.visible&&!pont.visible);
  assert.equal(vrai.layers.mask,64);
  ouvrages.reflet(false);
  assert.ok(!modele.visible&&!pont.visible);
  assert.equal(vrai.layers.mask,65);
  aller(1700);
  assert.ok(modele.visible&&pont.visible);
  assert.equal(vrai.layers.mask,64);
  assert.equal(sol.layers.mask,128);
  ouvrages.reflet(true);
  ouvrages.reflet(false);
  assert.ok(modele.visible&&pont.visible);
  aller(1700,9);
  assert.ok(!modele.visible&&!pont.visible);
  assert.equal(sol.layers.mask,129);
  aller(1700);
  club.visible=false;
  aller(1700);
  ouvrages.reflet(true);
  assert.ok(!modele.visible&&pont.visible);
  ouvrages.reflet(false);
  club.visible=true;
  aller(22);
  for(const g of club.children.slice(0,2)){
    assert.ok(g.userData.obstacle&&g.visible);
    assert.equal(g.children[0].geometry,originale);
  }
}
console.log('Deux profils, vues proches, lointaines, zoom, miroir et objets masqués vérifiés.');
