// Herbiers immergés. Relevé visuel de BD ORTHO (IGN, Lambert 93).
// x,z du centre, demi-axes en mètres, orientation dans le plan du jeu,
// densité au fond, part affleurante. Le contour des touffes et l'espèce
// de chaque tache restent des estimations.
// Le Conservatoire botanique a documenté des rubans de vallisnérie
// dans le lac. Les nénuphars du bras est sont traités à part.
import * as T from 'three';
import {seeded} from './props/outils.js';

const ilots=[
  // Sous l'eau devant la rive nord. Les centres des couronnes sont plus clairs.
  [-444,-398,11,11,0,.52,0],[-447,-373,9,10,9,.26,0],
  [-330,-434,12,10,15,.47,0],[-306,-439,9,7,5,.34,0],
  [-305,-371,11,11,0,.45,0],[-278,-360,12,11,20,.43,0],
  [-250,-390,9,12,0,.48,0],[-252,-362,9,7,-15,.31,0],
  [-364,-358,12,9,2,.31,0],[-232,-417,8,4,28,.54,.27],
  [-187,-359,13,9,10,.36,0],[-163,-376,9,9,0,.43,0],
  // Anse nord-est, grappes isolées au large, nappes plus denses près des arbres.
  [121,-496,2,2,0,.9,.82],[134,-485,7.3,4.9,-36,.87,.61],
  [144,-450,10,10,0,.87,.53],[134,-458,5.1,2.1,68,.76,.76],
  [175,-489,10,8.5,-26,.93,.58],[176,-482,5,1.3,-13,.85,.86],
  [179,-416,16.3,15.2,0,.59,.037],[169,-415,12.7,3.8,87,.9,.99],
  [184,-446,3,.9,-45,.73,.75],[205,-391,7,6,0,.85,.67],
  [208,-473,7,6,-24,.72,.24],[231,-488,6.6,6,0,.67,.21],
  [239,-527,2,1.7,-47,.7,.74],[237,-511,9.5,9.5,0,.81,.41],
  [247,-506,11,4.3,61,.64,.27],[245,-466,5.5,4,0,.87,.33],
  [229,-427,3.7,2.1,-28,.76,.34],[257,-429,8.7,8,0,.88,.51],
  [282,-409,6.5,5.8,11,.85,.46],[258,-493,6.5,5.7,0,.72,.29],
  [273,-483,13,6.6,22,.86,.43],[267,-474,6.6,5.8,-19,.72,.32],
  [275,-505,15.8,5.3,25,.89,.54],[294,-495,8.7,4.1,36,.79,.43],
  [286,-470,11,8.7,56,.91,.46],[273,-463,5,5,1,.76,.28],
  [275,-446,14.2,7.8,60,.93,.58],[282,-455,12,5.5,-53,.91,.59],
  [295,-446,16,6.1,-50,.88,.51],[306,-448,14.4,8,-17,.75,.32],
  [316,-442,5.6,3.3,20,.85,.47],[350,-405,22.4,4.3,68,.89,.26],
  [318,-397,15.4,5.1,-21,.79,.34],[334,-385,13.4,11.5,1,.81,.42],
  [324,-372,29,11.6,-14,.83,.4],[360,-357,22,14.8,71,.87,.49],
  [338,-339,19,12,35,.76,.37],[311,-339,26,6.9,11,.77,.31],
  [301,-341,7,2.5,11,.84,.74],[286,-278,17.4,9.2,54,.85,.48],
  // Lisière discontinue devant la digue.
  [373,-305,13,5.4,70,.83,.54],[364,-317,10.7,7,-15,.81,.71],
  [357,-284,13,11.3,-25,.55,.09],[364,-226,13,8,-40,.47,.06],
  [357,-194,12,11,0,.49,.065],[391,-113,23,5.1,75,.38,.07],
  [433,-27,13.2,6.7,71,.66,.28],[433,-4,12,3,68,.75,.45],
  [441,16,14,5,93,.59,.31],[443,35,8.7,4.6,89,.54,.21],
];

const x0=-512,z0=-576,w=1024,h=672;

export function repartition() {
  const champ=new Uint8Array(2*w*h);
  const rnd=seeded(2548091);
  for(const [x,z,a,b,cap,densite,pointe] of ilots){
    const t=cap*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
    const l=Math.ceil(Math.max(a,b)*1.44+1);
    for(let j=z-l;j<=z+l;j++)for(let i=x-l;i<=x+l;i++){
      const dx=i+.5-x,dz=j+.5-z;
      const u=(c*dx+s*dz)/a, v=(c*dz-s*dx)/b;
      const q=u*u+v*v;
      if(q>1.92)continue;
      const d=Math.sqrt(q);
      const replis=.121*Math.sin(5.1*u+4.4*v+x)+.115*Math.sin(8.7*v-3.1*u+z);
      const intensite=1-T.MathUtils.smoothstep(d+replis,.69,1.14);
      const r=rnd(),anneau=.43+.53*T.MathUtils.smoothstep(d,.24,.77);
      const k=2*((j-z0)*w+i-x0);
      champ[k]=Math.max(champ[k],255*densite*intensite*(.74+.26*r)*(.69+.31*anneau));
      champ[k+1]=Math.max(champ[k+1],255*pointe*intensite*(.36+.64*anneau)*(.4+.6*r));
    }
  }
  const t=new T.DataTexture(champ,w,h,T.RGFormat);
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;
  t.needsUpdate=true;
  return t;
}

