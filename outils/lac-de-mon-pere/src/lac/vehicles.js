// Véhicules stationnés, dimensions en mètres. L'axe x suit la marche,
// y monte depuis le contact des pneumatiques et z va vers le côté droit.
import * as T from 'three';
import {model, V} from './models.js';

const tire = 0x1e1f21, black = 0x171a20, surround = 0x353942, glass = 0x243241;
const silver = 0xb9c0c6, white = 0xe9e9dc, wheelGrey = 0x474b4d;
const mix = T.MathUtils.lerp, pi = Math.PI;
const profile = (samples, x) => {
  for (let i=1;i<samples.length;i++) if (x <= samples[i][0]) {
    const [a,u] = samples[i-1], [b,v] = samples[i];
    return mix(u,v,(x-a)/(b-a));
  }
  return samples[samples.length-1][1];
};

function wheel(m, x, s, w, r, wide=false) {
  const z = s*w, c = V(x,r,z);
  const metal = wide ? 0x858790 : 0xbfc4c6;
  const point = (angle, distance, inset = 0) => V(x+Math.cos(angle)*r*distance,
    r+Math.sin(angle)*r*distance, z-s*inset);
  const disk = (offset,rad,depth,col,kind) =>
    m.cylinder([x,r,z-s*(offset+depth)],[x,r,z-s*offset],r*rad,col,kind,32);
  disk(.025,1,.168,tire,'rubber');
  disk(.017,.84,.026,black,'rubber');
  disk(.011,.699,.023,metal,'chrome');
  disk(.008,.633,.015,wheelGrey,'trim');
  if(m.leger){
    disk(-.012,.22,.038,metal,'chrome');
    for(let i=0;i<5;i++){
      const a=i*2*pi/5;
      m.cylinder(point(a,.19,-.008),point(a+.12,.655),.022,metal,'chrome',4);
    }
    return;
  }
  disk(.006,.495,.014,0x848786,'chrome');
  disk(.003,.396,.012,0x333338,'trim');
  disk(-.012,.22,.038,metal,'chrome');
  const ring = new T.TorusGeometry(.906*r, .094*r, 7, 36);
  m.add(ring,tire,'rubber',c.clone().add(V(0,0,-s*.039)).toArray());
  for (let j=0;j<(wide ? 8 : 5);j++) {
    const a=2*pi*j/(wide ? 8 : 5);
    for(const tilt of [-.09,.09]) {
      m.cylinder(point(a,.19,-.008),point(a+tilt,.655),.015,metal,'chrome',5);
    }
    m.cylinder(point(a,.147,-.01),point(a,.147,-.014),.008,black,'trim',6);
  }
  disk(-.019,.091,.012,0x474850,'chrome');
}

function mirror(m,x,y,z,s,color) {
  m.cylinder([x,y,z*s],[x+.035,y+.072,(z+.144)*s],.023,black,'trim');
  m.box([x+.02,y+.1,(z+.166)*s],[.147,.119,.242],color,'body',.052);
  m.box([x-.051,y+.099,(z+.17)*s],[.012,.083,.194],0x8c99a1,'glass',.006);
  m.box([x+.084,y+.084,(z+.18)*s],[.019,.015,.19],0xeaeadf,'lens');
}

