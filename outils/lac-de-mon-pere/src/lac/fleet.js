// La flotte reste physiquement amarrée au ponton. Toutes les coques ont le
// même repère. Seule l'embarcation choisie est libérée et reçoit les commandes.
import * as T from 'three';
import {createCrew} from './equipage.js';
import {createBoat} from './boat.js';
import {sailDrive} from './sailing.js';
import {inflatable,kayak,sailingDinghy} from './props/navigation.js';
import {CANOT_VERT,CANOT_ROUGE,createPedalo,createDinghy} from './props/bateaux.js';
import {deg,fwdOf,yawOf} from './props/outils.js';
import {pier,south,deckAt,pierDistance,plage,amarrePlage,passagersPlage} from './dock.js';
import {model} from './models.js';
import {LOUISETTE} from './props.js';

export const PAS_DEBARQUEMENT=4.6;
export const vessels=[
  {id:'caravelle',name:'Caravelle',type:'voile',slot:3.1,length:4.6,beam:1.8,seat:1.12,y:0},
  {id:'dart',name:'Dart 16',type:'voile',slot:7.84,length:5.1,beam:2.72,seat:1.29,y:-.171},
  {id:'optimist',name:'Optimist',type:'voile',slot:11.86,length:2.31,beam:1.13,seat:.949,y:-.091},
  {id:'kayak',name:'Kayak',type:'pagaie',slot:14.86,length:4.08,beam:.66,seat:.886,y:-.052},
  {id:'zodiac',name:'Zodiac',type:'moteur',slot:18.46,length:4.93,beam:2.21,seat:1.277,y:0},
  {id:'pedales',name:'Pédalo',type:'pédales',slot:22.49,length:2.88,beam:1.58,seat:1.19,y:-.12},
  {id:'barque',name:'Canot rouge',type:'moteur',south:true,length:CANOT_ROUGE.L,beam:2*CANOT_ROUGE.B,seat:1.04,y:-.057},
  // La Louisette se prend sur la grève. L'identifiant historique du
  // pédalo est conservé pour les anciens favoris et les miniatures.
  {id:'lou',name:'Louisette',type:'moteur',like:'barque',electric:true,limit:1.9,length:CANOT_VERT.L,beam:2*CANOT_VERT.B,seat:.9,y:-.05,
    shore:{prop:'Louisette',x:LOUISETTE.x,z:LOUISETTE.z,view:'louisette'}},
  {id:'pedalo-greve',name:'Pédalo',type:'pédales',like:'pedales',limit:1.45,length:2.88,beam:1.58,seat:1.19,y:-.12,
    plage:true},
];
const clamp=T.MathUtils.clamp;
const damp=(x,y,r,dt)=>T.MathUtils.damp(x,y,r,dt);
const wrap=a=>((a+540)%360+360)%360-180;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);

function smallCraft(id){
  if(id==='kayak')return kayak();
  if(id==='zodiac')return inflatable();
  if(id==='pedales')return {group:createPedalo({hull:0xf2eee6,hood:0x9f2737,number:12,pilot:true})};
  if(id==='barque')return {group:createDinghy({...CANOT_ROUGE,color:0xc4161e,inner:0xa81a20,motor:true,plank:true,hump:false})};
  if(id==='lou')return {group:createDinghy({name:true,motor:true})};
  if(id==='pedalo-greve')return {group:createPedalo({hull:0xf2f1ec,hood:0xc8202c,number:1,flag:true,pilot:true})};
  return sailingDinghy(id);
}

