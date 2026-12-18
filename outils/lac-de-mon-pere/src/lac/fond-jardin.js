// Côté opposé à l'impasse, dans le repère du faîtage. La limite est
// cadastrale, les hauteurs sont des coupes du MNH IGN (pas de 50 cm).
// Petits volumes en bois estimés de part et d'autre du soupirail.
import * as T from 'three';
import {monde,point} from './maison-bleue.js';
import {seeded} from './props/outils.js';
import {feuillesArbustes} from './shrubs.js';

export const appentis=[
  {u:-2.405,largeur:1.817,saillie:.915,haut:1.994,portes:2},
  {u:1.473,largeur:1.287,saillie:.759,haut:1.673,portes:1}
];
const c=h=>new T.Color(h);
const acier=c(0x484742),zinc=c(0x898c88),ombre=c(0x392c22),calcaire=c(0xaaa18c);
const mur=-4.2;

function abri(B,{g,barrer,bloc,tube},modele,rnd){
  const {u,largeur:w,saillie:d,haut,portes}=modele;
  const a=u-w/2,b=u+w/2,v=mur-d;
  const seuil=Math.max(g(a,mur),g(b,mur),g(a,v),g(b,v))+.059;
  const h=seuil+haut, y=z=>h+.248*(z-v);
  const bois=(k=1)=>c(0x956f4e).multiplyScalar(k*(.87+.28*rnd()));
  // Semelle débordante, sablières sur cale, fond obscur entre les lames.
  bloc(u,mur-d*.5-.061,seuil-.257,w+.132,d+.128,.257,calcaire,7);
  bloc(u,mur-d*.5,seuil,w-.044,d-.042,haut-.035,ombre,4);
  bloc(u,v+.012,seuil+.016,w,.082,.07,bois(.58),4);
  for(const x of [a,b]) {
    const s=Math.sign(x-u);
    for(const z of [v+.042,mur-.041])
      bloc(x-s*.02,z,seuil+.019,.079,.081,y(z)-seuil-.031,bois(.8),4);
    // Clins horizontaux jusqu'au rampant, coupe biaise sur la dernière lame.
    const plan=(z,t)=>point(x+s*.014,z,t);
    for(let base=seuil+.072;base<y(mur);base+=.131){
      const debut=Math.max(v,(base-h)/.248+v);
      if(debut>=mur-.001)break;
      const bout=Math.min(base+.127,y(mur));
      const q=bois(.84);
      const flanc=(z,t)=>point(x+s*.029,z,t);
      const coupe=Math.max(debut,Math.min(mur,v+(bout-h)/.248));
      if(coupe<mur-.001) {
        B.quad(plan(coupe,base),plan(mur,base),flanc(mur,bout),flanc(coupe,bout),q,4);
        B.quad(flanc(coupe,bout),flanc(mur,bout),plan(mur,bout),plan(coupe,bout),bois(.61),4);
      }
      if(coupe>debut+.001){
        const bas=Math.max(0,y(debut)-base);
        B.tri(plan(debut,base),plan(coupe,base),flanc(coupe,bout),q,4,[0,0],[coupe-debut,0],[coupe-debut,bout-base]);
        if(bas>.001)B.tri(plan(debut,base),flanc(coupe,bout),flanc(debut,base+bas),q,4,[0,0],[coupe-debut,bout-base],[0,bas]);
      }
    }
    bloc(x,v-.019,seuil+.024,.081,.069,haut-.048,bois(.92),4);
  }
  // Encadrement, pentures, têtes de boulon et verrou au droit de la jonction.
  const largeur=(w-.096)/portes, bas=seuil+.071, linteau=h-.095;
  for(let i=0;i<portes;i++){
    const L=a+.048+i*largeur,D=L+largeur, pivot=i?D:L, sens=i?-1:1;
    const N=Math.round(largeur/.117);
    for(let k=0;k<N;k++){
      const left=L+k*largeur/N+.003,right=L+(k+1)*largeur/N-.003;
      const z=v-.028-.004*rnd(),p=(x,t)=>point(x,z,t),decal=17*rnd();
      const P=(x,t)=>[t,decal+x];
      B.quad(p(left,bas),p(right,bas),p(right,linteau),p(left,linteau),bois(),
        4,[P(left,bas),P(right,bas),P(right,linteau),P(left,linteau)]);
    }
    for(const t of [bas+.219,linteau-.207]){
      bloc(pivot+sens*.151,v-.047,t-.016,.305,.015,.037,acier);
      tube([pivot,v-.061,t-.049],[pivot,v-.061,t+.049],.015,acier);
      for(const delta of [.073,.236])tube([pivot+sens*delta,v-.05,t],[pivot+sens*delta,v-.061,t],.008,zinc);
    }
  }
  const loquet=portes===2?u:b-.145;
  bloc(loquet,v-.044,bas+.789,.143,.019,.071,acier);
  tube([loquet-.071,v-.063,bas+.826],[loquet+.083,v-.063,bas+.826],.012,zinc);
  tube([loquet-.025,v-.064,bas+.827],[loquet-.025,v-.101,bas+.768],.011,zinc);
  bloc(u,v-.012,linteau+.003,w,.113,.085,bois(.94),4);
  // Toiture en zinc à joints debout. Le solin monte contre l'enduit,
  // les planches de rive masquent le dessous de la couverture.
  const z0=v-.158, z1=mur-.006, x0=a-.094,x1=b+.094;
  const roof=(x,z,t=0)=>point(x,z,y(z)+t);
  B.quad(roof(x0,z0),roof(x0,z1),roof(x1,z1),roof(x1,z0),c(0x666967));
  B.quad(roof(x0,z0,-.045),roof(x1,z0,-.045),roof(x1,z1,-.045),roof(x0,z1,-.045),ombre,4);
  for(const x of [x0,x1])B.quad(roof(x,z0),roof(x,z1),roof(x,z1,-.099),roof(x,z0,-.099),bois(),4);
  bloc(u,z0,y(z0)-.091,x1-x0,.045,.086,bois(.81),4);
  const n=Math.ceil((x1-x0)/.451);
  for(let k=0;k<=n;k++){
    const x=T.MathUtils.lerp(x0,x1,k/n);
    tube([x,z0,y(z0)],[x,z1,y(z1)],.014,zinc);
  }
  bloc(u,z1-.017,y(z1)-.034,x1-x0,.039,.115,zinc);
  tube([x0,z0-.021,y(z0)-.022],[x1,z0-.021,y(z0)-.022],.038,zinc);
  for(let j=0;j<=4;j++){
    const x=x0+.087+(x1-x0-.174)*j/4;
    tube([x,z0+.06,y(z0)-.062],[x,z0-.05,y(z0)-.055],.007,acier);
  }
  // Éviter qu'une caméra ou une arrivée latérale entre dans le volume.
  barrer(monde(a,v),monde(b,v),.209);
  for(const x of [a,b])barrer(monde(x,v),monde(x,mur),.168);
}

