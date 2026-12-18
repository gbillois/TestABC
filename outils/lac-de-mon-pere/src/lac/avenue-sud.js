// De la sortie sud de l'aire au carrefour du stade. Centre et interruptions
// du stationnement relevés sur la BD ORTHO IGN, en mètres du jeu. Les axes
// BD TOPO se prolongent dans le terrain après le dernier abaissement.
import * as T from 'three';
import {seeded} from './props/outils.js';
import {passengerCar,vehiculeGare} from './vehicles.js';

const c=h=>new T.Color(h), mix=T.MathUtils.lerp, doux=T.MathUtils.smoothstep;
const bitume=c(0x7d7772),reprise=c(0x918b82),pierre=c(0xa6a198),trottoir=c(0x706b66);
const peinture=c(0xd9d6c9),jaune=c(0xe4c359), places=c(0x787272);
const rangees=[
  // Début, fin, nombre de travées estimé sur le marquage, places occupées.
  [-177.8,-153,10,[0,3,8]],[-129.25,-21.7,42,[3,10,16,18,27,38]],
  [-6,5.1,4,[0,3]],[36,134,39,[0,2,4,8,9,10,13,28,30]]
];
const ilots=[[-191.4,-177.8],[-153,-129.25],[-21.7,-6],[134,146]];
const branches=[[-141,3.8],[-102.7,2.4],[-40,2.6],[30.4,3.25]];
const portails=[[-187,2.2],[-157,2.9],[-118.4,2.6],[-85.35,3.2],[-58,3.3],[48,2.35],[61.5,2.4],[78,2.42],[106,2.63],[127,2.4]];

