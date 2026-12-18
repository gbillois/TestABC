// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-avenue.cjs [--leger]
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1366,height:768}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=depart&date=2025-06-21&h=12.5&sky=beau&wind=1&campings=5';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.promeneurs,null,{timeout:180000});
    const mes=await p.evaluate(()=>{
      const {data:d,controls:c,scene}=lac,s=c.state;
      const preparer=d.contacts.preparer;
      d.contacts.preparer=j=>preparer(j,false);
      scene.updateMatrixWorld(true);
      const erreur=[],postes=[];
      let vehicules=0,places=0,contact=0;
      for(const {x,z,angle,w,axes} of d.sousCaisses){
        vehicules++;
        const co=Math.cos(angle),si=Math.sin(angle);
        for(const u of axes)for(const v of [-w+.2,w-.2]){
          const a=x+co*u-si*v,b=z+si*u+co*v;
          if(!d.inBuilding(a,b))erreur.push(['roue accessible',a,b]);
          contact++;
        }
      }
      for(let j=0;j<=245;j++)for(let k=-6;k<=6;k++){
        // Échantillonner à travers le joint dans l’axe des places en
        // épi, y compris au sommet des deux angles aigus.
        const t=j/49, u=Math.max(0,k)*.055;
        const x=-780+52.64-2.087*t+.075*k,z=-302+64.25+4.238*t-u*.45;
        if(!d.surRoute(x,z))erreur.push(['joint herbeux',x,z]);
        places++;
      }
      for(const [nom,dx,dz] of [['grille-base',-.972,-.235],['grille-ateliers',-.793,-.61],['grille-nord',-.578,.816]]){
        const porte=d.portes.find(g=>g.group.name===nom);
        if(!porte)throw Error('portail absent '+nom);
        const [x,z]=porte.centre;
        for(const sens of [1,-1]){
          c.go({mode:'pied',x:x-dx*2.7*sens,z:z-dz*2.7*sens,heading:Math.atan2(dx*sens,-dz*sens)*180/Math.PI,eye:1.55,pitch:-7});
          for(let j=0;j<88;j++){
            c.update(.064);
            c.avancer(.08*dx*sens,.08*dz*sens);
          }
          const avance=sens*((s.x-x)*dx+(s.z-z)*dz);
          postes.push([nom,sens,+avance.toFixed(2)]);
          if(avance<2.8)erreur.push(['passage bloqué',nom,sens,s.x,s.z]);
        }
      }
      d.contacts.preparer=preparer;
      return {vehicules,places,contact,postes,erreurs:erreur.length,detail:erreur.slice(0,6)};
    });
    console.log(mes);
    assert.ok(mes.vehicules>=10&&mes.postes.length===6);
    assert.equal(mes.erreurs,0);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
