// Traversées à pied, en vue de dos et en vue subjective, sur la version compilée.
// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-abords.cjs [--leger]
const {strict:assert}=require('node:assert');
const {chromium}=require('playwright');

function marcher() {
  const {scene,controls,joueur,data,trees,camera}=window.lac;
  const s=controls.state, tests=[], erreur=[];
  const old=data.contacts.preparer;
  // Conserver le décor et les portes. Aucun promeneur ne doit masquer un trou.
  data.contacts.preparer=j=>old(j,false);
  const rad=Math.PI/180;
  const depart=(x,z,a)=>{
    controls.go({mode:'pied',x,z,heading:Math.atan2(Math.cos(a),-Math.sin(a))/rad,eye:1.65,pitch:0});
    controls.update(0);
  };
  const supports=[];
  scene.traverse(o=>{
    if(/^râtelier-/.test(o.name)) supports.push(o);
  });
  const pas=[.06,.86];
  for(const g of supports){
    // Dimensions tirées des coques et des pieds du maillage affiché.
    const inv=g.matrixWorld.clone().invert();
    const p=camera.position.clone();
    let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity;
    g.traverse(o=>{
      if(!o.isMesh)return;
      const pos=o.geometry.attributes.position;
      for(let j=0;j<pos.count;j++){
        p.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld).applyMatrix4(inv);
        x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z);
      }
    });
    let marge=10, rate=0, libre=0, traverses=0;
    for(const axe of [0,1])for(const cote of [-1,1])for(const pos of [-.61,0,.61])for(const vitesse of pas){
      const u=pos*(axe?x1:z1);
      const bord=cote*(axe?z1:x1);
      const a=axe?u:bord+cote*.73, b=axe?bord+cote*.73:u;
      p.set(a,0,b).applyMatrix4(g.matrixWorld);
      const cap=-g.rotation.y+(axe?Math.PI/2:0)+(cote>0?Math.PI:0);
      joueur.tiers=vitesse===.86;
      depart(p.x,p.z,cap);
      if(!data.inBuilding(s.x,s.z))libre++;
      let min=10;
      for(let i=0;i<Math.ceil(3/vitesse);i++){
        controls.avancer(Math.cos(cap)*vitesse,Math.sin(cap)*vitesse);
        p.set(s.x,g.position.y,s.z).applyMatrix4(inv);
        const d=Math.max(x0-p.x,p.x-x1,z0-p.z,p.z-z1);
        min=Math.min(min,d);
      }
      if(min<0)traverses++;
      if(min<.166)rate++;
      marge=Math.min(min,marge);
    }
    tests.push({nom:g.name,x:+g.position.x.toFixed(2),z:+g.position.z.toFixed(2),marge:+marge.toFixed(3),rate,libre,traverses});
  }
  let arbres=0, essais=0, base=0;
  for(const t of trees.trees) {
    if(data.heightAt(t.x,t.z)<.06)continue;
    const voisin=Math.hypot(t.x+686,t.z+320)<97;
    if(voisin)base++;
    arbres++;
    const n=voisin?16:4;
    for(let i=0;i<n;i++) {
      const cap=2*Math.PI*i/n, dx=Math.cos(cap),dz=Math.sin(cap);
      const r=t.rayonTronc+.282;
      const x=t.x-dx*(r+.09),z=t.z-dz*(r+.09);
      const y=Math.max(.2,data.heightAt(x,z),data.surfaceAt(x,z));
      const pas=data.contacts.avancer(x,y,z,dx*.124,dz*.124,undefined,true);
      const min=Math.hypot(x+pas.x-t.x,z+pas.z-t.z)-r;
      if(min<-.001)erreur.push([t.x,t.z,t.h,t.k,+min.toFixed(4),y,t.y]);
      essais++;
      if(!voisin)continue;
      depart(t.x-dx*(r+.55),t.z-dz*(r+.55),cap);
      controls.avancer(dx*1.72,dz*1.72);
      if(Math.hypot(s.x-t.x,s.z-t.z)<r-.001)erreur.push(['course',t.x,t.z]);
    }
  }
  data.contacts.preparer=old;
  return {tests,arbres,base,essais,rate:erreur.length,erreur:erreur.slice(0,6)};
}

