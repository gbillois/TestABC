// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-lieux.cjs [--leger]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

function appuis() {
  const {scene,data,camera}=lac, mesures=[];
  const niveau=v=>v.y-Math.max(data.solPieton(v.x,v.z),data.surfaceAt(v.x,v.z));
  const p=camera.position.clone();
  for(const nom of ['le vélo','la Rosalie']) {
    const g=scene.getObjectByName(nom);
    g.updateWorldMatrix(true,true);
    g.traverse(o=>{
      if(!o.userData.roue)return;
      let min=Infinity;
      o.traverse(m=>{
        if(!m.isMesh)return;
        const pos=m.geometry.attributes.position;
        for(let i=0;i<pos.count;i++)min=Math.min(min,niveau(p.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld)));
      });
      mesures.push([nom,o.name,min]);
    });
  }
  const velo=scene.getObjectByName('le vélo').children[0];
  const bout=velo.localToWorld(p.set(-.42,1.016,.516));
  const dx=-3.599,dz=18.30,L=Math.hypot(dx,dz);
  const d=(bout.x+763.121)*dz/L-(bout.z+245.75)*dx/L;
  mesures.push(['le vélo','poignée sur la rambarde',d-.0285]);
  return mesures;
}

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
    const pose=await p.evaluate(appuis);
    console.table(pose);
    assert.ok(pose.length===7 && pose.every(a=>Math.abs(a[2])<.009),'Appui de roue ou de poignée incorrect');
    const tuiles=p.locator('#ecranSimple .tuile');
    const ids=['bord','fenetre','basevoile','barrage','plage','ludolac','coucher','motte','survol'];
    for(let i=0;i<ids.length;i++){
      const id=ids[i], dos=!['fenetre','survol','motte'].includes(id);
      // Arriver en bateau, puis à vélo. Inverser le mode précédent.
      if(i===2) {
        await p.locator('#sBateaux').click();
        await tuiles.first().click();
      }
      if(i===4) {
        await p.locator('#sAutour').click();
        await tuiles.nth(1).click();
      }
      await p.evaluate(flag=>{lac.joueur.tiers=!flag;},dos);
      await p.locator('#sLieux').click();
      await tuiles.nth(i).click();
      const lieu=await p.evaluate(async()=>{
        for(let i=0;i<5;i++)await new Promise(requestAnimationFrame);
        const {controls,joueur,camera}=lac, a=controls.state.heading*Math.PI/180;
        return {id:document.getElementById('view').value,visible:joueur.heros.groupe.visible,tiers:joueur.tiers,
          mode:controls.state.mode,
          recul:(controls.state.x-camera.position.x)*Math.sin(a)-(controls.state.z-camera.position.z)*Math.cos(a)};
      });
      console.log(lieu.id,lieu.mode,lieu.visible,lieu.tiers,lieu.recul);
      if(process.env.PHOTOS)await p.screenshot({path:process.env.PHOTOS+'/'+id+'.jpg',quality:94});
      assert.equal(lieu.id,id);
      assert.equal(lieu.tiers,dos);
      assert.equal(lieu.visible,dos);
      assert.ok(dos?lieu.mode==='pied'&&lieu.recul>.65:lieu.mode==='vol');
    }
    const allures=await p.evaluate(()=>{
      const {controls:a,joueur:j}=lac,r=[];
      const H=j.heros;
      function mesurer(nom,keys,tactile=false){
        a.stop();for(const k of keys)a.keys.add(k);
        a.touch.forward=+tactile;
        const x=a.state.x,z=a.state.z;
        for(let i=0;i<42;i++){a.update(1/60);j.update(1/60);}
        r.push({nom,...H.pas.poids,
          deplacement:Math.hypot(a.state.x-x,a.state.z-z),
          carrure:H.ou('LeftArm').distanceTo(H.ou('RightArm'))});
      }
      a.go({mode:'pied',x:-770,z:-219.66,heading:284,pitch:-9});
      j.tiers=true;
      mesurer('repos',[]);
      mesurer('marche',['ArrowUp']);
      mesurer('course',['KeyZ','ShiftLeft']);
      mesurer('après la course',['KeyW']);
      mesurer('tactile',[],true);
      mesurer('diagonale',['KeyD','ArrowUp']);
      mesurer('recul',['ShiftLeft','ArrowDown']);
      a.stop();
      return r;
    });
    console.table(allures);
    for(const a of allures){
      if(a.nom==='repos')assert.ok(a.repos>.98&&a.carrure<.34);
      else if(a.nom==='course')assert.ok(a.course>.92&&a.deplacement>2.3);
      else assert.ok(a.marche>.97&&a.course<.01&&a.deplacement<(a.nom==='après la course'?1.5:1.19)&&a.deplacement>.35,a.nom);
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
