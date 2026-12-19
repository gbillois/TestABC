// Modules de glisse, calés sur les traces claires de l'orthophoto.
// Le profil de roulement et le profil de marche partagent les mêmes
// coupes. Les côtés sont fermés, sauf aux extrémités basses.
import * as T from 'three';
import {mobilier} from './mobilier.js';

const acier=0x9ca3a2,fonce=0x374043,rouille=0x71443a;
const {sin,cos,PI}=Math;
export function creerSkate(data,low){
  const B=mobilier(data,low,'skatepark');
  const {m,repere,obstacle}=B, pistes=[];
  function module(x,z,a,largeur,H,demi,plateau,arrondi,dos){
    const c=cos(a),s=sin(a),p=repere(x,z,a),y=data.groundAt(x,z),b=largeur/2;
    const haut=dos?0:plateau;
    const depart=dos?-plateau:-demi;
    const fin=demi;
    const profil=[[depart,dos?H:.015]];
    if(!dos)profil.push([-haut,H]);
    profil.push([haut,H]);
    const n=arrondi?(low?10:17):1;
    for(let i=1;i<=n;i++){
      const t=i/n;
      // Raccord horizontal en pied de quart. À la lèvre, la tôle
      // se retourne sur le tube de coping.
      const f=arrondi?.36*t+.64*(1-cos(PI*t*.5)):t;
      profil.push([haut+f*(fin-haut),.015+(H-.015)*(arrondi?1-cos((1-t)*PI*.5):1-t)]);
    }
    const rail=(u,v0,v1,h)=>{
      const pied=p(u,.016,v0),bout=p(u,.016,v1);
      m.cylinder(p(u,h,v0),p(u,h,v1),.039,acier,'chrome',8);
      for(const v of [v0+.18,v1-.18]){
        m.cylinder(p(u,H-.02,v),p(u,h,v),.03,fonce,'trim',7);
        m.cylinder(p(u,H,v),p(u,H+.025,v),.093,fonce,'trim',7);
      }
      obstacle(pied,bout,h,.1,'main courante');
    };
    const plan=(e,f,r,t,c)=>m.box(p(e,f,r),t,c,'trim',0,[0,-a,0]);
    const surface=(A,D,G,J,N,teinte)=>{
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute([...A,...D,...G,...J],3));
      const d=new T.Vector3().subVectors(new T.Vector3(...D),new T.Vector3(...A));
      const sens=d.cross(new T.Vector3(...G).sub(new T.Vector3(...A))).dot(new T.Vector3(...N));
      g.setIndex(sens<0?[0,2,1,2,0,3]:[0,1,2,2,3,0]);
      g.computeVertexNormals();m.add(g,teinte,'trim');
    };
    for(let j=1;j<profil.length;j++){
      const [v0,h0]=profil[j-1],[v1,h1]=profil[j],haut=h1===H&&h0===H;
      const ton=haut?0x656462:arrondi?0xb5b6b3:0x9fa19f;
      if(!arrondi||haut)
        surface(p(-b,h0,v0),p(-b,h1,v1),p(b,h1,v1),p(b,h0,v0),[0,1,0],ton);
      for(const signe of [-1,1]){
        const u=signe*b;
        surface(p(u,-.047,v0),p(u,h0,v0),p(u,h1,v1),p(u,-.047,v1),
          [signe*c,0,signe*s],0x383d41);
        m.cylinder(p(u,h0,v0),p(u,h1,v1),.024,acier,'trim',6);
      }
    }
    if(arrondi){
      const pos=[],faces=[];
      for(let j=1;j<profil.length;j++){
        const [v,h]=profil[j],i=2*(j-1);
        pos.push(...p(-b,h,v),...p(b,h,v));
        if(i)faces.push(i-2,i,i+1,i-2,i+1,i-1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      g.setIndex(faces);g.computeVertexNormals();m.add(g,0x939695,'trim');
      for(let i=1,k=Math.ceil(largeur/2.48);i<k;i++){
        const u=-b+largeur*i/k;
        for(let j=2;j<profil.length;j++){
          const [v,h]=profil[j-1],[w,r]=profil[j];
          m.cylinder(p(u,h,v),p(u,r,w),.006,0x656868,'trim',4);
        }
      }
    }
    // Profilés et brides des tôles, joints perpendiculaires au roulement.
    for(const signe of [-1,1]){
      const u=signe*b;
      const n=Math.ceil((fin-depart)/1.27);
      for(let j=0;j<n;j++){
        const v=depart+(fin-depart)*j/n,w=depart+(fin-depart)*(j+1)/n;
        const haut=v=>{
          for(let k=1;k<profil.length;k++){
            const [a,h]=profil[k-1],[b,g]=profil[k];
            if(v<=b)return h+(v-a)*(g-h)/(b-a);
          }
          return .015;
        };
        m.cylinder(p(u,.022,v),p(u,haut(v),v),.029,fonce,'trim',6);
        m.cylinder(p(u,.022,v),p(u,haut(w),w),.018,0x626663,'trim',6);
      }
      obstacle(p(u,0,depart+(dos?0:.335)),p(u,0,fin-.335),H,.082,'flanc de rampe');
      m.cylinder(p(u,.04,depart),p(u,.04,fin),.029,fonce,'trim',6);
      if(dos)rail(u,depart,0,H+1.068);
      if(!low)for(const [v,h] of profil)
        m.cylinder(p(u*.951,h-.012,v),p(u*.951,h+.005,v),.014,fonce,'trim',6);
    }
    for(const v of dos?[0]:[-haut,haut])
      m.cylinder(p(-b,H+.006,v),p(b,H+.006,v),.039,acier,'chrome',10);
    if(dos){
      plan(0,H/2,depart,[largeur,H,.055],fonce);
      for(const h of [H+.11,H+1.072])plan(0,h,depart,[largeur+.08,.06,.062],acier);
      for(let i=0,k=Math.ceil(largeur/1.82);i<=k;++i){
        const u=-b+i*largeur/k;
        plan(u,H*.5+.52,depart-.037,[.064,H+1.1,.07],fonce);
      }
      B.panneau(p(-b,0,depart),p(b,0,depart),H+.16,H+1.062);
      obstacle(p(-b,0,depart),p(b,0,depart),H+1.1,.09,'garde-corps');
    }else{
      // Sur la table centrale, le petit rail descend de part et d'autre.
      const u=-b+.323;
      const pts=profil.map(([v,h])=>p(u,h+.368,v));
      for(let i=0;i<pts.length;i++){
        const [v,h]=profil[i];
        m.cylinder(p(u,h,v),pts[i],.023,rouille,'trim',6);
        if(i)m.cylinder(pts[i-1],pts[i],.038,acier,'trim',8);
      }
      obstacle(p(u,0,depart),p(u,0,fin),H+.386,.09,'barre de glisse');
    }
    pistes.push({x,y,z,c,s,b,profil});
  }
  module(-739.13,180.36,-.699,10.07,1.708,2.973,1.22,true,true);
  module(-728.67,186.06,.853,4.2,1.604,2.719,1.227,true,true);
  module(-756.41,197.67,-2.047,3.376,.962,2.42,1.14,false,true);
  module(-743.92,192.65,-2.049,3.31,.663,3.231,1.057,false,false);
  // Petit curb à distance du module central.
  const a=-.411,p=repere(-749.36,198.41,a);
  m.box(p(0,.154,0),[4.21,.33,.447],0x86554a,'trim',.021,[0,-a,0]);
  for(const s of [-1,1])m.box(p(0,.328,s*.208),[4.232,.057,.063],acier,'chrome',0,[0,-a,0]);
  obstacle(p(-2.123,0,0),p(2.123,0,0),.34,.46,'curb');
  function sol(x,z){
    if(x< -761||x> -723||z<175||z>202)return;
    for(const t of pistes){
      const u=(x-t.x)*t.c+(z-t.z)*t.s;
      if(Math.abs(u)>t.b)continue;
      const v=-(x-t.x)*t.s+(z-t.z)*t.c;
      if(v<t.profil[0][0])continue;
      for(let i=1;i<t.profil.length;i++){
        const [b,h]=t.profil[i];
        if(v>b)continue;
        const [a,g]=t.profil[i-1];
        return t.y+g+(v-a)*(h-g)/(b-a);
      }
    }
  }
  return {groupe:B.finir(),sol};
}