// Prolonger la haie jusqu'au retour du garage. Le côté des marches
// reste dégagé. u, v, hauteur au-dessus du terrain, demi-épaisseur.
const lisiere=[
  [-9.55,1.52,1.45,.42],[-9.55,-2.16,1.91,.54],[-9.54,-6.84,2.34,.66],
  [-9.26,-8,2.45,.76],[-8.23,-8.56,2.37,.83],[-6,-8.56,2.79,.78],
  [-3.88,-8.61,3.01,.81],[-1.28,-8.52,2.9,.65],[.42,-8.25,3.43,.88],
  [4.23,-8.36,3.53,.91],[8.46,-8.36,3.28,.86],[13.2,-8.27,3.59,.94],
  [16.68,-8.31,3.36,.97],[18.75,-8.17,2.27,.77],[21.4,-7.56,1.59,.52]
];

// Une brindille de troène, à feuilles opposées repliées sur la nervure.
// Chaque instance pointe dans la direction de la pousse, pas vers la caméra.
function pousse(){
  const pos=[],nrm=[],col=[];
  function feuille(t,l,h,d){
    const v=(x,y,z)=>new T.Vector3(x,y,z);
    const pied=v(0,t,0),tip=v(l,t+h,d),mid=v(.46*l,t+h*.75,d*.48);
    const droite=v(-d,0,l).normalize().multiplyScalar(.021);
    const dir=v(3*l,.74,3*d).normalize();
    for(const s of [-1,1]){
      const bord=mid.clone().addScaledVector(droite,s);
      bord.y-=.01;
      const n=dir.clone().addScaledVector(droite,s*16).normalize();
      for(const [p,k] of [[pied,.42+t*2],[bord,.83+t*2],[tip,1.2+t*2]]){
        pos.push(...p.toArray());nrm.push(...n.toArray());col.push(k*.97,k,.89*k);
      }
    }
  }
  for(let i=0;i<4;i++){
    const t=i*.035, a=i*1.72;
    const dx=Math.cos(a)*(.085-t*.26), dz=Math.sin(a)*(.088-t*.28);
    feuille(t,dx,.05,dz);feuille(t,-dx,.049,-dz);
  }
  const geo=new T.BufferGeometry();
  for(const [key,arr] of [['position',pos],['normal',nrm],['color',col]])
    geo.setAttribute(key,new T.Float32BufferAttribute(arr,3));
  return geo;
}

