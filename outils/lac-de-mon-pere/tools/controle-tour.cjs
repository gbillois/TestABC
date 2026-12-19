// Contrôle des sources puis de la version compilée dans un vrai navigateur.
// Depuis outils/lac-de-mon-pere, voir docs/CONTROLE-TOUR.md.
// node tools/controle-tour.cjs --geometrie  (sans serveur ni Playwright)
// LAC_URL=http://127.0.0.1:8765/lac-de-mon-pere/ node tools/controle-tour.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = nom => import('../src/lac/' + nom + '.js');

async function modele() {
  const {bloc} = await src('calcaire');
  const {distanceContour} = await src('contour');
  const {surDalle, DALLE, BASSINS, geometrieDalle} = await src('ludolac-modele');
  const {aire} = await src('toits');
  const {quartiers} = await src('maisons');
  const {Group} = await import('three');
  const {passerelles,massifs,obstaclePiscine,nage} = await src('circulation-ludolac');
  const {accesClub, accesPonton, bancsTour} = await src('chemin');
  const {piqueNique} = await src('haltes');
  const {pier, berth} = await src('dock');
  const {portillon} = await src('impasse');
  const {axePasserelle} = await src('hydrologie');
  const {monde} = await src('maison-bleue');
  const {appentis} = await src('fond-jardin');
  const {carteAssises} = await src('assises');
  const {remousCygne}=await src('fauna/cygne');
  const traceA=fps=>{
    const b={vitesse:.2,a:0};
    remousCygne(b,0,0,0);
    for(let i=0;i<2*fps;i++)remousCygne(b,0,.2/fps,1/fps);
    assert.ok(b.remous.x>0 && b.remous.y>0 && b.remous.w/b.remous.z<b.remous.y/b.remous.x);
    return b.remous;
  };
  assert.ok(traceA(30).sub(traceA(120)).length()<.0001,'Sillage dépendant de la cadence');
  const {photometrie,reglerVeille,veille}=await src('eclairage');
  const halos=photometrie([{x:-742,z:-210,hauteur:5},{x:838,z:514,hauteur:5},{x:-804,z:121,hauteur:5}]).image;
  for(const [x,y] of [[144,124],[82,455],[154,halos.height-88]]){
    const intensite=d=>halos.data[y*halos.width+x+d];
    assert.ok(intensite(0)>intensite(4) && intensite(4)>intensite(10) && !intensite(15));
  }
  reglerVeille(1,21);
  const soir=veille.value.y;
  reglerVeille(1,3);
  assert.ok(veille.value.y>0 && veille.value.y<soir);
  reglerVeille(0,12);
  // La silhouette doit garder un pied, une cime et des trouées. Les
  // peupliers ne doivent plus finir en plateau dans les vues lointaines.
  const {atlasArbres} = await src('canopy');
  const {buildSpecies} = await src('trees');
  const essences=buildSpecies(false);
  const peuplier=essences.find(o=>o.sp.name==='peuplier');
  const pos=peuplier.leaves.geometry.attributes.position;
  let sommet=0;
  for(let i=0;i<pos.count;i++) if(pos.getY(i)>peuplier.top*.9)
    sommet=Math.max(sommet,Math.hypot(pos.getX(i),pos.getZ(i)));
  assert.ok(sommet<.67*peuplier.rayonBas(Infinity),'Sommet du peuplier trop carré');
  for(const low of [false,true]){
    const atlas=atlasArbres(essences.length,low);
    buildSpecies(low,atlas);
    const {width,data}=atlas.tex.image;
    const taille=width/8;
    for(let i=0;i<essences.length*7;i++){
      const base=4*taille*((i%8)+width*Math.floor(i/8));
      let bois=0, feuilles=0;
      for(let y=0;y<taille;y++) for(let x=0;x<taille;x++){
        const index=base+4*(y*width+x);
        bois+=data[index+2];
        feuilles+=data[index+1];
        if(data[index]>data[index+1])assert.fail('Lumière hors du feuillage');
      }
      assert.ok(bois>255 && feuilles>255*taille && feuilles<255*taille*taille*.9,
        'Silhouette illisible dans la case '+i);
    }
    // Deux façades qui se rejoignent, un point dégagé et le retour
    // d'un appentis de la maison. Vérifier la décroissance au sol.
    const r=[[-735,-252],[-735,-255],[-733,-255],[-733,-252]];
    const {image}=carteAssises({assises:[r],piedsMobilier:[]},low);
    const e=low?3.5:7;
    const pied=(x,z)=>image.data[Math.floor((x+866)*e)+image.width*Math.floor((z+412)*e)];
    assert.ok(pied(-735,-253.5)>pied(-735.47,-253.5));
    assert.ok(pied(-735.47,-253.5)>pied(-737,-253.5));
    for(const {u,saillie} of appentis)assert.ok(pied(...monde(u,-4.305-saillie))>74);
  }

  // Deux faces et seulement deux par arête, y compris au raccord des UV.
  for (const n of [3,7]) for (let i=0; i<6; i++) {
    const g = bloc(105+i*313,n), ar = new Map(), index = g.index.array;
    for (let j=0; j<index.length; j+=3) for (let k=0; k<3; k++) {
      const a = index[j+k], b = index[j+(k+1)%3];
      assert.notEqual(a,b);
      const id = Math.min(a,b)*g.attributes.position.count + Math.max(a,b);
      ar.set(id,(ar.get(id) || 0)+1);
    }
    assert.ok([...ar.values()].every(n=>n===2), 'Rocher ouvert');
    assert.equal(g.attributes.position.count - ar.size + index.length/3,2);
  }

  const dalle = geometrieDalle(), indices = dalle.index.array;
  const p = dalle.attributes.position;
  let surface = 0;
  for (let i=0; i<indices.length; i+=3) {
    const triangle = Array.from(indices.subarray(i,i+3),k=>[p.getX(k),p.getZ(k)]);
    surface += Math.abs(aire(triangle));
  }
  const bassins = Object.values(BASSINS);
  for (const p of massifs) p.forEach(([a,b],i)=>{
    const [u,v]=p[(i+1)%p.length];
    for(let j=0;j<=32;j++) {
      const x=a+(u-a)*j/32,z=b+(v-b)*j/32;
      assert.ok(surDalle(x,z,-.18),'Massif hors du dallage');
      assert.ok(bassins.every(r=>distanceContour(x,z,r)>.34),'Massif sur une margelle');
      assert.ok(obstaclePiscine(x,z),'Massif sans collision');
    }
  });
  for(let i=0;i<5;i++){
    const v=1.5+3*i;
    assert.ok(obstaclePiscine(...nage(50.4,v)),'Plot sans collision');
    assert.ok(!obstaclePiscine(...nage(51.5,v)),'Accès aux plots bloqué');
  }
  const attendue = Math.abs(aire(DALLE))-bassins.reduce((s,b)=>s+Math.abs(aire(b)),0);
  assert.ok(Math.abs(surface-attendue)<.02, 'Les découpes du dallage ne coïncident pas avec les bassins');
  const {cuves,retraitEau}=await src('cuves');
  for(const [nom,p] of Object.entries(BASSINS)){
    const [fond,eau]=cuves({[nom]:p});
    const {position,normal}=eau.attributes,carreaux=fond.attributes.position;
    let m2=0,profondeur=0;
    for(let i=0;i<position.count;i+=3){
      const points=[i,i+1,i+2].map(j=>[position.getX(j),position.getZ(j)]);
      m2+=Math.abs(aire(points));
      for(const j of [i,i+1,i+2]){
        assert.ok(normal.getY(j)>.999 && Math.abs(position.getY(j)+retraitEau)<.0001);
        assert.ok(Math.abs(position.getX(j)-carreaux.getX(j))<.0001 && Math.abs(position.getZ(j)-carreaux.getZ(j))<.0001);
        const h=position.getY(j)-carreaux.getY(j);
        assert.ok(h>.35&&h<=2.001);
        profondeur=Math.max(profondeur,h);
      }
    }
    assert.ok(Math.abs(m2-Math.abs(aire(p)))<.02,'Surface en eau du bassin '+nom);
    if(nom==='N')assert.ok(profondeur>1.99,'Profondeur côté plots');
  }
  let etat=6;
  const alea = ()=>(etat=etat*16807%2147483647)/2147483647;
  for(let i=0;i<200000;i++) {
    const x=550+140*alea(),z=468+135*alea(),m=[0,.3,.65,2.1,18,-.3][i%6];
    assert.equal(surDalle(x,z,m),distanceContour(x,z,DALLE)<=m,'Marge de la dalle incorrecte');
  }
  // Pour chaque bassin, tester une reprise de la marche depuis l'intérieur
  // et une tentative d'entrée depuis une vraie portion de rive.
  const testsEau=bassins.map(poly=>{
    const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1]);
    let centre, fond=0;
    for(let x=Math.min(...xs); x<Math.max(...xs); x+=.5) {
      for(let z=Math.min(...zs); z<Math.max(...zs); z+=.5) {
        const d=distanceContour(x,z,poly);
        if(d<fond){centre=[x,z];fond=d;}
      }
    }
    assert.ok(fond<-.5);
    return {centre,poly,pataugeoire:poly===BASSINS.P};
  });
  const modele = quartiers({heightAt:()=>1,meta:{waterLevel:215.7}},(x,z,c)=>c.set(0x93746b));
  const donnees = JSON.parse(fs.readFileSync(path.resolve(__dirname,'../../../lac-de-mon-pere/data/buildings.json')));
  let batiments=0;
  donnees.forEach((b,id)=>{
    const r=b.r;
    const ferme=r[0][0]===r.at(-1)[0] && r[0][1]===r.at(-1)[1];
    if(modele.ajouter(id,b,ferme?r.slice(0,-1):r))batiments++;
  });
  const groupe=new Group();
  modele.ajouterAuGroupe(groupe);
  assert.ok(batiments>900, 'Profils de toiture absents ou ne correspondant plus à la BD TOPO');
  for(const o of groupe.children){
    const {position,normal}=o.geometry.attributes;
    for(let i=0; i<position.array.length;i++) {
      assert.ok(Number.isFinite(position.array[i]) && Number.isFinite(normal.array[i]));
    }
    for(let i=0; i<normal.count;i++) {
      assert.ok(normal.getX(i)**2 + normal.getY(i)**2 + normal.getZ(i)**2 > .99,'Normale de façade dégénérée');
    }
  }
  console.log('Géométrie vérifiée', {rochers:12, emprises:batiments, dalleM2:+surface.toFixed(3), testsDalle:200000});
  const ponton=(u,v)=>{const {x,z}=pier.at(u,v);return [x,z];};
  const itineraires = {
    maison:[[-771.8,-248.9],[-767.5,-248.03],portillon,[-760.4,-246.45],[-755.4,-243.13],
      [-747,-241.6],[-742.6,-240.95],[-740.7,-244.7],[-739.2,-249.3],[-738,-254.8],
      [-734.7,-259],[-731.2,-266],[-728,-271],[-725,-278],[-723.6,-284],[-725,-290.5],
      [-717,-288.5],...accesClub,...accesPonton.slice(1),ponton(berth,7.8),ponton(berth,.1),ponton(1.2,0)],
    barrage:[[1013.22,199.59],[1045.67,184.01]],
    jardin:[monde(-8.09,4.78),monde(-8.09,-6.14),monde(2.84,-6.33),
      monde(11,-6.45),monde(13.13,-5.17),monde(14.47,-3.18)],
    miseAEau:[[-682.15,-357.43],[-675.96,-364.90]],
    impasse:[[-758,-216.7],[-773,-220.4],[-793.5,-225.5],[-804,-226.7],[-825,-227.9],
      [-840,-229],[-854,-231.5],[-865,-232.4],[-871,-233],[-879,-234.5],[-891,-239.2]],
  };
  const fondJardin=[...appentis.map(({u,saillie})=>monde(u,-4.2-saillie)),monde(-5,-8.56),monde(6,-8.36)];
  return {itineraires,testsEau,passerelles:passerelles.slice(0,3),axePasserelle,fondJardin,bancsTour,piqueNique};
}

