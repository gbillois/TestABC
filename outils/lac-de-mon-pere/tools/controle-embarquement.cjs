// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-embarquement.cjs
// Même plancher avec puis sans le lac, à caméra et à éclairage identiques.
// La comparaison témoin à l'extérieur évite de valider un lac absent.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');

async function mesurer() {
  const {boat,scene,camera,renderer:r,water,controls,instruments,joueur}=window.lac;
  const image=()=>new Promise(requestAnimationFrame);
  const el=id=>document.getElementById(id);
  const choix=[...el('simpleBoats').querySelectorAll('button')];
  const embarques=[];
  for(const [i,e] of boat.entries.entries()) {
    choix[i].click();
    await image();
    if(boat.current?.id===e.spec.id)embarques.push(e.spec.id);
  }
  // Descendre d'une vraie embarcation de la grève puis utiliser le
  // bouton local. Vérifier également l'extrémité des 4,60 m autorisés.
  const lou=boat.entries.find(e=>e.spec.id==='lou');
  const etape={x:lou.loc.x,z:lou.loc.z,heading:lou.heading};
  boat.enter('lou',etape.x,etape.z,etape.heading);
  const point=boat.state;
  const pres=performance.now();
  while((el('sAction').hidden||!el('sAction').textContent.includes('Débarquer'))&&performance.now()-pres<900)await image();
  if(!el('sAction').hidden) el('sAction').click();
  const aPied=controls.state.mode==='pied'&&lou.parked!=null;
  const loin=boat.boarding(etape.x+4.6,etape.z)?.id;
  await image();instruments.refresh();await image();
  const offre=el('sAction').textContent;
  if(!el('sAction').hidden)el('sAction').click();
  const retour=boat.current?.id==='lou'&&Math.hypot(point.x-etape.x,point.z-etape.z)<.01;
  // La silhouette sous le gilet garde le visage et le squelette du
  // héros. La poignée suit le vrai pivot pour les deux sens de barre.
  const bilan={repris:boat.current?.id,distance:Math.hypot(point.x-etape.x,point.z-etape.z),embarques,aPied,loin,offre,retour,visage:true,prises:0,ecart:0,images:0,pixels:0,fuites:0,dehors:0};
  const cv=document.createElement('canvas'),source=r.domElement;
  const w=cv.width=source.width,h=cv.height=source.height;
  const ctx=cv.getContext('2d',{willReadFrequently:true});
  const dessiner=(lac)=>{
    water.mesh.visible=lac;
    r.render(scene,camera);
    ctx.drawImage(source,0,0);
    return ctx.getImageData(0,0,w,h).data;
  };
  const repere=camera.position.clone();
  // Pas d'animation entre les deux rendus de chaque mesure.
  for(const id of ['lou','barque']){
    boat.enter(id,-459,-102,108);
    const {boat:{deck:g,update,state:s},spec}=boat.entries.find(e=>e.spec.id===id);
    const monde=(x,y,z)=>g.localToWorld(repere.set(x,y,z));
    const regarder=(x,y,z)=>camera.lookAt(monde(x,y,z));
    const acteur=g.getObjectByName('Tenue');
    bilan.visage&&=acteur?.parent.children[0].geometry===joueur.heros.mesh.geometry;
    const os=acteur.skeleton.getBoneByName('RightHandMiddle1');
    for(let i=0;i<17;i++){
      s.heel=.105*Math.sin(Math.PI*i/8);
      s.pitch=.071*Math.cos(Math.PI*i/8);
      s.y=-.098;
      s.rudder=(i-8)/8;
      update(0,{rudder:s.rudder});
      boat.eye(camera,{heading:0,pitch:-52},true,0);
      g.updateWorldMatrix(true,true);
      const prise=g.userData.motor.localToWorld(g.userData.tillerTip.clone());
      bilan.ecart=Math.max(bilan.ecart,os.getWorldPosition(repere).distanceTo(prise));
      bilan.prises++;
      if(i%2)continue;
      if(i%4===0){
        camera.position.copy(monde(-.52,2.77,.01));
        regarder(.11,.14,0);camera.fov=52;
      }else {
        boat.eye(camera,{heading:0,pitch:-48},false,0);
        camera.fov=64;
      }
      camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
      const humide=dessiner(true),sec=dessiner(false);
      water.mesh.visible=true;
      const comparer=(x,y,z,interieur)=>{
        const p=monde(x,y,z).project(camera);
        if(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))>=.998)return;
        const k=4*(Math.floor((1+p.x)*w/2)+w*Math.floor((1-p.y)*h/2));
        const diff=Math.max(...[0,1,2].map(c=>Math.abs(humide[k+c]-sec[k+c])));
        if(interieur) {
          bilan.pixels++;
          if(diff>5)bilan.fuites++;
        }else if(diff>10)bilan.dehors++;
      };
      for(const sign of [-1,1]) for(let j=0;j<=32;j++) {
        const x=-.49+1.26*j/32;
        for(let l=0;l<=10;l++){
          const z=id==='lou'?.247+l*.023:.063+l*.028;
          comparer(x,.113,z*sign,true);
        }
        comparer(x,.155,(spec.beam*.5+.231)*sign,false);
      }
      bilan.images++;
    }
  }
  // Mesurer la semelle déformée dans le repère du patin mobile. Le point
  // visé par la cinématique inverse pourrait être exact sans que le pied
  // dessiné touche le caoutchouc. Tester les deux phases et les deux bords.
  const ped=bilan.pedalo={appuis:0,pireEcart:0,sousPied:Infinity,main:0,genou:Infinity,course:0,avantBras:Infinity};
  function distanceSegment(p,a,b){
    const ab=b.clone().sub(a);
    const f=p.clone().sub(a).dot(ab)/ab.lengthSq();
    return p.distanceTo(a.clone().addScaledVector(ab,Math.min(1,Math.max(0,f))));
  }
  for(const id of ['pedales','pedalo-greve']){
    boat.enter(id,-459,-102,108);
    const {boat:{deck:g,update,state:s}}=boat.entries.find(e=>e.spec.id===id);
    const acteur=g.getObjectByName('Tenue');
    const os=k=>g.worldToLocal(acteur.skeleton.getBoneByName(k).getWorldPosition(repere)).clone();
    const pos=acteur.geometry.getAttribute('position');
    const semelle=[[],[]];
    for(let i=0;i<pos.count;i++)if(pos.getY(i)<.012)semelle[pos.getX(i)>0?1:0].push(i);
    const versPont=g.matrixWorld.clone(),versPatin=g.matrixWorld.clone(),v=repere.clone();
    let bas=Infinity,haut=-Infinity;
    for(const barre of [-1,0,1])for(let i=0;i<64;i++){
      s.heel=.094*Math.sin(i*.27);
      s.phase=Math.PI*i/32;
      s.rudder=barre;
      s.stroke=1;
      update(0,{rudder:s.rudder});
      boat.eye(camera,{heading:0,pitch:-52},true,0);
      g.updateWorldMatrix(true,false);
      g.updateMatrixWorld(true); // actualise aussi la matrice inverse de liaison des maillages animés
      versPont.copy(g.matrixWorld).invert().multiply(acteur.matrixWorld);
      const main=os('RightHandMiddle1');
      ped.main=Math.max(ped.main,main.distanceTo(g.userData.prise));
      const hanche=os('RightUpLeg'),cuisse=os('RightLeg'),cheville=os('RightFoot');
      const coude=os('RightForeArm'),poignet=os('RightHand');
      ped.genou=Math.min(ped.genou,main.distanceTo(cuisse));
      for(let j=0;j<=16;j++){
        const q=repere.copy(coude).lerp(poignet,j/16);
        ped.avantBras=Math.min(ped.avantBras,distanceSegment(q,hanche,cuisse),distanceSegment(q,cuisse,cheville));
      }
      const genou=os('LeftLeg').y;
      bas=Math.min(bas,genou);haut=Math.max(haut,genou);
      for(const [j,{piece}] of g.userData.pedales.entries()){
        const inverse=versPatin.copy(piece.matrixWorld).invert().multiply(acteur.matrixWorld);
        let contact=Infinity;
        for(const k of semelle[j]){
          acteur.getVertexPosition(k,v);
          ped.sousPied=Math.min(ped.sousPied,repere.copy(v).applyMatrix4(versPont).y);
          v.applyMatrix4(inverse);
          if(Math.abs(v.x)<.051&&Math.abs(v.z)<.063)contact=Math.min(contact,v.y);
        }
        ped.pireEcart=Math.max(ped.pireEcart,Math.abs(contact-.022));
        ped.appuis++;
      }
    }
    ped.course=Math.max(ped.course,haut-bas);
  }
  return bilan;
}
async function verifier(){
  const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
  url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+'&view=lou&date=2025-06-21&h=12.5&sky=beau&wind=6&from=235';
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if(process.platform==='darwin')args.push('--use-angle=metal');
  const navigateur=await chromium.launch({args});
  try {
    const page=await navigateur.newPage({viewport:{width:960,height:600}});
    const erreurs=[];
    page.on('pageerror',e=>erreurs.push(e.message));
    page.on('console',m=>{ if(m.type()==='error')erreurs.push(m.text().slice(-800)); });
    await page.goto(url.href);
    await page.waitForFunction(()=>window.lac?.ready&&lac.joueur.pret&&lac.boat.current&&lac.boat.group.getObjectByName('Tenue'),null,{timeout:180000});
    const bilan=await page.evaluate(mesurer);
    console.log(bilan);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
    assert.equal(bilan.embarques.length,9);
    assert.ok(bilan.aPied&&bilan.retour&&bilan.loin==='lou','Débarquement ou reprise sur la grève');
    assert.ok(bilan.visage);
    assert.ok(bilan.ecart<.034,'Main décalée de la barre franche');
    assert.ok(bilan.dehors>120&&bilan.pixels>6000,'Les deux témoins doivent se voir');
    assert.equal(bilan.fuites,0,'Eau visible dans la coque');
    const p=bilan.pedalo;
    assert.ok(p.appuis===768&&p.pireEcart<.004,'Décalage des semelles du pédalo');
    assert.ok(p.main<.034&&p.genou>.126&&p.avantBras>.128,'Prise de la barre du pédalo');
    assert.ok(p.sousPied>.351&&p.course>.12,'Course du pédalier');
  } finally {await navigateur.close();}
}
verifier().catch(e=>{ console.error(e);process.exitCode=1; });
