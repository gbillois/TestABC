// Depuis la rive amont, les deux caissons vert de gris, les paliers
// et le treillis galvanisé sont visibles au-dessus de la ligne d'eau.
// Les pièces de manœuvre sont une interprétation de la photo du club.
import * as T from 'three';
import {model} from './models.js';
import {barrage,bajoyers} from './hydrologie.js';
import {chute} from './courant.js';

function maconnerie(){
  const m=new T.MeshStandardMaterial({roughness:.846,vertexColors:true});
  m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 vPile;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvPile=position;');
    s.fragmentShader=/* glsl */`
      varying vec3 vPile;
      float grain(vec2 p){
        vec3 n=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        n+=dot(n,n.yzx+33.33);
        return fract((n.x+n.y)*n.z);
      }
      float bruit(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),mix(grain(i+vec2(0.,1.)),grain(i+1.),f.x),f.y);
      }
    `+s.fragmentShader.replace('#include <color_fragment>',/* glsl */`
      #include <color_fragment>
      vec3 n=abs(normalize(cross(dFdx(vPile),dFdy(vPile))));
      vec2 p=n.y>.5?vPile.xz:vec2(n.x>.5?vPile.z:vPile.x,vPile.y);
      float y=vPile.y;
      float exposition=smoothstep(.555,1.39,vPile.z);
      float cote=mix(${barrage.amont.toFixed(3)},${barrage.aval.toFixed(3)},exposition);
      float coulee=bruit(p*vec2(8.102,1.1))*.58+.42*bruit(p*vec2(21.3,1.5));
      float relief=.61*bruit(p*2.7)+.39*bruit(p*12.23);
      float embrun=smoothstep(.78,1.58,vPile.z)*(1.-smoothstep(2.4,6.1,vPile.z));
      float humidite=1.-smoothstep(-.1,.48+1.52*embrun,y-cote+.24*(relief-.5)+.28*(coulee-.47));
      float lichen=smoothstep(.53,.87,relief*.86+coulee*.34);
      vec2 mesure=p*vec2(.73,1.23);
      vec2 joint=.5-abs(fract(mesure)-.5);
      float largeur=max(.003,length(fwidth(mesure)));
      float coffrage=(1.-smoothstep(.0,.004+largeur,min(joint.x,joint.y)))*(1.-smoothstep(.012,.065,largeur));
      float fin=mix(.5,bruit(p*127.),1.-smoothstep(.002,.021,largeur));
      diffuseColor.rgb*=.49+.37*relief+.29*coulee+.32*fin-.23*coffrage;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.35,.385,.262),humidite);
      float depot=bruit(vec2(vPile.z*1.163+vPile.x*.19,y*.417))*(1.-n.y);
      float mousse=smoothstep(.23,.76,depot+.35*humidite)*smoothstep(1.7,4.2,vPile.z);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.054,.072,.026),(.16+.51*humidite)*lichen+.32*mousse);
      diffuseColor.rgb*=1.-.33*embrun*(1.-smoothstep(-1.3,1.5,y))*(1.-n.y);
    `);
  };
  return m;
}

// Parement, lit de pose et arêtes chanfreinées. Les faces partagent les
// mêmes profils que la découpe des berges et du plan d'eau.
function construireCanal(structure,sol,beton,arase,fonce){
  for(const cote of [-1,1]){
    const c=cote>0?1:2;
    const profil=(rang,d,y)=>new T.Vector3(bajoyers[rang][c]+cote*d,y,bajoyers[rang][0]);
    const grandeurs=[
      [-.259,sol],[-.259,-.186],[-.306,-.153],[-.306,-.042],
      [-.267,0],[.26,0],[.302,-.039],[.302,-.181],[.245,-.192],[.245,sol]
    ];
    const point=(i,j)=>{
      const [d,y]=grandeurs[j];
      return profil(i,d,y===sol?sol:bajoyers[i][3]+y);
    };
    const dernier=bajoyers.length-1;
    for(let j=0;j<grandeurs.length-1;j++){
      const axe=j===4?[0,1,0]:[j<4?-cote:cote,j===3||j===5?1:0,0];
      structure.grid((s,t)=>point(Math.round(s*dernier),j+t),dernier,1,axe,
        j===0||j===8?beton:j===1||j===7?fonce:arase,'tissu');
    }
    // Fermer le nez côté rivière libre. Le bout opposé est dans la pile.
    structure.grid((s,t)=>profil(dernier,.49*(s-.5),T.MathUtils.lerp(sol,bajoyers[dernier][3],t)),1,1,[0,0,1],beton,'tissu');
    for(let i=1;i<dernier;i++){
      const [v,,,h]=bajoyers[i];
      structure.box([bajoyers[i][c],h+.001,v],[.548,.006,.014],fonce,'tissu');
    }
  }
}

