// Maquettes architecturales. Les murs sont des volumes minces et fermés.
// Dessiner les deux faces dans la carte d'ombre imprimait la grille des
// texels sur les murs au soleil, surtout en marchant à incidence rasante.
import * as T from 'three';
import {eclairerBaies} from './eclairage.js';

const finition = {
  peau: 'bardage', socle: 'ciment', enduit: 'ciment', ivoire: 'ciment',
  bois: 'bois', chene: 'bois', lame: 'bois', brun: 'bois', zinc: 'zinc',
};

const grain = /* glsl */`
  varying vec3 vMur, vNormMur;
  float grainMur(vec2 q){
    vec3 p = fract(q.xyx * vec3(.1031,.103,.0973));
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float moucheture(vec2 uv) {
    vec2 g=floor(uv), f=fract(uv);
    f=f*f*(3.-2.*f);
    float v=mix(mix(grainMur(g),grainMur(g+vec2(1,0)),f.x),
                mix(grainMur(g+vec2(0,1)),grainMur(g+vec2(1)),f.x),f.y);
    vec2 dp=fwidth(uv);
    return (v-.5)*(1.-smoothstep(.42,1.3,max(dp.x,dp.y)));
  }
`;

const surface = /* glsl */`
  vec3 nMur=abs(vNormMur);
  vec2 stMur=nMur.y>.77 ? vMur.xz : vec2(nMur.z>nMur.x?vMur.x:vMur.z,vMur.y);
  float grainFin=moucheture(stMur*118.);
  float grainMoyen=moucheture(stMur*13.);
  float coulee=moucheture(stMur*vec2(2.4,.46));
  float patine=1.+.042*coulee+.03*grainMoyen+.045*grainFin;
  #ifdef MUR_bardage
    // Nervures tous les 12 cm. On atténue le relief avant que la période
    // ne descende à deux pixels. Les sillons n'ont aucune face superposée.
    float qMur=stMur.x/.12;
    float aMur=1.-smoothstep(.13,.5,fwidth(qMur));
    float nervure=cos(6.283185*qMur);
    float flanc=smoothstep(.42,.85,nervure);
    patine+=aMur*(.062*sin(6.283185*qMur)-.092*flanc+.022);
    patine*=.89+.11*smoothstep(.09,.64+coulee*.25,vMur.y);
  #elif defined(MUR_bois)
    float fibre=moucheture(vec2(stMur.x*82.+coulee*1.9,stMur.y*2.7));
    float lame=stMur.x/.134;
    patine+=.26*fibre+.24*coulee+(1.-smoothstep(.08,.47,fwidth(lame)))*
      (.15*(grainMur(vec2(floor(lame),.24))-.5)-.27*smoothstep(.426,.494,abs(fract(lame)-.5)));
  #elif defined(MUR_ciment)
    patine+=.10*grainFin+.049*grainMoyen;
  #elif defined(MUR_zinc)
    float jointMur=stMur.x/.445;
    patine-=(1.-smoothstep(.045,.31,fwidth(jointMur)))*.21*smoothstep(.457,.493,abs(fract(jointMur)-.5));
  #endif
  diffuseColor.rgb*=patine;
`;

export function parement(mat, nom) {
  if (!mat.transparent && !/^eau/.test(nom)) mat.shadowSide=T.BackSide;
  if(nom==='vitre'||nom==='verre'){
    mat.userData.gloss=.79;
    return eclairerBaies(mat);
  }
  const type=finition[nom];
  if (!type) return mat;
  mat.customProgramCacheKey=()=> 'parement-'+type;
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 vMur, vNormMur;\n'+shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vMur = position; vNormMur = normal;');
    shader.fragmentShader='#define MUR_'+type+'\n'+grain+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\n'+surface);
  };
  return mat;
}
