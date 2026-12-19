// Budgets de rendu du lac. Les temps détaillés, les appels de dessin et
// le bilan de cadence sont accessibles avec window.lac.perf.report(renderer).
export const NIVEAUX = [
  // échelle de rendu (fraction de la résolution de l'écran, plafonnée en pixels), MSAA, post (occlusion + halo),
  // reflet (fraction), ombres (taille de la carte, 0 = sans), herbe (fraction des brins), équipages (images entre deux poses)
  // (anticrénelage 4× gardé partout : sans lui, les brins d'herbe plus fins qu'un pixel scintillaient ; sur une puce
  // Apple il coûte peu)
  {nom: 'minimal', pixels: .9e6, msaa: 4, post: false, reflet: .25, ombres: 0, herbe: .3, poses: 4},
  {nom: 'léger', pixels: 1.3e6, msaa: 4, post: false, reflet: .33, ombres: 0, herbe: .45, poses: 3},
  {nom: 'moyen', pixels: 1.8e6, msaa: 4, post: true, reflet: .4, ombres: 1024, herbe: .6, poses: 2},
  {nom: 'bon', pixels: 2.4e6, msaa: 4, post: true, reflet: .5, ombres: 1024, herbe: .8, poses: 2},
  {nom: 'beau', pixels: 3.2e6, msaa: 4, post: true, reflet: .5, ombres: 2048, herbe: 1, poses: 1},
  {nom: 'superbe', pixels: 4e6, msaa: 4, post: true, reflet: .6, ombres: 2048, herbe: 1, poses: 1},
];

