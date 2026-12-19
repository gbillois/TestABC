// Bassins du Ludolac, plans d'eau à 7 cm sous la plage minérale.
// Les polygones viennent de la maquette. La pente sous l'eau est une
// interpolation des profondeurs publiées, pas un relevé du fond.
import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {projectionMiroir} from './water.js';
import {capBassin} from './circulation-ludolac.js';

export const retraitEau=.07;
const {clamp}=T.MathUtils;
const U=x=>Math.cos(capBassin)*(x[0]-599.546)+Math.sin(capBassin)*(x[1]-487.991);
const niveaux={
  N:p=>1+clamp(U(p)/50,0,1),
  R:([x])=>.79+.41*clamp((x-607)/25,0,1),
  P:()=>.39,
  S:()=>.98,
};

export const profondeurBassin=(nom,x,z)=>niveaux[nom]([x,z]);

// Chaque triangle de l'eau a son homologue au fond. Le fond est raccordé
// à la margelle par une bande de carreaux sur le même contour.
export function cuves(bassins){
  const fond=[],surface=[],infos=[],infoEau=[];
  for(const [nom,p] of Object.entries(bassins)){
    const niveau=niveaux[nom], sportif=+(nom==='N');
    const ajoute=(point,hauteur,cote=0)=>{
      const [x,z]=point;
      fond.push(x,hauteur,z);
      infos.push(sportif,cote,niveau(point));
    };
    const bas=q=>-retraitEau-niveau(q);
    const faces=T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,-z)),[]);
    for(const face of faces)for(const i of face){
      const q=p[i];
      ajoute(q,bas(q));
      surface.push(q[0],-retraitEau,q[1]);
      infoEau.push(sportif,0,niveau(q));
    }
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length];
      ajoute(a,bas(a),1);ajoute(a,-.009,1);ajoute(b,bas(b),1);
      ajoute(b,bas(b),1);ajoute(a,-.009,1);ajoute(b,-.009,1);
    }
  }
  const geo=(p,info)=>{
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('cuve',new T.Float32BufferAttribute(info,3));
    g.computeVertexNormals();
    return g;
  };
  return [geo(fond,infos),geo(surface,infoEau)];
}

const ondes=`
  uniform float tLudo;
  varying vec3 vCuve,vDalle;
  vec2 ridesLudo(vec2 p){
    vec2 f=p+sin(p.yx*3.54+tLudo*vec2(.74,-.85))*.062;
    vec2 a=sin(f*vec2(8.7,11.)+tLudo*vec2(.93,-1.2));
    return a+.51*sin(f.yx*14.6+f*6.7-tLudo*1.35)
            +.29*sin(22.7*f+f.yx*12.7+tLudo*2.7);
  }
  float filtrage(vec2 p){
    float px=max(length(dFdx(p)),length(dFdy(p)));
    return 1.-smoothstep(.028,.22,px);
  }
`;

function brancher(sh,temps){
  sh.uniforms.tLudo=temps;
  sh.vertexShader='attribute vec3 cuve; varying vec3 vCuve,vDalle;\n'+sh.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\nvCuve=cuve;vDalle=position;');
  sh.fragmentShader=ondes+sh.fragmentShader;
}

