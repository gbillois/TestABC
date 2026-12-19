// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-nage.cjs [--leger]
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
    const pos=async()=>p.evaluate(()=>{
      const {controls:a,joueur:j,camera,boat}=lac,c=a.state,n=a.nage.etat;
      return {mode:c.mode,x:c.x,z:c.z,maillot:j.maillot,y:camera.position.y,
        type:n?.trajet?.type,prof:n?.profondeur,immersion:n?.immersion,modele:n?.modele,plonge:n?.plonger,
        action:sAction.hidden?'':sAction.textContent,navire:boat.current?.id};
    });
    const cycle=async(t,v=0)=>p.evaluate(async([t,v])=>{
      const {controls:a,joueur:j}=lac;
      a.touch.forward=v;
      for(let f=0;f<t*30;f++){a.update(1/30);j.update(1/30);}
      a.touch.forward=0;
      for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
    },[t,v]);
    const aller=async id=>{await p.evaluate(id=>{view.value=id;view.dispatchEvent(new Event('change'));},id);await cycle(.1);};
    const bouton=async(id,t)=>{await p.locator('#'+id).click();await cycle(t);};
    const controle=async(mode,maillot)=>{
      const q=await pos();
      assert.equal(q.mode,mode,JSON.stringify(q));assert.equal(q.maillot,maillot);
      return q;
    };
    await aller('plage');
    const avant=await controle('pied',false);
    assert.equal(avant.action,'Nager');
    await bouton('sAction',9);
    const eau=await controle('nage',true);
    console.log({avant,eau});
    assert.ok(eau.y>.5&&eau.prof>.94&&eau.modele==='brasse');
    assert.equal(eau.action,'Rejoindre la plage');
    await bouton('sAction',9);
    await controle('pied',false);
    await aller('baignade');
    await p.keyboard.press('KeyE');await cycle(10);
    await controle('nage',true);
    await cycle(4,1);
    await p.keyboard.press('Space');await cycle(2.4);
    const fond=await controle('nage',true);
    console.log({fond});
    assert.ok(fond.plonge&&fond.y<-.12&&fond.immersion>.23&&fond.prof-fond.immersion>.733);
    assert.equal(await p.locator('#sPlonger').innerText(),'Remonter');
    await bouton('sPlonger',2.45);
    const haut=await controle('nage',true);
    assert.ok(!haut.plonge&&haut.y>.31&&haut.immersion<.045);
    const profils=[[1920,1080],[1366,768],[1080,720],[1024,600],[844,390],[740,360]];
    for(const [width,height] of profils){
      await p.setViewportSize({width,height});
      const soucis=await p.evaluate(()=>{
        const elems=Array.from(document.querySelectorAll('#simpleBarre button,#simple > button,#sAction')).filter(el=>el.offsetWidth);
        const visibles=elems.map(el=>[el.id,el.getBoundingClientRect()]);
        const lignes=[];
        for(let i=0;i<visibles.length;i++){
          const [k,v]=visibles[i];
          if(v.left<-.01||v.right>innerWidth+.01||v.top<-.01||v.bottom>innerHeight+.01)lignes.push([k,'hors cadre']);
          for(const [nom,r] of visibles.slice(0,i))
            if(Math.min(v.right,r.right)-Math.max(v.left,r.left)>.05&&Math.min(v.bottom,r.bottom)-Math.max(v.top,r.top)>.05)
              lignes.push([k,nom]);
        }
        return lignes;
      });
      if(soucis.length)console.log(width,height,soucis);
      assert.equal(soucis.length,0);
    }
    await p.setViewportSize({width:1366,height:768});
    await bouton('sPonton',.3);
    const retour=await controle('pied',false);
    assert.ok(Math.hypot(retour.x-788.5,retour.z-449)<.05);
    const reprise=await p.evaluate(()=>{
      const {controls:a,boat,joueur:j}=lac,c=a.state,n=a.nage;
      const faire=t=>{for(let i=0;i<t*30;i++){a.update(1/30);j.update(1/30);}};
      const defauts=[];
      const verifier=(ok,nom)=>{if(!ok)defauts.push(nom);};
      let essais=0;
      for(const id of ['pedales','pedalo-greve']){
        for(const angle of [0,45,90,135,180,225,270,315]){
          a.go({mode:'bateau',id,heading:angle,pitch:-6,x:-100,z:0});
          const {x,z,heading:h}=boat.state;
          if(!n.agir('saut')){defauts.push(['saut',id,h]);continue;}
          faire(1.6);
          verifier(c.mode==='nage'&&j.maillot&&n.proposer()?.type==='retour','flottaison arrière');
          const {fx,fz}=n.etat.bateau;
          verifier(Math.abs(Math.hypot(c.x-x,c.z-z)-2.85)<.05,'tableau');
          const deplacer=(u,v)=>{c.x=x+u*fx-v*fz;c.z=z+u*fz+v*fx;};
          for(const [u,v] of [[3,0],[-2.2,1.54],[-2.2,-1.54],[-3.4,0],[0,2.1]]){
            deplacer(u,v);verifier(!n.agir('retour'),'retour hors arrière');
          }
          deplacer(-2.844,0);
          verifier(n.plonger()&&!n.agir('retour'),'retour en plongée');
          n.plonger();c.heading=h+117;
          verifier(n.agir('retour'),'remontée');
          faire(1.5);
          verifier(boat.current?.id===id&&!j.maillot,'même pédalo');
          const et=boat.state;
          verifier(Math.hypot(et.x-x,et.z-z)<.1&&Math.abs(Math.sin((et.heading-h)*Math.PI/360))<.002,'ancrage');
          essais++;
        }
      }
      a.go({mode:'bateau',id:'pedales',heading:90,pitch:-6,x:791,z:450});
      verifier(!n.agir('saut'),'saut sur le sable');
      a.go({mode:'bateau',id:'lou',heading:0,pitch:-6,x:-100,z:0});
      verifier(!n.proposer(),'autre bateau');
      return {essais,defauts};
    });
    console.log(reprise);
    assert.equal(reprise.essais,16);assert.deepEqual(reprise.defauts,[]);
    await p.evaluate(()=>lac.controls.go({mode:'bateau',id:'pedalo-greve',x:-100,z:0,pitch:-6,heading:135}));
    await cycle(.08);
    assert.equal((await pos()).action,'Sauter du pédalo');
    await bouton('sAction',1.8);
    assert.equal((await pos()).action,'Remonter à bord');
    await bouton('sAction',1.6);
    assert.equal((await controle('bateau',false)).navire,'pedalo-greve');
    await bouton('sAction',1.5);
    await bouton('sPonton',.23);
    const sec=await controle('pied',false);
    assert.ok(Number.isFinite(sec.y)&&sec.x>690);
    await aller('baignade');await bouton('sAction',10);await cycle(3,1);
    await bouton('sPlonger',2.21);await aller('bord');
    await controle('pied',false);
    assert.ok(await p.evaluate(()=>!lac.scene.getObjectByName('banc-de-petits-poissons')?.visible&&
      lac.terrain.shared.plongee.value<0&&!lac.boat.entries.some(e=>e.parked?.reprise?.nage)));
    // Arrivée sur l'herbier de l'anse nord. Vérifier la vraie passe de
    // rendu sous l'eau, puis le retour en surface et la sortie de nage.
    await p.evaluate(()=>lac.controls.go({mode:'bateau',id:'pedales',x:288,z:-442,pitch:-6,heading:40}));
    await cycle(.1);await bouton('sAction',2);
    await bouton('sPlonger',2.4);
    const herbier=await p.evaluate(async()=>{
      const {scene,data}=lac;
      const g=scene.getObjectByName('herbiers-immergés');
      const avant=g.onBeforeRender;
      let vus=0;
      g.onBeforeRender=()=>vus++;
      for(let i=0;i<5;i++)await new Promise(requestAnimationFrame);
      g.onBeforeRender=avant;
      const r=g.geometry.attributes.racine;
      let flottants=0;
      for(let i=0;i<g.geometry.instanceCount;i++){
        const fond=data.solPieton(r.getX(i),r.getZ(i));
        if(Math.abs(fond-.037-r.getY(i))>.003||r.getY(i)>=-.33)flottants++;
      }
      return {vus,flottants,n:g.geometry.instanceCount};
    });
    console.log({herbier});
    assert.ok(herbier.vus>0&&herbier.flottants===0&&herbier.n>80);
    await bouton('sPlonger',2.45);
    await bouton('sAction',1.8);
    assert.equal((await controle('bateau',false)).navire,'pedales');
    assert.ok(await p.evaluate(()=>!lac.scene.getObjectByName('herbiers-immergés').visible));
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
