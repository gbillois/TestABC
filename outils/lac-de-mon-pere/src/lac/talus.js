// Le relevé de terrain est acquis lac abaissé. Le masque du plan
// d'eau à 2 m laissait des créneaux d'une maille sur les hautes
// berges obliques. Construire le profil selon la normale au contour
// BD TOPO, avec le niveau réel de la crête et le fond déjà modélisé.
import {TOUR,largeur} from './chemin.js';
import {distanceContour} from './contour.js';

function rampe(x,a,b){
  const u=Math.max(0,Math.min(1,(x-a)/(b-a)));
  return u*u*(3-2*u);
}

function degagement(x,z,cell){
  let libre=6;
  for(let k=0,i=TOUR.length-2;k<TOUR.length;i=k,k+=2){
    const u=x-TOUR[i],v=z-TOUR[i+1];
    if(Math.abs(u)>16||Math.abs(v)>16)continue;
    const dx=TOUR[k]-TOUR[i],dz=TOUR[k+1]-TOUR[i+1];
    const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)));
    const demi=.5*((1-t)*largeur[i/2]+t*largeur[k/2]);
    // Un sommet contribue aux quatre cases voisines. Projeter ce carré
    // sur la normale au chemin, y compris dans les virages en diagonale.
    const vx=u-t*dx,vz=v-t*dz,d=Math.hypot(vx,vz);
    const portee=cell*(Math.abs(vx)+Math.abs(vz))/(d||1);
    libre=Math.min(libre,d-demi-portee);
  }
  return libre;
}

// Les fermetures du barrage et de la plage, les cales, les pontons,
// les berges basses du Breuil et le jardin ont leur propre profil.
function naturel(x,z){
  const nord=rampe(-z,342,392)*rampe(x,-727,-683);
  const sud=rampe(z,152,209)*rampe(x,-729,-630)*(1-rampe(x,619,669));
  return Math.max(nord,sud*rampe(Math.abs(x+116),28,48));
}

export function profilerTalus(g,contour,lire){
  const bande=new Map(),dmax=6.6;
  const {w,h,cell,x0,z0}=g;
  for(let k=1;k<contour.length;k++){
    const [xa,za]=contour[k-1],[xb,zb]=contour[k];
    const dx=xb-xa,dz=zb-za,L=Math.hypot(dx,dz);
    if(!L)continue;
    const i0=Math.max(0,Math.floor((Math.min(xa,xb)-x0-dmax)/cell));
    const i1=Math.min(w,Math.ceil((Math.max(xa,xb)-x0+dmax)/cell));
    const j0=Math.max(0,Math.floor((Math.min(za,zb)-z0-dmax)/cell));
    const j1=Math.min(h,Math.ceil((Math.max(za,zb)-z0+dmax)/cell));
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){
      const x=x0+(i+.5)*cell,z=z0+(j+.5)*cell;
      const t=Math.max(0,Math.min(1,((x-xa)*dx+(z-za)*dz)/(L*L)));
      const a=xa+t*dx,b=za+t*dz;
      const d2=(x-a)**2+(z-b)**2,n=j*w+i;
      if(d2>dmax*dmax||d2>=bande.get(n)?.d2)continue;
      bande.set(n,{x,z,a,b,d2,nx:-dz/L,nz:dx/L,bout:t===0||t===1});
    }
  }
  const valeurs=g.y.slice();
  const ancien={...g,y:valeurs};
  for(const [k,q] of bande){
    const {x,z,a,b,nx,nz,bout}=q;
    let force=naturel(x,z);
    if(!force){bande.delete(k);continue;}
    const d=bout?distanceContour(x,z,contour):(x-a)*nx+(z-b)*nz;
    // Le même profil régit les cailloux, l'implantation des plantes
    // et la marche. Fondre sur la carte régulière aux deux limites.
    const influence=force*(1-rampe(Math.abs(d),3.7,dmax));
    bande.set(k,{d,influence});
    if(d< -5||d>5)continue;
    const hauteur=.5*lire(ancien,a+5*nx,b+5*nz)
      +.25*lire(ancien,a+5*nx-1.6*nz,b+5*nz+1.6*nx)
      +.25*lire(ancien,a+5*nx+1.6*nz,b+5*nz-1.6*nx);
    force*=rampe(hauteur,.34,.86)*rampe(degagement(x,z,cell),0,.18);
    if(force<.001)continue;
    // Courbe raccordée à la pente du fond au pied du talus et
    // horizontale au sommet. Ne pas niveler le sentier de promenade.
    const l=Math.max(2.85,Math.min(4.86,2.2+1.31*hauteur));
    const t=Math.max(0,Math.min(1,d/l));
    const pente=Math.min(.258,hauteur*.84/l);
    const y=d<0?pente*d:d*pente*(1-t)*(1-t)+hauteur*t*t*(3-2*t);
    const poids=force*(1-rampe(Math.abs(d),d<0?1.64:l*.77,d<0?4.8:l+.15));
    g.y[k]=valeurs[k]+poids*(y-valeurs[k]);
  }
  g.traitRive=bande;
}
