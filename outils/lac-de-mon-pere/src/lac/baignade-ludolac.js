// Coordonnées dans le plan des margelles. Chaque accès comporte un point
// sec et un point dans l'eau, utilisés dans les deux sens.
import {BASSINS} from './ludolac-modele.js';
import {nage,echelles,sousPasserelle} from './circulation-ludolac.js';
import {distanceContour} from './contour.js';
import {profondeurBassin,retraitEau} from './cuves.js';

const {hypot}=Math;
const seuils=echelles.map(([u,v])=>{
  const s=v===0?1:-1;
  return {nom:'N',sec:nage(u,v-1.11*s),eau:nage(u,v+1.24*s)};
});
const sortieGlissiere={nom:'S',sec:[616.28,542.57],eau:[615.65,540.82]};
export function bordBassin(nom,x,z){return distanceContour(x,z,BASSINS[nom]);}

export function libreBassin(nom,x,z,r=.85){
  if(bordBassin(nom,x,z)>-r)return false;
  if(nom==='N')return true;
  if(nom==='S')return (x-610.8)*.363+(z-528.1)*.932>3.1;
  if(nom==='P'){
    if(hypot(x-626.35,z-557.9)<2.97)return false;
    for(const [a,b,r] of jeux)if(hypot(x-a,z-b)<r)return false;
    return true;
  }
  if(hypot(x-597.8,z-523.2)<.84)return false;
  for(const [a,b] of canons)if(hypot(x-a,z-b)<.88)return false;
  return true;
}

// La pataugeoire se traverse à pied, comme un sol ordinaire (camera.js),
// sans bouton. Le fond (39 cm d'eau, plan à 7 cm sous la dalle) se
// rejoint en deux temps : 18 cm jusqu'à 30 cm du bord, le reste entre
// 42 et 70 cm. Tant que le corps (28 cm) touche la margelle (P_bord,
// 1,5 cm au-dessus de la dalle), le seuil de marche (24 cm) la franchit.
const lisse=(x,a,b)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
export const dansPataugeoire=(x,z,m=0)=>x>617.25-m&&x<635.45+m&&z>548.8-m&&z<567+m&&
  bordBassin('P',x,z)<=m;
export function creuxPataugeoire(x,z){
  if(!dansPataugeoire(x,z))return 0;
  const d=-bordBassin('P',x,z),fond=profondeurBassin('P',x,z)+retraitEau;
  return .18*lisse(d,.02,.3)+(fond-.18)*lisse(d,.42,.7);
}
// Champignon (disque rose de 2,75 m au ras de l'eau) et jeux : mêmes
// emprises que pour le baigneur, un peu en deçà des contacts du décor.
export function jeuPataugeoire(x,z,m=.12){
  if(hypot(x-626.35,z-557.9)<2.97-m)return true;
  for(const [a,b,r] of jeux)if(hypot(x-a,z-b)<r-m)return true;
  return false;
}

// Le grand bain se rejoint par les échelles et, plus loin d'elles, par
// la margelle la plus proche, comme le bassin ludique : suivre la
// normale de la portion de rive la plus proche.
export const canons=[[592.3,526],[592.3,529],[595,532]];
export const jeux=[[631.88,556.42,1.18],[626.35,552.17,1.07],[620.63,558.2,1.46],
  [623.49,562.86,1.27],[628.86,563.05,1.05]];
export function passageBassin(x,z,depuis,data,loisirs){
  if(x<586||x>653||z<483||z>571)return;
  let min=depuis==='S'?15:depuis?3.47:2.41,choix;
  function tester({nom,sec,eau}){
    const cible=depuis?sec:eau,local=depuis?eau:sec;
    const d=hypot(x-local[0],z-local[1]);
    if(d>=min||loisirs.occupe(cible[0],cible[1],true))return;
    if(!data.surDalle(...sec)||data.dansBassin(...sec,.38)||data.inBuilding(...sec)||
        sousPasserelle(...sec,.42)||!libreBassin(nom,...eau,.55))return;
    min=d;
    choix={type:depuis?'margelle':'bassin',x:cible[0],z:cible[1],bassin:nom,
      texte:depuis?'Sortir du bassin':'Nager'};
  }
  if(!depuis||depuis==='N')for(const s of seuils)tester(s);
  if(depuis==='S')tester(sortieGlissiere);
  // Une échelle à portée reste prioritaire au grand bain.
  for(const nom of ['N','R']){
    if(depuis&&nom!==depuis||nom==='N'&&(choix||z>512)||nom==='R'&&(z<508||z>538))continue;
    const p=BASSINS[nom];
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [a,b]=p[j],u=p[i][0]-a,v=p[i][1]-b;
      const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));
      const X=a+u*t,Z=b+v*t,r=hypot(x-X,z-Z);
      if(r>min+1.27||r<.01)continue;
      const s=(depuis?-1:1)/r,nx=(x-X)*s,nz=(z-Z)*s;
      tester({nom,sec:[X+nx*.83,Z+nz*.83],eau:[X-nx*1.22,Z-nz*1.22]});
    }
  }
  return choix;
}
