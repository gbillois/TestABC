// Stabilisé, enrobé et gravier du parc à bateaux. Les zones de circulation
// sont tracées dans le repère des façades et projetées sur le relief. Les
// bateaux, ombres et toits blancs de l'orthophoto ne font pas partie du sol.
import * as T from 'three';
import {versJeu} from './basevoile.js';
import {nord,sud,bordAllee,bordCour} from './entree-voile.js';

export function carteOuest(parvis) {
  const x0=-752, z0=-406, w=132, h=224, e=6;
  const canvas=document.createElement('canvas');
  canvas.width=w*e; canvas.height=h*e;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.setTransform(e,0,0,e,-e*x0,-e*z0);
  function tracer(p, couleur, local=true) {
    c.beginPath();
    p.forEach((v,i)=>{
      const [x,z]=local?versJeu(...v):v;
      if(i) c.lineTo(x,z); else c.moveTo(x,z);
    });
    c.closePath();
    c.fillStyle=couleur; c.fill();
  }
  // Les deux cales et le terre-plein devant les hangars. La bande d'herbe
  // entre l'allée et la grève est libre pour les dériveurs et les tentes.
  tracer([[-7.2,14.4],[-6,4.2],[-6.3,1.9],[-6.2,-3.3],[-5.8,-4.2],[-4.8,-4.35],
    [-3.1,-4.08],[13.6,-4.12],[16.4,-3.98],[19.1,-3.04],[22.3,-1.04],[24.4,-.23],
    [26,0],[59.4,0],[65.1,.38],[67.8,1.2],[69.8,3.8],[70.7,7.6],[72.6,10.6],
    [76.3,11.7],[78.9,13.2],[79.6,16.5],[79.6,44.9],[76.2,47.7],[57,46.9],[50.4,45.8],
    [50.5,43.2],[60,42.55],[67,40],[67,34],[62.2,19],[58.95,8.85],[55.2,5.6],
    [44,5.2],[43.2,14],[38.1,14],[37.25,4.7],[22.6,5.4],[15.4,1.2],[.6,.64],[.55,11.3],
    [3.3,13.6],[3.6,15.2],[-.65,15.5]],'#ff0000');
  tracer([[38.1,16.8],[43.35,16.8],[43.2,1.3],[42.96,-13.1],[38,-13.12]],'#ff0000');
  tracer([[-6.3,-3],[-6.85,-6.25],[-6.77,-11.6],[-3.3,-11.65],[-3.4,-5.7],[-2.8,-3.2]],'#ff0000');
  tracer([[74.7,11.6],[77.9,11.1],[83.4,9.3],[83.7,39.4],[81.3,44.4],[78.4,45.6],
    [77.6,36],[78.2,31.4],[76.9,24.4],[77.2,20.8]],'#0000ff');
  tracer([[43.1,-8.7],[49.4,-8.3],[59.9,-8.36],[61,-9.3],[61,-15.6],[43,-15.5]],'#0000ff');
  if(parvis) tracer(parvis,'#ff0000',false);
  // Terrassement unique des cours et du parking. Les bandes transversales
  // de l'ancienne voirie découpaient plusieurs marches devant les portails.
  tracer([[-741,-295.1],[-737.4,-294.53],[-732.8,-294.5],[-730.14,-294.91],
    [-727.1,-295.5],[-723.5,-297.3],[-720,-300.7],[-717.6,-304.3],[-715.9,-309.26],
    [-715,-314.7],[-715.6,-319.33],[-716.95,-325.6],[-717.4,-329.2],[-718.8,-330.17],
    [-719.2,-330.8],[-719.3,-333.55],[-724.96,-335.1],[-726.33,-342.8],[-725.8,-343.9],
    [-720.36,-345.1],[-719.98,-347.47],[-720.9,-350.4],[-721.4,-351.8],[-718.3,-353.74],
    [-716.31,-351.43],[-714.9,-350.57],[-708.2,-350.64],[-704.78,-347.8],
    [-706.95,-338.45],[-707.84,-335.72],[-706.5,-333.84],[-700.1,-331.95],
    [-696.9,-333.66],[-692.66,-339.57],[-689.4,-337.39],[-694.4,-330.5],[-689.5,-326.8],
    [-691.4,-324.42],[-686.12,-322.89],[-689.12,-319.1],[-693.57,-321.54],
    [-695.6,-319.2],[-697.7,-315.3],[-698.8,-314.4],[-697.1,-312.5],
    [-703.96,-303.64],[-701.28,-301.8],[-705.1,-296.6],[-708.2,-291.1],
    nord,sud,...bordCour.slice(0,-1).reverse(),[-724.4,-285.51],[-726.6,-286.22],
    [-731.2,-283.25],[-735.9,-281.4],[-740.5,-281.25]],'#00ff00',false);
  tracer([[-726.92,-287.84],[-724.1,-288.13],...bordAllee,[-727.55,-272.35],
    [-729.76,-272.98],[-728.19,-275.36],[-726.51,-278],[-725.62,-280.03],
    [-725.25,-282.39],[-725.56,-284.83]],'#00ff00',false);
  tracer([...bordCour,[-718.35,-278.7],[-721.64,-274.35],[-724.06,-271.61],
    [-727.55,-272.35],...bordAllee.slice(1).reverse()],'#0000ff',false);
  // Sortie nord. La rive opposée à la grille est un élargissement
  // en grave claire (pas de lignes peintes sur cette partie).
  tracer([[-724.96,-335.1],[-726.33,-342.8],[-725.8,-344.3],[-721.4,-345.6],
    [-718.2,-346.5],[-717.1,-342.45],[-715.45,-336.9],[-719.1,-335.1]],'#0000ff',false);
  tracer([[-720,-347.43],[-719.5,-350.4],[-717.05,-351.85],[-709,-351.35],
    [-707.18,-349.9],[-702.6,-346.65],[-706.1,-343.1],[-717.57,-344.36]],'#00ff00',false);
  // Même niveau entre les places, la haie et la sortie des ateliers.
  tracer([[-705.1,-312.5],[-700.1,-318.3],[-695.48,-317.24],
    [-692.96,-315.53],[-698.8,-307.7],[-704.46,-310.7]],'#00ff00',false);
  // Îlot de végétation et raccord du portail des ateliers.
  c.globalCompositeOperation='destination-out';
  tracer([[-695.15,-329.19],[-693.16,-327.1],[-693.84,-325.2],[-696.21,-326.73],[-696.65,-328.1]],'#000',false);
  c.globalCompositeOperation='source-over';
  const pixels=c.getImageData(0,0,w*e,h*e).data;
  // Un canal par matériau. Prémultiplier avant la création des mipmaps.
  const r=new Uint8Array(w*e*h*e*4);
  for(let i=0;i<r.length;i+=4) {
    const a=pixels[i+3]/255;
    for(let k=0;k<3;k++)r[i+k]=Math.round(pixels[i+k]*a);
    r[i+3]=pixels[i+3];
  }
  const tex=new T.DataTexture(r,w*e,h*e);
  tex.magFilter=T.LinearFilter; tex.minFilter=T.LinearMipmapLinearFilter;
  tex.generateMipmaps=true; tex.needsUpdate=true;
  const surMineral=(x,z)=>x>x0 && z>z0 && x<x0+w && z<z0+h &&
    r[(Math.floor((z-z0)*e)*w*e+Math.floor((x-x0)*e))*4+3]>35;
  return {surMineral,tex,rect:new T.Vector4(x0,z0,w,h),peinture:marquages()};
}

