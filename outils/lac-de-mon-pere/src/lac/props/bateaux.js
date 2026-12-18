// Bateaux de la rive, tout en code, d'après les photos de référence (docs/REFERENCES.md) :
//  - la Louisette (IMG_6501) : petit canot rotomoulé vert foncé, très large, à l'avant rond, gros plat-bord roulé,
//    cordage blanc passé dans des oreilles moulées, bosse de banc au milieu, planche de bois en travers, nom peint à la main ;
//  - le pédalo Blumarine (IMG_6501) : coque blanche, capot rouge en demi-cylindre, numéro, fanion sur une hampe ;
//  - les pédalos de location (IMG_6511) : coques de couleur, dosseret blanc arrondi ;
//  - le catamaran de sport tiré sur la pelouse (IMG_8212) : deux coques blanches, trampoline, mât de 8 m ;
//  - les Optimist blancs sur leurs chariots (IMG_6511) ;
//  - le bateau rouge à moteur hors-bord au bord du ponton d'amarrage (IMG_8184).
// Dimensions estimées sur les photos et d'après les jauges de série (Optimist : 2,31 x 1,13 m ; catamaran type 16 pieds).
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {model} from '../models.js';
import {loft, tube, bar, seeded} from './outils.js';

const V = (x, y, z) => new T.Vector3(x, y, z);
const mix = T.MathUtils.lerp;

// ---------------------------------------------------------------- écriture peinte à la main
// « Louisette » en cursive d'écolier, tracée trait par trait (pas de police : le rendu est le même partout).
// Unités : hauteur d'x = 1, ligne de base y = 0.
const LOUISETTE = [
  // L : petite boucle en haut, hampe qui descend en biais, boucle au pied, trait qui file vers le o.
  [[.62, 1.95], [.95, 2.38], [.68, 2.55], [.42, 2.3], [.5, 1.9], [.42, 1.2], [.28, .45], [.1, .08], [.3, -.04], [.5, .14], [.32, .26],
    [.55, .06], [.95, .04], [1.3, .42], [1.5, .95]],
  // o
  [[1.5, .95], [1.22, .86], [1.13, .42], [1.33, .02], [1.62, .2], [1.62, .72], [1.5, .95], [1.72, .9], [1.95, .86]],
  // u
  [[1.95, .86], [2.05, .98], [2.02, .5], [2.05, .12], [2.3, .02], [2.58, .35], [2.68, .98], [2.64, .45], [2.7, .1], [2.85, .02], [3.05, .25], [3.17, .98]],
  // i
  [[3.17, .98], [3.14, .45], [3.18, .1], [3.35, .02], [3.55, .25], [3.78, .98]],
  // s
  [[3.78, .98], [3.98, .55], [4.02, .2], [3.85, .0], [3.62, .1], [3.8, .06], [4.05, .1], [4.25, .3], [4.55, .62], [4.52, .95], [4.28, .82],
    [4.22, .38], [4.4, .03], [4.72, .12], [4.9, .4]],
  // t t
  [[4.9, .4], [4.98, 1.7], [4.92, .7], [4.93, .15], [5.1, .01], [5.35, .25], [5.47, 1.7], [5.42, .7], [5.43, .15], [5.6, .01], [5.85, .22]],
  // e
  [[5.85, .22], [6.15, .62], [6.1, .95], [5.86, .82], [5.8, .38], [6.0, .02], [6.35, .1], [6.6, .35]],
];
const LOUISETTE_EXTRA = [[[3.22, 1.42], [3.27, 1.47]], [[4.72, 1.08], [5.12, 1.13], [5.72, 1.1]]];

function catmull(pts, n = 10) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function nameTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 384;
  const g = c.getContext('2d');
  const s = 125, ox = 40, oy = 345;
  g.strokeStyle = '#fff';
  g.fillStyle = '#fff';
  g.lineCap = g.lineJoin = 'round';
  // Pinceau : trait un peu irrégulier, appuyé dans les descentes, deux passages légèrement décalés.
  for (const pass of [0, 1]) {
    for (const stroke of [...LOUISETTE, ...LOUISETTE_EXTRA]) {
      const pts = catmull(stroke, 12);
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
        const down = Math.max(0, y0 - y1) / Math.max(1e-3, Math.hypot(x1 - x0, y1 - y0));
        g.lineWidth = s * (.105 + .04 * down + .012 * Math.sin(i * 1.7 + pass)) * (pass ? .8 : 1);
        g.globalAlpha = pass ? .6 : 1;
        g.beginPath();
        g.moveTo(ox + x0 * s + pass * 1.5, oy - y0 * s);
        g.lineTo(ox + x1 * s + pass * 1.5, oy - y1 * s);
        g.stroke();
      }
    }
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function textTexture(draw, w = 256, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// Tôle d'aluminium larmée (seuil, marchepied).
let diamondTex;
export function diamondPlate() {
  if (diamondTex) return diamondTex;
  diamondTex = textTexture((g, w, h) => {
    g.fillStyle = '#9ea2a4'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? 8 : 0; x < w; x += 16) {
      g.save(); g.translate(x + 4, y + 8); g.rotate((y / 16) % 2 ? .7 : -.7);
      g.fillStyle = '#c9cdcf'; g.fillRect(-5, -1.5, 10, 3);
      g.fillStyle = '#6f7375'; g.fillRect(-5, 1.5, 10, 1);
      g.restore();
    }
  }, 128, 128);
  diamondTex.wrapS = diamondTex.wrapT = T.RepeatWrapping;
  return diamondTex;
}

