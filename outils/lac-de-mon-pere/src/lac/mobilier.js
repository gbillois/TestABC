// Petit mobilier des espaces publics. Même implantation pour le rendu et
// les contacts. Une boîte par panneau de grillage, même à contre-jour.
import * as T from 'three';
import {model} from './models.js';
import {seeded} from './props/outils.js';
import {grillage} from './cloture-base.js';
import {plantShrubs} from './shrubs.js';

export const teinteFer=0x304c42;
const {sin,cos,hypot}=Math;
const haut=([x,y,z],h)=>[x,y+h,z];
const interp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function mobilier(data,low,nom){
  const m=model(low),groupe=new T.Group();
  groupe.name=nom;groupe.userData.sansContact=true;
  const sol=data.groundAt;
  const point=([x,z])=>[x,sol(x,z),z];
  const pos=[],uv=[],buissons=[];
  const rnd=seeded(436+nom.length);
  function obstacle(a,b,h,e,label=nom){
    const dx=b[0]-a[0],dz=b[2]-a[2],dy=Math.abs(b[1]-a[1]);
    const [x,y,z]=interp(a,b,.5);
    const pose=new T.Matrix4().makeRotationY(-Math.atan2(dz,dx)).setPosition(x,y+h/2,z);
    data.contacts.boite(pose,[0,0,0],[hypot(dx,dz),h+dy,e],label);
  }
  function poteau(x,z,r,h,c=teinteFer){
    const y=sol(x,z);
    m.cylinder([x,y-.164,z],[x,y+h,z],r,c,'trim',8);
    data.contacts.tronc(x,y-.13,z,r,h+.13,nom);
    return y;
  }
  // X à droite, Z devant, azimut mesuré depuis l'est vers le sud.
  function repere(x,z,a=0,y=sol(x,z)){
    const c=cos(a),s=sin(a);
    return (u,h,v)=>[x+c*u-s*v,y+h,z+s*u+c*v];
  }
  function panneau(a,b,base,sommet){
    const d=hypot(a[0]-b[0],a[2]-b[2]),h=sommet-base;
    if(d<.05)return;
    const A=haut(a,base),B=haut(b,base),C=haut(a,sommet),D=haut(b,sommet);
    pos.push(...A,...C,...B,...B,...C,...D);
    uv.push(0,0,0,h,d,0,d,0,0,h,d,h);
  }
  function cloture(ligne,h=1.13,style='grille',pas=2.53){
    const bois=style==='bois',c=bois?0x81694e:teinteFer,mat=bois?'tissu':'trim';
    for(let i=1;i<ligne.length;i++){
      const a=ligne[i-1],b=ligne[i],l=hypot(b[0]-a[0],b[1]-a[1]);
      const n=Math.max(1,Math.ceil(l/pas));
      let p=point(a);
      for(let j=0;j<=n;j++){
        const q=point(interp(a,b,j/n));
        if(i===1||j){
          m.cylinder(haut(q,-.192),haut(q,h+.042),bois?.064:.031,c,mat,7);
          if(!bois)m.cylinder(haut(q,h+.029),haut(q,h+.058),.034,0x263933,'rubber',7);
        }
        if(j){
          obstacle(p,q,h,bois?.137:.055,'clôture');
          if(bois){
            for(const dy of [.476,.907])m.cylinder(haut(p,h*dy),haut(q,h*dy),.052,c,mat,7);
          }else{
            panneau(p,q,.021,h);
            if(style==='rigide')m.cylinder(haut(p,h),haut(q,h),.024,c,mat,6);
          }
        }
        p=q;
      }
    }
  }

  function banc(x,z,a,dossier=true){
    const p=repere(x,z,a),c=0x845d43;
    for(const s of [-1,1]){
      const u=s*.75;
      for(const d of [-.186,.186])m.cylinder(p(u,-.151,d),p(u,.444,d),.03,teinteFer,'trim',7);
      if(dossier)m.cylinder(p(u,.38,-.194),p(u,.927,-.301),.027,teinteFer,'trim',7);
      m.cylinder(p(u,.403,-.229),p(u,.403,.219),.035,teinteFer,'trim',7);
      for(const t of [-1,1])m.cylinder(p(u,-.046,t*.184),p(u,.056,t*.184),.074,0x747463,'tissu',8);
    }
    for(let i=0;i<5;i++){
      const v=-.192+.097*i;
      m.box(p(0,.456,v),[1.914,.051,.086],i%2?c:0x956746,'tissu',0,[0,-a,0]);
    }
    if(dossier)for(let i=0;i<3;i++){
      const v=.612+.116*i;
      m.box(p(0,v,-.189-i*.031),[1.923,.101,.047],i%2?0x8e6043:c,'tissu',0,[-.254,-a,0,'YXZ']);
      if(!low)for(const e of [-.75,.75])
        m.cylinder(p(e,v,-.189-i*.031),p(e,v,-.157-i*.031),.009,0x5e5446,'trim',6);
    }
    obstacle(p(-.963,0,-.041),p(.963,0,-.041),dossier?.93:.48,.522,'banc');
  }

  function poubelle(x,z){
    const y=poteau(x,z,.095,.786),c=0x425549;
    m.cylinder([x,y+.12,z],[x,y+.777,z],.234,c,'rubber',14);
    m.cylinder([x,y+.772,z],[x,y+.792,z],.211,0x1d2121,'rubber',14);
    m.add(new T.TorusGeometry(.244,.027,6,16).rotateX(Math.PI/2),c,'trim',[x,y+.785,z]);
    if(!low)for(let i=0;i<13;i++){
      const a=i/13*2*Math.PI,u=x+.232*sin(a),v=z+.232*cos(a);
      m.cylinder([u,y+.149,v],[u,y+.746,v],.011,0x587362,'trim',5);
    }
    data.contacts.tronc(x,y,z,.25,.79,'corbeille');
  }

  function haie(ligne,h,r){
    for(let i=1;i<ligne.length;i++){
      const a=ligne[i-1],b=ligne[i],n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/(r*1.13));
      let p=point(a);
      for(let j=0;j<=n;j++){
        const q=point(interp(a,b,j/n));
        if(j)obstacle(p,q,h,r*1.71,'haie');
        if(i===1||j){
          const x=q[0]+.23*r*(rnd()-.5),y=q[1]+h*.37,z=q[2]+.23*r*(rnd()-.5);
          const rx=r*(1+.189*rnd()),ry=h*(.491+.18*rnd()),rz=r*(.93+.191*rnd());
          const color=new T.Color(rnd()<.48?0x455b2b:0x54672c).multiplyScalar(.84+.29*rnd());
          buissons.push({x,y,z,rx,ry,rz,color});
          m.add(new T.IcosahedronGeometry(1,1).scale(rx,ry,rz),color,'tissu',[x,y,z]);
        }
        p=q;
      }
    }
  }

  function finir(){
    if(pos.length){
      const grill=grillage(pos,uv);
      grill.material.color.setHex(teinteFer);
      grill.layers.set(1);
      groupe.add(grill);
    }
    if(buissons.length)plantShrubs(groupe,buissons,low);
    const statique=m.finish(nom+' • ouvrages');
    for(const o of statique.children)o.castShadow=o.receiveShadow=true;
    groupe.add(statique);
    return groupe;
  }
  return {m,groupe,point,repere,obstacle,poteau,panneau,cloture,banc,poubelle,haie,finir};
}
