// Le vélo libre et son retour sur le tour du lac utilisent le même gabarit
// que le vélo guidé. Le point (x,z) est l'axe du pédalier, pas la roue avant.
import {appui, auSec} from './berge.js';
import {retourBarrage} from './chemin.js';
import {portillon} from './impasse.js';
import {deckAt} from './dock.js';

const {cos,sin,atan2,abs,min,max,hypot}=Math;
const angle=a=>atan2(sin(a),cos(a));
const distance=(a,b)=>hypot(a.x-b.x,a.z-b.z);

const directions=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];

// Recherche A* découpée entre les images. D'abord le retour direct dans
// le sens du guidon, puis un détour si une haie ou un bâtiment le barre.
// Les passants et les portails sont mobiles, contrôlés pendant le trajet.
function* raccord(debut,cibles,ligne) {
  for(const but of cibles)if(ligne(debut,but))return [but];
  const pas=.94, poids=1.2;
  const essais=new Map(), ouverts=[];
  const but=cibles[0];
  const proposer=(i,j,origine,cout)=>{
    const cle=i*65536+j, connu=essais.get(cle);
    if(connu&&connu.cout<=cout)return;
    const v={x:debut.x+i*pas,z:debut.z+j*pas,origine,cout,i,j,cle};
    if(origine&&!ligne(origine,v))return;
    v.note=cout+poids*distance(v,but);
    essais.set(cle,v);
    // Ordre décroissant, le meilleur candidat est en fin de tableau.
    let a=0,b=ouverts.length;
    while(a<b){
      const k=(a+b)>>1;
      if(ouverts[k].note>v.note)a=k+1;else b=k;
    }
    ouverts.splice(a,0,v);
  };
  proposer(0,0,null,0);
  for(let n=0;ouverts.length&&n<5100;n++){
    const v=ouverts.pop();
    if(v!==essais.get(v.cle))continue;
    if(n%5===0)yield;
    for(const fin of cibles){
      if(distance(v,fin)>4.4||!ligne(v,fin))continue;
      // Supprimer les angles inutiles de la grille, jamais au travers du décor.
      const trace=[fin];
      for(let t=v;t.origine;t=t.origine){
        if(!ligne(t.origine,trace.at(-1)))trace.push(t);
      }
      return trace.reverse();
    }
    for(const [x,z] of directions)proposer(v.i+x,v.j+z,v,v.cout+pas*hypot(x,z));
  }
  return null;
}

