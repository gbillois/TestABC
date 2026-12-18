// Sierra Water by Rehan (MIT), modifié pour Le lac de mon père (16 décembre 2026) :
//  - nuages volumétriques du lac dans la table angulaire calculée par lac/clouds.js ;
//  - observateur à 215,7 m (EYE_KM) au lieu de 1,9 km ;
//  - nuit : ciel sombre, halo des villes, Lune (uniforms night, moonDir, moonColor) ;
//  - désaturation du zénith (uniform desat), pour coller au bleu des photos du lac ;
//  - uniforms ajoutés : gain (luminosité du ciel), cirrusAmount (voile d'altitude), puff (épaisseur
//    des nuages), cover (couverture), cloudScale (taille des nuages) ; l'horizon bleuit quand le voile baisse.
import * as T from 'three';
import {cloudBase} from './cloud-light.js';
import {rand} from './world.js';

const EYE_KM=.2157;

// Observer at lake elevation. Heights and distances are in kilometres.
// Integrate concentric exponential air and aerosol layers on view rays
// once. The ozone column has a separate, much higher absorption profile.
function scatteringTable(low) {
  const width=low?96:192, layers=low?14:24;
  // Modifié pour Le lac de mon père : observateur au niveau du lac de Vesoul-Vaivre (215,7 m)
  // au lieu du lac de montagne de Sierra Water (1,9 km).
  const radius=6360, eye=radius+EYE_KM, ceiling=radius+86;
  const table=new Float32Array(width*layers*6);
  const column=new Float32Array(width*layers*3);
  let k=0,j=0;
  for(let i=0;i<width;i++) {
    const h=(i/(width-1))**2;
    const span=Math.sqrt(ceiling**2-eye**2+(eye*h)**2)-eye*h;
    let air=0,dust=0,ozone=0;
    for(let l=0;l<layers;l++){
      const a=span*(l/layers)**2, b=span*((l+1)/layers)**2;
      const s=.5*(a+b),z=Math.sqrt(eye*eye+s*s+2*s*eye*h)-radius;
      const r=Math.exp(-z/8),m=Math.exp(-(z-EYE_KM)/1.35);
      const o=Math.max(0,1-Math.abs(z-25)/15)/15;
      const dr=(b-a)*r,dm=(b-a)*m,do3=(b-a)*o;
      table[k++]=air+.5*dr;table[k++]=dust+.5*dm;table[k++]=ozone+.5*do3;
      table[k++]=dr;table[k++]=dm;table[k++]=s/radius;
      column[j++]=8*r;column[j++]=1.35*m;
      column[j++]=z<25 ? 1-.5*Math.max(0,(z-10)/15)**2 : .5*Math.max(0,(40-z)/15)**2;
      air+=dr; dust+=dm; ozone+=do3;
    }
  }
  const data=new Uint16Array(width*8);
  const lookup=new T.DataTexture(data,width,2,T.RGBAFormat,T.HalfFloatType);
  lookup.minFilter=lookup.magFilter=T.LinearFilter;
  const rayleigh=[.005802,.013558,.0331], absorption=[.012,.031,.0014];
  const half=T.DataUtils.toHalfFloat;
  const direct=new T.Vector3();
  let previousY,previousWarm,previousStorm,previousHaze;
  function update(y,warm,storm,haze){
    // The two rows cache the scattering integrals before applying the
    // angular phase functions. Azimuth and clock changes require no upload.
    if(previousY===y && previousWarm===warm && previousStorm===storm && previousHaze===haze)return;
    previousY=y;previousWarm=warm;previousStorm=storm;previousHaze=haze;
    const sun=Math.max(.008,y*(1-.56*warm));
    // The clear mountain column has little dust. Vary the aerosol
    // extinction with the same visibility control as the valley air.
    const aerosol=.009+.009*haze+.027*storm+.015*warm;
    const energy=16.8*(1-.23*storm);
    for(let band=0;band<3;band++) {
      let k=0,j=0;
      const r=rayleigh[band],m=aerosol*(1.08-.08*band),o=absorption[band];
      const tau=6.31*r+1.35*m+o;
      direct.setComponent(band,Math.exp(-tau/Math.sqrt(sun*sun+.0013)));
      for(let i=0;i<width;i++) {
        let air=0,particles=0;
        for(let l=0;l<layers;l++){
          const toEye=table[k]*r+table[k+1]*m+table[k+2]*o;
          const h=sun+table[k+5]*.45;
          const toSun=(column[j]*r+column[j+1]*m+column[j+2]*o)/Math.sqrt(h*h+.0013);
          const transmission=Math.exp(-toEye-toSun);
          air+=table[k+3]*transmission;
          particles+=table[k+4]*transmission;
          k+=6;j+=3;
        }
        data[4*i+band]=half(energy*r*air);
        data[4*(width+i)+band]=half(energy*m*.92*particles);
      }
    }
    lookup.needsUpdate=true;
  }
  return {update,lookup,direct};
}