// Soubassement et profil des ailes, extrudés autour des passages de roue.
function body(m, xs, ws, heights, axles, r, color, wheelWidth) {
  const [back,front] = xs;
  const wheelGap = x => Math.min(...axles.map(a=>Math.abs(x-a)));
  const base = x => {
    const d = wheelGap(x);
    return d < r+.048 ? r+Math.sqrt((r+.048)**2-d*d) : .226;
  };
  const top = x => profile(heights,x);
  const side = (x,h) => {
    const ratio = (h-.226) / Math.max(.25,top(x)-.226);
    return profile(ws,x) + .022*Math.sin(2.28*ratio+.15) + .023*Math.exp(-((wheelGap(x)/(1.31*r))**4))
      - .018*Math.exp(-(((ratio-.79)*19)**2));
  };
  m.box([(back+front)/2,.324,0],[front-back-.12,.224,1.44],tire,'rubber',.083);
  for(const s of [-1,1]) {
    m.grid((u,v) => {
      const x = mix(back,front,u), y = mix(base(x),top(x),v);
      return V(x,y,side(x,y)*s);
    },108,12,[0,0,s],color,'body');
    m.line(heights.map(([x,h])=>[x,h,side(x,h)*s]),.01,color,'body');
    m.box([(axles[0]+axles[1])/2,.239,s*(wheelWidth-.03)],
      [axles[1]-axles[0]-.68,.083,.06],surround,'trim',.02);
    for(const axle of axles) {
      // La cabine du porteur est plus étroite que la cellule habitable.
      const voie=Math.min(wheelWidth,profile(ws,axle)-.008);
      wheel(m,axle,s,voie,r,r>.343);
      const points = [];
      for(let j=0;j<=18;j++) {
        const a = pi*j/18;
        const x = axle + (r+.044)*Math.cos(a), y = r+(r+.044)*Math.sin(a);
        points.push([x,y,(side(x,y)+.006)*s]);
      }
      m.line(points,.016,color,'body');
      m.cylinder([axle,r,(voie-.18)*s],[axle,r,(voie-.028)*s],r+.045,black,'rubber',24);
    }
  }
  for(const x of xs) {
    const sign = x===back ? -1 : 1;
    m.grid((u,v) => {
      const y = mix(.23,top(x),v);
      return V(x+sign*.085*4*u*(1-u),y,side(x,y)*(2*u-1));
    },16,10,[sign,0,0],color,'body');
    m.box([x,.291,0],[.26,.158,2*profile(ws,x)+.04],surround,'trim',.071);
    m.box([x+sign*.091,.487,0],[.018,.123,.493],0xe8e8d9,'trim');
    for (const z of [-.239,.239]) m.box([x+sign*.102,.487,z],[.011,.125,.032],0x234386,'trim');
  }
  return {top,side};
}

