// Embarcations pilotables. Axe X vers l'étrave, Z vers tribord, y=0 à la flottaison.
import {normalesToile} from '../toile.js';
import * as T from 'three';
import {model,V} from '../models.js';
import {createOptimist,createCatamaran} from './bateaux.js';
import {loft, deg} from './outils.js';

const steel=0x94a1a1, ink=0x18202a, rubber=0x222629, white=0xefece0, sand=0xc6ba9b;
const pi=Math.PI, turn=pi*2, sin=Math.sin, cos=Math.cos;
const pow=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
const pt=(r,x,y,a)=>[x,y+r*sin(a),r*cos(a)];

// Flotteur continu en fer à cheval. Les bandes de ragage et la ligne de vie
// suivent les mêmes stations que les chambres, jusqu'au davier d'étrave.
export function inflatable(){
  const m=model();
  const bow=1.41, width=.847;
  function collar(u,a,off=0) {
    const s=2*u-1,d=Math.abs(s);
    const bend=Math.min(1,d/.289)*pi/2;
    const tail=Math.max(0,(d-.289)/.711);
    const x=bow+width*cos(bend)-tail*3.764;
    const z=Math.sign(s)*width*sin(bend);
    const curl=Math.max(0,(tail-.883)/.117);
    const r=(.264+.013*cos(d*pi))*(1-.89*curl**1.45)+off;
    const y=.171+.241*(1-Math.min(1,d/.63))**2+.064*curl;
    return V(x+r*cos(a)*cos(bend),y+r*sin(a),z+r*cos(a)*sin(bend)*Math.sign(s));
  }
  m.grid((u,v)=>collar(u,v*turn),132,33,[0,-1,0],0xc9c9bf,'rubber');
  for(const [a,w,c] of [[.06,.143,ink],[.258,.035,0x596068],[-.149,.028,0x8c2821],[1.17,.029,0x939287]])
    m.grid((u,v)=>collar(u,a+(v-.5)*2*w,.0046),108,4,[1,0,0],c,'rubber');
  // Bandes soudées, valves, poignées et filières.
  for(const s of [-1,1]){
    for (const t of [.125,.316,.48,.705,.865]){
      const u=.5+s*t*.5;
      m.grid((i,v)=>collar(u+.0032*(i-.5),v*turn,.002),2,21,[0,1,0],0xa7a99f,'rubber');
      const p=collar(u+.016,1.81);
      m.cylinder(p,p.clone().add(V(0,.026,0)),.033,rubber,'rubber',18);
    }
    const rope=[];
    for (let j=0;j<=7;j++){
      const u=.5+s*(.063+.117*j)/2;
      const p=collar(u,.989,.005);
      const a=pi*.5*(1-Math.min(1,Math.abs(2*u-1)/.289))*s;
      m.box(p.toArray(),[.129,.052,.096],rubber,'rubber',.022,[-s*.52,a,0]);
      rope.push([p.x,p.y+.038,p.z]);
      if(j!==7){
        const q=collar(u+s*.02925,.847,.069);
        rope.push([q.x,q.y-.069,q.z]);
      }
    }
    m.line(rope,.012,ink,'rubber',7);
    for(const x of [-1.368,-.548,.633,1.224]){
      m.box([x,.427,s*.838],[.335,.019,.113],rubber,'rubber',.009);
      m.line([[x-.121,.427,s*.84],[x-.098,.471,s*.842],[x+.094,.47,s*.842],[x+.124,.427,s*.84]],.018,ink,'rubber',8);
    }
  }
  // Carène rigide en V, pont antidérapant et bancs.
  m.grid((u,v)=>{
    const x=-1.928+4.177*u,t=2*v-1, r=Math.sqrt(1-u**6);
    return V(x,-.25+.51*u**5+.36*Math.abs(t)**1.39*r,.896*r*t);
  },46,28,[0,-1,0],0xddddda,'body');
  m.box([-.105,.083,0],[3.673,.132,1.34],0xc4c6bc,'body',.041);
  m.box([-1.89,.054,0],[.091,.649,1.443],white,'body',.04);
  for(let i=-6;i<=6;i++)
    m.box([-.072,.149,i*.089],[3.564,.011,.078],sand,'rubber',.005);
  for(const x of [-1.247,1.321]){
    m.box([x,.253,0],[.694,.304,1.168],white,'body',.068);
    m.box([x,.449,0],[.832,.156,1.202],0x96948a,'trim',.073);
    for(let i=-2;i<=2;i++)m.box([x,.527,.203*i],[.572,.004,.006],0x686865,'rubber');
  }
  m.box([-1.611,.604,0],[.135,.425,1.204],0x99978c,'trim',.064,[0,0,.229]);
  m.line([[-1.71,.221,-.626],[-1.69,.795,-.616],[-1.68,.884,-.47],[-1.68,.884,.47],
    [-1.69,.795,.616],[-1.71,.221,.626]],.024,steel,'chrome',8);
  m.box([.269,.52,0],[.648,.799,.823],0xf4f3e8,'body',.089);
  m.box([.072,.928,0],[.314,.117,.711],0x343b3c,'trim',.034,[0,0,.34]);
  m.line([[.38,.817,-.405],[.154,1.326,-.354],[.132,1.371,-.239],[.132,1.371,.239],
    [.154,1.326,.354],[.38,.817,.405]],.016,steel,'chrome',9);
  const visor=new T.Mesh(loft((u,v)=>V(.393-.25*v+.071*sin(pi*u),.88+.46*v,(u-.5)*(.827-.142*v)),26,8,[.5,.5,V(1,0,0)]),
    new T.MeshStandardMaterial({color:0x9ec5cd,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide,roughness:.18}));
  for(const [z,r] of [[-.225,.057],[-.107,.046],[.007,.043]]){
    const from=[-.015,.976,z];
    m.cylinder(from,[-.095,1.023,z],r,steel,'chrome',20);
    m.cylinder([-.094,1.023,z],[-.099,1.026,z],r*.874,ink,'lens',20);
    m.cylinder([-.101,1.028,z],[-.104,1.038,z+r*.56],.0025,0xf25631,'trim',6);
  }
  const helm=model();
  helm.add(new T.TorusGeometry(.164,.019,10,40),ink,'rubber',[0,0,0],[0,pi/2,0]);
  for(let j=0;j<3;j++)helm.cylinder([0,0,0],pt(.16,0,0,.2+turn*j/3),.011,steel,'chrome',10);
  helm.cylinder([-.036,0,0],[.052,0,0],.047,ink,'trim');
  m.cylinder([-.059,.874,-.108],[-.234,.916,-.108],.038,steel,'chrome');
  const wheel=helm.finish('volant');wheel.position.set(-.247,.922,-.108);wheel.rotation.z=-.249;
  m.box([-.071,.831,.327],[.216,.179,.137],ink,'trim',.041);
  const lever=model();
  lever.cylinder([0,0,0],[-.051,.216,0],.014,steel,'chrome');
  lever.box([-.051,.217,0],[.079,.054,.084],0xc43924,'trim',.026);
  const control=lever.finish('Gaz');control.position.set(-.101,.854,.327);
  for(let j=0;j<4;j++)m.box([-.061,.857,.024+j*.054],[.023,.043,.039],j===2?0xb0442f:ink,'rubber');
  const motor=model();
  motor.box([-.231,.488,0],[.592,.586,.466],0x222933,'body',.145);
  motor.box([-.233,.376,0],[.601,.032,.47],0x9a3727,'body',.014);
  motor.box([-.19,-.026,0],[.218,.624,.153],0x36393c,'body',.063);
  motor.box([-.22,-.23,0],[.411,.033,.29],0x282c2e,'body',.008);
  motor.cylinder([-.056,-.306,0],[-.492,-.306,0],.074,ink,'body',14);
  for(const side of [-1,1]){
    for(let i=0;i<5;i++)motor.box([-.387,.46+i*.033,.234*side],[.102,.015,.013],0x111514,'rubber');
    motor.box([-.191,.583,.235*side],[.201,.035,.009],0xc3cfce,'trim');
    m.line([[-1.695,.207,.421*side],[-1.805,.447,.295*side],[-2.08,.363,.149*side]],.016,ink,'rubber',8);
  }
  const engine=motor.finish('hors-bord');engine.position.set(-1.921,0,0);
  const screw=model();
  for(let j=0;j<3;j++){
    const a=turn*j/3;
    screw.box([0,.076*cos(a),.076*sin(a)],[.016,.138,.08],steel,'chrome',.007,[a,.43,0]);
  }
  const prop=screw.finish('hélice');prop.position.set(-.438,-.306,0);engine.add(prop);
  const group=m.finish('semi-rigide');
  group.add(visor,wheel,engine,control);
  const prises=group.userData.volant=[V(),V()];
  function pose(s,dt){
    wheel.rotation.x=s.rudder*.84;
    for(let i=0;i<2;i++) prises[i].set(0,.064,i?.151:-.151).applyQuaternion(wheel.quaternion).add(wheel.position);
    control.rotation.z=-s.throttle*.21;
    engine.rotation.y=-s.rudder*.52;
    prop.rotation.x=(prop.rotation.x-dt*(2+s.u*4))%turn;
  }
  return {group,pose};
}

