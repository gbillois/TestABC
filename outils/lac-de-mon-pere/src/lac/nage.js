// Une seule activité aquatique, depuis le sable, le tableau arrière
// d'un pédalo ou une échelle. Le marcheur garde ses limites habituelles.
import * as T from 'three';
import {deckAt} from './dock.js';
import {auSec} from './berge.js';
import {rivePlage} from './sols-plage.js';
import {brasse} from './voyageurs/brasse.js';
import {fwdOf,deg} from './props/outils.js';
import {milieuSubaquatique} from './immersion.js';
import {accesParc,entreeParc,devantParc} from './parc-ludolac.js';
import {profondeurBassin,retraitEau} from './cuves.js';
import {libreBassin,bordBassin,passageBassin,creuxPataugeoire} from './baignade-ludolac.js';
import {accesTour,commencerTour,redescendre,departGlisse,avancerTour,poseTour} from './descente.js';

const {clamp,smoothstep:lisse,lerp}=T.MathUtils;
const {sin,cos,hypot,PI}=Math;
const vers=(x,z)=>Math.atan2(x,-z)/deg;
const delta=(a,b)=>Math.atan2(sin((a-b)*deg),cos((a-b)*deg))/deg;
const amortir=(x,cible,dt,k)=>x+(cible-x)*(-Math.expm1(-dt*k));
const avancer=(p,fx,fz,d)=>({x:p.x+d*fx,z:p.z+d*fz});
const axeX=new T.Vector3(1,0,0);

// Projection sur la seule portion aménagée de l'anse, dans le sens
// du trait de côte. Le repère est commun au sable et à la mise à l'eau.
function normale(x,z){
  if(x<694||x>798||z<411||z>515)return null;
  let min=Infinity,repere;
  for(let i=4;i<rivePlage.length-8;i++){
    const [a,b]=rivePlage[i], [c,d]=rivePlage[i+1],u=c-a,v=d-b,l=hypot(u,v);
    const t=clamp(((x-a)*u+(z-b)*v)/(l*l),0,1);
    const X=a+u*t,Z=b+v*t,r=hypot(x-X,z-Z);
    if(r>=min)continue;
    min=r;repere={x:X,z:Z,fx:v/l,fz:-u/l,d:r};
  }
  return repere;
}