export function passengerCar(color, length = 4.28, leger=false) {
  const m = model(leger), h = length*.5, X = x=>x*h, sedan = length > 4.24;
  const rear = -h*.966, front = h*.956, shoulder = .961, r = .317;
  const tail = sedan ? -.837 : -.952;
  const ws = [[rear,.711],[X(-.89),.812],[X(-.62),.868],[0,.852],[X(.64),.849],[X(.88),.769],[front,.686]];
  const heights = [[rear,.844],[X(-.9),.941],[X(-.72),1.004],[X(-.49),.985],[X(.2),.943],
    [X(.514),.917],[X(.62),.889],[X(.88),.778],[front,.693]];
  const {top,side} = body(m,[rear,front],ws,heights,[X(-.632),X(.606)],r,color,.884);
  // Capot bombé, malle arrière et pavillon.
  function skin(x0,x1,bulge) {
    m.grid((u,v)=>{
      const x = mix(X(x0),X(x1),u);
      return V(x,top(x)+4*v*(1-v)*bulge,(2*v-1)*side(x,top(x)));
    },18,14,[0,1,0],color,'body');
  }
  skin(.486,.956,.053);
  skin(-.966,tail+.024,.06);
  const roof0 = X(sedan ? -.505 : -.742), roof1=X(.119);
  const roof = (u,v) => V(mix(roof0,roof1,u),1.415+.033*Math.sin(pi*u)+.054*(1-v*v),v*(.621+.023*(1-u)));
  m.grid((u,v)=>roof(u,2*v-1),18,14,[0,1,0],color,'body');
  for(const s of [-1,1]) {
    const bottom = X(s<0 ? tail : .506);
    // Inclinaison et double courbure des vitres.
    const screen = (u,v)=>{
      const f=2*u-1;
      const p=V(bottom+s*.071*(1-f*f),top(bottom)+.049*(1-f*f),f*side(bottom,top(bottom)));
      const q=roof(s===1?1:0,f);
      return p.lerp(q,v).add(V(s*.051*Math.sin(pi*v),.019*Math.sin(pi*v),0));
    };
    m.grid(screen,16,8,[s,.4,0],glass,'glass');
    for(const v of [0,1]) m.line(Array.from({length:11},(_,i)=>screen(i/10,v)),.017,black,'trim');
    for(const u of [0,1]) m.line(Array.from({length:7},(_,i)=>screen(u,i/6)),.048,color,'body',8);
  }
  for(const s of [-1,1]) {
    const patch = (u,v) => {
      const x = mix(X(tail),X(.506),u);
      const bottom = V(x,top(x),s*side(x,top(x)));
      return bottom.lerp(roof(u,s),v).add(V((2*u-1)*.056,.017,s*.037).multiplyScalar(Math.sin(pi*v)));
    };
    m.grid(patch,26,10,[0,.5,s],glass,'glass');
    const stripe = (u0,u1,kind,tint) => m.grid((u,v)=>{
      const p = patch(mix(u0,u1,u),v);
      p.z += s*.009; return p;
    },3,8,[0,0,s],tint,kind);
    stripe(0,.134,'body',color);
    stripe(.134,.153,'trim',black);
    stripe(.449,.515,'trim',black);
    stripe(.934,.999,'trim',black);
    for(const v of [0,1]) {
      const l = Array.from({length:22},(_,j)=>patch(j/21,v));
      m.line(l,v ? .046 : .015,v ? color : silver,v ? 'body' : 'chrome',6);
    }
    for (const [xu,lower] of [[.142,-.483],[.478,-.188],[.939,.414]]) {
      const topPoint = patch(xu,0);
      m.line([topPoint,...[.92,.56,.05].map(f=>{
        const x = mix(X(lower),topPoint.x,f), y = mix(.268,topPoint.y,f);
        return V(x,y,(side(x,y)+.002)*s);
      })],.0042,0x252328,'rubber');
    }
    for(const x of [X(-.433),X(-.097)]) {
      const y = top(x)-.073;
      m.box([x,y,(side(x,y)+.01)*s],[.162,.032,.039],color,'body',.014);
    }
    mirror(m,X(.335),shoulder-.034,.798,s,color);
    m.line([[X(.53),.97,.59*s],[X(.733),.907,.6*s],[X(.884),.807,.544*s]],.004,black,'rubber');
    for(const end of [-1,1]) {
      const x = end>0 ? front : rear, z = s*.644, y = end>0 ? .663 : .779;
      const angle = s*end*.47;
      m.box([x-end*.076,y,z],[.166,.126,.378],end>0 ? 0xb0bec4 : 0xb41f22,'lens',.048,[0,angle,0]);
      m.box([x+end*.008,y-.019,z],[.019,.026,.341],end>0 ? white : 0xe45241,'lens',.009,[0,angle,0]);
    }
    m.cylinder([front+.029,.407,s*.553],[front+.065,.407,s*.553],.052,silver,'lens');
  }
  for(let j=0;j<5;j++) m.box([front+.082,.563+j*.031,0],[.031,.025,.767-j*.038],black,'trim');
  m.box([front+.102,.679,0],[.006,.016,.735],silver,'chrome');
  m.box([front+.11,.628,0],[.019,.091,.09],silver,'chrome',.009);
  m.box([rear-.084,.702,0],[.018,.014,1.07],silver,'chrome');
  m.cylinder([rear-.091,.244,-.436],[rear+.12,.244,-.436],.048,silver,'chrome');
  m.box([roof0+.143,1.495,0],[.139,.043,.066],black,'trim',.02);
  m.cylinder([roof0+.15,1.51,0],[roof0-.083,1.669,0],.006,black,'trim');
  const groupe=m.finish('voiture');
  groupe.userData.appuis={rear,front,w:.864,axes:[X(-.632),X(.606)]};
  groupe.userData.carrosserie={color,sedan};
  return groupe;
}

