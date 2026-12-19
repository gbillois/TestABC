// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-balades.cjs [--ecran] [--deux-coeurs --ralenti]
// --ecran teste le lien tel qu'il sera ouvert. Sans cette option, injecter le
// même protocole permet de mesurer aussi une ancienne version du jeu.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const option=nom=>process.argv.includes('--'+nom);
const photos=process.env.PHOTOS;

(async()=>{
  const lien=option('ecran')||option('annuler');
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try{
    const p=await navigateur.newPage({viewport:{width:1920,height:1080}});
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{
      if(m.type()==='error')erreurs.push(m.text().slice(-800));
      if(m.text().startsWith('Essai de fluidité interrompu'))console.error(m.text());
    });
    if(!lien)await p.addInitScript(()=>{
      let i=238;
      Math.random=()=>((i=(Math.imul(i,1664525)+1013904223)>>>0)/4294967296);
    });
    if(option('ancien-gpu'))await p.addInitScript(()=>{
      const proto=WebGL2RenderingContext.prototype,extension=proto.getExtension;
      proto.getExtension=function(nom){
        if(['EXT_clip_control','EXT_color_buffer_float','EXT_color_buffer_half_float','EXT_disjoint_timer_query_webgl2'].includes(nom))return null;
        return extension.call(this,nom);
      };
    });
    const session=await p.context().newCDPSession(p);
    if(option('deux-coeurs'))await session.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:2});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=lien?'essai=fluidite':'view=bord&date=2025-07-14&h=13&sky=beau&wind=2&campings=5&qualite=auto';
    if(option('faible')){
      url.searchParams.set('qualite','0');url.searchParams.set('faible','');url.searchParams.set('fixe','');
    }
    const debut=Date.now();
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.promeneurs&&lac.joueur.pret,null,{timeout:165000});
    const attente=(Date.now()-debut)/1000;
    const ralenti=option('ralenti')?3:1;
    if(ralenti>1)await session.send('Emulation.setCPUThrottlingRate',{rate:ralenti});
    let trajets;
    if(lien){
      const fenetre=p.locator('#essai-lac');
      await fenetre.waitFor();
      if(option('annuler')){
        if(photos)await p.screenshot({path:photos+'/barre.png'});
        await fenetre.getByRole('button',{name:'Arrêter l’essai'}).click();
      }else{
        await p.waitForSelector('#essai-lac.bilan',{timeout:110000});
        trajets=await p.evaluate(()=>lac.essai);
        assert.equal(await fenetre.locator('tbody tr').count(),4,await fenetre.innerText());
        for(const [width,height] of [[1920,1080],[390,844],[1280,720]]){
          await p.setViewportSize({width,height});
          const taille=await fenetre.evaluate(e=>[e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]);
          assert.deepEqual(taille,[0,0],'Bilan tronqué à '+width+' px');
          if(photos)await p.screenshot({path:photos+'/bilan-'+width+'.png'});
        }
        await fenetre.getByRole('button',{name:'Jouer'}).click();
      }
      await fenetre.waitFor({state:'detached'});
      const image=await p.evaluate(()=>lac.renderer.info.render.frame);
      await p.waitForFunction(i=>lac.renderer.info.render.frame>i+4,image);
      assert.ok(await p.evaluate(()=>!document.body.classList.contains('en-essai')&&
        !new URL(location.href).searchParams.has('essai')&&lac.controls.state.mode==='pied'&&
        lac.joueur.tiers&&lac.weather.tempsReel&&!lac.autour.actif&&!lac.controls.keys.has('ArrowUp')));
    }else{
      const {mesurerBalades}=await import('../src/lac/balades-test.js');
      trajets=await p.evaluate(mesurerBalades,option('court')?{duree:1500,preparer:800}:{});
      assert.equal(await p.locator('#essai-lac').count(),0);
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    if(!option('annuler')){
      assert.equal(trajets?.length,4);
      for(const r of trajets){
        assert.ok(r.metres>.1&&r.n&&r.ips>0&&r.p90>0&&r.max>=r.p90,r.nom);
        assert.ok(r.appels&&r.triangles&&r.mini>0&&r.mini<=r.maxi,r.nom);
      }
    }
    console.log(JSON.stringify({attente,ralenti,trajets},null,2));
  }finally{await navigateur.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