// Les commandes de marche sont celles du jeu. Aucun déplacement imposé
// entre deux points, de façon à détecter une glissade contre un obstacle.
function promenade({itineraires,testsEau,passerelles,axePasserelle,fondJardin,bancsTour,piqueNique}) {
  const {controls:a,data:d,trees,scene,camera,joueur,promeneurs:{chemin:c}}=window.lac;
  const s=a.state;
  // Tous les pas de ce test défilent dans une même image. Les passants
  // seraient donc figés sur la trace. Les tester en mouvement à part,
  // en conservant ici les portes, véhicules garés et personnes au repos.
  const preparer=d.contacts.preparer;
  d.contacts.preparer=j=>preparer(j,false);
  const bilan={longueurM:+c.L.toFixed(2),points:0,arbres:trees.trees.length,essais:{}};
  const verifier=(ok,texte,x,z)=>{
    if(!ok)throw new Error(texte+' vers '+x.toFixed(2)+' / '+z.toFixed(2));
  };
  joueur.tiers=false;
  const placer=(x,z)=>{
    a.go({mode:'pied',x,z,heading:0,eye:1.65,pitch:0});
    a.update(0);
  };
  const pas=(nom,points,ecart=.13)=>{
    const [x0,z0]=points[0];
    placer(x0,z0);
    a.keys.add('KeyW');
    let ancien=camera.position.y, total=0, saut=0;
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i];
      const l=Math.hypot(u-x,v-z);
      if(!l)continue;
      const n=Math.ceil(l/.145), dx=(u-x)/n,dz=(v-z)/n;
      s.heading=Math.atan2(dx,-dz)*180/Math.PI;
      for(let j=1;j<=n;j++){
        s.speed=1.65;
        a.update(l/(1.65*n));
        const erreur=Math.hypot(x+j*dx-s.x,z+j*dz-s.z);
        verifier(erreur<.025,'Déviation sur '+nom+' de '+erreur.toFixed(3)+' m',s.x,s.z);
        const delta=Math.abs(camera.position.y-ancien);
        verifier(delta<ecart,'Marche de '+delta.toFixed(3)+' m sur '+nom,s.x,s.z);
        verifier(camera.position.y>1.77,'Pieds immergés sur '+nom,s.x,s.z);
        ancien=camera.position.y;
        saut=Math.max(saut,delta);
        total++;
      }
    }
    a.stop();
    bilan.essais[nom]={pas:total,ressautMaxCm:Math.round(saut*1000)/10};
  };

  // Entrées dans les deux sens, en passant entre les potelets et les
  // vantaux rabattus. Le plateau central a le même profil dans les
  // deux modes graphiques, même si les carres sont moins détaillées.
  const point=(x,z,a,u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)];
  // Ne pas se fier à la boîte englobante du rendu. Vérifier les deux
  // faces et les extrémités, y compris si le mobilier est hors champ.
  bilan.contactsHaltes=0;
  for(const [x,z,a,nom,l,e] of [
    ...bancsTour.map(([x,z,a])=>[...point(x,z,a,0,-.041),a,'banc',.963,.261]),
    ...piqueNique.map(([x,z,a])=>[x,z,-a,'table de pique-nique',1.025,.773])
  ]){
    for(const [u,v,r] of [[1,0,l],[-1,0,l],[0,1,e],[0,-1,e]]){
      const d0=r+.34,[px,pz]=point(x,z,a,u*d0,v*d0);
      const pas=d.contacts.avancer(px,d.groundAt(px,pz),pz,.12*(x-px)/d0,.12*(z-pz)/d0,.282,true);
      verifier(pas.objet===nom&&Math.abs(Math.hypot(px+pas.x-x,pz+pas.z-z)-r-.282)<.008,
        'Contact '+nom+' perdu ou décalé ('+pas.objet+')',px,pz);
      bilan.contactsHaltes++;
    }
  }
  verifier(bilan.contactsHaltes===28,'Halte manquante',0,0);
  for(const [x,z] of [[171.75,-559.75],[183.75,-560.25],[196.25,-559.75],
    [207.75,-558.75],[219.75,-556.75],[231.25,-554.25],[-752.5,-102.7],[-759.7,25.7]]){
    verifier(trees.trees.some(t=>Math.hypot(t.x-x,t.z-z)<.45 && t.h>3 && t.h<6.2),
      'Jeune arbre manquant',x,z);
  }
  const terrain=v=>point(-734.8,206.2,-.45,-9.214,v);
  const table=v=>point(-743.92,192.65,-2.049,0,v);
  const acces={
    squareNord:[[-313.42,320.27],[-313.42,325.44]],
    squareSud:[[-316.58,352.98],[-316.58,347.07]],
    traversée:[[-716.04,235.17],[-716.58,239.69],[-718.68,252.81]],
    portillon:[[-751.74,213.94],[-750.35,212.19],[-749.05,210.6]],
    multisport:[terrain(-7.23),terrain(7.23)],
    skate:[table(-4.05),table(4.05)],
    abri:[point(-769.6,189.66,-.465,-4,0),[-769.6,189.66]]
  };
  for(const [nom,pts] of Object.entries(acces)){
    pas(nom,pts);pas(nom+'Retour',pts.slice().reverse());
  }
  verifier(Math.abs(d.surfaceAt(-743.92,192.65)-d.groundAt(-743.92,192.65)-.663)<.005,
    'Hauteur de table',-743.92,192.65);
  for(const [x,z] of [[-317.25,344.42],[-323.73,333.04],[-322.47,345.61],[-742,192],[-734.8,206.2],
    [-769.6,189.66],[-793,167],[-720,248],[-194,306]]){
    verifier(d.sud.surMineral(x,z),'Herbe dans une zone aménagée',x,z);
  }
  const tour=[];
  // La hauteur de marche est imposée sur le pont. Elle peut masquer un
  // relief qui traverse les planches, surtout le long des garde-corps.
  const {x0,z0,dx,dz}=axePasserelle, longueur=Math.hypot(dx,dz);
  const milieuX=x0+dx/2,milieuZ=z0+dz/2;
  for(let i=0;i<100;i++)for(const v of [-.97,-.5,0,.5,.97]){
    const t=(i+.5)/100, x=x0+t*dx+v*dz/longueur, z=z0+t*dz-v*dx/longueur;
    const y=d.pontAt(x,z);
    verifier(y!=null && d.groundAt(x,z)<y,'Relief traversant le tablier',x,z);
  }
  // Marcher perpendiculairement à la passerelle, de chaque côté.
  for(const signe of [-1,1]){
    placer(milieuX,milieuZ);
    s.heading=signe*90+Math.atan2(dx,dz)*180/Math.PI;
    a.keys.add('KeyW');
    for(let i=0;i<38;i++)a.update(1/40);
    a.stop();
    const r=Math.hypot(s.x-milieuX,s.z-milieuZ);
    verifier(r>.81&&r<1.035&&d.pontAt(s.x,s.z)!=null,'Garde-corps franchi',s.x,s.z);
  }
  let min=Infinity;
  for(let i=0;i<c.N;i++) {
    tour.push([c.X[i],c.Z[i]]);
    for(let j=0;j<20;j++) {
      const p=c.en(c.S[i]+(c.S[i+1]-c.S[i])*j/20,{});
      for(const o of [-.8,0,.8]) {
        const x=p.x+p.nx*o,z=p.z+p.nz*o;
        const pont=d.pontAt(x,z);
        const y=pont??Math.max(d.surfaceAt(x,z),d.groundAt(x,z));
        verifier(y>.12 && Number.isFinite(y),'Tour non praticable',x,z);
        verifier(!d.inBuilding(x,z),'Obstacle sur la promenade',x,z);
        verifier(pont!=null || d.niveauRiviere(x,z)==null,'Pas de tablier au-dessus de la rivière',x,z);
        verifier(d.surChemin(x,z),'Trace hors du masque du chemin',x,z);
        min=Math.min(min,y);
        bilan.points++;
      }
    }
  }
  bilan.pointBasCm=+(100*min).toFixed(1);
  for (const {x,z} of trees.trees) {
    verifier(!d.surChemin(x,z,.8) && !d.surDalle(x,z,.15),'Tronc sur le chemin ou la dalle',x,z);
  }
  verifier(scene.getObjectByName('ramures-lointaines').geometry.attributes.origin.count===trees.trees.length,
    'Arbre manquant dans le lointain',0,0);
  pas('tour',tour.concat([tour[0]]));
  for (const [nom,r] of Object.entries(itineraires)) pas(nom,r);
  pas('retourJardin',itineraires.jardin.slice().reverse());
  for(const [x,z] of fondJardin)verifier(d.inBuilding(x,z),'Haie ou appentis traversable',x,z);
  passerelles.forEach(({axe},i)=>{
    // La spirale débouche en hauteur, elle se redescend par le même escalier.
    if(i===1)pas('spirale',axe.slice(0,-1).concat(axe.slice(0,-2).reverse()));
    else {pas('passerelle'+i,axe);pas('retour'+i,axe.slice().reverse());}
  });
  const snack=passerelles[1].axe.concat([[585.23,559.58],[588.48,561.15],[594.37,562.58],
    [595.63,563.86],[595.8,565.31],[598.1,567.56],[600.85,570.17],[603.92,573.01],
    [607.54,569.8],[606.88,569.1],[606.76,567.89],[607,567.5],[612.95,564.7]],passerelles[2].axe.slice(5));
  pas('terrasse',snack);
  pas('terrasseRetour',snack.slice().reverse());
  for (const {centre,poly,pataugeoire} of testsEau) {
    // Au centre de P se trouve le socle du champignon, pas le fond libre.
    placer(...centre);
    verifier(!d.dansBassin(s.x,s.z,.19) && d.surDalle(s.x,s.z),'Reprise dans le bassin',s.x,s.z);
    verifier(Math.abs(camera.position.y-1.65-d.ludoSol)<.025,'Altitude erronée sur la margelle',s.x,s.z);
    let essais=0;
    for(let j=0;j<poly.length&&essais<4;j++) {
      const [x,z]=poly[j],[u,v]=poly[(j+1)%poly.length];
      const l=Math.hypot(u-x,v-z);
      for(const signe of [-1,1]) {
        const dx=(v-z)/l*signe,dz=(x-u)/l*signe;
        const X=(x+u)*.5-dx,Z=(z+v)*.5-dz;
        if(!d.surDalle(X,Z)||d.inBuilding(X,Z)||d.dansBassin(X,Z,.4)||!d.dansBassin(X+dx*1.35,Z+dz*1.35))continue;
        placer(X,Z);
        s.heading=Math.atan2(dx,-dz)*180/Math.PI;
        a.keys.add('KeyW');
        a.keys.add('ShiftLeft');
        for(let k=0;k<4;k++) {
          a.update(.1);
          if(pataugeoire){
            const pied=camera.position.y-1.65;
            verifier(s.mode==='pied'&&pied>=d.ludoSol-.47&&pied<=d.ludoSol+.025,
              'Appui dans la pataugeoire',s.x,s.z);
          }else verifier(!d.dansBassin(s.x,s.z,.19)||camera.position.y>d.ludoSol+1.86,'Chute dans un bassin',s.x,s.z);
        }
        a.stop(); essais++;
      }
    }
    verifier(essais>0,'Aucune approche testée',...centre);
    bilan.approchesBassins=(bilan.approchesBassins||0)+essais;
  }
  d.contacts.preparer=preparer;
  return bilan;
}