// Kayak de randonnée ponté : deux pointes fines, hiloire ovale, élastiques,
// lignes de vie et deux pales cuillères décalées autour du manche.
export function kayak(){
  const m=model(), half=2.037;
  const radius=t=>.319*Math.pow(Math.max(.00002,1-Math.abs(t)**1.71),.841);
  const deck=t=>.203-.066*t*t+.169*Math.abs(t)**5;
  const section=(t,a)=>{
    const b=radius(t),v=sin(a),z=b*pow(cos(a),.83);
    return V(t*half,deck(t)-(.11+.07*Math.abs(t))*(1-v)+.077*t**6,z);
  };
  m.grid((u,v)=>section(2*u-1,pi+pi*v),68,21,[0,-1,0],0xefeee1,'body');
  // Deux demi-ponts évidés autour de l'assise.
  for(const s of [-1,1]){
    m.grid((u,v)=>{
      const t=2*u-1,edge=Math.max(0,1-((t+.063)/.258)**2);
      const q=section(t,pi*.5*v);
      const f=1-.81*Math.sqrt(edge);
      const a=section(t,Math.asin(Math.sin(v*pi*.5*Math.max(.123,f))));
      return V(q.x,a.y,s*a.z);
    },108,14,[0,1,0],0xec861a,'body');
    m.line(Array.from({length:34},(_,i)=>{const a=section(i/16.5-1,0);a.z*=s;return a;}),.009,rubber,'rubber',6);
    const lines=[];
    for(let i=0;i<16;i++){
      const t=-.933+i*.124, p=section(t,.86);p.z*=s;lines.push(p);
      if(i%2===0)m.box(p.toArray(),[.055,.019,.057],rubber,'rubber',.008);
    }
    m.line(lines,.0045,white,'rubber');
  }
  const rim=Array.from({length:68},(_,i)=>V(-.129+.542*cos(turn*i/68),.236+.019*cos(turn*i/68),.233*sin(turn*i/68)));
  m.line(rim,.018,ink,'rubber',8,true);
  m.add(new T.CylinderGeometry(1,1,.21,48).scale(.54,1,.234),ink,'rubber',[-.129,.126,0]);
  m.box([-.439,.294,0],[.114,.204,.419],0x393e3d,'trim',.042,[0,0,.39]);
  for(const x of [1.01,-1.21]){
    m.cylinder([x,.162,0],[x,.211,0],.119,ink,'rubber',32);
    m.cylinder([x,.211,0],[x,.218,0],.092,0x343a3c,'trim',32);
    for(let j=-1;j<2;j++){
      const xx=x+.165*j;
      const z=radius(xx/half)*.81;
      m.line([[xx,.15,-z],[xx+.058,.213,0],[xx+.104,.157,z]],.004,ink,'rubber');
    }
  }
  const paddle=model();
  paddle.cylinder([0,0,-.933],[0,0,.933],.015,0x252728,'trim',14);
  for(const sign of [-1,1]){
    paddle.cylinder([0,0,sign*.627],[0,0,sign*.641],.033,rubber,'rubber',16);
    paddle.grid((u,v)=>{
      const y=(v-.5)*(.036+.154*Math.pow(Math.max(0,sin(u*pi)),.54));
      return V(.033*sin(pi*u)*sin(pi*v)+.067*y*sign,y+.038*u,sign*(.698+.462*u));
    },26,12,[1,0,0],0xe8c151,'body');
    paddle.cylinder([0,0,sign*.367],[0,0,sign*.507],.017,0x454947,'rubber');
  }
  const blade=paddle.finish('pagaie');blade.position.set(.17,.273,0);
  const group=m.finish('kayak');
  group.add(blade);
  const tip=V(),grips=[V(),V()];
  function pose(s) {
    const a=s.phase,k=s.stroke;
    const dip=sin(a),reach=cos(a);
    blade.position.set(.164+.168*k*reach*dip,.278+k*(.254-.069*dip*dip),.154*k*dip);
    blade.rotation.set(k*.627*dip,k*.59*reach,.246*dip*k,'YXZ');
    for(let i=0;i<2;i++)grips[i].set(0,0,i===0?-.406:.406).applyQuaternion(blade.quaternion).add(blade.position);
    s.paddleGrips=grips;s.paddleRotation=blade.quaternion;
    s.bladeSide=dip<0?-1:1;
    tip.set(.011,.033,1.139*s.bladeSide).applyQuaternion(blade.quaternion).add(blade.position);
    s.bladeX=tip.x;s.bladeZ=tip.z;
    s.bladeWet=k*T.MathUtils.smoothstep(-tip.y+.052,-.026,.146);
  }
  return {group,pose};
}

