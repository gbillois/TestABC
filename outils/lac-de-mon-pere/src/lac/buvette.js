// Kiosque de bois sur la pelouse sud de la base. Comptoir côté club,
// volets de service côté grille. Les petits détails de menuiserie sont
// une évocation, l'emprise et l'orientation viennent de la vue aérienne.
import * as T from 'three';
import {model} from './models.js';
import {parasol} from './parasols.js';
import {versJeu} from './basevoile.js';

const fonce=0x5c3726, cadre=0x805234, chene=0xb9804d, zinc=0x414442, alu=0xa7acaa;
const lames=[0x9a603a,0x965934,0xa36b44,0x9e6643,0x915836,0x9c633c,0x915531];
function enseigne() {
  const c=document.createElement('canvas');
  c.width=768; c.height=152;
  const g=c.getContext('2d');
  g.fillStyle='#283e3e'; g.fillRect(0,0,c.width,c.height);
  g.strokeStyle=g.fillStyle='#f6ead3'; g.lineWidth=3; g.strokeRect(9,9,750,134);
  g.font='bold 86px Georgia, serif'; g.textAlign='center'; g.fillText('Buvette',384,103);
  for(const x of [133,635]){
    g.beginPath(); g.moveTo(x,29); g.lineTo(x,90); g.lineTo(x-38,90); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x+7,49); g.lineTo(x+7,90); g.lineTo(x+36,90); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x-44,97); g.lineTo(x+42,97); g.lineTo(x+27,109); g.lineTo(x-23,109); g.closePath(); g.fill();
  }
  const tex=new T.CanvasTexture(c); tex.colorSpace=T.SRGBColorSpace;
  const pancarte=new T.Mesh(new T.PlaneGeometry(1.63,.32),new T.MeshStandardMaterial({map:tex,roughness:.7}));
  pancarte.position.set(0,2.1,1.596);
  return pancarte;
}

