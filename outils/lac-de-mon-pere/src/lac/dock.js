// Tous les calculs du quai utilisent le même repère que les cubes flottants.
// a suit le ponton vers l'est, b pointe vers la berge (+) ou le large (-).
import {deg,fwdOf,yawOf} from './props/outils.js';
import {model} from './models.js';
import {OSM} from './loisirs-osm.js';

function frame(x,z,heading){
  const [dx,dz]=fwdOf(heading);
  const at=(a,b)=>({x:x+a*dx-b*dz,z:z+a*dz+b*dx});
  const local=(u,v)=>[(u-x)*dx+(v-z)*dz,(v-z)*dx-(u-x)*dz];
  return {x,z,heading,at,local};
}
export const pier=frame(-648,-358,124);
export const south=frame(-557.4+8.9*Math.sin(10*deg),261.1-8.9*Math.cos(10*deg),10);
// Plage. Les deux relevés vont du large à la rive, b positif côté
// pédalos. Le tablier rejoint le terrain à sec à la cote de ses lames.
function boisPlage([[x,z],[u,v]],raccord){
  const repere=frame(x,z,Math.atan2(u-x,z-v)/deg);
  const bout=-1.5, terre=Math.hypot(u-x,v-z)+raccord;
  const niveau=.575;
  function dessus(x,z,m=0){
    if(Math.abs(x-repere.x)>19+m||Math.abs(z-repere.z)>19+m)return null;
    const [a,b]=repere.local(x,z);
    return a>=bout+.10-m&&a<=terre+m&&Math.abs(b)<=.62+m?niveau:null;
  }
  return {...repere,bout,terre,niveau,dessus};
}
export const plage=boisPlage(OSM.ponton1,.63);
export const coucher=boisPlage(OSM.ponton2,1.08);
export const amarrePlage={a:2.72,b:2.54};
export const passagersPlage=()=>({...plage.at(amarrePlage.a,0),heading:plage.heading+90,pitch:-14,mode:'pied',fov:66});
export const berth=3.12;
export const entrance=8.59;
const inside=(v,a,b)=>a<=v&&v<=b;
const rampLevel=b=>.278+(b-1)*.025;

// La passerelle est indépendante du bras d'ancrage en tube du ponton.
export function footbridge(){
  const m=model();
  const r=berth;
  for(let i=0;i<38;i++){
    const b=.99+(i+.5)*.2;
    m.box([r,rampLevel(b)-.036,b],[1.731,.066,.195],i%4?0x9b896f:0x817561,'trim',.008,[-.025,0,0]);
    for(const s of [-1,1])m.cylinder([r+s*.731,rampLevel(b)-.008,b],[r+s*.731,rampLevel(b)+.002,b],.014,0x697073,'chrome',6);
  }
  for(const s of [-1,1]){
    const x=r+s*.849;
    m.box([x,rampLevel(4.79)-.079,4.79],[.085,.176,7.605],0x909a9c,'chrome',.014,[-.025,0,0]);
    const rope=[];
    for(let i=0;i<=6;i++){
      const b=1.154+1.21*i,h=rampLevel(b);
      m.cylinder([x,h-.119,b],[x,h+.832,b],.028,0xa5aaa7,'chrome',10);
      m.box([x,h+.83,b],[.081,.105,.083],0x2a373b,'rubber',.014);
      rope.push([x,h+.805,b]);
      if(i!==6)rope.push([x,h+.706,b+.605]);
    }
    m.line(rope,.026,0xc0ad8e,'rubber',7);
  }
  m.box([r,.265,8.805],[1.914,.415,.747],0x888684,'rubber');
  m.box([r,.456,8.623],[1.755,.052,.511],0x858985,'trim',.009);
  const group=m.finish('passerelle-base');
  group.position.set(pier.x,0,pier.z);group.rotation.y=yawOf(pier.heading);
  return group;
}

// Hauteur de marche en mètres. Même emprise pour l'accès à pied et la
// collision depuis le bateau. Distinguer une surface à 0 m de l'absence de sol.
export function deckAt(x,z,margin=0){
  if(Math.abs(x-pier.x)<34 && Math.abs(z-pier.z)<34){
    const [a,b]=pier.local(x,z);
    if(inside(a,-margin,26+margin)&&Math.abs(b)<=.951+margin)return .278;
    if(Math.abs(a-25.25)<=.732+margin&&inside(b,.84,6.12+margin))return .278;
    if(Math.abs(a-berth)<=.812+margin&&inside(b,.946,8.6+margin))return rampLevel(b);
    if(Math.abs(a-berth)<=.956+margin&&inside(b,8.6,9.23+margin))return .473;
  }
  if(Math.abs(x-south.x)<16&&Math.abs(z-south.z)<16){
    const [a,b]=south.local(x,z);
    if(inside(a,6.44-margin,9.11+margin)&&inside(b,-4.21-margin,1.81+margin))return .354;
    if(inside(a,-.84-margin,6.51+margin)&&Math.abs(b)<=.61+margin)return .933-.613*Math.max(a,0)/6.5;
  }
  return plage.dessus(x,z,margin)??coucher.dessus(x,z,margin);
}

export function pierDistance(x,z){
  const [a,b]=pier.local(x,z);
  return Math.hypot(a-Math.max(0,Math.min(26,a)),b);
}

