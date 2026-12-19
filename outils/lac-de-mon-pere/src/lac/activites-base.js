// Vie du club. Les travaux se font au contact de l'accastillage, les
// rendez-vous à côté des cales. Les cheminements empruntent les allées
// ouvertes, ils restent à l'intérieur de la clôture du club.
import * as T from 'three';
import {ecartJoueur} from './contacts.js';
import {Champ} from './champ.js';
import {versJeu} from './basevoile.js';
import {parcours} from './table-club.js';
import {model,V} from './models.js';
import {seeded} from './props/outils.js';
import {creerHeros} from './voyageurs/heros.js';
import {vestiaire,choisirTenue} from './vestiaire.js';

const {sin,cos,PI}=Math;
const lisse=T.MathUtils.smoothstep;
const orange=0xf07725,rouge=0xd94436;
const sud=[[-5.65,3.8],[-4.7,.1],[1.5,-2.14],[13,-2.77],[22,-1.47],[29,-.19],
  [33,-.74],[29.5,-2.88],[18,-4.04],[8,-4.34],[-2,-4.25],[-6.72,-.05]];
const hangars=[[37,1.3],[42,1.46],[55,.42],[64,2.4],[67.84,7.53],[70.53,14.2],[71.12,21],
  [71,29],[71.42,37.2],[71.64,41.64],[72.61,42.38],[73.26,41.2],[72.49,34],[73.22,28.14],
  [72.34,18],[71.43,12.81],[69.11,9.43],[68.68,5.6],[65.15,-.02],[55.2,-2.87],[43,-2.3],[37.37,-1.45]];

// L'abscisse est en mètres. Chaque courbe est fermée, tangente au raccord.
// La vitesse instantanée du trajet pilote la foulée, y compris au ralenti.
function circulation(data,H,g,k,points,phase,vitesse) {
  const trajet=new T.CatmullRomCurve3(points.map(([u,v])=>{
    const [x,z]=versJeu(u,v);
    return V(x,0,z);
  }),true);
  trajet.arcLengthDivisions=1200;
  const L=trajet.getLength();
  const p=V(),a=V(),b=V();
  const repere={k};
  const sol=(u,v)=>{
    const x=p.x+k*(u*repere.cos+v*repere.sin),z=p.z+k*(v*repere.cos-u*repere.sin);
    return (data.groundAt(x,z)-g.position.y)/k;
  };
  let s=L*phase,allure=vitesse;
  H.demarrerPas(phase*2,vitesse/k,1,true);
  function position(t,dt) {
    const joueur=data.contacts?.joueur;
    const v=vitesse*(1+.064*sin(t*.71+phase*6)-.071*cos(t*.317));
    const evaluer=u=>{
      trajet.getPointAt(u/L,p);
      trajet.getPointAt(((u+L-.32)%L)/L,a);
      trajet.getPointAt(((u+.32)%L)/L,b);
      b.sub(a).normalize();
      return ecartJoueur(joueur,p.x-.07*b.x,p.z-.07*b.z,.31*k,.185*b.x,.185*b.z);
    };
    const libre=evaluer(s);
    // Ralentir seulement si l'on se dirige vers le visiteur. Si le
    // trajet diverge, repartir aussitôt, même épaule contre épaule.
    const approche=libre<.87&&evaluer((s+.05)%L)<libre;
    const cible=approche?Math.min(v,Math.max(0,libre*2.35-.043)):v;
    allure+=T.MathUtils.clamp(cible-allure,-dt*3.1,dt*1.65);
    const suivant=(s+dt*allure)%L;
    if(evaluer(suivant)<Math.min(0,libre)-1e-6){allure=0;evaluer(s);}
    else s=suivant;
    g.position.set(p.x,data.groundAt(p.x,p.z),p.z);
    g.rotation.y=Math.atan2(b.x,b.z);
    repere.x=p.x; repere.z=p.z; repere.sin=b.x; repere.cos=b.z;
    H.allure(dt,allure/k,1,true,true,sol,repere);
    H.os[H.J.Head].rotation.y+=.19*sin(t*.71)*lisse(cos(t*.22),-.38,.88);
  }
  g.userData.trajet=trajet;
  return position;
}

