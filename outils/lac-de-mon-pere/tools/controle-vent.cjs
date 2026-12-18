// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-vent.cjs [--leger]
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

(async () => {
  const {BRISES, forceVent, degres, noeuds, secteur, gisement, allureVoile} = await import('../src/lac/vent-voile.js');
  const {BEAUFORT, COMPASS} = await import('../src/lac/weather.js');
  assert.deepEqual(BEAUFORT.map(forceVent), [0,1,2,3,4,5,6]);
  assert.deepEqual([.2,.3,1.6,3.4,5.5,8,10.8,13.9,17.2,20.8,24.5,28.5,32.7].map(forceVent),
    Array.from({length:13}, (_,i)=>i));
  assert.equal(degres(359.9), '000°');
  assert.equal(degres(-45), '315°');
  assert.equal(gisement(-94), '94° bâbord');
  assert.equal(gisement(97), '97° tribord');
  assert.deepEqual([0,44,-65,90,-120,156,179].map(allureVoile),
    ['Face au vent','Au près','Bon plein','Au travers','Au largue','Grand largue','Vent arrière']);
  const args = ['--enable-gpu','--ignore-gpu-blocklist'];
  if (process.platform === 'darwin') args.push('--use-angle=metal');
  const navigateur = await chromium.launch({args});
  try {
    const p = await navigateur.newPage({viewport:{width:1366,height:768}});
    const url = new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search = (process.argv.includes('--leger') ? 'low&qualite=0' : 'high&qualite=4') + '&view=depart&date=2025-06-21&h=12.5&sky=beau';
    const erreurs = [];
    p.on('pageerror', e => erreurs.push(e.message));
    p.on('console', m => { if (m.type()==='error') erreurs.push(m.text().slice(-800)); });
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready && lac.joueur.pret, null, {timeout:180000});
    const image = async nom => {
      if (process.env.PHOTOS) await p.screenshot({path:process.env.PHOTOS+'/'+nom+'.jpg',quality:94});
    };
    const cadrages = [[1366,768],[844,390],[1920,1080]];
    await p.locator('#sVent').click();
    for (const [width,height] of cadrages) {
      await p.setViewportSize({width,height});
      await image('menu'+width);
      const zone = await p.evaluate(() => {
        const m = document.querySelector('#ecranSimple .lignes');
        const box=m.getBoundingClientRect();
        if(Math.abs(box.x+box.width/2-innerWidth/2)>1)throw Error('Panneau de vent décentré');
        return [m.scrollHeight-m.clientHeight,[...m.querySelectorAll('button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText)];
      });
      console.log(width,zone);
      assert.ok(zone[0] <= 1 && zone[1].length === 0);
    }
    const groupe = i => p.locator('#ecranSimple .ligneE').nth(i).locator('button');
    for (const [j,choix] of [BEAUFORT, COMPASS, ['etabli','risees','rafaleux','oscillant']].entries()) {
      assert.equal(await groupe(j).count(), choix.length);
      for (let i=0; i<choix.length; i++) {
        const b = groupe(j).nth(i);
        const desc = await b.getAttribute('aria-label');
        assert.ok(desc);
        if (!j) assert.ok(desc.toLowerCase().includes(BRISES[i][0].toLowerCase()) && desc.includes('nœud'));
        if (j===1) assert.ok((await b.textContent()).includes(degres(choix[i][1])));
        const valeur = j===0 ? i : j===1 ? choix[i][1] : choix[i];
        await b.click();
        await p.waitForFunction(([j,i])=>document.querySelectorAll('#ecranSimple .ligneE')[j].querySelectorAll('button')[i].classList.contains('actif'),[j,i]);
        assert.equal(await p.locator(['#wind','#windFrom','#windType'][j]).inputValue(),String(valeur));
      }
    }
    await groupe(0).nth(4).click();
    await p.locator('#ecranSimple .ligneE:first-child button:nth-child(5).actif').waitFor();
    await p.locator('.fermerE').click();
    await p.locator('#sBateaux').click();
    await p.locator('#ecranSimple .tuile').filter({hasText:/[Oo]ptimist/}).click();
    await p.waitForFunction(()=>window.lac.boat.current?.type==='voile' && !document.getElementById('ventIndicateur').hidden);
    for (const [width,height] of cadrages) {
      await p.setViewportSize({width,height});
      await image('nav'+width);
      const v = await p.evaluate(() => {
        const el = id=>document.getElementById(id);
        const {boat,weather,simple}=lac;
        simple.update(0);
        const {aws,tws,awa}=boat.state;
        return {aws,tws,awa,from:weather.state.windFrom,
          vent:['viDir','viForce','niVentNom','niVent','niAngle'].map(id=>el(id).textContent),
          bas:el('navInfos').getBoundingClientRect().bottom};
      });
      console.log(width,v.vent,v.bas);
      assert.ok(v.bas < height);
      const bf = forceVent(v.tws);
      assert.deepEqual(v.vent,[
        COMPASS[secteur(v.from)][0]+' '+degres(v.from),
        'F'+bf+' · '+noeuds(v.tws)+' nd\n'+BRISES[bf][0],
        'Vent apparent',noeuds(v.aws)+' nd',gisement(v.awa)]);
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  } finally { await navigateur.close(); }
})().catch(err=>{console.error(err); process.exitCode=1;});
