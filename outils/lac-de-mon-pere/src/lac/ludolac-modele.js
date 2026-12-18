// Le Ludolac d'après la maquette fournie par le propriétaire (dossier « Ludolac » : guide, JSON, PDF, GLB et nuage LiDAR
// IGN 2022, rangés hors dépôt dans photos-reference/ludolac/ludolac-modele/ ; le GLB est copié dans
// lac-de-mon-pere/modeles/ludolac.glb). Repère de la maquette : E = 934600 + X, N = 6730080 + Y, altitude = 217,85 + Z ;
// dans le jeu x = 576 + X, z = 603 - Y (sans rotation). Contours des bassins (JSON « bassins »), en coordonnées du jeu.
// contours au sol des bâtiments de la maquette (A pavillon et aile, B annexe, K kiosque), coordonnées du jeu
export const BATIMENTS = {"A": [[609.6, 573.19], [609.55, 573.98], [609.47, 574.76], [609.27, 575.92], [609.09, 576.68], [608.87, 577.43], [608.46, 578.54], [607.97, 579.61], [607.59, 580.3], [607.18, 580.97], [606.74, 581.62], [606.26, 582.24], [605.48, 583.12], [604.64, 583.95], [604.04, 584.46], [603.42, 584.93], [602.44, 585.59], [601.41, 586.16], [600.7, 586.5], [599.98, 586.8], [598.86, 587.18], [598.1, 587.39], [596.95, 587.62], [596.17, 587.72], [594.99, 587.79], [594.21, 587.79], [593.03, 587.72], [592.25, 587.62], [591.1, 587.39], [590.34, 587.18], [589.59, 586.94], [588.5, 586.5], [587.79, 586.16], [587.1, 585.79], [586.43, 585.38], [585.78, 584.93], [585.16, 584.46], [584.56, 583.95], [583.99, 583.41], [583.45, 582.84], [582.94, 582.24], [582.47, 581.62], [582.02, 580.97], [581.61, 580.3], [581.24, 579.61], [580.9, 578.9], [580.6, 578.18], [580.33, 577.43], [580.11, 576.68], [579.93, 575.92], [579.78, 575.15], [579.68, 574.37], [579.62, 573.59], [579.6, 572.8], [579.62, 572.01], [579.68, 571.23], [579.78, 570.45], [579.93, 569.68], [580.11, 568.92], [580.33, 568.16], [580.6, 567.42], [580.9, 566.7], [581.24, 565.99], [581.61, 565.3], [582.06, 564.56], [572.43, 554.76], [578.13, 549.15], [579.25, 550.29], [587.0, 557.8], [590.76, 558.3], [591.48, 558.13], [592.25, 557.99], [593.42, 557.85], [594.6, 557.8], [595.38, 557.82], [596.17, 557.88], [596.95, 557.99], [597.72, 558.13], [598.86, 558.42], [599.98, 558.8], [600.7, 559.1], [601.41, 559.43], [602.44, 560.01], [603.1, 560.44], [603.73, 560.9], [604.64, 561.65], [605.48, 562.48], [606.26, 563.36], [606.96, 564.3], [607.39, 564.96], [607.78, 565.64], [608.3, 566.7], [608.74, 567.79], [609.09, 568.92], [609.35, 570.07], [609.52, 571.23], [609.58, 572.01]], "B": [[653.64, 535.24], [654.02, 534.84], [654.38, 534.42], [654.74, 534.0], [655.08, 533.57], [655.41, 533.13], [655.73, 532.68], [656.04, 532.23], [656.33, 531.76], [656.62, 531.29], [656.88, 530.81], [657.14, 530.32], [657.38, 529.83], [657.61, 529.33], [657.83, 528.82], [658.03, 528.31], [658.22, 527.79], [658.39, 527.27], [658.55, 526.74], [658.7, 526.21], [658.83, 525.68], [658.94, 525.14], [659.05, 524.6], [659.13, 524.06], [659.21, 523.51], [659.26, 522.96], [659.31, 522.41], [659.34, 521.86], [659.35, 521.31], [659.35, 520.76], [659.33, 520.21], [659.3, 519.66], [659.25, 519.11], [659.19, 518.57], [659.12, 518.02], [659.02, 517.48], [658.92, 516.94], [658.8, 516.4], [658.67, 515.87], [658.52, 515.34], [658.35, 514.81], [669.15, 511.3], [669.38, 512.04], [669.59, 512.79], [669.78, 513.54], [669.96, 514.29], [670.12, 515.05], [670.26, 515.81], [670.38, 516.58], [670.48, 517.35], [670.56, 518.12], [670.62, 518.89], [670.67, 519.66], [670.69, 520.44], [670.7, 521.21], [670.69, 521.99], [670.66, 522.76], [669.71, 522.71], [669.66, 523.44], [669.6, 524.17], [669.51, 524.9], [669.42, 525.62], [669.3, 526.34], [669.17, 527.06], [669.02, 527.78], [668.85, 528.49], [668.66, 529.2], [668.46, 529.9], [668.25, 530.6], [669.15, 530.9], [668.9, 531.64], [668.63, 532.38], [668.34, 533.11], [668.03, 533.83], [667.71, 534.55], [667.36, 535.26], [667.0, 535.96], [666.63, 536.65], [666.23, 537.33], [665.82, 538.0], [665.39, 538.66], [664.95, 539.31], [664.49, 539.94], [664.02, 540.57], [663.52, 541.18], [663.02, 541.79], [662.5, 542.38], [661.96, 542.95], [661.41, 543.51]]};
export const BASSINS = {"N": [[597.9, 502.9], [647.6, 508.39], [649.24, 493.48], [599.55, 487.99]], "R": [[592.5, 534.4], [592.06, 533.94], [591.79, 533.19], [591.62, 532.26], [591.38, 529.38], [591.33, 527.7], [591.35, 526.91], [591.41, 526.13], [591.53, 525.36], [591.7, 524.59], [591.93, 523.8], [592.22, 523.01], [592.93, 521.48], [593.81, 520.04], [594.83, 518.72], [595.96, 517.5], [597.21, 516.39], [598.57, 515.39], [600.01, 514.55], [600.76, 514.2], [601.54, 513.9], [603.13, 513.45], [604.78, 513.17], [606.46, 513.03], [608.14, 512.97], [609.82, 513.01], [611.48, 513.17], [613.12, 513.47], [614.72, 513.93], [615.51, 514.22], [617.03, 514.93], [617.76, 515.34], [619.15, 516.29], [619.8, 516.82], [621.01, 517.99], [622.7, 519.85], [623.86, 521.04], [624.47, 521.59], [625.12, 522.09], [625.81, 522.53], [626.54, 522.92], [627.3, 523.25], [628.1, 523.52], [628.93, 523.73], [629.78, 523.87], [630.66, 523.95], [631.55, 523.96], [632.42, 523.87], [633.26, 523.68], [634.03, 523.38], [634.73, 522.93], [635.33, 522.34], [635.84, 521.63], [636.74, 520.09], [637.22, 519.37], [637.75, 518.76], [638.39, 518.32], [639.16, 518.11], [640.01, 518.14], [640.82, 518.39], [641.5, 518.84], [642.07, 519.45], [642.52, 520.18], [642.88, 521.0], [643.16, 521.87], [643.37, 522.75], [643.5, 523.63], [643.55, 524.5], [643.5, 525.34], [643.34, 526.13], [643.06, 526.88], [642.65, 527.58], [642.13, 528.21], [641.52, 528.78], [640.83, 529.29], [640.09, 529.75], [639.31, 530.15], [637.72, 530.82], [636.92, 531.07], [636.11, 531.26], [635.29, 531.4], [634.47, 531.48], [633.64, 531.5], [632.81, 531.45], [631.98, 531.35], [631.16, 531.18], [630.34, 530.96], [629.54, 530.69], [628.76, 530.37], [628.0, 530.0], [627.27, 529.59], [625.89, 528.64], [624.61, 527.56], [623.43, 526.38], [622.34, 525.12], [620.24, 522.54], [619.11, 521.31], [617.86, 520.18], [617.19, 519.67], [615.77, 518.75], [614.29, 518.02], [613.53, 517.73], [612.76, 517.48], [611.17, 517.12], [609.48, 516.86], [607.67, 516.68], [606.77, 516.67], [605.92, 516.76], [605.17, 517.0], [604.55, 517.43], [604.08, 518.05], [603.74, 518.82], [603.5, 519.67], [603.35, 520.56], [603.26, 521.44], [603.23, 522.27], [603.26, 523.09], [603.37, 523.89], [603.55, 524.7], [603.81, 525.52], [604.9, 528.1], [605.07, 528.87], [604.95, 529.5], [604.5, 529.98], [603.79, 530.33], [602.91, 530.6], [600.13, 531.21], [599.35, 531.46], [598.61, 531.73], [597.17, 532.43], [594.73, 533.85], [593.89, 534.26], [593.12, 534.48]], "P": [[635.45, 557.9], [635.42, 558.61], [635.27, 559.67], [635.0, 560.71], [634.76, 561.38], [634.29, 562.35], [633.92, 562.96], [633.5, 563.53], [632.78, 564.34], [631.98, 565.05], [631.41, 565.47], [630.48, 566.01], [629.83, 566.31], [629.16, 566.55], [628.12, 566.83], [627.06, 566.97], [626.35, 567.0], [625.64, 566.97], [624.58, 566.83], [623.88, 566.66], [622.87, 566.31], [621.9, 565.84], [621.29, 565.47], [620.72, 565.05], [619.91, 564.34], [619.2, 563.53], [618.78, 562.96], [618.24, 562.03], [617.94, 561.38], [617.7, 560.71], [617.42, 559.67], [617.28, 558.61], [617.25, 557.9], [617.28, 557.19], [617.42, 556.12], [617.7, 555.09], [617.94, 554.42], [618.41, 553.45], [618.78, 552.84], [619.2, 552.27], [619.91, 551.47], [620.72, 550.75], [621.29, 550.33], [622.22, 549.79], [622.87, 549.49], [623.54, 549.25], [624.58, 548.98], [625.64, 548.83], [626.35, 548.8], [627.06, 548.83], [628.12, 548.98], [629.16, 549.25], [629.83, 549.49], [630.8, 549.96], [631.41, 550.33], [631.98, 550.75], [632.78, 551.47], [633.27, 551.99], [633.92, 552.84], [634.46, 553.77], [634.76, 554.42], [635.11, 555.43], [635.27, 556.12], [635.42, 557.19]], "S": [[608.94, 528.83], [612.66, 527.37], [617.82, 540.6], [614.1, 542.06]]};