// Un panneau soudé par travée, à maille rectangulaire. Le trait
// devient translucide lorsque la grille n'est plus résolue.
function treillis(longueur){
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.55,metalness:.18,
    color:0xbfc4be,transparent:true,opacity:.91,depthWrite:false,forceSinglePass:true});
  m.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 vFil;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvFil=position.xy;');
    s.fragmentShader='varying vec2 vFil;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 f=vFil*vec2(16.25,8.);
      vec2 l=abs(fract(f+.5)-.5), w=max(fwidth(f),vec2(.001));
      vec2 d=vec2(.034,.018);
      vec2 filet=1.-smoothstep(d-.6*w,d+.6*w,l);
      filet*=min(vec2(1.),2.3*d/w);
      filet=mix(filet,2.*d,smoothstep(.26,.87,w));
      diffuseColor.a*=1.-(1.-filet.x)*(1.-filet.y);
    `);
  };
  return new T.Mesh(new T.PlaneGeometry(longueur,.93),m);
}

export function deversoir(group,data,water,low){
  const {cx,cz,angle,tablier:H,amont,aval}=barrage;
  const g=new T.Group();
  g.position.set(cx,0,cz);g.rotation.y=-angle;
  g.name='barrage';
  const structure=model(),meca=model();
  const beton=0x9c9789,arase=0xbebbac,fonce=0x625e54;
  const pierre=(p,s,c=beton,r=0,a)=>structure.box(p,s,c,'tissu',r,a);
  const sol=aval-1.1;
  const longueur=32;
  // La chaussée reste libre entre les deux cours de la rambarde.
  pierre([0,H-.195,0],[longueur,.389,1.572],arase,.021);
  for(const z of [-.697,.697])pierre([0,H-.279,z],[longueur-.08,.113,.211],beton,.013);
  for(let i=1;i<10;i++)pierre([-16+3.2*i,H-.007,.0],[.018,.021,1.54],fonce);
  const zinc=0xbcc0bc,acier=0x626c6c,vert=0x366857,sarcelle=0x78a692,oxide=0x694e37;
  const tube=(p,q,r,c=zinc,n=10)=>meca.cylinder(p,q,r,c,'trim',n);
  const piece=(p,s,c=vert,r=0,a)=>meca.box(p,s,c,'trim',r,a);
  for(const e of [-1,1]){
    const v=e*.729;
    for(let i=0;i<=20;i++){
      const u=-15.948+i*1.595;
      piece([u,H+.52,v],[.047,1.056,.044],zinc);
      piece([u,H+.019,v],[.124,.033,.091],acier);
      for(const d of [-.04,.04])tube([u+d,H+.035,v],[u+d,H+.046,v],.011,zinc,6);
    }
    for(const y of [.072,1.017])piece([0,H+y,v],[31.938,.039,.037],zinc);
    tube([-16,H+1.069,v],[16,H+1.069,v],.031);
    const grille=treillis(31.87);
    grille.position.set(0,H+.549,v);grille.renderOrder=3;g.add(grille);
    for(const u of [-12.8,-6.4,0,6.4,12.8])
      tube([u-.055,H+1.069,v],[u+.055,H+1.069,v],.035,acier);
  }
  construireCanal(structure,sol,beton,arase,fonce);
  for(const u of [-14.25,-1.8,10.65]){
    // Piles depuis la fondation sous le niveau aval, même au centre.
    pierre([u,(sol+H-.4)/2,.072],[.78,H-.4-sol,5.057],beton,.054);
    pierre([u,H-.527,.01],[.893,.24,2.218],fonce,.022);
    pierre([u,aval+.06,.152],[.978,.801,5.218],fonce,.049);
    // Avant-bec arrondi côté arrivée d'eau.
    structure.cylinder([u,sol,-2.36],[u,H-.411,-2.36],.378,beton,'tissu',16);
    for(const v of [-1.77,1.83]){
      pierre([u,H-.398,v],[.835,.077,1.477],arase,.022);
      piece([u,H-.344,v],[.36,.052,.418],acier);
    }
    // Bras en caisson, axe, paliers et piston avec chape aux deux bouts.
    piece([u,H-.376,-1.894],[.736,.452,2.706],vert,.033,[.718,0,0]);
    for(const d of [-1,1]){
      const x=u+d*.367;
      piece([x,H-.376,-1.894],[.044,.365,2.63],sarcelle,.019,[.718,0,0]);
      for(const t of [-1.17,-.37,.38,1.169])
        piece([x+d*.034,H-.376-.658*t,-1.894+.753*t],[.036,.407,.071],acier,0,[.718,0,0]);
      tube([x,H+.24,-2.84],[x+.098*d,H+.24,-2.84],.113,acier);
      tube([x+.099*d,H+.24,-2.84],[x+.123*d,H+.24,-2.84],.057,oxide,8);
      const X=x+d*.062;
      tube([X,H+.224,-2.83],[X,H-.563,-1.38],.049,acier);
      tube([X,amont+.28,2.08],[X,H-.204,1.345],.103,vert);
      tube([X,amont-.63,2.532],[X,amont+.28,2.08],.064,zinc);
      piece([x,amont-.63,2.532],[.111,.363,.276],vert,.02);
      tube([x-.132,amont-.63,2.532],[x+.132,amont-.63,2.532],.089,acier);
      tube([X,amont-.63,2.532],[X+.098*d,amont-.63,2.532],.051,oxide);
      tube([x-.13,H-.204,1.345],[x+.13,H-.204,1.345],.079,acier);
    }
    piece([u,H+.419,-2.941],[.807,.069,.56],vert,.027,[.718,0,0]);
  }
  for(const [u,e] of [[-14.25,-1],[10.65,1]]){
    const w=e<0?1.713:5.198;
    pierre([u+e*(.316+w/2),H-1.732,0],[w,2.667,1.726],beton,.024);
    pierre([u+.672*e,.21,-2.832],[.46,1.54,4.86],beton,.029,[0,-e*.265,0]);
  }
  for(const u of [-8.025,4.425]){
    // Seuil sous la nappe et clapets. Aucun morceau opaque au-dessus du
    // plan amont qui couperait la lèvre du courant.
    piece([u,amont-.682,.265],[11.731,.12,1.813],vert,.018,[-.699,0,0]);
    tube([u-5.878,amont-.111,.944],[u+5.878,amont-.111,.944],.099,vert);
    pierre([u,(sol+amont-.274)/2,.38],[11.71,amont-.274-sol,1.2],fonce);
    for(let i=0;i<=12;i++)piece([u-5.68+i*.946,amont-.844,.344],[.085,.164,1.85],acier,0,[-.699,0,0]);
  }
  const ouvrage=structure.finish('piles-et-tablier');
  const mat=maconnerie();
  for(const o of ouvrage.children)o.material=mat;
  g.add(ouvrage,meca.finish('clapets-et-rambardes'));
  g.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true;}});
  chute(g,water,low);
  data.ponts.push((x,z)=>Math.abs(x-cx)<17&&Math.abs(z-cz)<9&&
    Math.abs(barrage.u(x,z))<=longueur/2&&Math.abs(barrage.v(x,z))<=.53?H:null);
  group.add(g);
}
