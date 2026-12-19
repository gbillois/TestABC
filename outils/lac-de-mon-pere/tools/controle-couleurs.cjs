// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-couleurs.cjs
// Comparaison successive dans la même scène figée. Mesures de couleur
// uniquement, aucune déduction sur le débit pendant la lecture de pixels.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

async function mesurer({rgb,rgba,demi,compact}){
  const {scene,controls,joueur,renderer:r,chart,camera,weather,water,data}=window.lac;
  const gl=r.getContext();
  if(!gl.getExtension('EXT_color_buffer_float')||
    !gl.getInternalformatParameter(gl.RENDERBUFFER,gl.R11F_G11F_B10F,gl.SAMPLES)?.includes(4))
    return {support:false};
  const image=()=>new Promise(requestAnimationFrame);
  const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
  c.width=r.domElement.width;c.height=r.domElement.height;
  let choix=null,initial=null,vues=0,complet=true;
  const cible=r.setRenderTarget;
  r.setRenderTarget=function(t,...suite){
    const principal=t?.depthTexture&&t.samples===4&&t.width===c.width&&t.height===c.height;
    if(principal){
      if(initial===null)initial=t.texture.type;
      if(choix&&t.texture.type!==choix){
        t.dispose();
        t.texture.type=choix;
        t.texture.format=choix===compact?rgb:rgba;
      }
    }
    const v=cible.call(this,t,...suite);
    if(principal){
      vues++;
      complet&&=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;
    }
    return v;
  };
  Object.defineProperty(chart,'paused',{value:true});
  joueur.tiers=false;
  async function pixels(type){
    choix=type;
    for(let i=0;i<9;i++){
      water.mesh.forceUpdate=true;
      await image();
    }
    ctx.drawImage(r.domElement,0,0);
    return ctx.getImageData(0,0,c.width,c.height).data;
  }
  const tests=[];
  for(const [site,x,z,h,cap,heure,sol] of [
    ['portail',-726.8,-291.16,3.54,96.2,12],
    ['large',-30,-6,2.4,247,13],
    ['sous-bois',862,298,1.62,54,10,true],
    ['soir',-590,-310,1.81,264,21],
    ['nuit',-411,2,11,271,1]
  ]){
    const y=h+(sol?Math.max(.2,data.heightAt(x,z),data.surfaceAt(x,z)):0);
    controls.update=()=>{
      camera.fov=49;camera.updateProjectionMatrix();camera.position.set(x,y,z);
      camera.rotation.set(-.073,-cap*Math.PI/180,0,'YXZ');
    };
    weather.set({hours:heure});
    for(let i=0;i<10;i++)await image();
    const a=await pixels(demi),b=await pixels(compact);
    let s=0,grosses=0,n=0,lumiere=0;
    for(let i=0;i<a.length;i+=4)for(let k=i;k<i+3;k++){
      const e=Math.abs(a[k]-b[k]);
      s+=e;grosses+=e>8;lumiere+=a[k];n++;
    }
    tests.push({site,moyenne:s/n,ecartsSurMille:grosses*1000/n,luminance:lumiere/n});
  }
  return {support:true,vues,complet,initial,tests};
}

(async()=>{
  const T=await import('three');
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try{
    const page=await navigateur.newPage({viewport:{width:1280,height:720}});
    const erreurs=[];
    page.on('pageerror',e=>erreurs.push(e.message));
    page.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-500));});
    const url=new URL(process.env.LAC_URL||'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search='faible&qualite=0&fixe&view=depart&date=2025-06-21&h=12&sky=beau&wind=0';
    await page.goto(url.href);
    await page.waitForFunction(()=>window.lac?.ready&&lac.promeneurs,null,{timeout:160000});
    const r=await page.evaluate(mesurer,{rgb:T.RGBFormat,rgba:T.RGBAFormat,demi:T.HalfFloatType,compact:T.UnsignedInt101111Type});
    console.log(JSON.stringify(r,null,2));
    assert.deepEqual(erreurs,[]);
    if(!r.support)return;
    assert.equal(r.initial,T.UnsignedInt101111Type);
    assert.ok(r.vues>=90&&r.complet);
    for(const t of r.tests)assert.ok(t.luminance>3&&t.moyenne<2&&t.ecartsSurMille<10,t.site);
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