// ---------------------------------------------------------------- canot rotomoulé (Louisette, bateau rouge)
// Contour à étrave ronde, fond de coque et retour du plat-bord vers la
// baignoire. Toutes les bandes suivent la même courbe, du tableau au tableau.
function dinghyShape(L,B) {
  const shape = [[.5,0],[.495,.39],[.467,.714],[.405,.904],[.264,.991],[0,1],
    [-.285,.971],[-.443,.902],[-.498,.761],[-.5,.483],[-.5,0]];
  const path = new T.CatmullRomCurve3(shape.map(([x,z])=>V(x*L,0,z*B)));
  path.arcLengthDivisions=512;
  const length = path.getLength();
  const point = (t,y,inset=0) => {
    const p = path.getPointAt(Math.min(1,Math.abs(t)));
    p.z *= Math.sign(t);
    const rise = .051*Math.pow(Math.max(0,2*p.x/L),3)+.058*Math.pow(Math.max(0,-2*p.x/L),6);
    return V(p.x*(1-2*inset/L), y+rise*Math.min(1,1.9*y), p.z*(1-inset/B));
  };
  return {point,length};
}

export const CANOT_VERT = {L:2.46,B:.858};
export const CANOT_ROUGE = {L:3.1,B:.72};

export function createDinghy({L=CANOT_VERT.L, B=CANOT_VERT.B, color=0x304846, inner=0x2d4944, name=false,
                             motor=false, plank=true, hump=true}={}) {
  const {point, length} = dinghyShape(L,B);
  const m = model();
  // La coque se resserre au-dessus du liston pour laisser le passage du bout.
  const rail = [
    [.017,.215],[.029,.161],[.071,.127],[.138,.061],[.186,.027],[.218,.014],
    [.231,.009],[.238,-.005],[.259,-.004],[.265,.008],[.32,.014],[.392,.03],
    [.444,.052],[.481,.088],[.501,.13],[.505,.159],[.513,.172],[.537,.18],
    [.541,.193],[.529,.21],[.48,.21],[.393,.204],[.193,.233],[.127,.254],[.098,.293],
  ];
  const band = (a,b,base,kind,inv) => {
    const g=m.grid((u,v)=>{
      const f=mix(a,b,v), i=Math.min(b-1,Math.floor(f));
      const [y,d] = rail[i], [Y,D] = rail[i+1];
      return point(u*2-1,mix(y,Y,f-i),mix(d,D,f-i));
    },160,b-a,[inv?-1:1,0,0],base,kind);
    const c=g.attributes.color;
    for(let i=0;i<c.count;i++){
      const y=g.attributes.position.getY(i);
      const shade = .39+.61*T.MathUtils.smoothstep(y,.07,.5);
      c.setXYZ(i,c.getX(i)*shade,c.getY(i)*shade,c.getZ(i)*shade);
    }
  };
  band(0,6,color,'trim',false);
  band(6,19,color,'body',false);
  band(19,24,inner,'body',true);
  // Sole, moulures antidérapantes et nervures du fond.
  for(const [h,d] of [[.017,.215],[.098,.293]]){
    m.grid((u,v)=>{
      const p=point(u*2-1,h,d);
      return V(p.x*v,p.y,p.z*v);
    },128,4,[0,h>.05?1:-1,0],h>.05?inner:color,'trim');
  }
  for(const s of [-1,1]) for(let i=0;i<6;i++) {
    m.box([-.037,.104,s*(.211+i*.044)],[1.624-i*.068,.018,.021],inner,'body',.008);
  }
  m.box([-L*.421,.236,0],[.233,.331,B*1.35],inner,'body',.084);
  if(hump) {
    // Caisson longitudinal galbé, avec gorges à la jonction au plancher.
    m.box([.084,.224,0],[1.421,.28,.369],inner,'body',.099);
    m.box([.074,.12,0],[1.471,.069,.439],color,'body',.031);
    m.box([.175,.371,0],[1.185,.043,.337],inner,'body',.021);
  }
  for(const side of [-1,1]) {
    m.box([-L*.46,.509,side*.389],[.185,.177,.289],color,'body',.049);
    const x=-L*.456;
    m.cylinder([x,.595,side*.379],[x,.607,side*.379],.039,0x939b95,'chrome');
    m.cylinder([x,.607,side*.379],[x,.609,side*.379],.027,0x161b1f,'rubber');
  }
  // Les oreilles et le cordage font le tour de la proue, au-dessus du nom.
  const eyes = [-.797,-.578,-.36,-.247,-.14,.074,.226,.36,.578,.797];
  const off = (t,bias=0) => point(t,.489+bias,.074+bias*.93);
  const rope=[];
  for(let i=0;i<eyes.length;i++){
    const a=eyes[i],b=eyes[i+1],p=off(a);
    m.add(new T.SphereGeometry(1,14,9).scale(.041,.045,.041),color,'body',p.toArray());
    m.cylinder(point(a,.49,.032),point(a,.49,.026),.019,0x253534,'trim',14);
    if(b!=null)for(let k=0;k<12;k++) {
      const t=k/12, sag=(Math.abs(a)<.15&&Math.abs(b)<.15 ? .009 : .026)*Math.sin(t*Math.PI);
      const q=off(mix(a,b,t),-sag);
      q.x*=1.011; q.z*=1.016;
      rope.push(q);
    }
  }
  rope.push(off(eyes.at(-1)));
  m.line(rope,.0086,0xe6e1d4,'rubber',7);
  for(const t of [-.346,.346]) {
    const a=point(t,.524,.105);
    m.cylinder(a,a.clone().add(V(0,.026,0)),.037,0xb6b8af,'chrome',18);
    m.cylinder(a.clone().add(V(0,.026,0)),a.clone().add(V(0,.028,0)),.021,0x192329,'rubber');
  }
  const towing = point(.071,.207,-.006);
  m.add(new T.TorusGeometry(.034,.009,9,24),0xadb4b5,'chrome',towing.toArray(),[0,-.31,0]);
  const boat = m.finish('canot');
  if (name) {
    const mat=new T.MeshStandardMaterial({map:nameTexture(),alphaTest:.42,side:T.DoubleSide,
      roughness:.49,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
    const label=loft((u,v)=>{
      const y=.249+v*.191;
      const i=v<.08?8:v<.36?9:v<.71?10:v<.947?11:12;
      const [a,d]=rail[i],[b,e]=rail[i+1];
      // Le nom suit l'arrondi du nez et se lit de gauche à droite depuis la berge.
      return point((.5-u)*.713/length-.066,y,mix(d,e,(y-a)/(b-a))-.004);
    },52,19,[.5,.5,V(1,0,0)],true);
    boat.add(new T.Mesh(label,mat));
    boat.userData.towing=towing;
  }
  if (plank) {
    const woodMap = textTexture((c,w,h)=>{
      const r=seeded(566);
      c.fillStyle='#b79877';c.fillRect(0,0,w,h);
      for(let j=0;j<800;j++){
        c.strokeStyle=r()<.5?'rgba(75,49,26,.17)':'rgba(224,190,141,.28)';
        c.lineWidth=.2+r()*1.14;
        const x=r()*w, y=r()*h;
        c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*w*.22,y+r()*4-2);c.stroke();
      }
    },512,88);
    const wood=new T.MeshStandardMaterial({map:woodMap,roughness:.71});
    const plankMesh = new T.Mesh(new RoundedBoxGeometry(1.19,.041,.176,2,.009),wood);
    plankMesh.rotation.y=1.584;
    plankMesh.position.set(-L*.287,.414,0);
    boat.add(plankMesh);
    const plate = new T.Mesh(new RoundedBoxGeometry(.024,.121,.343,2,.008),
      new T.MeshStandardMaterial({color:0xb1b5b4,map:diamondPlate(),roughness:.48,metalness:.36}));
    plate.position.set(-L*.5+.207,.471,0);
    boat.add(plate);
    const blocks=model();
    for(const s of [-1,1]) {
      blocks.box([-L*.287,.364,s*.49],[.147,.071,.213],0x835b3c,'trim',.011);
      for(const dx of [-.054,.054]){
        const x=-L*.287+dx;
        blocks.cylinder([x,.433,s*.514],[x,.437,s*.514],.008,0x807d72,'chrome');
      }
    }
    boat.add(blocks.finish('banc'));
  }
  const sternHeight=.511;
  // Moteur hors-bord sur le tableau.
  if (motor) {
    // Fermer la baignoire dans le retour du plat-bord. Reprendre le
    // profil de la coque, y compris la tonture, avec 1 cm de prise
    // dans la paroi. Ce couvercle écrit seulement dans la profondeur.
    const [hauteur,retrait]=rail[20];
    const contour=[0,hauteur,0], triangles=[];
    for(let i=0;i<160;i++) {
      const p=point(i/80-1,hauteur,retrait-.01);
      contour.push(p.x,p.y,p.z);
      triangles.push(0,1+(i+1)%160,i+1);
    }
    const couvercle=new T.BufferGeometry();
    couvercle.setAttribute('position',new T.Float32BufferAttribute(contour,3));
    couvercle.setIndex(triangles);
    boat.userData.masqueEau=couvercle;
    boat.userData.assise = new T.Vector3(-L*.287,.4345,hump?-.354:-.27);
    const m = new T.Group();
    const cowl = new T.Mesh(new RoundedBoxGeometry(.42, .36, .3, 4, .08), new T.MeshStandardMaterial({color: 0xe4e4e0, roughness: .35}));
    cowl.position.set(-.12, .32, 0);
    const band = new T.Mesh(new RoundedBoxGeometry(.43, .1, .31, 3, .03), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .5}));
    band.position.set(-.12, .15, 0);
    const leg = new T.Mesh(new RoundedBoxGeometry(.12, .75, .08, 2, .03), new T.MeshStandardMaterial({color: 0x2a2c2f, roughness: .5}));
    leg.position.set(-.08, -.28, 0);
    const bracket = new T.Mesh(new T.BoxGeometry(.1, .14, .14), new T.MeshStandardMaterial({color: 0x2a2c2f, roughness: .5}));
    bracket.position.set(.02, .05, 0);
    const tiller = new T.Mesh(new T.CylinderGeometry(.022, .022, .5, 8), new T.MeshStandardMaterial({color: 0x1d1f22, roughness: .6}));
    tiller.rotation.z = Math.PI / 2 - .25;
    tiller.position.set(.22, .3, 0);
    m.add(cowl, band, leg, bracket, tiller);
    m.position.set(-L / 2 - .05, sternHeight - .05, 0);
    boat.add(m);
    // Le moteur pivote sur sa chaise pour barrer ; la poignée (bout de la barre) dans le repère du moteur.
    boat.userData.motor = m;
    // Point de prise mesuré sur la barre, à une demi-paume du bout.
    boat.userData.tillerTip = new T.Vector3(0,-.196,0).applyEuler(tiller.rotation).add(tiller.position);
  }
  boat.userData.size = {halfL: L / 2, halfW: B + .06};
  return boat;
}

