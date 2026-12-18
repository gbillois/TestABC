// Sans navigateur. Le vrai maillage et ses clips, sans charger l'atlas photo.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import * as T from 'three';
import {creerHeros} from '../src/lac/voyageurs/heros.js';
import {deriveNuages} from '../src/lac/clouds.js';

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
    console.log(nom,{ecartMetres:erreur,maxParImage:+pointe.toFixed(5)});
  }
} finally {
  globalThis.fetch=lire;
  T.TextureLoader.prototype.loadAsync=charger;
}
