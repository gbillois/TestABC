// Collisions de la promenade, en mètres. L'index est construit une fois
// avec les triangles des objets fixes (y compris les maillages fusionnés).
// Les portes et les personnes décrivent leur empreinte à chaque image.
// Rendu, changement de LOD et orientation de la caméra en sont indépendants.
import * as T from 'three';
const R=.282, CELL=1.6, MARGE=.52;
const {floor,min,max,abs,sqrt}=Math;
const cle=(i,j)=>i+65536*j;
const cellule=(x,z)=>cle(floor(x/CELL),floor(z/CELL));
const clip=t=>Math.max(0,Math.min(1,t));
const TAILLE=12, LOT=4096;

function distance2(x,z,u,v) {
  const d=u*u+v*v,t=d>1e-12?clip((x*u+z*v)/d):0;
  return (x-t*u)**2+(z-t*v)**2;
}

// Distance signée entre deux capsules dans le plan de marche. À vélo
// l'axe suit les deux roues, même perpendiculairement à la trajectoire.
function espace(x,z,dx,dz,r,u,v) {
  const determinant=dx*v-dz*u;
  if(abs(determinant)>1e-10){
    const a=(u*z-v*x)/determinant,b=(dx*z-dz*x)/determinant;
    if(a>=0&&a<=1&&b>=0&&b<=1)return -r;
  }
  return sqrt(min(distance2(x,z,u,v),distance2(x+dx,z+dz,u,v),
    distance2(-x,-z,dx,dz),distance2(u-x,v-z,dx,dz)))-r;
}

export function ecartJoueur(j,x,z,r,dx=0,dz=0){
  if(!j)return Infinity;
  if(j.mode==='pied')return sqrt(distance2(j.x-x,j.z-z,dx,dz))-R-r;
  if(j.mode!=='autour')return Infinity;
  const fx=j.fx||0,fz=j.fz||0,ar=j.ar||0,l=(j.av||0)-ar;
  return espace(x-j.x-fx*ar,z-j.z-fz*ar,dx,dz,r+(j.largeur??R),l*fx,l*fz);
}

// Découper un triangle à hauteur de jambe et de tête : on peut passer
// sous une avancée ou franchir le seuil d'une porte sans traverser son
// montant. Six points au maximum dans les deux tampons réutilisés.
function couper(p,n,q,h,sens){
  let j=0;
  let a=n-3;
  for(let b=0;b<n;b+=3){
    const avant=sens*(p[a+1]-h),apres=sens*(p[b+1]-h);
    if((avant<0)!==(apres<0)) {
      const t=avant/(avant-apres);
      q[j++]=p[a]+t*(p[b]-p[a]);q[j++]=h;
      q[j++]=p[a+2]+t*(p[b+2]-p[a+2]);
    }
    if(apres>=0){q[j++]=p[b];q[j++]=p[b+1];q[j++]=p[b+2];}
    a=b;
  }
  return j;
}