function powerDrive(water,spec) {
  const motor=spec.type==='moteur', paddle=spec.type==='pagaie';
  const limit=spec.limit??(spec.id==='zodiac'?12.4:motor?5.39:paddle?3.46:2.19);
  const s={};
  function reset(x,z,heading,u=0){
    Object.assign(s,{x,z,u,v:0,heading,heel:0,pitch:0,y:0,phase:0,cadence:0,stroke:0,rudder:0,
      throttle:0,r:0,bladeWet:0,bladeSide:1,planing:0,reverse:false,auto:false});
  }
  function update(dt,input) {
    const drive=input?.forward||0;
    s.rudder=damp(s.rudder,input?.rudder||0,5.6,dt);
    const speed=Math.abs(s.u);
    const load=drive<0&&s.u>.34 || drive>0&&s.u<-.34;
    s.throttle=damp(s.throttle,drive,load?7:motor?2.36:4.7,dt);
    // Temps mort entre deux coups de pagaie, puis poussée quand la pale est immergée.
    s.stroke=damp(s.stroke,Math.abs(drive),drive?8:3.41,dt);
    s.cadence=s.throttle*(paddle?4.71:5.47);
    s.phase=(s.phase+dt*s.cadence)%(Math.PI*2);
    const acceleration=motor?limit*.472:paddle?2.91:1.85;
    const power=paddle?.12+1.76*Math.sin(s.phase)**2:1;
    const drag=acceleration/(limit*limit);
    const brake=load?2.1:drive?0:motor?.54:.16;
    s.u+=dt*(s.throttle*power*acceleration*(s.throttle<0?.65:1)-s.u*(speed*drag+brake));
    s.u=clamp(s.u,-limit*.37,limit*1.04);
    if(!input)s.u=0;
    if(!drive&&Math.abs(s.u)<.008)s.u=0;
    // Le moteur vire par la poussée du hors-bord. La pagaie permet de pivoter
    // à l'arrêt. En marche arrière l'effet de barre s'inverse.
    const helm=motor?(.293+.585*Math.min(1,speed/3.2)):paddle?1.31:.664;
    const movingBack=s.u<-.08&&!paddle;
    const yaw=helm*s.rudder*(movingBack?-1:1);
    s.r=damp(s.r,input?yaw:0,motor?3.69:5.71,dt);
    const heading=(s.heading+s.r*dt/deg+360)%360;
    const course=(heading*deg)-s.r*Math.min(.22,speed*.024);
    const x=s.x+Math.sin(course)*s.u*dt,z=s.z-Math.cos(course)*s.u*dt;
    if(!input?.clear||input.clear(x,z,heading)){
      s.x=x; s.z=z; s.heading=heading;
    }else{
      s.u*=.08;
      if(input.clear(s.x,s.z,heading))s.heading=heading;
    }
    const [fx,fz]=fwdOf(s.heading);
    const d=spec.length*.377;
    const waterHeight=(u,v)=>water.heightAt(s.x+fx*u-fz*v,s.z+fz*u+fx*v);
    const slope=(waterHeight(d,0)-waterHeight(-d,0))/(2*d);
    const roll=(waterHeight(0,-.441)-waterHeight(0,.441))/.882;
    const planing=motor?T.MathUtils.smoothstep(s.u,1.7,8.6):0;
    const rise=planing*.126;
    const trim=motor?.098*Math.sin(Math.PI*planing)+.031*planing+.027*(s.throttle-s.u/limit):0;
    s.planing=planing;
    s.y=damp(s.y,waterHeight(0,0)+rise,motor?6.14:9.32,dt);
    s.pitch=damp(s.pitch,clamp(slope,-.28,.28)+trim,5.34,dt);
    s.heel=damp(s.heel,clamp(roll,-.174,.174)+s.r*s.u*(motor?.015:.038)
      +(paddle?.091*s.stroke*Math.sin(s.phase):0),4.8,dt);
  }
  return {state:s,reset,update};
}

