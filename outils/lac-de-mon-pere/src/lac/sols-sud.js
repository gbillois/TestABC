// Surfaces de l'avenue des Rives du Lac et de l'avenue du Breuil.
// Traits et couleurs sont peints directement dans la matière du terrain.
// Une même carte exclut les brins d'herbe et les troncs des équipements.
import * as T from 'three';
import {squareSud,cours,breuil} from './voirie-rives.js';
import {stade} from './sols-stade.js';
import {seeded} from './props/outils.js';

const largeur=224,hauteur=342;
const x1=-866,z1=134,h1=211;
const x2=-358,z2=270;
export const couleurVoie='#78716c',bordure='#a49e90',blanc='#e6e1d4';
const gravier='#b9a792',cour='#9e9184',trottoir='#888179';
const {cos,sin,PI}=Math;
export const azur='#80aea9';

// Palette du square repérée sur la verticale. La photo au sol permet de
// distinguer la partie souple du gravier et du revêtement stabilisé.
export const jeux={
  glissiere:[-323.73,333.04], ressorts:[[-321.98,329.92],[-318.95,333.62],[-322.01,336.86]],
  balancoires:[-322.47,345.61], cordage:[-317.25,344.42],
  abdos:[-310.29,340.1], barres:[-309.62,335.1]
};

function artiste(c){
  function trait(pts,couleur,w=0,rayon=0){
    c.beginPath();
    if(rayon>0){
      const dernier=pts.at(-1),p=pts[0];
      c.moveTo((p[0]+dernier[0])/2,(p[1]+dernier[1])/2);
      for(let i=0;i<pts.length;i++)c.arcTo(...pts[i],...pts[(i+1)%pts.length],rayon);
      c.closePath();
    }else{
      c.moveTo(...pts[0]);
      for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    }
    if(!w){c.closePath();c.fillStyle=couleur;c.fill();}
    else {c.strokeStyle=couleur;c.lineWidth=w;c.stroke();}
  }
  function rectangle(x,z,l,p,a,couleur){
    c.save();c.translate(x,z);c.rotate(a);c.fillStyle=couleur;
    c.fillRect(-l/2,-p/2,l,p);c.restore();
  }
  function ovale(x,z,l,p,a,couleur){
    c.beginPath();c.ellipse(x,z,l,p,a,0,2*PI);
    c.fillStyle=couleur;c.fill();
  }
  function passage(x,z,a,n=6,longueur=3.12,pas=.956){
    for(let i=0;i<n;++i){
      const d=(i-(n-1)*.5)*pas;
      rectangle(x-d*sin(a),z+d*cos(a),longueur,.486,a,blanc);
    }
  }
  function ombre(x,z,l,p,a=0){
    c.save();c.translate(x,z);c.rotate(a);c.scale(l,p);
    const s=c.createRadialGradient(0,0,.16,0,0,1);
    s.addColorStop(0,'rgba(40,26,12,.45)');s.addColorStop(.52,'rgba(47,30,18,.21)');s.addColorStop(1,'rgba(56,44,29,0)');
    c.fillStyle=s;c.fillRect(-1,-1,2,2);c.restore();
  }
  const route=(pts,w,teinte=couleurVoie)=>{
    trait(pts,trottoir,w+2.99);trait(pts,bordure,w+.352);
    trait(pts,'#625f5a',w+.11);trait(pts,teinte,w);
  };
  return {c,trait,rectangle,ovale,passage,ombre,route};
}

