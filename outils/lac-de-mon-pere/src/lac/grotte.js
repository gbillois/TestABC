// Au sud de la Motte, le MNT décrit la pente, mais ne peut pas représenter
// un surplomb. Une paroi en moellons et une voûte indépendante portent le lierre.
import * as T from 'three';
import {pousse,feuillesArbustes} from './shrubs.js';

const {sin,cos,hypot,PI}=Math;
const ton=(k,c)=>new T.Color(c).multiplyScalar(k);

export function soutenirGrotte(m,groupe,data,barre,rnd,low){
  const x0=2654.9,z0=540.2, sol=153.985;
  const solP=0x9c9887,grise=0x97907e;
  const cs=0x535536;
  const feuilles=[],obj=new T.Object3D(),haut=new T.Vector3(0,1,0);
  // Les bouquets sont ancrés à la surface du lierre, et non au sol.
  function lierre(x,y,z,rx,ry,rz,base=0x475f2c){
    const c=ton(.68+.46*rnd(),base);
    const volume=new T.IcosahedronGeometry(1,low?0:1);
    const v=volume.getAttribute('position'),phase=rnd()*PI*2;
    // Déformer chaque sommet à partir de sa direction pour conserver
    // les arêtes communes de l'icosaèdre non indexé.
    const rayon=(a,b,c)=>.92+.094*sin(a*8+b*5+c*3+phase)+.083*cos(b*9+c*6-phase);
    for(let i=0;i<v.count;i++){
      const dx=v.getX(i),dy=v.getY(i),dz=v.getZ(i);
      const f=rayon(dx,dy,dz);
      v.setXYZ(i,dx*rx*f,dy*ry*f,dz*rz*f);
    }
    m.add(volume,c,'tissu',[x,y,z]);
    const n=(rx*ry+rx*rz+ry*rz)*(low?48:155);
    for(let i=0;i<n;i++){
      const a=2*PI*rnd(),b=Math.acos(2*rnd()-1);
      const dx=sin(b)*cos(a),dy=cos(b),dz=sin(b)*sin(a);
      if(dz<-.17&&dy<.55)continue;
      const f=.835*rayon(dx,dy,dz)+.17*rnd();
      obj.position.set(x+rx*dx*f,y+ry*dy*f,z+rz*dz*f);
      obj.quaternion.setFromUnitVectors(haut,new T.Vector3(dx,dy+.29,dz).normalize());
      obj.rotateY(rnd()*2*PI);
      obj.scale.setScalar((.81+.74*rnd())*(low?1.18:1));
      obj.updateMatrix();
      feuilles.push([obj.matrix.clone(),c.clone().multiplyScalar(.69+rnd()*.82)]);
    }
  }

  function mur(a,b){
    const [xa,za,ya]=a,[xb,zb,yb]=b,dx=xb-xa,dz=zb-za,L=hypot(dx,dz);
    const u=dx/L,v=dz/L,t=-Math.atan2(dz,dx);
    const bas=Math.min(data.heightAt(xa,za),data.heightAt(xb,zb))-.56;
    const h=Math.min(ya,yb);
    const p=(s,y,e)=>[xa+u*s-v*e,y,za+v*s+u*e];
    const g=new T.BoxGeometry(L+.011,h-bas,1.44);
    const q=g.attributes.position;
    for(let i=0;i<q.count;i++)if(q.getY(i)>0)
      q.setY(i,q.getY(i)+(q.getX(i)<0?ya:yb)-h);
    g.computeVertexNormals();
    m.add(g,0x645f52,'tissu',p(.5*L,(h+bas)/2,-.704),[0,t,0]);
    barre(p(0,bas,0),p(L,bas,0),h-bas,.31,'soutènement');
    for(let y=bas;y<Math.max(ya,yb);){
      let s=0;
      const hauteur=.221+rnd()*.162;
      while(L-s>.08){
        const w=Math.min(L-s,.25+rnd()*.64);
        const sommet=ya+(yb-ya)*(s+.5*w)/L;
        const dy=Math.min(hauteur,sommet-y);
        const [px,,pz]=p(s+.5*w,0,.1);
        if(dy>.074&&y+dy>data.heightAt(px,pz)-.03){
          const c=ton(.69+.535*rnd(),rnd()<.17?0xa69374:grise);
          m.box(p(s+.5*w,y+dy*.5,-.047+.079*rnd()),[w-.014,dy-.012,.258],c,'tissu',0,[.052*rnd(),t,.042*rnd()-.021,'YXZ']);
        }
        s+=w;
      }
      y+=hauteur;
    }
    for(let s=.17;s<L;s+=.482+rnd()*.195){
      const h=ya+(yb-ya)*s/L;
      const [x,y,z]=p(s,h-.127,-.103);
      lierre(x,y,z,.482+rnd()*.326,.294+rnd()*.71,.568+rnd()*.495);
      const bout=h-.46-(.333+1.93*rnd())*(.62+sin(x*1.94)*.39);
      for(let v=h-.55;v>bout;v-=.342)lierre(x+.18*sin(v*4),v,z+.342,.17+.18*rnd(),.413,.289);
    }
  }
  const murs=[
    [[2644.9,538.14,155.16],[2647.4,539.07,157.06],[2650.4,539.42,158.64],[2652.82,z0,159.24]],
    [[2656.98,z0,159.46],[2661.1,539.69,159.16],[2664.7,538.41,157.56],[2667.7,536.17,156.1],[2672.6,532,155.25]]
  ];
  for(const ouvrage of murs)for(let i=1;i<ouvrage.length;i++)mur(ouvrage[i-1],ouvrage[i]);

  for(let i=0;i<5;i++){
    const z=541.99-.354*i;
    m.box([x0,153.18+.161*i-.046,z-.321],[4.26,.414,.642],ton(.92+.115*rnd(),solP),'tissu');
  }
  // La bouche de la voûte reste dans l'ombre. Sa face présente de vrais
  // claveaux disposés en éventail autour de la courbe, sur deux piédroits.
  const yc=sol+1.72;
  const rayon=1.96;
  barre([x0-2,sol,z0-.18],[x0+2,sol,z0-.18],4.79,.32,'grotte');
  alcove(m,x0,sol,z0,rnd,low);

  m.box([x0,yc+3.03,z0-.364],[4.56,2.214,.786],0x6f674e,'tissu');
  for(const signe of [-1,1]){
    for(let i=0;i<6;i++)m.box([x0+signe*(rayon+.19),sol+i*.29+.143,z0+.005],
      [.439,.28,.812],ton(.74+.43*rnd(),solP),'tissu');
    m.box([x0+signe*1.914,yc+1.06,z0-.4],[.921,2.18,.74],0x655f50,'tissu');
  }
  for(let i=0;i<21;i++){
    const a=PI*(i+.5)/21;
    const p=(r,h)=>[x0+r*cos(a),yc+r*sin(a),z0+h];
    m.box(p(2.15,.048),[i===10?.592:.502,.319,.814],ton(.75+.352*rnd(),0xb9ae95),'tissu',0,[0,0,a]);
    if(i%2===0)lierre(...p(2.552,.066),.552,.51,.51,cs);
    if(i%3===0)lierre(...p(3.2,-.479),.707,.675,.717);
    m.box(p(1.86,-.032),[.25,.285,.212],0x473f34,'tissu',0,[0,0,a]);
  }
  for(let i=0;i<44;i++){
    const x=x0+(rnd()-.5)*5,z=538.15+rnd()*1.89;
    lierre(x,Math.max(159.42,data.heightAt(x,z)+.1),z,.54,.66,.68);
  }

  for(const [x,z,k] of [[2646.61,540.89,1.35],[2651.6,540.67,.88]]){
    const y=data.heightAt(x,z), c=0xafa692;
    for(const [h,w,d] of [[-.04,1.29,.34],[.241,1.047,.25],[.733,.862,.794],[1.174,1.024,.164]])
      m.box([x,y+k*h,z],[w*k,k*d,w*k],c,'tissu');
    m.box([x,y+.744*k,z+.437*k],[.483*k,.493*k,.028],0x72654a,'trim');
    m.box([x,y+1.96*k,z],[.152*k,1.426*k,.142*k],c,'tissu');
    m.box([x,y+2.251*k,z],[1.052*k,.141*k,.13*k],c,'tissu');
    data.contacts.tronc(x,y,z,.628*k,2.64*k);
  }
  for(let i=0;i<12;i++){
    const x=2658.04+i*.586,z=541.51-.237*i;
    lierre(x,data.heightAt(x,z)+.451,z,.68,.622,.71,0x485a28);
  }
  // Ronce et petits feuillus sur la rupture de pente en contrebas
  // du belvédère, selon les zones sombres de la verticale IGN.
  for(const [a,b,n,largeur] of [
    [[2663.6,538.14],[2675.6,531.78],16,2.4],
    [[2675.6,531.78],[2672.5,524.6],11,1.77],
    [[2672.5,524.6],[2672.8,518.8],6,1.54],
    [[2644.4,538.4],[2653.75,536.17],9,1.78],
    [[2653.6,536.4],[2661.1,536.54],12,1.36]
  ]){
    for(let i=0;i<n;i++){
      const x=a[0]+(b[0]-a[0])*i/n+(rnd()-.5)*largeur;
      const z=a[1]+(b[1]-a[1])*i/n+(rnd()-.5)*largeur;
      const h=.55+.94*rnd(),r=.61+.69*rnd();
      const y=data.heightAt(x,z);
      const c=rnd()>.5?0x536d35:0x69763b;
      lierre(x,y+.13*h,z,r,h,.85*r,c);
      for(let j=0;j<3;j++){
        const a=2.4*j+rnd(),d=.55*r+.4*rnd();
        lierre(x+cos(a)*d,y+.41*h*rnd(),z+sin(a)*d,r*.62,h*(.45+rnd()*.46),r*.62,c);
      }
    }
  }
  const plantes=new T.InstancedMesh(pousse(),feuillesArbustes(),feuilles.length);
  for(const [i,[mat,c]] of feuilles.entries()){
    plantes.setMatrixAt(i,mat);plantes.setColorAt(i,c);
  }
  plantes.name='lierre-grotte';plantes.layers.set(1);
  plantes.receiveShadow=true;
  groupe.add(plantes);
}

