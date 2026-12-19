// Les places sont relevées sur la BD ORTHO. Occupation partielle et
// teintes indicatives. L'angle, en radians, est compté depuis l'est.
import * as T from 'three';
import {voituresStade} from './aires-stade.js';
import {passengerCar} from './vehicles.js';

const parkings = [
  voituresStade,
  [[-486.14,294.32,1.56,0],[-480.12,314.07,3.15,5],[-488.54,349.77,1.09,2],
   [-481.81,350.13,-2.14,4],[-478.88,349.9,1.06,0]],
  [[-420.06,300.86,1.59,0],[-416.91,304.62,3.06,1],[-417.55,329.56,1.58,4]],
  [[-337.28,328.02,-.58,2],[-334.31,337.44,2.52,0],[-333.86,342.13,-.39,4]],
  [[-222.13,309.15,2.984,2],[-222.41,311.92,3.08,0],[-222.44,316.82,-.19,3],
   [-214.62,324.41,-2.067,0],[-209.61,320.27,1.05,4],[-204.81,316.34,-2.106,3],
   [-202.43,314.44,1.069,2],[-194.38,293.93,1.345,1]],
  [[-266.37,387.78,.55,1],[-263.16,383.18,-2.52,4],[-248.85,367.98,.77,0],
   [-237.88,359.08,-2.19,0],[-235.08,356.82,.94,1],[-230.54,353.17,-2.16,2]],
];
const teintes=[0xe6e5dc,0xc0c1be,0x7d2827,0x343542,0x424e5b,0xb6a277];

export function stationnement(data) {
  const group = new T.Group(), obstacles=[], lots=[];
  group.name = 'stationnement-sud';
  const base = passengerCar(0xffffff);
  const sol=data.groundAt;
  // Une carrosserie partagée par tous les lots. Découper par parking
  // pour que le frustum et la carte des ombres restent locaux.
  for(const emplacements of parkings) {
    const places=emplacements.map(([x,z,a,teinte],j)=>{
      const c=Math.cos(a),s=Math.sin(a),l=3.831+.204*((j+teinte)%4);
      const h=(u,v)=>sol(x+u*c-v*s,z+u*s+v*c);
      const y=(h(1.33,.79)+h(-1.33,.79)+h(1.33,-.79)+h(-1.33,-.79))/4;
      const o=new T.Object3D();
      o.rotation.set(-Math.atan((h(0,.79)-h(0,-.79))/1.58),-a,Math.atan((h(1.33,0)-h(-1.33,0))/2.66),'YXZ');
      o.position.set(x,y+.005,z);
      o.scale.set(l/4.28,.985+.022*(j%3),1);
      o.updateMatrix();
      const f=l/4.28,{rear,front,w,axes}=base.userData.appuis;
      (data.sousCaisses??=[]).push({x,z,angle:a,rear:rear*f,front:front*f,w,axes:axes.map(x=>x*f)});
      // Carrosserie puis habitacle. Inutile de dupliquer les triangles
      // des jantes, poignées et feux dans l'index de chaque emplacement.
      data.contacts?.boite(o.matrix,[0,.586,0],[4.28,.866,1.79],'voiture');
      data.contacts?.boite(o.matrix,[-.18,1.225,0],[2.46,.536,1.534],'voiture');
      obstacles.push({x,z,c,s,demi:l/2+.11});
      return {pose:o.matrix, couleur:new T.Color(teintes[teinte]),modele:base.userData};
    });
    const proche=[];
    for(const piece of base.children) {
      const lot=new T.InstancedMesh(piece.geometry,piece.material,places.length);
      if(piece.name==='body')lot.name='carrosseries-sud';
      places.forEach(({pose,couleur},i)=>{
        lot.setMatrixAt(i,pose);
        if(piece.name==='body')lot.setColorAt(i,couleur);
      });
      lot.castShadow=lot.receiveShadow=true;
      group.add(lot);
      proche.push(lot);
    }
    lots.push({group,places,proche});
  }

  // Traits courts, projetés sur le terrain tous les 25 cm. Une seule
  // géométrie pour les lignes des emplacements et les passages piétons.
  const sommets=[], indices=[];
  function ligne(x,z,az,longueur,largeur=.092) {
    const n=Math.ceil(longueur/.25), c=Math.cos(az), s=Math.sin(az);
    for(let i=0;i<=n;i++) {
      const u=(i/n-.5)*longueur, k=sommets.length/3;
      for(const v of [-largeur/2,largeur/2]) {
        const X=x+u*c-v*s,Z=z+u*s+v*c;
        sommets.push(X,sol(X,Z)+.012,Z);
      }
      if(i)indices.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  for(let i=0;i<6;i++)ligne(-490.22+i*3.012,349.38,1.079,4.876);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(sommets,3));
  g.setIndex(indices);g.computeVertexNormals();
  const panneaux=new T.Mesh(g,new T.MeshStandardMaterial({color:0xd9d8d1,roughness:.93,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
  panneaux.name='marquages-sud';
  panneaux.receiveShadow=true;
  group.add(panneaux);
  function bloque(x,z) {
    if(z<164||z>394||x< -798||x> -168)return false;
    return obstacles.some(p=>Math.abs((x-p.x)*p.c+(z-p.z)*p.s)<p.demi &&
                           Math.abs((x-p.x)*p.s-(z-p.z)*p.c)<(p.largeur??1.02));
  }
  function fourgon(o){
    const {x,z}=o.position,a=-o.rotation.y;
    const {rear,front,w}=o.userData.appuis;
    o.updateMatrix();
    obstacles.push({x,z,c:Math.cos(a),s:Math.sin(a),demi:Math.max(-rear,front),largeur:w+.03});
    data.contacts.boite(o.matrix,[(front+rear)/2,1.39,0],[front-rear,2.6,2*w],'camping-car');
  }
  return {group,bloque,fourgon,lots};
}