async function navigateur(options) {
  const {chromium}=require('playwright');
  const args=['--enable-gpu','--ignore-gpu-blocklist'];
  if (process.platform==='darwin')args.push('--use-angle=metal');
  const b=await chromium.launch({args});
  try {
    const p=await b.newPage({viewport:{width:960,height:600}});
    const erreurs=[];
    p.on('pageerror',e=>erreurs.push(e.message));
    p.on('console',m=>{if(m.type()==='error')erreurs.push(m.text().slice(-800));});
    const url=new URL(process.env.LAC_URL || 'http://127.0.0.1:8765/lac-de-mon-pere/');
    url.search=(process.argv.includes('--leger')?'low&qualite=0':'high&qualite=4')+
        '&view=depart&date=2025-06-21&h=12.5&sky=beau&campings=2';
    await p.goto(url.href);
    await p.waitForFunction(()=>window.lac?.ready && window.lac.promeneurs,null,{timeout:180000});
    console.log(await p.evaluate(promenade,options));
    console.log(await p.evaluate(vegetation));
    console.log(await p.evaluate(eclairage));
    console.log(await p.evaluate(cygne));
    assert.deepEqual(erreurs,[],'Erreur du navigateur ou de compilation des shaders '+erreurs.join('\n'));
  } finally {await b.close();}
}

