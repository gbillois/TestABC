// Mesures séparées. La lecture des pixels synchronise le GPU, jamais pendant la mesure de débit.
// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-rendu.cjs [--leger|--faible|--auto] [--ralenti] [--ancien-gpu] [--direct] [--sans-chrono] [--fluidite] [--immobile] [--sans-compact]
const assert = require('node:assert/strict');
const {chromium} = require('playwright');

async function mesurer({n,immobile}) {
  const {controls, joueur, data, camera, renderer, perf, boat} = window.lac;
  const ecran = renderer.domElement;
  const image = () => new Promise(requestAnimationFrame);
  joueur.tiers = false;
  const essais = [];
  let panorama = 0, decalage = 0;
  // Palissade, ardoises et marquages. Puis la grille de l'école avec les coques, les arbres et l'eau.
  for (const [site, x, z, cap, hauteur, tangage, champ] of [
    ['avenue',-748,-236,262,2.5+data.surfaceAt(-748,-236),-3.4,40],
    ['portail',-726.8,-291.16,96.2,3.54,-8.1,42.4],
  ]) {
    panorama = decalage = 0;
    controls.state.x = x; controls.state.z = z;
    controls.update = dt => {
      camera.fov = champ;
      camera.updateProjectionMatrix();
      camera.position.set(x,hauteur,z);
      camera.rotation.set(tangage*Math.PI/180, -(cap+panorama)*Math.PI/180+decalage, 0,'YXZ');
      // Reproduire la sélection des embarcations du port comme lors d'une promenade.
      boat.update(dt,null,camera.position);
    };
    for (let i=0; i<24; i++) await image();
    const temps = [];
    let appels = 0, triangles = 0;
    let precedent = await image();
    for (let i=0; i<n; i++) {
      panorama = 12 * Math.sin(i / n * Math.PI*2);
      const t = await image();
      appels += renderer.info.render.calls;
      triangles += renderer.info.render.triangles;
      temps.push(t-precedent);
      precedent = t;
    }
    const rapport = perf.report(renderer);
    const somme = temps.reduce((s,t)=>s+t,0);
    temps.sort((a,b)=>a-b);
    const res = {site, largeur:ecran.width, hauteur:ecran.height, ips:+(1000*n/somme).toFixed(1),
      p50:+temps[Math.floor(n*.5)].toFixed(1), p90:+temps[Math.floor(n*.9)].toFixed(1),
      lentes:temps.filter(t=>t>50.5).length, appels:Math.round(appels/n), triangles:Math.round(triangles/n),
      cpu:rapport.cpu, gpu:rapport.gpu, allege:rapport.allege, niveau:perf.niveau, echelle:rapport.echelle, etapes:rapport.etapes.slice(0,5)};
    // À-coups de ±0,12 pixel de la caméra. Comparer les luminances de la même fenêtre à l'échelle 1:1.
    // On relève aussi le contraste spatial pour repérer les faux gains de stabilité par floutage.
    // Sur demande, isoler les bords fins des mouvements des passants,
    // drapeaux et vaguelettes. Ne rien geler pendant la mesure du débit.
    const pause=Object.getOwnPropertyDescriptor(window.lac.chart,'paused');
    if(immobile)Object.defineProperty(window.lac.chart,'paused',{configurable:true,value:true});
    panorama = 0;
    for (let i=0;i<14;i++) await image();
    const cible = document.createElement('canvas'), ctx = cible.getContext('2d',{willReadFrequently:true});
    const w = cible.width = Math.min(ecran.width,720), h = cible.height = Math.min(ecran.height,360);
    let ancien, variation = 0, abrupt = 0, piqué = 0, lumiere = 0, pixels = 0;
    perf.gel = true;
    for (let i=0; i<13; i++) {
      decalage = (i%2===0 ? -.12 : .12)*2 / (ecran.height*camera.projectionMatrix.elements[5]);
      await image();
      ctx.drawImage(ecran, Math.floor((ecran.width-w)/2),Math.floor((ecran.height-h)/2),w,h,0,0,w,h);
      const a = ctx.getImageData(0,0,w,h).data, y = new Uint8Array(w*h);
      for (let j=0;j<w*h;j++) {
        const c = y[j] = (54*a[j*4]+183*a[j*4+1]+19*a[j*4+2])>>8;
        if (!ancien || j<=w || j%w===0) continue;
        const d = Math.abs(c-ancien[j]);
        lumiere += c;
        variation += d;
        if (d>=20) abrupt++;
        piqué += .5*(Math.abs(c-y[j-1])+Math.abs(c-y[j-w]));
        pixels++;
      }
      ancien = y;
    }
    perf.gel = false;
    if(immobile)Object.defineProperty(window.lac.chart,'paused',pause);
    essais.push({...res,immobile, luminance:+(lumiere/pixels).toFixed(1), variation:+(variation/pixels).toFixed(2),
      sautsPourMille:+(abrupt*1000/pixels).toFixed(2), contraste:+(piqué/pixels).toFixed(2)});
  }
  // Observer le poids de la dernière image au cours d'une translation
  // ordinaire, puis d'une coupe. Une image prise à un autre endroit
  // ne doit laisser aucune trace, y compris au retour à pied.
  const poids=[],positions=[],coupes8=[];
  if(perf.rendu.startsWith('stabilisé')){
    const render=renderer.render;
    renderer.render=function(scene,c){
      const u=scene.material?.uniforms;
      let brut;
      if(u?.memoire&&scene.material.fragmentShader.includes('uniform float memoire;')){
        poids.push(u.memoire.value);
        positions.push(camera.position.x);
        if(!u.memoire.value&&u.courante){
          const gl=renderer.getContext();
          brut=new Uint8Array(128*64*4);
          gl.readPixels(ecran.width>>2,ecran.height>>2,128,64,gl.RGBA,gl.UNSIGNED_BYTE,brut);
        }
      }
      const retour=render.call(this,scene,c);
      if(brut){
        const gl=renderer.getContext(),apres=new Uint8Array(brut.length);
        gl.readPixels(ecran.width>>2,ecran.height>>2,128,64,gl.RGBA,gl.UNSIGNED_BYTE,apres);
        let ecart=0;
        for(let i=0;i<brut.length;i++)ecart=Math.max(ecart,Math.abs(brut[i]-apres[i]));
        coupes8.push(ecart);
      }
      return retour;
    };
    const suivi=controls.update;
    let x=0;
    controls.update=dt=>{suivi(dt);camera.position.x+=x;};
    for(const delta of [0,.07,.15,26,26.12,26.28,0,.06,.12]){
      x=delta;
      await image();
    }
    renderer.render=render;
    controls.update=suivi;
  }
  return {carte:perf.carte, faible:perf.faible, leger:perf.leger, rendu:perf.rendu, couleur:perf.couleur, essais,poids,positions,coupes8};
}

