// Emprise commune aux mailles de 8 et de 12 m des environs du lac.
// Axes relevés sur © contributeurs OpenStreetMap (ODbL), BD ORTHO IGN
// et deux grilles de LiDAR HD produites par tools/motte.py.
import traces from './motte-traces.json' with {type:'json'};
import {distanceContour} from './contour.js';
export {traces};

export const PARVIS=377.70-215.70;
export const ouest=2514,nord=380,cote=288;
const {floor,min,max,abs}=Math;
const fondu=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
export function estRelais(b){
  return b.r?.length && b.r.every(([x,z])=>x>2697&&x<2707&&z>494&&z<504);
}
export function surMotte(x,z){
  return x>=ouest&&x<=ouest+cote&&z>=nord&&z<=nord+cote;
}

function interp(tab,n,x,z){
  const i=min(floor(x),n-2),j=min(floor(z),n-2);
  const a=i+n*j,u=x-i,v=z-j;
  return u+v<=1?tab[a]+(tab[a+1]-tab[a])*u+(tab[a+n]-tab[a])*v:
    tab[a+n+1]+(tab[a+n]-tab[a+n+1])*(1-u)+(tab[a+1]-tab[a+n+1])*(1-v);
}

export function lireMotte(buffer,g){
  let k=0;
  const bytes=new DataView(buffer);
  function grille(n){
    // Le premier plan utilise une maille de 50 cm. Le pourtour reste
    // à 2 m. Les octets de couverture végétale suivent les altitudes.
    const y=new Float32Array(n*n);
    for(let i=0;i<y.length;i++,k+=2)y[i]=bytes.getInt16(k,true)*.01;
    const sousBois=new Uint8Array(buffer,k,n*n);
    k+=y.length;
    return {y,sousBois,n};
  }
  const flanc=grille(145),sommet=grille(241);
  const arbres=[];
  for(;k<buffer.byteLength;k+=8){
    const x=ouest+.25*bytes.getUint16(k,true),z=nord+.25*bytes.getUint16(k+2,true);
    const h=.01*bytes.getUint16(k+4,true),r=.01*bytes.getUint16(k+6,true);
    arbres.push([x,z,h,r,0]);
  }
  // Les sommets du bord doivent suivre les segments du terrain existant
  // y compris si l'on bascule du profil léger au profil détaillé.
  function raccorder(stride){
    const pas=stride*g.cell;
    for(let j=0;j<145;j++)for(let i=0;i<145;i++){
      const d=min(i,j,144-i,144-j);
      if(d>=7)continue;
      const x=ouest+2*i,z=nord+2*j;
      const gx=(x-g.x0-g.cell*.5)/pas,gz=(z-g.z0-g.cell*.5)/pas;
      const ix=floor(gx),iz=floor(gz),a=(ix+iz*g.w)*stride;
      const u=gx-ix,v=gz-iz,b=a+stride,c=a+stride*g.w,f=c+stride;
      const y=u+v<=1?g.y[a]*(1-u-v)+g.y[b]*u+g.y[c]*v:
        g.y[f]*(u+v-1)+g.y[b]*(1-v)+g.y[c]*(1-u);
      flanc.y[i+j*145]=y+(flanc.y[i+j*145]-y)*fondu(d/7);
    }
  }
  // Le MNT inclut une partie des marches et interpole au-dessus du
  // belvédère en saillie. Rétablir l'assise du gravier au repère de
  // nivellement de la plateforme. Laisser le talus descendre dessous.
  // Le talus continue sous la dalle en porte-à-faux. Sans cette découpe,
  // une paroi d'herbe verticale englobait toute la maçonnerie.
  const contour=traces.parvis.filter((p,i)=>i!==8&&i!==9);
  for(let j=0;j<241;j++)for(let i=0;i<241;i++){
    const a=241*j+i,x=ouest+84+i/2,z=nord+84+j/2;
    const d=min(i,j,240-i,240-j);
    if(d<5){
      const bord=interp(flanc.y,145,42+i*.25,42+j*.25);
      sommet.y[a]=bord+(sommet.y[a]-bord)*fondu(d/5);
    }
    if(abs(x-2659)>20||abs(z-524)>21)continue;
    const parvis=distanceContour(x,z,contour);
    const cible=PARVIS+.038*fondu(-parvis/4);
    const rampe=abs((z-514.2)*.79-(x-2657.6)*.61);
    const acces=x>2646&&x<2660&&z<515?1-fondu((rampe-1.11)/1.08):0;
    sommet.y[a]+=(cible-sommet.y[a])*(1-fondu((parvis-.12)/(1.31+acces*2.35)));
    const dalle=distanceContour(x,z,traces.table);
    if(dalle<1.6){
      const bord=((x-2667.9)*6.2+(z-525)*3.3)/7.023;
      sommet.y[a]-=(1-fondu(dalle/1.53))*fondu((bord-.04)/3.3)*2.68;
    }
    const entree=fondu((3.46-abs(x-2654.9))/1.28)*(1-fondu((z-542.16)/1.52));
    if(entree>0&&z>=540.5)sommet.y[a]+=(153.18-sommet.y[a])*entree;
    // Rez-de-chaussée de la niche sous la voûte, derrière la grille.
    if(abs(x-2654.9)<2.57&&z>=537.5&&z<=540.5)sommet.y[a]=min(sommet.y[a],153.59);
  }
  function hauteur(x,z){
    const u=x-ouest,v=z-nord;
    if(min(u,v,cote-u,cote-v)>=84)return interp(sommet.y,241,(u-84)*2,(v-84)*2);
    return interp(flanc.y,145,u*.5,v*.5);
  }
  return {flanc,sommet,arbres,raccorder,hauteur};
}
