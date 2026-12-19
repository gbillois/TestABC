// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-charge.cjs [--leger]
// Charge de la scène, indépendante de la fréquence de l'écran. Pour le
// débit réel, utiliser controle-rendu.cjs dans la même configuration.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

// Site, position XZ, cap, hauteur, tangage, focale verticale, format.
// true indique une hauteur relative au sol, sinon relative au lac.
const points=[
  ["avenue",-748,-236,262,2.5,-3.4,40,1.77,true],
  ["portail",-726.8,-291.16,96.2,3.54,-8.1,42.4,1.77],
  ["bois",862,298,54,1.62,-8,60,1.77,true],
  ["eau",-590,-310,264,1.81,-2,49,1.77],
  ["club",-684,-334,150,1.7,-8,54,1.77,true],
  ["stade",-622,150,240,6.21,-4,40,1.77],
  ["eau2",-473,-137,289,1.9,-1,50,1.77],
  ["eau3",-411,2,271,11,-2,32,1.77],
  ["eau4",-30,-6,247,2.4,-5,50,1.77],
  ["eau5",-280,188,171,4.2,-4,40,1.77],
  ["loge",-715,-294,302,6.83,-7,36,1.77],
  ["jardin",-772.6,-230,350,2.45,7,48,1.77,true],
  ["centre",-646,-269,289,3,-4,43,1.77],
  ["midi",-563,-251,271,4,-2,36,1.77],
  ["velo489",379.4,284.6,-72.26,1.79,-6,57,1.77,true],
  ["pre510",294.9,222.4,-144.73,1.68,-7,53,1.77,true],
  ["vers510",294.9,222.4,-219.73,1.81,-6,55,1.77,true],
  ["bosquet",256,215,195,1.66,-6,57,1.77,true],
  ["nord",263,229,50,1.79,-6,59,1.77,true],
  ["voiture",-762,-178,187,1.7,-8,55,1.73,true],
  ["haut",-747,-134,270,49,-57,58,1.8,true],
  ["suite",-771,18,265,54,-65,58,1.8,true],
  ["croix",-782,-20,188,1.68,-5,52,1.75,true],
  ["breuil",-188,311,312,2.4,-8,59,1.73,true],
  ["parkingStade",-706,239.7,184,2.4,-11,52,1.72,true]
];

// --matrices recompose une pose témoin à partir des coordonnées locales,
// une fois par point de vue et par miroir, sans modifier la scène.
function verifierMatrices(){
  const {scene,camera,water}=lac;
  const avant=scene.onBeforeRender,locale=scene.matrix.clone(),monde=locale.clone();
  const controle=window.controleMatrices={vue:0,miroir:0,noeuds:0,os:0,erreurs:[]};
  const visites=new Set();
  scene.onBeforeRender=function(r,s,cam,...args){
    avant.call(this,r,s,cam,...args);
    if(!controle.point||visites.has(cam)||cam!==camera&&cam!==water.mesh.camera)return;
    visites.add(cam);
    controle[cam===camera?'vue':'miroir']++;
    if(scene.matrixWorldAutoUpdate)controle.erreurs.push('Recalcul à chaque vue');
    scene.traverseVisible(o=>{
      controle.noeuds++;
      if(o.isBone)controle.os++;
      if(o.matrixAutoUpdate)locale.compose(o.position,o.quaternion,o.scale);
      else locale.copy(o.matrix);
      if(o.parent)monde.multiplyMatrices(o.parent.matrixWorld,locale);
      else monde.copy(locale);
      if(!monde.equals(o.matrixWorld)&&controle.erreurs.length<6)
        controle.erreurs.push([controle.point,cam===camera?'vue':'miroir',o.name||o.type,o.parent?.name]);
    });
  };
  controle.activer=site=>{controle.point=site;visites.clear();};
}

async function mesurer([site,x,z,cap,h,tangage,fov,format,relatif]){
  const {camera,controls,data,renderer,boat,joueur}=window.lac;
  const image=()=>new Promise(requestAnimationFrame);
  joueur.tiers=false;
  controls.state.x=x;controls.state.z=z;
  if(relatif)h+=Math.max(data.heightAt(x,z),data.surfaceAt(x,z),.2);
  controls.update=dt=>{
    camera.fov=fov;camera.aspect=innerWidth/innerHeight;
    camera.updateProjectionMatrix();camera.position.set(x,h,z);
    camera.rotation.set(tangage*Math.PI/180,-cap*Math.PI/180,0,'YXZ');
    boat.update(dt,null,camera.position);
  };
  window.controleMatrices?.activer(site);
  // Après stabilisation, inclure plusieurs renouvellements du miroir.
  for(let i=0;i<10;i++)await image();
  let total=0,pointe=0,appels=0;
  for(let i=0;i<6;i++){
    await image();
    const {triangles,calls}=renderer.info.render;
    total+=triangles;appels+=calls;pointe=Math.max(pointe,triangles);
  }
  return {site,appels:Math.round(appels/6),moyenne:Math.round(total/6),pointe};
}

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try{
    const p=await navigateur.newPage({viewport:{width:1080,height:720}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    const leger=process.argv.includes('--leger');
    url.search=(leger?'faible&qualite=0':'high&qualite=4')+
      '&fixe&campings=5&date=2025-07-14&h=13&sky=beau&wind=1&view=depart';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.addInitScript(()=>{
      let i=238;
      Math.random=()=>((i=Math.imul(i,1664525)+1013904223>>>0)/4294967296);
    });
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.promeneurs,null,{timeout:180000});
    const matrices=process.argv.includes('--matrices');
    if(matrices)await p.evaluate(verifierMatrices);
    const resultats=[];
    for(const v of points){
      await p.setViewportSize({width:1200,height:Math.round(1200/v[7])});
      const r=await p.evaluate(mesurer,v);
      console.log(JSON.stringify(r));
      assert.ok(r.appels>0&&r.pointe>=r.moyenne&&r.moyenne>10000,'Image vide à '+r.site);
      resultats.push(r);
    }
    if(matrices){
      const c=await p.evaluate(()=>{
        const {activer,...stats}=window.controleMatrices;
        return {...stats,restauree:lac.scene.matrixWorldAutoUpdate};
      });
      console.log(c);
      assert.deepEqual(c.erreurs,[]);
      assert.ok(c.restauree&&c.vue===points.length&&c.miroir>0&&c.os>100);
    }
    const moyenne=k=>Math.round(resultats.reduce((n,r)=>n+r[k],0)/resultats.length);
    console.log(JSON.stringify({vues:resultats.length,leger,appels:moyenne('appels'),
      moyenne:moyenne('moyenne'),pointe:Math.max(...resultats.map(r=>r.pointe))}));
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
