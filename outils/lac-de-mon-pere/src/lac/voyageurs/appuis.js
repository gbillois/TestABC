// Corrections de la capture dans le repère du corps (+z devant).
// Le coureur du premier fichier est un sprinteur très penché, celui du
// second remonte le talon jusqu'aux fesses. Au petit trot, on raccourcit
// le geste sans ralentir la cadence. Même squelette, mêmes longueurs d'os.
import * as T from 'three';
const {smoothstep,lerp,clamp}=T.MathUtils;
const v=()=>new T.Vector3(), X=v().set(1,0,0), Y=v().set(0,1,0);
const tour=2*Math.PI;

export function appuis(nom,noms,J,P,Pg,Rg,pas) {
  const long=nom==='aventurier';
  const delta=new T.Quaternion(), q=new T.Quaternion();
  const origine=v(), direction=v(), depart=v(), visee=v(), p=v(), genou=v(), cheville=v();
  const dos=[J.Spine,J.Spine1,J.Spine2,J.Neck,J.LeftShoulder,J.RightShoulder];
  const membres=['Left','Right'].map((cot,i)=>{
    const main=J[cot+'Hand'], f=J[cot+'Foot'], h=J[cot+'UpLeg'], k=J[cot+'Leg'];
    return {i,s:1-2*i,h,k,f,a:J[cot+'Arm'],b:J[cot+'ForeArm'],main,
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
      const swing=geste*s, epaule=-.265+.63*swing;
      const coude=epaule+1.54+.108*swing;
      orienter(a,b,direction.set(s*(.19-.11*swing),-Math.cos(epaule),Math.sin(epaule)),force*.89);
      orienter(b,main,direction.set(-s*(.225+.11*swing),-Math.cos(coude),Math.sin(coude)),force*.95);
      Rg[main].premultiply(delta);
      for(const j of doigts)Rg[j].premultiply(delta);
    }
  }

  function jambe(m,course,marche,terrain) {
    const {h,k,f,i,s,cuisse:a,tibia:b}=m;
    const phase=pas.cycle+i*.5;
    const t=phase-Math.floor(phase+.5);
    // Appui bref en course, double appui en marche. La vitesse relative
    // de la semelle pendant l'appui annule l'avancement du corps.
    const contact=marche*smoothstep(t,lerp(-.34,-.185,course),lerp(-.21,-.064,course))*
      (1-smoothstep(t,lerp(.204,.091,course),lerp(.34,.235,course)));
    cheville.copy(Pg[f]);
    const poseZ=lerp(long?.003:.043,0,course)-t*pas.longueur;
    cheville.z=lerp(cheville.z,poseZ,contact);
    cheville.x=lerp(cheville.x,s*(long?.088:.057),contact*.86);
    // Pendule de retour. Éviter de ramener le talon aussi haut qu'au
    // sprint pendant un footing sur la promenade.
    if(!long)cheville.y-=.34*course*Math.max(0,cheville.y-.34);
    const niveau=terrain?terrain(cheville.x,cheville.z):0;
    const roll=lerp(-.14*(1-smoothstep(t,-.25,-.11))+.34*smoothstep(t,.145,.32),
      -.078*(1-smoothstep(t,-.148,-.032))+.34*smoothstep(t,.092,.211),course);
    const axe=s*(long?.064:.045);
    q.setFromAxisAngle(X,roll).premultiply(delta.setFromAxisAngle(Y,axe));
    Rg[f].slerp(q,contact);
    Rg[J[i?'RightToeBase':'LeftToeBase']].slerp(q,contact);
    const semelle=(z,dy)=>p.set(0,dy-P[f].y,z).applyQuaternion(Rg[f]).y;
    const repos=-Math.min(semelle(-.042,.002),semelle(.111,0),semelle(long?.198:.175,.02));
    const appui=clamp(niveau,-.136,.136)+repos+.003;
    cheville.y=lerp(cheville.y,appui,contact);
    cheville.y=Math.max(cheville.y,appui-.004);
    // Cinématique inverse à deux segments dans le plan du genou. Le
    // pôle reste dirigé vers l'avant à la fin de l'extension.
    origine.copy(Pg[h]);
    direction.subVectors(cheville,origine);
    const d=clamp(direction.length(),Math.abs(a-b)+.02,a+b-.002);
    direction.normalize();
    const l=(a*a-b*b+d*d)/(2*d);
    p.set(s*.073,0,1);
    p.addScaledVector(direction,-p.dot(direction)).normalize();
    genou.copy(origine).addScaledVector(direction,l).addScaledVector(p,Math.sqrt(Math.max(0,a*a-l*l)));
    cheville.copy(origine).addScaledVector(direction,d);
    const correction=Math.max(contact,course,Math.min(1,Math.abs(cheville.y-Pg[f].y)*56));
    orienter(h,k,visee.subVectors(genou,origine),correction);
    orienter(k,f,visee.subVectors(cheville,genou),correction);
  }
  return function corriger(parcourir,terrain,temps) {
    const marche=1-pas.poids.repos;
    if(marche<.001)return;
    const course=smoothstep(pas.poids.course,0,long?.75:.61);
    jogging(course);
    const bassin=Pg[J.Hips];
    // Centrer le bassin à l'appui et amortir le mouvement longitudinal
    // (le déplacement du personnage fait déjà avancer la hanche).
    bassin.z=lerp(bassin.z,P[J.Hips].z,.53*marche);
    bassin.y-=marche*(long?.013:lerp(.022,.008,course));
    // Phase aérienne entre la poussée et le prochain contact.
    bassin.y+=course*(long?.036:.021)*smoothstep(Math.sin(tour*pas.cycle)**2,.36,1);
    const balancement=Math.sin(tour*pas.cycle);
    bassin.x=lerp(bassin.x,P[J.Hips].x+.014*Math.cos(tour*pas.cycle),.36*marche);
    Rg[J.Head].premultiply(q.setFromAxisAngle(Y,(.012*balancement+.024*Math.sin(temps*1.35))*marche));
    parcourir();
    for(const m of membres)jambe(m,course,marche,terrain);
  };
}
