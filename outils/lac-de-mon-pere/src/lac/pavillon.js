// Pavillon au nord de la maison bleue. L'emprise BD TOPO se rétrécit
// de 1,53 m à mi-longueur. Les deux pignons décalés, la plate-forme
// et la descente du garage se lisent sur les vues de l'avenue.
import * as T from 'three';
import {jardin} from './impasse.js';

const angle=Math.atan2(2.7,12.3), c=Math.cos(angle), s=Math.sin(angle);
export const avenue=(u,v)=>[-768.9+u*c-v*s, -268.5+u*s+v*c];
const local=(x,z)=>[(x+768.9)*c+(z+268.5)*s,(z+268.5)*c-(x+768.9)*s];
export const limitePavillon=[avenue(15.06,-4.18),avenue(14.32,-3.96),avenue(14.32,14.93),
  avenue(13.991,15.28),jardin[0]];
const entree=(u)=>.186+.072*u+.076*T.MathUtils.smoothstep(u,10,14.31);

// Le MNT interpolait une hauteur uniforme sous toute la parcelle.
// L'entrée du garage est plus basse que l'avenue et la terrasse domine
// l'allée, séparée par un soutènement incliné.
export function talusPavillon(x,z,y) {
  if(x< -787||x> -752||z< -278||z> -249) return y;
  const [u,v]=local(x,z);
  if(u< -16||u>14.37||v< -7.5||v>15.5)return y;
  const fondu=(niveau,d)=>T.MathUtils.lerp(y,niveau,1-T.MathUtils.smoothstep(d,0,1));
  const bord=Math.max((-1.4-u)/2.1,(u-12.31)/1.97);
  y=fondu(entree(Math.max(0,u)),Math.max(bord,(-v-.084)/3.6,(v-3.85)/.42));
  const pelouse=2.255-.078*Math.max(0,u-1.6)+.026*(v-7);
  const cote=T.MathUtils.lerp(1.11,pelouse,T.MathUtils.smoothstep(u,-10,0));
  return fondu(cote,Math.max((-13.41-u)/2.4,(u-11.28)/2.98,(4.36-v)/.41,(v-10.83)/4.21));
}

const I=0xf3eee2, toit=0x9d6149, alu=0xedece6, pierre=0xe0ceab, ardoise=0x534e49;
const zinc=0x858280, chene=0x78604c, taupe=0xb3a99b;
const pt=(u,v,h)=>{const [x,z]=avenue(u,v);return new T.Vector3(x,h,z);};