// Fourgon des ateliers, profilé à toit bas et camping-car à capucine.
// Les joints et baies du flanc se prolongent sur la face arrière.
export function van(type, color=white, stripe=0x465269) {
  const m = model();
  const work = type === 'atelier', bunk = type === 'capucine';
  const w = work ? .966 : 1.137, roof = work ? 2.337 : bunk ? 2.988 : 2.808;
  const rear = work ? -2.29 : bunk ? -3.58 : -3.23;
  const front = work ? 2.29 : 3.19, cab = front-1.955;
  const end = cab+.15, length = end-rear, center = (end+rear)/2;
  const R = work ? .32 : .353;
  const rearAxle = rear+(work ? .8 : 1.59);
  const {top,side}=body(m,[rear,front],[[rear,w-.04],[rear+.166,w-.012],[cab,w-.012],[cab+.22,.954],[front-.24,.952],[front,.805]],
    [[rear,1.04],[cab,1.06],[cab+.22,1.173],[front-.694,1.193],[front-.29,1.09],[front,1.002]],[rearAxle,front-.716],R,
    color, w-.011);
  m.box([center,(roof+1.005)/2,0],[length,roof-1.005,2*w],color,'body',.111);
  m.box([center,(roof+.863)/2,0],[length-.026,roof-.863,2*w-.029],color,'body',.058);
  // Baie avant du porteur. Le capot, les montants, la baie et le
  // pavillon partagent leurs arêtes. Les balais épousent le bombé du verre.
  const vitre=(u,v)=>{
    const p=2*u-1, courbe=1-p*p;
    return V(front-.672-.59*v+(.058-.024*v)*courbe,
      1.261+.781*v+.021*courbe,p*(.905-.073*v));
  };
  const serie=f=>Array.from({length:13},(_,i)=>f(i/12));
  m.grid(vitre,18,8,[1,1,0],0x384651,'glass');
  const proue=u=>V(front+.085*4*u*(1-u),top(front),side(front,top(front))*(2*u-1));
  const capot=(u,v)=>{
    const p=proue(u).lerp(vitre(u,0),v);
    p.y+=Math.sin(pi*v)*(.016+.027*Math.sin(pi*u));
    return p;
  };
  m.grid(capot,16,8,[.4,1,0],color,'body');
  m.grid((u,v)=>vitre(u,1).lerp(V(cab+.548,2.218,(2*u-1)*.872),v),16,3,[1,.73,0],color,'body');
  m.box([cab+.29,2.209,0],[.624,.169,1.793],color,'body',.072);
  for(const [bord,r] of [[0,.032],[1,.022]])m.line(serie(u=>vitre(u,bord)),r,black,'trim',7);
  for(const s of [-1,1]){
    const bord=(s+1)/2;
    const vitrePorte=(u,v)=>{
      const p=vitre(bord,v);
      return V(mix(cab+.212,p.x,u),mix(1.162+.895*v,p.y,u),
        s*mix(.963-.098*v,Math.abs(p.z),u**5));
    };
    m.grid(vitrePorte,7,5,[0,0,s],0x394751,'glass');
    const aile=x=>V(x,top(x),s*side(x,top(x)));
    m.grid((u,v)=>aile(mix(cab+.212,front-.672,u)).lerp(vitrePorte(u,0),v),12,2,[0,0,s],color,'body');
    m.grid((u,v)=>aile(mix(front,front-.672,u)).lerp(capot(bord,u),v),10,2,[0,0,s],color,'body');
    m.grid((u,v)=>vitrePorte(u,1).lerp(V(cab+.177+.371*u,2.218,s*(.901-.029*u)),v),8,3,[0,0,s],color,'body');
    m.grid((u,v)=>V(cab+.038+.174*u,1.05+v*1.173,s*mix(.968,.861,v)),2,5,[0,0,s],color,'body');
    m.line(serie(v=>vitre(bord,v)),.057,color,'body',8);
    for(const v of [0,1])m.line(serie(u=>vitrePorte(u,v)),.02,black,'trim');
    for(const u of [0,.715])m.line([vitrePorte(u,0),vitrePorte(u,1)],.014,black,'trim');
    m.line([[cab+.18,.363,s*.981],[cab+.18,1.07,s*.966],[cab+.183,2.148,s*.866]],.011,surround,'trim');
    m.box([cab+.345,.987,.978*s],[.159,.042,.044],black,'trim',.013);
    mirror(m,front-.979,1.22,.95,s,black);
    m.line(serie(t=>capot(.5+s*(.364+.029*t),.04+t*.88)),.005,surround,'trim');
    const essuie=(t,h=0)=>vitre(.5+s*(.045+t*.377),.091-.042*t+.007*Math.cos(t*4)+h).add(V(.011,0,0));
    m.line(serie(t=>essuie(t)),.011,black,'rubber',5);
    m.line([essuie(.82,-.068),essuie(.7,-.015),essuie(.48)],.009,black,'trim');
    // Blocs optiques trapézoïdaux, rappel ambre, deux réflecteurs et anti-brouillard.
    const phare=(u,v)=>V(front+.109-.039*u-.251*u**3+.014*v,
      .786+.087*u+.188*v,s*(.478+.52*u-.008*v));
    m.grid(phare,13,3,[1,0,s],0x758493,'lens');
    for(const bord of [0,1])m.grid((u,v)=>phare(bord,u).addScaledVector(V(-.125,.002,s*-.076),v),4,2,[0,0,s],surround,'trim');
    for(const bord of [0,1])m.grid((u,v)=>phare(u,bord).addScaledVector(V(-.109,.002,s*-.08),v),12,2,[0,1,0],color,'body');
    m.line(serie(t=>phare(.06+.86*t,.83)),.013,0xe8ecf1,'lens',6);
    for(const v of [0,1])m.line(serie(u=>phare(u,v)),.011,surround,'trim');
    for(const u of [.243,.603]){
      const p=phare(u,.51), d=V(1,.08,u*s).normalize();
      m.cylinder(p.clone().addScaledVector(d,-.048),p.clone().addScaledVector(d,.019),.061,silver,'chrome',14);
      m.cylinder(p,p.clone().addScaledVector(d,.022),.041,0xe3e6dc,'lens',12);
    }
    m.line(serie(t=>phare(.841+.129*t,.53)),.019,0xd78d3c,'lens');
    m.box([front-.012,.512,s*.711],[.151,.179,.275],0x383c3d,'trim',.044,[0,s*.28,0]);
    m.cylinder([front+.023,.507,s*.699],[front+.097,.507,s*.699],.054,silver,'lens');
  }
  m.box([front+.061,.755,0],[.079,.352,1.009],black,'trim',.036);
  for(let j=0;j<4;j++)m.box([front+.105,.634+.071*j,0],[.02,.022,1.008-.023*j],j===3?silver:surround,j===3?'chrome':'trim');
  m.box([front+.123,.799,0],[.031,.127,.119],0x798188,'chrome',.015);
  m.box([front+.145,.798,0],[.017,.09,.078],0x283641,'trim',.008);
  if (bunk) {
    m.box([cab+.662,2.621,0],[1.55,.717,2.218],color,'body',.246);
    for(const s of [-1,1]) m.box([cab+.724,2.629,s*1.11],[.618,.26,.019],glass,'glass',.009);
  } else if(!work) {
    m.grid((u,v) => V(cab+.038+u*.863,roof-.584*u**1.8-.064*(1-Math.sin(pi*v)),
      (2*v-1)*(w-.052-.17*u)), 16,18,[0,1,0],color,'body');
    for (const s of [-1,1]) {
      m.grid((u,v)=>V(cab+.038+u*.863,mix(2.161,roof-.584*u**1.8-.064,v),s*(w-.052-.17*u)),
        16,4,[0,0,s],color,'body');
    }
  }
  function window(x,y,s,l,h) {
    m.box([x,y,s*(w+.014)],[l,h,.065],0x25272a,'trim',.029);
    m.box([x,y,s*(w+.047)],[l-.075,h-.077,.035],glass,'glass',.017);
    m.box([x,y+h*.38,s*(w+.069)],[l-.108,.017,.007],0x6b7271,'trim');
    m.box([x-.119,y,s*(w+.069)],[.016,h-.087,.009],black,'trim');
  }
  for(const s of [-1,1]) {
    m.box([center,roof-.115,s*w],[length-.063,.056,.06],0xadaea6,'chrome',.019);
    m.box([center,roof-.166,s*(w+.002)],[length-.17,.018,.036],black,'trim');
    m.box([center,1.016,s*(w+.006)],[length-.109,.021,.036],0x76787b,'trim');
    m.box([rear+.089,roof-.303,s*(w+.021)],[.093,.037,.021],0xb2311e,'lens');
    if(work) {
      m.box([center,1.671,s*w],[length-.396,.897,.018],0xe0e2e0,'body',.009);
      m.box([center,1.003,s*(w+.036)],[length-.19,.095,.044],0x32353b,'rubber',.014);
      for(const [k,c] of [[0,0x293f6b],[1,0xa3343f]]) m.grid((u,v)=>V(
        center-1.3+2.63*u,1.341+.15*u+.041*(v+k*1.72)+.043*Math.sin(6*u),s*(w+.021)),16,2,[0,0,s],c,'trim');
    } else {
      window(rear+1.027,1.897,s,1.272,.586);
      window(cab-.677,1.834,s,.969,.632);
      // Porte, marches et trappe de service.
      const door=rear+2.35;
      m.box([door,1.401,s*(w+.018)],[.693,1.952,.041],0x7d7e78,'trim',.021);
      m.box([door,1.411,s*(w+.043)],[.637,1.907,.026],color,'body',.012);
      m.box([door,1.861,s*(w+.069)],[.375,.535,.035],glass,'glass',.015);
      m.box([door+.21,1.277,s*(w+.083)],[.058,.157,.037],black,'trim',.015);
      m.box([door,.356,s*(w+.061)],[.711,.06,.252],0x85847e,'chrome');
      m.box([rear+.573,.741,s*(w+.011)],[.807,.435,.047],0x95978e,'trim',.017);
      m.box([rear+.573,.741,s*(w+.038)],[.77,.395,.013],color,'body');
      m.box([rear+.784,.87,s*(w+.054)],[.083,.022,.021],tire,'trim');
      for (let j=0;j<7;j++) m.box([cab-.533,1.085+j*.04,s*(w+.026)],[.495,.013,.024],0x747676,'trim');
      for (let j=0;j<3;j++) m.grid((u,v)=>V(mix(rear+.081,cab-.343,u),
        1.141+.061*j+.041*v+.249*u*u-.055*Math.sin(u*2*pi),s*(w+.071)),
        30,2,[0,0,s],j===1 ? 0x7c8689 : stripe,'body');
      for (const u of [rear+.2,door+.296,cab-.235]) m.box([u,.59,s*(w+.036)],[.096,.036,.019],0xf29235,'lens');
    }
    // Feux à l'arrière.
    m.box([rear-.031,.892,s*(w-.129)],[.091,.63,.156],0x9d221c,'lens',.042);
    m.box([rear-.081,.962,s*(w-.129)],[.009,.111,.135],0xe2dbce,'lens');
    m.box([rear-.083,1.16,s*(w-.129)],[.007,.064,.125],0xd77423,'lens');
  }
  m.box([rear-.036,roof-.14,0],[.061,.049,.65],0xa91e1e,'lens',.019);
  if(work) {
    m.box([rear-.031,1.37,0],[.064,1.665,.017],0x414044,'trim');
    for(const s of [-1,1]) {
      m.box([rear-.03,1.729,s*.432],[.07,.819,.791],0xc3c6c7,'trim',.037);
      m.box([rear-.065,1.729,s*.432],[.035,.787,.759],color,'body',.017);
      for (const [j,c] of [[0,0x264373],[1,0xaf333a]]) m.grid((u,v)=>V(rear-.087,
        1.45+.34*u+.076*Math.sin(u*3.7)+.058*v+.14*j,s*(.092+.597*u)),14,2,[-1,0,0],c,'trim');
    }
    m.box([rear-.069,1.19,.243],[.056,.059,.239],black,'trim',.019);
  } else {
    m.box([rear-.037,1.982,0],[.074,.503,1.143],0x494848,'trim',.036);
    m.box([rear-.074,1.982,0],[.043,.448,1.074],glass,'glass',.021);
    m.cylinder([rear-.07,1.126,.21],[rear-.294,1.126,.21],.334,tire,'rubber',40);
    m.cylinder([rear-.295,1.126,.21],[rear-.311,1.126,.21],.327,0x44464b,'trim',40);
    m.cylinder([rear-.311,1.126,.21],[rear-.317,1.126,.21],.169,0x7c8280,'chrome',32);
    for(const z of [-.979,-.614]) m.line([[rear-.041,.813,z],[rear-.167,.837,z],[rear-.164,roof,z],
      [rear+.257,roof+.197,z],[rear+.626,roof+.041,z]],.023,silver,'chrome',7);
    for (let j=0;j<8;j++) m.cylinder([rear-.167,1+j*.261,-.98],[rear-.167,1+j*.261,-.614],.019,silver,'chrome');
    m.box([rear+.887,roof+.123,.117],[.887,.239,.66],0xe0e1ce,'body',.069);
    for (let j=0;j<9;j++) m.box([rear+.548+.08*j,roof+.119,.448],[.042,.118,.007],0x5c635f,'trim');
    m.box([.02,roof+.062,.01],[.616,.124,.612],0x656964,'glass',.042);
    for(const z of [-.922,.922]) {
      m.cylinder([rear+.48,roof+.142,z],[cab-.628,roof+.142,z],.031,silver,'chrome');
      for(const x of [rear+.53,center,cab-.66]) m.cylinder([x,roof-.02,z],[x,roof+.142,z],.023,silver,'chrome');
    }
    m.cylinder([cab-.4,roof,.556],[cab-.6,roof+.497,.514],.006,black,'trim');
  }
  const groupe=m.finish(type);
  groupe.userData.appuis={rear,front,w,axes:[rearAxle,front-.716]};
  groupe.userData.carrosserie={color,roof,cab,bunk,work};
  return groupe;
}

// L'empreinte est horizontale dans l'atlas d'occultation du sol.
// Elle sert aussi sur le profil sans ombres dynamiques.
export function vehiculeGare(data,o){
  const {rear,front,w,axes}=o.userData.appuis;
  const {x,z}=o.position,angle=-o.rotation.y;
  (data.sousCaisses??=[]).push({x,z,angle,rear,front,w,axes});
  o.userData.obstacle=true;
}