function ceramique(temps){
  const m=new T.MeshStandardMaterial({color:0xbce4e5,roughness:.71,side:T.DoubleSide});
  m.customProgramCacheKey=()=>'ceramique-bassins';
  m.onBeforeCompile=sh=>{
    brancher(sh,temps);
    sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 axe=vec2(.99396,.10973), cote=vec2(-axe.y,axe.x);
      vec2 localB=vDalle.xz-vec2(599.546,487.991);
      vec2 positionB=vec2(dot(localB,axe),dot(localB,cote));
      float profondeur=max(0.,-vDalle.y-.07);
      float detailB=filtrage(positionB);
      vec3 regardB=normalize(vViewPosition*mat3(viewMatrix));
      vec2 vueB=vec2(dot(regardB.xz,axe),dot(regardB.xz,cote));
      vec2 vagues=ridesLudo(positionB)*detailB;
      // Déformation des motifs sous les rides. L'angle rasant réduit
      // le contraste du fond et augmente la réflexion à la surface.
      vec2 interieur=positionB+vagues*.023*profondeur;
      float vertical=vCuve.y;
      float bordLong=step(abs(positionB.x-25.),24.99);
      vec2 carreaux=mix(interieur,vec2(mix(positionB.y,positionB.x,bordLong),profondeur),vertical);
      vec2 maille=carreaux*4.;
      float pixel=max(length(dFdx(maille)),length(dFdy(maille)));
      vec2 bords=abs(fract(maille)-.5);
      float joints=smoothstep(.454-min(.096,pixel*.4),.499,max(bords.x,bords.y));
      float contraste=1.-smoothstep(.13,.96,pixel);
      float bout=abs(interieur.x-25.);
      float lateral=abs(mod(interieur.y,3.)-1.5);
      float ligne=min(max(lateral-.118,bout-23.),max(lateral-.53,abs(bout-23.)-.11));
      float aa=.014+min(.21,pixel)*.19;
      float marque=1.-smoothstep(-aa,aa,ligne);
      float plaque=max(lateral-.107,.21-profondeur);
      marque=mix(marque,(1.-bordLong)*(1.-smoothstep(-aa,aa,plaque)),vertical);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.034,.153,.226),marque*vCuve.x);
      diffuseColor.rgb*=1.-.134*joints*contraste;
      vec2 q=positionB+.11*vagues-.13*profondeur*vueB;
      float caustique=sin(dot(q,vec2(4.5,4.76))+tLudo*.91)
                   +.64*sin(dot(q,vec2(7.7,-4.31))-tLudo*1.04)+.55*vagues.y;
      float reseau=exp(-abs(caustique)*5.35)+.58*exp(-abs(vagues.x+vagues.y*.53)*6.13);
      diffuseColor.rgb*=1.+detailB*(.51*reseau-.086);
      float coin=min(25.-abs(positionB.x-25.),7.5-abs(positionB.y-7.5));
      diffuseColor.rgb*=1.-.29*exp(-max(0.,coin)*4.)*vCuve.x;
      diffuseColor.rgb*=exp(-vec3(.55,.17,.065)*profondeur);
    `);
  };
  return m;
}

const MAX=20;
const tampon=()=>({value:Array.from({length:MAX},()=>new T.Vector4())});
function planEau(temps,nombre,nageurs,mouvements,reflets){
  const m=new T.MeshStandardMaterial({color:0x239dbf,roughness:.147,side:T.FrontSide,
    transparent:true,opacity:.37,depthWrite:false,envMapIntensity:.74});
  m.customProgramCacheKey=()=>'surface-ludolac';
  m.onBeforeCompile=sh=>{
    brancher(sh,temps);
    Object.assign(sh.uniforms,{nbBaigneurs:nombre,baigneurs:nageurs,poussees:mouvements},reflets);
    sh.vertexShader='uniform mat4 projectionL; varying vec4 coordL;\n'+sh.vertexShader.replace(
      '#include <project_vertex>', '#include <project_vertex>\ncoordL=projectionL*modelMatrix*vec4(transformed,1.);');
    sh.fragmentShader=`uniform int nbBaigneurs;
      uniform float refletL;
      uniform sampler2D cielL;
      varying vec4 coordL;
      uniform vec4 baigneurs[${MAX}],poussees[${MAX}];
      `+sh.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec2 pL=vDalle.xz;
      float detailL=filtrage(pL);
      vec2 pente=.067*ridesLudo(pL);
      float mousseL=0.;
      for(int i=0;i<${MAX};i++){
        if(i>=nbBaigneurs)break;
        vec4 corps=baigneurs[i];
        vec2 d=pL-corps.xy;
        if(dot(d,d)>10.)continue;
        vec4 coup=poussees[i];
        vec2 bras=vec2(corps.w,-corps.z);
        float x=-dot(d,corps.zw),y=dot(d,bras);
        float r=length(d);
        float sillage=abs(y)-(.24+.27*max(x,0.));
        float vague=sin(sillage*28.-tLudo*3.1+coup.y)*exp(-5.3*abs(sillage));
        float avant=sin((r-.167)*22.-tLudo*4.2+coup.y)*exp(-r*1.78);
        vec2 direction=vec2(1.e-5)+d;
        float trace=coup.x*smoothstep(-.4,.15,x)*(1.-smoothstep(.72,2.88,x));
        pente+=normalize(direction)*avant*.221+(bras*sign(y)+corps.zw*.181)*vague*.128*trace;
        vec2 gestes=vec2(x-.81,y+.062*sin(coup.y*2.9));
        float pieds=exp(-dot(gestes,gestes)*10.1);
        float main=length(vec2(x+.48,abs(y)-.43));
        float bulles=trace*(.58*pieds+.18*exp(-abs(y)*5.1));
        bulles+=exp(-main*5.4)*(.12+.85*coup.z);
        mousseL+=bulles*(.43+.56*abs(sin(dot(pL,vec2(52.3,99.1))+tLudo*11.+pente.y*12.)));
      }
      normal=normalize(normal+mat3(viewMatrix)*vec3(pente.x,0.,pente.y)*detailL);
      float ndv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float frais=pow(1.-ndv,3.8);
      float blanc=clamp(mousseL*detailL,0.,.86);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.226,.474,.592),.81*frais);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.966,1.),blanc);
      diffuseColor.a=clamp(.232+.117*vCuve.z+.55*frais+.44*blanc,.21,.97);
      `).replace('#include <opaque_fragment>',`
      if(refletL>.001){
        vec2 uv=coordL.xy/coordL.w;
        uv+=vec2(dot(viewMatrix[0].xy,pente),pente.y)*vec2(.033,.13)*detailL;
        vec3 imageL=texture2D(cielL,clamp(uv,vec2(.002),vec2(.998))).rgb;
        float coeff=refletL*(.122+.617*pow(1.-ndv,2.38))*(1.-blanc);
        outgoingLight=mix(outgoingLight,min(imageL,vec3(3.2)),coeff);
      }
      #include <opaque_fragment>`);
  };
  return m;
}