export function guidon(data,promeneurs,c) {
  const {chemin}=promeneurs, m=data.contacts;
  const P={};
  const roues=[0,0,0];
  let recherche=null,R=.338,large=false;
  // Deux demi-trains de la Rosalie. Pour le vélo, une seule colonne
  // de disques sur les deux roues et le boîtier de pédalier suffit.
  const velo=[0],voiture=[-.351,.351];
  function sec(x,z,r=R) {
    return auSec(data,x,z,r)&&!data.gardePont?.(x,z)&&!data.inBuilding?.(x,z);
  }
  function ligne(a,b) {
    const n=max(1,Math.ceil(distance(a,b)/.147)),dx=(b.x-a.x)/n,dz=(b.z-a.z)/n;
    let x=a.x,z=a.z,y=appui(data,x,z);
    for(let i=0;i<n;i++){
      const k=large?.37/Math.max(.0001,hypot(dx,dz)):0;
      if(m.avancer(x-k*dz,y,z+k*dx,dx,dz,.437,true).objet||
         large&&m.avancer(x+k*dz,y,z-k*dx,dx,dz,.437,true).objet)return false;
      x+=dx;z+=dz;
      const h=appui(data,x,z);
      if(!sec(x,z,large?.78:.43)||abs(h-y)>.218)return false;
      y=h;
    }
    return true;
  }
  function depart(s,proche) {
    large=s.type==='rosalie';R=large?.698:.338;
    const yaw=Math.PI-(c.heading||0)*Math.PI/180;
    // À pied, on enfourche le vélo là où on se trouve. Depuis un bateau,
    // une vue aérienne ou une position trop étroite, partir sur l'allée.
    if(c.mode==='pied'&&deckAt(c.x,c.z)==null&&sec(c.x,c.z)){
      for(const da of [0,.45,-.45,1.05,-1.05,1.57,-1.57,Math.PI]){
        const a=yaw+da,x=c.x,z=c.z;
        if(ligne(c,{x:x+.89*sin(a),z:z+.89*cos(a)})&&ligne(c,{x:x-.61*sin(a),z:z-.61*cos(a)})){
          Object.assign(s,{x,z,cap:a});return;
        }
      }
    }
    chemin.en(proche.s,P);
    s.x=P.x;s.z=P.z;s.cap=atan2(s.dir*P.tx,s.dir*P.tz);
  }
  function chercher(s) {
    // Quand la berge du Durgeon fait face à un autre bras d'eau, la
    // sortie est au sud par la digue. Devant la maison, se présenter
    // sur le passage piéton plutôt que viser l'allée à travers les haies.
    const via=[];
    if(s.x>845&&s.z<307&&s.z>85){
      let i=0;
      for(let j=1;j<retourBarrage.length;j++){
        const d=([x,z])=>hypot(s.x-x,s.z-z);
        if(d(retourBarrage[j])<d(retourBarrage[i]))i=j;
      }
      // Depuis la rive ouest on n'a pas à rentrer sur le tablier.
      if(s.x<1011)i=max(1,i);
      for(const [x,z] of retourBarrage.slice(i))via.push({x,z});
    }else if(s.x< -754&&s.x> -777&&s.z> -256&&s.z< -238){
      if(s.x<portillon[0]){
        if(s.x< -766)via.push({x:-767.5,z:-248.03});
        via.push({x:portillon[0],z:portillon[1]},{x:-760.4,z:-246.45});
      }
      via.push({x:-755.4,z:-243.13},{x:-747,z:-241.6},{x:-742.6,z:-240.95});
    }
    const a=via.at(-1)||s;
    const p=promeneurs.plusProche(a.x,a.z);
    const sens=sin(s.cap)*p.tx+cos(s.cap)*p.tz>=0?1:-1;
    const buts=[];
    for(const d of [min(7,max(.8,p.d*1.7)),0,12,-5,19,-13,28,-23]){
      const b=chemin.en(p.s+sens*d,{});
      const lat=sens*(large?max(0,min(.324,b.largeur/2-.951)):min(.6,b.largeur/2-.411));
      b.x+=lat*b.nx;b.z+=lat*b.nz;
      b.s=chemin.wrap(p.s+sens*d);
      buts.push(b);
    }
    s.dir=sens;s.raccord=null;s.boucle=false;s.attente=0;
    recherche=(function*(){
      const trace=[];
      let depart={x:s.x,z:s.z};
      for(const pt of via){
        if(distance(depart,pt)<.16)continue;
        const troncon=yield* raccord(depart,[pt],ligne);
        if(!troncon)return null;
        trace.push(...troncon);depart=pt;
        yield;
      }
      const fin=yield* raccord(depart,buts,ligne);
      return fin?trace.concat(fin):null;
    })();
    s.recherche=true;
  }
  function basculer(s) {
    s.auto=!s.auto;
    s.pause=false;s.defaut=false;s.recherche=false;s.raccord=null;s.boucle=false;
    recherche=null;
    if(s.auto)chercher(s);
    return s.auto;
  }
  function libre(s,dt,tourne,avant,frein) {
    c.largeur=R;c.ar=s.A.f.Ar.z-(large?.11:.116);c.av=s.A.f.Av.z+(large?.11:.116);
    c.obstacle=null;
    const limite=large?3.6:6.5;
    let vmax=limite;
    if(s.auto){
      if(frein)s.pause=true;
      else if(avant)s.pause=false;
      if(recherche){
        const fin=performance.now()+2.3;
        do{
          const etape=recherche.next();
          if(etape.done){
            recherche=null;s.recherche=false;s.raccord=etape.value;
            if(!s.raccord){s.auto=false;s.defaut=true;}
          }
        }while(recherche&&performance.now()<fin);
        if(!s.raccord){s.v=0;return;}
      }
    }
    const but=s.raccord?.[0];
    let rotation;
    if(but) {
      const d=distance(s,but), delta=angle(atan2(but.x-s.x,but.z-s.z)-s.cap);
      // Se remettre dans l'axe avant de repartir, même au demi-tour.
      rotation=Math.sign(delta)*min(abs(delta)*(-Math.expm1(-dt*7)),dt*1.67);
      const alignement=max(0,cos(delta));
      let capSuivant;
      if(s.raccord.length>1){
        const b=s.raccord[1];
        capSuivant=atan2(b.x-but.x,b.z-but.z);
      }else capSuivant=atan2(s.dir*but.tx,s.dir*but.tz);
      const virage=abs(angle(capSuivant-s.cap));
      vmax=min(limite,1.85+1.6*d+max(0,4.7-virage*6))*alignement;
      s.v=max(0,min(s.v,vmax));
    } else {
      // Un braquage progressif, moins sensible à grande vitesse.
      const demande=max(-1,min(1,tourne));
      s.braquage+=(demande-s.braquage)*(-Math.expm1(-12*dt));
      // À petite vitesse, braquer les roues avant sans faire pivoter
      // toute la voiture sur place. À vélo on peut poser le pied à terre.
      const vitesse=large?min(1.11,abs(s.v)*.55):1.9-.11*abs(s.v);
      rotation=-s.braquage*dt*vitesse*(s.v<0?-1:1);
    }
    if(frein||s.pause){
      s.recul+=s.v<=.001?dt:0;
      s.v=max(!s.auto&&s.recul>.38?-1.35:0,s.v-(s.v>0?4.6:1.75)*dt);
    }else{
      s.recul=0;
      s.v=avant||s.auto?min(vmax,s.v+(large?.9:1.8)*dt):Math.sign(s.v)*max(0,abs(s.v)-(s.v<0?2.8:.39)*dt);
    }
    let dx,dz;
    if(but){
      const k=min(1,s.v*dt/(distance(s,but)||1));
      dx=(but.x-s.x)*k;dz=(but.z-s.z)*k;
    }else{
      dx=s.v*dt*sin(s.cap+.5*rotation);dz=s.v*dt*cos(s.cap+.5*rotation);
    }
    const n=max(1,Math.ceil((hypot(dx,dz)+abs(rotation)*.85)/.105));
    m.preparer(s);
    for(let i=0;i<n;i++){
      const cap=s.cap+rotation/n,x=s.x+dx/n,z=s.z+dz/n;
      if(!passage(s,x,z,cap)){
        // Même en butée sur un obstacle, permettre de dégager le guidon.
        if(rotation&&passage(s,s.x,s.z,cap))s.cap=cap;
        s.v=0;
        break;
      }
      s.x=x;s.z=z;s.cap=cap;
    }
    if(!but)return;
    if(distance(s,but)<.001){
      s.raccord.shift();
      if(!s.raccord.length){
        s.s=but.s;s.boucle=true;s.raccord=null;
      }
    }
    s.attente=c.obstacle&&!s.pause?s.attente+dt:0;
    if(s.attente>3.5){
      s.auto=false;s.raccord=null;s.defaut=true;
    }
  }
  function passage(s,x,z,cap) {
    const fx=sin(cap),fz=cos(cap),ux=sin(s.cap),uz=cos(s.cap);
    const r=c.ar,L=c.av-r;
    const y=appui(data,x,z);
    const libre=m.ecartMobile(x+r*fx,y,z+r*fz,R,L*fx,L*fz);
    if(libre<0&&libre<m.ecartMobile(s.x+r*ux,y,s.z+r*uz,R,L*ux,L*uz)-1e-6){
      c.obstacle='passage occupé';return false;
    }
    roues[0]=c.av;roues[2]=c.ar;
    for(const u of roues)for(const l of large?voiture:velo){
      const px=s.x+u*ux-l*uz,pz=s.z+u*uz+l*ux,X=x+u*fx-l*fz,Z=z+u*fz+l*fx;
      const rayon=large?.35:R;
      const pas=m.avancer(px,y,pz,X-px,Z-pz,rayon,true);
      if(pas.objet||!sec(X,Z,rayon)||abs(appui(data,X,Z)-y)>.58){
        c.obstacle=pas.objet||'bord';return false;
      }
    }
    return true;
  }
  return {depart,basculer,libre};
}