export function pavillon(B,data,cylAxis) {
  const teinte=code=>new T.Color(code);
  const h=(u,v)=>data.groundAt(...avenue(u,v));
  const bloc=(u,v,y,l,d,H,co,pat=0,a=0)=>{
    const [x,z]=avenue(u,v);
    B.box(x,y,z,l,H,d,angle+a,teinte(co),pat);
  };
  const tube=(a,b,r,col=zinc,n=8)=>cylAxis(B,pt(...a),pt(...b),r,teinte(col),0,n);
  const blanc=teinte(I);
  function corps(debut,fin,largeur,egout,fleche) {
    const milieu=largeur/2, toitH=egout+fleche, pente=fleche/milieu;
    const H=v=>toitH-Math.abs(v-milieu)*pente;
    const L=debut-(debut < -10 ? .32 : 0), R=fin+.341;
    bloc((debut+fin)*.5,milieu,-.28,fin-debut,largeur,egout+.28,I,3);
    for(const u of [debut,fin]){
      const a=pt(u,0,egout),b=pt(u,largeur,egout);
      B.tri(a,b,pt(u,milieu,toitH),blanc,3,[0,0],[largeur,0],[milieu,fleche]);
    }
    for(const e of [-1,1]){
      const bord=milieu+(milieu+.362)*e;
      const p=(u,v,a=.05)=>pt(u,v,H(v)+a);
      const longueur=Math.hypot(milieu+.362,fleche+.362*pente);
      B.quad(p(L,bord),p(R,bord),p(R,milieu),p(L,milieu),teinte(toit),2,
        [[0,0],[R-L,0],[R-L,longueur],[0,longueur]]);
      B.quad(p(L,bord,-.07),p(R,bord,-.07),p(R,milieu,-.07),p(L,milieu,-.07),teinte(chene),4);
      for(const u of [L,R]) {
        B.quad(p(u,milieu,.089),p(u,bord,.089),p(u,bord,-.139),p(u,milieu,-.139),blanc,3);
        for(let i=0;i<4;i++){
          const v=milieu+e*(.75+i*.884);
          bloc(u+(u===L ? .183 : -.183),v,H(v)-.22,.415,.12,.17,chene,4);
        }
      }
      bloc((L+R)/2,bord,H(bord)-.118,R-L,.085,.179,alu,4);
      tube([L,bord+e*.07,H(bord)-.036],[R,bord+e*.07,H(bord)-.036],.061,zinc,12);
      const u=fin-.187,v=bord-e*.302;
      tube([u,bord,H(bord)-.05],[u,v,H(bord)-.39],.047);
      tube([u,v,H(bord)-.39],[u,v,.19],.047);
    }
    tube([L-.071,milieu,toitH+.06],[R+.071,milieu,toitH+.06],.113,toit,12);
    if(debut< -10) {
      // Deux rangées de modules du versant sud, côté partie en retrait.
      for(let j=0;j<2;j++)for(let i=0;i<5;i++){
        const a=-12.24+i*1.019,b=a+.999,v=4.98+j*1.431,w=v+1.414;
        const p=(u,v)=>pt(u,v,H(v)+.157);
        B.quad(p(a,w),p(b,w),p(b,v),p(a,v),teinte(0x282f3e),5,[[0,0],[1,0],[1,1.7],[0,1.7]]);
        for(const u of [a,b])tube([u,v,H(v)+.159],[u,w,H(w)+.159],.012,zinc,5);
      }
    }
  }
  corps(-12.6,-5.985,8.805,5.132,2.63);
  corps(-5.964,0,7.263,5.094,2.548);

  function fenetre(u,v,y,l,direction,volets=true) {
    const p=(t,Y,r,L,H,D,co,pat=0)=>{
      if(direction===1)bloc(u+r,v+t,y+Y,D,L,H,co,pat);
      else bloc(u+t,v+r,y+Y,L,D,H,co,pat);
    };
    p(0,-.074,.039,l+.365,.11,.203,pierre,7);
    p(0,0,.027,l,1.223,.047,0x354858,16);
    for(const t of [-1,1]){
      p((l*.5-.035)*t,0,.052,.074,1.23,.092,alu);
      if(volets)p((l*.755+.025)*t,.043,.039,l*.472,1.133,.063,alu,12);
    }
    p(0,0,.046,.061,1.197,.084,alu);
    for(const Y of [.014,1.057])p(0,Y,.053,l,.084,.093,alu);
    p(0,1.144,.071,l+.146,.164,.173,alu,3);
  }
  for(const v of [1.745,5.421])fenetre(0,v,3.246,1.287,1);
  fenetre(-3.961,7.263,3.18,1.1,0);
  fenetre(-8.114,8.805,3.037,1.38,0);
  fenetre(-11.033,8.805,3.147,.985,0);
  // Porte de garage à quatre hublots, grille du soupirail et seuil.
  bloc(.031,1.86,.19,.075,2.902,2.072,alu,21);
  bloc(.069,1.86,2.256,.203,3.21,.153,taupe,3);
  for(const v of [.394,3.323])bloc(.078,v,.201,.175,.131,2.066,alu);
  for(let i=0;i<4;i++){
    bloc(.082,.843+i*.664,1.929,.04,.465,.212,zinc);
    bloc(.106,.843+i*.664,1.958,.014,.387,.154,0x434d52);
  }
  bloc(.062,5.663,1.78,.128,1.63,.547,0x524f49);
  for(let i=0;i<10;i++)bloc(.134,4.946+.154*i,1.76,.033,.026,.598,alu);
  for(const y of [1.732,2.307])bloc(.076,5.663,y,.17,1.768,.078,pierre,7);
  bloc(-1.22,7.311,2.46,1.28,.116,2.109,chene,4);
  bloc(-1.22,7.379,3.258,1.012,.037,1.165,0x40525e,6);
  for(const u of [-1.912,-.527])bloc(u,7.342,2.44,.105,.17,2.182,alu);
  bloc(-1.22,7.342,4.604,1.698,.227,.162,pierre);
  // Deux cheminées, petit râteau et parabole blanche.
  for(const [u,v] of [[-5.22,5.63],[-1.42,3.22]]){
    bloc(u,v,5.804,.35,.37,2.19,0xa66652,8);
    bloc(u,v,7.986,.426,.433,.075,zinc);
    bloc(u,v,8.176,.471,.492,.05,ardoise);
    for(const i of [-.133,.133])bloc(u+i,v,8.061,.035,.23,.118,zinc);
  }
  tube([-1.66,3.52,7.38],[-1.66,3.52,8.751],.016);
  tube([-1.66,3.05,8.712],[-1.66,4.08,8.712],.019);
  for(let i=0;i<7;i++)tube([-1.95,3.21+.134*i,8.72],[-1.37,3.21+.134*i,8.72],.007);
  tube([-2.117,4.685,6.92],[-2.117,4.685,8.182],.043);
  for(let j=0;j<28;j++){
    const p=i=>{
      const a=i*Math.PI/14;
      return pt(-2.104+Math.cos(a)*.418,4.74-Math.sin(a)*.187,8.161+Math.sin(a)*.393);
    };
    B.tri(p(j),p(j+1),pt(-2.14,4.62,8.161),blanc,0,[0,0],[1,0],[.5,.5]);
  }

  // Dalle drapée jusqu'au seuil, légèrement en éventail à l'entrée.
  const largeur=u=>.36*T.MathUtils.smoothstep(u,12.85,14.31);
  const sol=(u,v)=>pt(u,v,h(u,v)+.026);
  for(let i=0;i<64;i++) for(let j=0;j<20;j++){
    const q=(i,j)=>{
      const u=i*.22392,v=.021+3.705*j/20+largeur(u)*(j/10-1);
      return sol(u,v);
    };
    const f=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];
    B.quad(...f,teinte(0xc9bca5),18,f.map(p=>[p.x,p.z]));
  }
  // Murets de la rampe et clôture basse sur l'avenue. Chaperon
  // continu incliné, plutôt qu'une succession de blocs en escalier.
  const obstacles=[];
  function mur(a,b,d=.216,co=alu){
    const [u,v,y]=a, [U,V,Y]=b;
    const L=Math.hypot(U-u,V-v), nx=(v-V)/L, nz=(U-u)/L;
    const q=(t,e,s)=>pt(u+t*(U-u)+nx*e,v+t*(V-v)+nz*e,y+t*(Y-y)+s);
    const bande=(bas,haut,E,C)=>{
      for(const k of [-1,1]){
        const f=[q(0,E*k,bas),q(1,E*k,bas),q(1,E*k,haut),q(0,E*k,haut)];
        B.quad(...f,teinte(C),15,f.map(p=>[p.x+p.z,p.y]));
        const t=k>0?1:0;
        B.quad(q(t,E,bas),q(t,-E,bas),q(t,-E,haut),q(t,E,haut),teinte(C),7);
      }
      B.quad(q(0,-E,haut),q(0,E,haut),q(1,E,haut),q(1,-E,haut),teinte(C),7);
    };
    bande(-2.218,-.044,d*.5,co);
    bande(-.044,0,d*.5+.036,pierre);
    obstacles.push({u,v,du:U-u,dv:V-v,inv:1/(L*L)});
  }
  mur([.09,3.994,2.376],[14.311,4.234,1.874]);
  mur([14.311,4.234,1.874],[14.311,14.972,1.866]);
  const [ue,ve]=local(...jardin[0]);
  mur([14.311,14.972,1.866],[ue,ve,1.854]);
  mur([ue,ve,1.854],[ue-3.9,ve,1.93],.149,taupe);
  mur([14.29,-.45,1.947],[14.32,-3.96,1.956]);
  mur([14.32,-3.96,1.956],[15.06,-4.18,1.962]);
  for(const v of [-.362,4.201]){
    const y=h(14.295,v);
    for(let i=0;i<8;i++)bloc(14.295,v,y-.132+i*.187,.455,.45,.181,pierre,7);
    bloc(14.295,v,y+1.357,.547,.528,.084,alu,7);
  }
  // Palier le long du mur sud et perron sur la pelouse haute.
  bloc(-3.164,8.917,1.054,6.678,3.312,1.371,taupe,7);
  bloc(-3.168,8.917,2.425,6.76,3.36,.059,pierre,17);
  for(let i=0;i<4;i++){
    bloc(.18+.272*i,9.37,1.122,.278,1.69,1.338-.123*i,alu,7);
    bloc(.173+.272*i,9.37,2.46-.123*i,.312,1.755,.036,pierre,7);
  }
  for(const u of [-5.64,-5.45,-5.26,-5.07,-4.88,-4.69,-4.5,-4.31,-4.12,-3.93,-3.74,-3.55,-3.36])
    bloc(u,10.439,2.48,.016,.026,.713,ardoise);
  for(const y of [2.562,3.181])bloc(-4.49,10.439,y,2.379,.041,.046,ardoise);
  return (x,z)=>{
    if(x< -785||x> -752||z< -275||z> -249)return false;
    const [a,b]=local(x,z);
    if(a> -6.73&&a<.32&&b>7.23&&b<10.68)return true;
    if(a>=.32&&a<1.46&&b>8.32&&b<10.38)return true;
    return obstacles.some(({u,v,du,dv,inv})=>{
      const t=T.MathUtils.clamp(((a-u)*du+(b-v)*dv)*inv,0,1);
      return (a-u-t*du)**2+(b-v-t*dv)**2<.247**2;
    });
  };
}