export function craft(data,water,spec,teinte=null) {
  if(spec.id==='caravelle')return createBoat(data,water);
  const mesh=teinte&&spec.type==='voile'?sailingDinghy(spec.id,teinte):smallCraft(spec.id);
  const drive=spec.type==='voile'?sailDrive(data,water,spec.id):powerDrive(water,spec);
  const group=new T.Group();
  group.add(mesh.group);
  // Après le dessin du plancher et de l'équipage, avant l'eau et les
  // embruns. Les canots ouverts fournissent leur propre contour 3D.
  if(spec.type!=='voile'||spec.id==='optimist'){
    const contour=mesh.group.userData.masqueEau;
    const mask=new T.Mesh(contour??new T.CircleGeometry(.5,40),new T.MeshBasicMaterial({colorWrite:false,transparent:true,depthWrite:true}));
    if(!contour){
      mask.rotation.x=-Math.PI/2;
      mask.scale.set(spec.length*.84,spec.beam*.8,1);
      mask.position.set(spec.id==='optimist'?-.05:0,-spec.y+.025,0);
    }
    mask.renderOrder=-1;
    mask.name='masque-eau';
    mesh.group.add(mask);
  }
  const s=drive.state;
  const eyePos=new T.Vector3();
  function update(dt,input){
    drive.update(dt,input);
    presenter(dt);
  }
  function presenter(dt){
    group.position.set(s.x,s.y,s.z);group.rotation.y=yawOf(s.heading);
    mesh.group.position.y=spec.y;
    mesh.group.rotation.set(s.heel,0,s.pitch,'XZY');
    mesh.pose?.(s,dt);
    mesh.group.userData.spin?.(s.phase,s.rudder);
    mesh.group.userData.vent?.(dt,water.state,group.rotation.y,s.u);
  }
  function eye(camera,look){
    const sail=spec.type==='voile';
    const kind=spec.like||spec.id;
    eyePos.set(kind==='kayak'?-.36:kind==='pedales'?-.249:-spec.length*.268,
      spec.seat-spec.y,sail?-s.side*spec.beam*.296:kind==='pedales'?-.274:kind==='zodiac'?-.119:0);
    mesh.group.localToWorld(eyePos);
    camera.position.copy(eyePos);
    camera.rotation.set((look.pitch*deg+s.pitch*.49),-(s.heading+look.heading)*deg,-s.heel*.56,'YXZ');
  }
  return {group,deck:mesh.group,state:s,launch:drive.reset,update,eye,avancer:drive.update,presenter};
}