async function cygne(){
  const {controls,water,scene}=window.lac,u=water.mesh.material.uniforms;
  controls.go({mode:'vol',x:-732,z:-177,y:2.6,heading:98,pitch:-8.5});
  for(let i=0;i<8;i++)await new Promise(requestAnimationFrame);
  const pres=scene.getObjectByName('cygnes-pres')||scene.getObjectByName('cygnes');
  let proches=0;
  for(let i=0;i<u.wakeCount.value;i++) {
    const {x,z}=u.strokes.value[i],trajet=u.parcours.value[i];
    if(x!==1.05) {
      if(trajet.lengthSq()!==0)throw new Error('Un voisin a hérité du sillage du cygne');
      continue;
    }
    if(!(trajet.length()>0 && trajet.length()<6 && Number.isFinite(z)))throw new Error('Trace du cygne invalide');
    const {x:cx,y:cz}=u.swimmers.value[i],m=pres.matrix.clone();
    for(let j=0;j<pres.count;j++) {
      pres.getMatrixAt(j,m);
      if(Math.hypot(m.elements[12]-cx,m.elements[14]-cz)<.002)proches++;
    }
  }
  if(!proches)throw new Error('Aucun sillage attaché au cygne visible');
  // Vue d'ensemble puis longue focale sur le même cygne. La bascule
  // touche uniquement le masque et les yeux, jamais le corps ni le bec.
  const {camera}=window.lac,loin=scene.getObjectByName('cygnes');
  const g=loin.geometry,sans=g.userData.sansMasque;
  const ancien=controls.update;
  const vues=[];
  try{
    for(const angle of [55,1.3,55]){
      controls.update=()=>{
        camera.position.set(-720,340,-175);
        camera.lookAt(-720,0,-175);
        camera.fov=angle;camera.updateProjectionMatrix();
      };
      for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);
      if(!loin.count||!loin.visible||!(sans>0&&sans<g.index.count*.5)||
         g.drawRange.count!==(angle>5?sans:g.index.count))
        throw new Error('Détail du cygne au zoom '+[angle,loin.count,g.drawRange.count]);
      vues.push(g.drawRange.count/3);
    }
  }finally{controls.update=ancien;}
  return {cygnesAvecSillage:proches,trianglesParCygne:vues};
}