import * as T from 'three';
import {parement} from './parements.js';
import {baiePublique} from './eclairage.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {obstaclePiscine} from './circulation-ludolac.js';

// Emprise minérale lue sur BD ORTHO (Lambert 93), y compris le parvis
// d'entrée et la liaison avec l'annexe. Le même contour commande la dalle,
// le nivellement, la marche et l'exclusion de toute la végétation.
export const DALLE = [
  [599,484.2],[608,481.3],[610.5,484.1],[627.2,481.8],[654.8,483.8],
  [654.2,500.8],[655.5,512.8],[666.8,510],[671.6,519],[670.8,532],
  [662.2,544.7],[651.3,534.4],[642.3,540.6],[634,542.6],[633.1,546.7],
  [643.5,551.8],[644.6,560.2],[641.2,567.4],[635.4,572.2],[626.3,573.9],
  [617,571.4],[611.6,565.8],[609,565.2],[610.6,578.8],[606,586.6],
  [597,590],[584.5,589],[572.5,585.6],[561.2,581.8],[568.3,572.1],
  [580.6,560.2],[572.2,552.7],[578.4,548.2],[589.6,557.5],[601.2,561.4],
  [607.9,562.4],[603.8,556.7],[593,554.2],[589.8,550.7],[588.6,539],
  [587.2,524.8],[591.3,514.6],[595.3,507.7],
];