// Periodic weather map. A gently warped low-frequency field sets cloud
// extent. Jittered cells create rounded turrets and two independent bands
// of detail erode them and draw out wind-combed ice crystals above.
function weatherMap(n) {
  const random=rand(320839);
  const lut=Float32Array.from({length:256*256},()=>random()-.5);
  const bits=new Uint8Array(n*n*4);
  function value(x,y,s,phase) {
    x*=s;y*=s;
    const i=Math.floor(x),j=Math.floor(y),mask=s-1;
    const a=(i&mask)+phase,b=((i+1)&mask)+phase;
    const c=(j&mask)<<8,d=((j+1)&mask)<<8;
    x-=i;y-=j;
    x=x*x*(3-2*x);y=y*y*(3-2*y);
    return (lut[a+c]*(1-x)+lut[b+c]*x)*(1-y)
          +(lut[a+d]*(1-x)+lut[b+d]*x)*y;
  }
  function cellular(x,y,s) {
    x*=s;y*=s;
    const ix=Math.floor(x),iy=Math.floor(y),mask=s-1;
    let nearest=2;
    for(let j=iy-1;j<=iy+1;j++) for(let i=ix-1;i<=ix+1;i++){
      const k=(i&mask)+((j&mask)<<8);
      const dx=i+.5+.92*lut[k]-x,dy=j+.5+.92*lut[k+128]-y;
      nearest=Math.min(nearest,dx*dx+dy*dy);
    }
    return .43-Math.sqrt(nearest);
  }
  const pack=x=>Math.max(0,Math.min(255,Math.round(255*(.5+x))));
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=4*(i+n*j),u=i/n,v=j/n;
    const x=u+.046*value(u,v,4,2)+.012*value(u,v,16,44);
    const y=v+.046*value(u,v,4,15)+.012*value(u,v,16,98);
    const broad=value(x,y,4,22),mid=value(x,y,8,58);
    const fine=value(x,y,32,64),finer=value(x,y,64,128);
    const cell=cellular(x,y,16),broken=cellular(x,y,32);
    const f=.62*value(x,y,16,21)+.44*fine+.34*finer+.19*value(x,y,128,0);
    bits[k]=pack(.44*broad+.37*mid+.31*cell+.18*broken+.12*f);
    bits[k+1]=pack(f);
    bits[k+2]=pack(.56*value(x,y,8,42)+.38*value(x,y,16,0)+.28*fine+.22*finer);
    bits[k+3]=pack(.86*broken+.37*finer+.28*f);
  }
  const map=new T.DataTexture(bits,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.magFilter=T.LinearFilter;
  map.generateMipmaps=true;
  map.needsUpdate=true;
  return map;
}