// Appuis décalés sur le gravier. La jambe conserve sa longueur quand
// on se baisse, le pied sa normale même quand le genou se plie.
function debout(H,g,k,data) {
  const {P,J,os}=H;
  const c=cos(g.rotation.y),s=sin(g.rotation.y);
  const sol=(x,z)=>(data.groundAt(g.position.x+k*(x*c+z*s),g.position.z+k*(z*c-x*s))-g.position.y)/k;
  const pied=(s,y)=>V(s*.147,y+sol(s*.147,s*.097),s*.097-.054);
  const o={corps:new T.Quaternion(),dos:new T.Euler(),tete:new T.Euler(),
    piedG:pied(1,P[J.LeftFoot].y),piedD:pied(-1,P[J.RightFoot].y),bassin:V(),
    genouG:V(.23,0,1),genouD:V(-.27,0,1),mainG:V(),mainD:V(),serre:.245,
    paumeG:V(-1,-.28,0),paumeD:V(1,-.28,0)};
  const q=new T.Quaternion(),axe=V(1,0,0);
  const hauteur=H.hanche.y-.022+Math.min(sol(.147,.097),sol(-.147,-.097));
  function placer(pli,dt) {
    o.bassin.y+=hauteur;
    o.corps.setFromAxisAngle(axe,pli);
    H.poser(o,dt);
    for(const cote of ['Left','Right']) {
      const jambe=os[J[cote+'Leg']],pied=os[J[cote+'Foot']];
      q.copy(os[J.Hips].quaternion).multiply(jambe.parent.quaternion).multiply(jambe.quaternion);
      pied.quaternion.copy(q).invert();
    }
  }
  return {o,placer};
}

function preparer(data,H,g,k,cat,safran) {
  const u=safran?-2.29:-.99;
  cat.updateMatrix();
  const p=V(u,0,-1.674).applyMatrix4(cat.matrix);
  g.position.set(p.x,data.groundAt(p.x,p.z),p.z);
  g.rotation.y=cat.rotation.y;
  g.updateMatrix();
  const matrice=g.matrix.clone().invert().multiply(cat.matrix);
  const prise=(x,y,z)=>V(x,y,z).applyMatrix4(matrice).multiplyScalar(1/k);
  const {o,placer}=debout(H,g,k,data);
  const mainG=safran?prise(-2.039,.627,-1.073):prise(-.739,.812,-.714);
  const mainD=safran?prise(-2.545,.549,-1.155):prise(-1.211,.624,-1.161);
  o.paumeG.set(-.3,-1,0); o.paumeD.set(.31,-1,0);
  o.serre=.58;
  return (t,dt)=>{
    const phase=t*(safran?1.31:1.04)+(safran?2.16:0);
    const lever=lisse(sin(t*(safran?.47:.39)),.43,.932);
    const f=1-lever;
    o.bassin.set(.017*sin(phase),-(safran?.119:.137)*f,-.076*f);
    o.dos.set((.38+.045*sin(phase))*f,.069*sin(phase*.82),.019*cos(phase));
    o.tete.set(.211+.093*cos(phase),-.19*sin(phase*.57)+.47*lever,0);
    o.mainG.copy(mainG);
    o.mainG.x+=.053*cos(phase*2.15);
    o.mainG.y+=.033+.032*sin(phase*2.15);
    o.mainG.lerp(V(.273,.935,.212),lever);
    o.mainD.copy(mainD).lerp(V(-.245,.861,.169),lever);
    placer(.43*f,dt);
  };
}

// Une personne indique le plan d'eau, les autres suivent le geste
// puis se tournent à nouveau vers elle. Pas de tic répété à chaque cycle.
function discuter(data,H,g,k,role) {
  const {o,placer}=debout(H,g,k,data);
  return (t,dt)=>{
    const a=sin(.832*t+role*3.1),f=sin(1.71*t+role);
    const indication=lisse(sin(t*.383+.8*cos(t*.19)),.29,.911);
    const parle=role===0?indication:role===1?lisse(sin(t*.57+3.1),.43,.915)*(1-indication):0;
    const h=H.hanche.y;
    o.bassin.set(.024*a,-.009+.008*f,.018);
    o.dos.set(.052+.025*f,.059*a+.071*parle,-.022*a);
    o.tete.set(.018+.028*f+.053*sin(t*3.7)*parle,.124*a+(role===0?-.63:.59)*indication,-.024*a);
    o.mainG.set(.243+.026*a,h-.043+.065*parle,.107+.035*f);
    o.mainD.set(-.236-parle*(.119+.033*a),h-.048+parle*(role===0?.493:.29),.105+parle*(.335+.054*f));
    o.paumeD.set(1,-parle,.26*a);
    placer(.019,dt);
  };
}