function embarquement({positions,approches}) {
  const {controls,simple,boat,instruments}=window.lac;
  const bouton=document.getElementById('sAction'),dock=document.getElementById('dock');
  const affiche=({x,z,heading})=>{
    controls.go({mode:'pied',x,z,heading,pitch:-11});
    controls.update(0);
    instruments.refresh();
    simple.update(0);
    return !bouton.hidden||!dock.hidden;
  };
  for(const p of approches){
    if(affiche(p)||instruments.embark())throw Error('Embarquement avant la coque '+JSON.stringify(p));
  }
  const verifies=[];
  for(const p of positions){
    for(const lieu of [p,...p.cotes])for(let i=0;i<8;i++){
      if(!affiche({...lieu,heading:p.heading+i*45})||bouton.hidden||instruments.selected!==p.id)
        throw Error('Place non reconnue '+p.id+' azimut '+i*45);
    }
    // Simuler un pas qui éloigne le joueur juste avant le clic.
    Object.assign(controls.state,approches[0]);
    bouton.click();
    if(boat.current)throw Error('Embarquement périmé '+p.id);
    affiche(p);
    controls.state.heading+=180;
    if(verifies.length%2)bouton.click();
    else window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}));
    if(boat.current?.id!==p.id)throw Error('Mauvais bateau '+p.id);
    if(boat.current.plage){
      const {x,z}=boat.state;
      const pedalo=boat.entries.find(e=>e.spec.plage);
      if(!pedalo.boat.group.visible||pedalo.lines.visible)throw Error('Amarres non larguées');
      if(boat.home().distance>2.6||boat.home().distance<2.4)throw Error('Mauvais ponton de retour');
      for(let f=0;f<180;f++) {
        boat.update(1/30,{forward:1,rudder:0},boat.state);
        if(boat.blocking)throw Error('Pédalo bloqué au ponton');
      }
      if(Math.hypot(x-boat.state.x,z-boat.state.z)<8)throw Error('Sortie du port trop courte');
    }
    verifies.push(p.id);
    const retour=boat.disembark();
    if(!affiche(retour)||instruments.selected!==p.id)throw Error('Coque perdue au retour '+p.id);
  }
  return {verifies,approches:approches.length};
}

function contourDuLac(dalle){
  const {data:d,controls:c,camera}=window.lac,s=c.state;
  const r=d.lacEtBras.outline;
  let eprouves=0,galets=0,limite=Infinity,visites=0;
  // Partir du côté sec de chaque tronçon, puis courir normalement et
  // en biais vers l'eau. Ne retenir que les sections dégagées.
  for(let i=0;i<r.length;i++){
    const [x,z]=r[i],[a,b]=r[(i+1)%r.length];
    const l=Math.hypot(a-x,b-z);
    if(l<1||x>759)continue;
    for(let j=.5;j<l;j+=8){
      const u=x+(a-x)*j/l,v=z+(b-z)*j/l;
      const sens=d.heightAt(u+3*(b-z)/l,v-3*(a-x)/l)<0?1:-1;
      const dx=sens*(b-z)/l,dz=sens*(x-a)/l;
      const px=u-3*dx,pz=v-3*dz;
      if(d.solPieton(px,pz)<.14||d.inBuilding(px,pz)||d.niveauRiviere(px,pz)!=null||
        d.solPieton(u+3*dx,v+3*dz)>-.055)continue;
      const cap=Math.atan2(dx,-dz)*180/Math.PI;
      c.go({mode:'pied',x:px,z:pz,heading:cap,pitch:0});
      for(let k=0;k<8;k++){
        const devers=(i%3-1)*.177;
        c.avancer(dx*.86-devers*dz,dz*.86+devers*dx);
        if(Math.hypot(s.x+648,s.z+358)<30||Math.hypot(s.x+557,s.z-252)<18||d.pontAt(s.x,s.z)!=null)break;
        const sol=d.solPieton(s.x,s.z);
        if(d.rive(s.x,s.z)<3&&d.surfaceAt(s.x,s.z)<.01){
          visites++;
          if(sol<.037)throw Error('Marche sur l’eau '+[s.x,s.z,sol]);
          if(sol<.12){
            limite=Math.min(limite,sol);
            c.update(0);
            if(Math.abs(camera.position.y-s.eye-sol)>.002)throw Error('Appui flottant sur la grève');
          }
        }
      }
      if(x< -630&&z> -394&&z< -150)galets++;
      eprouves++;
    }
  }
  for(const [x,z,h] of dalle)if(d.solPieton(x,z)>=h-.005)
    throw Error('Relief traversant le béton de la passerelle '+[x,z]);
  return {eprouves,galets,visites,limite,tablier:dalle.length};
}