export function creerContacts(){
  const cases=new Map(),lots=[],noms=[],disques=new Map();
  const mobiles=[],sources=[],indexes=new WeakSet();
  let faces=0,fixes=0,nbMobiles=0;
  function ranger(table,id,x0,z0,x1,z1){
    const imin=floor((x0-MARGE)/CELL),imax=floor((x1+MARGE)/CELL);
    const jmin=floor((z0-MARGE)/CELL),jmax=floor((z1+MARGE)/CELL);
    for(let i=imin;i<=imax;i++)for(let j=jmin;j<=jmax;j++){
      const k=cle(i,j);
      let list=table.get(k);
      if(!list){list=[];table.set(k,list);}
      list.push(id);
    }
  }
  function triangle(a,b,c,nom){
    const bas=min(a.y,b.y,c.y),haut=max(a.y,b.y,c.y);
    // Le sommet de la Motte se trouve 162 m au-dessus du lac.
    if(haut<.19||(bas>11&&a.x<2500)||haut-bas<.004)return;
    const u=b.x-a.x,v=b.y-a.y,w=b.z-a.z,x=c.x-a.x,y=c.y-a.y,z=c.z-a.z;
    // Faces pratiquement horizontales : déjà prises en compte par le
    // sol de marche. Garder les chants des plateaux et les dossiers.
    const nx=v*z-w*y,ny=w*x-u*z,nz=u*y-v*x;
    if(nx*nx+nz*nz<.42*ny*ny+1e-14)return;
    const k=faces%LOT*TAILLE;
    if(!k)lots.push(new Float32Array(LOT*TAILLE));
    const t=lots[lots.length-1];
    t[k]=a.x; t[k+1]=a.y; t[k+2]=a.z;
    t[k+3]=b.x;t[k+4]=b.y;t[k+5]=b.z;
    t[k+6]=c.x;t[k+7]=c.y;t[k+8]=c.z;
    t[k+9]=bas;t[k+10]=haut;t[k+11]=nom;
    ranger(cases,faces++,min(a.x,b.x,c.x),min(a.z,b.z,c.z),max(a.x,b.x,c.x),max(a.z,b.z,c.z));
  }
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),mat=new T.Matrix4();
  function maillage(o,m,nom){
    const g=o.geometry,idx=g.index,p=g.attributes.position;
    if(!p)return;
    const N=idx?idx.count:p.count;
    for(let j=0;j+2<N;j+=3){
      a.fromBufferAttribute(p,idx?idx.getX(j):j).applyMatrix4(m);
      b.fromBufferAttribute(p,idx?idx.getX(j+1):j+1).applyMatrix4(m);
      c.fromBufferAttribute(p,idx?idx.getX(j+2):j+2).applyMatrix4(m);
      triangle(a,b,c,nom);
    }
  }
  function visiter(o,nom){
    if(o.isSkinnedMesh||o.userData.contactMobile||o.userData.obstacle||o.userData.sansContact)return;
    if(o.name)nom=o.name;
    if(o.isMesh&&!indexes.has(o)&&!o.material.transparent&&o.material.colorWrite){
      indexes.add(o);
      const id=noms.length;noms.push(nom||'décor');
      if(o.isInstancedMesh) {
        for(let i=0;i<o.count;i++){
          o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld);
          maillage(o,mat,id);
        }
      } else maillage(o,o.matrixWorld,id);
    }
    for(const child of o.children)visiter(child,nom);
  }
  function decor(...racines){
    for(const o of racines){o.updateWorldMatrix(true,true);visiter(o,o.name);}
  }
  // Enveloppe mesurée dans le repère du modèle. La même transformation
  // que pour l'instance visuelle applique l'orientation et le dévers.
  const cube=new T.BoxGeometry(1,1,1);
  function boite(pose,centre,taille,nom) {
    const id=noms.length;
    noms.push(nom);
    mat.makeScale(...taille).setPosition(...centre).premultiply(pose);
    maillage({geometry:cube},mat,id);
  }
  function tronc(x,y,z,r,h,nom='arbre') {
    ranger(disques,{x,y,z,r,h,nom},x-r,z-r,x+r,z+r);
    fixes++;
  }
  // Même mise à l'échelle et même rotation que le bois rendu. Le
  // disque protège le collet, les tronçons incluent les fûts inclinés.
  // Ne pas condamner le passage sous une branche haute.
  function arbre(t,axes,sol) {
    const {x,y,z,h,rot,sx,sy,rayonTronc:r}=t;
    const c=sx*Math.cos(rot),s=sx*Math.sin(rot);
    const a=r+.36;
    const pied=min(y-.3*sy,sol(x-a,z),sol(x+a,z),sol(x,z-a),sol(x,z+a));
    tronc(x,pied,z,r,y+h-pied);
    for (const {pts,radii} of axes) for(let j=1;j<pts.length;j++) {
      let u=pts[j-1],v=pts[j];
      if(u.y>v.y)[u,v]=[v,u];
      if(u.y*sy>4.5)continue;
      const rayon=max(radii[j-1],radii[j])*sx;
      if(rayon<.036)continue;
      const X=x+c*u.x-s*u.z,Z=z+s*u.x+c*u.z;
      const U=x+c*v.x-s*v.z,V=z+s*v.x+c*v.z;
      if(max(Math.hypot(X-x,Z-z),Math.hypot(U-x,V-z))+rayon<=r+.024)continue;
      const d={x:X,y:y+u.y*sy,z:Z,h:(v.y-u.y)*sy,dx:U-X,dz:V-Z,r:rayon};
      ranger(disques,d,min(X,U)-rayon,min(Z,V)-rayon,max(X,U)+rayon,max(Z,V)+rayon);
    }
  }
  function mobile(x,y,z,r,nom,dx=0,dz=0,h=1.76) {
    const m=mobiles[nbMobiles]??={};
    m.x=x;m.y=y;m.z=z;m.r=r;m.h=h;m.nom=nom;
    m.dx=dx;m.dz=dz;m.portee=r+MARGE+max(abs(dx),abs(dz));
    nbMobiles++;
  }
  function preparer(joueur,avecPassants=true) {
    nbMobiles=0;
    for(const {source,passant} of sources)if(avecPassants||!passant)source(mobile,joueur);
  }
  function suivre(source,passant=false){sources.push({source,passant});}
  function ecartMobile(x,y,z,r,dx=0,dz=0) {
    let d=Infinity;
    for(let i=0;i<nbMobiles;i++){
      const m=mobiles[i];
      if(m.y+m.h<y+.2||m.y>y+1.79)continue;
      d=min(d,espace(x-m.x,z-m.z,dx,dz,r+m.r,m.dx,m.dz));
    }
    return d;
  }
  // Capsule dans l'axe du corps. Le centre du pied est à l'origine
  // pour une personne debout, au milieu de la serviette si allongée.
  function personne(g,r=.295,av=0,ar=0,h=1.76,actif=null,passant=false) {
    g.userData.contactMobile=true;
    suivre(deposer=>{
      if(!g.visible||!g.parent?.visible||actif&&!actif())return;
      const {x,y,z}=g.position;
      const dx=Math.sin(g.rotation.y),dz=Math.cos(g.rotation.y);
      deposer(x-dx*ar,y,z-dz*ar,r,g.name||'personne',dx*(av+ar),dz*(av+ar),h);
    },passant);
  }

  // Distance d'un pas à l'obstacle et normale de contact. Les deux
  // pieds partagent un disque d'épaules. La composante tangentielle
  // reste libre, même si le trottoir n'est pas parallèle aux axes.
  const p=new Float64Array(18),q=new Float64Array(18);
  let x,z,ux,uz,rayon,blocage,nx,nz,objet;
  function segment(ax,az,dx,dz,r,nom){
    const d2=dx*dx+dz*dz;
    const f=d2<1e-12?0:clip(((x-ax)*dx+(z-az)*dz)/d2);
    const X=x-ax-f*dx,Z=z-az-f*dz;
    const produit=ux*X+uz*Z;
    if(produit>=0)return;
    const ft=d2<1e-12?0:clip(f+((x+ux-ax-f*dx)*dx+(z+uz-az-f*dz)*dz)/d2);
    if((x+ux-ax-ft*dx)**2+(z+uz-az-ft*dz)**2>=(rayon+r)**2)return;
    const d=sqrt(X*X+Z*Z);
    if(d<1e-8)return;
    // Si une personne vient d'apparaître à cet endroit, autoriser
    // le dégagement, sans pousser le joueur ni le téléporter.
    const correction=-produit/d-max(0,d-rayon-r);
    if(correction>blocage){
      nx=X/d;nz=Z/d;blocage=correction;objet=nom;
    }
  }
  function chercher(bas,haut,fixe){
    blocage=1e-7;
    const cell=cellule(x,z);
    const troncs=disques.get(cell);
    if(troncs)for(const o of troncs){
      if(o.y+o.h<bas||o.y>haut)continue;
      if(o.dx==null)segment(o.x,o.z,0,0,o.r,o.nom);
      else {
        const debut=o.h>1e-6?max(0,(bas-o.y)/o.h):0;
        const fin=o.h>1e-6?min(1,(haut-o.y)/o.h):1;
        segment(o.x+debut*o.dx,o.z+debut*o.dz,(fin-debut)*o.dx,(fin-debut)*o.dz,o.r,'arbre');
      }
    }
    if(!fixe)for(let i=0;i<nbMobiles;i++){
      const o=mobiles[i];
      if(abs(x-o.x)>o.portee||abs(z-o.z)>o.portee||o.y+o.h<bas||o.y>haut)continue;
      segment(o.x,o.z,o.dx,o.dz,o.r,o.nom);
    }
    const ids=cases.get(cell);
    if(!ids)return;
    for(let i=0;i<ids.length;i++){
      const id=ids[i],t=lots[floor(id/LOT)],k=id%LOT*TAILLE;
      if(t[k+10]<bas||t[k+9]>haut)continue;
      const ax=t[k],az=t[k+2],bx=t[k+3],bz=t[k+5],cx=t[k+6],cz=t[k+8];
      if(min(ax,bx,cx)>x+MARGE||max(ax,bx,cx)<x-MARGE||
         min(az,bz,cz)>z+MARGE||max(az,bz,cz)<z-MARGE)continue;
      let n=9;
      for(let j=0;j<9;j++)p[j]=t[k+j];
      if(t[k+9]<bas)n=couper(p,n,q,bas,1);
      else for(let j=0;j<9;j++)q[j]=p[j];
      if(!n)continue;
      if(t[k+10]>haut)n=couper(q,n,p,haut,-1);
      const points=t[k+10]>haut?p:q;
      for(let j=0,a=n-3;j<n;a=j,j+=3){
        segment(points[a],points[a+2],points[j]-points[a],points[j+2]-points[a+2],0,noms[t[k+11]]);
      }
    }
  }
  const pas={x:0,z:0,objet:null};
  // Bras de caméra : sonder un tube fin entre l'épaule et la caméra,
  // à la hauteur du regard à chaque pas. Pas de zoom pour un banc bas.
  function recul(px,py,pz,X,Y,Z,mur) {
    const n=Math.max(1,Math.ceil(Math.hypot(X-px,Y-py,Z-pz)/.144));
    ux=(X-px)/n;uz=(Z-pz)/n;rayon=.197;
    for(let i=0;i<n;i++) {
      x=px+i*ux;z=pz+i*uz;
      const y=py+(Y-py)*(i+.5)/n;
      if(mur?.(x+ux,z+uz,y))return i/n;
      chercher(y-.217,y+.217,false);
      if(blocage>1e-7)return i/n;
    }
    return 1;
  }
  // Pas d'au plus 15 cm (camera.js). Contraindre les deux directions
  // indépendantes d'un angle, puis arrêter si l'espace est fermé.
  function avancer(px,py,pz,dx,dz,r=R,fixe=false,seuil=.239) {
    x=px;z=pz;ux=dx;uz=dz;rayon=r;objet=null;
    for(let i=0;i<4&&ux*ux+uz*uz>1e-13;i++){
      chercher(py+seuil,py+1.734,fixe);
      if(blocage<=1e-7)break;
      ux+=nx*blocage;uz+=nz*blocage;
      if(i===3||ux*dx+uz*dz<=0){ux=uz=0;break;}
    }
    pas.x=ux;pas.z=uz;pas.objet=objet;
    return pas;
  }
  return {avancer,decor,boite,tronc,arbre,personne,preparer,suivre,ecartMobile,recul,
    etat:()=>({faces,troncs:fixes,cases:cases.size,mobiles:nbMobiles})};
}
