// Une seule texture pour le terrain, la transparence des petits biefs et
// le bras relié au lac. Deux grilles emboîtées (2 m et 50 cm) superposées
// dans l'atlas. Les distances signées sont positives du côté immergé.
import * as T from 'three';
const cartes=new WeakMap();

export function litRiviere(lac){
  if(cartes.has(lac))return cartes.get(lac);
  const fin=lac.berges.fin,w=Math.max(lac.w,fin.w),h=lac.h+fin.h;
  const pixels=new Uint8ClampedArray(w*h*4);
  function graver(grille,depart){
    const {w:W,h:H,ligneEau,distanceEau,y}=grille;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const n=i+j*W,k=4*(i+(j+depart)*w),d=distanceEau[n];
      pixels[k]=200+y[n]*40;
      pixels[k+1]=128+d*24;
      pixels[k+2]=-ligneEau[n]*60;
      pixels[k+3]=d>-5.5?255:0;
    }
    delete grille.ligneEau;
    delete grille.distanceEau;
  }
  graver(lac,0);
  graver(fin,lac.h);
  const texture=new T.DataTexture(new Uint8Array(pixels.buffer),w,h);
  texture.minFilter=texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  const cadre=g=>new T.Vector4(g.x0,g.z0,g.w,g.h);
  const uniforms={litEau:{value:texture},litLarge:{value:cadre(lac)},litFin:{value:cadre(fin)}};
  cartes.set(lac,uniforms);
  return uniforms;
}

export const litGLSL=/* glsl */`
  uniform sampler2D litEau;
  uniform vec4 litLarge, litFin;
  // x sol, y ligne d'eau, z écart à la rive, w présence de cours d'eau
  vec4 litLocal(vec2 p){
    vec2 uv=(p-litFin.xy)*2.;
    vec2 ecart=min(uv,litFin.zw-uv);
    float k=smoothstep(.6,9.,min(ecart.x,ecart.y));
    vec2 dims=vec2(max(litLarge.z,litFin.z),litLarge.w+litFin.w);
    vec4 a=vec4(0.);
    if(k<1.){
      vec2 q=(p-litLarge.xy)*.5;
      if(all(greaterThanEqual(q,vec2(.5)))&&all(lessThanEqual(q,litLarge.zw-.5)))
        a=texture2D(litEau,q/dims);
    }
    if(k>0.)a=mix(a,texture2D(litEau,(uv+vec2(0.,litLarge.w))/dims),k);
    return vec4((255.*a.r-200.)*.025,-255.*a.b/(60.*max(.001,a.a)),(255.*a.g-128.)/24.,a.a);
  }
  float brasCalme(vec2 p){
    return smoothstep(771.,787.,p.x)*(1.-smoothstep(1009.,1014.,p.x))
      *smoothstep(228.,241.,p.y)*(1.-smoothstep(347.,357.,p.y));
  }
`;

export const ombresEau=/* glsl */`
  // Le miroir garde ses propres ombres. Sur le lac on masque uniquement
  // le soleil direct, pas le reflet du ciel au-dessus d'une zone d'ombre.
  float sunlight(vec3 p){
    if(shadeScale<=0.)return 1.;
    vec3 uv=(shadeMatrix*vec4(p,1.)).xyz;
    vec2 d=abs(uv.xy-.5);
    float edge=max(d.x,d.y);
    if(edge>.497)return 1.;
    vec2 offset=vec2(.884,.353)*shadeScale;
    float sum=0.;
    for(int k=0;k<4;k++){
      float z=unpackRGBAToDepth(texture2D(shadeMap,uv.xy+offset));
      // (profondeur inversée, main.js : le plus proche du soleil est le plus grand ; le test s'inverse)
      #ifdef USE_REVERSED_DEPTH_BUFFER
      sum+=smoothstep(-.00029,.00014,uv.z-z+.000195);
      #else
      sum+=smoothstep(-.00029,.00014,z-uv.z+.000195);
      #endif
      offset=vec2(-offset.y,offset.x);
    }
    return mix(.25*sum,1.,smoothstep(.425,.497,edge));
  }
`;
