// Sans navigateur. Le vrai maillage et ses clips, sans charger l'atlas photo.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {creerHeros} from '../src/lac/voyageurs/heros.js';
import {vestiaire,choisirTenue} from '../src/lac/vestiaire.js';
import {NB_FILS} from '../src/lac/voyageurs/patron.js';
import {ajuster,pedaler,poseCycliste} from '../src/lac/voyageurs/pedalage.js';
import {modeles} from '../src/lac/voyageurs/tenues.js';
import {deriveNuages} from '../src/lac/clouds.js';
import {createTrail} from '../src/lac/trail.js';

// Au démarrage, avant même que la coque prenne de la vitesse, les aubes
// brassent l'eau. Isoler cet effet du sillage commun aux bateaux.
for(const low of [false,true]){
  for(const id of ['pedales','pedalo-greve']){
    const eau=createTrail(low),s={id,type:'pédales',x:0,z:0,u:0,length:2.88,beam:1.58,
      heading:0,heel:0,phase:0,cadence:0,throttle:0};
    const ecume=()=>eau.map.image.data.reduce((total,x,i)=>total+(i%4===2?x:0),0);
    eau.update(1/30,s);assert.equal(ecume(),0);
    s.cadence=5.47;s.throttle=1;
    for(let i=0;i<8;i++){s.phase+=s.cadence/30;eau.update(1/30,s);}
    assert.ok(ecume()>0,'Remous de la roue du '+id);
  }
}

const vent=new T.Vector2(14,-2);
for(const hz of [24,30,60,120]) {
  const d=deriveNuages();
  for(let i=0;i<=hz*300;i++) d.avancer(i/hz,vent);
  const a=d.deplacement.clone();
  assert.ok(a.distanceTo(vent.clone().multiplyScalar(300))<1e-6);
  d.avancer(300,new T.Vector2(-3,9));
  assert.equal(a.distanceTo(d.deplacement),0,'Changer le vent en pause a déplacé les nuages');
  d.avancer(300+1/hz,new T.Vector2(-3,9));
  assert.ok(d.deplacement.distanceTo(a)<=vent.length()/hz);
}

