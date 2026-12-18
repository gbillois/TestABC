// Le Durgeon emprunte le rendu miroir du lac. Les surfaces sont sur
// le calque 1, absent du miroir, pour ne jamais lire sa cible en écriture.
import * as T from 'three';
import {barrage} from './hydrologie.js';
import {litGLSL,ombresEau} from './lit.js';

const common=/* glsl */`
  #include <common>
  #include <packing>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  uniform float time,shadeScale,mist,windForce,projScale,rainRate;
  uniform vec3 skyLight,sunColor,sunDir;
  uniform sampler2D shadeMap,windMap,tDiffuse;
  uniform mat4 shadeMatrix;
  varying vec3 vEau;
  ${ombresEau}
  float hashEau(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float grainEau(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hashEau(i),hashEau(i+vec2(1.,0.)),f.x),
      mix(hashEau(i+vec2(0.,1.)),hashEau(i+1.),f.x),f.y);
  }
  float nuage(vec2 p){
    return .568*grainEau(p)+.294*grainEau(p*2.08+16.1)+.138*grainEau(p*4.38-3.1);
  }
  // Motifs arrondis dans la mousse, filtrés quand les bulles passent
  // sous la taille du pixel.
  float bulles(vec2 q,float pas){
    vec2 i=floor(q),p=fract(q);
    float d=1.;
    for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){
      vec2 k=vec2(float(a),float(b));
      vec2 r=k+.18+.64*vec2(hashEau(i+k),hashEau(i+4.32+k))-p;
      d=min(d,dot(r,r));
    }
    return mix(.52,smoothstep(.011,.195,d),1.-smoothstep(.38,1.3,pas));
  }
`;
const sortie=/* glsl */`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;
const vertexShader=/* glsl */`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  uniform mat4 textureMatrix;
  varying vec3 vEau;
  varying vec4 vRive;
  void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    vEau=p.xyz;
    // Projection dans le repère du miroir du lac, décalée de la cote
    // du cours d'eau. Le premier plan est atténué au niveau de la berge.
    vRive=textureMatrix*vec4(p.x,-p.z,-p.y,1.);
    vec4 mvPosition=viewMatrix*p;
    gl_Position=projectionMatrix*mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const fragmentShader=common+litGLSL+/* glsl */`
  uniform vec4 seuil;
  varying vec4 vRive;
  void main(){
    #include <logdepthbuf_fragment>
    vec2 p=vEau.xz;
    vec4 r=litLocal(p);
    vec3 V=cameraPosition-vEau;
    float dist=length(V);
    V/=max(.01,dist);
    float pixel=length(fwidth(p));
    float masque=dist<155.?sunlight(vEau):1.;
    vec3 jour=sunColor*max(.0,sunDir.y)*(.105+.895*masque);
    vec3 lum=skyLight*1.6+jour;
    vec2 b=p-seuil.xy;
    vec2 axe=vec2(-seuil.w,seuil.z);
    float u=dot(b,seuil.zw),v=dot(b,axe);
    float aval=1.-smoothstep(-2.39,-1.7,vEau.y);
    float chenal=aval*(1.-smoothstep(10.98,12.6,abs(u+1.8)))*smoothstep(.6,1.38,v)*(1.-smoothstep(8.,25.,v));
    float ecume=0.,rouleau=0.;
    vec2 bouillon=vec2(0.);
    if(chenal>0.){
      // La chute entretient deux rouleaux, séparés à l'aval de la pile.
      float impact=1.838+.32*grainEau(vec2(u*2.,time*1.3));
      float avance=v-impact;
      vec2 ruban=vec2(u+.22*sin(v*1.39+time),avance-time*1.87);
      float masse=nuage(ruban*vec2(1.43,1.6));
      float remous=nuage(ruban*vec2(4.5,2.1)+.49*masse);
      rouleau=chenal*(1.-smoothstep(.21,1.41,abs(avance)+.38*(masse-.5)));
      float ile=1.-smoothstep(.16,.53+max(avance,0.)*.03,abs(u+1.8));
      float trace=chenal*exp(-.267*abs(avance))*(1.-ile*.95);
      float moutons=smoothstep(.37,.73,remous*.48+.52*masse+trace*.238);
      float creux=bulles(ruban*7.9+masse,pixel*7.9);
      ecume=clamp(rouleau*(.67+.34*remous)+moutons*trace*.93,0.,1.)*(.727+.273*creux);
      bouillon=.19*(.33*trace+rouleau)*(vec2(masse,remous)-.5);
    }
    // Eau lente, davantage de capillarité vers le milieu qu'à l'abri
    // des aulnes. Réutilisation des rides évolutives du spectre du lac.
    float bord=max(0.,r.z);
    float libre=mix(1.,smoothstep(.0,3.8,bord),r.w);
    vec2 uv0=p*.273-axe*(time*.027);
    vec2 q=texture2D(windMap,uv0).rg-.5;
    vec2 q2=texture2D(windMap,vec2(p.y,-p.x)*.792-time*.031).ba-.5;
    float k=(.22+.78*libre)*(.026+.093*windForce+.055*rainRate);
    vec2 pente=(q+.46*q2)*k+bouillon;
    float onde=sin(5.*v+3.4*u+.72*sin(7.*u+time)-time*1.18);
    pente+=.0035*axe*onde*(1.-smoothstep(.11,.56,pixel));
    vec3 N=normalize(vec3(-pente.x,1.,-pente.y));
    float incidence=clamp(dot(N,V),0.,1.);
    vec2 az=normalize(V.xz+vec2(.0001));
    vec2 decal=vec2(dot(pente,vec2(-az.y,az.x))*.39,dot(pente,az)*1.59)*projScale;
    vec2 uv=vRive.xy/max(.001,vRive.w)+clamp(decal,vec2(-.045),vec2(.045));
    float champ=smoothstep(.0,.046,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
    uv=clamp(uv,vec2(.002),vec2(.998));
    vec3 image=texture2D(tDiffuse,uv).rgb*.58+.21*(
       texture2D(tDiffuse,uv+vec2(0.,.0026)).rgb+texture2D(tDiffuse,uv-vec2(0.,.0026)).rgb);
    // Dans le lit encaissé, une plus grande part du reflet provient
    // des racines et du sous-bois proches, sous le niveau du lac.
    float abri=r.w*(1.-smoothstep(.12,mix(3.6,1.94,brasCalme(p)),bord));
    float trouble=nuage(p*.61+q*.07);
    float profondeur=mix(.81,max(.0,vEau.y-r.x),r.w);
    float banc=smoothstep(.015,.42,profondeur+.094*(trouble-.5));
    vec3 fond=mix(vec3(.056,.05,.024),vec3(.019,.028,.011),banc);
    vec3 corps=fond*(.54+.74*trouble)*(lum+skyLight*.49);
    vec3 rive=lum*mix(vec3(.024,.041,.018),vec3(.048,.059,.022),trouble);
    vec3 reflet=mix(rive,image*vec3(.676,.709,.534),champ*(1.-.831*abri)*(1.-.46*mist));
    float fr=.038+.695*pow(1.-incidence,4.3);
    vec3 couleur=mix(corps,reflet,fr*(.73+.27*banc));
    vec3 H=normalize(V+sunDir);
    float miroir=pow(max(0.,dot(H,N)),310.)*(.014+.009*libre);
    couleur+=jour*miroir;
    couleur*=1.-.42*abri;
    vec3 lumiereMousse=skyLight*(1.9+.57*rouleau)+jour*.67;
    couleur=mix(couleur,lumiereMousse*vec3(.292,.345,.328)*(.81+.21*q.x),ecume);
    float riveDouce=smoothstep(-.12,.27,r.z+.14*(trouble-.5))*smoothstep(-.037,.137,profondeur);
    float alpha=mix(1.,riveDouce,r.w*(1.-chenal)*(1.-smoothstep(66.,139.,dist)));
    if(length(p-vec2(1006.3,284.4))<3.){
      // Le miroir du lac déborde de 1,5 m sous les rives. Le chenal
      // prend le relais au cours du premier mètre de recouvrement.
      float t=dot(p-vec2(1006.3,284.4),vec2(.929,-.37));
      alpha*=smoothstep(.023,1.03,t);
    }
    if(alpha<.005)discard;
    gl_FragColor=vec4(couleur,alpha);
`+sortie;

