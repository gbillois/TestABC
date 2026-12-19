// Conserver la pose et la teinte de chaque objet immobile, mais soumettre
// les pièces de même finition ensemble. Les tests de contact et les rayons
// de la grève utilisent toujours le repère et les sommets de chaque coque.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

function piece(o){
  const m=o.material,g=o.geometry;
  if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.children.length||
      !m?.isMeshStandardMaterial||m.transparent||m.map||m.alphaTest||!m.colorWrite||
      !o.frustumCulled||!o.visible||o.customDepthMaterial||g.isInstancedBufferGeometry||
      g.drawRange.count!==Infinity||Object.keys(g.morphAttributes).length||
      o.onBeforeRender!==T.Object3D.prototype.onBeforeRender)return false;
  return true;
}

export function assembler(racine,nom,originaux,inclus){
  const lots=new Map();
  racine.updateWorldMatrix(true,false);
  const inverse=racine.matrixWorld.clone().invert();
  for(const o of originaux){
    if(!piece(o))continue;
    const g=o.geometry,attributs=Object.keys(g.attributes).map(a=>{
      const v=g.attributes[a];
      return [a,v.itemSize,v.normalized,v.array.constructor.name].join(':');
    });
    const k=[o.material.id,o.layers.mask,o.renderOrder,o.castShadow,o.receiveShadow,!!g.index,...attributs].join('/');
    if(!lots.has(k))lots.set(k,[]);
    lots.get(k).push(o);
  }
  const ajouts=[];
  for(const lot of lots.values()){
    if(lot.length<2)continue;
    const premier=lot[0];
    const poses=lot.map(o=>{
      o.updateWorldMatrix(true,false);
      return new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld);
    });
    // Origine locale pour garder la précision du relief au millimètre.
    const centre=new T.Vector3().setFromMatrixPosition(poses[0]);
    const decaler=new T.Matrix4().makeTranslation(-centre.x,-centre.y,-centre.z);
    const geos=lot.map((o,i)=>o.geometry.clone().applyMatrix4(poses[i].premultiply(decaler)));
    const geo=mergeGeometries(geos);
    const serie=new T.Mesh(geo,premier.material);
    serie.name=nom;
    serie.userData.sansContact=true;
    serie.position.copy(centre);
    serie.layers.mask=premier.layers.mask;
    serie.castShadow=premier.castShadow;
    serie.receiveShadow=premier.receiveShadow;
    serie.renderOrder=premier.renderOrder;
    racine.add(serie);
    serie.updateWorldMatrix(false,false);
    ajouts.push(serie);
    for(const o of lot){
      o.visible=false;
      inclus.add(o);
    }
  }
  return ajouts;
}

export function seriesDuClub(objets,base,rue,ouvrages){
  function serie(racine,nom,expression){
    const fixes=[];
    for(const g of racine.children)if(expression.test(g.name))g.traverseVisible(o=>fixes.push(o));
    const lot=assembler(racine,nom,fixes,ouvrages.inclus);
    if(lot.length)ouvrages.ajouter(nom+' • loin',lot,racine,true);
  }
  // Ni la Louisette, ni les embarcations mobiles, ni les voiles au vent.
  serie(objets,'pédalos sur la grève',/^pedalo\d+$/);
  serie(objets,'dériveurs sur la grève',/^(optimist|paddle-greve)\d+$/);
  serie(objets,'catamaran sur la pelouse',/^catamaran$/);
  serie(base,'parc des catamarans',/^catamaran-parc-\d+$/);
  serie(base,'supports de planches',/^râtelier-paddles$/);
  serie(rue,'stockage du club',/^râtelier-\d+$/);
}
