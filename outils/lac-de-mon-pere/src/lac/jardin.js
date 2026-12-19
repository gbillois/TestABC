// Le jardin, ses deux entrées et les cheminements. Les marches visibles,
// les appuis du marcheur et les collisions utilisent les mêmes cotes.
import * as T from 'three';
import {angle, monde, local, point, marche, numero, fin} from './maison-bleue.js';
import {portillon, jardin, coinEst, coinOuest, fondMuret} from './impasse.js';
import {fondJardin} from './fond-jardin.js';
import {vehiculeGare} from './vehicles.js';

const couleur=h=>new T.Color(h);
const blanc=couleur(0xecebe4), inox=couleur(0xa6a7a0), metal=couleur(0x515047);
const chene=couleur(0x60412e), pierre=couleur(0xbeb39a), terre=couleur(0x5d4934);
const [uP,vP]=local(...portillon);
const haut=1.054, giron=.364, n=11;
const longueur=haut+giron*n;
const vPortail=19.32, gauche=-7.26, droite=-2.886;
const entree=(u,v)=>u>=-9.03+1.77*T.MathUtils.smoothstep(v,16.24,19.28) && u<=droite;
const dansCour=(u,v)=>v>=4.15 && (v<vPortail ? entree(u,v) :
  v<21.38 && u>=-8.92 && u<=-1.72);
const terrasse=(u,v)=> (u> -3.58 && u<8.57 && v>4.13 && v<6.36 && u+v<13.36)
  || (u>6.97 && u<8.57 && v> -4.18 && v<=4.13);