export function avenueSud(B,group,data,low,lamp,arret,o,y0){
  const rnd=seeded(32376);
  // Deux bords issus d'un même profil, y compris les dévers de l'arrêt.
  const axe=[[o.x,o.z],[-760.29,-182],[-763.1,-170],[-764.9,-159],[-766.92,-145],
    [-767.8,-137],[-769.6,-124],[-774.1,-96],[-779.03,-61],[-783.3,-30],[-785.53,-16],
    [-789.35,14],[-792.0,36],[-793.6,49],[-796.8,71],[-801.5,107],[-805.7,134],[-807.3,146]];
  const spline=new T.CatmullRomCurve3(axe.map(([x,z])=>new T.Vector3(x,0,z)));
  const pts=spline.getPoints(820);
  let j=0;
  const profil=[];
  const n=Math.ceil((146-o.z)/.5),pas=(146-o.z)/n;
  for(let i=0;i<=n;i++){
    const z=o.z+i*pas;
    while(j<pts.length-2&&pts[j+1].z<z)j++;
    const a=pts[j],b=pts[j+1],x=mix(a.x,b.x,(z-a.z)/(b.z-a.z));
    const t=doux(i,0,9),ang=mix(Math.atan2(o.nz,o.nx),Math.atan2(a.x-b.x,b.z-a.z),t);
    const nx=Math.cos(ang),nz=Math.sin(ang),w=mix(3.37,3.16,doux(i,0,24));
    let y=-Infinity,est=-Infinity,ouest=-Infinity;
    for(let d=-5.6;d<10.15;d+=.44){
      const h=data.groundAt(x+nx*d,z+nz*d);
      if(d < -w)ouest=Math.max(ouest,h);
      else if(d > w)est=Math.max(est,h);
      else y=Math.max(y,h);
    }
    profil.push({x,z,nx,nz,w,y:y+.062,est:est+.059,ouest:ouest+.052});
  }
  for(const key of ['y','est','ouest']){
    for(let k=0;k<6;k++){
      let prev=profil[0][key];
      for(let i=1;i<n;i++){
        const s=profil[i],v=s[key];
        s[key]=.25*(prev+2*v+profil[i+1][key]);prev=v;
      }
    }
  }
  for(const s of profil){
    const fin=doux(s.z,140,146),t=doux(s.z-o.z,0,4);
    s.y=mix(y0,s.y,t)-.14*fin;
    s.est=s.y+T.MathUtils.clamp((s.est-s.y)*t,-.08,.123);
    s.ouest=s.y+T.MathUtils.clamp((s.ouest-s.y)*t,-.05,.12);
    const coupe=(seuils,portee)=>Math.min(...seuils.map(([z,r])=>doux(Math.abs(s.z-z)-r,0,portee)));
    s.h=.14*coupe(branches,1.3)*(.22+.78*coupe(portails,1.64))*(1-fin);
    s.he=.127*Math.min(doux(Math.abs(s.z-7.5),1.31,2.92),doux(s.z,o.z,o.z+3.1))*(1-fin);
    s.r=5.1*doux(s.z,o.z,o.z+5.51);
    s.l=mix(2,2.66,doux(s.z,o.z,o.z+8));
  }
  function section(z){
    const u=T.MathUtils.clamp((z-o.z)/pas,0,n),i=Math.min(n-1,Math.floor(u));
    const a=profil[i],b=profil[i+1],s={};
    for(const k of Object.keys(a))s[k]=mix(a[k],b[k],u-i);
    return s;
  }
  function p(s,d,h=0){
    const y=d>=0?mix(s.y,s.est,T.MathUtils.clamp((d-s.w)/5.1,0,1))
      :mix(s.y,s.ouest,T.MathUtils.clamp((-d-s.w)/s.l,0,1));
    return new T.Vector3(s.x+s.nx*d,y+h,s.z+s.nz*d);
  }
  const face=(a,b,d,e,col,mat=1)=>B.quad(a,b,d,e,col,mat,[[a.x,a.z],[b.x,b.z],[d.x,d.z],[e.x,e.z]]);
  // Les bandes sont adjacentes, y compris la reprise axiale plus claire.
  // Seule la peinture a une faible surépaisseur par rapport à l'enrobé.
  const rives=s=>{
    const d=s.w+s.r,w=s.w,recul=s.w+s.l;
    const c=.424+.027*Math.sin(s.z*.54)+.019*Math.cos(s.z*1.41);
    const rive=s.he*doux(s.r,0,1.7);
    return [
      p(s,-recul,-.41),p(s,-recul,s.h),p(s,-w-.16,s.h),p(s,-w,s.h),
      p(s,-w),p(s,-w+.285),p(s,-c-.058),p(s,-c+.061),p(s,c-.06),p(s,c+.05),p(s,w),p(s,w+.052*s.r),
      p(s,d),p(s,d,rive),p(s,d+.16,rive),p(s,d+1.79,rive),p(s,d+1.79,-.56)
    ];
  };
  let a=rives(profil[0]);
  for(let i=1;i<=n;i++){
    const s=profil[i],z=s.z,b=rives(s);
    const rue=branches.some(([z0,r])=>Math.abs(z-z0)<r);
    const ilot=ilots.some(([l,h])=>z>l&&z<h);
    const usure=.18*Math.sin(s.z*.42)+.1*Math.sin(s.z*1.77)+.12*rnd();
    const rep=reprise.clone().lerp(bitume,T.MathUtils.clamp(.12+usure+
      .91*(1-doux(z,o.z,o.z+2.9))+.73*(1-doux(Math.abs(z+141),2.6,3.9))+
      .88*(1-doux(Math.abs(z-17),11.5,12.1)),0,1));
    const joint=rep.clone().lerp(bitume,.52);
    const materiaux=[pierre,rue?bitume:trottoir,pierre,pierre,c(0x89857e),bitume,joint,rep,joint,bitume,
      c(0xa29d94),ilot?c(0x75624a):places,pierre,pierre,c(0xbab19d),pierre];
    for(let j=0;j<a.length-1;j++){
      if(j===0&&rue)continue;
      face(a[j],a[j+1],b[j+1],b[j],materiaux[j],[0,2,3,4,10,12,13,15].includes(j)?7:1);
    }
    a=b;
  }
  function ligne(z1,d1,z2,d2,largeur,color,h=.014){
    const n=Math.max(1,Math.ceil(Math.abs(z2-z1)/.48));
    const long=Math.hypot(d2-d1,z2-z1),dx=largeur*(z2-z1)/long/2,dz=-largeur*(d2-d1)/long/2;
    let u,v;
    for(let i=0;i<=n;i++){
      const d=mix(d1,d2,i/n),z=mix(z1,z2,i/n);
      const l=p(section(z-dz),d-dx,h),r=p(section(z+dz),d+dx,h);
      if(i)face(u,v,r,l,color,10);
      u=l;v=r;
    }
  }
  for(const [z,r] of branches){
    for(let k=-1;k<=1;k++){
      const g=section(z-r),h=section(z+r);
      const out=(s,u)=>{
        const v=p(s,-s.w-s.l-u*4);
        v.y=mix(v.y,data.groundAt(v.x,v.z)-.036,u);
        return v;
      };
      face(out(g,(k+1)/3),out(g,(k+2)/3),out(h,(k+2)/3),out(h,(k+1)/3),bitume);
    }
  }
  for(let k=-2;k<=2;k++)ligne(5.25,k*1.27,7.99,k*1.27,.503,peinture);
  for(let i=0;i<5;i++){
    const z=8.86+i*3.47,d=i%2?.224:2.87;
    for(const s of [-1,1])ligne(z,s*d,z+3.47,s*(3.094-d),.123,jaune);
  }
  for(let i=-4;i<=4;i++)ligne(-141+i*.92,-3.39,-141+i*.92,-5.7,.45,peinture);
  // La bouche et le cadre de fonte suivent la pente au bord du caniveau.
  for(const z of [-175,-146,-120,-64,-27,15,53,92,122]){
    const s=section(z),v=p(s,-s.w+.152,.002),a=Math.atan2(s.nz,s.nx);
    B.box(v.x,v.y,v.z,.254,.008,.545,a,c(0x484441),7);
    for(let i=-4;i<=4;i++){
      const q=p(section(z+i*.054),-s.w+.152,.01);
      B.box(q.x,q.y,q.z,.185,.005,.023,a,c(0x232424),0);
    }
  }
  const obstacles=[];
  for(const z of [-181,-149,-122,-79,-43,-3,44,93,136]){
    const s=section(z),v=p(s,-s.w-.546,s.h);
    lamp(v.x,v.z,[s.nx,s.nz],v.y);
    obstacles.push([v.x,v.z,.359]);
  }
  for(const [z,sens] of [[11.32,-1],[24.1,1]]){
    const s=section(z),v=p(s,sens<0?-s.w-.92:s.w+1.02,sens<0?s.h:0);
    arret(v.x,v.z,-sens,v.y);
    obstacles.push([v.x,v.z,.34]);
  }
  // Pieds sur le terre-plein, entre les arbustes. Les cimes débordent
  // des deux côtés sans condamner le stationnement ni le trottoir.
  data.arbresIlots=[[-181.5,4.27,2.1],[-150.3,4.84,2.82],[-141.2,5.31,2.5],
    [-133.3,4.59,2.6],[-18.7,4.82,2.42],[-12.6,5.17,2.85],[137.64,5.52,2.79]].map(([z,h,r])=>{
      const v=p(section(z),5.86+.25*rnd());
      return [v.x,v.z,h,r,0,rnd()<.6?0:9];
    });
  // L'occupation change d'un emplacement à l'autre mais reste fixe d'une
  // image à la suivante. L'appui des essieux suit les deux pentes de la dalle.
  const teintes=[0xe4dfd9,0x263346,0xa9aeb0,0x9a2427,0x4c585b,0xeeeae0,0x252329,0x414f64];
  const parc=new Map();
  for(const [a,b,n,occupes] of rangees){
    const l=(b-a)/n;
    for(let i=0;i<=n;i++){
      const z=a+l*i;
      const col=peinture.clone().multiplyScalar(.73+.23*rnd());
      for(const d of [3.51,7.35])ligne(z,d,z,d+.878,.096,col);
      if(!occupes.includes(i))continue;
      const u=z+l*.5+.19*(rnd()-.5),s=section(u),d=5.823+.42*(rnd()-.5);
      const k=(i+3*parc.size+Math.floor(rnd()*8))%8;
      if(!parc.has(k))parc.set(k,passengerCar(teintes[k],k%2?4.38:3.98,true));
      const o=parc.get(k).clone(),v=p(s,d,-.004),sens=rnd()<.42?-1:1;
      const angle=Math.atan2(s.nz,s.nx)+(sens<0?Math.PI:0)+.051*(rnd()-.5);
      const pente=(s.est-s.y)/5.1;
      const travers=(p(section(u+.76),d).y-p(section(u-.76),d).y)/1.52;
      o.position.copy(v);
      o.rotation.set(-sens*Math.atan(travers),-angle,sens*Math.atan(pente),'YXZ');
      o.name='auto-avenue';o.userData.horsSol=true;
      vehiculeGare(data,o);
      group.add(o);
    }
  }
  for(const [a,b] of ilots){
    const debut=Math.max(a+.75,o.z+5),fin=Math.min(b-.85,142.45);
    for(let z=debut;z<fin;z+=.91+rnd()*.23){
      const s=section(z);
      for(const sens of [-1,1]){
        const v=p(s,5.84+sens*(.62+.87*rnd())),r=.59+rnd()*.28;
        const couleur=z>-156&&z<-141?0x624141:rnd()<.4?0x53652b:0x384f20;
        B.blob(v.x,v.y+.287,v.z,r,.33+rnd()*.256,r*.94,c(couleur),rnd,9,1);
        if(!low||rnd()<.63){
          const q=p(s,5.78+sens*(1.71+.28*rnd()));
          B.tuft(q.x,q.y,q.z,.46+.35*rnd(),.32,c(rnd()<.62?0x81843b:0x546629),rnd,low?23:49);
        }
      }
    }
  }
  // Clôtures basses entre les entrées visibles sur la rive ouest.
  const murs=[];
  for(const [a,b,h,vert] of [[-190,-187,.69],[-184,-160.9,.61,1],[-153.8,-146,.85],[-136.2,-122,.6,1],
    [-114,-106,.53,1],[-97,-89,.5],[-80,-62,.55],[-54,-44,.53],[-36,25,.37,1],
    [36.5,44.1,.69],[52,57,.48,1],[65,74,.48,1],[82,102,.6],[110.3,124,.66,1],[131,141,.51,1]]){
    const n=Math.ceil((b-a)/3.2);
    for(let i=0;i<n;i++){
      const m=p(section(mix(a,b,i/n)),-6.12),q=p(section(mix(a,b,(i+1)/n)),-6.12);
      const x=(m.x+q.x)/2,z=(m.z+q.z)/2,y=(m.y+q.y)/2;
      const l=m.distanceTo(q),angle=Math.atan2(q.z-m.z,q.x-m.x);
      B.box(x,y-.22,z,l,.22+h,.187,angle,c(0xb7b2a1),3);
      B.box(x,y+h,z,l+.012,.066,.247,angle,c(0x9e9989),7);
      if(!i||i===n-1){
        const t=i?q:m;
        B.box(t.x,y-.18,t.z,.308,h+.54,.31,angle,c(0xb8b3a5),3);
        B.box(t.x,y+h+.36,t.z,.347,.071,.354,angle,c(0x958e81),7);
      }
      if(vert)for(let k=0;k<3;k++){
        const t=(k+.5)/3,v=p(section(mix(m.z,q.z,t)+.93),-7.18);
        B.blob(v.x,v.y+.706,v.z,.755,.678+.26*rnd(),.85,c(0x314820).multiplyScalar(.8+.48*rnd()),rnd,9,1);
      }
      murs.push([x,z,(q.x-m.x)/l,(q.z-m.z)/l,l/2]);
    }
  }
  return (x,z)=>{
    if(z<o.z-3||z>147||x> -758||x< -819)return false;
    for(const [a,b,r] of obstacles)if((x-a)**2+(z-b)**2<r*r)return true;
    for(const [a,b,dx,dz,r] of murs){
      if(Math.abs(b-z)>r+.47||Math.abs(a-x)>1.1)continue;
      if(Math.abs((x-a)*dx+(z-b)*dz)<r+.29&&Math.abs((x-a)*dz-(z-b)*dx)<.4)return true;
    }
    return false;
  };
}
