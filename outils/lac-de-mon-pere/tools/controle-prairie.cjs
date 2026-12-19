// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-prairie.cjs [--leger]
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
    const r=await p.evaluate(async()=>{
      const {scene,controls,camera,data,weather}=lac;
      lac.joueur.tiers=false;
      const image=()=>new Promise(requestAnimationFrame);
      const nom='graminées du Breuil';
      const demarrage=!scene.getObjectByName(nom);
      let x=240,z=270,cap=0;
      controls.update=()=>{
        controls.state.x=x;controls.state.z=z;
        camera.position.set(x,data.groundAt(x,z)+1.62,z);
        camera.rotation.set(-.089,-cap*Math.PI/180,0,'YXZ');
        camera.fov=55;camera.updateProjectionMatrix();
      };
      await image();await image();
      const m=scene.getObjectByName(nom),g=m.geometry,u=m.material.uniforms;
      const {racine:a,port:b}=g.attributes;
      const connus=new Map(),types=new Set();
      let fuite=0,ecart=0,coupures=0,max=0,comparaisons=0;
      // Toutes les cellules du pré, puis deux côtés du même raccord.
      for(z of [170,213,260,307,354,394])for(x=25;x<458;x+=44){
        cap=(cap+127)%360;
        await image();
        max=Math.max(max,g.instanceCount);
        for(let i=0;i<g.instanceCount;i++){
          const X=a.getX(i),Z=a.getZ(i),Y=a.getY(i);
          const cle=X+','+Z;
          if(connus.has(cle))continue;
          if(data.surChemin(X,Z,2.05)||data.surRoute(X,Z)||data.inBuilding(X,Z)||Y<.126)fuite++;
          ecart=Math.max(ecart,Math.abs(Y-data.groundAt(X,Z)));
          types.add(b.getW(i));
          connus.set(cle,{X,Z,h:b.getY(i),a:b.getX(i),type:b.getW(i)});
        }
      }
      // Après les suppressions hors champ, une racine visible ne doit
      // jamais sauter au franchissement de cellule ou lors d'un demi-tour.
      z=270.01;
      for(x of [239.99,240.01])for(cap=0;cap<360;cap+=7){
        await image();
        const visibles=new Set();
        for(let i=0;i<g.instanceCount;i++){
          const cle=a.getX(i)+','+a.getZ(i);
          visibles.add(cle);
          const c=connus.get(cle);
          if(c&&(c.a!==b.getX(i)||c.h!==b.getY(i)||c.type!==b.getW(i)))coupures++;
        }
        const alpha=cap*Math.PI/180,ax=Math.sin(alpha),az=-Math.cos(alpha);
        const portee=u.portee.value;
        const tangente=1/camera.projectionMatrix.elements[0];
        for(const [cle,c] of connus){
          const dx=c.X-x,dz=c.Z-z;
          if(Math.abs(dx)>portee||Math.abs(dz)>portee||dx*dx+dz*dz>portee**2||
             Math.abs(dx*az-dz*ax)>tangente*(dx*ax+dz*az))continue;
          comparaisons++;
          if(!visibles.has(cle))coupures++;
        }
      }
      const ete=u.pousse.value;
      weather.set({month:9,day:18});
      do{await image();}while(weather.state.partSaison<1);
      const automne=u.pousse.value;
      x=-757;z=-235;await image();await image();
      return {demarrage,max,controlees:connus.size,types:types.size,fuite,ecart,coupures,comparaisons,
        ete,automne,masque:!m.visible};
    });
    console.log(r);
    assert.ok(r.demarrage&&r.masque);
    assert.ok(r.ete>.98&&r.automne<.2);
    assert.equal(r.types,8);
    assert.ok(r.controlees>50000&&r.comparaisons>100000&&r.max<66000);
    assert.equal(r.fuite,0);
    assert.equal(r.coupures,0);
    assert.ok(r.ecart<.0001);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