// Les lentilles réelles, les halos et les sources d'appoint doivent se
// rejoindre sur les deux rives, y compris au retour en plein jour.
async function eclairage(){
  const {data,scene,weather,controls}=window.lac;
  const nuit=scene.getObjectByName('nuit');
  const lampes=data.reverberes;
  const pts=nuit.children.find(o=>o.isPoints).geometry.attributes;
  const cadres=async()=>{for(let i=0;i<4;i++)await new Promise(requestAnimationFrame);};
  if(nuit.visible || lampes.length<26)throw new Error('Éclairage diurne ou inventaire incomplet');
  for(const {x,y,z} of lampes){
    let trouve=false;
    for(let i=0;i<pts.lamp.count;i++)if(pts.lamp.getX(i)===4 &&
      Math.hypot(x-pts.position.getX(i),y-pts.position.getY(i),z-pts.position.getZ(i))<.001)trouve=true;
    if(!trouve)throw new Error('Lampadaire sans halo '+x+' / '+z);
  }
  weather.set({hours:23.6});
  for(const [x,z] of [[-770,-244],[800,512]]) {
    controls.go({mode:'pied',x,z,heading:259,pitch:1,eye:1.67});
    await cadres();
    const actives=nuit.children.filter(o=>o.isPointLight&&o.intensity>.01);
    if(!nuit.visible || actives.length<1 || actives.length>2)throw new Error('Éclairage nocturne à '+x+' / '+z);
    for(const l of actives)if(!lampes.some(p=>Math.hypot(l.position.x-p.x,l.position.z-p.z)<.001))
      throw new Error('Source sans luminaire');
  }
  weather.set({hours:12.5});
  await cadres();
  if(nuit.visible)throw new Error('Lampes allumées en plein jour');
  return {luminaires:lampes.length};
}

