// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-ludolac.cjs [--leger]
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
    const {limite,accesParc}=await import('../src/lac/parc-ludolac.js');
    const {distanceContour}=await import('../src/lac/contour.js');
    const {TOUR,largeur}=await import('../src/lac/chemin.js');
    const {nage,echelles}=await import('../src/lac/circulation-ludolac.js');
    let marge=1e5;
    for(let i=0;i<largeur.length;i++){
      const j=(i+1)%largeur.length;
      const lire=(q,r,t)=>q+(r-q)*t;
      if(TOUR[2*i]<445||TOUR[2*i]>745)continue;
      for(let t=0;t<1;t+=.05){
        const x=lire(TOUR[2*i],TOUR[2*j],t),z=lire(TOUR[2*i+1],TOUR[2*j+1],t);
        marge=Math.min(marge,distanceContour(x,z,limite)-lire(largeur[i],largeur[j],t)*.5);
      }
    }
    assert.ok(marge>1.92,'Grille trop proche du circuit '+marge);
    const laterales=[
      [1.05,[[486,485],[480.5,488.8],[476.4,490.6],[472,498],[463.9,506]]],
      [1.55,[[705.6,490.6],[703.5,495.1],[701.5,499.3],[701.3,502.2],[702,508.8],[704.3,518.8],[706.8,528.8]]]
    ];
    for(const [r,l] of laterales)for(let i=1;i<l.length;i++)for(let t=0;t<1;t+=.02){
      const [x,z]=l[i].map((v,j)=>t*v+(1-t)*l[i-1][j]);
      assert.ok(distanceContour(x,z,limite)>r+.51,'Clôture dans une allée '+[x,z]);
    }
    const essais=[];
    for(let i=1;i<limite.length-2;i++){
      const [x,z]=limite[i-1],u=limite[i][0]-x,v=limite[i][1]-z,d=Math.hypot(u,v);
      for(let k=.5;k<d;k+=1.2)for(const s of [-1,1]){
        const a=x+k*u/d,b=z+k*v/d,nx=-s*v/d,nz=s*u/d;
        const X=a-nx*.66,Z=b-nz*.66;
        if(Math.abs(distanceContour(X,Z,limite))<.55)continue;
        essais.push({x:X,z:Z,nx,nz,action:accesParc(X,Z)?.type});
      }
    }
    const bilan=await p.evaluate(essais=>{
      const {controls:a,data:d}=lac;
      const c=a.state;
      let min=10,n=0;
      for(const {x,z,nx,nz,action} of essais){
        if(d.inBuilding(x,z))continue;
        a.go({mode:'pied',x,z,heading:0,pitch:-5});
        if(a.nage.proposer()?.type!==action)throw Error('Invite du mauvais côté '+[x,z]);
        a.avancer(1.61*nx,1.61*nz);
        const ecart=.66-(c.x-x)*nx-(c.z-z)*nz;
        if(ecart<.15)throw Error('Franchissement '+[x,z,nx,nz,ecart,c.obstacle]);
        min=Math.min(min,ecart);n++;
      }
      return {min,n};
    },essais);
    console.log({marge,bilan});
    assert.ok(bilan.n>800);

    const simuler=async(t,v=0)=>p.evaluate(async([t,v])=>{
      const {controls:a,joueur:j}=lac;
      a.touch.forward=v;
      for(let f=0;f<t*30;f++){a.update(1/30);j.update(1/30);}
      a.touch.forward=0;
      for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
    },[t,v]);
    const pos=async()=>p.evaluate(()=>{
      const {controls:a,joueur:j,camera:q}=lac,c=a.state,n=a.nage.etat;
      return {x:c.x,z:c.z,mode:c.mode,y:q.position.y,maillot:j.maillot,
        bassin:n?.bassin,immersion:n?.immersion,action:sAction.hidden?'':sAction.textContent,
        trajet:n?.trajet?.type,pose:n?.modele};
    });
    const placer=async(x,z,heading=0)=>{
      await p.evaluate(([x,z,heading])=>lac.controls.go({x,z,mode:'pied',heading,pitch:-5,
        maillot:true,entreeLudolac:lac.controls.state.entreeLudolac}),[x,z,heading]);
      await simuler(.1);
    };
    const aller=async id=>{await p.evaluate(id=>{view.value=id;view.dispatchEvent(new Event('change'));},id);await simuler(.1);};
    const bouton=async(id,t=.12)=>{await p.locator('#'+id).click({timeout:5000});await simuler(t);return await pos();};
    await aller('ludolac');
    const d=await pos();
    assert.equal(d.action,'Entrer dans le Ludolac');
    assert.equal(d.maillot,false);
    const pied=await bouton('sAction');
    assert.ok(pied.maillot&&pied.mode==='pied'&&pied.action==='');
    for(const [x,z] of [[627,474],[598,554],[651,535]]){
      await placer(x,z,231);
      assert.equal((await pos()).action,'Sortir du Ludolac');
      const q=await bouton('sAction');
      assert.ok(!q.maillot&&Math.hypot(q.x-d.x,q.z-d.z)<.02);
      await p.keyboard.press('e');await simuler(.14);
      assert.equal((await pos()).maillot,true);
    }
    const positions=echelles.map(([u,v])=>[...nage(u,v===0?-1.7:16.5),'N',u>=40]);
    // Grand bain aussi hors des échelles. Au bassin peu profond
    // marcher sans bouton et remonter en passant la margelle.
    positions.push([...nage(22,-1.7),'N'],[589.81,529,'R']);
    await placer(626,547,180);
    const rive=await pos();
    assert.equal(rive.action,'');
    const immersion=await p.evaluate(()=>{
      const {controls:a,data:d,camera:c}=lac,s=a.state;
      const chemin=[];
      for(const dir of [1,-1])for(let i=0;i<32;i++){
        a.avancer(0,dir*.1);a.update(0);
        chemin.push({x:s.x,z:s.z,y:c.position.y-s.eye-d.ludoSol,mode:s.mode});
      }
      return chemin;
    });
    const fond=immersion[31],retourP=immersion.at(-1);
    assert.ok(immersion.every(p=>p.mode==='pied'&&p.y>-.47&&p.y<.03));
    assert.ok(Math.abs(fond.y+.46)<.012&&fond.z>550,JSON.stringify(fond));
    assert.ok(Math.abs(retourP.y)<.024&&retourP.z<547.12,JSON.stringify(retourP));
    await placer(626,550.1,180);
    assert.ok(Math.abs((await pos()).z-550.1)<.05,'Reprise à pied dans la pataugeoire');
    await placer(626.35,557.9);
    const recale=await pos();
    assert.ok(Math.hypot(recale.x-626.35,recale.z-557.9)>7,'Reprise dans le champignon');
    for(const [x,z,nom,profond] of positions){
      await placer(x,z,260);
      const invite=await pos();
      assert.equal(invite.action,'Nager',JSON.stringify(invite));
      const q=await bouton('sAction',2.4);
      assert.ok(q.maillot&&q.bassin===nom&&q.pose==='brasse',JSON.stringify(q));
      if(profond){
        const profond=await bouton('sPlonger',2.5);
        assert.ok(profond.immersion>.98&&profond.y<1.46,JSON.stringify(profond));
        await p.keyboard.press('Space');await simuler(2.4);
      }
      assert.equal((await pos()).action,'Sortir du bassin');
      const sortie=await bouton('sAction',2.56);
      assert.ok(sortie.maillot&&sortie.mode==='pied',JSON.stringify(sortie));
    }
    console.log('Six accès aux bassins et deux plongées');
    // Atteindre la tour tout droit depuis l'entrée, se raviser en
    // chemin, regarder le lac puis descendre les deux spirales.
    await aller('ludolac');
    await bouton('sAction');
    await simuler(3.92,1);
    const depart=await pos();
    assert.equal(depart.action,'Monter au toboggan');
    await bouton('sAction',5);
    assert.equal((await pos()).pose,'escalier');
    const retour=await bouton('sPonton',8);
    assert.ok(retour.mode==='pied'&&retour.maillot&&Math.hypot(retour.x-depart.x,retour.z-depart.z)<.43);
    const haut=await bouton('sAction',26);
    assert.ok(haut.y>12&&haut.action==='Prendre le toboggan',JSON.stringify(haut));
    const panorama=await p.evaluate(()=>{
      const a=lac.controls,angle=a.state.heading;
      a.touch.turn=1;for(let i=0;i<32;i++)a.update(1/30);
      a.touch.turn=0;
      return a.state.heading-angle;
    });
    assert.ok(panorama>60);
    const redevenu=await bouton('sPonton',25);
    assert.equal(redevenu.action,'Monter au toboggan');
    await bouton('sAction',25);
    const courbe=await bouton('sAction',7);
    assert.equal(courbe.pose,'assis');
    assert.ok(courbe.maillot);
    await simuler(12);
    const chute=await pos();
    assert.ok(chute.pose==='brasse'&&chute.bassin==='S'&&chute.action==='Sortir du bassin',JSON.stringify(chute));
    const sec=await bouton('sAction',5.81);
    assert.ok(sec.mode==='pied'&&sec.maillot&&sec.z>542.1);
    await placer(depart.x,depart.z,19);
    await bouton('sAction',4);
    await aller('basevoile');
    const annule=await pos();
    assert.ok(!annule.maillot&&annule.mode==='pied'&&annule.bassin==null);
    console.log('Retour en cours de montée, belvédère, descente, réception et interruption vérifiés');
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