function square({c,trait,ovale,ombre,route,rectangle,passage}){
  // La chaussée du Breuil était confondue avec la cour en grave.
  route(breuil,6.17);
  trait(cours[2],trottoir);
  trait(cours[0],cour,0,1.12);
  c.save();
  c.clip();
  const rnd=seeded(637);
  for(let i=0;i<580;i++){
    const x=-230+58*rnd(),z=290+46*rnd();
    const r=.17+.78*rnd()**2;
    ovale(x,z,2.4*r,.598*r,-.5-.588*rnd(),
      rnd()>.54?'rgba(234,216,185,.139)':'rgba(55,40,31,.073)');
  }
  for(const d of [-.863,.863]){
    const b=[[-183,303.35+d],[-191.52,299.27+d],[-205.54,299.54+d],[-211.05,301+d],[-216.29,306.2+d],[-218.38,320+d]];
    for(const [w,a] of [[1.63,.042],[.861,.049],[.341,.069]])
      trait(b,'rgba(75,58,42,'+a+')',w);
  }
  c.restore();
  for(const [x,z,a] of [[-195.74,316.92,-.684],[-238.93,353.11,-.68],[-264.17,376.39,-.85]])
    passage(x,z,a,5,2.94,1.061);
  // Ruelle entre la promenade et les jeux, en boucle autour du square.
  const rue=[[-337.7,324.38],[-329.4,319.2],[-325.5,318.2],[-321.1,318.2],[-315.4,320.2],
    [-300.5,326.19],[-293.49,329.08],[-293.32,333.61],[-297.08,339.15],[-320.67,357.26],
    [-324.77,363.03],[-323.82,366.57],[-297.45,382.82],[-289.13,383.39],[-277.31,393.66]];
  trait(rue,bordure,5.63);trait(rue,'#766f6a',5.26);
  trait([[-337.2,361.34],[-335.77,366],[-323.8,366.57]],couleurVoie,5.26);
  trait([[-293.44,331.5],[-291.33,326.16]],'#bfaf92',1.81);
  trait(cours[1],trottoir);
  for(let i=0;i<7;i++)rectangle(-335.44+.389*i,329.85+2.52*i,4.78,.11,-.609,blanc);
  trait(squareSud,gravier,0,.767);
  // Souples en EPDM. Îlots crème sous le départ et l'arrivée du toboggan.
  trait([[-327.32,329.7],[-319.77,327.27],[-317.04,329.17],[-318.51,337.74],
    [-323.86,339.14],[-326.87,337.28]],'#b36c56',0,1.733);
  ovale(-324.15,333.2,2.031,2.77,.68,'#d7c396');
  ovale(-325.04,331.42,1.24,2.34,-.6,'#d7c396');
  for(const [x,z] of jeux.ressorts){
    ovale(x,z,.807,.61,-.3,'#d5bb83');ombre(x,z,.447,.331);
  }
  trait([[-326.79,342.13],[-316.2,340.56],[-313.92,345.74],
    [-316.16,348.96],[-325.84,350.33]],azur,0,1.804);
  ovale(...jeux.cordage,1.981,1.94,.09,'#b4b1a1');
  for(const a of [-1,1])ovale(-322.47+a*1.215,345.61-a*.24,.52,1.779,-.328,'#ae7056');
  ovale(...jeux.abdos,2.84,2.74,0,'#a4bc98');
  ovale(...jeux.barres,2.42,2.014,.14,'#a4bc98');
  for(const [x,z] of [jeux.barres,jeux.glissiere,jeux.balancoires,jeux.abdos])ombre(x,z,.75,.66);
}

export function carteSud(low,vehicules){
  const e=low?7:10;
  const canvas=document.createElement('canvas'),w=canvas.width=largeur*e,h=canvas.height=hauteur*e;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.lineJoin=c.lineCap='round';
  function peindre(x,z,haut,y,dessin){
    c.save();c.setTransform(e,0,0,e,-e*x,(y-z)*e);
    c.beginPath();c.rect(x+1,z+1,largeur-2,haut-2);c.clip();
    const art=artiste(c);
    dessin(art);
    // Appui sous le châssis et les essieux en résolution locale. Le
    // mode source-atop ne décale ni les limites de l'herbe ni les traits.
    c.globalCompositeOperation='source-atop';
    for(const v of vehicules){
      if(v.x<x||v.x>x+largeur||v.z<z||v.z>z+haut)continue;
      const {x:u,z:w,angle:a,rear,front,axes}=v;
      art.ombre(u,w,(front-rear)*.663,v.w*1.52,a);
      for(const i of axes)art.ombre(u+cos(a)*i,w+sin(a)*i,.616,v.w*1.52,a);
    }
    c.restore();
  }
  peindre(x1,z1,h1,0,stade);
  peindre(x2,z2,hauteur-h1,h1,square);
  const pixels=c.getImageData(0,0,w,h).data;
  const masque=new Uint8Array(w*h);
  for(let i=0;i<masque.length;i++)masque[i]=pixels[i*4+3];
  function surMineral(x,z){
    let u=x-x1,v=z-z1;
    if(u<0||u>=largeur||v<0||v>=h1){
      u=x-x2;v=z-z2;
      if(u<0||u>=largeur||v<0||v>=hauteur-h1)return false;
      v+=h1;
    }
    return masque[Math.floor(u*e)+w*Math.floor(v*e)]>37;
  }
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  tex.flipY=false;tex.anisotropy=4;
  return {tex,surMineral};
}

// Le canal alpha reste filtré avec le bitume et les lignes à toutes les
// distances. Pas de coplanaires, même en vue rasante avec un petit écran.
export const sudGLSL=`
  uniform sampler2D sudMap;
  vec4 solSud(vec2 p,float d){
    vec2 dx=dFdx(p),dy=dFdy(p);
    if(d>440.||p.y<${z1}.||p.x> -134.)return vec4(0.);
    vec2 q=p-vec2(${x1}.,${z1}.);
    if(any(lessThan(q,vec2(0.)))||q.y>=${h1}.||q.x>=${largeur}.){
      q=p-vec2(${x2}.,${z2}.);
      if(any(lessThan(q,vec2(0.)))||q.y>=${hauteur-h1}.||q.x>=${largeur}.)return vec4(0.);
      q.y+=${h1}.;
    }
    vec2 dim=vec2(${largeur}.,${hauteur}.);
    vec4 s=textureGrad(sudMap,q/dim,dx/dim,dy/dim);
    s.a*=1.-smoothstep(220.,440.,d);
    return s;
  }
`;
