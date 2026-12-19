// Le Durgeon emprunte le rendu miroir du lac. Les surfaces sont sur
// le calque 1, absent du miroir, pour ne jamais lire sa cible en écriture.
import * as T from 'three';
import {barrage} from './hydrologie.js';
import {PORTEE_BIEF} from './champ.js';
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
      float crete=nuage(vec2(.82*u,.91*time));
      float impact=1.726+.619*crete;
      float avance=v-impact;
      float tourbillon=grainEau(vec2(u*.39,(avance-1.42*time)*.71))-.5;
      vec2 ruban=vec2(u+.219*sin(v*1.39+time)+.57*tourbillon,
        avance-time*1.53+.322*sin(u*1.57+avance*.47)+.415*tourbillon);
      float masse=nuage(ruban*vec2(1.43,1.6));
      float remous=nuage(ruban*vec2(4.5,2.1)+.49*masse);
      rouleau=chenal*(1.-smoothstep(.14,1.82,abs(avance)+1.15*(masse-.5)+.73*tourbillon));
      float ile=1.-smoothstep(.16,.53+max(avance,0.)*.03,abs(u+1.8));
      float trace=chenal*exp(-.267*abs(avance))*(1.-ile*.95);
      float moutons=smoothstep(.461,.728,remous*.48+.52*masse+trace*.127+.216*tourbillon);
      float creux=bulles(ruban*7.9+masse,pixel*7.9);
      ecume=clamp(rouleau*(.223+remous*.56)+moutons*trace*1.19,0.,1.)*(.619+.381*creux);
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
    // Au loin et dans le lit aval sous la cote zéro, le miroir du lac
    // n'est plus disponible. Conserver la lumière diffuse du sous-bois.
    float proche=(1.-smoothstep(74.,${PORTEE_BIEF.toFixed(1)},dist))*smoothstep(.0,.37,cameraPosition.y);
    vec3 couvert=mix(rive,skyLight*vec3(.43,.58,.395),.51-.25*abri);
    vec3 miroirRive=mix(couvert,image*vec3(.676,.709,.534),champ*proche);
    vec3 reflet=mix(rive,miroirRive,(1.-.831*abri)*(1.-.46*mist));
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

// Une seule texture de bruit périodique mipmappée. Les nappes et leur
// nuage d'écume l'échantillonnent à des échelles différentes. Les canaux
// restent centrés sur une demi-teinte, même sous la taille d'un pixel.
function turbulence(){
  const n=256,a=new Uint8Array(n*n*4);
  let seed=97675;
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const x=new Float32Array(n*n);
  for(let couche=0;couche<4;couche++){
    x.fill(0);
    for(let d=8,w=.6;d<=128;d*=2,w*=.579){
      const noeuds=Float32Array.from({length:d*d},()=>2*rnd()-1);
      const v=(i,j)=>noeuds[(i%d)+(j%d)*d];
      for(let j=0;j<n;j++){
        const py=j*d/n,b=Math.floor(py),ry=T.MathUtils.smoothstep(py-b,0,1);
        for(let i=0;i<n;i++){
          const px=i*d/n,l=Math.floor(px),rx=T.MathUtils.smoothstep(px-l,0,1);
          const u=T.MathUtils.lerp(v(l,b),v(l+1,b),rx),e=T.MathUtils.lerp(v(l,b+1),v(l+1,b+1),rx);
          x[i+n*j]+=w*T.MathUtils.lerp(u,e,ry);
        }
      }
    }
    for(let i=0;i<n*n;i++)a[i*4+couche]=T.MathUtils.clamp(127.5+153*x[i],0,255);
  }
  const m=new T.DataTexture(a,n,n);
  m.wrapS=m.wrapT=T.RepeatWrapping;
  m.magFilter=T.LinearFilter;m.minFilter=T.LinearMipmapLinearFilter;
  m.generateMipmaps=true;m.needsUpdate=true;
  return {value:m};
}