// Rubans par bouquets. Le rouge règle l'opacité de la feuille, le vert
// les nervures et les pointes décolorées. Un seul dessin au chargement.
export function rubans(low) {
  const toile=document.createElement('canvas'),n=low?256:512;
  toile.width=toile.height=n;
  const ctx=toile.getContext('2d');
  ctx.scale(n,n);
  ctx.fillStyle='rgb(0,0,9)';
  ctx.fillRect(0,0,1,1);
  const rnd=seeded(191339);
  const dessiner=(x,y,longueur,angle,courbe,largeur,clair)=>{
    const dx=Math.cos(angle)*longueur,dy=Math.sin(angle)*longueur;
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const u=x+i,v=y+j;
      if(u<-.31||u>1.31||v<-.31||v>1.31)continue;
      ctx.beginPath();
      ctx.moveTo(u,v);
      ctx.bezierCurveTo(u+.32*dx-dy*courbe,v+.32*dy+dx*courbe,
        u+.64*dx+dy*courbe*.5,v+.64*dy-dx*courbe*.5,u+dx,v+dy);
      ctx.lineWidth=largeur;
      ctx.strokeStyle='rgb('+Math.round(92+158*clair)+','+Math.round(18+161*clair)+',0)';
      ctx.stroke();
      ctx.lineWidth=largeur*.22;
      ctx.strokeStyle='rgb(196,'+Math.round(80+153*clair)+',0)';
      ctx.stroke();
    }
  };
  for(let i=0;i<162;i++){
    const x=rnd(),y=rnd(),angle=.16+.72*Math.cos(2*Math.PI*x)+.3*Math.sin(2*Math.PI*y)+.77*rnd();
    for(let j=0;j<7;j++){
      dessiner(x+.084*rnd(),y+.073*rnd(),.052+.192*rnd(),angle+.67*(rnd()-.5),
        .56*(rnd()-.5),.0028+.005*rnd(),rnd());
    }
  }
  const t=new T.CanvasTexture(toile);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.anisotropy=low?2:4;
  return t;
}

export const vegetationGLSL=/* glsl */`
  uniform sampler2D ilotsDuLac,feuillesLongues;
  uniform float croissance;
  vec2 tapis(vec2 p,float pixel){
    vec2 uv=(p-vec2(${x0}.,${z0}.))/vec2(${w}.,${h}.);
    if(croissance<.003||any(greaterThan(abs(uv-.5),vec2(.5))))return vec2(0.);
    return croissance*textureLod(ilotsDuLac,uv,max(0.,log2(max(.001,pixel*.52)))).rg;
  }
  vec2 filaments(vec2 p,vec2 dx,vec2 dy,float t){
    // L'ondulation porte sur la courbure. La racine ne dérive pas
    // avec les risées. Dérivées prises hors de la branche conditionnelle.
    vec2 q=.274*p+.087*sin(.637*p.yx)+.033*sin(2.07*p);
    q+=.0031*sin(p.yx*6.37+t*1.78)+.0053*cos(.76*p+t*.83);
    return textureGrad(feuillesLongues,q,.274*dx,.274*dy).rg;
  }
`;