export function createFleet(data,water) {
  const group=new T.Group();
  group.name='flotte';
  let showCrew=false;
  let voyage=0,active=null,elapsed=0,blocking=false,followYaw=0,orbitTime=0;
  let previousLook=0,previousPitch=0;
  // Grève : la place de l'objet posé et le point de mise à l'eau, dans l'axe du regard de la photo (cap 110), là où il y a
  // au moins 45 cm d'eau.
  const [gx,gz]=fwdOf(110);
  function launchPoint(sh){
    for(let d=1;d<30;d+=.25){const x=sh.x+gx*d,z=sh.z+gz*d;if(data.heightAt(x,z)<-.45)return {x:x+gx*1.2,z:z+gz*1.2};}
    return {x:sh.x+gx*8,z:sh.z+gz*8};
  }
  const entries=vessels.map(spec=>{
    const sh=spec.shore;
    const loc=sh?launchPoint(sh):spec.plage?plage.at(amarrePlage.a,amarrePlage.b):spec.south?south.at(6.72,4.83):pier.at(spec.slot,-1.47-spec.length*.5);
    const heading=sh?110:spec.plage?plage.heading+90:spec.south?108:pier.heading-90;
    const boat=craft(data,water,spec);
    boat.group.name=spec.name;
    Object.assign(boat.state,{id:spec.id,type:spec.type,length:spec.length,beam:spec.beam,electric:!!spec.electric,kind:spec.like||spec.id});
    boat.launch(loc.x,loc.z,heading);boat.update(0);
    const rope=model();
    if(spec.plage){
      for(const signe of [-1,1]){
        const a=plage.at(amarrePlage.a+signe*.92,.617);
        const b=plage.at(amarrePlage.a+signe*.45,amarrePlage.b-1.347);
        rope.line([[a.x,.621,a.z],[(a.x+b.x)*.5,.46,(a.z+b.z)*.5],[b.x,.504,b.z]],.012,0xaf996e,'rubber');
      }
    }else if(spec.slot!=null){
      for(const side of [-1,1]){
        const a=pier.at(spec.slot+side*(spec.beam*.44+.361),-.88);
        const b=pier.at(spec.slot+side*spec.beam*.271,-1.58);
        rope.line([[a.x,.383,a.z],[(a.x+b.x)*.5,.226,(a.z+b.z)*.5],[b.x,.374,b.z]],.013,0xb7af8e,'rubber');
      }
    }
    const lines=rope.finish('amarres');
    group.add(boat.group,lines);
    // (bateaux de la grève : caché tant qu'on n'y monte pas, et sans ombre — elle se voyait sur l'eau, devant la Louisette)
    if(sh){boat.group.visible=false;boat.group.traverse(o=>{if(o.isMesh)o.castShadow=false;});}
    return {spec,boat,loc,heading,lines,shore:sh};
  });
  const base=entries[0];
  const crew=createCrew({joueur:true});
  group.add(crew.root);crew.hide();
  const local=(x,z)=>Math.hypot(x-pier.x,z-pier.z)<52;
  function moor(){
    if(!active)return;
    const {boat,loc,heading,lines}=active, p=active.parked;
    // (débarqué ailleurs qu'à sa place : le bateau reste amarré là où on l'a laissé, au ponton ou sur la rive)
    if(p)boat.launch(p.x,p.z,p.heading);else boat.launch(loc.x,loc.z,heading);
    boat.update(0);
    crew.hide();
    if(active.shore&&!p){boat.group.visible=false;api.onShore?.(active.shore.prop,true);}
    lines.visible=!p;active=null;blocking=false;
  }
  // DÉBARQUER (interface simple) : on descend là où l'on est, près d'un ponton (ou n'importe où sur la rive avec la
  // Louisette) ; le bateau y reste, et MONTER À BORD le reprend au même endroit.
  function disembarkHere(reprise){
    if(!active)return;
    const s=active.boat.state;
    active.parked={x:s.x,z:s.z,heading:s.heading,reprise};
    moor();
  }
  function rappeler(id){
    const e=entries.find(e=>e.spec.id===id);
    if(!e?.parked?.reprise?.nage)return;
    e.parked=null;
    e.boat.launch(e.loc.x,e.loc.z,e.heading);
    e.boat.update(0);
    e.lines.visible=true;
  }
  function enter(id,x,z,heading) {
    moor();
    voyage++;
    const next=entries.find(e=>e.spec.id===id)||base;
    elapsed=0; active=next;next.lines.visible=false;next.boat.group.visible=true;
    if(next.shore)api.onShore?.(next.shore.prop,false);
    const p=next.parked;
    const here=p??(x==null?next.loc:{x,z});
    followYaw=p?p.heading:heading??next.heading;
    previousLook=0;previousPitch=-6;orbitTime=0;
    next.boat.launch(here.x,here.z,followYaw,x==null&&!p?1.48:0);
    next.parked=null;
    crew.mount(next.boat.deck,next.boat.state);
  }
  // Contrôle la proue, le milieu et le tableau, sur la largeur de la coque.
  function clear(x,z,heading) {
    const {length,beam}=active.spec;
    const [fx,fz]=fwdOf(heading);
    const near=local(x,z);
    for(const a of [-.424,0,.434]){
      const u=x+fx*length*a,v=z+fz*length*a;
      if(deckAt(u,v,beam*.35)!=null || data.groundAt(u,v)>-.19)return false;
      for(const sign of [-1,1]){
        const d=beam*(a===0?.391:.247)*sign;
        if(data.groundAt(u-fz*d,v+fx*d)>-.134)return false;
      }
      if(near){
        const [along,across]=pier.local(u,v);
        for(const other of entries) {
          if(other===active||other.parked||other.spec.slot==null)continue;
          if(Math.abs(along-other.spec.slot)<.42*(beam+other.spec.beam)
            && across< -1.38 && across> -1.5-other.spec.length)return false;
        }
      }
    }
    return true;
  }
  function update(dt,input,view) {
    for(const e of entries){
      if(e===active||e.shore&&!e.parked)continue;
      if(view){
        const d=distance(e.parked??e.loc,view);
        e.boat.group.visible=d<480;
        e.lines.visible=!e.parked&&d<480;
        if(d>160)continue;
      }
      e.boat.update(dt);
    }
    if(!active||!input)return;
    elapsed+=dt;
    blocking=false;
    const drive={...input,clear(x,z,h){
      // les autres bateaux (voisins.js) sont des obstacles : pas de traversée
      const others=api.obstacles?.()||[];
      const hit=others.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+active.spec.beam*.6);
      const valid=!hit&&clear(x,z,h);
      if(!valid)blocking=true;
      return valid;
    }};
    // Assistance d'évitement (comme Sierra Water) : sondes à 6, 11 et 16 m devant, à ±35° ; s'il n'y a plus assez d'eau
    // ou qu'un bateau est devant, la barre tourne vers le côté le plus libre et l'on ralentit. Pas près du ponton, de la
    // base de voile ni de la grève d'où l'on est parti (pour pouvoir accoster).
    {
      const s0=active.boat.state, near=pierDistance(s0.x,s0.z)<45||distance(s0,plage)<32||Math.hypot(s0.x+679,s0.z+339)<75||(active.shore&&Math.hypot(s0.x-active.shore.x,s0.z-active.shore.z)<22);
      if(!near){
        const others=api.obstacles?.()||[];
        const libre=(ang,d)=>{
          const [fx,fz]=fwdOf(s0.heading+ang), x=s0.x+fx*d, z=s0.z+fz*d;
          let v=Math.min(1,Math.max(0,(-data.groundAt(x,z)-.25)/.6));
          for(const o of others){const dd=Math.hypot(o.x-x,o.z-z);if(dd<o.r+4)v=Math.min(v,dd/(o.r+4));}
          return v;
        };
        const ahead=Math.min(libre(0,6),libre(0,11)*1.2,libre(0,16)*1.5);
        if(ahead<1){
          const gauche=libre(-35,10)+libre(-60,7),droite=libre(35,10)+libre(60,7);
          const pousse=(1-ahead)*(droite>=gauche?1:-1);
          drive.rudder=T.MathUtils.clamp((drive.rudder||0)*ahead+pousse*1.2,-1,1);
          if(drive.forward>0)drive.forward*=.35+.65*ahead;
          if(active.spec.type==='voile')drive.sheet=Math.max(drive.sheet||0,(1-ahead)*.8);
        }
      }
    }
    // Lancer dans l'axe tant que l'arrière n'a pas dégagé les autres coques.
    const b=active.boat.state, [a,t]=pier.local(b.x,b.z);
    const inRow=local(b.x,b.z)&&a>=0&&a<=26&&t>-7.21&&t<-1;
    if(inRow&&elapsed<6){
      drive.rudder*=.062;
      if(active.spec.type==='voile'||drive.forward>=0){
        b.u=Math.max(b.u,1.28);
        b.v=0;
      }
    }
    active.boat.update(dt,drive);
  }
  function eye(camera,look,chase,dt) {
    if(!active)return;
    const {boat,spec}=active,s=boat.state;
    crew.pose(spec,s,dt,chase,showCrew);
    if(!chase){
      boat.eye(camera,look,false);
      if(showCrew)camera.position.copy(crew.cameraPosition());
      return;
    }
    // Caméra amortie. On suit le lacet court au passage du nord et on
    // laisse un délai après une rotation manuelle avant le recentrage.
    if(Math.abs(look.heading-previousLook)+Math.abs(look.pitch-previousPitch)>.01)orbitTime=2.1;
    orbitTime=Math.max(0,orbitTime-dt);
    if(!orbitTime) {
      look.heading=damp(wrap(look.heading),0,2.1,dt);
      look.pitch=damp(look.pitch,-6,2.1,dt);
    }
    previousLook=look.heading;previousPitch=look.pitch;
    followYaw+=wrap(s.heading-followYaw)*(1-Math.exp(-dt*5.7));
    const a=deg*(followYaw+look.heading);
    const sail=spec.type==='voile', fast=Math.abs(s.u);
    const boom=(sail?spec.id==='optimist'?7.66:12.3:spec.id==='kayak'?6.89:spec.type==='pédales'?5.96:8.42)+fast*.119;
    const dist=boom*Math.max(1,Math.min(1.46,1.06/camera.aspect));
    const pitch=clamp(look.pitch,-47,53)*deg;
    const targetHeight=sail?spec.id==='optimist'?1.06:2.12:.671;
    const phi=clamp(.268-pitch,.062,1.24);
    const x=s.x-Math.sin(a)*dist*Math.cos(phi),z=s.z+Math.cos(a)*dist*Math.cos(phi);
    const y=Math.max(targetHeight+dist*Math.sin(phi)+s.y*.32,data.groundAt(x,z)+1.2);
    camera.position.set(x,y,z);
    const frame=camera.aspect>1.92?-.081*dist:0;
    camera.lookAt(s.x+Math.sin(a)*1.25,targetHeight+s.y*.31+frame,s.z-Math.cos(a)*1.25);
  }
  function boarding(x,z){
    // On peut surveiller le lac ou longer le ponton en cherchant sa place.
    // L'invite ne dépend que de la distance à la coque, jamais du regard.
    const plateau=deckAt(x,z)!=null;
    let proche=null,seuil=PAS_DEBARQUEMENT+.05;
    for(const e of entries)if(e.parked){
      const p=e.parked,d=Math.hypot(x-p.x,z-p.z);
      if(d>=seuil)continue;
      // Sur les pontons, reprendre un bateau laissé ailleurs au point
      // du débarquement, même si son centre est à plus de quatre mètres.
      if(plateau||data.pontAt?.(x,z)!=null) {
        if(p.reprise&&Math.hypot(x-p.reprise.x,z-p.reprise.z)>1.08)continue;
      }
      seuil=d;proche=e.spec;
    }
    if(proche)return {id:proche.id,south:!!proche.south,shore:!!proche.shore,parked:true};
    // Sur la grève les bateaux sont posés sur le sol, sans ponton.
    let shore=null,best=3.5;
    for(const e of entries)if(e.shore&&!e.parked){const d=Math.hypot(x-e.shore.x,z-e.shore.z);if(d<best){best=d;shore=e;}}
    if(shore)return {id:shore.spec.id,south:false,shore:true};
    if(!plateau)return null;
    if(plage.dessus(x,z)!=null){
      const [a]=plage.local(x,z);
      const pd=entries.find(e=>e.spec.plage&&!e.parked);
      if(pd&&Math.abs(a-amarrePlage.a)<.94)return {id:pd.spec.id,plage:true};
      return null;
    }
    const [a,b]=pier.local(x,z);
    // Amarrés perpendiculairement, tableau arrière à b=-1,47 m.
    // Le milieu de l'allée (b=0) et la demi-largeur côté eau sont
    // accessibles. La marge de 38 cm permet de dévier en marchant.
    // La rampe commence à b=.946, au-delà de la zone d'embarquement.
    if(b>=-.952 && b<=.38 && a>0 && a<26) {
      for(const e of entries){
        if(e.parked||e.spec.slot==null)continue;
        const ecart=Math.abs(a-e.spec.slot);
        if(ecart<=Math.max(.69,e.spec.beam*.5+.22))return {id:e.spec.id,south:false};
      }
    }
    const [u,v]=south.local(x,z);
    const rouge=entries.find(e=>e.spec.south&&!e.parked);
    if(rouge&&u>=6.52&&v>=-.28&&v<=1.811&&Math.abs(u-6.72)<=rouge.spec.beam*.5+.44)
      return {id:rouge.spec.id,south:true};
    return null;
  }
  function disembark(){
    const place=active?.spec;
    if(place?.plage){moor();return passagersPlage();}
    if(active?.shore){
      // Retour sur la grève, à côté du bateau remis à sa place.
      const sh=active.shore;
      moor();
      return {x:sh.x-gx*2.2,z:sh.z-gz*2.2,heading:110,pitch:-9,mode:'pied',fov:66,shore:true};
    }
    const where=place?.south?south.at(7.13,1.18):pier.at(place?.slot??3.1,-.19);
    moor();
    return {...where,heading:place?.south?south.heading+90:pier.heading-90,pitch:-9,mode:'pied',fov:66};
  }
  function home(){
    if(!active)return null;
    const v=active.spec.plage?passagersPlage():active.shore?active.loc:active.spec.south?south.at(7.37,1):pier.at(active.spec.slot,-1);
    const s=active.boat.state;
    const bearing=(Math.atan2(v.x-s.x,s.z-v.z)/deg+360)%360;
    return {bearing,distance:distance(v,s),bearingOffset:wrap(bearing-s.heading)};
  }
  const api={group,entries,update,eye,enter,moor,disembark,disembarkHere,rappeler,boarding,home,
    get state(){return (active||base).boat.state;},
    set showCrew(value){showCrew=!!value;},get showCrew(){return showCrew;},
    get voyage(){return voyage;},
    get current(){return active?.spec;},get blocking(){return blocking;}};
  return api;
}
