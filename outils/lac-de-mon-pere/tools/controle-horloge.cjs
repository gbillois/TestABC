// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-horloge.cjs [--leger]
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
    const {avancerHeure,lireHeure}=await import('../src/lac/horloge.js');
    const t={year:2028,month:1,day:28,hours:23.75};
    avancerHeure(t,1800);
    assert.deepEqual(t,{year:2028,month:1,day:29,hours:.25});
    assert.equal(lireHeure(t.hours),'0 h 15');
    Object.assign(t,{year:2026,month:11,day:31,hours:23.5});
    for(let i=0;i<60*15;i++)avancerHeure(t,4);
    assert.equal(t.year,2027);assert.equal(t.month,0);assert.equal(t.day,1);
    assert.ok(Math.abs(t.hours-.5)<1e-8);
    await p.locator('#sMeteo').click();
    const bouton=p.locator('#sHorloge');
    assert.equal(await bouton.getAttribute('aria-pressed'),'false');
    const lire=()=>p.evaluate(()=>[lac.weather.state.hours,performance.now()]);
    await bouton.click();
    const [a,debut]=await lire();
    for(const [width,height] of [[1366,768],[844,390],[1920,1080]]){
      await p.setViewportSize({width,height});
      assert.ok(await p.evaluate(()=>[...document.querySelectorAll('#meteoBarre button')].every(b=>{
        const r=b.getBoundingClientRect();
        return r.left>=0&&r.right<=innerWidth&&b.scrollWidth<=b.clientWidth+1;
      })));
    }
    await p.waitForTimeout(1020);
    const [b,fin]=await lire();
    assert.ok(Math.abs((b-a)*3600-(fin-debut)*.001)<.29&&b>a);
    await bouton.click();
    const [f]=await lire();
    await p.waitForTimeout(325);
    assert.equal((await lire())[0],f);
    await p.locator('#meteoBarre button').nth(2).click();
    assert.ok((await lire())[0]!==f);
    console.log("Horloge, secondes réelles et simulées",(fin-debut)/1000,(b-a)*3600);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
