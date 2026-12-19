// Ombre de contact sur le relief lui-même, au droit du nu des murs.
// Une carte de proximité partagée par le terrain et le dallage de la
// piscine. Les retours de murs se rejoignent sans additionner les ombres.
import * as T from 'three';
import {BATIMENTS} from './ludolac-modele.js';
import {BATIMENTS_PLAGE} from './sols-plage-data.js';
import {assisesBase} from './basevoile.js';
import {monde,fin} from './maison-bleue.js';
import {appentis} from './fond-jardin.js';

const W=3584,H=3200;
// x, z, largeur, profondeur en mètres, déf. en px/m, coin dans l'atlas
const zones=[
  [-866,-412,256,264,7,0,0],
  [524,361,448,324,4,1792,0],
  // Trois découpes à 8-12 px/m dans les vides de l'atlas existant.
  // Les petites pierres de l'anse ont un contact lisible même sans
  // ombres projetées. Aucune texture ou passe de rendu supplémentaire.
  [71,-551,148,45,12,1792,1300],
  [212,-550,110,78,12,2250,1852],
  [316,-491,40,47,8,2250,2794],
  [-1220,-730,2560,1536,.875,0,1848]
];
const decimale=x=>x.toFixed(7);
export const ombrePiedGLSL=/* glsl */`
  uniform sampler2D assises;
  float ombrePied(vec2 p){
    vec2 uv=vec2(0.);
    vec2 q;
    ${zones.map(([x,z,l,h,e,i,j])=>`
      q=p-vec2(${x}.,${z}.);
      if(q.x>2.&&q.y>2.&&q.x<${l-2}.&&q.y<${h-2}.)uv=(q*${decimale(e)}+vec2(${i}.,${j}.))/vec2(${W}.,${H}.);
      else `).join('')}return 0.;
    return texture2D(assises,uv).r;
  }
`;

function emprises(data){
  const cadre=(u0,v0,u1,v1)=>[monde(u0,v0),monde(u1,v0),monde(u1,v1),monde(u0,v1)];
  const maison=[cadre(-3.6,-4.2,7,4.2),cadre(-7,-2.746,-3.6,4.2),cadre(4.15,-5.58,fin,-4.2)];
  for(const {u,largeur:l,saillie:d} of appentis)
    maison.push(cadre(u-l/2-.06,-4.305-d,u+l/2+.06,-4.2));
  return [...data.assises,...maison,...assisesBase,...Object.values(BATIMENTS),...Object.values(BATIMENTS_PLAGE)];
}

export function carteAssises(data,low,galets=[]){
  const e=low?.5:1,w=W*e,h=H*e;
  const pixels=new Uint8Array(w*h);
  const murs=emprises(data);
  const lobes=new Uint8Array(512);
  for(let i=0;i<lobes.length;i++){
    const d=i*1.6/lobes.length;
    lobes[i]=Math.round(255*(.539*Math.exp(-d*5.79)+.461*Math.exp(-d*1.378))*(1-d*.625));
  }
  for(const [x0,z0,L,P,k,X,Z] of zones){
    const pas=k*e;
    // Le coût reste proportionnel au périmètre des façades, y compris
    // pour les longs murs en biais du club et de l'anse.
    function trait(x,z,a,b,rayon=0){
      const dx=a-x,dz=b-z,d2=dx*dx+dz*dz;
      const mobilier=rayon>0;
      const m=mobilier?.76:1.6;
      if(Math.max(x,a)<x0-m||Math.min(x,a)>x0+L+m||
        Math.max(z,b)<z0-m||Math.min(z,b)>z0+P+m)return;
      if(d2>81){
        trait(x,z,(a+x)/2,(b+z)/2);
        trait((a+x)/2,(b+z)/2,a,b);
        return;
      }
      const c0=Math.max(0,Math.floor((Math.min(x,a)-m-x0)*pas));
      const c1=Math.min(L*pas,Math.ceil((Math.max(x,a)+m-x0)*pas));
      const l0=Math.max(0,Math.floor((Math.min(z,b)-m-z0)*pas));
      const l1=Math.min(P*pas,Math.ceil((Math.max(z,b)+m-z0)*pas));
      for(let j=l0;j<l1;j++){
        let n=(Z*e+j)*w+X*e+c0;
        const v=z0+(j+.5)/pas-z;
        for(let i=c0;i<c1;i++,n++){
          const u=x0+(i+.5)/pas-x;
          const t=d2?Math.min(1,Math.max(0,(dx*u+dz*v)/d2)):0;
          let d=Math.sqrt((u-dx*t)**2+(v-dz*t)**2);
          if(mobilier)d=(d-rayon)*3.11;
          if(d>=1.6)continue;
          const opacite=lobes[Math.max(0,Math.floor(d*320))];
          if(opacite>pixels[n])pixels[n]=opacite;
        }
      }
    }
    for(const ring of murs){
      const [x,z]=ring[0];
      if(x<x0-185||x>x0+L+185||z<z0-185||z>z0+P+185)continue;
      for(let i=0;i<ring.length;i++){
        const [u,v]=ring[i],[a,b]=ring[(i+1)%ring.length];
        if(u!==a||v!==b)trait(u,v,a,b);
      }
    }
    // Ombre plus large sous le châssis, concentrée au contact des quatre
    // pneus. Les capots restent libres, même à la résolution de l'atlas bas.
    for(const {x,z,angle,rear,front,w:demi,axes} of data.sousCaisses??[]){
      const c=Math.cos(angle),s=Math.sin(angle);
      const ix=(x-x0)*pas,iz=(z-z0)*pas,r=Math.ceil(4.7*pas);
      for(let j=Math.max(0,Math.floor(iz-r));j<Math.min(P*pas,iz+r);j++)
        for(let i=Math.max(0,Math.floor(ix-r));i<Math.min(L*pas,ix+r);i++){
          const dx=(i+.5-ix)/pas,dz=(j+.5-iz)/pas;
          const u=c*dx+s*dz, v=Math.abs(-s*dx+c*dz);
          const d=Math.hypot(Math.max(0,rear+.48-u,u-front+.48),Math.max(v-demi+.49,0));
          const roue=Math.min(Math.abs(u-axes[0]),Math.abs(u-axes[1]));
          const t=155*Math.exp(-2.39*d*d)+189*Math.exp(-15*(roue*roue+(v-demi+.12)**2));
          const k=(j+Z*e)*w+i+X*e;
          pixels[k]=Math.max(pixels[k],Math.min(255,Math.round(t)));
        }
    }
    for(const [x,z,r] of data.piedsMobilier)trait(x,z,x,z,r);
    if(k>=8)for(const [x,z,r] of galets)trait(x,z,x,z,r);
  }
  const tex=new T.DataTexture(pixels,w,h,T.RedFormat);
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
  tex.anisotropy=4;tex.generateMipmaps=true;tex.needsUpdate=true;
  return tex;
}
