// Une seule personne, attachée à la coque pilotée. Toutes les cibles de
// préhension restent dans le repère du pont même en cas de gîte importante.
import * as T from 'three';
import {model,V} from './models.js';

const TAU=Math.PI*2;
const {sin,cos,sqrt,abs,sign}=Math;
const clamp=T.MathUtils.clamp;
const navy=0x172b3b,suit=0x2a4858,blue=0x365764,dark=0x172028,red=0xc84228,orange=0xe55c35;
const webbing=0x292d30,skin=0xb27651,ivory=0xe6e1d5,silver=0xd4ded8;
const cloth='tissu';
const pow=(v,e)=>sign(v)*Math.pow(abs(v),e);
const up=V(0,1,0);

function oval(m,center,radii,color,kind=cloth,angles) {
  m.add(new T.SphereGeometry(1,22,14).scale(...radii),color,kind,center,angles);
}

// Profil de vêtement [hauteur, profondeur, demi-largeur, décalage d'axe].
// Plis serrés aux articulations, plus longs le long du gilet.
function tailored(m,rows,color,corners=.879,folds=0,n=28){
  const grid=(u,v)=>{
    const t=v*(rows.length-1),j=Math.min(Math.floor(t),rows.length-2);
    const get=i=>T.MathUtils.lerp(rows[j][i]||0,rows[j+1][i]||0,t-j);
    const a=TAU*u, y=get(0);
    const p=(.51*sin(27*v+3*sin(a*3+v))+.391*sin(v*54+2*sin(4*a+v*5))
      +.22*sin(5*a+8*v))*folds*sin(Math.PI*v);
    return V(get(3)+(get(1)+p)*pow(cos(a),corners),y,(get(2)+p)*pow(sin(a),corners));
  };
  m.grid(grid,n,(rows.length-1)*(folds?5:1),[-1,0,0],color,cloth);
  return grid;
}

function jacket(){
  const m=model();
  tailored(m,[[-.055,.052,.09],[0,.124,.168],[.082,.139,.174],[.125,.129,.15],
    [.226,.121,.156],[.366,.134,.193],[.459,.118,.217],[.521,.095,.191],[.577,.077,.089],[.587,.043,.045]],suit,.825,.008);
  // Gilet de flottabilité en mousse et emmanchures.
  const surface=tailored(m,[[.17,.142,.156],[.19,.166,.178],[.26,.17,.184],[.369,.168,.185],
    [.432,.154,.172],[.482,.143,.171],[.521,.114,.166],[.554,.086,.146],[.568,.066,.132]],red,.696,.0038);
  const strip=(bottom,top,fac,c)=>{
    m.grid((u,v)=>{
      const p=surface(u,bottom+(top-bottom)*v);
      p.x*=fac;p.z*=fac;
      return p;
    },46,5,[-1,0,0],c,cloth);
  };
  strip(.054,.133,1.039,navy);
  strip(.238,.303,1.047,webbing);
  strip(.312,.331,1.018,orange);
  strip(.539,.566,1.038,0xad321e);
  // Bretelles courbes qui suivent toute la ligne des épaules.
  for(const s of [-1,1]){
    const band=(edge,f,w,color)=>{
      m.grid((u,v)=>{
        const angle=(s<0?.075:.925)+s*(u-.5)*w;
        let p=surface(angle+(s<0?.5:-.5),edge+(f-edge)*v);
        p.x*=1.054;p.z*=1.042;p.y+=v*.004;
        return p;
      },8,24,[-1,0,0],color,cloth);
    };
    band(.297,.969,.054,navy);
    band(.635,.782,.038,silver);
    m.line([[.13,.418,s*.111],[.118,.471,s*.113],[.09,.529,s*.101],[.032,.57,s*.098],
      [-.051,.574,s*.103],[-.094,.533,s*.104]],.024,webbing,cloth,8);
    m.box([.157,.399,s*.069],[.04,.141,.129],orange,cloth,.017,[0,-s*.18,0]);
    m.box([.177,.433,s*.068],[.009,.022,.111],silver,cloth,.004,[0,-s*.18,0]);
    m.box([.176,.359,s*.072],[.013,.018,.104],0xa12f1d,cloth,.006,[0,-s*.18,0]);
    m.box([-.164,.359,s*.138],[.046,.044,.052],dark,cloth,.007);
  }
  m.box([.172,.274,0],[.019,.353,.022],dark,cloth,.004);
  m.box([.183,.262,0],[.028,.051,.064],dark,cloth,.009);
  m.box([-.173,.34,0],[.022,.119,.14],0xb73320,cloth,.01);
  // Petit écusson cousu, motif de voile du club.
  for(let i=0;i<8;i++){
    const length=.004+.0053*i;
    m.box([-.186,.379-.007*i,-.023+length*.5],[.004,.007,length],ivory,cloth);
  }
  m.line([[-.186,.321,-.042],[-.186,.316,0],[-.186,.324,.043]],.0033,ivory,cloth);
  m.cylinder([0,.53,0],[0,.666,0],.066,skin,cloth,18);
  tailored(m,[[.519,.106,.114],[.56,.116,.118],[.583,.11,.119],[.598,.103,.096],[.609,.074,.074]],navy,.88,.007);
  return m.finish('Gilet et vareuse');
}