// ---------------------------------------------------------------- pédalo
// Deux flotteurs à bouchains souples et pont moulé. La coque remonte sous
// l'étrave, avec un liston, deux baignoires, la transmission et le capot arrière.
export function createPedalo({hull=0xf2f1ec, hood=0xc8202c, number=null, flag=false, detail=true, pilot=false}={}) {
  const m=model();
  const H=1.41, B=.789, cream=0xf0f0eb, steel=0x9ca7a9, rubber=0x272d31;
  const lower = new T.Color(hull).multiplyScalar(.82);
  const dark = new T.Color(hull).multiplyScalar(.43);
  const pow = (v,p) => Math.sign(v)*Math.pow(Math.abs(v),p);
  const across = u => Math.sqrt(Math.max(0,1-Math.abs(2*u-1)**8));
  for (const s of [-1,1]) {
    const section = (u,v) => {
      const t=2*u-1, a=v*2*Math.PI;
      const end=across(u), lift=.218*Math.max(0,t)**3+.06*Math.max(0,-t)**4;
      const cy=.262+.62*lift;
      return V(t*H,cy+(.242-lift*.38)*end*pow(Math.sin(a),.634),
        s*(.488-.057*t*t+.302*end*pow(Math.cos(a),.612)));
    };
    m.grid(section,detail ? 56 : 33,detail ? 32 : 20,[0,-1,0],lower,'body');
  }
  m.box([-.013,.411,0],[2.655,.208,1.502],hull,'body',.098);
  m.box([-.012,.512,0],[2.734,.079,1.598],hull,'body',.039);
  // Liston continu dans le joint des deux demi-coques.
  for(const s of [-1,1]){
    const points=[[-1.33,.516,s*.616],[-1.272,.511,s*.742],[-1.17,.503,s*.794],
      [.724,.503,s*.793],[1.191,.507,s*.791],[1.346,.536,s*.679],[1.397,.544,s*.584]];
    m.line(points,.0168,rubber,'rubber',6);
    m.line(points.map(([x,y,z])=>[x,y+.018,z]),.0095,steel,'chrome',5);
    // Flanc creux et banquette avant avec prises moulées.
    m.box([.118,.608,s*.729],[2.361,.201,.151],hull,'body',.063);
    m.box([.989,.664,s*.692],[.511,.211,.144],hull,'body',.068);
    m.box([-.598,.697,s*.705],[.597,.35,.167],hull,'body',.08,[0,0,-.268]);
    m.box([-.181,.543,s*.335],[.56,.116,.557],hull,'body',.049);
    m.box([-.437,.727,s*.338],[.124,.446,.559],hull,'body',.061,[0,0,.207]);
    m.box([.443,.561,s*.345],[.799,.023,.54],dark,'trim',.011);
    m.box([.453,.581,s*.345],[.704,.018,.446],lower,'rubber');
    m.line([[-.894,.826,s*.716],[-.81,.928,s*.723],[-.472,.925,s*.727],
      [-.349,.777,s*.723]],.015,steel,'chrome',7);
    if(detail) {
      for(let j=0;j<9;j++) m.box([.207+j*.061,.593,s*.345],[.018,.012,.379],hull,'trim');
      for(const x of [-.333,.307,.929]) m.cylinder([x,.581,s*.796],[x,.581,s*.805],.009,steel,'chrome');
      if(pilot&&s===-1)continue;
      const crank = s*.071;
      for(const z of [.203,.472]) {
        const d=(z<.4 ? -1 : 1);
        m.cylinder([.475,.762,s*z],[.475+d*crank,.762-.068*d,s*z],.014,steel,'chrome');
        m.box([.475+d*crank,.762-.068*d,s*z],[.092,.047,.124],rubber,'rubber',.014,[0,0,.17*d]);
      }
    }
  }
  m.box([-.998,.611,0],[.73,.178,1.478],hull,'body',.088);
  m.box([.289,.626,0],[1.708,.247,.165],hull,'body',.078);
  m.cylinder([.475,.762,-.608],[.475,.762,.608],.019,steel,'chrome');
  // Coiffe arrondie du pédalier et poignée jaune.
  m.box([.511,.726,0],[.504,.295,.144],hull,'body',.071);
  m.line([[.862,.61,.039],[.873,.806,.019],[.839,.891,.012],[.671,.92,.008]],
    .025,0xe39c21,'body',9);
  m.cylinder([.626,.93,.003],[.771,.908,.011],.036,0xe4a227,'trim',14);
  // Pontage avant, puits d'amarrage et gorge du cordage.
  m.box([1.116,.629,0],[.556,.191,1.473],hull,'body',.095);
  m.box([1.313,.724,0],[.166,.077,1.269],hull,'body',.038);
  m.line([[1.217,.735,-.654],[1.339,.761,-.598],[1.352,.764,-.348],
    [1.352,.767,.347],[1.339,.761,.598],[1.217,.735,.654]],.023,hull,'body',8);
  if (detail) {
    for(const z of [-.333,.333]) {
      // Gorge évasée, rainure noire et bague métallique noyée dans le pontage.
      m.grid((u,v)=>{
        const a=u*Math.PI*2,r=.044+.132*v;
        return V(1.122+r*Math.sin(a)*.95,.725+.042*Math.sin(Math.PI*v),z+r*Math.cos(a));
      },32,9,[0,1,0],hull,'body');
      m.cylinder([1.122,.721,z],[1.122,.729,z],.05,rubber,'trim',20);
      m.add(new T.TorusGeometry(.041,.007,7,21),steel,'chrome',[1.122,.737,z],[Math.PI/2,0,0]);
      m.cylinder([1.122,.731,z-.024],[1.122,.746,z+.026],.012,steel,'chrome');
    }
    m.line([[.46,.658,-.709],[.707,.714,-.66],[.877,.764,-.593],[1.074,.744,-.594],
      [1.306,.791,-.54],[1.402,.718,-.564],[1.433,.317,-.59]],.013,0xb7af97,'trim',7);
    m.box([1.291,.771,-.557],[.116,.022,.054],steel,'chrome',.01);
    m.cylinder([1.29,.784,-.612],[1.289,.785,-.466],.012,steel,'chrome');
  }
  const hx=-.911,hy=.652,R=.367,W=1.361;
  const capPoint=(t,v,d=0)=>V(hx+(R+d)*Math.sin(t),hy+(R+d)*Math.cos(t),v);
  function patch(lo,hi,n0,n1,d,tint) {
    m.grid((u,v)=>capPoint(mix(lo,hi,u),mix(n0,n1,v),d),25,2,[0,1,0],tint,'body');
  }
  patch(-1.571,1.571,-W/2,W/2,0,hood);
  for(const s of [-1,1]) {
    m.grid((u,v)=>{
      const p=capPoint(Math.PI*(u-.5),s*W/2);
      return V(hx+v*(p.x-hx),hy+(p.y-hy)*v,p.z);
    },24,3,[0,0,s],hood,'body');
    patch(-1.571,1.571,s*(W/2-.078),s*(W/2-.058),.0015,new T.Color(hood).multiplyScalar(.74));
    m.box([hx,.624,s*.665],[.903,.062,.083],hood,'body',.03);
  }
  m.cylinder([hx+.291,hy+.29,-.665],[hx+.291,hy+.29,.665],.016,steel,'chrome');
  const g=m.finish('pédalo');
  if (number!=null) {
    const tex=textTexture((c,w,h)=>{
      c.fillStyle='#eeeae5'; c.fillRect(0,0,w,h);
      c.fillStyle='#151a23'; c.textAlign='center'; c.textBaseline='middle';
      c.font='900 157px Arial'; c.fillText(String(number),w/2,h*.536);
    },192,192);
    const label=loft((u,v)=>capPoint(.98-v*1.11,(u-.5)*.367,.004),4,16,[.5,.5,V(0,1,0)],true);
    g.add(new T.Mesh(label,new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.43})));
  }
  if(flag){
    const pole = new T.Group();
    pole.add(new T.Mesh(bar(V(0,0,0),V(0,1.416,0),.011),
      new T.MeshStandardMaterial({color:steel,roughness:.28,metalness:.61})));
    const q=loft((u,v)=>V(-u*(.189-.126*v),.651+.762*v,
      (-.273+.206*v)*u+(.029+.033*u)*Math.sin(7*u+v*2)*u),18,14,null,true);
    const fabric=textTexture((c,w,h)=>{
      c.fillStyle='#f6f1e7';c.fillRect(0,0,w,h);
      c.fillStyle='#b4222c';c.beginPath();c.moveTo(w,.34*h);c.lineTo(0,.63*h);c.lineTo(w,.72*h);c.fill();
    },128,256);
    pole.add(new T.Mesh(q,new T.MeshStandardMaterial({map:fabric,side:T.DoubleSide,roughness:.92})));
    pole.position.set(1.165,.679,.651);pole.rotation.x=-.217;pole.rotation.z=.014;
    g.add(pole);
    const lettering=textTexture((c,w,h)=>{
      c.font='bold italic 56px Arial';c.fillStyle='#253851';c.textAlign='center';
      c.fillText('BLUMARINE',w/2,h*.8,w*.96);
    },384,78);
    const badge=new T.Mesh(new T.PlaneGeometry(.384,.086),
      new T.MeshStandardMaterial({map:lettering,alphaTest:.3,roughness:.56}));
    badge.position.set(.991,.656,.811);
    g.add(badge);
  }
  if(pilot){
    const cranks=[];
    for(const z of [-.204,-.472]){
      const arm=model();
      arm.cylinder([0,0,0],[.097,0,0],.014,steel,'chrome');
      const crank=arm.finish('Manivelle');
      crank.position.set(.475,.762,z);
      const pedal=new T.Mesh(new RoundedBoxGeometry(.092,.044,.124,2,.014),new T.MeshStandardMaterial({color:rubber}));
      pedal.position.x=.097;crank.add(pedal);g.add(crank);
      cranks.push([crank,pedal]);
    }
    const appuis=g.userData.pedales=cranks.map(()=>({point:V(),angle:0}));
    g.userData.spin=phase=>cranks.forEach(([crank,pedal],i)=>{
      crank.rotation.z=phase+(1-i)*Math.PI;
      const appui=appuis[i];
      appui.point.copy(pedal.position).applyEuler(crank.rotation).add(crank.position);
      appui.angle=.5+.321*Math.sin(crank.rotation.z);
      pedal.rotation.z=appui.angle-crank.rotation.z;
    });
  }
  g.userData.size={halfL:H,halfW:B};
  return g;
}


