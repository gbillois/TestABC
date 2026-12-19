// Au coude de l'avenue, abri entre l'aire de stationnement et les jeux,
// puis parking du stade. Les petits détails statiques sont regroupés par
// matériau, et leurs contacts ne dépendent jamais de la distance de vue.
import * as T from 'three';
import {mobilier} from './mobilier.js';
import {abri,haie,virage,longStade,pelouse} from './aires-stade.js';
import {creerSkate} from './skate.js';
import {cityStade} from './city-stade.js';

const {cos,sin,PI}=Math;
const fer=0x46534d,bois=0x885d3b,pierre=0x938e7d,zinc=0x939695;
function kiosque(B,low){
  const {m,repere,obstacle}=B;
  const {x,z,a}=abri;
  const P=repere(x,z,a);
  const piece=(u,h,v,l,b,p,c)=>m.box(P(u,h,v),[l,b,p],c,'tissu',0,[0,-a,0]);
  for(const u of [-2,2])for(const v of [-2,2]){
    piece(u,.038,v,.413,.18,.413,pierre);
    piece(u,.182,v,.263,.173,.263,0x444441);
    piece(u,1.225,v,.198,2.184,.198,bois);
    obstacle(P(u-.101,-.016,v),P(u+.101,-.016,v),2.28,.202,'poteau de l’abri');
  }
  // Face ouverte vers la rue, bancs sur les trois autres côtés.
  for(let i=0;i<4;i++){
    const angle=a+i*PI/2,p=repere(x,z,angle);
    const planche=(u,h,v,l,b,t,c)=>m.box(p(u,h,v),[l,b,t],c,'tissu',0,[0,-angle,0]);
    planche(0,2.25,2,4.52,.185,.191,0x765034);
    for(const s of [-1,1]){
      m.cylinder(p(2*s,1.559,2),p(1.295*s,2.211,2),.081,bois,'tissu',6);
      if(!low)m.cylinder(p(1.955*s,1.662,2.091),p(1.955*s,1.662,2.12),.027,zinc,'trim',7);
    }
    if(i!==1){
      for(const h of [.183,1.017])planche(0,h,2,3.876,.107,.112,bois);
      planche(0,.622,2,.128,.86,.124,bois);
      for(const s of [-1,1]){
        for(const t of [-1,1])
          m.cylinder(p(.056*s,.601-t*.381,2+t*.036),p(1.945*s,.601+t*.381,2+t*.036),.052,bois,'tissu',5);
        for(const d of [.49,1.47])planche(s*d,.226,1.527,.112,.451,.101,0x66442d);
      }
      for(let j=0;j<4;j++)planche(0,.482,1.39+.113*j,3.012,.077,.103,j%2?0xa4764b:0x9a6b45);
      obstacle(p(-1.492,0,1.606),p(1.492,0,1.606),.506,.48,'banquette');
      obstacle(p(-2,0,2),p(2,0,2),1.033,.125,'croisillon');
    }
    planche(0,2.319,2.59,5.222,.173,.086,0x6e4c34);
    m.cylinder(p(0,3.652,0),p(2.598,2.293,2.598),.103,bois,'tissu',7);
    const nb=low?10:21;
    const sommet=3.724;
    for(let j=0;j<nb;j++){
      const d=j/nb*2.638,e=(j+1)/nb*2.638;
      const t=(v,h)=>sommet-.513*v+h;
      const g=new T.BufferGeometry();
      const f=(r,h)=>p(r,t(Math.abs(r),h),Math.abs(r));
      g.setAttribute('position',new T.Float32BufferAttribute([
        ...f(-d,0),...f(d,0),...f(e,0),...f(-e,0),
        ...f(-d,-.072),...f(d,-.072),...f(e,-.072),...f(-e,-.072)
      ],3));
      g.setIndex([0,2,1,0,3,2,4,5,6,4,6,7,3,7,2,7,6,2]);
      g.computeVertexNormals();
      m.add(g,[0x735138,0x7d5539,0x765137,0x875f41,0x7b5842][j%5],'tissu');
    }
    m.cylinder(p(0,sommet+.03,0),p(2.671,2.391,2.671),.047,zinc,'trim',6);
  }
  m.cylinder(P(0,3.67,0),P(0,3.814,0),.121,zinc,'trim',9);
}

