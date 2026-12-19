// Le relevé du plateau donne 8,95 m. Le fond de la première coque
// est 1,26 m plus bas. Le nombre de marches, le limon et les balustres
// sont une reconstitution. Les centres des marches guident les pieds.
import * as T from 'three';

const {PI,sin,cos}=Math;
const bleu=0x203e55,acier=0x79878e,alu=0xb7bdba,bois=0x956840,clair=0xbd8f5c;
const X=603.3,Z=508.9;
export const tour={x:X,z:Z,h:8.95,haut:4.42,bas:3.01,n:50,r:1.75};
const da=(tour.haut+2*PI-tour.bas)/tour.n;
const dh=tour.h/tour.n;
export const marche=i=>tour.bas+i*da;
export const helice=(a,r,h)=>[X+cos(a)*r,h,Z+sin(a)*r];
export const palier=[X+.061,tour.h,Z-1.959];
export const versRampe=i=>[X+1.79-.004*i,tour.h-.179*i,Z-1.496+.318*i];
const jeuMat=[0x865e43,0x956943,0xa17953,0x92674a];

function plancher(pts,y,e){
  const forme=new T.Shape(pts.map(([x,_,z])=>new T.Vector2(x-X,Z-z)));
  return new T.ExtrudeGeometry(forme,{depth:e,bevelEnabled:false,curveSegments:2})
    .rotateX(-PI/2).translate(X,y-e,Z);
}

