// Lancement réel avec variations forcées du nombre de pixels du miroir.
// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-demarrage.cjs
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

async function mesurer() {
  const {water,renderer,perf,camera}=window.lac;
  const miroir=water.mesh, cible=miroir.getRenderTarget();
  let neuf=false, changements=0, rendus=0, vides=0;
  let utilise=false;
  cible.addEventListener('dispose',()=>{ neuf=true; changements++; });
  const dessiner=renderer.render;
  renderer.render=function(scene,vue) {
    if(this.getRenderTarget()===cible) { neuf=false; rendus++; }
    return dessiner.call(this,scene,vue);
  };
  const apres=miroir.onAfterRender;
  miroir.onAfterRender=function(...a){
    utilise=true;
    if(neuf) vides++;
    apres.apply(this,a);
  };
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{willReadFrequently:true});
  canvas.width=160; canvas.height=100;
  const lum=[];
  for(let i=0;i<42;i++) {
    // Nombre impair d'images entre deux changements pour couvrir les
    // deux parités lorsque le reflet est calculé une image sur deux.
    if(i%3===0)perf.niveau=1-perf.niveau;
    utilise=false;
    await new Promise(requestAnimationFrame);
    if(!utilise)continue;
    ctx.drawImage(renderer.domElement,0,0,160,100);
    const rgba=ctx.getImageData(0,0,160,100).data;
    // Sur l'axe du regard, zone du lac éloignée de la rive et de la Motte.
    const p=camera.position.clone().set(-520,0,-203).project(camera);
    const x=Math.round(80*(1+p.x)),y=Math.round(50*(1-p.y));
    const rang=[];
    for (let dx=-14;dx<=14;dx++)for(let dy=0;dy<3;dy++)rang.push(rgba[((y+dy)*160+x+dx)*4+1]);
    lum.push(rang.sort((a,b)=>a-b)[43]);
  }
  return {changements,rendus,vides,images:lum.length,min:Math.min(...lum),max:Math.max(...lum)};
}

async function verifier(){
  const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
  url.search='qualite=0&fixe&date=2025-06-21&h=12.5&sky=beau&campings=2';
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const page=await navigateur.newPage({viewport:{width:960,height:600}});
    const erreurs=[];
    page.on('pageerror',e=>erreurs.push(e.message));
    page.on('console',m=>{ if(m.type()==='error')erreurs.push(m.text().slice(-800)); });
    await page.goto(url.href);
    await page.waitForSelector('#demarrer:visible',{timeout:180000});
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.lac?.ready);
    const bilan=await page.evaluate(mesurer);
    console.log(bilan);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    assert.equal(bilan.changements,14);
    assert.ok(bilan.images>=40);
    assert.ok(bilan.rendus<bilan.images,'La cadence réduite des reflets a été désactivée');
    assert.equal(bilan.vides,0,'Reflet affiché sans rendu après réallocation');
    assert.ok(bilan.min>75,'Assombrissement anormal du lac au démarrage');
  } finally { await navigateur.close(); }
}
verifier().catch(e=>{ console.error(e); process.exitCode=1; });