// L'envers du tapis se voit uniquement en plongée. Les tiges sont
// enracinées sur le même relief que les pieds du nageur. Une couronne
// supplémentaire reste dans la brume pour renouveler les brins hors vue.
export function sousHerbiers(scene,bain,eau,low,sol) {
  const pos=[],indices=[];
  const feuilles=low?5:8,n=low?7:10;
  for(let f=0;f<feuilles;f++){
    for(let i=0;i<=n;i++){
      const k=pos.length/3;
      pos.push(-1,i/n,f,1,i/n,f);
      if(i)indices.push(k-2,k-1,k,k,k-1,k+1);
    }
  }
  const geo=new T.InstancedBufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setIndex(indices);
  const cote=low?17:30,pas=13/cote;
  const racines=new T.InstancedBufferAttribute(new Float32Array(4*(2*cote+1)**2),4);
  geo.setAttribute('racine',racines);
  racines.setUsage(T.DynamicDrawUsage);
  const m=new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),tBain:bain.tBain,nageur:bain.nageur,croissance:eau.croissance,
      soleil:eau.sunDir,ciel:eau.skyLight},fog:true,side:T.DoubleSide,
    vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      #include <fog_pars_vertex>
      attribute vec4 racine;
      uniform float tBain,croissance;
      uniform vec3 soleil,ciel;
      uniform vec4 nageur;
      varying vec3 teinte;
      varying vec2 ruban;
      void main(){
        float id=position.z, s=position.y;
        vec2 p=racine.xz;
        float phase=dot(p,vec2(1.39,2.4))+id*4.381;
        float d=distance(cameraPosition.xz,p);
        float densite=clamp(1.32*racine.w*croissance,0.,1.);
        float bouquet=.55+.22*sin(4.32*p.x+1.654*p.y)+.206*cos(3.21*p.y-2.418*p.x);
        float hauteur=min(-racine.y-.031,(.46+.47*densite)*(1.02+1.32*bouquet+.67*sin(phase)));
        hauteur*=smoothstep(.007,.16,densite)*(1.-smoothstep(8.7,11.24,d));
        // Écarter les feuilles du corps et de la ligne de vue, sans
        // déplacer les racines ni masquer le nageur à chaque brassée.
        vec2 axe=nageur.xy-cameraPosition.xz;
        float u=clamp(dot(p-cameraPosition.xz,axe)/max(.001,dot(axe,axe)),0.,1.4);
        vec2 ecart=p-(cameraPosition.xz+u*axe);
        float plie=1.-smoothstep(.48,1.31,length(ecart));
        vec2 devers=ecart/max(.31,length(ecart));
        float a=phase+.317*sin(5.3*s+phase);
        vec2 cote=vec2(cos(a),sin(a));
        vec2 sens=vec2(-cote.y,cote.x);
        float mouv=sin(tBain*1.35+2.6*s+.52*p.x+.73*p.y);
        float torsion=s*(1.3+.59*cos(phase));
        vec2 section=cote*cos(torsion)+sens*sin(torsion);
        float largeur=(.011+.006*sin(phase*1.66))*(.63+.37*densite)*(1.-.94*smoothstep(.77,1.,s));
        vec3 q=racine.xyz;
        q.y+=hauteur*(s+.101*sin(3.1416*s))*(1.-plie*(.48+.38*s));
        q.xz+=hauteur*(sens*s*(.052+.127*s)+s*s*vec2(.163+.071*mouv,.085+.096*sin(phase+2.1*s)));
        q.xz+=hauteur*devers*plie*s*(.16+.53*s);
        q.xz+=section*largeur*position.x;
        vec4 mvPosition=viewMatrix*vec4(q,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
        float l=clamp(.17+.71*s+.18*cos(phase)+.087*mouv,0.,1.);
        float eclat=.31+.52*abs(dot(section,soleil.xz))+.32*s;
        teinte=mix(vec3(.031,.058,.021),vec3(.184+.12*bouquet,.229,.064),l)*eclat*
          min(1.4,.015+1.12*max(0.,soleil.y)+.27*ciel.g)*exp(q.y*vec3(.63,.28,.09));
        ruban=position.xy;
      }`,
    fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      #include <fog_pars_fragment>
      varying vec3 teinte;
      varying vec2 ruban;
      void main(){
        #include <logdepthbuf_fragment>
        float nervure=1.-smoothstep(.05,.23+fwidth(ruban.x),abs(ruban.x));
        gl_FragColor=vec4(teinte*(1.-.23*abs(ruban.x)+.33*nervure),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  });
  const bouquet=new T.Mesh(geo,m);
  bouquet.layers.set(1);
  bouquet.name='herbiers-immergés';
  bouquet.visible=false;bouquet.frustumCulled=false;
  scene.add(bouquet);
  const carte=eau.ilotsDuLac.value.image.data;
  let ancienX,ancienZ;
  return camera=>{
    bouquet.visible=false;
    if(!camera||eau.croissance.value<.01)return;
    const {x,z}=camera.position;
    if(x<x0-15||z<z0-15||x>x0+w+15||z>z0+h+15)return;
    const cx=2*Math.round(x/(2*pas)),cz=2*Math.round(z/(2*pas));
    if(cx!==ancienX||cz!==ancienZ){
      ancienX=cx;ancienZ=cz;
      let count=0;
      for(let j=cz-cote;j<=cz+cote;j++)for(let i=cx-cote;i<=cx+cote;i++){
        const phase=23.34*Math.sin(8.17*i+5.33*j);
        const a=pas*(i+.437*Math.sin(13.71*i+6.08*j+phase)),b=pas*(j+.43*Math.cos(4.21*i-12.31*j-phase));
        if(a<x0||a>=x0+w||b<z0||b>=z0+h)continue;
        const k=2*(Math.floor(a-x0)+w*Math.floor(b-z0));
        const densite=carte[k]/255;
        if(densite<.097+.45*Math.abs(Math.sin(8.3*i+5.1*j)))continue;
        const fond=sol(a,b);
        if(fond>-.33)continue;
        racines.setXYZW(count++,a,fond-.037,b,densite);
      }
      geo.instanceCount=count;
      racines.needsUpdate=true;
    }
    bouquet.visible=geo.instanceCount>0;
  };
}