function lampadaire(B,x,z){
  const {m,poteau}=B;
  const y=poteau(x,z,.061,4.394,0x38413f);
  const h=t=>[x,y+t,z];
  m.cylinder(h(-.085),h(.324),.107,pierre,'tissu',8);
  m.cylinder(h(4.197),h(4.312),.168,fer,'trim',9);
  m.add(new T.CylinderGeometry(.314,.118,.282,13),0xd2d4c6,'tissu',h(4.434));
  m.add(new T.CylinderGeometry(.101,.371,.097,14),0x4a514f,'trim',h(4.608));
  for(let i=0;i<3;i++){
    const a=2*PI*i/3;
    m.cylinder([x+.124*cos(a),y+4.284,z+.124*sin(a)],[x+.352*cos(a),y+4.571,z+.352*sin(a)],.016,fer,'trim',5);
  }
}

function collecteur(B,x,z,teinte){
  const {m,repere,obstacle}=B,a=-.432,p=repere(x,z,a);
  const bloc=(h,d,l,prof,col,r)=>m.box(p(0,h,0),[l,d,prof],col,'trim',r,[0,-a,0]);
  bloc(.846,1.682,1.719,1.811,0xcbc8b3,.166);
  bloc(1.734,.533,1.731,1.846,0xb8bfaa,.211);
  bloc(.101,.195,1.751,1.854,0x73766d,.069);
  m.add(new T.TorusGeometry(.098,.023,6,11),fer,'trim',p(0,1.995,0));
  for(const s of [-1,1]){
    for(const [r,u,c] of [[.263,.84,teinte],[.166,.874,0x212424]]){
      m.cylinder(p(s*u,1.422,0),p(s*(u+.059),1.422,0),r,c,'rubber',15);
    }
    for(let j=0;j<3;j++){
      const v=.38*(j-1),h=.44+.16*sin(j*12.1);
      const g=new T.SphereGeometry(1,9,7).scale(.031,.28,.137).rotateX(.66*sin(j*37));
      m.add(g,j===0?0x527f63:teinte,'trim',p(s*.856,h+.03*j,v),[0,-a,0]);
    }
  }
  obstacle(p(0,0,-.896),p(0,0,.896),2.004,1.726,'collecte du verre');
}

function poteauStade(B,x,z,a,low){
  const {poteau,m,repere}=B;
  const y=poteau(x,z,.191,12.41,zinc),p=repere(x,z,a,y);
  m.cylinder(p(0,-.2,0),p(0,.78,0),.263,pierre,'tissu',8);
  for(const h of [11.637,12.4]){
    m.cylinder(p(-1.528,h,0),p(1.528,h,0),.079,fer,'trim',7);
    for(let i=-1;i<=1;i++){
      m.box(p(i,h+.123,.238),[.869,.621,.364],fer,'trim',0,[.367,-a,0,'YXZ']);
      m.box(p(i,h+.052,.427),[.813,.545,.064],0xc6c5b7,'tissu',0,[.367,-a,0,'YXZ']);
    }
  }
  if(!low)for(let i=0;i<29;i++){
    const h=2.41+i*.316;
    m.cylinder(p(-.241,h,-.153),p(.241,h,-.153),.016,zinc,'trim',5);
  }
}