(async () => {
  const url = new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
  const option = nom => process.argv.includes('--'+nom);
  const preset = option('auto') ? '' : option('faible') ? 'faible&qualite=0&fixe' :
    option('leger') ? 'low&qualite=0&fixe' : 'high&qualite=4&fixe';
  url.search = (process.env.LAC_REGLAGE ?? preset)+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=0&campings=2'+(option('direct')?'&direct':'');
  if(option('fluidite'))url.searchParams.set('fluidite','');
  const args = ['--enable-gpu','--ignore-gpu-blocklist'];
  if (process.platform==='darwin') args.push('--use-angle=metal');
  const navigateur = await chromium.launch({args});
  try {
    const page = await navigateur.newPage({viewport:{width:1920,height:1080}});
    if(option('ancien-gpu')||option('sans-chrono'))await page.addInitScript(({ancien,sans})=>{
      const proto=WebGL2RenderingContext.prototype,extension=proto.getExtension;
      proto.getExtension=function(nom){
        if(sans&&nom==='EXT_disjoint_timer_query_webgl2')return null;
        if(ancien&&['EXT_clip_control','EXT_color_buffer_float','EXT_color_buffer_half_float'].includes(nom))return null;
        return extension.call(this,nom);
      };
    },{ancien:option('ancien-gpu'),sans:option('sans-chrono')});
    if(option('sans-compact'))await page.addInitScript(()=>{
      const p=WebGL2RenderingContext.prototype,formats=p.getInternalformatParameter;
      p.getInternalformatParameter=function(cible,type,nom){
        if(type===this.R11F_G11F_B10F)return new Int32Array();
        return formats.call(this,cible,type,nom);
      };
    });
    const erreurs = [];
    page.on('pageerror',e=>erreurs.push(e.message));
    page.on('console',m=>{ if(m.type()==='error') erreurs.push(m.text().slice(-800)); });
    const session = await page.context().newCDPSession(page);
    if (option('deux-coeurs')) await session.send('Emulation.setHardwareConcurrencyOverride',{hardwareConcurrency:2});
    const debut = Date.now();
    await page.goto(url.href);
    await page.waitForFunction(()=>window.lac?.ready,null,{timeout:160000});
    const attente = (Date.now()-debut)/1000;
    const ralenti = option('ralenti') ? 3 : 1;
    if (ralenti>1) await session.send('Emulation.setCPUThrottlingRate',{rate:ralenti});
    const bilan = await page.evaluate(mesurer,{n:option('court')?45:135,immobile:option('immobile')});
    const compteur=page.locator('#fluidite');
    if(option('fluidite')){
      assert.match(await compteur.textContent(),/\d+ i\/s.*sur \d+/);
      assert.ok(await compteur.isVisible());
      if(process.env.LAC_APERCU)await page.screenshot({path:process.env.LAC_APERCU});
    }else assert.equal(await compteur.count(),0);
    console.log(JSON.stringify({attente,ralenti,...bilan},null,2));
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    if(option('direct'))assert.equal(bilan.rendu,'direct');
    else if(option('ancien-gpu')){
      assert.equal(bilan.rendu,'stabilisé 8 bits');
      if(option('auto'))assert.ok(bilan.faible&&bilan.leger,'Préparer les modèles légers dès le chargement');
    }
    if(option('sans-compact'))assert.notEqual(bilan.couleur,'R11G11B10F');
    if(bilan.rendu.startsWith('stabilisé')){
      assert.ok(bilan.poids.length>=8);
      let coupes=0;
      for(let i=1;i<bilan.poids.length;i++){
        const coupe=Math.abs(bilan.positions[i]-bilan.positions[i-1])>5;
        assert.equal(bilan.poids[i],coupe?0:1);
        if(coupe)coupes++;
      }
      assert.equal(coupes,2);
      if(bilan.rendu==='stabilisé 8 bits'){
        assert.ok(bilan.coupes8.length>=2&&bilan.coupes8.every(e=>e<=1),'Trace de la vue précédente après déplacement');
        assert.ok(bilan.essais.every(v=>v.sautsPourMille<16),'Scintillement au bord des lignes sur le rendu 8 bits');
      }
    }
    for (const r of bilan.essais) {
      if(option('sans-chrono'))assert.equal(r.gpu,null);
      assert.ok(r.luminance>30 && r.luminance<245,'Image vide ou brûlée');
      assert.ok(r.contraste>1 && r.variation<25,'Perte de détail ou clignotement massif');
    }
  } finally { await navigateur.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
