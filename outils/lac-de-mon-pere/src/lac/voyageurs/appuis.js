// Corrections de la capture dans le repère du corps (+z devant).
// Le coureur du premier fichier est un sprinteur très penché, celui du
// second remonte le talon jusqu'aux fesses. Au petit trot, on raccourcit
// le geste sans ralentir la cadence. Même squelette, mêmes longueurs d'os.
import * as T from 'three';
const {smoothstep,lerp,clamp}=T.MathUtils;
const v=()=>new T.Vector3(), X=v().set(1,0,0), Y=v().set(0,1,0), Z=v().set(0,0,1);
const tour=2*Math.PI;

export function appuis(nom,noms,J,P,Pg,Rg,pas) {
  const long=nom==='aventurier';
  const delta=new T.Quaternion(), q=new T.Quaternion();
  const origine=v(), direction=v(), depart=v(), visee=v(), p=v(), genou=v(), cheville=v();
  const dos=[J.Spine,J.Spine1,J.Spine2,J.Neck,J.LeftShoulder,J.RightShoulder];
  const membres=['Left','Right'].map((cot,i)=>{
    const main=J[cot+'Hand'], f=J[cot+'Foot'], h=J[cot+'UpLeg'], k=J[cot+'Leg'];
    return {i,cible:v(),t:0,pose:false,s:1-2*i,h,k,f,a:J[cot+'Arm'],b:J[cot+'ForeArm'],main,
      doigts:noms.map((n,j)=>n.startsWith(cot+'Hand')&&j!==main?j:-1).filter(j=>j>=0),
      cuisse:P[k].distanceTo(P[h]),tibia:P[f].distanceTo(P[k])};
  });

  // Conserver la torsion de la capture autour de l'axe du membre.
  function orienter(i,j,dest,poids) {
    depart.subVectors(P[j],P[i]).normalize().applyQuaternion(Rg[i]);
    q.setFromUnitVectors(depart,dest.normalize());
    delta.identity().slerp(q,poids);
    Rg[i].premultiply(delta);
  }

  function jogging(force) {
    if(force<.001)return;
    const geste=Math.sin(tour*(pas.cycle+.012));
    // Contre-rotation du buste et des bras, maintien du regard.
    const bascule=force*(long?-.205:.069);
    for(const j of dos) Rg[j].premultiply(q.setFromAxisAngle(X,bascule));
    Rg[J.Head].premultiply(q.setFromAxisAngle(X,bascule*.34));
    for(const {a,b,main,doigts,s} of membres){
      const amplitude=.63+.062*(pas.attitude?.elan??0);
      const swing=geste*s, epaule=-.265+amplitude*swing;
      const coude=epaule+1.54+.108*swing+.105*(pas.attitude?.souplesse??0);
      orienter(a,b,direction.set(s*(.19-.11*swing),-Math.cos(epaule),Math.sin(epaule)),force*.89);
      orienter(b,main,direction.set(-s*(.225+.11*swing),-Math.cos(coude),Math.sin(coude)),force*.95);
      Rg[main].premultiply(delta);
      for(const j of doigts)Rg[j].premultiply(delta);
    }
  }

  // La capture donne le balancé. Pendant le contact c'est le sol qui
  // guide le pied. Le point fixe est le centre de la semelle à plat.
  // On y ajoute le déroulé autour du talon puis de l'avant-pied.
  function objectif(m,course,marche,terrain,repere) {
    const {h,f,i,s}=m;
    const phase=pas.cycle+i*.5, t=phase-Math.floor(phase+.5);
    const debut=lerp(-.218,-.092,course), fin=lerp(.291,.119,course);
    const a=fin<t?t:t+1;
    const u=clamp((a-fin)/(1+debut-fin),0,1);
    const envol=t>fin||t<debut;
    const vol=envol?smoothstep(u,0,.24)*(1-smoothstep(u,.76,1)):0;
    const ancre=1-vol;
    const entree=lerp(.139,.086,course),sortie=lerp(.147,.167,course);
    const amplitude=smoothstep(pas.longueur,.26,1.12);
    const alignement=smoothstep(t,debut-entree,debut+.007)*(1-smoothstep(t,fin-.009,fin+sortie));
    // À chaque pose de pied, mémoriser le point dans le repère du
    // chemin (et non celui du marcheur). Réutiliser aussi le cap initial,
    // notamment pendant un virage ou un déplacement latéral.
    const avance=lerp(long?.003:.014,0,course);
    let x=s*(long?.084:.06),z=avance-t*pas.longueur,cap=s*.055;
    if(!repere||!alignement||marche<.12||Math.abs(t-m.t)>.54)m.pose=false;
    if(repere&&alignement>0&&marche>=.12) {
      const {x:ox,z:oz,cos:c,sin:d,k}=repere;
      if(!m.pose&&t>=debut-.036&&t<fin){
        m.x=ox+k*(x*c+z*d); m.z=oz+k*(z*c-x*d);
        m.c=c; m.d=d; m.pose=true;
      }
      if(m.pose) {
        const px=(m.x-ox)/k,pz=(m.z-oz)/k;
        const vx=px*c-pz*d,vz=pz*c+px*d;
        // Changement de vue ou de monture : ne jamais chercher un point
        // devenu inaccessible sur le chemin précédent.
        if(Math.hypot(vx-x,vz-z)>.46)m.pose=false;
        else {
          const verrou=1-smoothstep(t,fin,fin+sortie);
          x=lerp(x,vx,verrou);z=lerp(z,vz,verrou);
          cap+=verrou*Math.atan2(m.d*c-m.c*d,m.c*c+m.d*d);
        }
      }
    }
    m.t=t;
    const attaque=lerp(-.16,-.084,course)*amplitude;
    const pousse=lerp(.594,.392,course)*amplitude;
    const rotation=attaque*(1-smoothstep(t,debut-.014,debut+.104))+
      pousse*smoothstep(t,lerp(.138,.054,course),fin+.05);
    const deroule=envol?lerp(pousse+(.165-.105*course)*amplitude,attaque,smoothstep(u,.245,.847)):rotation;
    // Au rappel, le talon passe sous la fesse. Le pied revient à plat
    // avant la réception. Même tangente de part et d'autre de l'appui.
    const repli=envol?Math.sin(Math.PI*u)**2:0;
    const angle=lerp(deroule,rotation,alignement)+repli*course*(.69-.45*u);
    // Lors du retour en marche, ne pas traîner le pied au ras du sol
    // entre les deux appuis. En course, conserver le rappel du talon.
    const suivi=marche*(1-.18*vol*course);
    const pied=m.cible.copy(Pg[f]);
    q.setFromAxisAngle(X,angle).premultiply(delta.setFromAxisAngle(Y,cap));
    Rg[f].slerp(q,suivi);
    Rg[J[i?'RightToeBase':'LeftToeBase']].slerp(q,suivi);
    const pivot=lerp(-.042,.111,smoothstep(angle,-.02,.022));
    p.set(0,-P[f].y,pivot).applyAxisAngle(X,angle);
    const recul=pivot-p.z;
    const eloignement=envol?smoothstep(u,0,1):0;
    const trajet=avance+(eloignement-a)*pas.longueur;
    // Déplacement horizontal dans le monde, vitesse nulle aux deux
    // extrémités. Le retard au retour raccourcit l'attaque du talon.
    const libre=trajet-repli*course*(.283-.14*u);
    const zz=envol?libre+(z-avance+t*pas.longueur)*alignement:z;
    pied.z=lerp(pied.z,zz+recul*Math.cos(cap),suivi);
    pied.x=lerp(pied.x,x+recul*Math.sin(cap),suivi);
    // Au repos aussi, les deux semelles reposent à plat. La pose
    // empruntée par Arlen relevait ses orteils de plusieurs centimètres.
    const reposPose=1-marche;
    if(reposPose>.001) {
      q.setFromAxisAngle(Y,s*.101);
      Rg[f].slerp(q,reposPose);
      Rg[J[i?'RightToeBase':'LeftToeBase']].slerp(q,reposPose);
      pied.x=lerp(pied.x,.003+s*(long?.112:.084),reposPose);
      pied.z=lerp(pied.z,-.047+s*.023,reposPose);
    }
    const niveau=terrain?terrain(pied.x,pied.z):0;
    const semelle=(dz,dy)=>p.set(0,dy-P[f].y,dz).applyQuaternion(Rg[f]).y;
    const repos=-Math.min(semelle(-.042,.002),semelle(.111,0),semelle(long?.198:.175,.02));
    const sol=clamp(niveau,-.155,.155)+repos+.003;
    const detente=smoothstep(pas.longueur,1.56,2.77);
    const rappel=(.212+.087*detente)*(1.213-.39*u);
    const levee=envol?Math.sin(Math.PI*u)**1.75*lerp(.078,rappel,course)*(.52+.48*amplitude):0;
    m.souplesse=course*(envol?smoothstep(u,0,.11)*(1-smoothstep(u,.89,1)):0);
    pied.y=lerp(pied.y,sol+marche*levee,suivi+reposPose);
    pied.y=Math.max(pied.y,sol+marche*levee-.002);
    m.correction=1;
    // Le bassin s'abaisse juste assez pour atteindre l'appui lorsque
    // les deux jambes sont en extension et sur un dévers descendant.
    const hanche=Pg[h];
    const distance2=(hanche.x-pied.x)**2+(hanche.z-pied.z)**2;
    const hauteur=Math.sqrt(Math.max(.01,(m.cuisse+m.tibia-.004)**2-distance2));
    return (reposPose+ancre*marche*(1-course*.92))*clamp(hanche.y-pied.y-hauteur,0,.098);
  }
  function jambe(m) {
    const {h,k,f,s,cuisse:a,tibia:b,correction}=m;
    origine.copy(Pg[h]);
    direction.subVectors(m.cible,origine);
    // En vol, tendre la jambe progressivement. Un arrêt sec à la
    // longueur du membre fait basculer le genou en une seule image.
    const portee=a+b-.002, marge=.031*m.souplesse;
    let d=clamp(direction.length(),Math.abs(a-b)+.02,portee);
    if(marge>0&&d>portee-marge){
      const u=(direction.length()-portee+marge)/marge;
      d=portee-marge/(1+u);
    }
    direction.normalize();
    const l=(a*a-b*b+d*d)/(2*d);
    p.set(s*.073,0,1);
    p.addScaledVector(direction,-p.dot(direction)).normalize();
    genou.copy(origine).addScaledVector(direction,l).addScaledVector(p,Math.sqrt(Math.max(0,a*a-l*l)));
    cheville.copy(origine).addScaledVector(direction,d);
    orienter(h,k,visee.subVectors(genou,origine),correction);
    orienter(k,f,visee.subVectors(cheville,genou),correction);
  }
  return function corriger(parcourir,terrain,temps,repere) {
    const marche=1-pas.poids.repos;
    const course=smoothstep(pas.poids.course,0,long?.75:.61);
    jogging(course);
    // Au repos et au pas, détendre les coudes ouverts du clip de base.
    // Tourner l'humérus seul pour conserver la direction de l'avant-bras.
    if(long)for(const {a,s} of membres){
      Rg[a].premultiply(q.setFromAxisAngle(Z,-s*(.051-.03*marche)*(1-course)));
    }
    const bassin=Pg[J.Hips];
    // Centrer le bassin à l'appui et amortir le mouvement longitudinal
    // (le déplacement du personnage fait déjà avancer la hanche).
    bassin.z=lerp(bassin.z,P[J.Hips].z,.53*marche);
    const extension=smoothstep(pas.longueur,.69,1.51);
    // Le point bas précède le double appui. Anticiper la détente évite
    // un à-coup lorsque le genou finit de se tendre (surtout en descente).
    const baisse=(long?.014:.023)+(.02+(long?.035:.042)*extension)*Math.sin(tour*(pas.cycle+.026))**2;
    bassin.y=lerp(bassin.y,P[J.Hips].y-baisse,marche*(1-course)*.83);
    bassin.y-=marche*course*(long?.013:.008);
    // Phase aérienne entre la poussée et le prochain contact.
    const rebond=long?.078:.058;
    const angle=tour*(pas.cycle+.034);
    const reception=.5-.5*Math.sin(angle*2);
    const hauteur=P[J.Hips].y-(long?.083:.057)+rebond*Math.sin(angle)**2-
      reception*(.011+.012*smoothstep(pas.longueur,1.66,2.52));
    bassin.y=lerp(bassin.y,hauteur,course*.86);
    const balancement=Math.sin(tour*pas.cycle);
    bassin.x=lerp(bassin.x,P[J.Hips].x+.014*Math.cos(tour*pas.cycle),.36*marche);
    Rg[J.Head].premultiply(q.setFromAxisAngle(Y,(.012*balancement+.024*Math.sin(temps*1.35))*marche));
    if(pas.attitude){
      // Variations de port de tête, de contrebalancement et de respiration.
      // Les mains gardent la torsion de la capture et les pieds leur phase.
      const {souplesse,elan,age}=pas.attitude;
      const regard=Math.sin(temps*.69+souplesse*3.1),attention=.5+.5*Math.cos(.981*temps+elan);
      const cap=.177*regard*attention*(1-.5*course);
      const flexion=(age?.098:.032*souplesse)+.008*Math.sin(temps*1.49);
      const torsion=(.028*elan+.03*(age?1:0))*balancement*marche;
      for(const j of dos)Rg[j].premultiply(q.setFromAxisAngle(X,flexion)).premultiply(delta.setFromAxisAngle(Y,torsion));
      Rg[J.Head].premultiply(q.setFromAxisAngle(Y,cap));
      Rg[J.Neck].premultiply(q.setFromAxisAngle(Y,cap*.52));
      for(const {a,b,main,doigts,s} of membres){
        q.setFromAxisAngle(X,s*balancement*.083*souplesse*marche*(1-course));
        Rg[a].premultiply(q);Rg[b].premultiply(q);Rg[main].premultiply(q);
        for(const j of doigts)Rg[j].premultiply(q);
      }
    }
    parcourir();
    let bas=0;
    for(const m of membres)bas=Math.max(bas,objectif(m,course,marche,terrain,repere));
    if(bas>0){bassin.y-=bas;parcourir();}
    for(const m of membres)jambe(m);
  };
}