const chemin=new URL('../../../lac-de-mon-pere/personnages/',import.meta.url);
const lire=globalThis.fetch, charger=T.TextureLoader.prototype.loadAsync;
globalThis.fetch=async fichier=>new Response(await readFile(new URL(fichier,chemin)));
T.TextureLoader.prototype.loadAsync=async()=>new T.Texture();
try {
  for(const nom of ['aventurier','arlen']) {
    const acteur=()=>creerHeros(nom,{base:'',mouvements:true});
    const seul=await acteur(), groupe=await acteur();
    const h=await acteur(),q=new T.Vector3(),vPied=new T.Vector3();
    for(const type of ['vtt','ville','rosalie']){
      const f=ajuster(h,type==='vtt'?type:'ville'),pose=poseCycliste(f,type==='rosalie');
      const ped=new T.Group(),patins=[new T.Group(),new T.Group()];
      ped.position.copy(f.BB);
      for(const [i,m] of patins.entries()){
        m.position.set(i?-f.Q:f.Q,i?-f.C:f.C,0);ped.add(m);
      }
      const A={f,H:h,pose,velo:{ped,patins},phase:.2};
      let main=0,semelle=0,ecart=0,coude=0,precedent;
      for(let j=0;j<=120;j++){
        A.manivelle=ped.rotation.x=j*Math.PI/60;
        pedaler(A,1/60,5,j/60);
        h.groupe.updateMatrixWorld(true);ped.updateMatrixWorld(true);
        for(let i=0;i<2;i++){
          const nom=i?'Right':'Left',p=h.os[h.J[nom+'Foot']];
          vPied.set(i?-f.pied.dx:f.pied.dx,-f.pied.dy,f.pied.dz);
          vPied.applyMatrix4(p.matrixWorld);
          q.set(0,.009,0).applyMatrix4(patins[i].matrixWorld);
          semelle=Math.max(semelle,q.distanceTo(vPied));
          const doigts=h.os[h.I(nom+'HandMiddle1')];
          const prise=i?pose.mainD:pose.mainG;
          main=Math.max(main,doigts.getWorldPosition(q).distanceTo(prise));
          coude=Math.max(coude,Math.abs(h.ou(nom+'ForeArm').x));
        }
        const genou=h.ou('LeftLeg');
        if(precedent)ecart=Math.max(ecart,genou.distanceTo(precedent));
        precedent=genou.clone();
      }
      console.log(type,nom,{main,semelle,coude,ecart});
      assert.ok(Math.abs(main-.023)<.0002,'Le guidon échappe aux phalanges');
      assert.ok(semelle<.001,'Décalage semelle / pédale');
      assert.ok(coude<.327 && ecart<.018,'Posture ou discontinuité de pédalage');
    }
    // Différence entre deux déplacements successifs dans le repère du
    // chemin. Contrôle du genou à la réception, également au pas.
    for(const v of [1.32,2.88,3.8]){
      const marcheur=await acteur(),r={x:0,z:0,sin:0,cos:1,k:1};
      marcheur.demarrerPas(.07,v);
      const points=['LeftLeg','RightLeg','LeftFoot','RightFoot'].map(n=>({n}));
      let pointe=0;
      for(let j=0;j<290;j++){
        r.z+=v/60;
        marcheur.allure(1/60,v,1,false,true,()=>0,r);
        for(const a of points){
          const x=marcheur.ou(a.n).clone();x.z+=r.z;
          const d=a.x&&x.clone().sub(a.x);
          if(a.d&&j>35)pointe=Math.max(pointe,d.distanceTo(a.d));
          a.x=x;a.d=d;
        }
      }
      console.log(nom,v,'variation maximale à 60 Hz en mm',+(pointe*1000).toFixed(2));
      assert.ok(pointe<(v<2?.015:v<3?.031:.047),'Choc sur la foulée '+v);
    }
    const autres=await Promise.all(Array.from({length:7},acteur));
    assert.equal(seul.mouvements.clips.course.D,groupe.mouvements.clips.course.D);
    const v=2.84, dt=1/60;
    const points=['LeftFoot','RightFoot','Head','LeftHand','RightHand'];
    const ecarts=points.map(()=>0);
    const poses=[];
    seul.demarrerPas(.18,v);
    for(let i=0;i<390;i++) {
      seul.allure(dt,v);
      poses.push(points.map(n=>seul.ou(n).clone()));
    }
    groupe.demarrerPas(.18,v);
    let pointe=0;
    for(let i=0;i<poses.length;i++) {
      for(const [k,h] of autres.entries()) h.allure(dt,k*.61,1,k<4,(i+k)%3!==0);
      const visible=i<90||i>=225;
      groupe.allure(dt,v,1,false,visible);
      if(!visible)continue;
      for(const [j,n] of points.entries()) {
        const p=groupe.ou(n);
        ecarts[j]=Math.max(ecarts[j],p.distanceTo(poses[i][j]));
        if(i>0) pointe=Math.max(pointe,p.distanceTo(poses[i-1][j]));
      }
      for(const b of groupe.os)assert.ok(Math.abs(1-b.quaternion.length())<1e-5);
    }
    const erreur=Math.max(...ecarts);
    assert.ok(erreur<1e-6,'La foule ou le cadrage modifie le cycle de '+nom);
    assert.ok(pointe<.185,'Rupture de pose du joggeur');
    // La cadence dépend du temps, indépendamment du taux de rafraîchissement.
    const variantes=[];
    for(const hz of [24,30,60,120]){
      groupe.demarrerPas(.013,v);
      for(let i=0;i<3*hz;i++) groupe.allure(1/hz,v);
      variantes.push(groupe.ou('LeftFoot').clone());
    }
    for (const p of variantes)assert.ok(p.distanceTo(variantes[0])<1e-6);
    // Appui central de la foulée, avant le déroulé de la pointe.
    // Chaque échantillon est replacé dans le repère du chemin.
    for(const pente of [0,.054,-.048])for(const v of [1.32,2.88]) {
      const dt=1/120;
      const sol=(x,z)=>z*pente;
      const pieds=['LeftFoot','RightFoot'].map(n=>groupe.os[groupe.J[n]]);
      let cumul=0, contacts=0, erreurSol=0, glissement=0, ancien;
      groupe.demarrerPas(.03,v);
      for(let i=0;i<320;i++){
        groupe.allure(dt,v,1,v<2,true,sol);
        const t=groupe.pas.cycle,j=Math.round(t*2)%2;
        if(Math.abs(t*2-Math.round(t*2))>.115) { ancien=null; continue; }
        const idx=groupe.J[j?'RightFoot':'LeftFoot'];
        const pied=new T.Vector3(0,-groupe.P[idx].y,0).applyMatrix4(pieds[j].matrixWorld);
        const e=pied.y-sol(pied.x,pied.z);
        cumul+=Math.abs(e);
        erreurSol=Math.max(erreurSol,Math.abs(e));
        pied.z+=i*dt*v;
        if(ancien) glissement=Math.max(glissement,ancien.distanceTo(pied));
        ancien=pied;
        contacts++;
      }
      const cas=nom+' à '+v+' m/s, pente '+pente;
      assert.ok(contacts>25 && cumul/contacts<.006 && erreurSol<.012,'Contact au sol incorrect '+cas);
      assert.ok(glissement<.003,'Semelle qui dérape '+cas);
    }
    // Changement de direction et de voie avec accélération : contrôler
    // le talon puis l'avant-pied dans le repère du monde, du premier
    // contact au dernier appui, indépendamment du mouvement du bassin.
    let derive=0;
    for (const allure of [1.32,2.88]) {
      let x=0,z=0,origine,precedent;
      groupe.demarrerPas(.07,allure);
      for(let i=0;i<720;i++){
        const t=i*dt, cap=.48*Math.sin(t*1.61), sin=Math.sin(cap),cos=Math.cos(cap);
        const vitesse=allure+.27*Math.sin(t*2.7),ecart=.177*Math.cos(t*2.82);
        x+=dt*(vitesse*sin+ecart*cos);z+=dt*(vitesse*cos-ecart*sin);
        groupe.allure(dt,vitesse,1,allure<2,true,null,{x,z,sin,cos,k:1});
        const f=groupe.pas.cycle,j=Math.round(f*2)%2,phase=f-Math.round(2*f)/2;
        if(phase<(allure<2?-.214:-.086)||phase>(allure<2?.272:.101)){origine=null;continue;}
        const idx=groupe.J[j?'RightFoot':'LeftFoot'],pivot=phase<-.055?-.042:.111;
        const p=new T.Vector3(0,-groupe.P[idx].y,pivot).applyMatrix4(groupe.os[idx].matrixWorld);
        const sol=new T.Vector2(x+p.x*cos+p.z*sin,z+p.z*cos-p.x*sin);
        if(origine&&pivot===precedent)derive=Math.max(derive,sol.distanceTo(origine));
        else origine=sol;
        precedent=pivot;
      }
    }
    assert.ok(derive<.003,'Décrochage dans un virage '+nom+' '+derive);
    groupe.demarrerPas(.3,0);
    for (const cot of ['LeftFoot','RightFoot']) {
      const idx=groupe.J[cot];
      for (const z of [-.04,.111]){
        const p=new T.Vector3(0,-groupe.P[idx].y,z).applyMatrix4(groupe.os[idx].matrixWorld);
        assert.ok(Math.abs(p.y)<.005,'Pied en l’air à l’arrêt');
      }
    }
    for (const v of [3.6,8.6]) {
      groupe.demarrerPas(.13,v);
      assert.ok(groupe.pas.poids.course>.6);
      let vole=0;
      for(let j=0;j<90;j++){
        groupe.allure(dt,v);
        if(['LeftFoot','RightFoot'].every(c=>groupe.ou(c).y>groupe.P[groupe.J[c]].y+.048))vole++;
      }
      assert.ok(vole>5,'La course a perdu sa phase aérienne');
    }
    const source=seul.mesh.geometry, debut=source.index.array.slice();
    const a=vestiaire(groupe),b=vestiaire(autres[0]);
    const tenues=new Set();
    const coiffes=['court','queue','chignon','bonnet','volume','barbe','casquette','aucune'];
    const alea=T.MathUtils.seededRandom;
    alea(1297);
    for (const modele of modeles)for(let gabarit=0;gabarit<3;gabarit++){
      const t=choisirTenue(nom,'marche',{},alea);
      Object.assign(t,{gabarit,modele,coiffe:coiffes[tenues.size%coiffes.length],lunettes:gabarit>0});
      a.changer(t);b.changer(t);
      assert.equal(a.corps.geometry,b.corps.geometry);
      assert.notEqual(a.corps.material,b.corps.material);
      assert.notEqual(a.corps.skeleton,b.corps.skeleton);
      tenues.add(a.corps.geometry);
      for (const m of [a.tete,a.corps]) if(m.visible) {
        assert.equal(m.skeleton,groupe.mesh.skeleton);
        const {attributes:A,index}=m.geometry;
        const n=A.position.count;
        assert.ok(n>6&&index.array.every(i=>i<n));
        for(const v of Object.values(A))assert.ok(v.array.every(Number.isFinite));
        assert.ok(A.skinIndex.array.every(j=>j<groupe.os.length));
        for(let i=0;i<n;i++){
          const w=A.skinWeight;
          assert.ok(Math.abs(w.getX(i)+w.getY(i)+w.getZ(i)+w.getW(i)-1)<1e-5);
          assert.ok(A.color.getX(i)>=0 && A.color.getX(i)<NB_FILS);
        }
      }
    }
    assert.equal(tenues.size,modeles.length*3);
    assert.equal(source,seul.mesh.geometry);assert.deepEqual(source.index.array,debut);
    console.log(nom,{ecartMetres:erreur,maxParImage:+pointe.toFixed(5),deriveMm:+(derive*1000).toFixed(3),tenues:tenues.size});
  }
} finally {
  globalThis.fetch=lire;
  T.TextureLoader.prototype.loadAsync=charger;
}
