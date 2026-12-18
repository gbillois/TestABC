// Berceaux en tube galvanisé. Le parc côté herbe reçoit des Optimist,
// le côté hangar des coques plus longues. Les patins de mousse portent
// le liston et les deux tableaux sont fermés, même vus en bout.
import {model,V} from './models.js';
import {parc} from './entree-voile.js';
import {versJeu} from './basevoile.js';

const acier=0x9ca5a5, capuchon=0x515c60;
function coque(b,niveau,longueur,index,grand) {
  const teinte=[0xe9ebe5,0xf5f2e8,0xf9f8f4,0xe6e8df][index%4];
  const liston=[0x213a5a,0x354256,0x626968,0x344962][index%4];
  const sens=index%3===0?-1:1,dec=.035*Math.cos(index*6.79);
  function p(t,s,h) {
    const l=2*t-1;
    const r=grand?.604*(1-.112*l-.363*l*l-.403*Math.pow(t,6)):.579*(1-.036*l-.08*l*l);
    const y=niveau+.076*(l*l-.449)+.031*t;
    return V(sens*(l*longueur*.5+.053*h*l)+dec,y+.366*h,
      r*s*(1-.147*h-.099*h**5)+.024*Math.sin(index*5.2));
  }
  for(const s of [-1,1]){
    b.grid((t,h)=>p(t,s,h),18,6,[0,0,s],teinte,'body');
    for(const h of [.006,.093])b.line(Array.from({length:19},(_,i)=>p(i/18,s,h)),h<.01?.019:.009,
      h<.01?liston:0xb0b6b4,'trim',6);
    b.grid((t,h)=>p((s+1)/2,t*2-1,h),2,6,[s*sens,0,0],teinte,'body');
    b.line([p((s+1)/2,-1,.006),p((s+1)/2,1,.006)],.019,liston,'trim',6);
    const fixation=p((s+1)/2,0,.62);
    b.box(fixation.toArray(),[.036,.069,.107],acier);
  }
  b.grid((t,u)=>{
    const s=2*u-1,q=p(t,s,1);
    q.y+=.051*(1-s*s);
    return q;
  },18,8,[0,1,0],teinte,'body');
  b.line(Array.from({length:13},(_,i)=>p(.15+.7*i/12,0,1).add(V(0,.048,0))),.02,0xd4d8cf,'body');
}

function support(data,[x,z],angle,stock,id,grand=false) {
  const b=model();
  const dx=Math.cos(angle),dz=Math.sin(angle);
  const sol=(u,v)=>data.groundAt(x+u*dx-v*dz,z+u*dz+v*dx);
  const y=sol(0,0),h=grand?2.54:1.946;
  const r=grand?1.124:.794,longueur=grand?3.43:2.31;
  for(const u of [-r,r]){
    for(const v of [-.727,.727]){
      const pied=sol(u,v)-y;
      b.box([u,pied+.018,v],[.184,.049,.169],capuchon);
      b.box([u,(h+pied)/2,v],[.046,h-pied,.046],acier);
      b.box([u,h+.006,v],[.051,.022,.051],capuchon);
    }
    for(let j=0;j<(grand?4:3);j++){
      const c=.278+j*.639;
      b.box([u,c,0],[.047,.048,1.488],acier);
      for(const v of [-.521,.521])b.box([u,c+.036,v],[.086,.034,.368],0x435562,'rubber');
      for(const v of [-.727,.727])b.box([u,c,v],[.058,.093,.058],0xc1c5bd);
    }
  }
  for(const v of [-.727,.727]){
    for(const c of [.094,h-.042])b.box([0,c,v],[2*r,.043,.041],acier);
    b.cylinder([r,.104,v],[r-.5,.671,v],.015,acier,'trim',6);
    for(const u of [-1,1])b.box([u*r,.117,v],[.078,.155,.078],0x535e5a);
  }
  for(let i=0;i<stock;i++)coque(b,.35+i*.639,longueur,i+id,grand);
  const g=b.finish('râtelier-'+id);
  g.position.set(x,y,z);
  g.rotation.y=-angle;
  // Les deux traverses latérales sont sous le seuil de marche et
  // au-dessus des épaules. Sans cette emprise, un cadre vide se traverse.
  g.updateMatrix();
  const largeur=stock ? longueur+.18 : 2*r+.184;
  data.contacts?.boite(g.matrix,[0,h/2,0],[largeur,h,1.623],g.name);
  g.userData.sansContact=true;
  g.userData.horsSol=true;
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  return g;
}

export function rangements(data,group) {
  group.add(support(data,versJeu(3.21,12.12),.656,3,4,true));
  group.add(support(data,versJeu(8.15,12.53),.639,3,5,true));
  for(let i=0;i<4;i++)group.add(support(data,parc(7.178+i*1.72,1.997),.234+.012*Math.sin(5*i),i<2?2:0,i));
}
