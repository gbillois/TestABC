// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-zoom.cjs [--leger]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1366,height:768}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&date=2025-06-21&h=12.5&sky=beau&wind=1';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>!document.getElementById('demarrer').hidden,null,{timeout:180000});
    await p.locator('#demarrer').click();
    await p.waitForFunction(()=>window.lac?.ready);
    const m=await p.evaluate(async()=>{
      const {renderer,camera,scene}=lac;
      const [pres,moyen,loin]=['pres','moyen','loin'].map(k=>scene.getObjectByName('roseaux-'+k));
      const pavillons=[];
      scene.traverse(o=>{if(o.isMesh&&o.name.startsWith('pavillon-'))pavillons.push(o);});
      const b=loin.geometry.attributes;
      const liste=[];
      for(let i=0;i<loin.geometry.instanceCount;i++){
        const x=b.reed.getX(i),z=b.reed.getY(i),seed=b.rshape.getZ(i);
        if(Math.hypot(x+704,z+246)<14)liste.push({x,z,seed});
      }
      const dc=loin.material.uniforms.lodMin.value;
      const t0=performance.now();
      let hauteur=0,images=0,min=Infinity,visites=0,manques=0,mat=0,decalage=0;
      const debut=camera.position.clone();
      const prec=[];
      while(camera.position.x<-709.55&&performance.now()-t0<35000){
        await new Promise(requestAnimationFrame);images++;
        if(images%4!==1)continue;
        hauteur=Math.max(hauteur,Math.abs(moyen.material.uniforms.screenH.value-renderer.domElement.height));
        for(const m of [pres,moyen]){
          const u=m.material.uniforms,g=m.geometry,dispo=new Set();
          for(let i=0;i<g.instanceCount;i++)dispo.add(g.attributes.rshape.getZ(i));
          let n=0;
          for(const {x,z,seed} of liste){
            const r=Math.hypot(camera.position.x-x,camera.position.z-z)*(1+.19*seed);
            if(r<=u.lodMin.value||r>u.lodMax.value)continue;
            visites++;n++;
            if(!dispo.has(seed))manques++;
          }
          if(m===moyen&&camera.position.x<-738)min=Math.min(min,n);
        }
        const ecarts=[];
        for(const [i,p] of pavillons.entries()){
          const a=p.geometry.attributes.position,k=a.count-1;
          mat=Math.max(mat,Math.abs(a.getX(0)),Math.abs(a.getY(0)),Math.abs(a.getZ(0)));
          const bout=a.getX(k)+a.getZ(k)*.76;
          if(prec[i]!=null)ecarts.push(bout-prec[i]);
          prec[i]=bout;
        }
        if(ecarts.length)decalage=Math.max(decalage,Math.max(...ecarts)-Math.min(...ecarts));
      }
      return {images,dc,pieds:liste.length,visites,manques,hauteur,min,mat,decalage,
        drapeaux:pavillons.length,trajectoire:debut.distanceTo(camera.position)};
    });
    console.log(m);
    assert.ok(m.images>50&&m.trajectoire>60);
    assert.ok(m.dc>=85&&m.pieds>30&&m.min>=m.pieds*.85&&m.visites>1000);
    assert.equal(m.hauteur,0);assert.equal(m.manques,0);
    assert.ok(m.drapeaux>=6&&m.mat<1e-5&&m.decalage>.01);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
