// Grève du hangar nord. Les deux pointes restent libres, de même que
// le passage du chariot entre les deux premières unités et les trois autres.
// x, z, cap des étraves, liston, mise à l'eau, housse de grand-voile.
import * as T from 'three';
import {model,V} from './models.js';
import {yawOf} from './props/outils.js';
import {createCatamaran} from './props/bateaux.js';

const places = [
  [-684.80,-367.32,31,0x1e4b85,false,0x436383],
  [-682.06,-363.73,37,0x448894,false,0],
  [-674.65,-360.21,49,0x994443,true,0],
  [-672.16,-356.09,41,0x25609a,false,0xaaa79c],
  [-667.25,-352.85,28,0x2a4665,true,0x2b4469],
];

function accastillage(m, i, housse, liston) {
  const toile=0xeee9da, inox=0xafb6b9;
  for (const s of [-1,1]) {
    // Œillets, laçage du trampoline et sangle de rappel.
    const lien=[];
    for (let k=0;k<=26;k++) lien.push([.85-2.37*k/26,.538+(k%2)*.018,s*(k%2?1.091:.951)]);
    m.line(lien,.0075,toile,'tissu');
    m.line([[-1.53,.56,s*.51],[-1.24,.583,s*.53],[-.61,.564,s*.49],[.36,.588,s*.53],[.89,.59,s*.52]],
      .023,0x343b46,'tissu');
    m.cylinder([.08,.563,1.15*s],[.25,1.51,1.0*s],.012,inox,'chrome');
    m.line([[.36,8.52,0],[.64,4.87,.08*s],[.85,.78,.08*s]],.006,s>0?toile:liston,'tissu');
  }
  if(housse) {
    // Une voile roulée de biais, les deux extrémités ligaturées.
    const s=i===3?-1:1;
    const at=x=>[x,.701,s*(.634+.112*x)];
    m.cylinder(at(-1.77),at(.98),.119,housse,'tissu',18);
    for(const x of [-1.6,-.68,.64,.78]) m.cylinder(at(x),at(x+.033),.125,toile,'tissu',18);
    m.line([at(.6),[.78,.833,s*.666],[.91,.735,s*.61],[.91,.54,s*.75]],.01,0x333e47,'tissu');
  }
  // Écoute lovée sur le trampoline, de l'autre côté de la housse.
  const spire=[];
  for(let k=0;k<88;k++) {
    const a=k*.41, r=.124+k*.00152;
    spire.push([-.49+Math.cos(a)*r,.547+.00036*k,(i===3?.34:-.34)+Math.sin(a)*r*.76]);
  }
  spire.push([-.33,.561,.018],[.4,.566,.01],[.85,.642,.03]);
  m.line(spire,.011,i%2?0xa73f36:0xd9d3ba,'tissu');
}

// Un plan d'assise mesuré aux deux coques, puis des patins indépendants
// posés sur le sol réel. Un safran à sec est toujours en position haute.
export function parcVoile(data) {
  return places.map(([x,z,cap,liston,chariot,housse],i)=>{
    const m=model();
    const cata=createCatamaran(false,liston);
    cata.updateMatrixWorld(true);
    cata.traverse(o=>{
      if(!o.isMesh)return;
      const a=o.material;
      const type=a.metalness>.55?'chrome':a.roughness>.65?'tissu':a.roughness<.36?'body':'trim';
      m.add(o.geometry.clone().applyMatrix4(o.matrixWorld),a.color,type);
    });
    accastillage(m,i,housse,liston);
    const yaw=yawOf(cap), c=Math.cos(yaw), s=Math.sin(yaw);
    const h=(u,v)=>data.groundAt(x+u*c+v*s,z-u*s+v*c);
    const l=1.15, d=1.12;
    const a=h(-d,-l),b=h(-d,l),e=h(d,-l),f=h(d,l);
    const tangage=Math.atan((e+f-a-b)/(4*d)), roulis=Math.atan((a+e-b-f)/(4*l));
    const y=(a+b+e+f)*.25+(chariot?.252:.084);
    const rot=new T.Euler(roulis,yaw,tangage,'YXZ');
    function sol(u,v) {
      const o=V(u,0,v).applyEuler(rot);
      return (data.groundAt(x+o.x,z+o.z)-y-o.y)/Math.cos(tangage)/Math.cos(roulis);
    }
    const inox=0x939fa1, gomme=0x22262b;
    for(const v of [-l,l]) for(const u of chariot?[-1.67]:[-1,.87]) {
      const bas=sol(u,v)-.028, haut=u<-1.5?.046:.02;
      m.box([u,(haut+bas)/2,v],[.31,haut-bas,.43],0x8e785b,'tissu',.012);
      m.box([u,haut-.002,v],[.255,.03,.365],gomme,'rubber',.012);
    }
    if(chariot) {
      const u=.32;
      m.cylinder([u,-.069,-1.47],[u,-.069,1.47],.032,inox,'chrome');
      for(const s of [-1,1]){
        const v=1.45*s;
        m.box([u,-.022,l*s],[.42,.09,.43],0x323336,'rubber',.033);
        const bas=sol(u,v);
        const cy=bas+.183;
        m.add(new T.TorusGeometry(.117,.073,10,20),0x33343a,'rubber',[u,cy,v]);
        m.cylinder([u,cy,v-.061],[u,cy,v+.061],.078,0xe6a24a,'trim',16);
        m.cylinder([u,-.069,1.34*s],[u,cy,1.537*s],.021,inox,'chrome');
        m.cylinder([u,-.069,.88*s],[2.67,.086,.084*s],.024,inox,'chrome');
      }
      m.cylinder([2.67,.085,-.2],[2.67,.085,.2],.03,gomme,'rubber');
    }
    const g=m.finish('catamaran-parc-'+(i+1));
    g.userData.obstacle=true;
    g.position.set(x,y,z);
    g.rotation.copy(rot);
    g.children.forEach(o=>{o.castShadow=o.receiveShadow=true;});
    return g;
  });
}