// 30 i/s demandent 33,3 ms. À 60 Hz une seule présentation manquée
// coûte 16,7 ms. Mesurer aussi la proportion d'images au-delà de 40 ms
// pour distinguer ces trous d'une cadence régulière proche de la cible.
export function createPerf({cible=30,depart=3,auto=true,dynamique=true,leger=false,
  maintenant=()=>performance.now()}={}){
  const budget=1000/cible, etapes=new Map(), ecouteurs=[],surEchelle=[];
  const maxAuto=leger?2:NIVEAUX.length-1;
  const borner=v=>Number.isInteger(v)?Math.max(0,Math.min(NIVEAUX.length-1,v)):0;
  let niveau=borner(depart),echelle=1,allege=0,rapide=false,gel=false;
  let t0=0,debutPrecedent=null,frameMs=budget,cpu=0,gpu=null,anciennete=Infinity;
  let attente=1800,pression=0,bonnes=0,retard=0,marge=7600;
  const historique=new Float32Array(120);
  let prochain=0,nb=0;
  const pixels=n=>Math.min(NIVEAUX[n].pixels,leger?1e6:Infinity);
  function reglage(){
    const base=NIVEAUX[niveau];
    // Économiser d'abord dans le miroir. Garder les textures, le
    // lissage et la cadence des animations au premier plan.
    if(!allege)return base;
    return {...base,reflet:base.reflet*(allege===1?.83:.68),refletTous:allege===1?3:4};
  }
  function changer(n,e,a){
    const palier=n!==niveau||a!==allege,taille=e!==echelle;
    if(!palier&&!taille)return;
    niveau=n;echelle=e;allege=a;
    pression=bonnes=0;
    attente=rapide?400:1550;
    // Un changement de cible de rendu peut coûter une image. Attendre
    // les premiers échantillons du nouveau réglage avant d'agir à nouveau.
    gpu=null;anciennete=Infinity;
    if(palier)for(const f of ecouteurs)f(reglage(),niveau);
    if(taille)for(const f of surEchelle)f(echelle);
  }
  function processeur(){
    // La soumission peut attendre la carte. Si elle a consommé le
    // budget à elle seule, ne pas imputer cette attente au jeu.
    return cpu>frameMs*.72&&(gpu==null||gpu<Math.max(cpu*.76,budget*.9));
  }
  function baisser(){
    const cpuSeul=processeur();
    if(auto&&niveau>0&&(!dynamique||cpuSeul||echelle<=.82)){
      const n=niveau-1;
      // Conserver au mieux la définition effective pendant le changement
      // de niveau au lieu de multiplier deux baisses de résolution.
      const e=dynamique?Math.min(1,echelle*Math.sqrt(pixels(niveau)/pixels(n))):1;
      changer(n,e,0);
    }else if(auto&&niveau===0&&allege<2&&(cpuSeul||!allege||echelle<=.81||!dynamique)){
      changer(0,echelle,allege+1);
    }else if(dynamique&&!cpuSeul){
      const pas=frameMs>budget*1.52?.15:.1;
      const minimum=rapide?.65:.5;
      if(echelle>minimum)changer(niveau,Math.max(minimum,Math.round((echelle-pas)*100)/100),allege);
    }
  }
  function remonter(){
    if(dynamique&&echelle<1)changer(niveau,Math.min(1,echelle+.075),allege);
    else if(auto&&allege)changer(niveau,1,allege-1);
    else if(auto&&niveau<maxAuto)changer(niveau+1,1,0);
    bonnes=0;
  }
  function pause(ms){
    pression=bonnes=retard=0;
    attente=ms;
    debutPrecedent=null;
    gpu=null;anciennete=Infinity;
    nb=prochain=0;
  }
  function mesurer(d,c,g){
    const borne=Math.min(d,budget*3);
    const k=rapide?.16:.083;
    frameMs+=k*(borne-frameMs);
    cpu+=k*(Math.min(c,budget*3)-cpu);
    if(g!=null&&g>0&&g<500){
      gpu=gpu==null?g:gpu+.27*(g-gpu);
      anciennete=0;
    }else if(++anciennete>38)gpu=null;
    retard+=k*((d>budget*1.22?1:0)-retard);
    historique[prochain]=d;
    prochain=(prochain+1)%historique.length;
    nb=Math.min(nb+1,historique.length);
    if(gel||(!auto&&!dynamique))return;
    if((attente-=borne)>0)return;
    const trop=frameMs>budget*1.073||frameMs>budget*.92&&retard>.24;
    pression=Math.max(0,pression+borne*(trop?1:-2));
    if(pression>=(rapide?314:frameMs>budget*1.32?470:900)){
      // Réessayer plus tard un niveau qui vient tout juste d'échouer.
      if(attente>-3300&&!rapide)marge=Math.min(30000,marge+4000);
      pression=bonnes=0;
      baisser();
      return;
    }
    const confortable=frameMs<budget*(echelle<1?.79:.69)&&retard<.055&&
      (gpu==null||gpu<budget*.74);
    if(!rapide&&confortable){
      bonnes+=borne;
      if(bonnes>=(echelle<1?Math.min(marge,5500):marge))remonter();
    }else bonnes=0;
  }
  return {
    set rapide(v){rapide=!!v;pause(rapide?540:1300);},
    get rapide(){return rapide;},
    set gel(v){gel=!!v;pause(1300);},
    get gel(){return gel;},
    debut(){t0=maintenant();},
    t(nom,f){
      const a=maintenant();
      const r=f();
      const d=maintenant()-a;
      etapes.set(nom,(etapes.get(nom)??d)*.95+d*.05);
      return r;
    },
    fin(dt,gpuMs){
      // La cadence se mesure de début à début, indépendamment de la
      // simulation (pause, navigation, etc.). Tout le JS de l'image
      // compte, même entre deux sections chronométrées.
      const duree=maintenant()-t0;
      const d=debutPrecedent==null?0:t0-debutPrecedent;
      debutPrecedent=t0;
      if(globalThis.document?.hidden||d>1000){pause(1300);return;}
      if(d>0)mesurer(d,duree,gpuMs);
    },
    get niveau(){return niveau;},
    set niveau(n){changer(borner(n),echelle,0);},
    get reglage(){return reglage();},
    get echelle(){return echelle;},
    get allege(){return allege;},
    surEchelleChange(f){surEchelle.push(f);},
    surChangement(f){ecouteurs.push(f);f(reglage(),niveau);},
    get frameMs(){return frameMs;},
    // En mode rapide la définition a une limite plus haute. Ne pas
    // immobiliser l'écran de chargement en attendant de la franchir.
    get plancher(){
      return (!auto||niveau===0&&allege===2)&&(processeur()||!dynamique||echelle<=(rapide?.65:.5));
    },
    set auto(v){
      auto=!!v;pause(1500);
      changer(auto?Math.min(niveau,maxAuto):niveau,1,0);
    },
    get auto(){return auto;},
    report(renderer) {
      const lignes=[...etapes].sort((a,b)=>b[1]-a[1]).map(([k,v])=>k.padEnd(12)+' '+v.toFixed(2)+' ms');
      const info=renderer?.info.render;
      const liste=historique.slice(0,nb).sort();
      const p90=nb?+liste[Math.ceil(nb*.9)-1].toFixed(1):null;
      const moyenne=nb?liste.reduce((a,b)=>a+b,0)/nb:frameMs;
      const lentes=liste.reduce((n,t)=>n+(t>40),0);
      return {image:+moyenne.toFixed(2),ips:+(1000/moyenne).toFixed(1),lentes,cpu:+cpu.toFixed(2),
        gpu:gpu==null?null:+gpu.toFixed(2),p90,echantillons:nb,allege,
        niveau:niveau+' ('+NIVEAUX[niveau].nom+')',echelle:+echelle.toFixed(2),processeur:+cpu.toFixed(1),
        appels:info?.calls,triangles:info?.triangles,etapes:lignes};
    },
  };
}
