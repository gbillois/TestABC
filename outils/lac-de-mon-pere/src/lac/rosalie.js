// Une seule voiturette, garée ou en promenade. Les rayons et les
// enjoliveurs suivent chaque roue, le châssis laisse passer les pieds.
import * as T from 'three';
import {model, V} from './models.js';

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
  for (const z of [arriere,avant]) {
    m.cylinder([-.62,.26,z],[.62,.26,z],.027,alu,'trim');
    for (const x of [-.62,.62]) {
      const r = (modeleRoue ??= roue()).clone();
      r.position.set(x,.26,z); g.add(r);
    }
    const s = z===avant?1:-1;
    m.box([0,.297,z-.124*s],[1.118,.066,.248],vert,'body',.018);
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
    m.cylinder([x,.38,arriere+.03],[x,f.selle.y+.337,f.selle.z-.26],.019,vert,'body');
    m.cylinder([x,.38,f.selle.z+.16],[x,f.selle.y-.03,f.selle.z+.16],.018,vert,'body');
  }
  m.box([0,f.selle.y-.049,f.selle.z-.028],[1.105,.098,.45],creme,'tissu',.044);
  m.box([0,f.selle.y+.232,f.selle.z-.26],[1.103,.49,.086],creme,'tissu',.037);
  m.cylinder([-.54,f.selle.y-.095,f.selle.z], [.54,f.selle.y-.095,f.selle.z],.023,vert,'body');
  // Volant incliné sur une colonne reliée au train avant.
  const centre=f.prise.clone().setX(0);centre.y-=.02;
  m.cylinder([0,.32,avant-.052],centre,.025,alu,'trim');
  m.add(new T.TorusGeometry(.171,.016,8,32).rotateX(-.9),0x292f30,'rubber',centre.toArray());
  for(const a of [0,Math.PI,1.5*Math.PI]) {
    const p=V(.17*Math.cos(a),.17*Math.sin(a),0).applyAxisAngle(V(1,0,0),-.9).add(centre);
    m.cylinder(centre,p,.011,alu,'trim');
  }
  // Toile tendue sur deux arceaux, lambrequin festonné.
  const y = x => 2.013 - .078*(x/.735)**2;
  for(let i=0;i<9;i++){
    const couleur=i%2?toile:rouge;
    const px=u=>-.735+1.47*(i+u)/9;
    m.grid((u,v)=>V(px(u),y(px(u)),arriere-.176+v*(longueur+.352)),4,1,[0,1,0],couleur,'tissu');
    for(const s of [-1,1])
      m.grid((u,v)=>V(px(u),y(px(u))-v*(.112+.039*Math.sin(Math.PI*u)),milieu+s*(longueur/2+.176)),
        6,1,[0,0,s],couleur,'tissu');
  }
  for(const s of [-1,1]){
    m.cylinder([s*.54,1.927,arriere-.09],[s*.54,1.927,avant+.09],.016,vert,'body');
    m.grid((u,v)=>V(s*.735,y(.735)-v*(.11+.039*Math.abs(Math.sin(11*Math.PI*u))),arriere-.176+u*(longueur+.352)),55,1,[s,0,0],rouge,'tissu');
  }
  g.add(m.finish('châssis'));
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return g;
}
