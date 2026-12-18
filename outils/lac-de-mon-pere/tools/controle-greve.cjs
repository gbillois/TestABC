// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-greve.cjs [--leger]
const {chromium} = require('playwright');
const assert = require('node:assert/strict');

// Tirer des rayons des deux côtés du plancher, y compris devant les
// deux tableaux. Exclure les réserves et sangles qui cacheraient les trous.
async function verifierPrame() {
  const T = await import('three');
  const {createOptimist} = await import('../src/lac/props/optimist.js');
  const g = createOptimist().getObjectByName('body');
  const rayon = new T.Raycaster();
  let fond=0, tableaux=0;
  for(let i=0;i<101;i++)for(let j=-10;j<=10;j++) {
    const u=.022+.956*i/100;
    const z=(.5+.065*Math.sin(Math.PI*u)-.2*u*u-.15)*j/10;
    rayon.set(new T.Vector3((u-.5)*2.31,.45,z),new T.Vector3(0,-1,0));
    const hits=rayon.intersectObject(g);
    assert.ok(hits.length>=2&&hits[0].point.y-hits.at(-1).point.y>.04,'Fond non fermé');
    fond++;
  }
  for(const s of [-1,1]) for(let i=-10;i<=10;i++) for(let j=0;j<20;j++){
    rayon.set(new T.Vector3(0,.204+.007*j,.018*i),new T.Vector3(s,0,0));
    const hits=rayon.intersectObject(g);
    assert.ok(hits.length>=2&&hits[0].distance>1.10,'Tableau ouvert');
    tableaux++;
  }
  return {fond,tableaux};
}

async function verifierSite() {
  const {scene,data,camera,renderer,controls,joueur}=lac;
  const prames=[], planches=[], p=camera.position.clone();
  for(let i=0;i<7;i++){
    const g=scene.getObjectByName('optimist'+i);
    g.updateWorldMatrix(true,true);
    const m=g.getObjectByName('body');
    let fond=Infinity;
    for(let i=0;i<m.geometry.attributes.position.count;i++){
      p.fromBufferAttribute(m.geometry.attributes.position,i).applyMatrix4(m.matrixWorld);
      fond=Math.min(fond,p.y-data.solPieton(p.x,p.z));
    }
    prames.push({id:g.name,fond,pneus:g.userData.pneus});
  }
  for(let i=0;i<3;i++){
    const g=scene.getObjectByName('paddle-greve'+i);
    planches.push(g.position.distanceTo(scene.getObjectByName('optimist0').position));
  }
  // Sous les deux ailes de l'ombrière. Le GLB de la plage doit déjà être chargé.
  if(!scene.getObjectByName('plage-acier'))throw Error('Modèle de plage absent');
  const bloc=!!scene.getObjectByName('plage-place');
  const a=17.6*Math.PI/180, c=Math.cos(a),s=Math.sin(a);
  const local=(u,v)=>[836+c*u+s*v,513+s*u-c*v];
  let mineral=0, trous=0, min=Infinity, max=-Infinity;
  for(let i=0;i<73;i++)for(let j=0;j<60;j++){
    const [x,z]=local(-.7+i*.2,28.28+j*.2);
    const y=data.solPieton(x,z);
    if(data.plage.surMineral(x,z))mineral++; else trous++;
    min=Math.min(min,y);max=Math.max(max,y);
  }
  // Mesurer le sol à travers l'ancienne intersection des deux surfaces.
  const ecran=renderer.domElement, image=()=>new Promise(requestAnimationFrame);
  joueur.tiers=false;
  const [x,z]=local(7.85,34);
  controls.state.x=x;controls.state.z=z;
  let decalage=0;
  controls.update=()=>{
    camera.fov=55;camera.position.set(x,3.23,z);
    camera.rotation.set(-.63,-1.88+decalage,0,'YXZ');
    camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  };
  for(let i=0;i<14;i++)await image();
  const cv=document.createElement('canvas'), ctx=cv.getContext('2d',{willReadFrequently:true});
  const w=cv.width=Math.floor(.36*ecran.width), h=cv.height=Math.floor(.38*ecran.height);
  let avant, sauts=0, total=0;
  for(let j=0;j<12;j++){
    decalage=(j%2 ? -.15 : .15)*2/(ecran.height*camera.projectionMatrix.elements[5]);
    await image();
    ctx.drawImage(ecran,Math.floor(.32*ecran.width),Math.floor(.34*ecran.height),w,h,0,0,w,h);
    const vue=ctx.getImageData(0,0,w,h).data;
    if(avant)for(let k=1;k<vue.length;k+=4) {
      if(Math.abs(vue[k]-avant[k])>=24)sauts++;
      total++;
    }
    avant=vue;
  }
  return {prames,planches,mineral,trous,min,max,bloc,sautsPourMille:1000*sauts/total};
}

(async()=>{
  console.log(await verifierPrame());
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1366,height:768}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=plage&date=2025-06-21&h=12.5&sky=beau&wind=1';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.scene.getObjectByName('plage-acier'),null,{timeout:180000});
    const v=await p.evaluate(verifierSite);
    console.log(v);
    assert.ok(v.prames.every(q=>q.fond>(q.pneus?.15:-.021)),'Coque enterrée');
    assert.ok(v.planches.every(d=>d>1.15),'Paddle en travers du tableau');
    assert.ok(!v.bloc&&!v.trous&&v.mineral===4380&&v.max-v.min<.15,'Sol de l’ombrière discontinu');
    assert.ok(v.sautsPourMille<16,'Scintillement sous l’ombrière');
    await p.locator('#sBateaux').click();
    const images=p.locator('#ecranSimple img');
    await images.first().waitFor();
    assert.equal(await images.count(),9);
    for(const [width,height] of [[1366,768],[1920,1080],[844,390],[1024,768]]) {
      await p.setViewportSize({width,height});
      const formats=await images.evaluateAll(nodes=>Promise.all(nodes.map(async n=>{
        await n.decode();
        const r=n.getBoundingClientRect();
        return [r.width/r.height,n.naturalWidth/n.naturalHeight];
      })));
      assert.ok(formats.every(([tuile,photo])=>photo>=3.2&&tuile<=photo*1.08&&tuile>1.9),'Recadrage du bateau à '+width);
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  } finally {await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
