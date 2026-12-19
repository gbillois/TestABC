// Tour réel du jeu compilé. Voir docs/CONTROLE-TOUR.md pour la comparaison IGN.
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const out = process.env.LAC_OUT || '/tmp/lactour';
const url = new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
url.search = 'high&qualite=4&view=depart&date=2025-06-21&h=12.5&sky=beau&campings=2';
const pied = process.argv.includes('--pied');
const inspection = process.argv.includes('--inspection');

async function tour() {
  fs.mkdirSync(out,{recursive:true});
  const args = ['--enable-gpu','--ignore-gpu-blocklist'];
  if (process.platform==='darwin') args.push('--use-angle=metal');
  const browser = await chromium.launch({args});
  try {
    const p = await browser.newPage({viewport:inspection?{width:960,height:600}:{width:800,height:800}});
    const erreurs = [];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready && window.lac.promeneurs,null,{timeout:300000});
    await p.addStyleTag({content:'body > :not(canvas){display:none!important}'});
    const axe = await p.evaluate(()=>{
      const {promeneurs:{chemin:c},joueur} = window.lac;
      joueur.tiers=false;
      return Array.from({length:c.N},(_,i)=>{
        const {x,z,largeur} = c.en(c.S[i],{});
        return [x,z,largeur];
      });
    });
    fs.writeFileSync(path.join(out,'chemin.json'),JSON.stringify(axe));
    const vues = [], largeur = 178;
    if(inspection) {
      // Quatre cadres jointifs. Environ 15 m en ligne droite, resserrés
      // à 5 m aux coudes, sur les ponts et aux changements de largeur.
      const direction=i=>{
        const [x,z]=axe[(i+axe.length)%axe.length], [u,v]=axe[(i+1+axe.length)%axe.length];
        return Math.atan2(v-z,u-x);
      };
      for(let i=0;i<axe.length;i++) {
        const virage=Math.cos(direction(i+1)-direction(i-2))<.945;
        const seuil=Math.abs(axe[(i+1)%axe.length][2]-axe[i][2])>.125;
        const ouvrage=[228,234,331,335,375,392,406,810,831,838,856].some(j=>Math.abs(i-j)<=2);
        if(i%3&&!virage&&!seuil&&!ouvrage)continue;
        for(const [j,vue] of ['aller','rive','retour','exterieur'].entries())
          vues.push({i,vue,angle:j*Math.PI/2});
      }
    }else for(let i=0;i<axe.length;i+=25)vues.push({i,vue:'dessus'});
    if (pied) for(let i=0;i<axe.length;i+=10)vues.push({i,vue:'pied'});
    for (const {i,vue,angle=0} of vues) {
      const nom = vue+'-'+String(i).padStart(3,'0')+'.jpg';
      if(process.argv.includes('--reprendre')&&fs.existsSync(path.join(out,nom))) continue;
      const [x,z] = axe[i], [u,v] = axe[(i+1)%axe.length];
      await p.evaluate(async ({x,z,u,v,dessus,largeur,angle,inspection})=>{
        const {controls:a,camera:c,data:d} = window.lac;
        a.state.x=x; a.state.z=z;
        const sol=d.pontAt(x,z)??Math.max(d.surfaceAt(x,z),d.groundAt(x,z));
        a.update=dt=>{
          c.fov=dessus ? 2*Math.atan(.5)*180/Math.PI : 66;
          c.aspect=inspection ? 1.6 : 1;
          c.updateProjectionMatrix();
          c.position.set(x,dessus?largeur:sol+(inspection?1.64:1.72),z);
          if(dessus)c.rotation.set(-Math.PI/2,0,0,'YXZ');
          else {
            const cap=Math.atan2(v-z,u-x)+angle;
            c.lookAt(x+Math.cos(cap),c.position.y-(Math.abs(Math.sin(angle))>.5?.37:.18),z+Math.sin(cap));
          }
          // Conserver la visibilité du bateau à quai selon la distance réelle.
          lac.boat.update(dt,null,c.position);
        };
        for(let j=0;j<(inspection?4:8);j++)await new Promise(r=>requestAnimationFrame(r));
      },{x,z,u,v,dessus:vue==='dessus',largeur,angle,inspection});
      await p.screenshot({path:path.join(out,nom),quality:94});
      if(erreurs.length)throw new Error(erreurs.join('\n'));
      console.log(nom);
    }
    fs.writeFileSync(path.join(out,'vues.json'),JSON.stringify({largeur,vues}));
  } finally {await browser.close();}
}
tour().catch(e=>{console.error(e);process.exitCode=1;});
