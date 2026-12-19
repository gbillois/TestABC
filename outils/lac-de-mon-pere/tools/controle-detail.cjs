// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-detail.cjs [--leger]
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
    const resultat=await p.evaluate(async()=>{
      const {scene,camera,controls,boat,joueur}=lac;
      const ecole=scene.getObjectByName('école-de-voile');
      const grilles=['petit-pont','ludolac-maquette','mobilier-plage','la Rosalie','le vélo'];
      const doubles=['passerelle-lointaine','ludolac-lointain','mobilier-plage-lointain',
        'rosalie-gare-lointain','vtt-gare-lointain'].map(n=>scene.getObjectByName(n));
      const originaux=grilles.map(n=>scene.getObjectByName(n));
      const echelles=[];
      const attente=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      joueur.tiers=false;
      const cap=(x,z,fov)=>{
        controls.state.x=x;controls.state.z=z;
        controls.update=dt=>{
          camera.position.set(x,5,z);
          camera.lookAt(586,4,581);
          camera.fov=fov;
          camera.updateProjectionMatrix();
          boat.update(dt,null,camera.position);
        };
      };
      const compter=(o,g)=>{
        let tris=0;
        o.traverse(m=>{
          if(!m.isMesh||(!g&&!m.layers.test(camera.layers)))return;
          const geo=m.geometry;
          tris+=(geo.index||geo.attributes.position).count/3*(m.isInstancedMesh?m.count:1);
        });
        return Math.round(tris);
      };
      let marche=0,masques=0,actifs=0;
      const stagiaire=ecole.getObjectByName('retour-hangar');
      const debut=stagiaire.position.clone();
      for(const [x,z,fov] of [[-725,-292,46],[-725,-292,6],[-725,-292,46],[620,534,51],[-725,-292,46]]){
        cap(x,z,fov);
        for(let i=0;i<4;i++)await attente();
        if(echelles.length===0)marche=debut.distanceTo(stagiaire.position);
        echelles.push({fov,x,lointains:doubles.map(o=>o.visible),
          detail:originaux.map(o=>compter(o,false)),total:originaux.map(o=>compter(o,true)),
          peau:doubles.map(o=>compter(o,true))});
        boat.group.traverse(o=>{
          if(o.name==='masque-eau'){masques++;if(o.layers.test(camera.layers))actifs++;}
        });
      }
      return {marche,masques,actifs,echelles};
    });
    console.log(JSON.stringify(resultat,null,2));
    assert.ok(resultat.marche>0,'Localiser les stagiaires même hors champ');
    assert.ok(resultat.masques>0&&resultat.masques===resultat.actifs,'Occlusion des fonds de coque');
    for(const etat of resultat.echelles){
      const loin=etat.x<0&&etat.fov>10;
      assert.deepEqual(etat.lointains,[loin,loin,loin,loin,etat.x>0]);
      for(let i=0;i<etat.lointains.length;i++){
        assert.ok(etat.peau[i]>0&&etat.peau[i]<etat.total[i]);
        if(etat.lointains[i])assert.ok(etat.detail[i]<.1*etat.total[i],'Éviter le rendu en double');
        else assert.equal(etat.detail[i],etat.total[i]);
      }
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
