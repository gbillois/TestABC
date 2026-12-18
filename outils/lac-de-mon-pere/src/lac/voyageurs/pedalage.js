// Le pédalage garde quatre contacts indépendants sur les deux morphologies.
import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const deg=Math.PI/180, AXE_X=V(1,0,0);

// Dans le repère du héros (il regarde vers +z, sa gauche vers +x, ses pieds à y = 0 debout) : boîtier de pédalier en
// (0, hb, 0), roue arrière derrière, roue avant devant. Le héros est ensuite posé par heros.js : poser().
export function ajuster(H, type) {
  const g = k => H.P[H.J[k]];
  const a = g('LeftUpLeg').distanceTo(g('LeftLeg')), b = g('LeftLeg').distanceTo(g('LeftFoot'));
  const bras = g('LeftArm').distanceTo(g('LeftForeArm')) + g('LeftForeArm').distanceTo(g('LeftHand'));
  // le pied : la cheville au-dessus et en arrière de l'avant-pied, qui appuie sur la pédale
  const homme=H.nom==='aventurier',dz=.109*(homme?1:.91);
  const pied={dy:g('LeftFoot').y,dz,dx:dz*(homme?.105:.041)};
  const vtt = type === 'vtt';
  const R = .35, tr = vtt ? .027 : .018, wb = vtt ? 1.13 : 1.09, hb = vtt ? .32 : .28, C = .17, Q = .14;
  const zr = -.43, zf = zr + wb, BB = V(0, hb, 0), Ar = V(0, R, zr), Av = V(0, R, zf);
  // buste : penché de 34° sur le VTT, presque droit sur le vélo de ville ; le dos un peu rond
  const alpha = vtt ? .6 : .26, delta = vtt ? .14 : .05;
  const corps = new T.Quaternion().setFromAxisAngle(AXE_X, alpha);
  const tubeSelle = V(0, Math.sin((vtt ? 73.5 : 70) * deg), -Math.cos((vtt ? 73.5 : 70) * deg));
  const hanche = g('LeftUpLeg').clone().sub(g('Hips')).applyQuaternion(corps);
  // la selle sur le tube de selle, à la hauteur où la jambe reste pliée de 25° pédale en bas
  const chevilleBas = V(Q - pied.dx, hb - C + .009 + pied.dy, -pied.dz);
  const jambe = .955 * (a + b), BASSIN = V(0, .1, -.015);
  let t0 = .3, t1 = 1.4, t = .7;
  for (let k = 0; k < 30; k++) { t = (t0 + t1) / 2; const h = BB.clone().addScaledVector(tubeSelle, t).add(BASSIN).add(hanche); if (h.distanceTo(chevilleBas) < jambe) t0 = t; else t1 = t; }
  const selle = BB.clone().addScaledVector(tubeSelle, t), bassin = selle.clone().add(BASSIN);
  const pose = {
    bassin, corps, dos: new T.Euler(delta, 0, 0, 'YXZ'), tete: new T.Euler(-(alpha + delta) * .8, 0, 0, 'YXZ'),
    mainG: V(.3, 1, .4), mainD: V(-.3, 1, .4), poleG: V(.265, -.95, -.64).normalize(), poleD: V(-.265, -.95, -.64).normalize(),
    paumeG: V(-.065,-1,-.28).normalize(), paumeD: V(.065,-1,-.28).normalize(),
    doigtsG: V(.036,-.284,1).normalize(), doigtsD: V(-.036,-.284,1).normalize(),
    piedG: chevilleBas.clone(), piedD: chevilleBas.clone().setX(-chevilleBas.x), genouG: V(.12, .25, 1).normalize(), genouD: V(-.12, .25, 1).normalize(),
    cheville: 0, serre: 1.27,
  };
  // une première pose pour trouver les épaules, puis les poignées au bout des bras (coudes un peu fléchis)
  H.poser(pose, 0);
  const ep = H.epaule(1), W = vtt ? .319 : .266, gam = (vtt ? 49 : 44) * deg;
  const portee=(homme?.09:.105)+bras*(vtt?.917:.881);
  const rr = Math.sqrt(Math.max(.01, portee * portee - (W - ep.x) ** 2));
  const prise = V(W, ep.y - rr * Math.cos(gam), ep.z + rr * Math.sin(gam));
  pose.mainG.copy(prise); pose.mainD.copy(prise).setX(-W);
  // ---- le cadre, sa fourche et son cintre autour de ces points
  const ha = (vtt ? 67 : 70) * deg, axeDir = V(0, Math.sin(ha), -Math.cos(ha));        // axe de direction, de l'axe avant vers le haut
  const centreCintre = vtt ? V(0, prise.y, prise.z) : V(0, prise.y + .03, prise.z + .11);
  const kH = (centreCintre.y - (vtt ? .07 : .13) - R) / Math.sin(ha);
  const Ht = Av.clone().addScaledVector(axeDir, kH), Hb = Av.clone().addScaledVector(axeDir, Math.max(R + .05, kH - (vtt ? .13 : .2)));
  const collier = BB.clone().addScaledVector(tubeSelle, t - (vtt ? .2 : .16));
  return {type, vtt, R, tr, wb, zr, zf, hb, C, Q, BB, Ar, Av, selle, prise, centreCintre, Ht, Hb, collier, tubeSelle, axeDir, pose, pied,
    longueur: zf - zr + 2 * R};
}