export function amenagerBassins(parent,sol,bassins){
  const temps={value:0},nombre={value:0},nageurs=tampon(),mouvements=tampon();
  const [g1,g2]=cuves(bassins);
  const reflets={refletL:{value:0},projectionL:{value:new T.Matrix4()},cielL:{value:null}};
  const solBassin=new T.Mesh(g1,ceramique(temps));
  const eau=new T.Mesh(g2,planEau(temps,nombre,nageurs,mouvements,reflets));
  solBassin.name='ludolac-carrelage';
  eau.name='ludolac-eau';
  eau.renderOrder=-2;
  for(const o of [solBassin,eau]){
    o.position.y=sol;
    o.receiveShadow=true;
    o.userData.sansContact=true;
    parent.add(o);
  }
  return {
    installerReflets(scene,camera,weather,trees,joueur){
      return refletLocal(scene,camera,weather,trees,joueur,parent,eau,solBassin,reflets);
    },
    commencer(t){temps.value=t;nombre.value=0;},
    signaler(x,z,cap,effort,phase,poussee){
      if(nombre.value===MAX)return;
      const i=nombre.value++;
      nageurs.value[i].set(x,z,Math.sin(cap),Math.cos(cap));
      mouvements.value[i].set(effort,phase,poussee,0);
    },
  };
}

// Une seule projection pour les quatre plans à même altitude. Le calque
// contient uniquement le parc, les nageurs, les arbres et le ciel. Le lac
// n'en fait pas partie et ne peut pas déclencher un second miroir imbriqué.
function refletLocal(scene,camera,weather,trees,joueur,parent,eau,carrelage,u){
  const miroir=new Reflector(new T.PlaneGeometry(1,1),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.001});
  miroir.rotation.x=-Math.PI*.5;
  miroir.position.y=eau.position.y-retraitEau;
  miroir.updateMatrixWorld(true);
  miroir.camera.layers.set(4);
  const inverse=miroir.matrixWorld.clone().invert();
  projectionMiroir(scene,camera,miroir);
  const cible=miroir.getRenderTarget();
  u.cielL.value=cible.texture;
  const ajouter=o=>{if(o!==eau&&o!==carrelage)o.layers.enable(4);};
  for(const g of [weather.sun,weather.hemi,weather.sky,trees.group])g.traverse(ajouter);
  let niveau=0;
  eau.onBeforeRender=(renderer,s,cam)=>{
    u.refletL.value=0;
    if(niveau<.4||cam!==camera||cam.position.y<miroir.position.y)return;
    const d=Math.hypot(cam.position.x-619,cam.position.z-526,cam.position.y-2);
    if(d>87)return;
    parent.traverseVisible(ajouter);
    joueur.heros?.groupe.traverseVisible(ajouter);
    miroir.onBeforeRender(renderer,s,cam);
    u.projectionL.value.multiplyMatrices(miroir.material.uniforms.textureMatrix.value,inverse);
    u.refletL.value=(1-T.MathUtils.smoothstep(d,59,87))*(niveau===.4?.73:1);
  };
  return (w,h,r)=>{
    niveau=r;
    // Dimensions par paliers, bornées même en 4K.
    const palier=x=>Math.max(1,64*Math.ceil(x*Math.min(1,928/(Math.max(w,h)*r))*r/64));
    cible.setSize(r>=.4?palier(w):1,r>=.4?palier(h):1);
  };
}