// Les coutures, les renforts et les lés colorés restent dans les UV du tissu.
// Le guindant reste fixé au mât, le creux se déplace avec le vent apparent.
function sailCloth(kind,base,span,top,dy,foot,gaff=0,teinte=null) {
  const cat=kind==='dart', jib=kind==='foc';
  const c=document.createElement('canvas');
  c.width=512;c.height=1024;
  const g=c.getContext('2d');
  // (teinte : voile colorée des Optimist de l'école, bleu ciel ou blanche ; photo du départ du cours)
  g.fillStyle=teinte||(cat?'#eeeade':'#f1f0e2');g.fillRect(0,0,512,1024);
  if(cat){
    for(const [y,h,color] of [[56,111,'#24577b'],[172,53,'#2191a7'],[244,18,'#d69128'],[758,108,'#126580'],[872,71,'#16405a']]){
      g.fillStyle=color;g.fillRect(0,y,512,h);
    }
  }
  g.lineWidth=2;g.strokeStyle='rgba(68,56,48,.25)';
  for(let j=0;j<10;j++){
    const y=114*j;
    g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(245,y+19,512,y-28);g.stroke();
    if(cat&&j%2===1){
      g.fillStyle='rgba(255,255,255,.44)';g.fillRect(0,y-3,512,8);
    }
  }
  g.strokeStyle='#b8b2a1';g.lineWidth=8;g.strokeRect(0,0,512,1024);
  for(const x of [0,512]){
    g.fillStyle='rgba(100,91,67,.25)';
    g.beginPath();g.moveTo(x,1024);g.lineTo(x,932);g.lineTo(x===0?135:401,1024);g.fill();
  }
  if(!jib){
    g.fillStyle='#213950';
    g.textAlign='center';g.font='600 64px Helvetica, sans-serif';
    g.fillText(cat?'DART 16':'FRA',236,382);
    g.font='500 93px Helvetica, sans-serif';g.fillText(cat?'276':'148',233,502);
  }
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  const nu=17,nv=26,geo=loft((u,v)=>V(-u,v,0),nu,nv,null,true);
  const mat=new T.MeshStandardMaterial({map:texture,side:T.DoubleSide,roughness:.88,emissive:0x151713});
  const mesh=new T.Mesh(geo,mat);mesh.position.copy(base);mesh.name=jib?'foc':'grand-voile';
  geo.boundingSphere=new T.Sphere(V(0,dy*.5,0),Math.max(span,dy));
  const pos=geo.attributes.position;
  pos.setUsage(T.DynamicDrawUsage);
  geo.attributes.normal.setUsage(T.DynamicDrawUsage);
  // Le patron est immuable. Seuls changent le vrillage de chaque
  // laize, la pression et la phase du faseyement.
  const tissu=new Float64Array(pos.count*4);
  for(let j=0,k=0;j<=nv;j++){
    const v=j/nv,chord=mixSpan(v);
    for(let i=0;i<=nu;i++,k++){
      const u=i/nu,angle=17*v+3*u;
      tissu[4*k]=u*chord;
      tissu[4*k+1]=chord*sin(pi*u**.86)*(.67+.33*sin(v*pi));
      tissu[4*k+2]=.065*u*u*sin(angle);
      tissu[4*k+3]=.065*u*u*cos(angle);
      pos.setY(k,dy*v+u*(foot*(1-v)+gaff*v));
    }
  }
  function pose(s,time){
    const open=s.boomAngle*deg*(jib?.715:1);
    const twist=.036+.12*open;
    const pressure=Math.min(1,s.aws*.38)*(1-s.luff);
    const bombement=s.side*(.015+.108*pressure);
    const fc=s.luff*cos(12*time),fs=s.luff*sin(12*time);
    const p=pos.array;
    for(let j=0,k=0;j<=nv;j++){
      const v=j/nv, beta=(open+twist*v*v)*s.side;
      const ct=cos(beta),st=sin(beta);
      for(let i=0;i<=nu;i++,k++){
        const q=tissu[4*k];
        p[3*k]=top*v-q*ct;
        p[3*k+2]=q*st+bombement*tissu[4*k+1]+fc*tissu[4*k+2]-fs*tissu[4*k+3];
      }
    }
    pos.needsUpdate=true;normalesToile(geo);
  }
  function mixSpan(v){return span*(1-v)+(.027+(cat?.16:jib?0:1.291))*v+.126*sin(pi*v);}
  return {mesh,pose};
}