import {distanceContour} from './contour.js';
function emprise(polys) {
  const cases = polys.map(p => {
    const xs = p.map(v => v[0]), zs = p.map(v => v[1]);
    return {p, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs)};
  });
  return (x, z, m = 0) => {
    for (const c of cases) if (x >= c.x0 - m && x <= c.x1 + m && z >= c.z0 - m && z <= c.z1 + m &&
      distanceContour(x, z, c.p) <= m) return true;
    return false;
  };
}
const dansBatiment = emprise(Object.values(BATIMENTS));
export const dansLudolac = (x,z,m=0) => dansBatiment(x,z,m) || obstaclePiscine(x,z,m);
export const dansBassin = emprise(Object.values(BASSINS));
// Les brins d'herbe interrogent cette emprise des milliers de fois par
// image. Sur chaque carré de 1 m la distance signée varie d'au plus
// sqrt(2)/2 m par rapport au centre. Ne refaire la mesure exacte qu'à
// l'intérieur de cette bande, sans déplacer le bord ni ses marges.
function dalleRapide() {
  const xs = DALLE.map(p => p[0]), zs = DALLE.map(p => p[1]);
  const x0 = Math.floor(Math.min(...xs))-2, z0 = Math.floor(Math.min(...zs))-2;
  const w = Math.ceil(Math.max(...xs))-x0+2, h = Math.ceil(Math.max(...zs))-z0+2;
  const centres = new Float32Array(w*h);
  for (let j=0; j<h; j++) for (let i=0; i<w; i++) {
    centres[j*w+i] = distanceContour(x0+i+.5,z0+j+.5,DALLE);
  }
  return (x,z,m=0) => {
    const i=Math.floor(x)-x0, j=Math.floor(z)-z0;
    if (i<0 || j<0 || i>=w || j>=h) return m>2 && distanceContour(x,z,DALLE)<=m;
    const d = centres[j*w+i]-m;
    return Math.abs(d) > .708 ? d < 0 : distanceContour(x,z,DALLE)<=m;
  };
}
export const surDalle = dalleRapide();