// L'arc de la chapelle est un autre ouvrage. Dans la grotte, la photo de
// Haute-Saône Tourisme montre une grille basse, des ex-voto et un autel.
function alcove(m,x,y,z,rnd,low){
  const pierre=0x5d5649,fer=0x313530;
  const boite=(u,v,t,w,h,d,c)=>m.box([x+u,y+v,z+t],[w,h,d],c,'tissu');
  boite(0,-.124,-1,4.26,.24,2.43,pierre);
  boite(0,1.72,-2.16,4.69,3.98,.52,0x383128);
  const voute=new T.CylinderGeometry(1.959,1.959,2.32,26,1,true,-PI*.5,PI)
    .rotateX(-PI/2).translate(x,y+1.72,z-.96);
  m.add(voute,0x4d483b,'tissu');
  for(const d of [-1,1])boite(d*2,.862,-1,.292,1.83,2.32,pierre);
  for(let i=-6;i<=6;i++){
    for(let j=0;j<12;j++){
      const h=.34+j*.258,u=i*.274;
      if(u*u+(Math.max(0,h-1.6))**2>3.18||rnd()<.15)continue;
      boite(u,h,-1.89,.187+.072*rnd(),.18+.052*rnd(),.044,ton(.37+.69*rnd(),0x988e78));
    }
  }
  boite(0,.485,-1.27,1.39,.97,.731,0xb6ab8e);
  boite(0,.951,-1.27,1.59,.138,.936,0xbdb9aa);
  boite(0,.145,-1.27,1.59,.246,.931,0x766c57);
  boite(0,.54,-.891,.026,.438,.033,fer);
  boite(0,.627,-.89,.25,.034,.033,fer);
  const couleur=0xe6e1d3;
  const robe=new T.LatheGeometry([[0,0],[.28,.01],[.265,.141],[.188,.66],[.151,.893],[.177,1.05],[.101,1.158],[.113,1.279],[.067,1.353],[0,1.395]]
    .map(([r,v])=>new T.Vector2(r,v)),14);
  m.add(robe,couleur,'tissu',[x,y+1.028,z-1.437]);
  for(const d of [-1,1]){
    m.cylinder([x+.124*d,y+2.068,z-1.43],[x+.313*d,y+1.801,z-1.267],.055,couleur,'tissu',8);
    for(let i=0;i<5;i++){
      const u=x+d*(.28+i*.088);
      m.cylinder([u,y+1.026,z-1.108],[u,y+1.077+.086*rnd(),z-1.108],.038,i%2?0xa63321:0xefcd99,'tissu',7);
    }
  }
  for(const h of [.119,1.16,1.36])boite(0,h,.099,3.85,.042,.053,fer);
  for(let i=-13;i<=13;i++){
    const u=i*.143,h=1.469+(i%3===0?.085:0);
    boite(u,h*.5,.103,.024,h,.024,fer);
    if(!low)m.add(new T.ConeGeometry(.041,.107,4),fer,'trim',[x+u,y+h+.031,z+.103]);
  }
}