export function sailingDinghy(kind,teinte=null){
  const dart=kind==='dart';
  const group=dart?createCatamaran(true):createOptimist();
  const base=dart?V(.855,1.19,0):V(.742,.813,0);
  const top=dart?V(.34,8.637,0):V(.742,2.77,0);
  const width=dart?2.846:1.702;
  const main=sailCloth(kind,base,width,top.x-base.x,top.y-base.y,dart?-.146:.076,dart?0:.594,teinte);
  group.add(main.mesh);
  const jib=dart?sailCloth('foc',V(2.2,1.02,0),1.743,-1.793,6.652,.303):null;
  if(jib)group.add(jib.mesh);
  const alu=model();
  const tillers=[];
  if(!dart){
    alu.cylinder([.742,.028,0],top,.026,steel,'chrome',10);
    alu.box([0,-.153,0],[.243,.74,.024],0xdac39d,'trim',.011);
    const rudder=model();
    rudder.box([0,-.295,0],[.223,.754,.045],0xc6aa76,'trim',.022);
    rudder.cylinder([0,.021,0],[.913,.155,0],.024,0x743c1b,'body');
    const fin=rudder.finish('safran');
    fin.position.set(-1.233,.276,0);
    group.add(fin);
    const sprit=model();
    sprit.cylinder([0,.211,0],[-1.319,top.y-base.y+.592,0],.0145,steel,'chrome');
    const spar=sprit.finish('livarde');spar.name='livarde';spar.position.copy(base);
    group.add(spar);tillers.push(spar);
  }
  const boom=model();
  boom.cylinder([0,-.019,0],[-width,dart?-.158:.054,0],dart?.028:.018,steel,'chrome');
  const foot=boom.finish('bôme');foot.position.copy(base);group.add(foot);
  group.add(alu.finish('gréement'));
  const fins=[];
  group.traverse(o=>{if(o.name==='safran')fins.push(o);});
  const sheetMesh=new T.Mesh(new T.CylinderGeometry(.006,.006,1,6),new T.MeshStandardMaterial({color:0x4c6069}));
  group.add(sheetMesh);
  const stick=new T.Mesh(new T.CylinderGeometry(.011,.011,1,7),new T.MeshStandardMaterial({color:ink,roughness:.48}));
  const grab=new T.Mesh(new T.SphereGeometry(.023,12,8),stick.material);
  group.add(stick,grab);
  const lower=V(dart?-1.49:-.58,dart?.613:.26,0), vec=V(),up=V(0,1,0);
  let t=0;
  function pose(s,dt) {
    t+=dt;
    main.pose(s,t);if(jib)jib.pose(s,t+.27);
    foot.rotation.y=s.side*s.boomAngle*deg;
    for(const p of tillers)p.rotation.y=foot.rotation.y+.08*s.side;
    for(const p of fins)p.rotation.y=s.rudder*.558;
    const axle=dart?V(-1.97,.632,0):V(-1.233+.913*cos(s.rudder*.558),.43,-.913*sin(s.rudder*.558));
    s.grip=dart?[-1.137,.94,-s.side*.709]:[-.618,.751,-s.side*.165];
    grab.position.fromArray(s.grip);
    vec.subVectors(grab.position,axle);
    stick.position.copy(axle).addScaledVector(vec,.5);
    stick.scale.y=vec.length();
    stick.quaternion.setFromUnitVectors(up,vec.normalize());
    vec.set(-width*.94,dart?-.14:.043,0).applyQuaternion(foot.quaternion).add(base).sub(lower);
    sheetMesh.position.copy(lower).addScaledVector(vec,.5);
    sheetMesh.scale.y=vec.length();
    sheetMesh.quaternion.setFromUnitVectors(up,vec.normalize());
  }
  return {group,pose};
}
