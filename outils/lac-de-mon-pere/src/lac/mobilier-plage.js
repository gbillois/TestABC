// Bancs, luminaires, appuis et garde-corps. Repère de Plage.glb.
// Chaque pied rejoint le terrain du jeu. Les traverses restent droites.
import * as T from 'three';
import {model} from './models.js';
import {mondePlage} from './sols-plage.js';

export function mobilierPlage(data) {
  const m=model();
  const sol=(u,v)=>data.groundAt(...mondePlage(u,v))-1.8;
  const graphite=0x32383b, acier=0x848682, zinc=0x6a6862, bois=[0x97653f,0x96623e,0x9f7148,0x895b39,0xa6764c];
  // Six banquettes de bois ajouré, avec supports métalliques et tirefonds.
  // Le banc côté lac est assis sur le replat en retrait du talus.
  for(const [u,v] of [[-104,-21.6],[31,-19.5],[36,12],[52,-19.5],[77,-19.5],[92,-19.5]]){
    const y=sol(u,v)+.45;
    for(const i of [-1,0,1]){
      const x=u+2*i;
      for(let j=0;j<5;j++){
        m.box([x,y-.032,-v+(j-2)*.116],[1.97,.064,.108],bois[(j+i+1)%5],'tissu',.009);
      }
      for(const s of [-1,1]){
        const a=x+s*.746, bas=sol(a,v)-.08;
        m.box([a,(bas+y-.088)/2,-v],[.068,y-.088-bas,.35],graphite,'trim');
        m.box([a,y-.086,-v],[.11,.043,.55],zinc,'trim');
        m.box([a,bas+.079,-v],[.19,.042,.46],graphite,'trim');
        for(const z of [-.23,0,.23])m.cylinder([a,y,-v+z],[a,y+.003,-v+z],.008,acier,'chrome',8);
      }
    }
  }
  // Deux files à 22 m d'entraxe, en bord d'allée ; le fût est effilé.
  function mat(u,v,sens){
    const [x,z]=mondePlage(u,v);
    if(data.surChemin(x,z,.2)){
      const p=data.bordChemin(x,z);
      const n=Math.hypot(x-p.x,z-p.z)||1;
      const a=(.27-p.distance)/n;
      u+=a*((x-p.x)*.9532+(z-p.z)*.3024);
      v+=a*((x-p.x)*.3024-(z-p.z)*.9532);
    }
    const y=sol(u,v), z0=-v;
    const [ex,ez]=mondePlage(u,v-.47*sens);
    (data.reverberes??=[]).push({x:ex,y:y+1.8+4.628,z:ez,hauteur:4.628});
    m.cylinder([u,y-.16,z0],[u,y+.062,z0],.166,0x88857e,'tissu');
    m.cylinder([u,y+.045,z0],[u,y+.41,z0],.091,graphite,'trim');
    m.add(new T.CylinderGeometry(.047,.079,4.52,12),graphite,'trim',[u,y+2.6,z0]);
    m.cylinder([u,y+4.74,z0],[u,y+4.74,z0+.38*sens],.045,graphite,'trim');
    m.box([u,y+4.76,z0+.47*sens],[.33,.115,.57],graphite,'trim',.04);
    m.box([u,y+4.699,z0+.47*sens],[.27,.018,.463],0xf3ecd1,'lens',.008);
    for(const s of [-1,1])m.cylinder([u+.116*s,y+.058,z0],[u+.116*s,y+.081,z0],.017,acier,'chrome',6);
  }
  for(let i=0;i<11;i++)mat(-104.6+i*22,-22,1);
  for(let i=0;i<8;i++)mat(-37.6+i*22,13,-1);

  // Lisse et potelets ajustés à la pente ; longer la promenade sans la couper.
  function garde(a,b,v){
    let precedent;
    const n=Math.ceil((b-a)/1.46);
    for(let i=0;i<=n;i++){
      const u=a+(b-a)*i/n;
      let w=v;
      if(u< -106){
        while(data.surChemin(...mondePlage(u,w),.3) && w<v+3) w+=.1;
      }
      const y=sol(u,w), q=[u,y+1.026,-w];
      m.box([u,y+.447,-w],[.124,1.22,.124],bois[i%5],'tissu',.008);
      m.box([u,y+1.05,-w],[.146,.04,.146],acier,'trim');
      if(precedent){
        m.cylinder(precedent,q,.053,zinc,'chrome');
        for(const t of [.29,.55,.81]){
          const lower=([x,h,z])=>[x,h-t,z];
          m.cylinder(lower(precedent),lower(q),.011,acier,'chrome',6);
        }
      }
      precedent=q;
    }
  }
  garde(-118,-111,-22);
  garde(78,96,-20.4);
  garde(73,96,12);

  // Neuf jeunes sujets en trois lignes. Les feuilles et les troncs
  // viennent du système de végétation (trees.js), ici seulement les tuteurs.
  for(const u of [50,60,70])for(const v of [-1,-7,-13]){
    const y=sol(u,v);
    for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3,b=(i+1)*Math.PI*2/3;
      const pied=t=>[u+.67*Math.sin(t),-v+.67*Math.cos(t)];
      const [x,z]=pied(a),[x1,z1]=pied(b);
      m.cylinder([x,sol(x,-z)-.18,z],[x,y+1.97,z],.05,0x926b48,'tissu',10);
      m.cylinder([x,y+1.81,z],[x1,y+1.81,z1],.031,0x9c7450,'tissu',8);
      m.cylinder([x,y+1.69,z],[u,y+1.76,-v],.019,0x414032,'rubber',6);
    }
  }
  const objets=m.finish('mobilier-plage');
  for(const o of objets.children) o.castShadow=o.receiveShadow=true;
  return objets;
}
