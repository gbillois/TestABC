// Une seule voiturette, garée ou en promenade. Les rayons et les
// enjoliveurs suivent chaque roue, le châssis laisse passer les pieds.
import * as T from 'three';
import {model, V} from './models.js';
import {transmission} from './transmission.js';

function roue() {
  const m = model();
  m.add(new T.TorusGeometry(.221,.039,9,36).rotateY(Math.PI/2),0x212221,'rubber');
  m.add(new T.TorusGeometry(.179,.012,6,36).rotateY(Math.PI/2),0xc0c6bd,'trim');
  m.cylinder([-.065,0,0],[.065,0,0],.037,0x697367,'trim');
  for(let i=0;i<20;i++) {
    const a=2*Math.PI*i/20;
    m.cylinder([i%2?.032:-.032,0,0],[0,.18*Math.cos(a),.18*Math.sin(a)],.0024,0xb7bbb4,'trim',4);
  }
  const g=m.finish('roue');
  g.userData.roue=true;
  return g;
}

let modeleRoue;
export function creerRosalie(f) {
  const g = new T.Group(), m = model();
  const avant = f.Av.z+.25, arriere = f.Ar.z-.25, milieu=(avant+arriere)*.5;
  const vert=0x287449, alu=0xa9aea9, creme=0xefe7cd, toile=0xf5ebd3, rouge=0xbc2730;
  const longueur=avant-arriere;
  const roues=[];
  const train=transmission(f,arriere);
  g.add(train.g);
  // Boîtier au centre du châssis. Les jambes de force partent vers
  // l'avant, entre les patins, pour laisser passer les deux manivelles.
  const h=f.BB.y;
  m.cylinder([-.043,h,0],[.052,h,0],.039,0x28583b,'body',24);
  for(const s of [-1,1]){
    const x=s*.042;
    m.cylinder([x,h,0],[x+s*.008,h,0],.032,0x878d86,'chrome',16);
    m.cylinder([s*.023,h,0],[s*.023,.258,.465],.023,vert,'body');
    m.cylinder([s*.027,.26,.417],[s*.456,.298,.61],.019,vert,'body');
    // La banquette et le dossier sont boulonnés au châssis.
    const u=s*.414;
    m.cylinder([u,.301,f.selle.z-.178],[u,f.selle.y-.062,f.selle.z-.178],.02,vert,'body');
    m.cylinder([u,.301,f.selle.z+.136],[u,f.selle.y-.064,f.selle.z+.136],.02,vert,'body');
    m.cylinder([u,f.selle.y-.113,f.selle.z+.174],[u,f.selle.y-.113,f.selle.z-.312],.02,vert,'body');
    m.cylinder([u,f.selle.y-.113,f.selle.z-.312],[u,f.selle.y+.422,f.selle.z-.312],.018,vert,'body');
    for(const dy of [.081,.364]){
      m.cylinder([u,f.selle.y+dy,f.selle.z-.342],[u,f.selle.y+dy,f.selle.z-.293],.012,alu,'chrome',6);
    }
    // Marches nervurées et butées de pied.
    for(let i=0;i<5;i++)m.box([s*(.405+i*.029),.344,milieu],[.015,.009,.768],
      0x263732,'rubber');
    m.cylinder([s*.382,.328,.429],[s*.564,.328,.429],.017,alu,'trim');
  }
  m.cylinder([-.51,.258,.465],[.51,.258,.465],.026,vert,'body');
  m.cylinder([.03,h,-.024],[.03,.256,arriere],.021,vert,'body');
  m.cylinder([.03,.256,arriere],[.03,f.selle.y-.1,f.selle.z],.018,vert,'body');
  m.cylinder([-.52,f.selle.y+.422,f.selle.z-.312],[.52,f.selle.y+.422,f.selle.z-.312],.018,vert,'body');
  for (const z of [arriere,avant]) {
    m.cylinder([-.62,.26,z],[.62,.26,z],.027,alu,'trim');
    for (const x of [-.62,.62]) {
      const r = (modeleRoue ??= roue()).clone();
      r.position.set(x,.26,z);g.add(r);roues.push(r);
      r.rotation.order='YXZ';
    }
    const s = z===avant?1:-1;
    if(s>0)m.box([0,.297,z-.124],[1.118,.066,.248],vert,'body',.018);
    else {
      // La chaîne rejoint le pignon en passant entre les demi-planchers.
      for(const v of [-1,1]){
        const bord=v<0?-.102:-.018;
        m.box([(.559*v+bord)*.5,.297,z+.124],[Math.abs(.559*v-bord),.066,.248],vert,'body',.014);
      }
    }
    m.cylinder([-.667,.318,z+.282*s],[.667,.318,z+.282*s],.025,alu,'trim');
    for (const x of [-.418,.418]) {
      m.cylinder([x,.32,z-.1*s],[x,.32,z+.276*s],.024,vert,'body');
      m.box([x,.365,z+.278*s],[.122,.068,.036],s>0?0xf9eed7:rouge,'lens',.014);
    }
  }
  for(const s of [-1,1]) {
    const x=s*.539;
    m.box([s*.47,.304,milieu],[.185,.071,longueur],vert,'body',.014);
    m.box([x,.462,milieu],[.046,.048,longueur+.2],vert,'body',.011);
    for(const z of [arriere+.09,avant-.09]) {
      m.cylinder([x,.31,z],[x,1.936,z],.021,vert,'body');
      m.cylinder([x,1.91,z],[x-.235*s,1.958,z],.016,alu,'trim');
    }
    m.cylinder([x,.315,arriere+.03],[x,f.selle.y+.337,f.selle.z-.26],.019,vert,'body');
    m.cylinder([x,.315,f.selle.z+.16],[x,f.selle.y-.03,f.selle.z+.16],.018,vert,'body');
  }
  m.box([0,f.selle.y-.049,f.selle.z-.028],[1.105,.098,.45],creme,'tissu',.044);
  m.box([0,f.selle.y+.232,f.selle.z-.26],[1.103,.49,.086],creme,'tissu',.037);
  m.cylinder([-.54,f.selle.y-.095,f.selle.z], [.54,f.selle.y-.095,f.selle.z],.023,vert,'body');
  for(let i=-5;i<=5;i++){
    const x=i*.09;
    m.cylinder([x,f.selle.y-.006,f.selle.z-.196],[x,f.selle.y-.006,f.selle.z+.143],
      .007,0xb7af90,'tissu',5);
    m.cylinder([x,f.selle.y+.062,f.selle.z-.223],[x,f.selle.y+.431,f.selle.z-.223],
      .007,0xb7af90,'tissu',5);
  }
  // Passepoil et poignée au revers du dossier.
  for(const a of [-1,1]){
    m.cylinder([-.489,f.selle.y+.232+a*.215,f.selle.z-.292],
      [.489,f.selle.y+.232+a*.215,f.selle.z-.292],.007,0xd2c7af,'tissu');
  }
  // Volant incliné sur une colonne reliée au train avant.
  const centre=f.prise.clone().setX(0);centre.y-=.02;
  m.cylinder([0,.32,avant-.052],centre,.025,alu,'trim');
  const volant=model();
  volant.add(new T.TorusGeometry(.171,.016,8,32),0x292f30,'rubber');
  volant.cylinder([0,0,-.038],[0,0,.022],.038,0x323834,'trim');
  volant.cylinder([0,0,.022],[0,0,.027],.027,0xbbc5c6,'trim');
  for(const a of [0,Math.PI,1.5*Math.PI]) {
    volant.cylinder([0,0,0],[.17*Math.cos(a),.17*Math.sin(a),0],.011,alu,'trim');
  }
  const direction=volant.finish('Volant');
  direction.position.copy(centre);direction.rotation.x=-.9;
  g.add(direction);
  // Toile tendue sur deux arceaux, lambrequin festonné.
  const y = x => 2.013 - .078*(x/.735)**2;
  for(let i=0;i<9;i++){
    const couleur=i%2?toile:rouge;
    const px=u=>-.735+1.47*(i+u)/9;
    m.grid((u,v)=>V(px(u),y(px(u))-.037*Math.sin(Math.PI*v)+.006*Math.sin(Math.PI*u),arriere-.176+v*(longueur+.352)),5,10,[0,1,0],couleur,'tissu');
    for(const s of [-1,1])
      m.grid((u,v)=>V(px(u),y(px(u))-v*(.112+.039*Math.sin(Math.PI*u)),milieu+s*(longueur/2+.176)),
        6,1,[0,0,s],couleur,'tissu');
  }
  for(const s of [-1,1]){
    m.cylinder([s*.54,1.927,arriere-.09],[s*.54,1.927,avant+.09],.016,vert,'body');
    for(const z of [arriere+.09,avant-.09]){
      m.cylinder([s*.539,1.90,z],[s*.539,y(.539)-.011,z],.024,alu,'trim');
      m.cylinder([s*.539,1.91,z],[s*.721,1.91,z],.013,vert,'body');
      m.cylinder([s*.539,1.835,z],[s*.539,1.879,z],.03,0xb2b3a5,'trim');
    }
    m.grid((u,v)=>V(s*.735,y(.735)-.037*Math.sin(Math.PI*u)-v*(.11+.039*Math.abs(Math.sin(11*Math.PI*u))),arriere-.176+u*(longueur+.352)),55,1,[s,0,0],rouge,'tissu');
  }
  g.add(m.finish('châssis'));
  // Même angle de pédalier pour les maillons, les dents et les pieds.
  // Les deux roues directrices braquent autour de leurs propres moyeux.
  g.roues=roues;
  g.entrainer=(manivelle,angle)=>{
    train.tourner(manivelle);
    direction.rotation.z=-1.52*angle;
    for(const r of roues){
      r.rotation.x=manivelle*47/24;
      if(r.position.z===avant)r.rotation.y=Math.atan2(Math.sin(angle),
        Math.cos(angle)-r.position.x*Math.sin(angle)/longueur);
    }
  };
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return g;
}