const fragmentShader=/* glsl */`
  varying vec3 rd;
  uniform vec3 lightDir,solar;
  uniform float clock,warm,storm,haze,gain,cirrusAmount,puff,cover,cloudScale,desat,night;
  uniform vec3 moonDir,moonColor;
  uniform sampler2D weather,scattering,cloudLut,cloudNext;
  uniform vec2 cloudOffset,cloudNextOffset,voile;
  uniform float cloudMix;
  uniform float mist;
  uniform vec4 cloudLook;

  // Henyey-Greenstein phase density per steradian.
  float phase(float mu,float g) {
    float t=1.+g*g-2.*g*mu;
    return .07957747*(1.-g*g)*inversesqrt(t*t*t);
  }

  // Ne jamais étirer l'hémisphère selon la distance totale parcourue.
  // Les deux relevés du volume utilisent la même position instantanée.
  // Ramener la dérivée d'azimut sur le petit arc au passage de ±pi.
  vec4 nuages(sampler2D carte,vec3 d,vec2 offset) {
    vec3 dir=normalize(d+vec3(offset.x,0.,offset.y)*max(0.,d.y));
    vec2 polar=vec2(.5+atan(dir.z,dir.x)*.15915494,asin(clamp(dir.y,0.,1.))*.63661977);
    vec2 dx=dFdx(polar),dy=dFdy(polar);
    dx.x-=floor(dx.x+.5);
    dy.x-=floor(dy.x+.5);
    return textureGrad(carte,polar,dx,dy);
  }

  void main() {
    vec3 d=normalize(rd);
    float h=max(0.,d.y);
    float mu=clamp(dot(d,lightDir),-1.,1.);
    float face=max(0.,mu);
    float height=sqrt(h);
    vec3 air=texture2D(scattering,vec2(height,.25)).rgb;
    vec3 aerosol=texture2D(scattering,vec2(height,.75)).rgb;
    float rayleigh=.059683*(1.+mu*mu);
    float mie=phase(mu,.855-.107*storm);
    float highSun=smoothstep(.62,.80,lightDir.y);
    float visibility=clamp(haze,0.,2.);
    // Ozone and air above the aerosol layer stay blue even in slant
    // sunlight. A small diffuse return fills the opposite hemisphere.
    vec3 diffuse=air*rayleigh*mix(vec3(.80,.94,1.06),vec3(.78,.975,1.16),warm);
    // At low sun, use the air column's transmitted colour for the
    // forward glow. Light outside that arc still comes from blue sky.
    float broad=pow(face,4.);
    float arc=pow(face,19.);
    vec3 chroma=solar/max(.035,solar.r);
    vec3 tint=mix(vec3(1.),mix(vec3(1.),chroma,.78),warm);
    vec3 afterglow=mix(vec3(.452,.563,.783),vec3(1.13,.515,.24),broad);
    vec3 horizon=mix(vec3(.66,.79,.91),afterglow,warm);
    horizon=mix(horizon,vec3(.355,.435,.495),storm);
    horizon*=mix(vec3(1.),vec3(.76,.86,1.),1.-cirrusAmount);
    // Above the mountain haze the molecular component is less diluted.
    float crown=smoothstep(.08,.60,h)*(1.-.54*warm);
    vec3 sky=diffuse*mix(vec3(1.),vec3(.70,.81,1.03),crown)+mie*aerosol;
    vec3 bounce=mix(vec3(.024,.044,.088),mix(vec3(.042,.066,.159),vec3(.118,.068,.047),broad),warm*(1.-h*h));
    sky+=bounce*(.63+.92*(1.-h))*(.80+.20*visibility);
    sky+=tint*(.022*broad+(.107+.082*warm)*arc);
    // A denser, cold veil under the rain mass closes the bright solar
    // opening even on clear patches of the lower cloud layer.
    vec3 overcast=mix(horizon,vec3(.125,.163,.223),smoothstep(.04,.75,h));
    sky=mix(sky,overcast*(1.+.53*pow(face,5.)),.96*storm);
    sky=mix(horizon,sky,smoothstep(-.036,.145+.025*visibility,h));

    float range=1.97/(h+sqrt(h*h+.0032));
    vec2 horizontal=d.xz*range;
    vec2 wind=voile;
    ${cloudBase}
    base=(base-.5)*cloudScale+.5; // taille des nuages (Le lac de mon père)
    // Shear the thin high veil across the slower lower layer.
    vec4 eddies=texture2D(weather,base*3.51-wind*.67);
    vec2 cirrus=horizontal*vec2(.095,.268)+wind*1.87+.026*(eddies.xy-.5);
    cirrus.y+=.45*cirrus.x;
    vec4 ice=texture2D(weather,cirrus);
    float veil=smoothstep(.515,.82,ice.b+.14*(ice.a-.5));
    sky+=cirrusAmount*veil*(.058+.088*face)*mix(vec3(.96,1.,1.08),vec3(1.38,.76,.52),warm)
         *smoothstep(.08,.42,h)*(1.-.85*storm);

    float coverage=0.;
    vec4 v=nuages(cloudLut,d,cloudOffset);
    if(cloudMix>0.) v=mix(v,nuages(cloudNext,d,cloudNextOffset),cloudMix);
    float st=cloudLook.x;
    float glow=1.-.93*storm;
    float disk=smoothstep(.999976,.999994,mu);
    float lightThrough=.75*pow(face,151.)+23.*disk*(1.-storm);
    sky+=solar*glow*lightThrough;
    sky*=mix(vec3(1.),vec3(.69,.85,1.18),smoothstep(.05,.46,h)*(1.-st));
    // Lumière indirecte froide des bases, diffusion avant et argenture sur les bords.
    float lit=v.r/max(.01,.8*v.a), ht=v.g/max(.01,v.a);
    float powder=v.b/max(.01,v.a);
    vec3 baseLight=mix(vec3(.246,.293,.375),vec3(.31,.339,.386),st);
    float scatter=.53+.67*ht+.44*powder;
    vec3 masses=baseLight*scatter+solar*(lit*(1.9+.85*ht)+powder*.14);
    masses+=tint*arc*(.42+.33*lit+powder*.5);
    float altitude=smoothstep(.03,.24,h);
    vec3 distant=mix(horizon,vec3(.72,.79,.91),.54);
    masses=mix(distant,masses,.43+.57*altitude);
    masses*=cloudLook.y;
    coverage=v.a*smoothstep(.03,.086,h);
    sky=mix(sky,masses,coverage);
    // Le plafond d'hiver se confond progressivement avec le voile devant les arbres.
    float shade=clamp(.24+lit*.92+ht*.55+powder*.22,.0,1.4);
    vec3 flatLight=mix(vec3(.68,.785,.92),vec3(.86,.89,.95),cloudLook.z);
    vec3 deck=mix(distant,flatLight*cloudLook.y*mix(1.,.32+shade*.71,cloudLook.w),smoothstep(.012,.29,h));
    sky=mix(sky,deck,st*st);
    vec3 outc=gain*mix(horizon,sky,smoothstep(-.015,.035,d.y));
    outc=mix(outc,mix(vec3(.410,.493,.596),vec3(.633,.77,.94),smoothstep(.015,.096,h)),mist);
    // Désaturation (lac de Vesoul) : le bleu des photos est moins vif que le ciel physique ; la luminance est conservée.
    float lum=dot(outc,vec3(.2126,.7152,.0722));
    outc=mix(outc,vec3(lum),desat*smoothstep(.0,.5,d.y)*.9)*(1.+desat*.35*smoothstep(.05,.6,d.y));
    // Nuit (lac de Vesoul) : ciel sombre, halo orangé des villes à l'horizon, disque et halo de la Lune.
    if(night>0.){
      float ville = .38+.62*pow(max(0.,dot(d,normalize(vec3(.9,0.,.39)))),5.);
      vec3 lueur = vec3(.015,.021,.036)+vec3(.021,.014,.002)*ville;
      vec3 nsky=mix(lueur,vec3(.0026,.0048,.012),smoothstep(-.016,.36,d.y));
      float mm=dot(normalize(d),moonDir);
      float ang=acos(clamp(mm,-1.,1.));
      // Disque surexposé et diffusion de la lumière dans l'air au-dessus de la ville.
      nsky+=moonColor*(smoothstep(.999984,.999992,mm)*4.5+exp(-ang*87.)*.25+exp(-ang*19.)*.023);
      outc=mix(outc,nsky,night);
    }
    gl_FragColor=vec4(outc,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function atmosphere(sunDir,low=false) {
  const table=scatteringTable(low);
  const uniforms={
    lightDir:{value:sunDir},clock:{value:0},gain:{value:1},desat:{value:0},night:{value:0},moonDir:{value:new T.Vector3(0,1,0)},moonColor:{value:new T.Color(0,0,0)},cirrusAmount:{value:1},puff:{value:1},cover:{value:0},cloudScale:{value:1},warm:{value:0},storm:{value:0},haze:{value:1},
    weather:{value:weatherMap(low?256:512)},scattering:{value:table.lookup},
    solar:{value:table.direct}
  };
  const material=new T.ShaderMaterial({
    name:'Sierra atmosphere',uniforms,side:T.BackSide,depthWrite:false,
    vertexShader:/* glsl */`
      varying vec3 rd;
      void main() {
        rd=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        // (Lac de mon père : au fond du tampon de profondeur ; inversé, le fond est 0 et non 1)
        #ifdef USE_REVERSED_DEPTH_BUFFER
        gl_Position.z=gl_Position.w*.000001;
        #else
        gl_Position.z=gl_Position.w*.999999;
        #endif
      }
    `,
    fragmentShader
  });
  const sky=new T.Mesh(new T.SphereGeometry(1100,24,16),material);
  sky.frustumCulled=false;
  sky.renderOrder=90;
  sky.onBeforeRender=()=>table.update(uniforms.lightDir.value.y,uniforms.warm.value,uniforms.storm.value,uniforms.haze.value);
  return sky;
}