function haie(B,group,{g,barrer,low},rnd){
  const branches=[],teinte=c(0x5c7732),axe=new T.Vector3(0,1,0),tmp=new T.Object3D();
  const lignes=[[-.62,-.04],[-.96,.21],[-1,.55],[-.94,.83],[-.63,.98],
    [0,1],[.66,.958],[.95,.802],[1,.47],[.97,.18],[.69,-.04]];
  // Le rideau opaque reste peu triangulé. Des bouquets en relief sont
  // distribués sur ses faces, moins denses au ras des branches basses.
  function pan(a,b,d,e,y){
    const ton=teinte.clone().multiplyScalar(.38+y*.54+.35*rnd());
    const st=p=>[p.x+p.z,p.y+.33*p.z];
    B.quad(a,b,d,e,ton,9,[st(a),st(b),st(d),st(e)]);
    const normal=e.clone().sub(a).cross(b.clone().sub(a));
    const surface=normal.length();normal.normalize();
    const n=surface*(low?31:78)*(.63+.81*y);
    for(let i=0;i<n;i++){
      const r=rnd(),t=rnd();
      tmp.position.lerpVectors(a,b,t).lerp(e.clone().lerp(d,t),r);
      tmp.position.addScaledVector(normal,rnd()*.095-.062);
      const dir=normal.clone().add(new T.Vector3(rnd()-.5,.07+rnd()*.62,rnd()-.5)).normalize();
      tmp.quaternion.setFromUnitVectors(axe,dir);
      tmp.rotateY(6.283*rnd());
      tmp.scale.setScalar((.58+.76*rnd())*(low?1.18:1));
      tmp.updateMatrix();
      branches.push([tmp.matrix.clone(),ton.clone().multiplyScalar(.68+.74*rnd())]);
    }
  }
  let prev;
  for(let i=1;i<lisiere.length;i++){
    const a=lisiere[i-1],b=lisiere[i],dx=b[0]-a[0],dz=b[1]-a[1];
    const long=Math.hypot(dx,dz), n=Math.ceil(long/.345);
    barrer(monde(...a),monde(...b),Math.min(a[3],b[3])*.9);
    for(let j=i===1?0:1;j<=n;j++){
      const [u,v,h,r]=a.map((k,m)=>T.MathUtils.lerp(k,b[m],j/n));
      const sol=g(u,v),h0=h+.081*Math.sin(u*2.52+v)+.15*(rnd()-.5);
      const bord=lignes.map(([c,t])=>{
        const rayon=r*c*(.907+.153*rnd());
        return point(u-rayon*dz/long,v+rayon*dx/long,sol+h0*t+rnd()*.136-.089);
      });
      if(prev)for(let k=1;k<bord.length;k++){
        pan(prev[k-1],bord[k-1],bord[k],prev[k],(lignes[k][1]+lignes[k-1][1])*.5);
      }
      if(!prev || (i===lisiere.length-1 && j===n))
        B.blob(...point(u,v,sol+h*.48).toArray(),r*.98,h*.57,r*.99,teinte,rnd,9,2);
      prev=bord;
    }
  }
  const pousses=new T.InstancedMesh(pousse(),feuillesArbustes(),branches.length);
  for(const [i,[mat,ton]] of branches.entries()){
    pousses.setMatrixAt(i,mat);pousses.setColorAt(i,ton);
  }
  pousses.name='troenes-jardin';
  pousses.userData.sansContact=true;
  group.add(pousses);
}

export function fondJardin(B,group,outils){
  const rnd=seeded(60247);
  for(const modele of appentis)abri(B,outils,modele,rnd);
  haie(B,group,outils,rnd);
}
