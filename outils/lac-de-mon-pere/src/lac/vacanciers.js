// En coordonnées du groupe de la serviette, +z pointe vers l'eau.
// Le bassin, les épaules et les talons ne sont pas au même niveau.
import * as T from 'three';
import {vestiaire,choisirTenue} from './vestiaire.js';

const {sin,cos,atan2,PI}=Math;
const v=(x,y,z)=>new T.Vector3(x,y,z);

export function versEau(x,z,contours) {
  let cap=0, meilleur=Infinity;
  for(const p of contours) for(let i=0,j=p.length-1;i<p.length;j=i++) {
    const [a,b]=p[j],u=p[i][0]-a,w=p[i][1]-b;
    const t=T.MathUtils.clamp(((x-a)*u+(z-b)*w)/(u*u+w*w||1),0,1);
    const dx=a+t*u-x,dz=b+t*w-z,d=dx*dx+dz*dz;
    if(d<meilleur){meilleur=d;cap=atan2(dx,dz);}
  }
  return cap;
}

// Plan tangent de la serviette. Garder la longueur du corps et suivre
// la pente du sable dans les deux sens, y compris au niveau de la tête.
export function appuiServiette(data,x,z,cap,piscine) {
  const cadre=new T.Group();
  if(piscine)return cadre;
  const c=cos(cap),s=sin(cap);
  const sol=(a,b)=>data.groundAt(x+a*c+b*s,z+b*c-a*s);
  const dx=(sol(.34,0)-sol(-.34,0))/.68;
  const dz=(sol(0,.8)-sol(0,-.8))/1.6;
  cadre.quaternion.setFromUnitVectors(v(0,1,0),v(-dx,1,-dz).normalize());
  return cadre;
}

export function tenueBain(nom,kind,alea) {
  const t=choisirTenue(nom,'course',{},alea);
  const nage=kind==='nage'||kind==='bassin';
  const lycra=alea()<(nage?.24:.13);
  t.modele=lycra?'surf':nom==='aventurier'?'bain':'nage';
  t.lunettes=!nage&&alea()<.4;
  t.taille=.954+.099*alea();
  // Les coiffures ne s'enfoncent pas dans la serviette.
  t.coiffe=nom==='aventurier'?alea()<.33?'barbe':'court':
    kind==='allonge'||nage?'chignon':alea()<.55?'queue':'volume';
  const [haut,,galon,empiecement]=t.couleurs;
  t.couleurs=[haut,lycra?empiecement:haut,galon,empiecement,galon];
  return t;
}

function allonger(H,phase) {
  const {P,J,os,groupe:q}=H, grand=H.nom==='aventurier';
  const a=phase%1, sym=cos(phase)>0?1:-1;
  q.rotation.x=-PI/2;
  q.position.set(0,grand?.153:.149,.855);
  for(const s of [-1,1]){
    const cote=s===1?'Left':'Right', b=n=>os[J[cote+n]];
    const courbe=s===sym&&a>.39;
    // Un genou relevé ou les jambes détendues, pieds tournés vers
    // l'extérieur. La flexion se referme à la cheville.
    const pli=courbe?.48+.33*a:.034;
    const relever=grand?(courbe?.027:.025):courbe?.092+.034*a:.042;
    b('UpLeg').rotation.set(-pli-relever,s*(courbe?.103:.24),s*(grand?-.027:.029),'ZXY');
    b('Leg').rotation.x=pli*2.013;
    b('Foot').rotation.set(.64-pli,s*.162,s*.05);
    const main=s===-sym&&a<.65;
    const angle=(grand?1.31:1.173)+.098*a;
    b('Arm').rotation.set(main?.085:.15,0,-s*angle);
    b('ForeArm').rotation.set(s*(main?.77:1.03),-s*(main?.86:.082),-s*(main?1.46:.124),'ZYX');
    b('Hand').rotation.y=s*(main?.282:.083);
  }
  os[J.Hips].position.copy(P[J.Hips]);
  const souffle=t=> {
    const f=sin(t*1.78+phase);
    os[J.Spine1].rotation.x=-.008-.006*f;
    os[J.Spine2].rotation.x=.01+.004*f;
    os[J.Neck].rotation.set(grand?-.037:.089,.12*sym,0);
    os[J.Head].rotation.set(.022,sym*(.08+.22*a)+.038*sin(t*.4+phase),0);
  };
  return souffle;
}

function asseoir(H,phase) {
  const {P,J,os,groupe:q}=H;
  const y=P[J.Hips].y-P[J.LeftUpLeg].y+.125;
  const grand=H.nom==='aventurier',bras=grand?.272:.196;
  q.position.z=-.307;
  H.asseoir({bassin:v(0,y,0),dos:new T.Euler(grand?.21:.303,0,0),tete:new T.Euler(.06,0,0),jambes:'tailleur',
    mainG:v(bras,.181,.22),mainD:v(-bras,.196,.231),
    poleG:v(1,-1,-.38),poleD:v(-1,-1,-.26),
    paumeG:v(0,-1,0),paumeD:v(0,-1,0),serre:.33});
  return t=>{
    os[J.Head].rotation.set(.046+.043*cos(t*.58+phase),.34*sin(t*.33+phase),0);
    os[J.Spine1].rotation.x=(grand?.071:.106)+.012*cos(t*1.57+phase);
  };
}

function surPlace(H,phase) {
  const {J,os}=H;
  const cycle=1.96+.34*cos(phase);
  const bras=[-1,1].map(s=>{
    const cot=s>0?'Left':'Right', b=n=>os[J[cot+n]].rotation;
    return {s,ep:b('Arm'),coude:b('ForeArm'),main:b('Hand'),han:b('UpLeg'),genou:b('Leg'),pied:b('Foot')};
  });
  return t=>{
    const f=t*cycle+phase;
    os[J.Spine].rotation.x=.132+.032*sin(f);
    os[J.Head].rotation.set(-.112,.38*sin(f*.203),0);
    for(const {s,ep,coude,main,han,genou,pied} of bras) {
      // Godille avec les mains et ciseaux en opposition.
      const k=f+.15*s, a=sin(k), b=cos(k);
      ep.set(-.241,-s*(.472+.526*a),-s*(.521+.13*b));
      coude.set(s*1.04,-s*(.953-.213*a),s*(.476+.192*b),'ZYX');
      main.set(0,s*.26*a,s*.192);
      han.set(-.483+.331*b*s,s*.193,.33*s);
      genou.x=1.02-.45*s*a;
      pied.x=.344+.16*b*s;
    }
  };
}

export function vacancier(H,pl) {
  const {kind,ph,tenue}=pl;
  vestiaire(H).changer(tenue);
  H.groupe.scale.setScalar(tenue.taille);
  const animer=kind==='allonge'?allonger(H,ph):
    kind==='assis'?asseoir(H,ph):
    kind==='debout'?((t,dt)=>H.allure(dt,0)):surPlace(H,ph);
  animer(0,0);
  return animer;
}
