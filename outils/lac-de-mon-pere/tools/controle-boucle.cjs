// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-boucle.cjs [--leger] [--rosalie]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1366,height:768}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=1';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.promeneurs,null,{timeout:180000});
    await p.evaluate(()=>{for(let i=0;i<96;i++)lac.promeneurs.update(0,lac.camera,lac.weather,lac.controls.state);});
    const type=process.argv.includes('--rosalie')?'rosalie':'vtt';
    await p.waitForFunction(t=>!!lac.promeneurs.monture(t),type);
    const resultats=[];
    for(const dir of [1,-1]){
      const r=await p.evaluate(({dir,type})=>{
        const {autour:a,controls:c,promeneurs:p,camera,weather,data}=lac;
        const s=a.etat,k=c.keys,ch=p.chemin,m=data.contacts;
        const P=ch.en(120,{});
        c.go({mode:'pied',x:P.x,z:P.z,heading:Math.atan2(dir*P.tx,-dir*P.tz)*180/Math.PI,pitch:-4});
        c.update(0);a.demarrer(type);a.update(.001,k);a.automatique();
        const refus=[];
        let monde=0,d=0,vmin=7,arrets=0,mini=Infinity,ecart=0, maxPas=0;
        const dt=.096;
        let angleMax=0,gauche=0,droite=0;
        const ete={state:{...weather.state,hours:15,night:0,month:6,sky:'beau'}};
        for(let i=0;i<17500&&d<ch.L;i++){
          const {x,z,s:avant,boucle,cap}=s;
          c.update(dt);a.update(dt,k);p.update(dt,camera,ete,c.state);
          if(!s.auto)throw Error('Perdu le tour');
          maxPas=Math.max(maxPas,Math.hypot(s.x-x,s.z-z));
          if(!boucle)continue;
          const delta=s.cap-cap;
          angleMax=Math.max(angleMax,Math.abs(Math.atan2(Math.sin(delta),Math.cos(delta)))/dt);
          const roulis=s.A.rig.rotation.z;
          gauche=Math.min(gauche,roulis);droite=Math.max(droite,roulis);
          if(i%20===0)monde=Math.max(monde,p.etat().personnes);
          const av=ch.wrap(dir*(s.s-avant)+1)-1;
          d+=av;
          const j=c.state;
          if(d>20){
            vmin=Math.min(vmin,s.v);
            if(s.v<(type==='rosalie'?3.59:6.49))ecart++;
          }
          m.preparer(j);
          mini=Math.min(mini,m.ecartMobile(j.x+j.fx*j.ar,data.groundAt(j.x,j.z),j.z+j.fz*j.ar,j.largeur,(j.av-j.ar)*j.fx,(j.av-j.ar)*j.fz));
          if(j.obstacle){
            if(!arrets)refus.push([Math.round(s.s),+s.x.toFixed(2),+s.z.toFixed(2),j.obstacle,i]);
            if(++arrets>150)break;
          }else arrets=0;
        }
        a.arreter();
        return {dir,monde,d,angleMax,gauche,droite,L:ch.L,mini,vmin,maxPas,ecart,refus};
      },{dir,type});
      console.log(JSON.stringify(r));resultats.push(r);
    }
    for(const r of resultats){
      assert.ok(r.d>=r.L&&r.mini>=-.001&&r.maxPas<.88);
      assert.ok(r.angleMax<1.341&&r.monde>=5);
      if(type==='rosalie'){
        // La voiturette reste d'aplomb. Une brève attente est possible
        // au croisement des allées, sans traverser qui que ce soit.
        assert.ok(!r.gauche&&!r.droite&&r.ecart<70);
        assert.ok(r.refus.every(e=>e[3]==='passage occupé'));
      }else{
        assert.ok(r.gauche<-.06&&r.droite>.06&&Math.max(-r.gauche,r.droite)<=.391);
        assert.equal(r.refus.length,0);assert.equal(r.ecart,0);
      }
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
