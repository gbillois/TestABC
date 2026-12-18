// Tablier des pontons de plage. Les deux repères sont aussi utilisés
// pour le contact des coques et la hauteur des semelles.
import * as T from 'three';
import {model} from './models.js';
import {seeded,yawOf,waterMask} from './props/outils.js';
import {plage,coucher,amarrePlage} from './dock.js';
import {charpente} from './petit-pont.js';
import {createPedalo} from './props/bateaux.js';

function tablier(p){
  const g=new T.Group();
  g.position.set(p.x,0,p.z);
  g.rotation.y=yawOf(p.heading);
  g.name='ponton-bois';
  const {bois,monter}=charpente(p===plage?512:313), metal=model();
  const rnd=seeded(p===plage?234:446), y=p.niveau;
  const L=p.terre-p.bout, n=Math.round(L/.181), pas=L/n;
  // Bois grisé, deux vis noyées sur chaque longrine et jeu de 5 à 8 mm.
  for(let i=0;i<n;i++){
    const u=p.bout+(i+.5)*pas;
    bois('platelage',[pas-.005-.003*rnd(),.053,1.399+rnd()*.006],2,u,y-.0265,0,
      rnd()<.14?0x998e7c:0xa79d8f,0,.0036);
    for(const z of [-.575,.575])for(const d of [-.048,.048]){
      const x=u+d+.003*rnd();
      metal.cylinder([x,y-.003,z],[x,y+.0015,z],.0078,0x64625d,'trim',6);
    }
  }
  for(const z of [-.576,.576]){
    bois('longrines',[L,.19,.102],0,p.bout+L/2,y-.148,z,0x62584d);
    const travees=Math.ceil((L-.42)/2.46);
    for(let i=0;i<=travees;i++){
      const u=p.bout+.21+(L-.42)*i/travees;
      const haut=y-.243, trait=.082+.028*rnd();
      bois('pilotis',[.175,haut-trait,.178],1,u,(haut+trait)*.5,z,0x524939,0,.01);
      // Pied de pieu foncé par la ligne d'eau.
      bois('marnage',[.175,3.1,.178],1,u,trait-1.55,z,0x383a2d,0,.01);
    }
  }
  if(p===plage){
    for(const cote of [-1,1]){
      const u=amarrePlage.a+.92*cote, v=.617;
      metal.box([u,y+.007,v],[.203,.016,.081],0x828684,'chrome',.005);
      for(const d of [-.041,.041])metal.cylinder([u+d,y,v],[u+d*1.14,y+.073,v],.021,0x818787,'chrome',8);
      metal.line([[u-.143,y+.084,v],[u-.066,y+.068,v],[u+.066,y+.068,v],[u+.143,y+.084,v]],.018,0xa5aaa7,'chrome',8);
    }
  }
  monter(g);
  g.add(metal.finish('accastillage-plage'));
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  return g;
}

export function pontonsPlage(data,low){
  const quais=new T.Group(), bateaux=[];
  (data.ponts??=[]).push(plage.dessus,coucher.dessus);
  quais.add(tablier(plage),tablier(coucher));
  // L'unité blanche est gérée par la flotte. Ne rien placer devant le
  // second ponton, d'où l'on suit le soleil couchant.
  const places=[[5.06,.046,0xf2c418],[7.25,-.052,0xc2185b],[9.54,.019,0x2e9e5b]];
  for(const [a,angle,hull] of places.slice(0,low?2:3)){
    const {x,z}=plage.at(a,2.19), pd=createPedalo({hull,hood:0xf2f2ee,detail:!low});
    pd.position.set(x,-.136,z);
    pd.rotation.y=yawOf(plage.heading-90)+angle;
    waterMask(pd,1.45,.8);
    quais.add(pd);
    bateaux.push(pd);
  }
  return {quais,animer(camera,eau){
    if(!camera)return;
    const d2=(camera.position.x-plage.x)**2+(camera.position.z-plage.z)**2;
    quais.visible=d2<510**2;
    if(!eau||d2>135**2)return;
    for(const pd of bateaux){
      const {x,z}=pd.position;
      pd.position.y=eau.heightAt(x,z)-.136;
      pd.rotation.order='YXZ';
      pd.rotation.z=.72*(eau.heightAt(x+.83,z-.51)-pd.position.y-.136);
    }
  }};
}