function parametres(water){
  const u=water.mesh.material.uniforms;
  return {...u,seuil:{value:new T.Vector4(barrage.cx,barrage.cz,Math.cos(barrage.angle),Math.sin(barrage.angle))}};
}

export function courant(water){
  return new T.ShaderMaterial({name:'eaux-lentes',uniforms:parametres(water),vertexShader,fragmentShader,
    fog:true,transparent:true,side:T.DoubleSide,forceSinglePass:true});
}

// Pour les fossés, joindre les deux bords d'une même coupe, sans aucun
// triangle qui franchit un méandre ou court-circuite une différence de niveau.
export function surfaceBief({axe,points,niveau,bouts}){
  if(!axe){
    const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
    const geo=new T.ShapeGeometry(shape).rotateX(-Math.PI/2);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,niveau(p.getX(i),p.getZ(i)));
    return geo;
  }
  const pos=[],idx=[];
  const n=bouts?3:2;
  for(let i=0;i<axe.length;i++){
    const coupe=[points[i],points.at(-1-i)];
    if(bouts)coupe.splice(1,0,axe[i]);
    for(const [x,z] of coupe){
      const y=bouts&&(i===0||i===axe.length-1)?niveau(...axe[i]):niveau(x,z);
      pos.push(x,y,z);
    }
    if(i)for(let j=0;j<n-1;j++){
      const k=n*i+j;
      idx.push(k-n,k-n+1,k,k,k-n+1,k+1);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setIndex(idx);
  return geo;
}

export function placerEau(group,geo,mat,nom){
  const m=new T.Mesh(geo,mat);
  m.name=nom;
  m.userData.sansContact=true;
  m.renderOrder=1;
  m.layers.set(1);
  group.add(m);
}

// Lame accélérée par la pesanteur. La coordonnée verticale de la nappe
// est le temps depuis le seuil, plutôt qu'une vitesse de défilement fixe.
const jetVertex=/* glsl */`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec2 vFilet;
  varying vec3 vEau;
  void main(){
    float x=position.x;
    float t=uv.y;
    float bord=smoothstep(.04,.31,min(uv.x,1.-uv.x)*11.76);
    float sortie=t*1.285;
    float battement=.026*sin(9.4*x+1.6*time)+.019*cos(22.*x-time*3.2)+.035*sin(4.1*x+4.2*t-3.*time);
    vec3 loc=position;
    loc.z+=sortie*(.68+.32*bord+battement)+.046*t*sin(41.*(t-time)+x*9.);
    loc.y-=4.905*t*t;
    loc.y+=.022*sin(x*5.7+t*52.-time*6.)*smoothstep(.0,.32,t);
    vec4 p=modelMatrix*vec4(loc,1.);
    vEau=p.xyz;
    vFilet=vec2(x,t);
    vec4 mvPosition=viewMatrix*p;
    gl_Position=projectionMatrix*mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const jetFragment=common+/* glsl */`
  varying vec2 vFilet;
  void main(){
    #include <logdepthbuf_fragment>
    float t=vFilet.y, x=vFilet.x;
    float passage=t-time;
    float px=length(fwidth(vEau));
    vec2 filets=vec2(x*7.9,passage*4.3);
    float epaisseur=nuage(vec2(1.81*x+.133*time,passage*1.62));
    float courant=nuage(filets+vec2(epaisseur,1.76*epaisseur));
    float detail=1.-smoothstep(.024,.121,px);
    float corde=mix(.5,grainEau(filets*vec2(4.5,2.4)+courant),detail);
    float irise=mix(.5,bulles(vEau.xz*9.47+vec2(1.,-2.)*(t*2.9-time*3.76),px*9.47),detail);
    float soleil=sunlight(vEau);
    vec3 lumiere=skyLight*(.79+.91*smoothstep(-.19,.12,t))+sunColor*(.085+.54*soleil)*max(.0,sunDir.y);
    float blanc=smoothstep(.015,.66,t+.29*(courant-.42)+.47*(epaisseur-.51));
    float file=clamp(.276*corde+.28*epaisseur+.44*courant,0.,1.);
    vec3 teinte=mix(vec3(.029,.075,.062),vec3(.243,.322,.301),smoothstep(-.19,.41,t+.22*(file-.5)));
    teinte=mix(teinte,vec3(.391,.448,.419),blanc);
    float ombre=1.-.33*smoothstep(5.41,5.88,abs(x));
    float reflets=.091*smoothstep(.612,.92,corde+.26*courant);
    vec3 couleur=lumiere*(teinte*(.42+.75*file+.127*irise)+reflets)*ombre;
    gl_FragColor=vec4(couleur,1.);
`+sortie;

function embruns(water,low){
  const n=low?360:1070;
  // Éventail de gouttes ballistiques. Une graine fixe par goutte, aucun
  // changement de position dans les tableaux de sommets en cours de jeu.
  const seeds=new Float32Array(n*3);
  for(let i=0;i<n;i++){
    seeds[3*i]=i/(n-1);
    seeds[3*i+1]=(i*.7548776662)%1;
    seeds[3*i+2]=(i*.5698402967)%1;
  }
  const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));
  geo.setAttribute('jet',new T.InstancedBufferAttribute(seeds,3));geo.instanceCount=n;
  geo.boundingSphere=new T.Sphere(new T.Vector3(-1.8,barrage.aval,2.27),13.11);
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{...parametres(water),aval:{value:barrage.aval}},
    vertexShader:/* glsl */`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,aval;
      attribute vec3 jet;
      varying vec2 p;
      varying float force;
      void main(){
        float x=jet.x*24.09-13.84;
        float phase=time*(1.59+.87*jet.z)+jet.y;
        float rnd=fract(jet.y+floor(phase)*.618);
        float t=fract(phase);
        float eclat=.082+.32*rnd*rnd;
        float taille=.016+.081*jet.z;
        vec3 base=vec3(x+.38*(jet.y-.5)*t,aval+.01+4.*eclat*t*(1.-t),1.85+1.312*jet.z*t);
        vec4 mv=modelViewMatrix*vec4(base,1.);
        mv.xy+=vec2(1.,1.+.84*abs(2.*t-1.))*position.xy*taille;
        p=uv*2.-1.;
        force=(1.-smoothstep(.42,1.,t))*(1.-smoothstep(27.,101.,-mv.z))*smoothstep(.28,.65,abs(x+1.8));
        gl_Position=projectionMatrix*mv;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader:/* glsl */`
      #include <logdepthbuf_pars_fragment>
      varying float force;
      varying vec2 p;
      uniform vec3 skyLight,sunColor,sunDir;
      void main(){
        #include <logdepthbuf_fragment>
        float alpha=(1.-smoothstep(.0,1.,dot(p,p)))*force;
        gl_FragColor=vec4((skyLight*1.88+sunColor*max(.0,sunDir.y)*.197)*.447,alpha*.62);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const jets=new T.Mesh(geo,m);
  jets.userData.sansContact=true;
  jets.renderOrder=2;
  jets.layers.set(1);
  jets.name='embruns-du-seuil';
  return jets;
}

export function chute(group,water,low){
  const mat=new T.ShaderMaterial({
    uniforms:parametres(water),vertexShader:jetVertex,fragmentShader:jetFragment,
    fog:true,side:T.DoubleSide
  });
  const geo=new T.PlaneGeometry(11.76,1,low?58:138,low?14:27);
  const p=geo.attributes.position,uv=geo.attributes.uv;
  const duree=Math.sqrt((barrage.amont+.17-barrage.aval)/4.905);
  for(let i=0;i<p.count;i++){
    const t=duree*(1-uv.getY(i));
    p.setY(i,barrage.amont+.013);p.setZ(i,1.006);
    uv.setY(i,t);
  }
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,barrage.aval*.5,1.48),6.13);
  // Le bourrelet du ressaut a une vraie épaisseur. Ses deux bords
  // descendent sous le bief, sans deuxième plaque au ras de la surface.
  const rouleau=new T.PlaneGeometry(11.714,1.83,low?58:145,low?11:23).rotateX(-Math.PI/2);
  const mousse=new T.ShaderMaterial({
    side:T.DoubleSide,fog:true,uniforms:parametres(water),
    vertexShader:/* glsl */`
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      uniform float time;
      varying vec3 vEau;
      varying vec2 filet;
      void main(){
        vec3 q=position;
        float x=q.x,t=q.z;
        float a=sin(7.31*x-13.2*t+5.6*time)+cos(10.3*x+15.2*t-time*7.7);
        float b=sin(19.81*x-9.17*t+time*8.)+.7*sin(4.79*x+2.6*t-time*3.11);
        float crete=exp(-6.14*pow(abs(t+.064*b),2.));
        q.y+=-.049+(.245+.047*a+.032*b)*crete;
        q.z+=.063*a+.023*b;
        filet=vec2(q.x,q.z);
        vec4 p=modelMatrix*vec4(q,1.);
        vEau=p.xyz;
        vec4 mvPosition=viewMatrix*p;
        gl_Position=projectionMatrix*mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader:common+/* glsl */`
      varying vec2 filet;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 p=filet*vec2(4.27,5.86);
        p.y-=time*5.2;
        float grain=nuage(p+grainEau(p*.71));
        float air=bulles(p*2.7+grain,14.*length(fwidth(filet)));
        float houle=1.-smoothstep(.0,.68,abs(filet.y+.29*(grain-.5)));
        vec3 lumiere=skyLight*(1.68+.46*houle)+sunColor*max(.0,sunDir.y)*(.1+.54*sunlight(vEau));
        vec3 mousse=mix(vec3(.129,.207,.201),vec3(.439,.483,.449),.36*houle+.45*grain+.19*air);
        gl_FragColor=vec4(mousse*lumiere,1.);
    `+sortie
  });
  for(const x of [-8.025,4.425]){
    const eau=new T.Mesh(geo,mat);
    eau.name='lame-du-deversoir';
    eau.userData.sansContact=true;
    eau.position.x=x;
    group.add(eau);
    const remous=new T.Mesh(rouleau,mousse);
    remous.position.set(x,barrage.aval,2.26);
    remous.userData.sansContact=true;remous.name='ressaut';
    group.add(remous);
  }
  group.add(embruns(water,low));
}