function pause(H,k,s) {
  const y=H.hanche.y-H.P[H.J.LeftUpLeg].y+.106;
  const main=V(),autre=V();
  return t=>{
    const f=sin(t*.923+s),a=.5+.5*cos(t*1.67+s);
    H.asseoir({bassin:V(0,y,-.021),jambes:'banc',dos:new T.Euler(.221+.024*f,.07*s,0),
      tete:new T.Euler(.02+.081*a,.111*sin(t*.61)+.14*s,.016*f),
      mainG:main.set(.174,.337/k,.44),mainD:autre.set(-.17,.348/k+.122*a*a,.401+.045*f),
      paumeG:V(0,-1,0),paumeD:V(1,-.35,0),serre:.269});
  };
}

export function activitesBase(data,parc,terrasse,piqueNique) {
  const group=new T.Group();
  group.name='école-de-voile';
  const personnes=[], alea=seeded(57219);
  const aTerre=(g,x,z,yaw)=>{
    g.position.set(x,data.groundAt(x,z),z);
    g.rotation.y=yaw;
  };
  function personne(nom,modele,coiffe,k,couleur,niveau,role,initialiser,marche=false) {
    const habiller=choisirTenue(nom,couleur?'course':'promenade',{},alea);
    Object.assign(habiller,{modele,coiffe,taille:k,gabarit:couleur?0:1});
    if(couleur) {
      habiller.modele=modele==='collant'?'neoprene':'deriveur';
      habiller.couleurs=habiller.couleurs.slice();
      habiller.couleurs[3]=couleur;
    }
    const g=new T.Group();
    g.name=role; g.visible=false;
    group.add(g);
    data.contacts?.personne(g,.31*k,marche?.115:.16,.07,1.76*k,null,marche);
    const p={g,niveau,marche,ordre:personnes.length,attente:0};
    personnes.push(p);
    creerHeros(nom,{base:'./personnages/',mouvements:marche,ombre:true}).then(H=>{
      const tenue=vestiaire(H);
      tenue.changer(habiller);
      if(niveau===1) {
        const froid={...habiller,modele:couleur?'neoprene':marche?'polaire':'pull'};
        p.saison=hiver=>tenue.changer(hiver?froid:habiller);
      }
      H.groupe.scale.setScalar(k);
      H.mesh.frustumCulled=true;
      H.mesh.boundingSphere=new T.Sphere(V(0,.84,.13),1.31);
      g.add(H.groupe);
      p.animer=initialiser(H,g,k);
      p.animer(0,0);
    });
  }
  const homme='aventurier',femme='arlen';
  personne(homme,'polo','court',1.015,0,1,'réglage-safran',
    (H,g,k)=>preparer(data,H,g,k,parc[2],true));
  personne(femme,'maillot','chignon',.965,rouge,2,'préparation-voile',
    (H,g,k)=>preparer(data,H,g,k,parc[0],false));
  personne(femme,'polo','casquette',1.016,0,1,'retour-hangar',
    (H,g,k)=>circulation(data,H,g,k,hangars,.399,1.293),true);
  personne(homme,'collant','barbe',.971,orange,2,'départ-cale',
    (H,g,k)=>circulation(data,H,g,k,sud,.093,1.162),true);
  personne(homme,'bermuda','casquette',1.055,0,3,'vers-ponton',
    (H,g,k)=>circulation(data,H,g,k,hangars,.805,1.293),true);
  const cours=[
    [femme,'queue',1.017,rouge,6.45,-6.32,7.63,-6.42],
    [homme,'court',.945,orange,7.87,-6.87,6.45,-6.32],
    [femme,'casquette',.936,orange,7.72,-5.58,6.45,-6.32],
    [femme,'queue',.957,0,44.9,-4.76,43.72,-5.49],
    [homme,'casquette',1.021,rouge,43.72,-5.49,44.9,-4.76],
  ];
  cours.forEach(([nom,coiffe,k,couleur,u,v,a,b],i)=>{
    const role=i<3?i:(i-3)%2;
    personne(nom,couleur?role===0?'collant':'maillot':'polo',coiffe,k,couleur,i<3?2:3,
      role?'stagiaire':'moniteur',(H,g,k)=>{
        const [x,z]=versJeu(u,v), [xx,zz]=versJeu(a,b);
        aTerre(g,x,z,Math.atan2(xx-x,zz-z));
        const anime=discuter(data,H,g,k,role);
        const debut=i<3?7.51:14.42;
        return (t,dt)=>anime(t+debut,dt);
      });
  });
  piqueNique.updateMatrix();
  for (const s of [-1,1]) {
    personne(s>0?homme:femme,s>0?'polo':'collant',s>0?'barbe':'volume',s>0?1.004:.977,s>0?0:rouge,
      1,'lecture-parcours',(H,g,k)=>{
        g.position.set(.128*s,.46,s*.648).applyMatrix4(piqueNique.matrix);
        g.rotation.y=piqueNique.rotation.y+(s>0?PI:0);
        if(s<0) {
          const plan=parcours();
          plan.position.set(.128,-.46,.648);
          g.add(plan);
        }
        const pauseAssise=pause(H,k,s);
        return t=>{
          pauseAssise(t);
          H.os[H.J.Head].rotation.x+=.38+.242*sin(t*.915+s);
        };
      });
  }
  const table=terrasse.children.filter(g=>g.name==='table-buvette')[1];
  table.updateMatrix();
  for(const s of [-1,1]) {
    personne(s>0?homme:femme,s>0?'bermuda':'polo',s>0?'barbe':'chignon',s>0?1.008:.967,0,2,
      'pause-buvette',(H,g,k)=>{
        g.position.set(0,.467,s*.894).applyMatrix4(table.matrix);
        g.rotation.y=table.rotation.y+(s>0?PI:0);
        const m=model();
        m.add(new T.CylinderGeometry(.038,.03,.096,14),s>0?0xf9f4e3:0x295a69,'trim',
          [.149,.352,.479]);
        m.cylinder([.149,.399,.479],[.149,.401,.479],.033,0x552d22,'tissu');
        g.add(m.finish('tasse'));
        return pause(H,k,s);
      });
  }
  const cadre=new Champ();
  let t=0,image=0;
  function update(dt,camera,weather) {
    const st=weather.state, h=st.hours;
    const nuit=st.night>.44||h<8||h>20.3;
    const ferme=nuit||['orage','neige'].includes(st.sky);
    const saison=st.month>=3&&st.month<=9;
    const jour=saison&&st.sky!=='pluie'&&h>9.15&&h<19.3;
    const monde=ferme?0:jour?(st.month>=4&&st.month<=8&&h>10.5&&h<18.6?3:2):1;
    const {x,z}=camera.position;
    group.visible=monde>0&&Math.abs(x+680)<410&&Math.abs(z+320)<430;
    if(!group.visible)return;
    t+=dt;
    image++;
    cadre.cadrer(camera,.18);
    const loin=Math.max(108,58*camera.projectionMatrix.elements[5]);
    const frais=!saison||st.sky==='pluie';
    for(const p of personnes){
      const g=p.g;
      g.visible=!!p.animer&&p.niveau<=monde;
      if(p.saison && p.hiver!==frais){p.saison(frais);p.hiver=frais;}
      if(!g.visible)continue;
      // Les déplacements et les contacts continuent derrière nous. Pour les
      // gestes sur place, couvrir aussi le reflet et les ombres proches.
      if(!p.marche){
        const dx=g.position.x-x, dz=g.position.z-z, d2=dx*dx+dz*dz;
        p.attente=Math.min(.09,p.attente+dt);
        if(d2>34*34&&!cadre.contient(dx,dz,4))continue;
        // À une centaine de mètres les mains font moins d'un pixel.
        // Échelonner les calculs des articulations sans toucher à l'horloge.
        if(d2>loin*loin&&((image+p.ordre)&1))continue;
        p.animer(t,p.attente);
        p.attente=0;
      }else p.animer(t,dt);
    }
  }
  return {group,update};
}