function autour(data,low){
  const B=mobilier(data,low,'abri-et-stade'),{m,repere,poteau,obstacle,cloture,poubelle}=B;
  kiosque(B,low);
  poubelle(-773.84,188.82);poubelle(-761.1,208.25);
  for(const [x,z] of [[-793.83,155.83],[-785.18,169.91],[-775.119,191.47],[-762.21,216.76],
    [-732.14,229.327],[-701.74,237.56],[-683.51,254.47],[-697.71,224.61]])lampadaire(B,x,z);
  collecteur(B,-777.36,198.41,0x286146);
  collecteur(B,-778.24,196.59,0x356988);
  // Écrans de verdure et petite ouverture de l'aire PMR.
  B.haie(haie,1.31,.729);B.haie(virage,1.33,.693);
  const x=-715.63,z=244.599,a=.225;
  const y=poteau(x,z,.051,2.384,zinc),p=repere(x,z,a,y);
  m.box(p(0,2.171,0),[.55,.691,.079],0xe8e8d8,'trim',.02,[0,-a,0]);
  m.box(p(0,2.171,.047),[.507,.636,.03],0x275389,'trim',.015,[0,-a,0]);
  const blanc=0xecefe6;
  m.add(new T.TorusGeometry(.109,.015,5,15),blanc,'trim',p(-.021,2.122,.067),[0,-a,0]);
  m.cylinder(p(-.02,2.362,.065),p(-.02,2.362,.083),.039,blanc,'trim',8);
  m.line([p(-.026,2.304,.074),p(.01,2.157,.074),p(.101,2.15,.074),p(.157,2.017,.074)],.017,blanc,'trim',5);
  for(const [x,z] of [[-705.48,254.92],[-711.872,270.645]]){
    const y=poteau(x,z,.176,8.42,0x968d7d),p=repere(x,z,.479,y);
    m.box(p(0,.54,1.038),[.815,1.223,1.378],0x496055,'trim',.036,[0,-.479,0]);
    obstacle(p(0,0,.366),p(0,0,1.716),1.162,.795,'coffret');
    for(const u of [-.86,0,.86])m.cylinder(p(u-.54,8.125,0),p(u+.54,8.125,0),.048,fer,'trim',7);
  }
  cloture([[-708.21,252.04],[-706.84,253.55],[-704.78,258.35]],.71,'bois');
  cloture([[-716.78,290.73],[-712.22,278.56],[-710.37,273.49]],.702,'bois');
  // Clôture et éclairage du terrain de sport au-delà des stationnements.
  cloture(longStade,1.839,'grille',3.04);
  for(let i=1;i<longStade.length;++i){
    const a=longStade[i-1],b=longStade[i],u=b[0]-a[0],v=b[1]-a[1],L=Math.hypot(u,v);
    const n=Math.ceil(L/3.08),angle=-Math.atan2(v,u);
    for(let k=0;k<n;k++){
      const [x,y,z]=B.point([a[0]+u*(k+.5)/n,a[1]+v*(k+.5)/n]);
      m.box([x,y+.081,z],[L/n,.632,.33],0xb3ada1,'tissu',0,[0,angle,0]);
    }
  }
  // Les cages de football sont en retrait de la clôture du stade.
  const C=pelouse;
  for(const s of [-1,1]){
    const x=C.x+s*cos(C.a)*C.l*.5,z=C.z+s*sin(C.a)*C.l*.5;
    const P=repere(x,z,C.a),c=0xd7d8cb;
    for(const t of [-3.66,3.66]){
      m.cylinder(P(0,-.353,t),P(0,2.44,t),.062,c,'trim',8);
      m.cylinder(P(1.724*s,2.413,t),P(1.724*s,-.171,t),.035,zinc,'trim',7);
      m.cylinder(P(0,2.41,t),P(1.724*s,2.413,t),.032,zinc,'trim',6);
      B.panneau(P(0,0,t),P(1.724*s,0,t),.021,2.393);
      obstacle(P(0,0,t),P(1.724*s,0,t),2.44,.106,'cage');
    }
    m.cylinder(P(0,2.44,-3.66),P(0,2.44,3.66),.063,c,'trim',8);
    const f=t=>P(1.724*s,0,t);
    B.panneau(f(-3.66),f(3.66),.021,2.393);
    obstacle(f(-3.66),f(3.66),2.4,.069,'filet');
    m.cylinder(P(1.724*s,2.4,-3.66),P(1.724*s,2.4,3.66),.026,zinc,'trim',6);
  }
  poteauStade(B,-788.21,220.12,2.191,low);
  poteauStade(B,-732.12,257.24,2.2,low);
  return B.finir();
}

export function amenagerStade(scene,data,low){
  const skate=creerSkate(data,low),city=cityStade(data,low),rue=autour(data,low);
  scene.add(skate.groupe,city,rue);
  data.solRampe=skate.sol;
  return camera=>{
    const d=(camera.position.x+742)**2+(camera.position.z-204)**2;
    skate.groupe.visible=city.visible=d<411**2;
    rue.visible=d<551**2;
  };
}
