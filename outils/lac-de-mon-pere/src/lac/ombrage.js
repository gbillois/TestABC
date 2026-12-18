// Couvert végétal pour les configurations sans carte d'ombres dynamique.
// Trois strates de feuillage, plus le pied des troncs. La direction du
// soleil décale chaque strate à sa hauteur, sans redessiner les arbres.
import * as T from 'three';
import {weatherUniforms} from './precip.js';

export const ombrageGLSL=/* glsl */`
  uniform sampler2D couvert;
  uniform vec4 cadreCouvert,rayonCouvert;
  vec3 ombrage(vec2 monde,float bruit) {
    vec2 d=monde-cadreCouvert.xy;
    float poids=1.-smoothstep(37.,53.,length(monde-cameraPosition.xz));
    if(poids<=0.||cadreCouvert.z<.002)return vec3(1.);
    vec2 uv=.5+d/144.;
    vec2 rayon=rayonCouvert.xy/144.;
    vec4 tronc=texture2D(couvert,uv);
    float v1=texture2D(couvert,uv+4.*rayon).r;
    float v2=texture2D(couvert,uv+8.*rayon).g;
    float v3=texture2D(couvert,uv+13.*rayon).b;
    float ciel=max(tronc.r,max(tronc.g,tronc.b));
    float feuille=clamp(v1+v2+v3-.46*v1*v2-.46*v2*v3,0.,1.);
    float ombre=rayonCouvert.z*feuille*(.81+.19*smoothstep(-.4,.31,bruit+.33*(feuille-.5)));
    float a=poids*min(.79,tronc.w*.49+cadreCouvert.z*(.164*ciel+ombre));
    return vec3(1.)-a*vec3(1.,.945,.768);
  }
`;

export function creerOmbrage(low) {
  if(!low)return {uniforms:{},update(){}};
  const cote=432,pixels=new Uint8Array(cote*cote*4);
  const texture=new T.DataTexture(pixels,cote,cote,T.RGBAFormat);
  texture.minFilter=texture.magFilter=T.LinearFilter;
  const cadre=new T.Vector4(1e6,1e6,0,0),rayon=new T.Vector4(0,0,0,0);
  const uniforms={couvert:{value:texture},cadreCouvert:{value:cadre},rayonCouvert:{value:rayon}};
  function tache(x,z,r,canal,force){
    const bas=Math.max(0,Math.floor(z-r)),haut=Math.min(cote-1,Math.ceil(z+r));
    const a=Math.max(0,Math.floor(x-r)),b=Math.min(cote-1,Math.ceil(x+r));
    const inv=1/(r*r);
    for(let j=bas;j<=haut;j++){
      const dz=(z-j)**2;
      for(let i=a;i<=b;i++){
        const d=(dz+(i-x)**2)*inv;
        if(d>=1)continue;
        const k=(j*cote+i)*4+canal;
        const v=Math.min(1,(1-d)*2.34);
        const t=force*v*v*(3-2*v);
        pixels[k]+=(255-pixels[k])*t;
      }
    }
  }
  function dessiner(arbres){
    pixels.fill(0);
    for(const a of arbres){
      const x=(a.x-cadre.x)*3+cote*.5-.5,z=(a.z-cadre.y)*3+cote*.5-.5;
      const r=3*Math.max(.47,Math.min(a.h*.51,a.rayonRendu*.94));
      if(x<-2*r||x>cote+2*r||z<-2*r||z>cote+2*r)continue;
      tache(x,z,Math.max(1.84,Math.min(4.5,a.rayonTronc*9)),3,.97);
      const h=.68*a.h;
      for(let i=0;i<3;i++){
        const part=i===0?T.MathUtils.clamp((8-h)/4,0,1):
          i===2?T.MathUtils.clamp((h-8)/5,0,1):Math.max(0,h<8?(h-4)/4:(13-h)/5);
        if(part<=.001)continue;
        tache(x,z,r*.82,i,.8*part);
        for(let j=0;j<8;j++){
          const angle=j*2.4+6.283*a.seed,taille=r*(.294+.212*Math.sin(6.78*j+a.rot)**2);
          tache(x+.534*r*Math.sin(angle),z+.534*r*Math.cos(angle),taille,i,.79*part);
        }
      }
    }
    texture.needsUpdate=true;
  }
  function update(arbres,camera,env,ombres){
    const s=weatherUniforms.saison.value;
    cadre.z=1-.78*s.w-.07*s.z-.23*s.x;
    const k=1/Math.max(.82,env.sunDir.y+.18);
    const intensite=T.MathUtils.smoothstep(env.sunColor.r,.09,2.1);
    rayon.set(env.sunDir.x*k,env.sunDir.z*k,ombres?0:.524*intensite,0);
    const x=Math.round(camera.position.x/12)*12,z=Math.round(camera.position.z/12)*12;
    if(x===cadre.x&&z===cadre.y)return;
    cadre.x=x;cadre.y=z;
    dessiner(arbres);
  }
  return {uniforms,update};
}
