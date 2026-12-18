// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-velo.cjs [--leger]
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
    const auto=p.locator('#sAutomatique'), attente=()=>p.evaluate(async()=>{
      for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
    });
    const photo=async(nom)=>{if(process.env.PHOTOS)await p.screenshot({path:process.env.PHOTOS+'/'+nom+'.jpg',quality:92});};
    await p.evaluate(()=>lac.controls.go({mode:'pied',x:-761.8,z:-244.1,heading:80,pitch:-3}));
    await p.waitForFunction(()=>document.querySelector('#sAction').textContent.includes('Prendre le vélo'));
    assert.equal(await auto.isVisible(),false);
    await p.locator('#sAction').click();
    await p.waitForFunction(()=>lac.autour.etat.A);
    assert.equal(await auto.isVisible(),true);assert.equal(await auto.getAttribute('aria-pressed'),'false');
    const etat=()=>p.evaluate(()=>{const {x,z,cap,auto,boucle,v}=lac.autour.etat;return {x,z,cap,auto,boucle,v};});
    const debut=await etat();
    console.log(debut);
    assert.ok(Math.hypot(debut.x+761.8,debut.z+244.1)<.01,'Saut au départ du vélo');
    await photo('depart');
    await p.keyboard.down('ArrowUp');await p.keyboard.down('ArrowLeft');
    await p.waitForFunction(a=>lac.autour.etat.cap>a+.29,debut.cap);
    await p.keyboard.up('ArrowLeft');
    await p.waitForFunction(a=>lac.autour.etat.x>a+1.6,debut.x);
    await p.keyboard.up('ArrowUp');
    await auto.click();
    assert.equal(await auto.getAttribute('aria-pressed'),'true');
    for(const [width,height] of [[1366,768],[844,390],[1920,1080]]){
      await p.setViewportSize({width,height});await attente();
      const place=await p.evaluate(()=>[...document.querySelectorAll('#simpleBarre button')].map(b=>b.getBoundingClientRect()).filter(b=>b.width).map(b=>[b.left,b.right]));
      console.log(width,place.map(a=>a.map(Math.round)));
      assert.ok(place.length===7&&place[0][0]>0&&place[6][1]<=width,'Barre hors écran');
      await photo('barre'+width);
    }
    const jonction=await p.evaluate(()=>{
      const {autour:a,controls:c,promeneurs:p,camera,weather}=lac,s=a.etat;
      let vmax=0,steps=0;
      for(;steps<1100&&!s.boucle&&s.auto;steps++){
        const {x,z}=s;
        c.update(.06);a.update(.06,c.keys);p.update(.06,camera,weather,c.state);
        vmax=Math.max(vmax,Math.hypot(x-s.x,z-s.z)/.06);
      }
      return {x:s.x,z:s.z,vmax,steps,boucle:s.boucle,obstacle:c.state.obstacle};
    });
    console.log('Jonction',jonction);
    assert.ok(jonction.boucle&&jonction.vmax<6.52);
    await attente();await photo('guide');
    await p.keyboard.down('ArrowDown');await p.waitForFunction(()=>lac.autour.etat.v===0);
    await p.keyboard.up('ArrowDown');
    const arret=await etat();await attente();assert.ok((await etat()).v===0);
    await auto.click();await attente();
    const reprise=await etat();
    assert.ok(!reprise.auto&&Math.hypot(arret.x-reprise.x,arret.z-reprise.z)<.001);
    await p.locator('#sPonton').click();await attente();
    assert.equal(await auto.isVisible(),false);
    await p.setViewportSize({width:980,height:590});
    const controles=await p.evaluate(()=>{
      const {autour:a,controls:c,promeneurs:p,camera,weather,data}=lac;
      const s=a.etat,k=c.keys,ch=p.chemin;
      const r=[];
      for(const id of ['bord','papa','passage','basevoile','barrage','plage','ludolac','coucher','depart']){
        const v=document.getElementById('view');
        v.value=id;v.dispatchEvent(new Event('change'));
        c.update(.02);a.demarrer('vtt');a.update(.001,k);
        const debut=[s.x,s.z],d=p.plusProche(s.x,s.z).d;
        a.automatique();
        let vmax=0,pas=0,attente=0,obstacle,trace;
        for(;pas<1250&&!s.boucle&&s.auto;pas++){
          const {x,z}=s;
          c.update(.068);a.update(.068,k);p.update(.068,camera,weather,c.state);
          if(c.state.obstacle){attente++;obstacle=c.state.obstacle;}
          if(!trace&&s.raccord)trace=s.raccord.map(b=>[+b.x.toFixed(2),+b.z.toFixed(2)]);
          vmax=Math.max(vmax,Math.hypot(x-s.x,z-s.z)/.068);
        }
        r.push({id,d:+d.toFixed(2),pas,vmax:+vmax.toFixed(2),boucle:s.boucle,attente,obstacle,debut,fin:[s.x,s.z],trace});
        a.arreter();
      }
      return r;
    });
    for(const r of controles)console.log(JSON.stringify(r));
    assert.ok(controles.every(l=>l.boucle&&l.vmax<6.53));
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
