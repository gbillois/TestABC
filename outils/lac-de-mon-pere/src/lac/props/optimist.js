// Prame Optimist de l'école. Les deux tableaux, le fond et les bordés ont
// chacun deux faces séparées et des sommets communs aux bouchains.
// Axe du mât et puits de dérive partagés avec le gréement de navigation.js.
import {model, V} from '../models.js';

const L = 2.31;
const fonds = new Map();
const b = u => .5 + .065 * Math.sin(Math.PI * u) - .2 * u * u;
const quille = u => .05 * (2 * u - 1) ** 2 + .1 * u ** 3;
const livet = u => .36 + .06 * u;
const x = u => (u - .5) * L;
const plancher = u => quille(u) + .053;

function prame(hull) {
  const m = model(), gelcoat = 0xe7e8e4, n = 24;
  // t = 0, bouchain ; t = 1, plat-bord. s parcourt une section transversale.
  const point = (u, t, s, dedans) => {
    const v = dedans ? .014 + .972 * u : u;
    const y = dedans ? plancher(v) : quille(v);
    return V(x(v), y + t * (livet(v) - y), s * (b(v) - .10 * (1 - t) - (dedans ? .026 : 0)));
  };
  for (const interne of [false, true]) {
    const dir = interne ? -1 : 1, couleur = interne ? gelcoat : hull;
    const p = (u,t,s) => point(u,t,s,interne);
    m.grid((u,v)=>p(u,0,2*v-1), n, 2, [0,-dir,0], interne ? 0xd4d8d6 : hull, 'body');
    for (const s of [-1,1]) {
      m.grid((u,v)=>p(u,v,s), n, 1, [0,0,s*dir], couleur, 'body');
      m.grid((u,v)=>p(s>0?1:0,v,2*u-1), 2, 1, [dir*s,0,0], couleur, 'body');
    }
  }
  const bord = (u,s,t) => point(u,1,s,false).lerp(point(u,1,s,true),t);
  const liston = [];
  for (const s of [-1,1]) {
    const bout = s>0?0:1;
    m.grid((u,v)=>bord(u,s,v), n, 1, [0,1,0], hull, 'body');
    m.grid((u,v)=>bord(bout,2*u-1,v), 2, 1, [0,1,0], hull, 'body');
    for (let i=0; i<=n; i++) liston.push(bord(s>0?1-i/n:i/n,s,0));
    // Plusieurs points sur les tableaux pour que le tube ne cintre pas les angles.
    for (let i=1; i<10; i++) liston.push(bord(bout,s*(1-i/5),0));
  }
  m.line(liston,.016,0x899097,'trim',7,true);

  // Antidérapant, sangles de rappel et deux réserves de flottabilité bridées.
  for (const s of [-1,1]) {
    m.grid((u,v)=>{
      const a=.079+.682*u;
      return V(x(a),plancher(a)+.0022,s*(.064+.146*v));
    },n,1,[0,1,0],0xb2bebb,'rubber');
    m.grid((u,v)=>{
      const a=.112+.58*u;
      return V(x(a),plancher(a)+.015+.054*Math.sin(Math.PI*u),s*(.116+.048*v));
    },16,1,[0,1,0],0x293d53,'tissu');
    m.box([-.15,.202,s*.315],[.75,.193,.162],0x3c6087,'tissu',.083);
    for(const a of [-.362,.045]) {
      m.grid((u,v)=>{
        const angle=-.23+3.46*u;
        return V(a+.042*v,.196+.11*Math.sin(angle),s*(.315+.087*Math.cos(angle)));
      },14,1,[0,1,0],0x22334b,'rubber');
    }
  }
  // Puits creux et banc de mât percé, au lieu de deux blocs en travers de la coque.
  for (const s of [-1,1]) {
    m.box([0,.164,.026*s],[.388,.214,.023],gelcoat,'trim',.008);
    m.box([.184*s,.164,0],[.022,.214,.051],gelcoat,'trim',.006);
  }
  m.box([0,.243,0],[.35,.012,.032],0x3b4146,'rubber');
  m.box([.742, .369,0],[.192,.048,.649],gelcoat,'body',.017);
  m.cylinder([.742,.39,0],[.742,.401,0],.052,0x9aa3a5,'trim',16);
  m.cylinder([.742,.401,0],[.742,.403,0],.032,0x2d3539,'rubber',16);
  m.box([.742,.169,0],[.143,.047,.117],0x90999e,'trim',.012);
  for (const y of [.145,.309]) {
    m.box([-1.163,y,0],[.019,.037,.112],0xa7adb2,'trim');
    m.cylinder([-1.182,y-.018,0],[-1.182,y+.018,0],.017,0x687179,'trim');
  }
  return m.finish('coque-optimist');
}

function chariot() {
  const m = model(), alu = 0xb9bec1;
  m.cylinder([-.13,-.14,-.702],[-.13,-.14,.702],.022,alu,'trim');
  for(const s of [-1,1]) {
    m.cylinder([-.77,-.043,.31*s],[.51,-.043,.31*s],.021,alu,'trim');
    m.cylinder([.51,-.043,.31*s],[1.44,.125,0],.021,alu,'trim');
    m.cylinder([-.13,-.14,.31*s],[-.13,-.043,.31*s],.024,alu,'trim');
    for(const a of [-.615,.385])
      m.box([a,-.003,s*.31],[.235,.065,.114],0x384554,'rubber',.014);
    m.cylinder([-.13,-.14,.609*s],[-.13,-.14,.711*s],.198,0x22272b,'rubber',28);
    m.cylinder([-.13,-.14,.604*s],[-.13,-.14,.717*s],.094,0xcc4a39,'trim',20);
    m.cylinder([-.13,-.14,.597*s],[-.13,-.14,.733*s],.032,alu,'trim');
  }
  m.cylinder([1.37,.112,0],[1.37,-.318,0],.021,alu,'trim');
  m.box([1.37,-.314,0],[.10,.038,.12],0x343b3e,'rubber',.016);
  m.cylinder([1.44,.125,-.155],[1.44,.125,.155],.027,0x384554,'rubber');
  return m.finish('mise-a-leau');
}

let remorque;
export function createOptimist({trolley = false, hull = 0xf3f3ef} = {}) {
  if (!fonds.has(hull)) fonds.set(hull,prame(hull));
  const g = fonds.get(hull).clone();
  if (trolley) g.add((remorque ??= chariot()).clone());
  g.userData.size = {halfL:L/2, halfW:.57};
  g.userData.pneus = trolley;
  return g;
}
