// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-rosalie.cjs [--leger]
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
    const btn=p.locator('#sAutomatique'),action=p.locator('#sAction');
    const station=await p.evaluate(()=>{
      const {scene,controls:c,promeneurs:p}=lac,g=scene.getObjectByName('la Rosalie');
      const {x,z}=g.position, q=p.plusProche(x,z), point=p.chemin.en(q.s,{});
      const heading=Math.atan2(point.tx,-point.tz)*180/Math.PI;
      c.go({mode:'pied',x:point.x,z:point.z,heading,pitch:-6});
      return {x:point.x,z:point.z,d:q.d,n:g.getObjectByName('Chaîne à rouleaux').count};
    });
    console.log('Station',station);
    await p.waitForFunction(()=>document.querySelector('#sAction').textContent.includes('Prendre la Rosalie'));
    assert.equal(await btn.isVisible(),false);
    await action.click();
    await p.waitForFunction(()=>lac.autour.etat.A?.rosalie);
    assert.equal(await btn.getAttribute('aria-pressed'),'false');
    assert.equal(await btn.isVisible(),true);
    const libre=await p.evaluate(()=>{
      const {autour:a,controls:c,promeneurs:p,camera,weather}=lac,s=a.etat;
      const r=s.A.rosalie, m=r.getObjectByName('Chaîne à rouleaux');
      const pos=()=>({x:s.x,z:s.z,v:s.v,cap:s.cap,z0:m.instanceMatrix.array[14],rot:r.roues[0].rotation.x});
      window.rouler=(n,...codes)=>{
        const k=new Set(codes);
        for(let i=0;i<n;i++){
          c.update(1/40);a.update(1/40,k);p.update(1/40,camera,weather,c.state);
        }
        return pos();
      };
      return {debut:pos(),braque:rouler(20,'ArrowLeft'),ligne:rouler(57,'ArrowUp'),
        gauche:rouler(15,'ArrowUp','ArrowLeft'),arriere:rouler(51,'ArrowDown'),n:m.count};
    });
    console.log(libre);
    const {debut,braque,ligne,gauche,arriere}=libre;
    assert.ok(libre.n>60&&libre.n===station.n);
    assert.ok(Math.hypot(station.x-debut.x,station.z-debut.z)<.05&&braque.cap===debut.cap);
    assert.ok(ligne.v>1&&gauche.cap>ligne.cap+.06&&arriere.v<0);
    assert.ok(Math.abs(ligne.z0-debut.z0)>.0001&&Math.abs(ligne.rot-debut.rot)>2);
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'),'true');
    const tour=await p.evaluate(()=>{
      const s=lac.autour.etat,{x,z}=s;
      rouler(530);
      return {auto:s.auto,boucle:s.boucle,v:s.v,d:Math.hypot(s.x-x,s.z-z)};
    });
    console.log('Sur la boucle',tour);
    assert.ok(tour.auto&&tour.boucle&&tour.v===3.6&&tour.d>22);
    await p.evaluate(()=>rouler(45,'ArrowDown'));
    await btn.click();
    assert.equal(await btn.getAttribute('aria-pressed'),'false');
    assert.equal(await p.evaluate(()=>lac.autour.etat.v),0);
    await p.locator('#sPonton').click();
    await p.waitForFunction(()=>!lac.autour.actif&&lac.controls.state.mode==='pied');
    assert.equal(await btn.isVisible(),false);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