export function creerNage({controls,boat,data,water,scene,camera,low,terrain,loisirs,voisins}){
  const c=controls.state,animer=brasse();
  const poseEscalier=poseTour(),glisse=loisirs.glisse;
  const effets=milieuSubaquatique(scene,camera,water,terrain,low,data.solPieton);
  let bain=null,dernier=null;
  const sol=(x,z)=>data.solPieton(x,z);
  function obstacle(x,z){
    if(bain?.bassin)return loisirs.occupe(x,z,true,bain.immersion);
    if(loisirs.occupe(x,z,false,bain?.immersion)||deckAt(x,z,.37)!=null||data.pontAt?.(x,z)!=null)return true;
    for(const e of boat.entries){
      if(e.spec===boat.current||e.shore&&!e.parked)continue;
      const p=e.parked||e.loc,u=x-p.x,v=z-p.z;
      if(u*u+v*v>36)continue;
      const [a,b]=fwdOf(p.heading??e.heading);
      if(Math.abs(u*a+v*b)<e.spec.length*.5+.32&&Math.abs(v*a-u*b)<e.spec.beam*.5+.32)return true;
    }
    for(const e of voisins.list){
      const p=e.boat.state;
      if(p&&(p.x-x)**2+(p.z-z)**2<(.5*(e.spec.length||3)+.29)**2)return true;
    }
    return false;
  }

  // Ligne de bouées de la plage (baignade.js) : en surface, on longe le
  // boudin à 75 cm (bras tendus devant le bassin du nageur) ; on ne passe
  // dessous qu'en plongée, la tête sous les flotteurs (Ø 36 cm, houle).
  const SOUS_BOUEES=.45,ECART_BOUEES=.75;
  function procheBouees(x,z){
    const L=data.ligneBouees;
    if(!L||x<L.x0||x>L.x1||z<L.z0||z>L.z1)return null;
    let min=Infinity,r=null;
    for(let i=1;i<L.trace.length;i++){
      const [a,b]=L.trace[i-1],[e,f]=L.trace[i],u=e-a,v=f-b,l2=u*u+v*v;
      const t=clamp(((x-a)*u+(z-b)*v)/l2,0,1),d2=(x-a-u*t)**2+(z-b-v*t)**2;
      if(d2>=min)continue;
      const l=Math.sqrt(l2);
      min=d2;r={a,b,d:Math.sqrt(d2),nx:-v/l,nz:u/l};
    }
    return r;
  }
  // Repousser seulement selon la normale, du côté où l'on se trouve : le
  // glissement le long du boudin est conservé. Remonté tout près après
  // une plongée, on ne peut que s'éloigner ou longer, sans être projeté.
  function bouees(n,x,z){
    if(n.immersion>SOUS_BOUEES)return null;
    const q=procheBouees(x,z);
    if(!q||q.d>=ECART_BOUEES)return null;
    const p=procheBouees(c.x,c.z);
    const lim=p&&p.d<ECART_BOUEES-.05?p.d:ECART_BOUEES;
    const s=(c.x-q.a)*q.nx+(c.z-q.b)*q.nz<0?-1:1;
    const ecart=((x-q.a)*q.nx+(z-q.b)*q.nz)*s;
    if(ecart>=lim)return null;
    return {x:x+q.nx*s*(lim-ecart),z:z+q.nz*s*(lim-ecart)};
  }

  function sable(){
    const n=normale(c.x,c.z);
    if(!n||n.d>8.85||!data.plage.surSable(c.x,c.z)||!auSec(data,c.x,c.z))return;
    if(n.x<719||n.z<420)return;
    // Chercher une entrée libre à proximité de la normale. En bord
    // de plage, une serviette ne doit pas interdire toute la baignade.
    let peuProfond;
    for(const angle of [0,.16,-.16,.33,-.33,.5,-.5]){
      const dx=n.fx*cos(angle)-n.fz*sin(angle),dz=n.fz*cos(angle)+n.fx*sin(angle);
      for(let d=.35;d<18;d+=.35){
        const p=avancer(c,dx,dz,d);
        const y=sol(p.x,p.z);
        if(data.inBuilding(p.x,p.z)||obstacle(p.x,p.z)||y>1.52)break;
        if(y< -1.244)return {type:'sable',texte:'Nager',...p};
        if(y< -.95&&!peuProfond)peuProfond={type:'sable',texte:'Nager',...p};
      }
    }
    return peuProfond;
  }

  function saut(){
    if(boat.current?.type!=='pédales')return;
    const {x,z,heading}=boat.state,[fx,fz]=fwdOf(heading);
    // Garder le cap et le milieu du tableau pour la remontée. Vérifier
    // toute la zone de réception, y compris derrière le bateau à quai.
    const p={x:x-2.85*fx,z:z-2.85*fz};
    for(const d of [1.92,2.85,3.54])for(const a of [-.54,0,.54]){
      const u=x-d*fx-fz*a,v=z-d*fz+fx*a;
      if(sol(u,v)>-1.19||obstacle(u,v))return;
    }
    return {type:'saut',texte:'Sauter du pédalo',...p,heading,centre:{x,z},fx,fz,id:boat.current.id};
  }

  function retour(){
    if(!bain||!bain.bateau||bain.immersion>.08||bain.plonger||bain.trajet)return;
    const {fx,fz,centre:p}=bain.bateau;
    const u=p.x-c.x,v=p.z-c.z,ar=u*fx+v*fz;
    return ar>1.41&&ar<2.96&&Math.abs(u*fz-v*fx)<.81;
  }

  function pied(){
    const n=normale(c.x,c.z);
    if(!n||n.d>12.5)return;
    for(let d=0;d<3.6;d+=.18){
      const p=avancer(n,n.fx,n.fz,-d);
      if(auSec(data,p.x,p.z)&&!data.inBuilding(p.x,p.z)&&data.plage.surSable(p.x,p.z)&&!obstacle(p.x,p.z))
        return {type:'sortie',texte:'Rejoindre la plage',...p};
    }
  }

  function proposer(){
    if(c.mode==='nage'){
      if(!bain||bain.trajet)return;
      if(bain.tour)return bain.tour.phase==='sommet'?{type:'glisser',texte:'Prendre le toboggan'}:null;
      if(retour())return {type:'retour',texte:'Remonter à bord'};
      if(!bain.bassin&&!bain.plonger&&bain.temps-(bain.bouees??-9)<2&&bain.profondeur-.759>SOUS_BOUEES)
        return {type:'plonger',texte:'Plonger sous les bouées'};
      if(bain.bassin)return bain.immersion<.08&&!bain.plonger&&
        passageBassin(c.x,c.z,bain.bassin,data,loisirs);
      if(bain.immersion<.08&&!bain.plonger&&!bain.bateau)return pied();
    }else if(c.mode==='bateau')return saut();
    else if(c.mode==='pied'&&!controls.niveau){
      if(c.maillot){
        const p=accesTour(c,glisse)||passageBassin(c.x,c.z,null,data,loisirs);
        if(p)return p;
      }
      return accesParc(c.x,c.z)||sable();
    }
  }

  // Le sondage jusqu’au fond et aux obstacles n'est utile qu'à
  // proximité. Refaire systématiquement la mesure au clic (agir).
  let dernierEtat=null;
  function invite(){
    if(c.mode!=='pied'||!c.maillot&&(c.x<694||c.x>798||c.z<411||c.z>515)){
      dernierEtat=null;
      return proposer();
    }
    const t=performance.now(),p=dernierEtat;
    if(p&&p.niveau===controls.niveau&&t-p.t<199&&hypot(c.x-p.x,c.z-p.z)<.193)return p.invite;
    dernierEtat={t,x:c.x,z:c.z,niveau:controls.niveau,invite:proposer()};
    return dernierEtat.invite;
  }
  function rejoindre(p,type,duree){
    const l=hypot(p.x-c.x,p.z-c.z);
    bain.trajet={type,duree:duree||Math.max(.7,l/2.26),x:c.x,z:c.z,fin:p,t:0,
      cap:vers(p.x-c.x,p.z-c.z),initial:c.heading};
  }
  function commencer(p){
    const bateau=p.type==='saut'?p:null;
    const depart=bateau?avancer(p.centre,p.fx,p.fz,-.95):{x:c.x,z:c.z};
    const h=bateau?p.heading+180:vers(p.x-c.x,p.z-c.z);
    const origine={mode:'pied',x:c.x,z:c.z,heading:c.heading,pitch:-7,fov:60,
      maillot:c.maillot,entreeLudolac:c.entreeLudolac};
    if(bateau)boat.disembarkHere({...p,nage:true});
    controls.go({mode:'nage',...depart,heading:h,pitch:-8,fov:59});
    bain={origine,bateau,bassin:p.bassin,phase:0,temps:0,immersion:0,plonger:false,effort:0,pente:0,
      y:p.bassin?data.ludoSol-retraitEau:0,profondeur:0,projection:0,modele:'',visible:true,impact:null,verticale:0};
    if(p.type==='monter'){
      camera.fov=67;camera.updateProjectionMatrix();
      commencerTour(bain,c,glisse,camera,data.ludoSol);
    }else rejoindre(p,p.type,bateau?1.12:null);
  }
  function agir(type){
    const p=proposer();
    if(!p||p.type!==type)return false;
    dernierEtat=null;
    if(type==='glisser')departGlisse(bain);
    else if(type==='plonger')plonger();
    else if(type==='entrer'){
      const entreeLudolac={x:c.x,z:c.z,heading:(c.heading+180)%360,pitch:-6,fov:61};
      controls.go({mode:'pied',...entreeParc,maillot:true,entreeLudolac});
    }else if(type==='sortir'){
      controls.go({mode:'pied',...(c.entreeLudolac||devantParc)});
    }else if(type==='retour'){
      const {centre,fx,fz}=bain.bateau;
      rejoindre(avancer(centre,fx,fz,-1.03),type,1.31);
    }else if(type==='sortie'||type==='margelle')rejoindre(p,type);
    else commencer(p);
    return true;
  }
  function quitter(id){
    if(!bain)return;
    if(bain.tour)glisse.utilise=false;
    // Un changement de lieu libère le pédalo. En remontant, conserver
    // exactement le point où on a sauté et le cap de l'embarcation.
    if(bain.bateau&&bain.bateau.id!==id)boat.rappeler(bain.bateau.id);
    bain=null;
    dernier=null;
  }
  function rentrer(){
    if(!bain)return;
    if(redescendre(bain))return;
    if(bain.bateau){
      const id=bain.bateau.id;
      controls.go({mode:'bateau',id,pitch:-6});
      controls.go(boat.disembark());
    }else controls.go(bain.origine);
  }

  function plonger(){
    if(!peutPlonger())return false;
    bain.plonger=!bain.plonger;
    return true;
  }
  const peutPlonger=()=>!!bain&&!bain.tour&&!bain.trajet&&(bain.plonger||bain.profondeur>=1.13);
  function trajet(n,dt){
    const r=n.trajet;
    r.t=Math.min(r.duree,r.t+dt);
    const t=r.t/r.duree;
    const montee=r.type==='retour', saut=r.type==='saut';
    const u=montee?lisse(t,0,.84):saut?lisse(t,.067,.75):t;
    c.heading=r.initial+lisse(t,0,.32)*delta(r.cap,r.initial);
    c.x=lerp(r.x,r.fin.x,u);c.z=lerp(r.z,r.fin.z,u);
    c.speed=hypot(r.fin.x-r.x,r.fin.z-r.z)/r.duree;
    if(montee||saut){
      const f=montee?1-t:t;
      n.projection=f;
      n.verticale=montee?1.01*(1-lisse(t,.16,.87)):
        lisse(t,.31,.818)*1.12-.386*sin(lisse(t,.043,.583)*PI);
      if(saut&&f>=.505)n.impact??={x:c.x,z:c.z,t:n.temps};
      if(saut&&t>.68)n.immersion=.32*sin((t-.68)*PI/.32);
    }
    if(t<1)return;
    n.trajet=null;c.speed=0;
    if(montee){
      controls.go({mode:'bateau',id:n.bateau.id,pitch:-6,fov:59});
      return;
    }
    if(r.type==='sortie'||r.type==='margelle'){
      controls.go({...n.origine,x:c.x,z:c.z,heading:c.heading});
      return;
    }
    n.impact??={x:c.x,z:c.z,t:n.temps};
  }

  function deplacer(n,dt,fwd,lateral,rapide){
    c.heading+=clamp(lateral,-1,1)*dt*93;
    const [fx,fz]=fwdOf(c.heading);
    const poussee=.91+.18*cos((n.phase-.706)*2*PI)+.086*cos((n.phase-.161)*4*PI);
    c.speed=amortir(c.speed,fwd*(fwd<0?.69:rapide?2.16:1.42)*poussee,dt,4.96);
    const d=c.speed*dt;
    let x=c.x+fx*d,z=c.z+fz*d;
    const ligne=n.bassin?null:bouees(n,x,z);
    if(ligne){
      x=ligne.x;z=ligne.z;
      c.speed*=Math.min(1,hypot(x-c.x,z-c.z)/Math.max(Math.abs(d),1e-6));
      if(fwd>0)n.bouees=n.temps;
    }
    if(obstacle(x,z)){
      // Le bras d'un voisin ou une coque mobile peut recouvrir la
      // position précédente. Toujours permettre de se dégager.
      if(!obstacle(c.x,c.z)){c.speed=0;return;}
    }
    if(n.bassin?!libreBassin(n.bassin,x,z):sol(x,z)>-.69){
      const a=n.bassin?null:pied();
      if(a&&!n.bateau&&!n.plonger&&n.immersion<.08)rejoindre(a,'sortie');
      c.speed=0;return;
    }
    c.x=x;c.z=z;
  }

  function actualiser(dt,fwd,lateral,rapide){
    const n=bain;
    if(!n)return;
    n.temps+=dt;
    if(n.tour){
      const fin=avancerTour(n,c,glisse,camera,data.ludoSol,dt,fwd,lateral,rapide);
      if(fin==='sol')controls.go(n.origine);
      if(fin!=='bassin')return;
    }
    if(n.trajet)trajet(n,dt);else deplacer(n,dt,fwd,lateral,rapide);
    if(bain!==n)return;
    n.profondeur=n.bassin?profondeurBassin(n.bassin,c.x,c.z):-sol(c.x,c.z);
    if(n.profondeur<1.01)n.plonger=false;
    const avant=n.immersion;
    const maximum=Math.max(0,n.profondeur-.759);
    n.immersion=Math.min(maximum,amortir(avant,n.plonger?Math.min(1.82,maximum):0,dt,1.95));
    n.pente=amortir(n.pente,clamp((n.immersion-avant)/Math.max(dt,.001),-.57,.63),dt,5.1);
    const effort=lisse(Math.abs(c.speed),.05,1.21);
    n.effort=amortir(n.effort,effort,dt,4.5);
    n.phase+=dt*(.436+.232*n.effort+.237*Math.max(0,c.speed-1.28));
    if(!n.bassin)n.y=amortir(n.y,clamp(water.heightAt(c.x,c.z),-.124,.124),dt,7.44);
    n.mouillage=n.y-n.immersion;
    c.y=n.mouillage;
    const depart=n.trajet;
    // Pour descendre une échelle, garder les pieds sur le carrelage
    // jusqu'à la margelle. Dans 39 cm d'eau, rester debout sur le fond.
    const transition=n.bassin&&depart?lisse(-bordBassin(n.bassin,c.x,c.z),-.087,.85):1;
    const pied=n.bassin?n.bassin==='P'||transition<.71:
      depart&&['sable','sortie'].includes(depart.type)&&n.profondeur<.83;
    const bond=depart&&(depart.type==='saut'||depart.type==='retour');
    n.modele=pied?'pas':bond?'saut':'brasse';
    n.hanche=pied?(n.bassin?lerp(data.ludoSol,n.y-Math.min(.871,n.profondeur),transition):-n.profondeur):n.mouillage;
    const sub=lisse(n.immersion,.045,.36);
    const corps=pied&&n.bassin?1.341+n.hanche-n.y:pied?Math.max(.0,1.41-n.profondeur)*(1-lisse(n.profondeur,.41,.83)):
      bond?1.31*(1-lisse(n.projection,.24,.8)):0;
    const h=c.heading*deg,dx=sin(h),dz=-cos(h);
    const pitch=clamp(c.pitch*deg,-.66,.47);
    // L'objectif, en retrait du dos, ne doit pas passer sous le sable
    // en longeant la grève ou se glisser dans la coque lors du saut.
    const ar=bond&&depart.type==='saut'?1-lisse(n.projection,.56,1):0;
    const d=lerp(3.47,2.52,sub)-ar*2.35;
    let cote=2.76*ar;
    if(n.bateau&&!bond){
      const {centre:p}=n.bateau;
      const proche=1-lisse(hypot(p.x-c.x,p.z-c.z),3.7,6.1);
      cote+=1.46*proche*lisse((c.x-p.x)*dx+(c.z-p.z)*dz,1.75,2.77);
    }
    let x=c.x-dx*d-dz*cote,z=c.z-dz*d+dx*cote;
    let y=n.mouillage+lerp(1.318+corps,.084,sub)-sin(pitch)*lerp(3.36,.63,sub);
    if(sub>.97){
      for(let i=0;i<9&&(n.bassin?bordBassin(n.bassin,x,z)>-.26:sol(x,z)>-.47);i++){
        x=lerp(x,c.x,.202);z=lerp(z,c.z,.202);
      }
      y=Math.min(y,n.y-.145);
    }
    y=Math.max(y,n.bassin?n.y-profondeurBassin(n.bassin,x,z)+.245:sol(x,z)+.245);
    camera.position.set(x,y,z);
    camera.lookAt(c.x+dx*.59,c.y+corps+lerp(.08,-.11,sub)+sin(pitch)*1.79,c.z+dz*.59);
  }
  const sautPose={bassin:new T.Vector3(),corps:new T.Quaternion(),tete:new T.Euler(),
    dos:new T.Euler(),mainG:new T.Vector3(),mainD:new T.Vector3(),piedG:new T.Vector3(),piedD:new T.Vector3()};
  function poser(H,dt){
    const n=bain;
    if(!n)return;
    if(dernier!==n.modele){
      if(dernier)H.changer(H.groupe.position.y-n.hanche);
      dernier=n.modele;
    }
    H.groupe.position.set(c.x,n.hanche,c.z);
    H.groupe.rotation.set(0,PI-c.heading*deg,0);
    if(n.modele==='escalier'||n.modele==='assis'){
      poseEscalier(H,dt,n);
    }else if(n.modele==='pas'){
      H.allure(dt,Math.min(1.81,Math.abs(c.speed)),Math.sign(c.speed)||1,true,true);
    }else if(n.modele==='saut'){
      const t=n.projection,o=sautPose;
      const repli=sin(PI*lisse(t,0,.62));
      const milieu=lisse(t,.52,.86);
      const prise=n.trajet.type==='retour'?sin(lisse(t,.16,.97)*PI):0;
      o.bassin.set(0,1.217-n.verticale-.427*milieu,0);
      o.corps.setFromAxisAngle(axeX,.16+.31*repli+.42*prise);
      o.dos.set(.177*repli,0,0);o.tete.set(-.217*repli,0,0);
      for(const s of [-1,1]){
        const a=s===1?'G':'D';
        o['pied'+a].set(.116*s,o.bassin.y-.786+.286*repli+.24*prise,.05+.168*repli);
        o['main'+a].set(s*(.29+.398*repli),o.bassin.y+.13+.213*repli,.16+.417*prise);
      }
      H.poser(o,dt);
    }else animer(H,dt,n);
  }
  function remous(){
    const n=bain;
    // À pied dans la pataugeoire, les jambes rident l'eau comme au bain.
    if(!n&&c.mode==='pied'&&creuxPataugeoire(c.x,c.z)>.17)loisirs.remous.signaler(c.x,c.z,PI-c.heading*deg,
      lisse(Math.abs(c.speed),.05,1.21),performance.now()*.0045,.31);
    if(!n||n.profondeur<.12||n.immersion>.39)return;
    if(n.bassin){
      loisirs.remous.signaler(c.x,c.z,PI-c.heading*deg,n.effort,n.phase*2*PI,.31);
      return;
    }
    water.wake(c.x,c.z,c.heading*deg-PI/2,.67,.028+.127*n.effort,n.phase*2*PI);
  }
  return {proposer,invite,agir,peutPlonger,plonger,actualiser,poser,rentrer,quitter,remous,
    get etat(){return bain;},
    rendre(dt,eclairage,dessiner){effets.rendre(bain,c,dt,eclairage,dessiner);}};
}