function kiosque() {
  const b=model();
  b.box([0,1.13,0],[4.02,2.56,2.97],fonce);
  b.box([0,.045,0],[4.14,.3,3.11],0x53453a);
  for(let i=0;i<17;i++){
    const y=.244+.137*i;
    for (const sens of [-1,1]) {
      b.box([0,y,sens*1.497],[4.04,.132,.047],lames[i%7]);
      b.box([sens*2.013,y,0],[.047,.132,3.03],lames[(i+3)%7]);
    }
  }
  for(const x of [-1.988,1.988]) for(const z of [-1.47,1.47])
    b.box([x,1.23,z],[.145,2.5,.146],cadre);
  // Volets, pentures et appuis en saillie sur les deux petits côtés.
  for(const s of [-1,1]){
    b.box([s*2.056,1.43,0],[.063,1.16,1.47],fonce);
    for(let i=0;i<12;i++)
      b.box([s*2.104,1.43,(i-5.5)*.11],[.047,1.025,.105],lames[(i+4)%7]);
    for(const y of [1.075,1.77])for(const cote of [-1,1])
      b.box([s*2.14,y,cote*.503],[.025,.043,.44],zinc);
    b.box([s*2.14,.857,0],[.258,.072,1.58],chene);
  }
  // Porte pleine avec petit vitrage et fenêtre à deux vantaux côté chemin.
  b.box([1.13,1.067,-1.55],[1.09,2.14,.087],fonce);
  for(let i=0;i<8;i++)b.box([1.13+(i-3.5)*.115,1.07,-1.6],[.109,2.014,.045],lames[(i+2)%7]);
  b.box([1.13,1.61,-1.64],[.73,.65,.054],chene);
  b.box([1.13,1.61,-1.678],[.65,.57,.026],0x293d48,'glass');
  b.cylinder([.78,1.03,-1.6],[.78,1.03,-1.723],.025,alu,'chrome');
  b.cylinder([.78,1.03,-1.723],[.901,1.03,-1.723],.018,alu,'chrome');
  b.box([-.68,1.45,-1.539],[1.79,1.07,.108],fonce);
  for(const x of [-1.09,-.27])b.box([x,1.45,-1.604],[.774,.943,.052],0x354858,'glass');
  for(let i=0;i<2;i++){
    b.box([-.68,1.315+i*.32,-1.64],[1.64,.036,.035],cadre);
    b.box([-1.09+i*.82,1.45,-1.642],[.035,.96,.032],cadre);
  }
  b.box([-.68,.904,-1.63],[1.91,.083,.32],chene);
  // Comptoir, panneaux coulissants et étagère.
  b.box([0,1.446,1.537],[3.32,1.1,.059],0x212928);
  for (const x of [-1.65,1.65]) b.box([x,1.42,1.599],[.106,1.16,.135],cadre);
  for(const x of [-1.2,1.2])b.box([x,1.46,1.58],[.751,.914,.026],0x344656,'glass');
  b.box([0,1.44,1.65],[1.65,.044,.18],chene);
  for(let i=0;i<8;i++){
    const x=(i-3.5)*.161;
    b.cylinder([x,1.461,1.624],[x,1.62,1.624],.045,[0x54836c,0xaa6242,0xd19340,0x835549][i%4]);
    b.cylinder([x,1.612,1.624],[x,1.69,1.624],.022,0x406352);
  }
  b.box([0,.967,1.78],[3.61,.087,.56],chene);
  for(const x of [-1.52,0,1.52])b.box([x,.72,1.73],[.083,.57,.069],cadre,'trim',0,[.84,0,0]);
  // Bac acier avec rives pliées et panne de débord.
  const pente=.07;
  b.box([0,2.46,0],[4.62,.132,3.89],zinc,'trim',0,[pente,0,0]);
  for(let i=0;i<15;i++)b.box([(i-7)*.316,2.536,0],[.033,.035,3.874],0x72787a,'trim',0,[pente,0,0]);
  for(const z of [-1.94,1.94])b.box([0,2.44-z*pente,z],[4.69,.184,.078],0x373f42);
  for(const x of [-2.309,2.309])b.box([x,2.437,0],[.067,.177,3.875],zinc,'trim',0,[pente,0,0]);
  const g=b.finish('buvette'); g.add(enseigne());
  g.userData.obstacle=true;
  return g;
}

export function buvette(data) {
  const group=new T.Group();
  group.name='terrasse-buvette';
  const placer=(g,u,v)=>{
    const [x,z]=versJeu(u,v);
    g.position.set(x,data.groundAt(x,z),z);
    g.rotation.y=142.4*Math.PI/180;
    group.add(g);
  };
  placer(kiosque(),-15.5,-2.05);
  for(const v of [-5.5,-2.05,1.4]){
    const b=model();
    b.cylinder([0,-.071,0],[0,.049,0],.353,0x555753,'trim',20);
    b.cylinder([0,.04,0],[0,.746,0],.063,alu);
    b.cylinder([0,.716,0],[0,.77,0],.572,0xedece4,'trim',40);
    for(const s of [-1,1]){
      for(const d of [-1,1])for(const k of [-1,1])
        b.cylinder([.196*k,-.079,s*.915+d*.187],[.182*k,.44,s*.915+d*.156],.018,alu);
      for(const k of [-1,1])b.cylinder([k*.18,.387,s*1.075],[k*.18,.852,s*1.18],.019,alu);
      b.box([0,.441,s*.915],[.459,.056,.415],0xddd8c6,'trim',.021);
      b.box([0,.773,s*1.154],[.448,.167,.041],0xddd8c6,'trim',.019,[s*.18,0,0]);
    }
    const table=b.finish('table-buvette'); table.userData.obstacle=true;
    placer(table,-10.98,v);
    placer(parasol(0xc32934,1.414,2.61,true),-10.98,v);
  }
  group.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  return group;
}