function head(){
  const m=model();
  // Menton, mandibule, pommettes, tempes et crâne.
  tailored(m,[[-.104,.026,.031,.067],[-.099,.052,.048,.045],[-.088,.077,.061,.023],
    [-.064,.091,.069,.009],[-.036,.1,.076,.002],[-.011,.101,.082,0],[.019,.098,.082,0],
    [.041,.102,.083,-.002],[.078,.084,.079,-.008],[.101,.043,.051,-.017],[.11,.01,.01,-.018]],skin,.86);
  oval(m,[-.052,.005,0],[.066,.084,.085],0x3c3028);
  oval(m,[.098,-.023,0],[.022,.027,.016],0xbf8157,cloth,[0,0,.33]);
  m.line([[.096,-.058,-.024],[.103,-.057,0],[.096,-.058,.024]],.0022,0x714537,cloth);
  for(const s of [-1,1]){
    oval(m,[-.003,-.02,s*.08],[.021,.031,.013],skin);
    oval(m,[-.002,-.018,s*.089],[.011,.019,.005],0x925c45);
    oval(m,[.088,.003,s*.046],[.017,.026,.047],dark,'trim',[0,s*.394,0]);
    oval(m,[.092,.005,s*.046],[.015,.022,.04],0x1e3a46,'lens',[0,s*.394,0]);
    m.line([[.076,.007,s*.079],[.035,.004,s*.085],[-.019,.009,s*.083],[-.038,-.014,s*.083]],.0054,webbing,cloth);
  }
  m.cylinder([.105,.007,-.021],[.105,.007,.021],.0053,dark,cloth,8);
  // Casquette de pont à six panneaux, visière au-dessus des lunettes.
  const cap=tailored(m,[[.034,.112,.093,-.002],[.048,.114,.095,-.003],[.091,.103,.092,-.008],
    [.113,.082,.075,-.014],[.131,.052,.043,-.014],[.137,.003,.003,-.014]],navy,.913,0,36);
  for(let j=0;j<6;j++){
    m.line(Array.from({length:11},(_,i)=>cap(j/6+.08,i/10)),.00145,blue,cloth);
  }
  oval(m,[.129,.032,0],[.074,.005,.103],0x12202c,cloth,[0,0,-.099]);
  oval(m,[.13,.038,0],[.075,.005,.104],blue,cloth,[0,0,-.099]);
  m.box([-.116,.046,0],[.012,.025,.071],webbing,cloth,.004);
  m.box([-.124,.046,-.016],[.006,.019,.018],0x818076,'chrome',.003);
  return m.finish('Barreur · casquette et lunettes');
}

