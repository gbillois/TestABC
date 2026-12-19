// Même trajet dans le jeu et dans tools/controle-balades.cjs. La
// mesure suit les présentations du navigateur, sans lecture des
// pixels, capture d'écran, accélération ni pas de simulation imposé.
export async function mesurerBalades({preparer=2000,duree=6000,afficher=()=>{},annule=()=>false}={},lac=window.lac){
  const {controls:c,autour:a,promeneurs:p,renderer,perf}=lac;
  const ecran=renderer.domElement;
  const image=()=>new Promise(requestAnimationFrame);
  const trajets=[
    ['À pied · Base de voile','pied',-720,-286,165],
    ['Vélo · Sous-bois','vtt',862,298,54],
    ['Vélo · Rive sud','vtt',379,285,282],
    ['Louisette · Vers la base','lou',-590,-310,264],
  ];
  const resultats=[];
  function depart(type,x,z,cap){
    c.keys.delete('ArrowUp');
    a.arreter();
    if(type==='lou'){
      c.go({mode:'bateau',id:type,x,z,heading:cap,pitch:-6,fov:59,chase:true});
    }else{
      const proche=p.plusProche(x,z);
      const point=p.chemin.en(proche.s,{});
      const angle=Math.atan2(point.tx,-point.tz)*180/Math.PI;
      const heading=angle+(Math.cos((angle-cap)*Math.PI/180)<0?180:0);
      c.go({mode:'pied',x:point.x,z:point.z,heading,pitch:-4});
      c.update(0);
      a.demarrer(type);
      if(type==='vtt')a.automatique();
    }
    c.keys.add('ArrowUp');
  }
  let interrompu=document.hidden;
  function verifier(){if(document.hidden)interrompu=true;}
  document.addEventListener('visibilitychange',verifier);
  try{
    for(const [i,[nom,type,x,z,cap]] of trajets.entries()){
      if(annule()||interrompu)break;
      depart(type,x,z,cap);
      afficher(nom,i,trajets.length,0);
      const debut=await image();
      let t=debut;
      while(t-debut<preparer||type!=='lou'&&!a.etat.A){
        t=await image();
        if(annule()||interrompu)return null;
        if(t-debut>preparer+15000)throw Error('Modèle de promenade indisponible');
      }
      const departMesure=t,x0=c.state.x,z0=c.state.z;
      let prochain=t,appels=0,triangles=0,mini=Infinity,maxi=0;
      const temps=[];
      while(t-departMesure<duree){
        const precedent=t;
        t=await image();
        if(annule()||interrompu)return null;
        if(t<=precedent)continue;
        temps.push(t-precedent);
        appels+=renderer.info.render.calls;
        triangles+=renderer.info.render.triangles;
        mini=Math.min(mini,ecran.height);maxi=Math.max(maxi,ecran.height);
        if(t>=prochain){
          afficher(nom,i,trajets.length,Math.min(1,(t-departMesure)/duree));
          prochain=t+200;
        }
      }
      const n=temps.length,ms=t-departMesure;
      const metres=Math.hypot(c.state.x-x0,c.state.z-z0);
      if(!(metres>.1&&n&&appels&&triangles))throw Error('Trajet incomplet · '+nom);
      const r=perf.report(renderer);
      temps.sort((x,y)=>x-y);
      resultats.push({nom,n,ms,metres,ips:1000*n/ms,lentes:temps.filter(t=>t>40).length,
        p90:temps[Math.ceil(n*.90)-1],max:temps[n-1],mini,maxi,
        largeur:ecran.width,hauteur:ecran.height,appels:Math.round(appels/n),triangles:Math.round(triangles/n),
        niveau:perf.niveau,cpu:r.cpu,gpu:r.gpu,allege:r.allege});
    }
    return resultats.length===trajets.length?resultats:null;
  }finally{
    document.removeEventListener('visibilitychange',verifier);
    c.keys.delete('ArrowUp');
    a.arreter();
  }
}