// Réserver la définition fine (4 cm) aux traits de peinture. Les lignes
// ne nécessitent plus de faces surélevées au-dessus du bitume.
function marquages() {
  const x=-742,z=-355,w=56,h=75,e=25;
  const cv=document.createElement('canvas');
  cv.width=w*e;cv.height=h*e;
  const c=cv.getContext('2d',{willReadFrequently:true});
  c.setTransform(e,0,0,e,-e*x,-e*z);
  c.strokeStyle=c.fillStyle='#000';
  c.lineJoin='round';
  function trait(w,...p) {
    c.beginPath(); c.lineWidth=w; c.moveTo(...p[0]);
    for(let i=1;i<p.length;i++)c.lineTo(...p[i]);
    c.stroke();
  }
  for(let i=0;i<5;i++){
    const z=-293.27+i*1.14;
    trait(.535,[-726.3,z],[-723.94,z-.51]);
  }
  trait(.106,[-739,-290.02],[-735.6,-289.64],[-732.4,-290.1]);
  trait(.101,[-732,-293.32],[-728.5,-293.6],[-724.86,-294.4],[-721.84,-295.86],
    [-718,-299.75],[-715.5,-303.25],[-713.3,-308],[-712.46,-313.17]);
  for(const x of [-727.9,-726.84]) {
    c.beginPath(); c.lineWidth=.084; c.arc(x,-293.1,.283,0,Math.PI*2); c.stroke();
  }
  trait(.085,[-727.9,-293.1],[-727.5,-293.63],[-726.94,-293.6],[-727.32,-293.1],[-727.9,-293.1]);
  trait(.085,[-727.5,-293.63],[-727.32,-293.1]);
  trait(.085,[-726.86,-293.1],[-727.06,-293.85],[-727.25,-293.85]);
  for(let j=0;j<5;j++) trait(.105,[-717.9+1.6*j,-295.7-2.09*j],[-713.6+1.6*j,-292.4-2.09*j]);
  // Cinq emplacements face à l'îlot, dont deux pour fauteuil roulant.
  const A=(u,v)=>[-709+u*.793+v*.61,-330+u*.61-v*.793];
  for(const u of [0,2.55,5.1,7.65,10.95,14.25])trait(.115,A(u,0),A(u,5));
  trait(.115,A(0,5),A(14.25,5));
  for(const u of [9.3,12.6]){
    trait(.14,...Array.from({length:17},(_,i)=>A(u+.49*Math.cos(i*.326+.84),2.6+.49*Math.sin(i*.326+.84))));
    trait(.13,A(u-.24,3.55),A(u-.08,2.62),A(u+.58,2.62),A(u+.83,2.16));
    c.beginPath(); c.arc(...A(u-.24,3.71),.16,0,Math.PI*2); c.fill();
    for(let i=0;i<3;i++)trait(.125,A(u-1.5+i,0),A(u-1+i,0));
  }
  // Desserte du sentier le long des garages jusqu'au chemin blanc.
  trait(.101,[-712.46,-313.17],[-712.8,-319.1],[-714.57,-327.53],
    [-715.65,-331.52],[-716.11,-335.42],[-717.65,-342.7],[-718.28,-346.28]);
  // Au droit de la haie, voiture en travers de la façade. Garder libre
  // le rectangle à croix blanche et le seuil du portail des ateliers.
  const haie=(u,v)=>[-705.1+.61*u+.793*v,-316.85-.793*u+.61*v];
  for(const u of [0,2.52])trait(.107,haie(u,0),haie(u,5.04));
  const libre=(u,v)=>versJeu(30.92+u,14.06+v);
  trait(.101,libre(0,0),libre(5.25,0),libre(5.25,2.64),libre(0,2.64),libre(0,0));
  for(const k of [0,1])trait(.11,libre(0,2.64*k),libre(5.25,2.64*(1-k)));
  // Une petite croix repère le milieu de la cour. La peinture se fond
  // dans le bitume et n'a ni ombre propre ni différence de niveau.
  for(const s of [-1,1])trait(.075,[-711.56,-316.05-s*.53],[-710.45,-316.05+s*.53]);
  for(const u of [1.275,3.825,6.375]){
    c.save();
    c.translate(...A(u,-.28));
    c.rotate(Math.atan2(.61,.793));
    c.scale(.01,.01);
    c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.fillText('RÉSERVÉ',0,0,196);
    c.restore();
  }
  const a=c.getImageData(0,0,w*e,h*e).data;
  const r=new Uint8Array(w*e*h*e);
  for(let i=0;i<r.length;i++)r[i]=a[4*i+3];
  const tex=new T.DataTexture(r,w*e,h*e,T.RedFormat);
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
  tex.anisotropy=4; tex.generateMipmaps=true;tex.needsUpdate=true;
  return {tex,rect:new T.Vector4(x,z,w,h)};
}