// ---------------------------------------------------------------- Optimist
// Prame de 2,31 x 1,13 m : fond plat à bouchains vifs, tableaux plats à l'avant (étroit) et à l'arrière.
export function createOptimist({trolley = false, hull = 0xf3f3ef} = {}) {
  const g = new T.Group();
  const L = 2.31;
  const bs = u => .5 + .065 * Math.sin(Math.PI * u) - .2 * u * u;
  const k = u => .05 * (2 * u - 1) ** 2 + .1 * u ** 3;
  const sh = u => .36 + .06 * u;
  const point = (u, s) => {
    const a = Math.abs(s), b = bs(u), bc = b - .1;
    if (a < .55) return V((u - .5) * L, k(u), bc * s / .55);
    const t = (a - .55) / .45;
    return V((u - .5) * L, k(u) + (sh(u) - k(u)) * t, Math.sign(s) * (bc + (b - bc) * t));
  };
  const shell = loft((u, v) => point(u, v * 2 - 1), 20, 22, [.5, 0, V(0, -1, 0)]);
  g.add(new T.Mesh(shell, new T.MeshStandardMaterial({color: hull, roughness: .35, side: T.FrontSide})),
    new T.Mesh(shell, new T.MeshStandardMaterial({color: 0xd8d9d4, roughness: .5, side: T.BackSide})));
  for (const u of [0, 1]) {
    const pts = [];
    for (let i = 0; i <= 22; i++) pts.push(point(u, i / 11 - 1));
    const c = V((u - .5) * L, (k(u) + sh(u)) / 2, 0), pos = [];
    for (let i = 0; i < 22; i++) pos.push(...c.toArray(), ...pts[i].toArray(), ...pts[i + 1].toArray());
    const tg = new T.BufferGeometry();
    tg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    tg.computeVertexNormals();
    g.add(new T.Mesh(tg, new T.MeshStandardMaterial({color: hull, roughness: .35, side: T.DoubleSide})));
  }
  // Liston de plat-bord gris, banc de mât, puits de dérive, deux sacs de flottabilité.
  const grey = new T.MeshStandardMaterial({color: 0x8d9094, roughness: .5});
  const rim = [];
  for (let i = 0; i <= 20; i++) rim.push(point(i / 20, 1));
  for (let i = 20; i >= 0; i--) rim.push(point(i / 20, -1));
  g.add(new T.Mesh(tube(rim, .018, 6, true, 2), grey));
  const thwart = new T.Mesh(new T.BoxGeometry(.2, .03, 2 * bs(.62) - .02), new T.MeshStandardMaterial({color: 0xe8e8e3, roughness: .4}));
  thwart.position.set((.62 - .5) * L, sh(.62) - .03, 0);
  const box = new T.Mesh(new T.BoxGeometry(.4, .25, .08), new T.MeshStandardMaterial({color: 0xe8e8e3, roughness: .4}));
  box.position.set((.5 - .5) * L, k(.5) + .13, 0);
  g.add(thwart, box);
  const bag = new T.MeshStandardMaterial({color: 0x3c5f8c, roughness: .8});
  for (const z of [-.33, .33]) {
    const b = new T.Mesh(new RoundedBoxGeometry(.7, .2, .18, 3, .07), bag);
    b.position.set(-.05, k(.45) + .14, z);
    g.add(b);
  }
  if (trolley) {
    const alu = new T.MeshStandardMaterial({color: 0xb9bdc0, roughness: .35, metalness: .7});
    const tyre = new T.MeshStandardMaterial({color: 0x1b1c1e, roughness: .85});
    const t = new T.Group();
    for (const z of [-.3, .3]) t.add(new T.Mesh(bar(V(-.9, .32, z), V(.75, .32, z), .02), alu));
    t.add(new T.Mesh(bar(V(-.1, .2, -.62), V(-.1, .2, .62), .018), alu));
    for (const z of [-.3, .3]) t.add(new T.Mesh(bar(V(-.1, .2, z), V(-.1, .32, z), .018), alu));
    t.add(new T.Mesh(bar(V(.75, .32, 0), V(1.55, .62, 0), .02), alu));
    for (const z of [-.66, .66]) {
      const w = new T.Mesh(new T.CylinderGeometry(.2, .2, .1, 20), tyre);
      w.rotation.x = Math.PI / 2;
      w.position.set(-.1, .2, z);
      t.add(w);
    }
    t.position.y = -.34;
    g.add(t);
    g.userData.lift = .34;
  }
  g.userData.size = {halfL: L / 2, halfW: .57};
  return g;
}