export function poseCycliste(f,rosalie=false){
  const p={};
  for(const [k,v] of Object.entries(f.pose))p[k]=v.clone?v.clone():v;
  if(rosalie){
    // Prises opposées sur le volant incliné de la Rosalie.
    for(const s of [1,-1]){
      const suffixe=s>0?'G':'D';
      p['main'+suffixe].copy(f.prise).setX(.167*s);
      p['main'+suffixe].z-=.029;
      p['paume'+suffixe].set(-s*.96,-.3,-.17).normalize();
      p['doigts'+suffixe].set(-s*.13,-.141,1).normalize();
    }
  }
  return p;
}

export function pedaler(A,dt,v,temps=0){
  const f=A.f,p=A.pose,th=A.manivelle;
  const c=Math.cos(th),s=Math.sin(th),effort=T.MathUtils.smoothstep(Math.abs(v),.32,5.62);
  // Les axes des patins tournent avec les manivelles. Le plateau et la
  // chaussure pivotent ensemble sur chaque axe, selon le temps de poussée.
  for(let i=0;i<2;i++){
    const signe=i?-1:1;
    const angle=effort*(.077+signe*(.099*s-.038*c)+.017*s*c);
    const ca=Math.cos(angle),sa=Math.sin(angle),{dy,dz,dx}=f.pied;
    const pied=i?p.piedD:p.piedG;
    pied.set(signe*(f.Q-dx),f.BB.y+signe*f.C*c+ca*(dy+.009)+sa*dz,
      f.BB.z+signe*f.C*s+sa*(dy+.009)-ca*dz);
    if(i)p.talonD=angle;
    else p.talonG=angle;
    A.velo.patins[i].rotation.x=angle-A.velo.ped.rotation.x;
  }
  // Transfert du poids vers le pied en charge. La tête compense la
  // torsion du thorax et continue à regarder en avant.
  const charge=effort*(.83*s-.32*c), respire=Math.sin(temps*2.22+A.phase);
  p.bassin.x=f.pose.bassin.x+.006*charge;
  p.bassin.y=f.pose.bassin.y+.0035*effort*s*s;
  p.dos.set(f.pose.dos.x+.008*respire+.01*effort*s*c,-.032*charge,-.018*charge);
  p.tete.y=.093*Math.sin(temps*.435+A.phase)+.023*charge;
  p.tete.x=f.pose.tete.x-.007*respire-.008*effort*s*c;
  p.tete.z=.014*charge;
  A.H.poser(p,dt);
}