export function geometrieDalle() {
  const contour = p => p.map(([x, z]) => new T.Vector2(x - 610, 530 - z));
  const dalle = new T.Shape(contour(DALLE));
  for (const p of Object.values(BASSINS)) dalle.holes.push(new T.Path(contour(p)));
  return new T.ShapeGeometry(dalle).rotateX(-Math.PI / 2).translate(610, 0, 530);
}

// Petites rides en coordonnées du bassin. Les coques du GLB sont fermées
// et opaques, ce qui évite de voir le terrain et le dessous des nageurs.
function eauBassin(mat, temps) {
  mat.color.set(0x39b6d2);
  mat.roughness = .16;
  mat.onBeforeCompile = shader => {
    shader.uniforms.temps = temps;
    shader.vertexShader = 'varying vec2 vBassin;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvBassin = position.xz;');
    shader.fragmentShader = 'varying vec2 vBassin; uniform float temps;\n' + shader.fragmentShader.replace(
      '#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec2 uvB = vBassin + .052*sin(vBassin.yx * 3.2 + temps);
      vec2 rides = sin(uvB * vec2(8.7, 11.) + temps * vec2(.93, -1.2))
                 + .67*sin(uvB.yx * 15. + uvB * 6. - temps * 1.5);
      float pxB = max(length(dFdx(uvB)),length(dFdy(uvB)));
      float detailB = 1. - smoothstep(.028,.21, pxB);
      normal = normalize(normal + mat3(viewMatrix)*vec3(rides.x,0.,rides.y)*.078*detailB);
      // Vue réfractée du carrelage et des cinq marques en T au fond du
      // bassin sportif. Le plan du GLB est à 7 cm sous la margelle.
      vec2 axeB = vec2(.99396,.10973), coteB = vec2(-axeB.y,axeB.x);
      vec2 origineB = vBassin-vec2(23.546,-115.009);
      vec2 bassin = vec2(dot(origineB,axeB),dot(origineB,coteB));
      vec3 regardB = normalize(vViewPosition * mat3(viewMatrix));
      float profondeurB = (1.+clamp(bassin.x/50.,0.,1.));
      vec2 rayonB = refract(-regardB,vec3(0.,1.,0.),.751).xz;
      vec2 fondB = bassin + profondeurB * (vec2(dot(rayonB,axeB),dot(rayonB,coteB)) +
          rides*.036*detailB);
      float lateralB = abs(mod(fondB.y,3.)-1.5);
      float butB = abs(fondB.x-25.);
      float marqueB = min(max(lateralB-.116,butB-23.),max(lateralB-.53,abs(butB-23.)-.11));
      float aaB = .014+min(.3,pxB)*.55;
      float nageB = 1.-step(7.53,abs(bassin.y-7.5));
      float ligneB = nageB*(1.-smoothstep(-aaB,aaB,marqueB))*(1.-smoothstep(.21,.6,pxB));
      float faienceB = max(abs(fract(fondB.x*4.)-.5),abs(fract(fondB.y*4.)-.5));
      diffuseColor.rgb *= mix(vec3(1.),vec3(.11,.33,.52),ligneB);
      diffuseColor.rgb *= 1.-.094*smoothstep(.467,.49,faienceB)*(1.-smoothstep(.014,.075,pxB));
      diffuseColor.rgb *= 1. + detailB*(.05*rides.x+.29*pow(max(0.,1.-abs(rides.y+.36*rides.x)),4.));`);
  };
}

// Charge la maquette (pavillon A et son aile, annexe B, kiosque K, baies, lanterneaux, tour et toboggans T, passerelles,
// passage, bassins N R P S, jeux d'eau), sans son sol ni ses arbres (le jeu a les siens), posée sur la plage minérale du
// jeu (y = sol), fusionnée par matériau (une vingtaine d'appels de dessin).
// Les deux passerelles de la maquette ont été extrudées séparément.
// Au T, la rambarde du pont E barrait le passage et les deux mains
// courantes du pont L dépassaient de 90 cm dans la voie perpendiculaire.
function jonction(g,est) {
  const {position:p,normal:n}=g.attributes;
  const positions=[],normales=[];
  const point=i=>{
    const x=p.getX(i)-31,z=p.getZ(i)+35.5;
    return [p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),
      .9048*x-.4258*z,.4258*x+.9048*z];
  };
  function face(a,b,c) {
    for(const v of [a,b,c]) {
      positions.push(v[0],v[1],v[2]);
      normales.push(v[3],v[4],v[5]);
    }
  }
  function couper(abc,axe,limite,signe) {
    const coins=[];
    let a=abc[2];
    for(const b of abc) {
      const d=(a[axe]-limite)*signe,e=(b[axe]-limite)*signe;
      if(d*e<0)coins.push(a.map((x,j)=>x+(b[j]-x)*d/(d-e)));
      if(e>=0)coins.push(b);
      a=b;
    }
    for(let i=2;i<coins.length;i++)face(coins[0],coins[i-1],coins[i]);
  }
  for(let i=0;i<p.count;i+=3) {
    const a=point(i),b=point(i+1),c=point(i+2);
    if(Math.max(a[1],b[1],c[1])<3.51 || est && (Math.min(a[6],b[6],c[6])<5 || Math.max(a[6],b[6],c[6])>6.6))
      face(a,b,c);
    else if(est)for(const s of [-1,1])couper([a,b,c],7,1.22*s,s);
    else couper([a,b,c],6,5.72,-1);
  }
  const resultat=new T.BufferGeometry();
  resultat.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  resultat.setAttribute('normal',new T.Float32BufferAttribute(normales,3));
  return resultat;
}

export function createLudolacModele(sol,contacts) {
  const group = new T.Group();
  group.name = 'ludolac-maquette';
  const temps = group.userData.temps = {value: 0};
  group.position.set(576, sol, 603);
  const ecarte = /^(Sol|Arbres|Plantations)_/;
  new GLTFLoader().load('./modeles/ludolac.glb', g => {
    const parMat = new Map(), mats = new Map();
    g.scene.updateMatrixWorld(true);
    g.scene.traverse(o => {
      if (!o.isMesh || ecarte.test(o.name) || /^N_(plots|lignes)_/.test(o.name) ||
          o.name==='Jeux_eau2' || o.name==='R_jets_clair') return;
      const nom = o.material?.name || 'clair';
      if (!mats.has(nom)) {
        const m0 = o.material, eau = /^eau/.test(nom), verre = nom === 'vitre';
        mats.set(nom, new T.MeshStandardMaterial({color: m0.color, roughness: eau ? .05 : verre ? .1 : .7, metalness: verre ? .4 : nom === 'acier' || nom === 'zinc' ? .5 : 0,
          side: T.DoubleSide, envMapIntensity: eau ? .8 : 1}));
        if (eau) eauBassin(mats.get(nom), temps);
      }
      const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
      if (!geo.attributes.normal) geo.computeVertexNormals();
      if(nom==='vitre'||nom==='verre')baiePublique(geo);
      if (!parMat.has(nom)) parMat.set(nom, []);
      const faces=geo.index ? geo.toNonIndexed() : geo;
      parMat.get(nom).push(/^Pont_[EL]_chene$/.test(o.name)?jonction(faces,o.name==='Pont_E_chene'):faces);
    });
    for(const s of [-1,1]){
      const montant=new T.BoxGeometry(.145,1.154,.145).rotateY(.44);
      montant.translate(31+.9048*5.72+s*.4258*1.22,4.05,-35.5-.4258*5.72+s*.9048*1.22);
      montant.deleteAttribute('uv');
      parMat.get('chene')?.push(montant.toNonIndexed());
    }
    for (const [nom, geos] of parMat) {
      const m = new T.Mesh(mergeGeometries(geos), parement(mats.get(nom),nom));
      m.name = 'ludolac-' + nom; m.castShadow = !/^eau/.test(nom); m.receiveShadow = true;
      group.add(m);
    }
    contacts?.decor(group);
  }, undefined, e => console.warn('Ludolac', e));
  return group;
}
