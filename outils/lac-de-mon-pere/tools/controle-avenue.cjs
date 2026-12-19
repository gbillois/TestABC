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
      // Axe sud selon la reprise de l'enrobé sur l'orthophoto.
      const centre=[[-760.29,-182],[-763.1,-170],[-766.92,-145],[-774.1,-96],[-779.03,-61],
        [-785.53,-16],[-789.35,14],[-793.6,49],[-801.5,107],[-805.7,134]];
      let sud=0,appuis=0,y;
      for(let j=1;j<centre.length;j++){
        const [xa,za]=centre[j-1],[xb,zb]=centre[j];
        for(let z=za;z<zb;z+=.4){
          const x=xa+(z-za)*(xb-xa)/(zb-za),h=d.surfaceAt(x,z);
          for(let k=-5;k<=5;k++){
            if(!d.surRoute(x+k*.49,z))erreur.push(['chaussée interrompue',x,z,k]);
            sud++;
          }
          if(d.inBuilding(x,z)||Math.abs(h-y)>.119)erreur.push(['rupture axe',x,z,h,y]);
          y=h;
        }
      }
      scene.traverse(o=>{
        if(o.name!=='auto-avenue')return;
        const {axes,w}=o.userData.appuis;
        for(const u of axes)for(const v of [-w+.1,w-.1]){
          const q=o.localToWorld(o.position.clone().set(u,0,v));
          const delta=q.y-d.surfaceAt(q.x,q.z);
          if(Math.abs(delta)>.045)erreur.push(['roue hors sol',q.x,q.z,delta]);
          appuis++;
        }
      });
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
      return {vehicules,places,contact,postes,sud,appuis,erreurs:erreur.length,detail:erreur.slice(0,6)};
    });
    console.log(mes);
    assert.ok(mes.vehicules>=30&&mes.appuis>=76&&mes.sud>8500&&mes.postes.length===6);
    assert.equal(mes.erreurs,0);
    const vues=await p.evaluate(async()=>{
      const {scene,controls,joueur,camera}=lac;
      joueur.tiers=false;
      const totaux=[],m=lac.water.mesh,avant=scene.onBeforeRender;
      function compter(){
        let pres=0,loin=0,faces=0;
        scene.traverse(o=>{
          if(!o.visible)return;
          if(o.userData.carrosserie&&o.children[0].visible)pres++;
          if(o.name==='carrosseries-sud')pres+=o.count;
          if(o.name!=='véhicules lointains')return;
          loin+=o.userData.vehicules;
          faces+=o.geometry.attributes.position.count/3;
          const b=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);
          if(!(b.distanceToPoint(camera.position)>91))throw Error('Modèle simplifié au premier plan');
        });
        return {pres,loin,faces};
      }
      let reflet;
      scene.onBeforeRender=function(r,s,cam,...args){
        avant.call(this,r,s,cam,...args);
        if(cam===m.camera)reflet=compter();
      };
      for(const [x,z,fov] of [[-739,-248,61],[-324,329,56],[381,257,60],[-481,-222,55],
        [-481,-222,18],[-481,-222,55],[-709,-311,67],[-742,4,43],[-563,-251,36]]){
        controls.state.x=x;controls.state.z=z;
        controls.update=dt=>{
          camera.position.set(x,4,z);
          camera.rotation.set(-.04,-271*Math.PI/180,0,'YXZ');
          camera.fov=fov;camera.updateProjectionMatrix();
          lac.boat.update(dt,null,camera.position);
        };
        reflet=null;
        for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
        for(const v of lac.data.sousCaisses){
          if(!lac.data.inBuilding(v.x,v.z))throw Error('Stationnement traversable au changement de détail');
        }
        totaux.push({x,z,fov,...compter(),reflet});
      }
      scene.onBeforeRender=avant;
      return totaux;
    });
    console.table(vues);
    assert.ok(vues.every(v=>v.pres+v.loin===mes.vehicules&&v.faces<=v.loin*110));
    const reflets=vues.filter(v=>v.reflet);
    assert.ok(reflets.some(v=>v.reflet.pres<v.pres),'Aucun véhicule adapté au miroir');
    assert.ok(reflets.every(v=>v.reflet.pres<=v.pres&&v.reflet.pres+v.reflet.loin===mes.vehicules));
    assert.ok(vues[0].pres>=7&&vues[2].pres===0&&vues[4].pres>vues[3].pres);
    assert.deepEqual(erreurs,[],erreurs.join('\n'));
  }finally{await navigateur.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
