import assert from 'node:assert/strict';
import {chronometreGPU} from '../src/lac/chrono-gpu.js';

const ext={TIME_ELAPSED_EXT:3,GPU_DISJOINT_EXT:4};
let support=false,ouvert=false,pret=false,alarme=false,tiers=false;
let lues=0,appels=0,liberees=0;
const gl={
  QUERY_RESULT_AVAILABLE:1,QUERY_RESULT:2,CURRENT_QUERY:5,canvas:new EventTarget(),
  getExtension:()=>support?ext:null,createQuery:()=>({}),deleteQuery:()=>liberees++,
  getQuery:()=>tiers,
  getQueryParameter(q,cle){
    if(cle===1)return pret;
    assert.equal(cle,2);
    assert.ok(pret&&!alarme&&!ouvert);
    lues++;return 8765000;
  },
  getParameter(cle){assert.equal(cle,4);return alarme;},
  beginQuery(){assert.ok(!ouvert&&!tiers);ouvert=true;appels++;},
  endQuery(){assert.ok(ouvert);ouvert=false;}
};
const sonde=chronometreGPU(gl);
function passer(n){
  const mesures=[];
  for(let i=0;i<n;i++){
    const ms=sonde.debut();
    if(ms!=null)mesures.push(ms);
    sonde.fin();
  }
  return mesures;
}
assert.equal(sonde.disponible,false);
passer(70);assert.equal(appels,0);
support=true;
gl.canvas.dispatchEvent(new Event('webglcontextrestored'));
assert.equal(sonde.disponible,true);
passer(9);assert.equal(lues,0);assert.equal(appels,1);
pret=true;
assert.ok(Math.abs(passer(1)[0]-8.765)<1e-8);
alarme=true;
assert.deepEqual(passer(15),[]);
assert.equal(lues,1);
const avant=appels;
tiers=true;passer(9);assert.equal(appels,avant);
tiers=alarme=false;pret=false;
passer(63);assert.equal(liberees,1);
gl.canvas.dispatchEvent(new Event('webglcontextlost'));
assert.equal(sonde.disponible,false);
pret=true;
gl.canvas.dispatchEvent(new Event('webglcontextrestored'));
assert.equal(passer(70).length,10);
sonde.dispose();
assert.equal(liberees,2);
assert.equal(sonde.disponible,false);
console.log('Chronométrage différé vérifié avec et sans extension, contexte perdu, résultat invalide ou en retard.');