// Les os locaux ont une longueur unité selon Y. Les manches et les plis de
// combinaison sont calculés une seule fois, puis orientés vers les poignets.
function limb(kind){
  const m=model();
  const arm=kind==='bras',fore=kind==='avant-bras',thigh=kind==='cuisse';
  const sizes=arm?[.071,.078,.073,.064,.061]:fore?[.059,.063,.056,.046,.039]:
    thigh?[.091,.098,.086,.077,.066]:[.067,.072,.062,.047,.044];
  const base=arm?suit:fore?blue:navy;
  const r=sizes[0];
  const shape=sizes.map((q,i)=>[i*.25,q,q*.932]);
  tailored(m,shape,base,.93,arm||fore?.006:.005,18);
  oval(m,[0,0,0],[r,r*2.7,r*.936],base);
  const end=sizes[4];
  oval(m,[0,1,0],[end,end*1.94,end*.95],base);
  if(fore||kind==='mollet'){
    m.cylinder([0,.78,0],[0,.954,0],end*1.23,dark,cloth,15);
    m.cylinder([0,.77,0],[0,.808,0],end*1.26,fore?silver:blue,cloth,15);
  }
  if(arm){
    m.cylinder([0,.28,0],[0,.353,0],r*1.109,ivory,cloth,19);
    m.cylinder([0,.348,0],[0,.39,0],r*1.085,red,cloth,19);
  }
  if(thigh){
    m.cylinder([0,.817,0],[0,.994,0],end*1.109,dark,cloth,18);
  }
  return m.finish(kind);
}

function glove(s){
  const m=model();
  oval(m,[-.013,.005,0],[.051,.041,.042],dark);
  for(let i=0;i<4;i++){
    const z=s*(i-1.5)*.021;
    m.line([[-.029,.026,z],[.015,.032,z],[.034,.019,z],[.032,-.011,z],[.015,-.024,z]],.011,
      i===0?0x46525b:0x394550,cloth,7);
  }
  m.line([[-.035,.006,-s*.032],[-.013,-.024,-s*.042],[.017,-.021,-s*.031]],.015,webbing,cloth,8);
  m.box([-.016,.043,0],[.044,.009,.054],navy,cloth,.004);
  return m.finish('Gant');
}
function shoe(){
  const m=model();
  oval(m,[.044,-.026,0],[.128,.056,.049],webbing);
  oval(m,[.047,-.064,0],[.135,.018,.052],0x5c6263);
  oval(m,[.002,.003,0],[.066,.068,.046],dark);
  for(let i=0;i<3;i++)m.box([.056+i*.019,.035-i*.008,0],[.012,.008,.079],0x727d7b,cloth,.002,[0,0,-.46]);
  return m.finish('Chausson');
}

const direction=V(),pole=V(),joint=V();
function connect(mesh,a,b){
  direction.subVectors(b,a);
  mesh.position.copy(a);
  mesh.scale.y=Math.max(.01,direction.length());
  mesh.quaternion.setFromUnitVectors(up,direction.normalize());
}
function bend(a,b,target,L,first,second){
  direction.subVectors(b,a);
  const r=direction.length();
  direction.normalize();
  pole.copy(target).addScaledVector(direction,-target.dot(direction)).normalize();
  joint.lerpVectors(a,b,.5).addScaledVector(pole,sqrt(Math.max(.0005,L*L-r*r*.25)));
  connect(first,a,joint);connect(second,joint,b);
}

