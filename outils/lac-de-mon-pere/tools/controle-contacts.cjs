// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-contacts.cjs [--leger]
const {strict:assert}=require('node:assert');
const {chromium}=require('playwright');

function guide(trajet) {
  const {controls:a,promeneurs:p,base,camera,weather,simple,scene,joueur}=window.lac;
  const s=a.state;
  joueur.tiers=true;
  a.stop();
  a.go({mode:'pied',x:-771.8,z:-248.9,heading:91,eye:1.65,pitch:0});
  a.update(0);
  const portail=scene.getObjectByName('grille-base');
  const vantail=portail.children[0],cap=portail.rotation.y;
  document.getElementById('sPonton').click();
  const dt=.075;
  let arret=0,distance=0,ouverture=0,attente=0;
  for(let i=0;i<3200;i++){
    const {x,z}=s;
    simple.update(dt);
    base.update(dt,camera,weather);
    a.update(dt);
    joueur.update(dt);
    p.update(dt,camera,weather,s);
    const pas=Math.hypot(s.x-x,s.z-z);
    if(pas>.101)throw Error('Saut de position '+pas);
    if(!Number.isFinite(camera.position.y)||camera.position.y<1.6)throw Error('Caméra de marche');
    distance+=pas;
    arret=pas<.001?arret+dt:0;
    attente=Math.max(attente,arret);
    if(arret>6)throw Error('Marche guidée interrompue en '+JSON.stringify([s.x,s.z,s.obstacle]));
    ouverture=Math.max(ouverture,vantail.position.x);
    if(portail.rotation.y!==cap)throw Error('La grille pivote');
    if(Math.hypot(s.x-trajet.x,s.z-trajet.z)<.25){
      if(ouverture<5.9||vantail.position.x>.01)throw Error('Course du portail incomplète');
      return {metres:+distance.toFixed(2),ouverture:+ouverture.toFixed(3),attente:+attente.toFixed(2)};
    }
  }
  throw Error('Ponton non atteint');
}

