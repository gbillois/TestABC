// Mesure les variations de cote à points fixes sur le lac. Le temps physique
// est celui du spectre, quelle que soit la cadence de rendu de la machine.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');

// Les bascules et le retour des rafales ont la même phase à 15 et 120 i/s.
async function profils() {
  const {brise}=await import('../src/lac/brise.js');
  const simuler=(type,fps)=>{
    const weather={state:{}};
    let recalages=0,age=0;
    const water={state:{},setWind(){recalages++;},souffle(U,from){
      if(age&&type==='rafaleux')assert.ok(Math.abs(U-weather.state.windSpeed)<9/fps,'Rafale discontinue');
    }};
    const vent=brise(water,weather,()=>.5);
    vent.regler(12.3,315,type);
    const trace=[];
    for(let i=1;i<=95*fps;i++){
      age=i/fps;
      vent.avancer(1/fps);
      if(i%(fps/5)===0)trace.push([weather.state.windSpeed,weather.state.windFrom]);
    }
    assert.equal(recalages,1);
    return trace;
  };
  for(const type of ['risees','oscillant','rafaleux','etabli']){
    const lent=simuler(type,15),rapide=simuler(type,120);
    assert.ok(lent.every(([u,a],i)=>Math.abs(u-rapide[i][0])+Math.abs(a-rapide[i][1])<1e-8));
    if(type==='rafaleux')assert.ok(lent.some(([u])=>u>16));
    if(type==='oscillant')assert.ok(lent.some(([,a])=>a>329.9));
  }
}

async function mesurer() {
  const {water, camera, controls, renderer, joueur} = lac;
  joueur.tiers=false;
  controls.update=()=>{
    camera.position.set(-654,1.34,-373);
    camera.rotation.set(-.19,-1.23,0,'YXZ');
    camera.fov=52;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  };
  const frame=()=>new Promise(requestAnimationFrame);
  const pts=[];
  for(const [x,z] of [[-657,-371],[-58,-75],[641,355]])for(let i=0;i<32;i++)
    pts.push([x+Math.sin(i*37.1)*12,z+Math.cos(i*17.4)*12]);
  const regle=(id,v)=>{
    const e=document.getElementById(id);
    e.value=v;
    e.dispatchEvent(new Event('input'));
  };
  const s=water.state;
  const ecran=renderer.domElement;
  const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  ctx.canvas.width=200;ctx.canvas.height=72;
  const resultats=[];
  for(const [type,force] of [['risees',6],['oscillant',6],['rafaleux',6],['risees',4],['etabli',6]]){
    regle('windType',type);regle('wind',force);
    let ancien, instant=s.clock;
    const vitesses=[],sauts=[],rotations=[],lum=[];
    let pixels,dir=s.rot.clone(),echelle=s.scale;
    for(let i=0;i<110;i++){
      await frame();
      const h=pts.map(([x,z])=>water.heightAt(x,z));
      const dt=s.clock-instant;
      if(dt<=0)continue;
      ctx.drawImage(ecran,.23*ecran.width,.55*ecran.height,.56*ecran.width,.31*ecran.height,0,0,200,72);
      const px=ctx.getImageData(0,0,200,72).data;
      if(ancien){
        const rms=Math.sqrt(h.reduce((n,y,j)=>n+(y-ancien[j])**2,0)/h.length);
        vitesses.push(rms/dt);
        sauts.push(rms);
        rotations.push(dir.distanceTo(s.rot)+Math.abs(echelle-s.scale));
        let dif=0;
        for(let j=1;j<px.length;j+=4)dif+=Math.abs(px[j]-pixels[j]);
        lum.push(dif*4/px.length);
      }
      dir.copy(s.rot); echelle=s.scale; instant=s.clock; ancien=h; pixels=px;
    }
    const ratio=a=>Math.max(...a)/a.slice().sort((x,y)=>x-y)[Math.floor(a.length/2)];
    resultats.push({type,force,pic:+ratio(vitesses).toFixed(2),recalages:rotations.filter(x=>x>.000001).length,
      amplitude:+Math.max(...sauts).toFixed(4),picLum:+ratio(lum).toFixed(2)});
  }
  return resultats;
}

(async()=>{
  await profils();
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:960,height:540}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=6&from=225&fixe';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret,null,{timeout:180000});
    const v=await p.evaluate(mesurer);
    console.table(v);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    assert.ok(v.every(a=>a.pic<3&&a.recalages===0),'Rupture de phase des vagues');
  } finally {await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
