// Le coucher du soleil, l'éclairage public et la veillée des maisons
// partagent la même horloge dans l'image principale et dans le reflet.
import * as T from 'three';

export const veille = {value:new T.Vector2()}; // obscurité, fraction des pièces encore éclairées
export const eclairement = {value:null};

export function reglerVeille(nuit,heure) {
  // Doucement, pièce par pièce. Jamais de tirage au sort pendant le rendu.
  const s = T.MathUtils.smoothstep;
  const h = (heure+12)%24-12;
  const occupe = .55 - .47*s(h,-1.7,1.3) + .21*s(h,5.,7.4);
  veille.value.set(nuit,occupe);
}

export const horloge = 'uniform vec2 veille;\n';
export const interieurGLSL = horloge + /* glsl */`
  vec3 pieceEclairee(vec2 st, float graine) {
    if (veille.x < .0001) return vec3(0.);
    float part = 1.-smoothstep(veille.y-.073,veille.y+.073,graine);
    float n = fract(graine*31.37);
    vec3 couleur = mix(vec3(1.,.51,.19),vec3(.98,.817,.563),n*n);
    vec2 p = clamp(st,0.,1.);
    float coin = smoothstep(.015,.39,min(p.x,1.-p.x));
    float lueur = max(0.,1.-length(p-vec2(.31+.37*n,.69)));
    float filtre = 1.-smoothstep(.007,.032,fwidth(p.x));
    float voilage = (1.-coin)*(.17+.094*filtre*cos(p.x*104.));
    float piece = .08+.26*lueur*lueur +.07*p.y - .068*voilage;
    return couleur * (part*veille.x*piece*(.59+.42*fract(graine*17.)));
  }
`;

// Dans la rue, chaque vitre porte la même graine sur ses deux vantaux.
// La partie entière de l'attribut reste le numéro de matière.
export function vitrage(code,x,y,z) {
  const a = Math.sin(x*5.134+y*3.517+z*2.479)*11731.32;
  return code+.024+.416*(a-Math.floor(a));
}

// Le club, l'avenue jusqu'au stade et le quartier du Ludolac.
// Conserver la forme douce des faisceaux
// même avec la grille de terrain lointaine ou la résolution mobile.
// Une seule texture R8, sans lumière Three par lampadaire.
const quartiers=[[-886,-334],[684,422]];
const W=320,H=[496,180],total=H[0]+H[1];
export function photometrie(lampes) {
  const pixels=new Uint8ClampedArray(W*total);
  for(const {x,z,hauteur} of lampes) {
    const k=x<0?0:1, [u,v]=quartiers[k];
    const r=hauteur*2.49;
    for(let i=Math.max(0,Math.floor(z-r-v));i<Math.min(H[k],z+r-v);i++) {
      for(let j=Math.max(0,Math.floor(x-r-u));j<Math.min(W,x+r-u);j++) {
        const d2=(j+.5+u-x)**2+(i+.5+v-z)**2;
        if(d2>=r*r)continue;
        const falloff=(1-d2/(r*r))**2/(1+d2/(hauteur*hauteur));
        pixels[(i+k*H[0])*W+j]+=falloff*221;
      }
    }
  }
  const tex=new T.DataTexture(new Uint8Array(pixels.buffer),W,total,T.RedFormat);
  tex.magFilter=tex.minFilter=T.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

export const cheminNuitGLSL = /* glsl */`
  uniform sampler2D eclairement;
  vec3 reverberes(vec3 p) {
    if (veille.x < .0001) return vec3(0.);
    bool est=p.x>0.;
    vec2 q=p.xz-(est?vec2(${quartiers[1].join(".,")}.) : vec2(${quartiers[0].join(".,")}.));
    if(min(q.x,q.y)<1.||q.x>${W-1}.||q.y>(est?${H[1]-1}.:${H[0]-1}.))return vec3(0.);
    q.y+=est?${H[0]}.:0.;
    float halo=texture2D(eclairement,q/vec2(${W}.,${total}.)).r;
    vec3 teinte = est ? vec3(.228,.177,.11) : vec3(.206,.139,.065);
    return teinte * (halo * veille.x);
  }
`;

// L'éclairage diffus des locaux publics s'arrête aux montants réels de
// chaque baie. L'abscisse est en mètres, la hauteur ramenée à la baie.
// L'attribut est préparé avant la fusion par matériau des maquettes.
export function baiePublique(geo) {
  geo.computeBoundingBox();
  const {min:a,max:b}=geo.boundingBox,p=geo.attributes.position;
  const dx=b.x-a.x,dz=b.z-a.z,h=Math.max(.04,b.y-a.y);
  const c=Math.hypot(dx,dz)||1;
  const sens=(p.getX(0)-(a.x+b.x)*.5)*(p.getZ(0)-(a.z+b.z)*.5)<0?-1:1;
  const phase=vitrage(0,a.x,a.y,a.z)*2.12;
  const uv=new T.BufferAttribute(new Float32Array(p.count*3),3);
  for(let i=0;i<p.count;i++){
    const u=((p.getX(i)-a.x)*dx+(p.getZ(i)-(sens>0?a.z:b.z))*dz*sens)/c;
    uv.setXYZ(i,u,(p.getY(i)-a.y)/h,phase);
  }
  geo.setAttribute('baie',uv);
}

export function eclairerBaies(mat) {
  mat.customProgramCacheKey=()=> 'vitre-publique';
  mat.onBeforeCompile=shader=>{
    shader.uniforms.veille=veille;
    shader.vertexShader='attribute vec3 baie; varying vec3 vBaie;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n vBaie=baie;');
    shader.fragmentShader=horloge+'varying vec3 vBaie;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`#include <color_fragment>
        float piece = vBaie.z;
        float on = 1.-smoothstep(veille.y-.17,veille.y+.03,piece);
        float diffuseur = sin(vBaie.x*2.7+piece*16.)*.5+.5;
        float hauteur = smoothstep(.08,.84,vBaie.y);
        float bande = 1.-smoothstep(.0,.21,abs(vBaie.y-.78));
        float ampoule = bande*smoothstep(.57,.98,diffuseur);
        vec3 ambiance = mix(vec3(1.,.616,.295),vec3(.817,.87,1.),fract(piece*43.));
        totalEmissiveRadiance+=ambiance*veille.x*(.004+on*(.041+.071*hauteur+.167*ampoule));
      `);
  };
  return mat;
}