// Inspection des tampons réels, une fois passée la boucle d'animation.
// Un déplacement de 12 cm de part et d'autre d'une frontière de tuile
// ne doit ajouter ni retirer une racine dans le disque déjà visible.
async function vegetation() {
  const {scene,controls,camera,data:d,trees}=window.lac;
  const herbe=scene.getObjectByName('herbe'), flore=scene.getObjectByName('flore');
  const cadre=()=>new Promise(r=>requestAnimationFrame(r));
  const stats={brins:0,fleurs:0,racinesStables:0,arbresDetail:0};
  // Les deux boucles de l'école de voile doivent rester praticables
  // avec les objets ET les emprises de collision de la partie chargée.
  const groupe=scene.getObjectByName('école-de-voile');
  const fixes=groupe.children.filter(o=>!o.userData.trajet);
  stats.trajectoires=0;
  for(const g of groupe.children){
    if(!g.getObjectByName('Tenue'))throw new Error('Équipier absent au club');
    const trajet=g.userData.trajet;
    if(!trajet)continue;
    const n=Math.ceil(trajet.getLength()*10);
    for(let i=0;i<n;i++){
      const {x,z}=trajet.getPointAt(i/n);
      if(d.groundAt(x,z)<.14||fixes.some(o=>Math.hypot(o.position.x-x,o.position.z-z)<.7))
        throw new Error('Trajectoire dans un groupe ou dans l’eau à '+x+' / '+z);
      for(const [u,v] of [[0,0],[.31,0],[-.31,0],[0,.31],[0,-.31]]){
        if(d.inBuilding(x+u,z+v))throw new Error('Trajectoire dans le matériel à '+x+' / '+z);
      }
    }
    stats.trajectoires++;
  }
  if(stats.trajectoires<3)throw new Error('Activité manquante sur les cales');
  // Mesurer la pose finale et non le seul angle du groupe, pour
  // détecter aussi une inversion du modèle sur la serviette.
  stats.serviettes=0;stats.nageurs=0;
  const montures=scene.getObjectByName('montures-garees');
  for(const g of scene.getObjectByName('loisirs').children){
    if(/^(plage-nage|ludolac-bassin)$/.test(g.name)){
      if(!g.getObjectByName('Tenue'))throw new Error('Nageur sans maillot');
      stats.nageurs++;
    }
    if(!g.getObjectByName('serviette'))continue;
    const {x,z}=g.position;
    g.updateMatrixWorld(true);
    if(!g.getObjectByName('Tenue')||montures.children.some(o=>o.position.distanceTo(g.position)<3))
      throw new Error('Serviette occupée par une monture ou tenue absente');
    const axe=o=>{const a=g.getObjectByName(o).matrixWorld.elements;
      return (a[12]-x)*Math.sin(g.rotation.y)+(a[14]-z)*Math.cos(g.rotation.y);};
    const pieds=(axe('LeftFoot')+axe('RightFoot'))/2,tete=axe('Head');
    if(pieds-tete<(g.name.endsWith('allonge')?1.12:.17))
      throw new Error('Pose de plage inversée à '+x+' / '+z);
    let eau=false;
    for(let i=0;i<64;i+=.25) {
      const u=x+i*Math.sin(g.rotation.y),v=z+i*Math.cos(g.rotation.y);
      if(g.name.startsWith('plage-')?d.groundAt(u,v)<0:d.dansBassin(u,v)){eau=true;break;}
    }
    if(!eau)throw new Error('Serviette tournée vers la terre à '+x+' / '+z);
    stats.serviettes++;
  }
  stats.arbustes=0;
  const m=camera.matrix.clone();
  scene.traverse(o=>{
    if(o.name!=='repousses'||!o.isInstancedMesh)return;
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m);
      const {elements:a}=m, x=a[12],z=a[14];
      if(a[13]-.7*a[5]-d.groundAt(x,z)>=2.6)continue;
      const rayon=1.28*Math.max(Math.hypot(a[0],a[2]),Math.hypot(a[8],a[10]));
      if(d.surChemin(x,z,rayon+.09))throw new Error('Buisson dans le passage '+x+' / '+z);
      stats.arbustes++;
    }
  });
  const station=flore.getObjectByName('butomes').geometry;
  const p=station.attributes.iPos;
  stats.butomes=station.instanceCount;
  if(!stats.butomes)throw new Error('Roselières sans butomes');
  for(let i=0;i<station.instanceCount;i++) {
    const x=p.getX(i),z=p.getZ(i),h=d.groundAt(x,z);
    if(h<.015||h>.184||Math.abs(h-p.getY(i)-.042)>.001)
      throw new Error('Racine de butome hors de la berge humide '+x+' / '+z);
  }
  const cle=(x,z)=>Math.fround(x)+'/'+Math.fround(z);
  controls.go({mode:'pied',x:775.8,z:341,heading:90,pitch:-6,eye:1.65});
  for(let i=0;i<5;i++)await cadre();
  const miroir=scene.getObjectByName('lac').camera;
  const projeter=y=>camera.position.clone().set(792,y,341).project(miroir);
  const haut=projeter(1.7),bas=projeter(-.4);
  if(miroir.reversedDepth){
    if(!(haut.z>0&&haut.z<1&&bas.z>1))throw new Error('Rive exclue du reflet (profondeur inversée)');
  }else if(!(haut.z>-1&&haut.z<1&&bas.z< -1))throw new Error('Rive exclue du reflet');
  const durgeon=scene.getObjectByName('durgeon');
  const seuil=durgeon.getObjectByName('barrage');
  const nappes=seuil.children.filter(o=>o.name==='lame-du-deversoir');
  const remous=seuil.children.filter(o=>o.name==='ressaut');
  const embruns=seuil.getObjectByName('embruns-du-seuil');
  if(nappes.length!==2||remous.length!==2||!(embruns?.geometry.instanceCount>=680))
    throw new Error('Partie manquante sur le barrage');
  const veines=nappes[0].material.uniforms.mouvement.value;
  for(const o of [...nappes,...remous]){
    if(!veines.generateMipmaps||veines!==o.material.uniforms.mouvement.value||
      o.material.uniforms.time!==embruns.material.uniforms.time||!(o.geometry.boundingSphere.radius>6.1))
      throw new Error('Remous et embruns désynchronisés ou coupés');
  }
  const temps=embruns.material.uniforms.time.value;
  await cadre();await cadre();
  if(embruns.material.uniforms.time.value===temps)throw new Error('Déversoir immobile');
  stats.nenuphars=stats.roseaux=stats.fourres=0;
  for(const o of durgeon.children){
    if(!['nenuphars','carex-et-roseaux','fourres-riverains'].includes(o.name))continue;
    for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,m);
      const a=m.elements,x=a[12],z=a[14],y=a[13],r=Math.hypot(a[0],a[2]);
      const h=d.groundAt(x,z);
      if(o.name==='nenuphars'){
        const eau=d.niveauRiviere(x,z)??0;
        if(Math.abs(y-eau)>.006 || eau-h<.11)
          throw new Error('Nénuphar hors du plan d’eau '+x+' / '+z);
        stats.nenuphars++;
      }else{
        if(Math.abs(y-h+.012)>.002 || d.surChemin(x,z,1.18*r+.19) || d.surRoute(x,z))
          throw new Error('Végétation de rive hors sol ou sur le parcours '+x+' / '+z);
        if(o.name==='carex-et-roseaux')stats.roseaux++;
        else stats.fourres++;
      }
    }
  }
  async function placer(x,z) {
    controls.go({mode:'pied',x,z,heading:50,pitch:-9,eye:1.65});
    for(let i=0;i<3;i++)await cadre();
    if(!herbe.visible)throw new Error('Herbe masquée à hauteur des yeux');
    // Les lots de détail sont maintenant écartés derrière la caméra.
    // Tourner sur place et vérifier indépendamment la projection du
    // tronc et de la couronne, en vue directe et dans l'eau.
    const vue=camera.clone(), point=camera.position.clone();
    const union=new Set();
    for(let cran=0;cran<8;cran++) {
      vue.rotation.set(-.08,cran*Math.PI/4,0,'YXZ');
      vue.updateMatrixWorld();
      trees.sort(vue);
      const vus=new Set();
      for(const o of trees.group.children) {
        const g=o.geometry;
        if(!g.attributes.sdata||!o.visible)continue;
        const pos=g.attributes.iPos;
        for(let i=0;i<g.instanceCount;i++){
          const id=cle(pos.getX(i),pos.getZ(i));
          vus.add(id);
          union.add(id);
        }
      }
      const limite=scene.getObjectByName('ramures-lointaines').material.uniforms.limit.value;
      for(const t of trees.trees) {
        const p=vue.position;
        if(Math.hypot(p.x-t.x,p.y-t.y,p.z-t.z)>limite)continue;
        if(!Number.isFinite(t.rayonVent)||t.rayonVent<t.rad)
          throw new Error('Emprise de ramure invalide '+t.x+' / '+t.z);
        const id=cle(t.x,t.z);
        if(!vus.has(id)) {
          const r=t.rayonVent;
          for(const [dx,dz,h] of [[0,0,0],[0,0,t.h],[r,0,t.h*.7],[-r,0,t.h*.7],
              [0,r,t.h*.7],[0,-r,t.h*.7]])for(const sens of [1,-1]){
            point.set(t.x+dx,(t.y+h)*sens,t.z+dz).applyMatrix4(vue.matrixWorldInverse);
            if(point.z>=-vue.near)continue;
            point.applyMatrix4(vue.projectionMatrix);
            if(Math.abs(point.x)<=1&&Math.abs(point.y)<=1)
              throw new Error('Arbre visible sans détail '+id+' / '+cran);
          }
        }
        if(cran===7) {
          if(!union.has(id))throw new Error('Arbre absent sur un tour entier '+id);
          stats.arbresDetail++;
        }
      }
    }
    trees.sort(camera);
    for(const o of flore.children) {
      const g=o.geometry;
      if(!g?.attributes.iPos)continue;
      const p=g.attributes.iPos;
      for(let i=0;i<g.instanceCount;i++) {
        const X=p.getX(i),Z=p.getZ(i);
        if(d.surDalle(X,Z,.2)||d.surChemin(X,Z,.15)||d.surRoute(X,Z))
          throw new Error('Fleur sur surface minérale '+X+' / '+Z);
        stats.fleurs++;
      }
    }
  }
  function racines(cx,cz,controle) {
    const lot=new Map();
    for(const o of herbe.children){
      const g=o.geometry, {blade:p,shape:s}=g.attributes;
      const r=o.material.uniforms.radius.value;
      for(let i=0;i<g.instanceCount;i++){
        const x=p.getX(i),z=p.getY(i);
        if(controle){
          if(d.surDalle(x,z)||d.surChemin(x,z)||d.surRoute(x,z))
            throw new Error('Herbe sur surface minérale '+x+' / '+z);
          stats.brins++;
        }
        if((x-cx)**2+(z-cz)**2>(.67*r)**2)continue;
        // Échantillon déterministe, indépendant de l'ordre des instances.
        if(s.getW(i)<.9)continue;
        lot.set(r+':'+cle(x,z),p.getZ(i)+p.getW(i)+s.getX(i));
      }
    }
    return lot;
  }
  for(const [x,z] of [[-740.25,-139.5],[-745.5,-237],[-705,-290],[-671,-342],
        [-322,331],[607,486],[639,538],[625.25,576.76],[806,515],[776,363],[451,42],[-500,-467],
        [839.3,312],[1011,191]]) {
    await placer(x-.06,z-.06);
    const avant=racines(x,z,true);
    await placer(x+.06,z+.06);
    const apres=racines(x,z,false);
    if(avant.size!==apres.size)throw new Error('Variation du nombre de racines '+x+' / '+z);
    for(const [id,val] of avant){
      if(apres.get(id)!==val)throw new Error('Brin apparu ou déplacé '+id);
      stats.racinesStables++;
    }
  }
  if(Object.values(stats).some(v=>!v)) throw new Error('Échantillon incomplet '+JSON.stringify(stats));
  return stats;
}

modele().then(result=>{
  if(!process.argv.includes('--geometrie')) return navigateur(result);
}).catch(e=>{console.error(e);process.exitCode=1;});
