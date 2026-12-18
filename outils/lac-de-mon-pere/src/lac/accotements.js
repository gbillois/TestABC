// Rue de la maison bleue et aire de camping-cars. La grille IGN (2 m)
// ne représente pas les 16 cm d'une bordure. Prolonger la face supérieure
// côté pelouse uniquement. On ne touche ni au caniveau ni à la chaussée.
import * as T from 'three';
import {profilMaison} from './maison-bleue.js';

export function accotements(data,B,finVoirie,departPassage,low) {
  // Sommets sur les mailles du MNT. On ne subdivise que les cases que
  // traverse une transition sol minéral / pelouse.
  const x0=-811,z0=-292,x1=-705,z1=-180;
  const n=16, res=n/2, w=(x1-x0)*res+1,h=(z1-z0)*res+1;
  const voirie=new Float32Array(w*h).fill(-Infinity);
  const sol=data.groundAt, relief=data.heightAt;
  // Deux plages de triangles, avant les panneaux, bornes, roues, haies,
  // garde-corps et murs. Leurs sommets ne sont pas des points de marche.
  for(let i=0;i<B.pos.length;i+=9) {
    if(i>=finVoirie && i<departPassage)continue;
    const ax=B.pos[i],ay=B.pos[i+1],az=B.pos[i+2];
    const bx=B.pos[i+3],by=B.pos[i+4],bz=B.pos[i+5];
    const cx=B.pos[i+6],cy=B.pos[i+7],cz=B.pos[i+8];
    const i0=Math.max(0,Math.ceil((Math.min(ax,bx,cx)-x0)*res));
    const i1=Math.min(w-1,Math.floor((Math.max(ax,bx,cx)-x0)*res));
    const j0=Math.max(0,Math.ceil((Math.min(az,bz,cz)-z0)*res));
    const j1=Math.min(h-1,Math.floor((Math.max(az,bz,cz)-z0)*res));
    const det=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);
    if(Math.abs(det)<1e-8 || Math.abs((ay-cy)*(bz-cz)-(by-cy)*(az-cz))>.58*Math.abs(det)
      || Math.abs((by-cy)*(ax-cx)-(ay-cy)*(bx-cx))>.58*Math.abs(det))continue;
    for(let b=j0;b<=j1;b++)for(let a=i0;a<=i1;a++){
      const dx=x0+a/res-cx,dz=z0+b/res-cz;
      const u=((bz-cz)*dx+(cx-bx)*dz)/det, v=((cz-az)*dx+(ax-cx)*dz)/det;
      if(u<-.00001||v<-.00001||u+v>1.00001)continue;
      voirie[b*w+a]=Math.max(voirie[b*w+a],cy+u*(ay-cy)+v*(by-cy));
    }
  }
  // Diffusion de la surépaisseur depuis les seuls bords libres, en cm
  // par rapport au relief local. Les deux trottoirs peuvent ainsi avoir
  // un dévers différent de part et d'autre d'une même bande plantée.
  const d=new Uint16Array(w*h).fill(65535), levee=new Float32Array(w*h);
  const voisins=[1,w,-1,-w,1+w,1-w,-1+w,-1-w];
  let front=[];
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
    const k=j*w+i;
    if(!isFinite(voirie[k]))continue;
    d[k]=0;
    if(!voisins.some(o=>!isFinite(voirie[k+o])))continue;
    const x=x0+i/res,z=z0+j/res;
    const marge=Math.min(x-x0,z-z0,x1-x,z1-z);
    const poids=T.MathUtils.smoothstep(marge,1,6);
    // Garder le terrain quelques mm sous le dessus au droit du joint.
    levee[k]=poids*Math.max(0,Math.min(.33,voirie[k]-sol(x,z)-.009));
    front.push(k);
  }
  const tous=[];
  const portee=Math.ceil((low ? 2.45 : 3.35)*res);
  for(let rang=1;rang<=portee;rang++){
    const suivant=[];
    for(const k of front){
      if(k<w+1||k>=d.length-w-1||k%w===0||k%w===w-1)continue;
      for(const o of voisins)if(d[k+o]>rang){
        const a=k+o;
        if(a<w+1||a>=d.length-w-1||a%w===0||a%w===w-1)continue;
        d[a]=rang;
        suivant.push(a);
      }
    }
    for(const k of suivant){
      let somme=0,poids=0;
      for(const o of voisins)if(d[k+o]<rang){
        const f=Math.abs(o)===w||Math.abs(o)===1 ? 1 : .6;
        somme+=levee[k+o]*f;poids+=f;
      }
      levee[k]=poids ? somme/poids : 0;
      tous.push(k);
    }
    front=suivant;
  }
  // Arrondir les crêtes à la rencontre de deux talus. La première
  // rangée de pelouse conserve le niveau mesuré sur la bordure.
  for(let pass=0;pass<8;pass++)for(let i=0;i<tous.length;i++){
    const k=tous[pass%2?i:tous.length-1-i];
    if(d[k]<2)continue;
    levee[k]=.25*(levee[k-1]+levee[k+1]+levee[k-w]+levee[k+w]);
  }
  const mx=(x1-x0)/2,mz=(z1-z0)/2, actives=new Uint8Array(mx*mz);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const k=j*w+i,x=x0+i/res,z=z0+j/res, base=sol(x,z);
    const f=1-T.MathUtils.smoothstep(d[k]/res,.38,portee/res);
    const marge=T.MathUtils.smoothstep(Math.min(x-x0,z-z0,x1-x,z1-z),.12,2.4);
    let delta=levee[k]*f*marge;
    // Au droit d'une face verticale, une diagonale du terrain peut
    // déborder sur le caniveau. Rabattre le sommet intérieur sous la
    // dalle basse, sans changer l'altitude de la bordure ni la pelouse.
    if(delta>0 && d[k]===0){
      for(const o of voisins){
        const bas=voirie[k+o];
        if(isFinite(bas) && bas<voirie[k]-.042) delta=Math.min(delta,Math.max(0,bas-base-.013));
      }
    }
    levee[k]=d[k]===0 ? base+delta : profilMaison(x,z,base+delta);
    if(Math.abs(levee[k]-base)<.0002) continue;
    const a=Math.floor(i/n),b=Math.floor(j/n);
    actives[b*mx+a]=1;
    if(i%n===0)actives[b*mx+a-1]=1;
    if(j%n===0)actives[(b-1)*mx+a]=1;
    if(i%n===0&&j%n===0)actives[(b-1)*mx+a-1]=1;
  }
  function affiner(x,z){
    return x>=x0&&x<x1&&z>=z0&&z<z1&&actives[Math.floor((z-z0)*.5)*mx+Math.floor((x-x0)*.5)]===1;
  }
  // Le pied s'appuie sur le dessus de la bordure jusqu'à la première
  // maille de gazon. Le remblai sous la dalle ne doit pas compter.
  for(let k=0;k<voirie.length;k++) if(d[k])voirie[k]=levee[k];
  function talus(x,z,grille=levee){
    const u=(x-x0)*res,v=(z-z0)*res,i=Math.min(w-2,Math.floor(u)),j=Math.min(h-2,Math.floor(v));
    const a=u-i,b=v-j,k=i+j*w;
    return a+b<=1 ? grille[k]*(1-a-b)+a*grille[k+1]+b*grille[k+w]
      : grille[k+1+w]*(a+b-1)+(1-a)*grille[k+w]+(1-b)*grille[k+1];
  }
  function niveau(x,z){
    if(x<x0||x>=x1||z<z0||z>=z1||(z< -284 && x> -739))return null;
    const k=Math.round((z-z0)*res)*w+Math.round((x-x0)*res);
    if(d[k]===0)return voirie[k];
    // Éviter qu'un massif, le châssis d'un véhicule ou la face du
    // muret détectés par la carte générale ne créent une marche.
    if(d[k]<1.1*res || (x> -766.4 && x< -717 && z> -284 && z< -191)) return talus(x,z,voirie);
    return null;
  }
  data.accotements={n,affiner,talus,niveau};
  data.groundAt=(x,z)=>affiner(x,z)?talus(x,z):sol(x,z);
  data.heightAt=(x,z)=>affiner(x,z)?talus(x,z):relief(x,z);
}