export function createCrew(){
  const root=new T.Group();
  root.name='Équipage';
  const body=jacket(),face=head();
  root.add(body,face);
  const limbs=[-1,1].map(side=>{
    const arm=limb('bras'),fore=limb('avant-bras'),hand=glove(side);
    const thigh=limb('cuisse'),calf=limb('mollet'),foot=shoe();
    root.add(arm,fore,hand,thigh,calf,foot);
    return {side,arm,fore,hand,thigh,calf,foot};
  });
  const a=V(),b=V(),hint=V(),eye=V();
  let elapsed=0,windward=1;
  function mount(deck,s){
    if(root.parent!==deck)deck.add(root);
    root.visible=true;elapsed=0;windward=-s.side||1;
  }
  function hide(){root.visible=false;}
  function pose(spec,s,dt,chase,visible) {
    root.visible=visible;
    if(!visible)return;
    elapsed+=dt;
    const id=spec.id, kayak=id==='kayak',sail=spec.type==='voile';
    const cat=id==='dart',opt=id==='optimist',pedal=id==='pedales',motor=id==='zodiac';
    const dip=kayak?s.stroke*sin(s.phase):0, reach=kayak?s.stroke*cos(s.phase):0;
    const heel=s.heel;
    windward=sail?T.MathUtils.damp(windward,-s.side,6.163,dt):1;
    const tack=1-abs(windward);
    const x=kayak?-.202:motor?-.971:pedal?-.226:cat?-1.039:opt?-.49:id==='barque'?-.892:-1.27;
    const y=kayak?.228:motor?.612:pedal?.692:cat?.612:opt?.449:id==='barque'?.501:.493;
    const z=sail?windward*(cat?1.013:opt?.442:.653):motor?-.106:pedal?-.339:id==='barque'?-.293:0;
    const size=opt?.892:1;
    root.scale.setScalar(size);
    root.position.set(x,y,z);
    body.rotation.set(-heel*.75+.092*dip+(sail?windward*.08:0),
      sail?windward*.701:kayak?.52*reach:motor?.109:.08*s.rudder,
      (sail?.035-.82*tack:kayak?-.086-.132*abs(dip):motor?-.316:pedal?-.176:-.11)
        +.013*cos(3.41*elapsed),'YZX');
    body.position.y=-tack*.118;
    face.position.set(.03,.674,0).applyQuaternion(body.quaternion).add(body.position);
    face.rotation.set(-heel*.75,.25*body.rotation.y-.32*s.rudder+.052*sin(1.48*elapsed),
      -.074+.22*body.rotation.z+.023*cos(elapsed*2.71),'YXZ');
    face.visible=body.visible=chase;
    for(const {side,arm,fore,hand,thigh,calf,foot} of limbs){
      a.set(.008,.469,side*.192).applyQuaternion(body.quaternion).add(body.position);
      if(kayak){
        b.copy(s.paddleGrips[side===1?1:0]);
        hand.quaternion.copy(s.paddleRotation);
      }else if(motor){
        const angle=s.rudder*.84;
        const up=side<0?.164*sin(.47-angle):.149;
        b.set(side<0?-.247+.25*up:-.148+s.throttle*.045,.922+up,side<0?-.108-.164*cos(.47-angle):.327);
        hand.rotation.set(0,side*.13,.68);
      }else if(sail){
        const aft=side*windward<0;
        if(aft&&s.grip)b.fromArray(s.grip);
        else b.set(x+(aft?-.126:.371),y+(aft?.334:.277),z-.315*windward);
        hand.rotation.set(0,side*.38,-.519);
      }else if(pedal){
        if(side>0)b.set(.648,.924,0);
        else b.set(.064,.881,-.527);
        hand.rotation.set(0,.23,-.52);
      }else{
        if(side>0)b.set(-1.155,.806,0);
        else b.set(-.542,.614,-.416);
        hand.rotation.set(.21,0,-.53);
      }
      b.sub(root.position).multiplyScalar(1/size);
      hint.set(-.39,kayak?-.731+side*dip*.293:-1,side*.684);
      bend(a,b,hint,.334,arm,fore);
      hand.position.copy(b);
      // Pieds sur le pédalier, le plancher ou les sangles de rappel.
      const bendIn=sail?windward:0;
      a.set(0,.009,side*.093).applyQuaternion(body.quaternion);
      if(pedal){
        const phase=s.phase+(side===1?Math.PI:0);
        b.set(.394+.097*cos(phase),.839+.097*sin(phase),-.338+side*.134);
      }else if(kayak)b.set(x+.784,.157,side*.117);
      else if(sail)b.set(x+.396+side*.104*windward,cat?.634:opt?.147:.189,
        z-bendIn*(cat?.591:opt?.342:.416)+side*.113);
      else b.set(x+.537,motor?.235:.208,z+side*.155);
      b.sub(root.position).multiplyScalar(1/size);
      hint.set(.46,1,side*.301);
      bend(a,b,hint,.422,thigh,calf);
      foot.position.copy(b);
      foot.rotation.set(0,.84*bendIn,kayak?.38:pedal?.13:0);
      thigh.visible=calf.visible=foot.visible=!kayak;
    }
  }
  function cameraPosition(){
    // Très peu de roulis de tête en vue embarquée. La caméra suit le bassin
    // et se tient à l'avant de la casquette pour éviter les intersections.
    eye.set(.104,.03,0).applyQuaternion(face.quaternion).add(face.position);
    return root.localToWorld(eye);
  }
  return {root,mount,hide,pose,cameraPosition};
}
