// Petit local de l'aire. Emprise BD TOPO, teinte du bois, orientation
// de la porte et imposte d'après la vue de l'étage (IMG_0957). Les
// assemblages et les ferrures sont une restitution à l'échelle.
import * as T from 'three';
import {seeded} from './props/outils.js';
const c=h=>new T.Color(h);

export function localAire(B,data,rect,cylAxis){
  const {cx,cz,L,W,ang}=rect,C=Math.cos(ang),S=Math.sin(ang);
  const a=L*.5,b=W*.5;
  const sol=data.groundAt(cx,cz);
  const p=(u,v,h)=>new T.Vector3(cx+u*C-v*S,sol+h,cz+u*S+v*C);
  const bloc=(u,v,h,l,d,e,teinte,pat=0)=>{
    const q=p(u,v,h);
    B.box(q.x,q.y,q.z,l,e,d,ang,teinte,pat);
  };
  const acier=c(0x585854),alu=c(0xb9b9ae),peint=c(0xe4e4db),joint=c(0x393834),beton=c(0xa6a292);
  const bois=c(0x918678),rnd=seeded(1384);
  const seuil=.137,sousFace=2.497;
  bloc(0,0,-.196,L+.104,W+.104,.316,beton,23);
  bloc(0,0,.12,L+.043,W+.043,.016,acier,7);
  bloc(0,0,seuil,L-.029,W-.029,sousFace-seuil,joint);
  // Chaque rang dispose de sa propre lèvre, avec joint en retrait.
  const largeur=.967,axe=.115,nb=18,pas=(sousFace-seuil)/nb;
  function lames(x0,x1,u,v,du,dv,nx,nz){
    for(let i=0;i<nb;i++){
      const teinte=bois.clone().multiplyScalar(.884+.231*rnd());
      const haut=seuil+(i+1)*pas;
      const t=(x,y,j)=>p(u+du*x+nx*j,v+dv*x+nz*j,y);
      const h=haut-pas+.0039;
      const dec=rnd()*3;
      B.quad(t(x0,h,.009),t(x1,h,.009),t(x1,haut,0),t(x0,haut,0),teinte,22,
        [[dec+x0,h],[dec+x1,h],[dec+x1,haut],[dec+x0,haut]]);
      B.quad(t(x0,h,-.018),t(x1,h,-.018),t(x1,h,.009),t(x0,h,.009),acier);
    }
  }
  for(const s of [-1,1]){
    lames(-a,a,0,b*s,1,0,0,s);
    for(const t of [-1,1])bloc(a*s,b*t,.134,.043,.043,2.38,c(0x858074),7);
  }
  lames(-b,b,a,0,0,1,1,0);
  lames(-b,axe-largeur/2,-a,0,0,1,-1,0);
  lames(axe+largeur/2,b,-a,0,0,1,-1,0);
  // Porte sur le petit côté sud-ouest. L'imposte noire, le montant et
  // l'habillage blanc se lisent séparément même depuis l'avenue.
  bloc(-a-.109,axe,-.128,.295,1.08,.258,beton,23);
  bloc(-a-.146,axe,.13,.271,1.029,.026,alu);
  for(const s of [-1,1])bloc(-a-.012,axe+s*largeur*.5,.135,.102,.069,2.36,peint);
  bloc(-a-.015,axe,2.416,.116,largeur,.079,peint);
  bloc(-a-.006,axe,2.154,.093,largeur,.067,peint);
  bloc(-a+.003,axe,2.206,.026,.909,.212,c(0x273234),16.152);
  bloc(-a-.004,axe,.151,.02,.886,1.989,c(0x767873),7);
  for(let i=0;i<13;i++)bloc(-a-.016,axe+(i-6)*.066,.169,.014,.061,1.94,c(0x7d7f79));
  for(const y of [.345,1.235,1.983]){
    const q=p(-a-.063,axe+.438,y);
    B.cyl(q.x,q.y,q.z,.013,.013,.109,alu,0,8);
  }
  bloc(-a-.028,axe-.357,1.034,.024,.054,.218,acier);
  const poignee=p(-a-.106,axe-.356,1.188);
  cylAxis(B,p(-a-.023,axe-.356,1.188),poignee,.022,alu,0,9);
  cylAxis(B,poignee,p(-a-.106,axe-.226,1.188),.017,alu,0,9);
  // Grille de ventilation et bavette d'égout contre le bardage.
  bloc(a+.014,b-.535,1.899,.028,.545,.265,acier);
  for(let i=0;i<8;i++)bloc(a+.036,b-.535,1.904+i*.032,.045,.528,.014,alu);
  bloc(0,0,sousFace,L+.186,W+.189,.094,acier,7);
  bloc(0,0,sousFace+.094,L+.189,W+.191,.015,alu);
  bloc(0,0,sousFace+.109,L+.129,W+.145,.013,c(0x6a6864),7);
  for(const e of [-1,1]){
    bloc(0,e*(b+.099),sousFace-.018,L+.211,.023,.118,c(0x938e86),7);
    bloc(e*(a+.098),0,sousFace-.018,.023,W+.168,.118,c(0x938e86),7);
  }
  const tuyau=p(a-.123,b+.065,-.031);
  B.cyl(tuyau.x,tuyau.y,tuyau.z,.043,.043,2.55,alu,0,10);
  for(const h of [.114,.516,2.031,2.383])bloc(a-.123,b+.052,h,.104,.131,.028,acier);
  B.cyl(tuyau.x,tuyau.y,tuyau.z,.059,.059,.215,acier,7,10);
  data.assises.push([[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>{
    const q=p(u,v,0);return [q.x,q.z];
  }));
}

export const bardageGLSL=/* glsl */`
  } else if (pt == 22.) {
    // Fil du douglas grisé, joint et coulées fines sous le larmier.
    vec2 st=vPuv;
    float fibre=st.y+.0056*sn(st*vec2(4.,1.4))+.003*sn(st*vec2(7.5,2.9));
    float pres=1.-smoothstep(.004,.033,max(fwidth(st.x),fwidth(st.y)));
    float fil=sn(vec2(st.x*4.,fibre*121.))*.61+sn(vec2(st.x*18.,fibre*313.))*.39;
    float mouille=sfbm(vec2(.81*vWp.x+vWp.z,st.y*.47)*vec2(12.,.9));
    diffuseColor.rgb*=.884+.212*mouille+pres*(fil-.5)*.454;
    diffuseColor.rgb*=.733+.267*smoothstep(.096,.392+.25*mouille,st.y);
  } else if (pt == 23.) {
    // Béton coulé, talon plus sombre et patine variable au contact du sol.
    float bas=sfbm(vWp.xz*4.45);
    float sable=sn(vPuv*83.);
    float pres=1.-smoothstep(.014,.059,max(fwidth(vPuv.x),fwidth(vPuv.y)));
    float pied=1.-smoothstep(.07,.312,vPuv.y-.081*bas);
    diffuseColor.rgb*=(.73+.441*bas+.33*pres*(sable-.5))*mix(vec3(1.),vec3(.439,.392,.332),pied);
`;