export function abords(B,group,data,{cylAxis,van,portes,rnd,low}){
  const g=(u,v)=>data.groundAt(...monde(u,v));
  const sol=(x,z)=>data.accotements.niveau(x,z)??data.groundAt(x,z);
  const tube=(a,b,R,co=metal,pat=0,n=8)=>cylAxis(B,point(...a),point(...b),R,co,pat,n);
  const bloc=(u,v,y,l,d,h,c,pat=0,rot=angle)=>B.box(...xyz(u,v,y),l,h,d,rot,c,pat);
  function xyz(u,v,y){const [x,z]=monde(u,v);return [x,y,z];}
  const obstacle=[];
  function barrer(a,b,r=.25){
    const dx=b[0]-a[0],dz=b[1]-a[1],inv=1/Math.max(1e-8,dx*dx+dz*dz);
    obstacle.push({x:a[0],z:a[1],dx,dz,inv,r2:r*r});
  }
  function bloque(x,z){
    if(x<-805||x> -761||z< -262||z> -223)return false;
    for(const o of obstacle){
      const a=x-o.x,b=z-o.z;
      const t=T.MathUtils.clamp((a*o.dx+b*o.dz)*o.inv,0,1);
      if((a-t*o.dx)**2+(b-t*o.dz)**2<o.r2)return true;
    }
    return false;
  }
  const niveauP=sol(portillon[0]+.23,portillon[1]+.05)+.007;
  const h0=g(uP-longueur,vP)+.045;
  const niveau=k=>T.MathUtils.lerp(niveauP,h0,k/n);
  const largeur=.526;
  const axe=u=>vP-.79*T.MathUtils.smoothstep(14.03-u,0,3.8);
  function solPortillon(x,z){
    if(x< -802||x> -761||z< -256||z> -223)return null;
    const [u,v]=local(x,z);
    if(u>=4.152 && u<fin&&v>=-5.571&&v<=-4.204)return marche(numero(u));
    const d=uP-u;
    if(d>-.037&&d<longueur&&Math.abs(v-vP)<largeur+.047)
      return niveau(T.MathUtils.clamp(Math.ceil((d-haut)/giron),0,n));
    if(u>=fin && u<uP-longueur+.04 && Math.abs(v-axe(u))<largeur)return g(u,v)+.032;
    if(dansCour(u,v)||terrasse(u,v))return g(u,v)+.021;
    // Pas de « marche » sur les massifs ou les pieds du mobilier.
    if(u>=-9 && u<22.6 && v>=-5.68&&v<19.76)return data.groundAt(x,z);
    return null;
  }

  // Surfaces drapées. Découpage en bandes pour que la différence avec la
  // grille du terrain reste millimétrique, même au débouché du portail.
  function dalle(a,b,gauche,droite,co,pat,relief=.021,pas=.3) {
    const rows=Math.ceil((b-a)/pas);
    const cols=Math.ceil(Math.max(droite(a)-gauche(a),droite(b)-gauche(b))/pas);
    function rang(i){
      const v=T.MathUtils.lerp(a,b,i/rows);
      return Array.from({length:cols+1},(_,j)=>{
        const u=T.MathUtils.lerp(gauche(v),droite(v),j/cols);
        return {p:point(u,v,g(u,v)+relief),uv:[u,v]};
      });
    }
    let prev=rang(0);
    for(let i=1;i<=rows;i++){
      const next=rang(i);
      for(let j=0;j<cols;j++){
        const a=[prev[j],prev[j+1],next[j+1],next[j]];
        B.quad(...a.map(q=>q.p),co,pat,a.map(q=>q.uv));
      }
      prev=next;
    }
  }
  dalle(-4.18,4.14,()=>6.98,()=>8.57,couleur(0xbeb092),17);
  dalle(4.14,6.36,()=>-3.586,v=>Math.min(8.57,13.36-v),couleur(0xbeb092),17);
  dalle(4.156,vPortail,v=>-9.03+1.77*T.MathUtils.smoothstep(v,16.24,19.28),v=>v<6.36?-3.586:droite,couleur(0xb4a995),18,.021,.229);
  // Deux retours arrondis depuis chaque pilier jusqu'à l'alignement
  // de la rue. Même section pour la maçonnerie et le béton à son pied.
  const retour=(u,fin)=>{
    const [a,b]=local(...fin);
    const cote=Math.sign(a-u), rayon=Math.abs(u-a);
    const ligne=[[u,vPortail],[u,b-rayon]];
    for(let i=1;i<=9;i++){
      const t=i*Math.PI/18;
      ligne.push([a-cote*rayon*Math.cos(t),b-rayon*(1-Math.sin(t))]);
    }
    return ligne;
  };
  const gaucheCour=retour(gauche,coinOuest),droiteCour=retour(droite,coinEst);
  function seuil(i,j) {
    const a=gaucheCour[i],b=droiteCour[i],t=j/26;
    const u=T.MathUtils.lerp(a[0],b[0],t), v=T.MathUtils.lerp(a[1],b[1],t);
    return point(u,v,g(u,v)+.021);
  }
  const ciment=couleur(0xb8ae9a);
  for(let i=1;i<gaucheCour.length;i++)for(let j=0;j<26;j++) {
    const ps=[seuil(i-1,j),seuil(i-1,j+1),seuil(i,j+1),seuil(i,j)];
    B.quad(...ps,ciment,7,ps.map(p=>[p.x,p.z]));
  }
  // Dalles de raccord à l'escalier du perron et accès à la porte basse.
  function chemin(a,b,axe,largeur) {
    const N=Math.ceil((b-a)/.33);
    const coin=(u,sg)=>{const v=axe(u)+sg*largeur;return point(u,v,g(u,v)+.031);};
    for(let i=0;i<N;i++) {
      const u1=a+(b-a)*i/N,u2=a+(b-a)*(i+1)/N;
      B.quad(coin(u1,-1),coin(u2,-1),coin(u2,1),coin(u1,1),couleur(0x977965),19,
        [[u1,0],[u2,0],[u2,2*largeur],[u1,2*largeur]]);
    }
  }
  chemin(fin,uP-longueur+.019,axe,largeur);
  dalle(-4.215,-3.246,()=>8.57,()=>13.2,couleur(0x977965),19,.029);
  dalle(-4.859,-4.215,()=>10.25,()=>11.56,couleur(0x977965),19,.029);
  // Escalier bas vu depuis l'étage. La dalle de tête est au niveau
  // du trottoir. Chaque nez de marche recouvre la contremarche.
  for(let i=0;i<=n;i++){
    const l=i?giron:haut;
    const u=uP-(i?haut+(i-.5)*giron:haut*.5), h=niveau(i);
    bloc(u,vP,h-.226,l,largeur*2,.193,couleur(0x776b56),7);
    bloc(u-.007,vP,h-.045,l+.013,largeur*2+.024,.045,couleur(0xa29983).multiplyScalar(.92+.129*rnd()),4);
    if(i===0)for(let k=1;k<7;k++)bloc(uP-k*l/7,vP,h-.001,.008,largeur*2,.004,metal);
  }
  for(const cote of [-1,1]){
    const v=vP+cote*(largeur+.031);
    const x0=uP-haut+.08,x1=uP-longueur+.05;
    tube([x0,v,niveauP+.881],[x1,v,h0+.881],.021,metal);
    tube([x0,v,niveauP+.319],[x1,v,h0+.319],.012,metal);
    for(let i=0;i<=3;i++){
      const u=T.MathUtils.lerp(x0,x1,i/3),h=niveau(n*i/3);
      tube([u,v,h-.109],[u,v,h+.888],.017,metal);
      bloc(u,v,h-.077,.093,.074,.061,metal);
    }
    barrer(monde(x0,v),monde(x1,v),.136);
  }
  barrer(monde(4.185,-5.514),monde(fin-.231,-5.514),.16);
  barrer(monde(7.06,-4.268),monde(fin-.31,-4.268),.16);
  barrer(monde(4.191,-4.286),monde(4.191,-5.514),.17);

  // Clôture. Maçonnerie à sommet droit par pan, chaperon débordant,
  // deux lisses du côté jardin et lattes de chêne à sommet en pointe.
  const pied=(p)=>sol(...p);
  const V=(a,y)=>new T.Vector3(a[0],y,a[1]);
  function mur(a,b,y0,y1,angles) {
    const dx=b[0]-a[0],dz=b[1]-a[1], L=Math.hypot(dx,dz), rot=Math.atan2(dz,dx);
    const q=(t,v=0)=>{
      const direction=angles ? T.MathUtils.lerp(angles[0],angles[1],t) : rot;
      return [a[0]+dx*t-Math.sin(direction)*v,a[1]+dz*t+Math.cos(direction)*v];
    };
    const y=t=>T.MathUtils.lerp(y0,y1,t);
    function bande(h0,h1,d,co,pat,off=0){
      const pt=(t,s,h)=>V(q(t,s*d*.5+off),y(t)+h);
      for(const e of [-1,1]){
        const j=e<0?0:1,k=1-j;
        const face=[pt(j,e,h0),pt(k,e,h0),pt(k,e,h1),pt(j,e,h1)];
        if(angles){
          const n=i=>new T.Vector3(e*Math.sin(angles[i]),0,-e*Math.cos(angles[i]));
          const uv=face.map(p=>[p.x+p.z,p.y]);
          B.tri(face[0],face[1],face[2],co,pat,uv[0],uv[1],uv[2],[n(j),n(k),n(k)]);
          B.tri(face[0],face[2],face[3],co,pat,uv[0],uv[2],uv[3],[n(j),n(k),n(j)]);
        }else{
          B.quad(...face,co,pat);
          B.quad(pt(j,e,h0),pt(j,e,h1),pt(j,-e,h1),pt(j,-e,h0),co,pat);
        }
      }
      B.quad(pt(0,-1,h1),pt(1,-1,h1),pt(1,1,h1),pt(0,1,h1),co,pat);
    }
    bande(-1.51,-.066,.207,blanc,15);
    bande(-.066,0,.276,couleur(0xdcdad0),7);
    for(const h of [.121,.393])bande(h,h+.089,.038,chene,4,.034);
    const m=Math.round(L/.181);
    for(let i=0;i<m;i++){
      const t=(i+.5)/m,[x,z]=q(t,-.012),h=y(t)+.688+.013*rnd();
      const co=chene.clone().multiplyScalar(.765+.467*rnd());
      B.box(x,y(t)+.031,z,.082,h-y(t)-.031,.033,rot,co,4,false);
      const sommet=(e,s)=>V(q(t+e*.041/L,-.012+s*.0165),h+(1-Math.abs(e))*.051);
      for(const e of [-1,1]){
        B.tri(sommet(-1,e),sommet(1,e),sommet(0,e),co,4,[0,0],[.082,0],[.041,.051]);
        B.quad(sommet(e,-1),sommet(0,-1),sommet(0,1),sommet(e,1),co,4);
      }
    }
    barrer(a,b,.242);
  }
  const pilier=(q,y,rot,H)=>{
    const [x,z]=q;
    B.box(x,y-1.026,z,.398,1.026+H,.403,rot,blanc,15);
    B.box(x,y+H,z,.465,.038,.462,rot,pierre,7);
    B.box(x,y+H+.038,z,.538,.065,.531,rot,blanc,7);
    B.box(x,y+H+.103,z,.401,.033,.41,rot,blanc,7);
    barrer(q,q,.32);
  };
  const bout=(v)=>monde(uP,vP+v);
  const rive=[bout(.858),jardin[1],jardin[2],jardin[3],coinEst];
  const hauteurs=[niveauP+.529,niveauP+.532,pied(rive[2])+.522,pied(rive[3])+.522,2.48];
  mur(jardin[0],bout(-.858),pied(jardin[0])+.53,niveauP+.529);
  for(let j=1;j<rive.length;j++)mur(rive[j-1],rive[j],hauteurs[j-1],hauteurs[j]);
  for(const side of [-1,1])pilier(bout(.731*side),niveauP,angle,1.265);
  pilier(jardin[0],pied(jardin[0]),angle,1.338);
  portes.push({hinge:bout(-.538),end:bout(.538),y:niveauP-.143,style:'bois',hauteur:1.239,
    dedans:monde(uP-1,vP),nom:'portillon',angle:1.52});
  // Boîte aux lettres encastrée, volet, étiquette neutre et sonnette.
  bloc(uP+.207,vP-.733,niveauP+.786,.048,.29,.298,chene,4);
  bloc(uP+.249,vP-.733,niveauP+.993,.04,.268,.044,metal);
  bloc(uP+.237,vP-.733,niveauP+.837,.021,.137,.069,couleur(0xdedbc8));
  bloc(uP+.217,vP+.73,niveauP+.959,.054,.072,.118,inox);
  bloc(uP+.25,vP+.73,niveauP+.97,.017,.041,.035,metal);
  bloc(3.43,20.329,1.908,.425,.196,.396,couleur(0xc9c6bc),3);

  const h=1.897;
  for(const [ligne,fin] of [[gaucheCour,2.616],[droiteCour,2.48]]){
    const centre=monde(...ligne[0]);
    pilier(centre,h,angle,1.475);
    for(let i=1;i<ligne.length;i++){
      const altitude=j=>T.MathUtils.lerp(2.42,fin,j/(ligne.length-1));
      const direction=j=>angle+Math.PI/2+(ligne===gaucheCour ? 1 : -1)*Math.max(0,j-1)*Math.PI/18;
      mur(monde(...ligne[i-1]),monde(...ligne[i]),altitude(i-1),altitude(i),[direction(i-1),direction(i)]);
    }
  }
  portes.push({hinge:monde(gauche+.154,vPortail),end:monde(droite-.154,vPortail),
    y:h+.009,style:'coulissant',hauteur:1.287,dedans:monde(-5,17),nom:'portail-allee'});
  mur(coinOuest,fondMuret,2.616,2.772);
  // Gorge du rail, bande de roulement inox et butée, sur la partie
  // utile et sous le refoulement. Les roues du vantail suivent ce rail.
  bloc(-7.133,vPortail-.3,h-.012,8.396,.118,.023,metal);
  bloc(-7.133,vPortail-.3,h+.011,8.396,.025,.018,inox);
  bloc(-11.324,vPortail-.3,h,.051,.157,.129,metal);
  // Pierre calcaire à joints décalés. Les deux soutènements suivent la
  // pente, les lits ont des longueurs indépendantes et une arase plane.
  function soutenement(u,debut,fin,rel,hauteur,n) {
    const cap=(u,v)=>g(u,v)+hauteur;
    const large=.243;
    for(let j=0;j<n;j++){
      let v=debut;
      while(v<fin-.001){
        const vv=Math.min(fin,v+.283+.464*rnd());
        const a=v+.001,b=vv-.001;
        if(b>a){
          const center=u+(rnd()-.5)*.032;
          const co=pierre.clone().multiplyScalar(.572+.652*rnd());
          const t=(j-n)*rel;
          const pt=(v,s,h)=>point(center+s*large,v,cap(u,v)+t+h);
          const faces=(e)=>B.quad(pt(a,e,0),pt(b,e,0),pt(b,e,rel-.004),pt(a,e,rel-.004),co,7);
          faces(-.5);faces(.5);
          for(const v of [a,b])B.quad(pt(v,-.5,0),pt(v,.5,0),pt(v,.5,rel),pt(v,-.5,rel),co,7);
          if(j===n-1)B.quad(pt(a,-.52,rel),pt(b,-.52,rel),pt(b,.52,rel),pt(a,.52,rel),pierre,7);
        }
        v=vv;
      }
    }
    barrer(monde(u,debut),monde(u,fin),.202);
  }
  soutenement(-3.13,6.431,18.998,.132,.408,5);
  soutenement(-9.037,1.14,16.66,.155,.646,6);
  // Deux bandes de vivaces dans les plates-bandes de la terrasse.
  function plateBande(u0,v0,u1,v1) {
    dalle(v0,v1,()=>u0,()=>u1,terre,7,.161);
    for(const u of [u0,u1]) {
      const n=Math.ceil((v1-v0)/.472);
      for(let i=0;i<n;i++){
        const v=v0+(i+.5)*(v1-v0)/n;
        bloc(u,v,g(u,v)-.079,.113,(v1-v0)/n-.003,.315,pierre.clone().multiplyScalar(.84+.242*rnd()),7);
      }
    }
    for(const v of [v0,v1])bloc((u0+u1)/2,v,g((u0+u1)/2,v)-.08,u1-u0,.141,.32,pierre,7);
    for(let k=0;k<(u1-u0)*(v1-v0)*4.3;k++){
      const u=u0+.127+rnd()*(u1-u0-.254),v=v0+.102+rnd()*(v1-v0-.204);
      const [x,z]=monde(u,v),y=g(u,v)+.137;
      B.tuft(x,y,z,.22+rnd()*.244,.107,couleur(k%2?0x718036:0x51632b),rnd,24);
      if(k%2===0) {
        const a=new T.Vector3(x,y,z),b=a.clone().add(new T.Vector3(rnd()*.12,.3+rnd()*.263,.062));
        cylAxis(B,a,b,.005,couleur(0x596534),0,4);
        const teinte=couleur([0xb75043,0xe4c583,0xa59fc3,0xf5ebca][k/2%4]);
        for(let l=0;l<5;l++){
          const A=l*Math.PI*.4;
          B.tri(b,b.clone().add(new T.Vector3(.048*Math.sin(A),.014,.048*Math.cos(A))),
            b.clone().add(new T.Vector3(.049*Math.sin(A+1.28),.012,.049*Math.cos(A+1.28))),teinte,0,[0,0],[1,0],[0,1]);
        }
      }
    }
  }
  plateBande(-2.844,6.553,-1.944,17.844);
  plateBande(-2.667,4.433,-.807,5.11);
  // Banc de l'autre côté de l'allée, vue sur le jardin.
  const bx=-8.613,bz=6.522,bg=g(bx,bz)+.02;
  for(let i=0;i<5;i++)bloc(bx-.195+i*.092,bz,bg+.413,.082,1.529,.039,blanc,4);
  for(let i=0;i<4;i++)bloc(bx-.191-i*.018,bz,bg+.539+i*.105,.042,1.529,.093,blanc,4);
  for(const e of [-.614,.614]){
    for(const u of [-.157,.159])bloc(bx+u,bz+e,bg-.023,.054,.068,.445,inox);
    tube([bx-.157,bz+e,bg+.39],[bx-.261,bz+e,bg+.886],.021,inox);
    bloc(bx,bz+e,bg+.364,.445,.069,.056,blanc);
  }
  // Camping-car, nez vers le portail. Mesurer la pente sur l'empattement
  // au lieu de suspendre toutes les roues au-dessus du point le plus haut.
  const cc=van('capucine',0xf1efe7,0x3d5c3a),u=-6.688,v=13.827;
  cc.position.copy(point(u,v,g(u,v)+.03));
  cc.rotation.set(0,-Math.PI/2-angle,Math.atan((g(u,v+1.89)-g(u,v-1.89))/3.78),'YXZ');
  vehiculeGare(data,cc);
  cc.name='camping-car-maison';
  group.add(cc);

  // Arbre taillé en plateau devant l'angle sud du pignon. Un tronc
  // et des fourches visibles sous le volume compact du feuillage.
  const a=10.63,b=2.98,y=g(a,b);
  const arbuste=(u,v,h,r,t,f,pigment)=>{
    B.blob(...xyz(u,v,g(u,v)+h),r,t,f,couleur(pigment),rnd,9,2);
  };
  tube([a,b,y-.11],[a-.063,b+.071,y+1.182],.108,chene,20,10);
  for(let i=0;i<17;i++) {
    const r=1.433*Math.sqrt(i/17),u=a+r*Math.cos(i*2.4),v=b+r*Math.sin(i*2.4);
    tube([a-.063,b+.071,y+.897],[u,v,y+2.118],.036,chene,20);
    arbuste(u,v,2.079-.13*r,.697,.636,.634,i%3?0x588020:0x719035);
  }
  barrer(monde(a,b),monde(a,b),.272);
  barrer([-774.3,-234.4],[-774.3,-234.4],.414);
  for(const [u,v] of [[-.992,7.877],[2.935,8.489],[.978,16.664]])barrer(monde(u,v),monde(u,v),.192);
  for(const [x,z,r,h] of [[-764.2,-245.965,.729,1.56],[-765.24,-243.85,.424,.73],[-767.97,-236.81,.765,1.23],
    [-768.83,-229.185,.833,1.41],[-773.12,-243.15,.505,.814],[-770.71,-246.85,.334,.596]]){
    const [u,v]=local(x,z);
    arbuste(u,v,h*.335,r,h*.716,r*.863,0x597328);
  }
  for(let i=0;i<9;i++){
    const x=-767.47+.217*Math.cos(i*2.39),z=-241.35+.221*Math.sin(i*2.39);
    B.tuft(x,data.groundAt(x,z),z,.652+.425*rnd(),.35,couleur(i%2?0x798335:0x506323),rnd,54);
  }
  fondJardin(B,group,{g,barrer,tube,bloc,low});
  return {solPortillon,bloque};
}
