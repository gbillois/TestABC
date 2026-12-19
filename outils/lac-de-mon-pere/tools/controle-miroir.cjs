// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-miroir.cjs [--leger] [--classique]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1280,height:720}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=6';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    if(process.argv.includes('--classique'))await p.addInitScript(()=>{
      const proto=WebGL2RenderingContext.prototype,extension=proto.getExtension;
      proto.getExtension=function(nom){
        if(nom==='EXT_clip_control')return null;
        return extension.call(this,nom);
      };
    });
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.promeneurs,null,{timeout:180000});
    const rapport=await p.evaluate(async()=>{
      const {renderer:r,scene,camera,controls,joueur,water,data,trees}=lac;
      const m=water.mesh,cible=m.getRenderTarget();
      const image=()=>new Promise(requestAnimationFrame);
      joueur.tiers=false;
      const largeur=704,hauteur=396;
      const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
      c.width=largeur;c.height=hauteur;
      const fixer=r.setRenderTarget,poses=[];
      let plein=false;
      r.setRenderTarget=function(t,...args){
        if(t===cible&&plein)t.viewport.set(0,0,t.width,t.height);
        return fixer.call(this,t,...args);
      };
      function dessiner(entier){
        plein=entier;
        m.forceUpdate=true;
        r.setRenderTarget(null);
        r.render(scene,camera);
        ctx.drawImage(r.domElement,0,0,largeur,hauteur);
        return ctx.getImageData(0,0,largeur,hauteur).data;
      }
      const effectifs=()=>{
        let nb=0;
        trees.group.traverse(o=>{
          if(o.visible&&o.geometry?.attributes.iPos)nb+=o.geometry.instanceCount;
        });
        return nb;
      };
      for(const [x,z,cap] of [[379.4,284.6,-72.26],[294.9,222.4,140.27],
        [862,298,54],[-762,-178,187],[-782,-20,188],[-772.6,-230,350]]){
        for(const biais of [-9,0,11]){
          const h=data.groundAt(x,z)+1.78;
          controls.state.x=x;controls.state.z=z;
          controls.update=dt=>{
            camera.position.set(x,h,z);
            camera.fov=55;camera.updateProjectionMatrix();
            camera.rotation.set(-.112,-(cap+biais)*Math.PI/180,0,'YXZ');
            lac.boat.update(dt,null,camera.position);
          };
          for(let i=0;i<5;i++)await image();
          if(!m.visible)continue;
          const arbres=effectifs();
          // Réinitialiser le tampon d'affichage multisample après le
          // traitement temporel du jeu avant les deux rendus témoins.
          for(let i=0;i<4;i++)dessiner(false);
          const a=dessiner(false);
          const {x:debut,z:taille}=cible.viewport;
          if(taille===cible.width&&x!==862)continue;
          const b=dessiner(true);
          if(cible.viewport.z!==cible.width)throw Error('Image de référence incomplète');
          plein=false;
          if(effectifs()!==arbres)throw Error('Niveau des arbres non rétabli après le reflet');
          let somme=0,net=0;
          for(let k=0;k<a.length;k+=4){
            const d=Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
            somme+=d;
            if(d>12)net++;
          }
          poses.push({x,z,cap:cap+biais,debut,taille,largeur:cible.width,ecart:somme/(largeur*hauteur),net});
        }
      }
      r.setRenderTarget=fixer;
      return {poses,inverse:camera.reversedDepth};
    });
    console.log(rapport.inverse?'profondeur inversée':'profondeur classique');
    console.table(rapport.poses);
    assert.ok(rapport.poses.some(v=>v.debut>0));
    assert.ok(rapport.poses.some(v=>v.debut===0));
    // Le ruisseau à gauche du chemin et le bras à droite partagent le miroir.
    assert.ok(rapport.poses.some(v=>v.x===862&&v.cap===45&&v.taille===v.largeur));
    assert.ok(rapport.poses.length>=9);
    for(const v of rapport.poses){
      assert.ok(v.ecart<.15&&v.net<220,JSON.stringify(v));
    }
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
