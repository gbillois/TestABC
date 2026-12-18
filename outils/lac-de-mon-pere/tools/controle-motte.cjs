// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-motte.cjs [--leger]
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
    await p.locator('#sLieux').click();
    await p.locator('#ecranSimple .tuile').nth(7).click();
    await p.getByRole('button',{name:'Visiter le sommet à pied'}).click();
    assert.equal(await p.evaluate(()=>lac.controls.state.mode),'pied');
    await p.waitForFunction(()=>lac.scene.getObjectByName('promenade-motte')?.visible);
    const bilan=await p.evaluate(()=>{
      const {data:d,controls:c,camera,joueur:j,scene}=lac,s=c.state;
      j.tiers=false;
      const sol=(x,z)=>Math.max(d.heightAt(x,z),d.surfaceAt(x,z));
      const test=(x,z,dx,dz)=>{
        c.go({mode:'pied',x,z,heading:0,pitch:-1});c.update(0);
        const n=Math.ceil(Math.hypot(dx,dz)/.06);
        let y=sol(x,z),e=0,max=0,appuis=new Set(),obstacle='';
        for(let i=0;i<n;i++){
          c.avancer(dx/n,dz/n);c.update(0);
          const h=sol(s.x,s.z);
          if(s.obstacle)obstacle=s.obstacle;
          appuis.add(Math.round(100*h));
          max=Math.max(max,Math.abs(h-y));y=h;
          e=Math.max(e,Math.abs(camera.position.y-1.65-h));
        }
        return {x:s.x,z:s.z,e,max,appuis:appuis.size,obstacle};
      };
      const cuivre=test(2667.54,530.01,3,-.13);
      const rampe=test(2648.5,508,11.31,7.99);
      const appui=test(2665.8,532.82-4,2.1,5.48);
      const marches=test(2665.21,522.77,-4.21,1.22);
      const grotte=test(2654.9,544,0,-6);
      const recolte=d.motte.arbres.map(t=>t[2]).sort((a,b)=>a-b);
      const parvis=d.motte.herbe(2661,516);
      const ouv=scene.getObjectByName('ouvrages-motte');
      const surface=scene.getObjectByName('La Motte • relief et chemins');
      const pos=surface.geometry.getAttribute('position');
      let ecart=0;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),z=pos.getZ(i);
        if(x>2598&&x<2718&&z>464&&z<584&&i<145*145)continue;
        ecart=Math.max(ecart,Math.abs(d.heightAt(x,z)-pos.getY(i)));
      }
      return {rampe,cuivre,appui,marches,grotte,parvis,ecart,arbres:recolte.length,
        passages:ouv.children.length,sommets:pos.count};
    });
    console.log(JSON.stringify(bilan,null,1));
    const {rampe,cuivre,appui,marches,grotte}=bilan;
    assert.ok(bilan.ecart<.001&&bilan.sommets>70000&&bilan.arbres>420&&bilan.passages<7);
    assert.ok(bilan.parvis===null&&rampe.x>2659.7&&rampe.z>515.82&&rampe.max<.16);
    assert.ok(cuivre.x<2669.85&&cuivre.x>2669.25&&cuivre.obstacle==='table');
    assert.ok(appui.obstacle.includes('garde-corps')&&appui.z<533.1);
    assert.ok(marches.appuis>=6&&marches.max<.192&&marches.e<.001);
    assert.ok(grotte.z>540.1&&grotte.z<540.84&&grotte.max<.19);

    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