// ---------------------------------------------------------------- catamaran de sport
// Deux coques de 5 m à forte quête, poutres en aluminium, trampoline noir, mât profilé de 8 m, étai et haubans.
export function createCatamaran(rigged=false, liston=0x2c5aa0) {
  const g = new T.Group();
  const L = 5.0, beam = 2.3;
  const white = new T.MeshStandardMaterial({color: 0xf4f4f1, roughness: .28});
  // Profil d'une coque de Dart 16 : tonture qui remonte nettement vers l'étrave (haute et presque verticale), tableau
  // bas, quille cintrée (fond relevé aux deux bouts), bordé le plus large un peu en arrière du milieu.
  const half = u => .21 * Math.pow(Math.sin(Math.PI * (.06 + .94 * u)), .5) * (1 - .35 * u * u);
  const deck = u => .5 + .08 * u + .22 * Math.pow(u, 4);
  const keel = u => .02 + .2 * Math.pow(Math.max(0, 2 * u - 1.1), 2) + .1 * Math.pow(Math.max(0, .35 - u) / .35, 2);
  const e = 2.4;
  const sp = (x, p) => Math.sign(x) * Math.pow(Math.abs(x), p);
  const hullGeo = loft((u, v) => {
    const uu = .01 + .98 * u, phi = v * Math.PI * 2, y0 = keel(uu), y1 = deck(uu), hw = Math.max(.008, half(uu));
    // Coque asymétrique : un peu plus pleine côté extérieur, étrave droite.
    return V((uu - .5) * L, (y0 + y1) / 2 + (y1 - y0) / 2 * sp(Math.sin(phi), 2 / e), hw * sp(Math.cos(phi), 2 / e));
  }, 44, 24, [.5, .25, V(0, 1, 0)]);
  // Fermer le tableau et l'étrave avec les points exacts de chaque
  // couple terminal. Les arêtes gardent une normale franche.
  const bouts = [];
  const pos = hullGeo.attributes.position;
  for (const i of [0,44]) {
    const milieu = V().fromBufferAttribute(pos,i).lerp(V().fromBufferAttribute(pos,12*45+i),.5);
    for (let j=0;j<24;j++) {
      const a=V().fromBufferAttribute(pos,j*45+i), b=V().fromBufferAttribute(pos,(j+1)*45+i);
      bouts.push(...milieu.toArray(),...(i?b:a).toArray(),...(i?a:b).toArray());
    }
  }
  const fonds = new T.BufferGeometry();
  fonds.setAttribute('position',new T.Float32BufferAttribute(bouts,3));
  fonds.computeVertexNormals();
  const tillers = [];
  const alu0 = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
  for (const z of [-beam / 2, beam / 2]) {
    const h = new T.Mesh(hullGeo, white);
    h.position.z = z;
    const fond = new T.Mesh(fonds,white);
    fond.position.z = z;
    g.add(h,fond);
    // Liston le long du pont.
    const stripe = [];
    for (let i = 0; i <= 30; i++) { const u = .02 + .96 * i / 30; stripe.push(V((u - .5) * L, deck(u) - .06, z + Math.sign(z) * (half(u) + .003))); }
    g.add(new T.Mesh(tube(stripe, .012, 4, false, 2), new T.MeshStandardMaterial({color: liston, roughness: .4})));
    // Safran relevé (bateau à terre) : la mèche, une chape noire fixée au tableau par deux ferrures, porte la pale qui
    // pivote vers l'arrière ; la barre part du haut de la chape vers l'avant (vérificateur : pales qui semblaient flotter).
    const dark = new T.MeshStandardMaterial({color: 0x23262a, roughness: .45});
    const pivot = new T.Group();
    pivot.position.set(-L / 2 - .07, deck(0) - .02, z);
    const stock = new T.Mesh(new T.BoxGeometry(.1, .32, .07), dark);
    stock.position.y = -.08;
    pivot.add(stock);
    const blade = new T.Mesh(new RoundedBoxGeometry(.26, .8, .025, 2, .01).translate(0, -.42, 0), dark);
    blade.rotation.z = rigged ? -.06 : -1.25;
    pivot.add(blade);
    pivot.name="safran";
    g.add(pivot);
    for (const y of [.12, .42]) {
      const pin = new T.Mesh(new T.BoxGeometry(.09, .035, .05), alu0);
      pin.position.set(-L / 2 - .02, y, z);
      g.add(pin);
    }
    tillers.push(V(-L / 2 - .07, deck(0) + .1, z));
  }
  // Barres de safran et barre de liaison en travers (alu), qui relie les deux barres à 60 cm du tableau.
  {
    const a = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
    const ends = tillers.map(t => V(t.x + .6, t.y + .02, t.z * .92));
    tillers.forEach((t, i) => g.add(new T.Mesh(bar(t, ends[i], .016, 6), a)));
    g.add(new T.Mesh(bar(ends[0], ends[1], .014, 6), a));
  }
  const alu = new T.MeshStandardMaterial({color: 0xc5c9cc, roughness: .3, metalness: .75});
  const xf = .9, xr = -1.55;
  for (const x of [xf, xr]) g.add(new T.Mesh(bar(V(x, deck(.5 + x / L) + .02, -beam / 2), V(x, deck(.5 + x / L) + .02, beam / 2), .05, 12), alu));
  // Trampoline tendu entre les poutres et les coques.
  const tramp = new T.Mesh(new T.PlaneGeometry(xf - xr, beam - .3), new T.MeshStandardMaterial({color: 0x26292d, roughness: .85, side: T.DoubleSide}));
  tramp.rotation.x = -Math.PI / 2;
  tramp.position.set((xf + xr) / 2, deck(.45) - .01, 0);
  g.add(tramp);
  // Mât (un peu de quête vers l'arrière), étai vers la patte d'oie entre les étraves, haubans vers les coques.
  const mastFoot = V(xf, deck(.68) + .05, 0), H = 8.0, rake = .07;
  const mastTop = V(xf - H * rake, mastFoot.y + H, 0);
  g.add(new T.Mesh(bar(mastFoot, mastTop, .045, 10), alu));
  const wire = new T.MeshStandardMaterial({color: 0x8e9295, roughness: .4, metalness: .8});
  const hounds = mastTop.clone().lerp(mastFoot, .12);
  const bridle = V(L / 2 - .3, deck(.95) + .3, 0);
  g.add(new T.Mesh(bar(hounds, bridle, .004, 4), wire));
  for (const z of [-beam / 2, beam / 2]) {
    g.add(new T.Mesh(bar(bridle, V(L / 2 - .15, deck(.97), z), .004, 4), wire));
    g.add(new T.Mesh(bar(hounds, V(.15, deck(.53) + .02, z), .004, 4), wire));
  }
  // Bôme, bordée, posée de travers.
  const boomA = V(xf - .1, mastFoot.y + .7, 0), boomB = V(xf - 2.6, mastFoot.y + .55, .4);
  if(!rigged)g.add(new T.Mesh(bar(boomA, boomB, .035, 8), alu));
  g.userData.size = {halfL: L / 2, halfW: beam / 2 + .2};
  return g;
}