(async()=>{
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const p=await navigateur.newPage({viewport:{width:1056,height:660}});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=entree-base&date=2025-06-21&h=12.5&sky=beau&campings=2';
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret,null,{timeout:180000});
    const bilan=await p.evaluate(marcher);
    console.log(JSON.stringify(bilan,null,2));
    const {pier,south,berth,plage,coucher,amarrePlage}=await import('../src/lac/dock.js');
    const marches=await p.evaluate(ponts=>{
      const {controls:a,data,camera}=lac;
      let total=0,saut=0;
      for(const [x,z,h,l] of ponts){
        const u=Math.sin(h*Math.PI/180),v=-Math.cos(h*Math.PI/180);
        const depart=(s,b)=>{
          a.go({mode:'pied',x:x+u*s-v*b,z:z+v*s+u*b,heading:h+180,pitch:0});
          a.update(0);
        };
        const suivre=(ds,db)=>{
          const n=Math.ceil(Math.hypot(ds,db)/.066);
          const X=(u*ds-v*db)/n,Z=(v*ds+u*db)/n;
          for(let i=0;i<n;i++){
            const avant=camera.position.y,px=a.state.x,pz=a.state.z;
            a.avancer(X,Z);a.update(0);
            if(Math.hypot(a.state.x-px-X,a.state.z-pz-Z)>.003)
              throw Error('Accès au ponton bloqué '+[x,z,a.state.x,a.state.z,a.state.obstacle]);
            const dessus=data.pontAt(a.state.x,a.state.z);
            if(dessus!=null&&Math.abs(camera.position.y-a.state.eye-dessus)>.002)
              throw Error('Semelles sous les lattes');
            saut=Math.max(saut,Math.abs(camera.position.y-avant));total++;
          }
        };
        for(const b of [-.43,0,.43]){
          depart(l+1.25,b);suivre(-l-1.25,0);suivre(l+1.25,0);
        }
        for(const s of [-1,1]){
          depart(l-.41,s*1.5);suivre(0,-s*3);suivre(0,s*3);
          depart(l-1.15,0);
          for(let i=0;i<20;i++)a.avancer(-.125*s*v,.125*s*u);
          const lat=-(a.state.x-x)*v+(a.state.z-z)*u;
          if(Math.abs(lat)>.501)throw Error('Chute entre le ponton et les galets');
          suivre(0,-lat);suivre(2.4,0);
        }
      }
      return {total,saut};
    },[plage,coucher].map(p=>[p.x,p.z,p.heading,p.terre]));
    console.log(marches);
    assert.ok(marches.saut<.156&&marches.total>2350,'Raccord entre le bois et la grève');
    const {barrage,bajoyers}=await import('../src/lac/hydrologie.js');
    // Du nez de la fondation à la sortie du canal, y compris juste
    // contre le béton, contrôler les triangles réellement affichés.
    const canal=[];
    for(let i=1;i<bajoyers.length;i++){
      const a=bajoyers[i-1],b=bajoyers[i];
      for(let v=Math.max(2.79,a[0]);v<b[0];v+=.08)for(const c of [1,2]){
        const u=a[c]+(b[c]-a[c])*(v-a[0])/(b[0]-a[0]);
        for(const d of [.26,.31,.43,.69,1.21,1.68,2.4,3.8])
          canal.push(barrage.versMonde(u+(c===1?-d:d),v));
      }
    }
    const marge=await p.evaluate(pts=>Math.max(...pts.map(([x,z])=>lac.data.solPieton(x,z))),canal);
    console.log({sondages:canal.length,immersion:barrage.aval-marge});
    assert.ok(marge<barrage.aval-.02,'Triangle du talus au-dessus du remous');
    const dalle=[];
    for(let i=-159;i<=159;i++)for(let j=-7;j<=7;j++)
      dalle.push([...barrage.versMonde(.1*i,.1*j),barrage.tablier]);
    const rives=await p.evaluate(contourDuLac,dalle);
    console.log(rives);
    assert.ok(rives.eprouves>185&&rives.galets>5&&rives.limite<.09);
    const positions=await p.evaluate(()=>lac.boat.entries.filter(e=>!e.shore).map(e=>e.spec));
    const approches=[];
    for(let b=.46;b<=10;b+=.06)approches.push({...pier.at(berth,b),heading:pier.heading-90});
    for(let a=0;a<26;a+=.08)approches.push({...pier.at(a,.69),heading:pier.heading});
    for(const a of [1.2,5.4,10,13.4,16.45,20.5,24.4])approches.push({...pier.at(a,-.55),heading:pier.heading-90});
    for(let a=0;a<6.45;a+=.08)approches.push({...south.at(a,0),heading:south.heading+90});
    for(let a=plage.bout+.12;a<plage.terre;a+=.08)if(Math.abs(a-amarrePlage.a)>1)
      approches.push({...plage.at(a,0),heading:plage.heading});
    console.log(await p.evaluate(embarquement,{approches,positions:positions.map(v=>v.plage?
      {...plage.at(amarrePlage.a,0),cotes:[plage.at(amarrePlage.a+.46,.43),plage.at(amarrePlage.a-.58,-.34)],id:v.id,heading:plage.heading+90}:v.south?
      {...south.at(7.45,0),cotes:[south.at(7.10,1.27),south.at(7.6,.42)],id:v.id,heading:south.heading+90}:
      {...pier.at(v.slot,0),cotes:[pier.at(v.slot,-.74),pier.at(v.slot+.32,.26)],id:v.id,heading:pier.heading-90})}));
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    assert.ok(bilan.base>0&&bilan.arbres>6000&&bilan.rate===0,'Franchissement des arbres');
    assert.ok(bilan.tests.length===7&&bilan.tests.every(r=>!r.rate),'Franchissement des râteliers');
  } finally {await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
