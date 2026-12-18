// Grandes plumes fermées d'un cygne au repos. Deux nappes de couvertures
// courtes, les tertiaires et les plumes du dos glissent les unes sur les
// autres. Chacune est courbée sur la surface du flanc et attachée à sa base.
import * as T from 'three';
import {surfaceAlong, col, mixc} from './sdf.js';

// Deux témoins sur la trace, à inerties différentes. Distances en mètres
// dans le repère du corps (axes du monde). Pas de saut de cap au repos
// ni de grands nombres à soustraire pour les petites rides à l'écran.
export function remousCygne(b,dx,dz,dt){
  if(!b.remous){
    const vx=b.vitesse*Math.cos(b.a),vz=b.vitesse*Math.sin(b.a);
    b.remous=new T.Vector4(vx*1.45,vz*1.45,vx*4.25,vz*4.25);
    return;
  }
  const p=b.remous,u=-Math.expm1(-dt/1.45),v=-Math.expm1(-dt/4.25);
  p.set((1-u)*p.x+(1-.5*u)*dx,(1-u)*p.y+(1-.5*u)*dz,
        (1-v)*p.z+(1-.5*v)*dx,(1-v)*p.w+(1-.5*v)*dz);
}

export function ailesCygne(B,corps,proche) {
  // Profil polaire dans une section verticale du thorax. Le rééchantillonnage
  // commun évite des milliers de marches de distance dans le champ du corps.
  const L=proche?58:27,H=proche?29:11;
  const profil=new Float32Array((L+1)*(H+1));
  const axe=.109, debut=.265, fin=-.435, bas=-.37, angle=2.14;
  for(let i=0;i<=L;i++)for(let j=0;j<=H;j++){
    const x=debut+(fin-debut)*i/L, a=bas+angle*j/H;
    const [,y,z]=surfaceAlong(corps,[x,axe,0],[0,Math.sin(a),Math.cos(a)]);
    profil[i*(H+1)+j]=Math.hypot(y-axe,z);
  }
  function rayon(x,a) {
    const u=T.MathUtils.clamp((x-debut)/(fin-debut),0,.999999)*L;
    const v=T.MathUtils.clamp((a-bas)/angle,0,.999999)*H;
    const i=Math.floor(u),j=Math.floor(v),k=i*(H+1)+j;
    const l=T.MathUtils.lerp;
    return l(l(profil[k],profil[k+1],v-j),l(profil[k+H+1],profil[k+H+2],v-j),u-i);
  }
  const plumes = [
    // naissance, extrémité, angle initial, pas, largeur, flèche, nombre
    [.03,-.395,.31,.162,.133,.037,8],
    [.131,-.257,.169,.138,.119,.022,10],
    [.187,-.129,.048,.123,.114,.011,11],
    [.191,-.016,.482,.149,.132,.007,7],
  ];
  const blanc=col('#fffef9'),ivoire=col('#d9d4c9');
  for(const cote of [-1,1]) for(let rang=0;rang<(proche?4:1);rang++) {
    const [x0,x1,a0,intervalle,l,h,n]=plumes[rang];
    for(let k=0;k<n;k++){
      const av=k/(n-1), q=.5+.5*Math.sin(k*17+rang*4+cote);
      const longueur=x1-x0+.028*Math.sin(av*5.5)+.013*q;
      const segments=proche?11:5, bandes=proche?6:2;
      const pos=[], hauteur=[], ind=[];
      for(let i=0;i<=segments;i++){
        const t=i/segments;
        const x=x0+t*longueur+.027*Math.sin(av*3.1)-.012*q;
        const a=a0+intervalle*k+(.345-.39*av)*t-.088*Math.sin(Math.PI*t);
        const largeur=l*(.94+.08*q)*Math.pow(.001+Math.sin(Math.PI*t),.41);
        for(let j=0;j<=bandes;j++){
          const v=2*j/bandes-1,theta=a+largeur*v;
          const bosse=1-v*v, fin=t*t;
          const arc=.0027*bosse+.0021*v+.0015*Math.sin(t*7.7+av*18.);
          const r=rayon(x,theta)+arc-.0047+.0031*rang + fin*h*(.66+.26*q) + .0021*t;
          pos.push(x,axe+r*Math.sin(theta)+fin*h*.45,cote*r*Math.cos(theta));
          hauteur.push([t,v]);
          if(!i||!j)continue;
          const d=i*(bandes+1)+j, b=d-bandes-1;
          if(cote>0)ind.push(b-1,b,d,b-1,d,d-1);
          else ind.push(b-1,d,b,b-1,d-1,d);
        }
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setIndex(ind);
      g.computeVertexNormals();
      B.pushGeo(g,(x,y,z,n,[t,v])=>{
        const bord=Math.abs(v)**3;
        const nervure=(1-Math.min(1,Math.abs(v)*4))*(1-t*t);
        const couleur=mixc(blanc,ivoire,.28*bord+.165*nervure+.19*q);
        // Le signe réserve l'animation de ces plumes, les oiseaux en vol
        // gardent leurs propres attributs. La pointe est la plus mobile.
        return {c:couleur,ao:.968-.073*bord+.009*rang,f:[.235,0,.067,0],
          rig:[0,-t*t*(1-.18*rang)],dens:63};
      },i=>hauteur[i]);
      g.dispose();
    }
  }
}
