// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-saisons.cjs [--leger]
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
    const mesures=await p.evaluate(async()=>{
      const {weather,scene,controls,water}=lac;
      controls.go({mode:'pied',x:839.3,z:312,heading:58,pitch:-4});
      const arbres=lac.trees.trees;
      const palette={
        total:arbres.length,
        rouges:arbres.filter(t=>t.automne.r>2.65*t.automne.g).length,
        verts:arbres.filter(t=>t.automne.g>t.automne.r).length,
        aulnes:arbres.filter(t=>t.k===2||t.k===11).every(t=>t.automne.g>t.automne.r),
        peupliers:arbres.filter(t=>t.k===4||t.k===5).every(t=>t.automne.r<1.6*t.automne.g),
      };
      const tapis=scene.getObjectByName('Feuilles au sol');
      const gel=()=>water.mesh.material.uniforms.gel.value;
      const soleil=weather.env.sunDir;
      const image=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const resultats=[];
      async function transition(month,hours,interrompre=false){
        const avant=soleil.clone();
        weather.set({month,day:15,hours});
        const saut=soleil.distanceTo(avant);
        let images=0,max=0;
        const debut=performance.now();
        do {
          await image();
          max=Math.max(max,soleil.distanceTo(avant));
          avant.copy(soleil);
          images++;
          if(interrompre&&images===5)break;
          if(performance.now()-debut>20000)throw Error('Transition bloquée');
        }while(weather.state.partSaison<1);
        resultats.push({month,images,saut,max,glace:gel(),visible:tapis.visible,
          feuilles:tapis.children.reduce((s,m)=>s+m.count,0)});
      }
      await image();
      await transition(9,14.75);
      await transition(3,10,true);
      await transition(0,9.35);
      weather.set({hours:15});
      for(let i=0;i<200&&gel()>.005;i++)await image();
      const apresMidi=gel();
      await transition(6,10);
      return {resultats,apresMidi,palette};
    });
    const [automne,printemps,hiver,ete]=mesures.resultats;
    console.table(mesures.resultats);
    const {total,verts,rouges,aulnes,peupliers}=mesures.palette;
    console.log(mesures.palette);
    assert.ok(aulnes&&peupliers&&verts>total*.15&&rouges<total*.05);
    assert.ok(mesures.resultats.every(s=>s.saut<.00001&&s.images>=5&&s.max<.29));
    assert.ok(automne.visible&&automne.feuilles>100&&automne.glace<.001);
    assert.equal(printemps.images,5);
    assert.ok(hiver.glace>.70&&mesures.apresMidi<.01);
    assert.ok(ete.glace<.01&&!ete.visible);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
