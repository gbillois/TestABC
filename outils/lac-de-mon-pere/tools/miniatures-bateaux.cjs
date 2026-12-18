// Régénération des vues de Naviguer avec les modèles navigables du jeu.
// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/miniatures-bateaux.cjs dossier-de-sortie
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

async function prendreVues() {
  const {scene, controls, boat, camera, renderer, joueur, water} = window.lac;
  const x = -368, z = -139;
  joueur.tiers = false;
  scene.getObjectByName('voisins').visible = false;
  const vue = {};
  // Azimut relatif, hauteur de l'œil, distance horizontale, hauteur de visée, champ vertical.
  const cadres = {
    caravelle: [-23, 3.42, 13.6, 3.35, 33],
    dart: [-26, 3.64, 16.8, 4.31, 35],
    optimist: [-36, 1.79, 6.63, 1.47, 33],
    kayak: [-22, 2.98, 5.5, .10, 23],
    zodiac: [-27, 3.84, 6.35, .43, 29],
    lou: [-29, 2.23, 3.98, .25, 28],
    barque: [-24, 2.85, 5.14, .26, 27],
    pedales: [29, 2.56, 4.65, .44, 29],
    'pedalo-greve': [-27, 2.46, 4.84, .71, 33]
  };
  const cv = document.createElement('canvas');
  cv.width = 960; cv.height = 300;
  const ctx = cv.getContext('2d',{alpha:false});
  ctx.imageSmoothingQuality='high';
  for (const {spec,boat:b} of boat.entries) {
    // Une seule coque à l'eau, amarres au ponton hors champ. Les silhouettes
    // invisibles ne doivent pas rester dans le calcul des ombres du lac.
    for(const e of boat.entries) {
      e.boat.group.visible=e.boat===b;
      e.lines.visible=false;
    }
    const [angle, hauteur, distance, visee, champ] = cadres[spec.id];
    // Vue bâbord sur l'Optimist pour lire le numéro de grand-voile.
    const babord = spec.id === 'optimist';
    const d = ((babord ? -angle : angle) + 26) * Math.PI / 180;
    b.launch(x,z,babord ? 206 : 26);
    b.update(0);
    controls.update=()=>{
      b.update(1/60);
      camera.position.set(x+Math.cos(d)*distance, hauteur,z+Math.sin(d)*distance);
      camera.fov=champ;
      camera.updateProjectionMatrix();
      camera.lookAt(x,visee,z);
      camera.updateMatrixWorld(true);
    };
    for(let i=0; i<10; i++) await new Promise(requestAnimationFrame);
    const ombres = water.mesh.material.uniforms.hullCount.value;
    if (ombres!==1) throw Error(spec.id+' · '+ombres+' ombres de coque');
    ctx.drawImage(renderer.domElement,0,0,cv.width,cv.height);
    vue[spec.id]=cv.toDataURL('image/jpeg',.94).split(',')[1];
  }
  return vue;
}

(async()=>{
  const dossier = process.argv[2];
  assert.ok(dossier, 'Indiquer le répertoire de sortie');
  fs.mkdirSync(dossier,{recursive:true});
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if (process.platform==='darwin') args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1920,height:600}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search='high&qualite=4&fixe&view=depart&date=2025-06-21&h=14.9&sky=beau&wind=1&from=315';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{ if(m.type()==='error') erreurs.push(m.text().slice(-800)); });
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.promeneurs,null,{timeout:180000});
    const vignettes=await p.evaluate(prendreVues);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    assert.equal(Object.keys(vignettes).length,9);
    for(const [id,b64] of Object.entries(vignettes)) {
      const fichier=Buffer.from(b64,'base64');
      assert.ok(fichier.length>5000,id+' · rendu vide');
      fs.writeFileSync(path.join(dossier,'bateau-'+id+'.jpg'),fichier);
      console.log(id, fichier.length);
    }
  } finally {await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