// La vitesse initiale d'un filet reste constante durant sa chute. Le
// relief d'une onde au départ se retrouve dans son point d'impact.
// x suit le seuil entier, y compris derrière la pile centrale.
const poussee=/* glsl */`
  uniform vec4 seuil;
  float largeurJet(){
    return dot(modelMatrix[3].xz-seuil.xy,seuil.zw);
  }
  float debit(float x,float depart){
    return 1.27+.126*cos(2.84*x-.93*depart+.9*sin(x*1.52))
      +.147*sin(5.15*x+3.06*depart+.58*sin(x*3.1+depart))
      +.078*sin(10.73*x+4.25*depart)+.058*cos(13.13*x-6.57*depart);
  }
`;
const jetVertex=/* glsl */`
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  uniform float time;
  varying vec3 vFilet;
  varying vec3 vEau;
  ${poussee}
  void main(){
    float x=position.x+largeurJet();
    float t=uv.y,depart=time-t;
    float bord=smoothstep(.03,.61,5.88-abs(position.x));
    float courant=debit(x,depart);
    vec3 loc=position;
    loc.z+=t*(courant*(.75+.25*bord)+.037*cos(x*24.+depart*8.1));
    loc.x+=.057*t*bord*sin(2.44*x+2.67*depart);
    loc.y-=4.905*t*t;
    loc.y+=.016*sin(x*3.16-4.9*depart)*smoothstep(.0,.17,t);
    vec4 p=modelMatrix*vec4(loc,1.);
    vEau=p.xyz;
    vFilet=vec3(x,t,bord);
    vec4 mvPosition=viewMatrix*p;
    gl_Position=projectionMatrix*mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
const jetFragment=common+/* glsl */`
  varying vec3 vFilet;
  uniform sampler2D mouvement;
  uniform vec4 seuil;
  void main(){
    #include <logdepthbuf_fragment>
    float t=vFilet.y, x=vFilet.x;
    float passage=t-time;
    // Un écoulement plus lent subsiste près des bajoyers. Les veines
    // prennent progressivement l'air et restent translucides à la lèvre.
    vec4 debit=texture2D(mouvement,vec2(.107*x,.19*passage));
    vec2 plissement=vec2(.082*debit.a+.032*debit.r,.111*debit.b);
    vec2 traits=vec2(.461*x,.335*passage)+plissement;
    vec4 lame=texture2D(mouvement,traits);
    vec4 fin=texture2D(mouvement,vec2(1.379*x,.762*passage)+.172*lame.rg+plissement);
    vec4 air=texture2D(mouvement,vec2(4.128*x,1.421*passage)+lame.bg*.21);
    float agitation=.79*(debit.g-.5)+.57*(lame.a-.5)+.366*(fin.g-.5)+.22*(air.b-.5);
    float veine=.41*fin.a+.339*lame.b+.251*air.a;
    float nuage=smoothstep(.156,.718,t+agitation+.27*(veine-.5));
    float pente=atan(9.81*t,1.32);
    vec3 N=vec3(0.,cos(pente),sin(pente));
    N.x+=.79*(lame.r-.5)+.309*(fin.g-.5);
    N.y+=.411*(fin.b-.5)+.24*(air.b-.5);
    N=normalize(N);
    vec3 V=normalize(cameraPosition-vEau);
    float F=pow(1.-clamp(abs(dot(V,vec3(seuil.z*N.x-seuil.w*N.z,N.y,seuil.w*N.x+seuil.z*N.z))),0.,1.),3.);
    vec3 soleil=sunColor*max(.0,sunDir.y)*(.083+.917*sunlight(vEau));
    vec3 lum=skyLight*(.97+.354*N.y)+soleil*.32;
    vec3 eau=vec3(.039,.099,.085)+vec3(.082,.116,.099)*(debit.b+.33*F);
    float caresse=smoothstep(.582,.736,veine+.145*(lame.r-.5));
    float lueur=(.31*caresse+.064*F)*(1.-smoothstep(.58,.8,t));
    vec3 vitre=eau*lum+skyLight*(lueur+.061*(fin.r-.5));
    float pores=.6*fin.r+.4*air.g;
    vec3 creme=vec3(.387,.452,.431)*(skyLight*1.873+soleil*.682)*(.632+.51*pores+.229*veine);
    float eclat=smoothstep(.49,.69,air.g+.27*fin.g-.149);
    vec3 ecume=mix(vitre,creme,.454*nuage+.546*smoothstep(.17,.61,nuage+.41*(pores-.5)));
    ecume+=eclat*(.066+.114*nuage)*(skyLight+soleil)*(.3+.7*smoothstep(.02,.31,t));
    gl_FragColor=vec4(ecume*(.78+.22*vFilet.z),1.);
`+sortie;


function embruns(water,low){
  const n=low?680:1950;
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
  geo.boundingSphere=new T.Sphere(new T.Vector3(-1.8,barrage.aval,2.27),13.65);
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{...parametres(water),aval:{value:barrage.aval}},
    vertexShader:/* glsl */`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,aval;
      ${poussee}
      attribute vec3 jet;
      varying vec2 p;
      varying float force;
      void main(){
        float x=jet.x*24.09-13.84;
        // Brume et gouttes partent du même point d'impact. Chaque
        // particule conserve le débit du filet qui l'a projetée.
        float brume=step(.921,fract(23.41*jet.y+jet.z));
        float vitesse=(1.39+.74*jet.z)*(1.-.49*brume);
        float phase=time*vitesse+jet.y;
        float rnd=fract(jet.y+floor(phase)*.618);
        float t=fract(phase);
        float debitJet=debit(x,time-t/vitesse-.696);
        float energie=smoothstep(.86,1.68,debitJet);
        float eclat=.137+(.371+.365*energie)*rnd*rnd;
        float taille=mix(.013+.062*jet.z,.43+.73*t,brume);
        vec3 base=vec3(x+.59*(jet.y-.5)*t,aval+.056+4.*eclat*t*(1.-t)+brume*t*.48,
          1.019+.698*debitJet+(.55+1.47*jet.z)*t);
        vec4 mv=modelViewMatrix*vec4(base,1.);
        mv.xy+=vec2(1.,1.+1.78*abs(2.*t-1.)*(1.-brume))*position.xy*taille;
        p=uv*2.-1.;
        force=smoothstep(.0,.11,t)*(1.-smoothstep(.51,1.,t))*(1.-smoothstep(27.,101.,-mv.z))*smoothstep(.28,.65,abs(x+1.8));
        force*=mix(1.,.167,brume)*(.51+.6*energie);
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
  jets.renderOrder=3;
  jets.layers.set(1);
  jets.name='embruns-du-seuil';
  return jets;
}

export function chute(group,water,low){
  const mouvement=turbulence();
  const mat=new T.ShaderMaterial({
    uniforms:{...parametres(water),mouvement},vertexShader:jetVertex,fragmentShader:jetFragment,
    fog:true,side:T.DoubleSide
  });
  const geo=new T.PlaneGeometry(11.76,1,low?81:196,low?16:31);
  const p=geo.attributes.position,uv=geo.attributes.uv;
  const duree=Math.sqrt((barrage.amont+.17-barrage.aval)/4.905);
  for(let i=0;i<p.count;i++){
    const t=duree*(1-uv.getY(i));
    p.setY(i,barrage.amont+.013);p.setZ(i,1.006);
    uv.setY(i,t);
  }
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,barrage.aval*.5,1.48),6.22);
  // Le bourrelet du ressaut a une vraie épaisseur. Ses deux bords
  // descendent sous le bief, sans deuxième plaque au ras de la surface.
  const rouleau=new T.PlaneGeometry(11.714,2.77,low?65:143,low?14:26).rotateX(-Math.PI/2);
  rouleau.boundingSphere=new T.Sphere(new T.Vector3(),6.2);
  const mousse=new T.ShaderMaterial({
    side:T.DoubleSide,fog:true,uniforms:{...parametres(water),mouvement},
    transparent:true,depthWrite:false,forceSinglePass:true,
    vertexShader:/* glsl */`
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      uniform float time;
      varying vec3 vEau;
      varying vec2 filet;
      ${poussee}
      void main(){
        vec3 q=position;
        float x=q.x+largeurJet(),t=q.z;
        float a=sin(7.31*x-13.2*t+5.6*time)+cos(10.3*x+15.2*t-time*7.7);
        float b=sin(19.81*x-9.17*t+time*8.)+.7*sin(4.79*x+2.6*t-time*3.11);
        float front=.698*(debit(x,time-.696)-1.27);
        float crete=exp(-3.43*pow(abs(t+.097*b),2.));
        q.y+=-.054+(.291+.058*a+.059*b+.091*sin(2.37*x-4.1*time))*crete;
        q.z+=.036*a+.028*b+front;
        filet=vec2(x,t);
        vec4 p=modelMatrix*vec4(q,1.);
        vEau=p.xyz;
        vec4 mvPosition=viewMatrix*p;
        gl_Position=projectionMatrix*mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader:common+/* glsl */`
      varying vec2 filet;
      uniform sampler2D mouvement;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 p=filet*vec2(.237,.319);
        p.y-=time*.41;
        vec4 grain=texture2D(mouvement,p);
        vec4 air=texture2D(mouvement,p*3.19+grain.ag*.148);
        float bruit=.45*grain.g+.33*air.r+.22*texture2D(mouvement,p*8.34+air.rg*.104).a;
        float houle=1.-smoothstep(.0,.84,abs(filet.y+.562*(grain.r-.5)));
        vec3 lumiere=skyLight*(1.71+.28*houle)+sunColor*max(.0,sunDir.y)*(.1+.565*sunlight(vEau));
        vec3 mousse=mix(vec3(.071,.142,.133),vec3(.499,.538,.506),smoothstep(.264,.78,bruit+.18*houle));
        float contour=1.-smoothstep(.257,.718,abs(filet.y)+.79*(grain.g-.51)+.412*(air.b-.5));
        gl_FragColor=vec4(mousse*lumiere,contour*(.55+.45*houle));
    `+sortie
  });
  for(const x of [-8.025,4.425]){
    const eau=new T.Mesh(geo,mat);
    eau.name='lame-du-deversoir';
    eau.userData.sansContact=true;
    eau.position.x=x;
    group.add(eau);
    const remous=new T.Mesh(rouleau,mousse);
    remous.position.set(x,barrage.aval,2.208);
    remous.renderOrder=2;remous.layers.set(1);
    remous.userData.sansContact=true;remous.name='ressaut';
    group.add(remous);
  }
  group.add(embruns(water,low));
}
