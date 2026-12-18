// Le plateau du vélo sert également à la Rosalie. Son rayon de 95 mm
// donne 47 dents au pas de 12,7 mm. Le pignon de 24 dents entraîne
// directement le train arrière, sans faire dériver la phase des maillons.
import * as T from 'three';
import {model} from './models.js';

const plateau=.095, pignon=plateau*24/47, axe=-.06;
const tour=2*Math.PI;
export const developpement=tour*.26*plateau/pignon;

function maillon(pas) {
  const m=model();
  for(const s of [-1,1]){
    m.box([s*.0047,0,0],[.0024,.008,pas*1.1],0x383c3b,'trim');
    m.box([s*.0062,0,pas],[.0021,.008,pas*1.07],0x545754,'trim');
    m.cylinder([-.008,0,pas*s*.5],[.008,0,pas*s*.5],.0036,0xb9b6aa,'trim',6);
  }
  return m.finish('paire de maillons').children[0];
}

// Deux tangentes communes extérieures et deux arcs. Les centres des
// rouleaux suivent les cercles primitifs, y compris au retour inférieur.
export function transmission(f,arriere){
  const g=new T.Group();
  g.name='Transmission';
  const h=f.BB.y,z=f.BB.z,y=.26;
  const dy=y-h,dz=arriere-z;
  const d=Math.hypot(dy,dz),a=Math.atan2(dz,dy),b=Math.acos((plateau-pignon)/d);
  const ligne=d*Math.sin(b),depart=a+b,bas=a-b+tour;
  const s1=(tour-2*b)*plateau,s2=s1+ligne,s3=s2+2*b*pignon,L=s3+ligne;
  const n=Math.round(L/(2*tour*plateau/47)),pas=L/(2*n);
  const motif=maillon(pas);
  const chaine=new T.InstancedMesh(motif.geometry,motif.material,n);
  chaine.name='Chaîne à rouleaux';
  chaine.instanceMatrix.setUsage(T.DynamicDrawUsage);
  chaine.boundingSphere=new T.Sphere(new T.Vector3(axe,y,(arriere+z)*.5),d*.5+plateau+.04);
  g.add(chaine);

  const m=model();
  m.cylinder([-.023,0,0],[.023,0,0],.033,0x64645b,'trim',20);
  m.cylinder([-.004,0,0],[.004,0,0],pignon-.004,0x88877b,'trim',24);
  for(let i=0;i<24;i++){
    const angle=tour*i/24;
    m.box([0,pignon*Math.cos(angle),pignon*Math.sin(angle)],
      [.004,.01,.004],0x5c5b55,'trim',0,[angle,0,0]);
  }
  const moyeu=m.finish('Pignon sur essieu');
  moyeu.position.set(axe,y,arriere);
  g.add(moyeu);

  const matrice=new T.Matrix4();
  function tourner(phi) {
    // Répétition par paires (plaque intérieure, plaque extérieure).
    // Garder l'angle continu, y compris quand on recule.
    const avance=(phi*plateau%(pas*2)+pas*2)%(pas*2);
    moyeu.rotation.x=phi*plateau/pignon;
    for(let i=0;i<n;i++){
      const s=i*pas*2+avance;
      let angle,H,Z;
      if(s<s1){
        angle=depart+s/plateau;
        H=h+plateau*Math.cos(angle);Z=z+plateau*Math.sin(angle);
      }else if(s<s2){
        angle=bas;
        H=h+plateau*Math.cos(angle)-(s-s1)*Math.sin(angle);
        Z=z+plateau*Math.sin(angle)+(s-s1)*Math.cos(angle);
      }else if(s<s3){
        angle=bas+(s-s2)/pignon;
        H=y+pignon*Math.cos(angle);Z=arriere+pignon*Math.sin(angle);
      }else{
        angle=depart;
        H=y+pignon*Math.cos(angle)-(s-s3)*Math.sin(angle);
        Z=arriere+pignon*Math.sin(angle)+(s-s3)*Math.cos(angle);
      }
      matrice.makeRotationX(angle).setPosition(axe,H,Z);
      chaine.setMatrixAt(i,matrice);
    }
    chaine.instanceMatrix.needsUpdate=true;
  }
  tourner(.59);
  return {g,tourner};
}
