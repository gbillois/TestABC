// node tools/controle-regulation.mjs
import assert from 'node:assert/strict';
import {profilModeste} from '../src/lac/profil.js';
import {createPerf} from '../src/lac/perf.js';

for(const carte of ['Intel(R) UHD Graphics 620','Intel(R) Iris(R) Xe Graphics',
  'ANGLE (AMD, AMD Radeon(TM) Graphics Direct3D11)','AMD Radeon Vega 8 Graphics',
  'AMD Radeon 610M','Intel(R) Graphics','SwiftShader Device'])assert.ok(profilModeste({carte}));
for(const carte of ['NVIDIA GeForce RTX 3060','Apple M2','Intel Arc A750 Graphics','Radeon RX 6750 XT'])
  assert.ok(!profilModeste({carte}));
assert.ok(profilModeste({coeurs:2})&&profilModeste({flottant:false}));
assert.equal(profilModeste({}),false);

function banc(options={}){
  let temps=0;
  const perf=createPerf({depart:0,cible:30,leger:true,...options,maintenant:()=>temps});
  const changements=[];
  perf.surChangement((r,n)=>changements.push([temps,n,r.reflet]));
  function image(ms,cpu=8,gpu=null){
    const t=temps;
    perf.debut();
    // Seule la moitié est étiquetée. Le JS non étiqueté doit compter.
    perf.t('travail',()=>temps+=cpu/2);
    temps+=cpu/2;
    perf.fin(ms*.001,gpu);
    temps=t+ms;
  }
  function jouer(n,ms,cpu,gpu){
    for(let i=0;i<n;i++)image(ms,cpu,i%7?null:gpu);
  }
  return {perf,changements,image,jouer};
}

for(const gpu of [null,9]){
  const {perf,jouer}=banc();
  jouer(240,50,45,gpu);
  assert.equal(perf.echelle,1,'Résolution perdue quand le processeur est saturé');
  assert.equal(perf.allege,2);
  assert.ok(perf.plancher);
  assert.equal(perf.report().cpu,45);
  assert.equal(perf.report().p90,50);
  assert.equal(perf.report().gpu,gpu);
}
for(const gpu of [null,44]){
  const {perf,jouer}=banc();
  jouer(350,50,8,gpu);
  assert.equal(perf.allege,2);
  assert.equal(perf.echelle,.5);
  assert.ok(perf.plancher);
  jouer(2100,16.67,7,9);
  assert.ok(perf.echelle>.8);
}
{
  // CPU bloqué à la soumission par une carte trop lente.
  const {perf,jouer}=banc();
  jouer(240,50,42,46);
  assert.ok(perf.echelle<.95);
  jouer(220,33.33,17,null);
  assert.equal(perf.report().gpu,null);
}
{
  const {perf,jouer,changements}=banc();
  perf.rapide=true;
  jouer(150,66,8,56);
  assert.ok(perf.plancher&&perf.echelle>=.65);
  perf.rapide=false;
  perf.gel=true;
  const avant=changements.length,e=perf.echelle;
  jouer(200,66,8,56);
  assert.equal(avant,changements.length);
  assert.equal(e,perf.echelle);
  perf.gel=false;
  jouer(180,66,8,56);
  assert.equal(perf.echelle,.5);
  perf.auto=false;
  assert.equal(perf.allege,0);
  assert.equal(perf.echelle,1);
}
{
  const {perf,jouer}=banc({depart:4,dynamique:false,auto:false});
  jouer(240,70,53,49);
  assert.equal(perf.niveau,4);
  assert.equal(perf.echelle,1);
  assert.equal(perf.allege,0);
}
{
  const {perf,jouer,image,changements}=banc();
  for(let i=0;i<50;i++){
    jouer(40,1000/30,21,24);
    image(i%3===0?2400:130,97);
  }
  assert.equal(perf.allege,0);
  assert.equal(perf.echelle,1);
  assert.equal(changements.length,1);
  jouer(3000,16.67,8,12);
  assert.equal(perf.niveau,2,'Limite du mode léger');
  jouer(300,50,45,11);
  assert.equal(perf.niveau,0);
  assert.equal(perf.echelle,1);
}
{
  const {perf,jouer,image}=banc();
  // Une moyenne de 30 peut cacher une alternance 16/50 ms.
  for(let i=0;i<100;i++){image(16.7,8);image(50,9);}
  assert.ok(perf.allege>=1);
  assert.equal(perf.report().p90,50);
  jouer(800,33.3,18);
  assert.ok(perf.allege>=1);
}
console.log('Cadence, saccades, reprise, zoom, saturation CPU et GPU, qualité manuelle et intégrée vérifiés.');