function rencontres() {
  const {controls:a,promeneurs:p,data:d,camera,weather,scene,joueur}=window.lac;
  const s=a.state,c=p.chemin,m=d.contacts;
  joueur.tiers=false;
  const bilan={...m.etat(),contacts:[],rencontres:[]};
  const vue=(x,z,dx,dz)=>{
    a.go({mode:'pied',x,z,heading:Math.atan2(dx,-dz)*180/Math.PI,eye:1.65,pitch:0});
    a.update(0);
  };
  const moniteur=scene.getObjectByName('moniteur');
  if(!moniteur?.visible)throw Error('École de voile absente');
  // Partir de l'extérieur du cercle du groupe et viser le moniteur.
  for(const dt of [1/60,.1]){
    const {x,z}=moniteur.position;
    const dx=Math.sin(moniteur.rotation.y),dz=Math.cos(moniteur.rotation.y);
    vue(x-1.42*dx,z-1.42*dz,dx,dz);
    for(let i=0;i<Math.ceil(.7/dt);i++)a.avancer(dx*8.6*dt,dz*8.6*dt);
    const dist=Math.hypot(s.x-x,s.z-z);
    bilan.contacts.push({nom:s.obstacle,dist});
    if(s.obstacle!=='moniteur'||dist<.62||dist>.78)throw Error('Collision école '+JSON.stringify(bilan.contacts));
    a.avancer(-dx,-dz);
    if(Math.hypot(s.x-x,s.z-z)<dist+.92)throw Error('Bloqué dans le groupe');
  }

  const nuit={state:{...weather.state,hours:2,night:1}};
  for(const [role,dt,lat,v] of [
    ['jogging',1/60,.6,0],['jogging',.1,.6,0],['seul',1/24,.7,0],
    ['chien',1/30,.51,0],['velo',.1,.56,0],['couple',.1,.65,0],['famille',.1,.55,0],
    ['jogging',.1,.6,8.6],['velo',.1,.55,8.6],['seul',1/60,.7,3.6],
  ]) {
    const origine=c.S[147],P=c.en(origine,{}),Q=c.en(origine+5.25,{});
    vue(Q.x+lat*Q.nx,Q.z+lat*Q.nz,-Q.tx,-Q.tz);
    p.update(1.05,camera,nuit,s);
    p.update(1.05,camera,weather,s);
    const k=p.placer(role,P.x,P.z,1);
    if(k===false)throw Error('Modèle en attente '+role);
    let espace=Infinity,temoin=Infinity,depasse=false,n=0;
    for(;n<Math.ceil(13/dt);n++) {
      if(v&&n)a.avancer(-Q.tx*v*dt,-Q.tz*v*dt);
      p.update(dt,camera,weather,s);
      m.preparer(s);
      const libre=m.ecartMobile(s.x,d.groundAt(s.x,s.z),s.z,.282);
      const A=p.suivi(k,'#');
      if(!A)throw Error('Disparition '+role);
      temoin=Math.min(temoin,Math.hypot(A[0]-s.x,A[2]-s.z));
      espace=Math.min(espace,libre);
      if((A[0]-s.x)*Q.tx+(A[2]-s.z)*Q.tz>=(role==='famille'?4.4:2.6)) {depasse=true;break;}
    }
    const test={role,hz:Math.round(1/dt),v,temoin:+temoin.toFixed(3),marge:+espace.toFixed(5),depasse,duree:+(dt*n).toFixed(2)};
    bilan.rencontres.push(test);
  }
  return bilan;
}

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const b=await chromium.launch({args});
  try {
    const p=await b.newPage({viewport:{width:960,height:600}});
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+
        '&view=depart&date=2025-06-21&h=12.5&sky=beau&campings=2';
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.promeneurs&&lac.scene.getObjectByName('moniteur')?.visible,null,{timeout:180000});
    await p.evaluate(()=>{for(let i=0;i<90;i++)lac.promeneurs.update(0,lac.camera,lac.weather,lac.controls.state);});
    await p.waitForFunction(()=>lac.promeneurs.group.children.filter(a=>a.isGroup&&a.children.some(h=>h.isGroup)).length>=
      (location.search.includes('low')?14:28),null,{timeout:20000});
    for(const type of ['pied','vtt','rosalie'])await p.waitForFunction(t=>!!lac.promeneurs.monture(t),type);
    const {pier}=await import('../src/lac/dock.js');
    console.log('Maison au ponton',await p.evaluate(guide,pier.at(1.2,0)));
    const r=await p.evaluate(rencontres);
    const decors=await p.evaluate(conduite);
    const circulation=await p.evaluate(suivis);
    console.log(r.faces,r.troncs,r.contacts);
    console.table(r.rencontres);
    console.table(circulation);
    assert(!decors.length,'Blocage guidé '+JSON.stringify(decors.slice(0,4)));
    for(const test of circulation) {
      assert(test.marge>=-.001,'Chevauchement guidé '+JSON.stringify(test));
      assert(test.depasse,'Attente excessive guidée '+JSON.stringify(test));
      if(test.type==='vtt')assert(test.minimum>6.48,'Freinage du vélo '+JSON.stringify(test));
    }
    for(const test of r.rencontres) {
      assert(test.marge>=-.001,'Chevauchement '+JSON.stringify(test));
      assert(test.depasse,'Attente excessive '+JSON.stringify(test));
    }
    assert.deepEqual(erreurs,[],'Erreur du navigateur ou des shaders '+erreurs.join('\n'));
  } finally {await b.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
function conduite() {
  const {data:d,promeneurs:p}=window.lac;
  const c=p.chemin,m=d.contacts,f=m.preparer;
  m.preparer=j=>f(j,false);
  const erreurs=[];
  for(const type of ['pied','velo','rosalie']){
    const A=p.monture(type==='velo'?'vtt':type),s={},P={};
    for(const dir of [-1,1]){
      const vitesse=type==='pied'?1.8:type==='velo'?6.5:3.6;
      A.yaw=NaN;
      for(let i=0;i<c.L;i+=vitesse*.1){
        const ds=Math.min(c.L-i,vitesse*.1);
        const avance=p.franchir(A,dir*i,dir,ds,.1,s);
        if(avance<ds-.000001) {
          const j=c.en(dir*i,P);
          erreurs.push({type,dir,i:Math.round(i),x:+j.x.toFixed(2),z:+j.z.toFixed(2),nom:s.obstacle});
        }
        c.en(dir*(i+ds),P);
        const cap=Math.atan2(dir*P.tx,dir*P.tz);
        if(!Number.isFinite(A.yaw))A.yaw=cap;
        const diff=cap-A.yaw;
        A.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*.4;
      }
    }
  }
  p.monture(null);
  m.preparer=f;
  return erreurs;
}

function suivis(){
  const {promeneurs:p,autour:a,data:d,controls,camera,weather}=lac;
  const c=p.chemin,m=d.contacts,s=controls.state,keys=new Set(['KeyW']);
  const nuit={state:{...weather.state,hours:2,night:1}};
  const r=[];
  for(const type of ['pied','vtt','rosalie']){
    for(const dir of [-1,1]) for(const role of ['jogging','famille','couple','velo']) {
      const origine=c.S[147],P=c.en(origine,{}),Q=c.en(origine+dir*9.85,{});
      const heading=Math.atan2(dir*P.tx,-dir*P.tz)*180/Math.PI;
      controls.go({mode:'pied',x:P.x,z:P.z,heading,eye:1.65,pitch:0});
      controls.update(0);
      p.update(1.05,camera,nuit,s);p.update(1.05,camera,weather,s);
      const k=p.placer(role,Q.x,Q.z,-dir);
      if(k===false)throw Error('Modèle en attente '+role);
      a.demarrer(type);
      a.update(0,keys);
      a.etat.v=type==='vtt'?6.5:type==='rosalie'?3.6:1.8;
      let marge=Infinity,depasse=false,n=0,minimum=Infinity,progression=0;
      for(;n<125;n++){
        const dt=.1;
        const {x,z}=s;
        a.update(dt,keys);p.update(dt,camera,weather,s);
        minimum=Math.min(minimum,a.etat.v);
        progression+=Math.hypot(s.x-x,s.z-z);
        m.preparer(s);
        const j=m.ecartMobile(s.x+s.fx*s.ar,d.groundAt(s.x,s.z),s.z+s.fz*s.ar,s.largeur,(s.av-s.ar)*s.fx,(s.av-s.ar)*s.fz);
        const point=p.suivi(k,'#');
        if(!point)throw Error('Perdu '+role);
        marge=Math.min(marge,j);
        if(((s.x-point[0])*P.tx+(s.z-point[2])*P.tz)*dir>5.1){depasse=true;break;}
      }
      r.push({type,role,dir,depasse,marge:+marge.toFixed(5),duree:+(.1*n).toFixed(2),minimum:+minimum.toFixed(2),progression:+progression.toFixed(2)});
      a.arreter();
    }
  }
  return r;
}
