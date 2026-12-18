// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-commandes.cjs [--leger]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1366,height:768},hasTouch:process.argv.includes('--tactile')});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=1';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.promeneurs,null,{timeout:180000});
    const tuiles=p.locator('#ecranSimple .tuile'), retour=p.locator('#sPonton');
    const attendre=()=>p.evaluate(async()=>{for(let i=0;i<5;i++)await new Promise(requestAnimationFrame);});
    await p.evaluate(()=>{
      window.evs=[];
      for(const type of ['pointerdown','pointerup','click'])document.addEventListener(type,e=>{
        if(e.target.closest('#sPonton'))evs.push(type+' '+e.target.nodeName);
      },true);
    });
    let total=0;
    for(const mode of ['vélo','bateau','pied','rosalie']){
      for(const cible of ['texte','icone','milieu','clavier','bord']) {
        await p.locator(mode==='bateau'?'#sBateaux':'#sAutour').click();
        await tuiles.nth(mode==='rosalie'?2:mode==='vélo'?1:0).click();
        await attendre();
        assert.equal(await retour.innerText(),mode==='bateau'?'Rentrer':'Arrêter');
        const b=await retour.boundingBox(), x=b.x+b.width*(cible==='bord'?.99:.5),y=b.y+b.height*(cible==='texte'?.79:cible==='icone'?.33:.5);
        await p.evaluate(()=>evs.length=0);
        if(cible==='clavier')await retour.press('Enter');
        else if(process.argv.includes('--tactile'))await p.touchscreen.tap(x,y);
        else{await p.mouse.move(x,y);await p.mouse.down();await attendre();if(cible==='bord')await p.mouse.move(b.x+b.width+4,y);await p.mouse.up();}
        await attendre();
        const etat=await p.evaluate(()=>[lac.controls.state.mode,lac.autour.actif,lac.boat.current?.id,evs]);
        console.log(mode,cible,...etat);
        if(etat[0]==='pied'&&!etat[1]&&!etat[2]&&etat[3].filter(e=>e.startsWith('click')).length<=1)total++;
      }
    }
    assert.equal(total,20);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