export function escalier(m,low){
  const rond=(a,b,r,c,kind='trim',n=8)=>m.cylinder(a,b,r,c,kind,n);
  const cadre=(u,h,v,l,b,p,c)=>m.box([X+u,h,Z+v],[l,b,p],c,'trim');
  const h=tour.h;
  // Socles, tirants croisés, couronnes d'appui des limons.
  rond([X,0,Z],[X,13.07,Z],.147,acier,'chrome',14);
  rond([X,.019,Z],[X,.26,Z],.327,bleu,'trim',16);
  for(const a of [-2.4,-1.74,-.87,-.08,1.091,1.987]){
    const p=y=>helice(a,2.563,y);
    const y=a===1.091?7.34:8.812;
    rond(p(0),p(.19),.184,0x8e8d8a,'tissu');
    rond(p(.17),p(.234),.161,alu);
    rond(p(.188),p(y),.088,bleu);
    for(const z of [.244,2.79,6.45,y-.12])rond(p(z),p(z+.074),.107,acier);
    if(a<-.4)rond(p(y-1.28),helice(a,1.41,y),.042,bleu);
  }
  for(const a of [-.08,1.091,1.987,-1.74]){
    const y=(a+(a<tour.bas?2*PI:0)-tour.bas)/da*dh;
    rond(helice(a,2.56,y-.144),helice(a,.98,y-.144),.064,bleu);
    rond(helice(a,2.56,Math.max(.24,y-1.38)),helice(a,1.627,y-.14),.036,bleu);
  }
  // Volée hélicoïdale. Le quartier de tour précédant la première
  // marche reste dégagé pour arriver depuis l'ouest.
  const bandes=[[],[]],mains=[[],[]];
  for(let i=0;i<=tour.n;i++){
    const a=marche(i-.5),y=i*dh;
    if(i>0){
      const pts=[helice(a,1.056),helice(a,2.43),helice(a+da-.001,2.43),helice(a+da-.001,1.056)];
      m.add(plancher(pts,y,.089),jeuMat[i%4],'tissu');
      rond(helice(a+.007,1.079,y-.012),helice(a+.007,2.414,y-.012),.013,clair,'tissu',5);
    }
    for(const k of [0,1]){
      const r=k===0?1.126:2.368;
      const sol=y-.123;
      bandes[k].push(helice(marche(i),r,sol));
      mains[k].push(helice(marche(i),r,y+1.045));
      if(i%2===0||!low)rond(helice(marche(i),r,sol),helice(marche(i),r,y+1.054),.024,bleu);
      if(!low&&i<tour.n){
        const angle=marche(i+.5);
        rond(helice(angle,r,sol+.097),helice(angle,r,y+1.139),.011,acier);
      }
    }
  }
  for(const ligne of bandes)m.line(ligne,.086,bleu,'trim',7);
  for(const ligne of mains){
    m.line(ligne,.043,clair,'tissu',8);
    m.line(ligne.map(([x,y,z])=>[x,y-.598,z]),.016,alu,'trim',6);
  }

  // La découpe réelle laisse au moins 2,26 m au-dessus des dernières
  // marches. L'échancrure sud-est accueille la descente vers la coque.
  const bord=(a,b,r,n)=>Array.from({length:n+1},(_,i)=>helice(a+(b-a)*i/n,r,h));
  const A=tour.haut+da*.5,B=2.27,r=2.746;
  const premier=bord(A,2*PI-Math.asin(1.337/r),r,14);
  const second=bord(Math.acos(.961/r),B,r,14);
  const decoupe=[premier.at(-1),[X+.961,h,Z-1.337],second[0]];
  const interieur=bord(B,A,.74,20);
  m.add(plancher([...premier,decoupe[1],...second,...interieur],h,.181),bois,'tissu');
  function balustrade(pts){
    const l=pts.map(([x,y,z])=>[x,y+1.093,z]);
    m.line(l,.056,clair,'tissu',8);
    for(const h of [.153,.93])m.line(pts.map(([x,y,z])=>[x,y+h,z]),.033,bleu,'trim',6);
    m.line(pts.map(([x,y,z])=>[x,y-.104,z]),.085,bleu,'trim',6);
    for(let i=0;i<pts.length;i++){
      const p=pts[i],q=pts[i+1];
      rond(p,l[i],i%4?.021:.045,i%4?bois:bleu,i%4?'tissu':'trim');
      if(!low&&q){
        const x=(p[0]+q[0])*.5,z=(p[2]+q[2])*.5;
        rond([x,h+.173,z],[x,h+.926,z],.017,bois,'tissu',6);
      }
    }
  }
  for(const l of [premier,second,interieur,[second.at(-1),interieur[0]],
    Array.from({length:17},(_,i)=>[X+.93,h,T.MathUtils.lerp(-1.337,second[0][2]-Z,i/16)+Z])])balustrade(l);
  for(const [a,b] of [[.74,1.12],[2.37,2.748]]){
    rond(helice(A,a,10.024),helice(A,b,10.024),.042,clair,'tissu');
  }
  // Sous le plateau, une ceinture de bois entourant le métal.
  for(const l of [premier,second]){
    l.slice(1).forEach(([x,y,z],i)=>{
      const [u,,v]=l[i],a=Math.atan2(z-v,x-u);
      m.box([(x+u)/2,y-.121,(z+v)/2],[Math.hypot(x-u,z-v)+.014,.236,.047],
        jeuMat[(i+2)%4],'tissu',0,[0,-a,0]);
    });
  }
  // Voile de protection au pied côté bassins. L'accès aux marches
  // reste ouvert. Le mât se poursuit au-dessus du garde-corps.
  const toit=bord(.08,2.492,2.798,22), bas=bord(2.492,.08,.835,22);
  m.add(plancher([...toit,...bas],2.425,.082),0x6f7975,'trim');
  m.line(toit.map(([x,_,z])=>[x,2.361,z]),.078,bleu,'trim',6);
  for(let i=0;i<toit.length;i+=3){
    const a=.08+2.412*i/22;
    rond(helice(a,.84,2.31),helice(a,2.78,2.31),.043,acier);
  }
  for(let i=1;i<=7;i++){
    const [x,y,z]=versRampe(i);
    m.box([x,y-.063,z],[1.434,.126,.316],jeuMat[i%4],'tissu');
    cadre(.992,y+.441,z-Z,.064,1.176,.073,bleu);
    cadre(2.478,y+.441,z-Z,.067,1.176,.072,bleu);
  }
  cadre(1.741,7.597,1.303,1.542,.192,1.012,bois);
  for(const u of [.984,2.469]){
    const l=[[X+u,10.03,Z-1.336],[X+u,9.86,Z-1.18],[X+u,8.52,Z+.88],[X+u,8.59,Z+1.643]];
    m.line(l,.042,clair,'tissu',8);
    rond([X+u,7.673,Z+1.598],[X+u,8.709,Z+1.598],.051,bleu);
    rond([X+u,8.855,Z-1.336],[X+u,10.065,Z-1.336],.048,bleu);
  }
  for(const u of [.984,2.469]){
    const signe=u>1.3?-1:1;
    rond([X+u,8.58,Z+1.595],[X+u+signe*.221,8.58,Z+1.595],.032,alu,'chrome');
  }
}
