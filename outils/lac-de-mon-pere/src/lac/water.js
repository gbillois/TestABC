// Surface du lac. Les vagues viennent du spectre FFT de Sierra Water (src/sierra/spectrum.js),
// remis à l'échelle d'un petit plan d'eau de plaine :
//  - longueur d'onde de pic d'après la formule JONSWAP limitée par le fetch (vent, distance sur l'eau),
//  - abri des rives au vent (fetch local mesuré dans la bathymétrie),
//  - risées qui avancent avec le vent,
//  - rugosité non résolue de Cox et Munk (1954) pour le scintillement du soleil,
//  - eau turbide : transparence au disque de Secchi 0,3 à 1,2 m (AERMC 2023).
import * as T from 'three';
import {weatherUniforms} from './precip.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {makeWind} from '../sierra/capillary.js';
import {waveBands} from '../sierra/spectrum.js';

import {createTrail} from './trail.js';
import {litGLSL,litRiviere,ombresEau} from './lit.js';
import {repartition,rubans,vegetationGLSL} from './herbiers-lac.js';

// Sept places aux pontons et deux mises à l'eau depuis la grève.
const maxCoques = 9;
const g = 9.81;
const HEADING = waveBands[0].heading; // direction de propagation du spectre dans sa tuile

// Le Reflector de Three r180 remplace le plan proche par la surface de
// l'eau avec la convention WebGL [-1,1]. En profondeur inversée le proche
// vaut 1 et le lointain 0. La troisième ligne devient W - plan / (plan·Q),
// Q étant le coin lointain opposé au plan. Sans cette adaptation le ciel
// masque les arbres et les maisons dans les reflets. La matrice de
// texture calculée par Reflector reste celle du miroir non recadré.
export function projectionMiroir(scene,camera,miroir){
  const avant=scene.onBeforeRender;
  const surface=new T.Plane(),plan=new T.Vector4(),q=new T.Vector4();
  scene.onBeforeRender=function(renderer,scene,cible,...args){
    avant.call(this,renderer,scene,cible,...args);
    if(cible!==miroir.camera)return;
    const p=cible.projectionMatrix.elements;
    if(camera.reversedDepth){
      // Au premier rendu, WebGLRenderer réinitialiserait la projection
      // de cette caméra secondaire au changement du mode de profondeur.
      cible._reversedDepth=true;
      surface.setComponents(0,1,0,.009-miroir.matrixWorld.elements[13]).applyMatrix4(cible.matrixWorldInverse);
      const n=surface.normal;
      plan.set(n.x,n.y,n.z,surface.constant);
      q.set(Math.sign(n.x),Math.sign(n.y),0,1).applyMatrix4(camera.projectionMatrixInverse);
      const k=1/Math.max(.0001,plan.dot(q));
      p[2]=-plan.x*k;p[6]=-plan.y*k;p[10]=-1-plan.z*k;p[14]=-plan.w*k;
    }
    // Projeter la portion visible sur les mêmes colonnes physiques.
    // Le facteur de W compense le changement d'origine de la fenêtre.
    // Les coordonnées de lecture du shader et le plan oblique restent
    // ceux du miroir entier. Le reflet des piscines reste plein cadre.
    const {width,viewport}=miroir.getRenderTarget();
    if(viewport.z<width){
      const offset=width-2*viewport.x-viewport.z;
      for(let i=0;i<16;i+=4)p[i]=(width*p[i]+offset*p[i+3])/viewport.z;
    }
    cible.projectionMatrixInverse.copy(cible.projectionMatrix).invert();
  };
}

// Paramètres d'une mer de vent limitée par le fetch (JONSWAP, Hasselmann et al. 1973).
export function windSea(U, fetch) {
  const u = Math.max(.5, U);
  const x = g * fetch / (u * u);
  const fp = 3.5 * (g / u) * Math.pow(x, -.33);
  const Tp = 1 / fp;
  const Lp = g * Tp * Tp / (2 * Math.PI);
  const Hs = .0016 * u * u / g * Math.sqrt(x);
  return {Tp, Lp, Hs};
}

function expand(ring, d) {
  const clockwise = T.ShapeUtils.isClockWise(ring);
  const s = clockwise ? -1 : 1;
  return ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const t = new T.Vector2(b.x - a.x, b.y - a.y).normalize();
    return new T.Vector2(p.x + s * t.y * d, p.y - s * t.x * d);
  });
}

function bedTexture(lake) {
  // Profondeur (m) sur la grille du lac, en demi-flottants. <= 0 : terre ferme.
  const data = new Uint16Array(lake.w * lake.h);
  for (let i = 0; i < data.length; i++) data[i] = T.DataUtils.toHalfFloat(Math.max(-2, Math.min(4, -lake.y[i])));
  const tex = new T.DataTexture(data, lake.w, lake.h, T.RedFormat, T.HalfFloatType);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

const vertexShader = /* glsl */`
  uniform mat4 textureMatrix;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.);
    vWorld = world.xyz;
    vMirror = textureMatrix * vec4(position, 1.);
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */`
  ${vegetationGLSL}
  uniform sampler2D tDiffuse, windMap, bedMap, shipMap, shadeMap;
  uniform vec4 shipRect;
  uniform vec4 hull[${maxCoques}], lengthBeam[${maxCoques}];
  uniform int hullCount;
  uniform mat4 shadeMatrix;
  uniform float shadeScale;
  uniform vec3 color;
  uniform int wakeCount;
  uniform vec4 swimmers[8], strokes[8];  // xz, cap ; longueur, vitesse, phase, distance
  uniform vec4 parcours[8];             // déplacements filtrés sur 1,45 et 4,25 s
  uniform float dusk, mist, whiteSky, rainRate, gel;
  uniform vec4 bedRect;
  uniform float time, waveScale, windForce, gustiness, kd, roughness2, projScale, glintScale, ripple;
  uniform vec2 windDir, windRot, gustOrigin;
  uniform vec3 oldMap; // rotation et échelle du train de vagues précédent
  uniform vec2 oldDir;
  uniform float oldWeight;
  uniform vec3 sunDir, sunColor, skyLight, bodyColor, sandColor, mudColor;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <packing>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${litGLSL}

  float depthAt(vec2 p) { return texture2D(bedMap, (p - bedRect.xy) / bedRect.zw).r; }

  // Fresnel exact de l'interface air-eau (n = 1,333), moyenne des polarisations s et p (Sierra Water, optics.js
  // filmFresnel ; MIT). v : cosinus de l'angle d'incidence dans l'air. 2 % à la verticale, 6 % à 60°, 35 % à 85°.
  float fresnelEau(float v) {
    v = clamp(v, 0., 1.);
    float t = sqrt(.43722 + .56278 * v * v);
    float rs = (v - 1.333 * t) / (v + 1.333 * t), rp = (t - 1.333 * v) / (t + 1.333 * v);
    return .5 * (rs * rs + rp * rp);
  }

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  // Sans sinus à très grand argument, pour préserver les microbulles à 1 km.
  float salt(vec2 p){
    vec3 n=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

${ombresEau}
  // Ombre de contact sous les bordés et liseré de tension de surface.
  float vesselShade(vec2 p,inout vec2 slope){
    float shade=0.;
    for(int i=0;i<${maxCoques};i++){
      if(i>=hullCount)break;
      vec2 off=p-hull[i].xy;
      if(dot(off,off)>14.)continue;
      vec4 lb=lengthBeam[i];
      vec2 f=hull[i].zw, right=vec2(-f.y,f.x);
      float x=dot(off,f), z=dot(off,right);
      float d=abs(z)-lb.z;
      // lb.z est la distance de chaque flotteur à l'axe du catamaran.
      float u=(x-.024*lb.x)/lb.x;
      float radius=lb.y*(1.-.53*pow(max(u,0.),2.)-.13*max(-u,0.));
      vec2 q=vec2(abs(x)-lb.x,abs(d)-max(.09,radius));
      float dist=length(max(q,0.))+min(0.,max(q.x,q.y));
      float edge=exp(-max(0.,dist)*4.37);
      shade=max(shade,.66*edge);
      slope+=right*sign(z*d)*edge*lb.w*.035;
    }
    return shade;
  }

  // Ondes transverses derrière les oiseaux. On modifie la pente qui
  // réfracte le reflet lui-même plutôt que de peindre une traînée dessus.
  vec2 wash(vec2 p,float pixel,out float shade){
    vec2 deltaSlope=vec2(0.);
    shade=0.;
    for(int i=0;i<8;i++){
      if(i>=wakeCount) break;
      vec4 bird=swimmers[i], swim=strokes[i];
      vec2 rel=(p-bird.xy)/swim.x;
      if(dot(rel,rel)>100.)continue;
      vec2 side=vec2(-bird.w,bird.z);
      float x=-dot(rel,bird.zw),y=dot(rel,side);
      float edge=length(vec2(x*2.35,y*4.86));
      float contact=exp(-abs(edge-1.)*7.);
      float reduce=1.-smoothstep(.085,.56,pixel/swim.x);
      vec4 trace=parcours[i];
      if(dot(trace,trace)>.00001){
        // L'étrave reste attachée au poitrail, les bras de l'onde
        // épousent la trajectoire laissée dans le virage. Les pattes
        // poussent alternativement, avec une traîne de rides plus fines.
        float r=length(rel);
        vec2 voie=mix(trace.xy,trace.zw,smoothstep(.86,3.8,r));
        float ecart=dot(voie,side)/max(.06,length(voie));
        vec2 axe=normalize(bird.zw+side*ecart*smoothstep(.28,1.22,r)*1.76);
        float arriere=-dot(rel,axe), lat=dot(rel,vec2(-axe.y,axe.x));
        float force=smoothstep(.015,.205,max(swim.y,length(trace.zw)*.19));
        float nappe=force*smoothstep(-.31,.28,arriere)*(1.-smoothstep(1.3,5.+3.*force,arriere));
        float d=abs(lat)-.18-.238*max(arriere,0.);
        float onde=d*41./(1.+r*.171)-time*2.38+swim.z+.33*sin(arriere*4.4-time*2.+swim.z+sign(lat));
        float bras=exp(-abs(d)*6.45);
        float rides=sin(onde)+.36*sin(1.98*onde+.29*arriere);
        float battement=.32*exp(-abs(lat)*5.5)*sin(20.*arriere-time*6.2+swim.z+2.7*lat);
        float remous=nappe*(bras*rides+battement);
        float proue=sin(edge*8.6-time*2.85)*exp(-abs(edge-1.)*1.6);
        deltaSlope+=((side*sign(lat)+axe*.29)*remous*.047+normalize(rel+vec2(.0001))*proue*.032)*reduce;
        shade+=reduce*(.47*contact+.108*nappe*bras+.18*remous+.126*proue+.11*nappe*exp(-abs(lat)*6.));
        continue;
      }
      float trail=smoothstep(-.43,.34,x)*(1.-smoothstep(3.,9.,x));
      float amp=trail*smoothstep(.01,.23,swim.y);
      float arm=abs(y)-(.183+max(0.,x)*.252);
      float freq=31./(1.+max(x,0.)*.095);
      float ripple=arm*freq+.57*sin(x*5.-time*2.4+swim.z);
      float crest=exp(-abs(arm)*4.7);
      float wheel=exp(-abs(y)*2.5)*sin(x*15.-time*4.7+swim.z);
      float wave=amp*(crest*sin(ripple)+.31*wheel);
      float bow=sin(edge*9.-time*3.3)*exp(-abs(edge-1.)*1.23);
      deltaSlope+=((side*sign(y)+bird.zw*.28)*wave*.036+normalize(rel+vec2(.0001))*bow*.024)*reduce;
      shade+=reduce*(.47*contact+.17*amp*crest+.19*wave+.095*bow+.13*amp*exp(-abs(y)*6.));
    }
    return deltaSlope;
  }

  vec2 vagues(vec2 p, vec3 rep, vec2 direction, float strength, float gust, float shelter,
              out vec2 s0, out vec2 s1, out vec2 s2, out vec2 s3, out float k3, out float ridges) {
    // Pentes des deux bandes du spectre Sierra, tournées dans le vent et mises à l'échelle.
    mat2 R = mat2(rep.x,rep.y,-rep.y,rep.x);
    vec2 q = R * p / rep.z;
    s0 = texture2D(windMap, q / 26.4).rg - .5;
    s1 = texture2D(windMap, q / 5.82).ba - .5;
    s2 = texture2D(windMap, mat2(.8, .6, -.6, .8) * q / 1.93).ba - .5;
    // Vaguelettes de près (vérificateur : l'eau proche doit casser les reflets des nuages).
    s3 = texture2D(windMap, mat2(.6, -.8, .8, .6) * q / .71).rg - .5;
    // Les deux bandes fines s'éteignent quand une ride devient plus petite qu'un pixel (pas de moiré),
    // et non plus à 70 m : de loin, vues en raccourci, elles font les traits horizontaux des photos.
    float fw2 = length(fwidth(q / 1.93)), fw3 = length(fwidth(q / .71));
    float k2 = 1. - smoothstep(.25, .9, fw2); k3 = 1. - smoothstep(.25, .9, fw3);
    // Les rides fines, quand elles sont résolues (de près), portent l'essentiel de la pente : on les voit comme des
    // traits clairs et sombres (IMG_6511, vent de 3 à 4 m/s) au lieu d'un flou gris uniforme.
    vec2 slope = (s0 * .22 + s1 * .1 + (s2 * .13 * k2 + s3 * .09 * k3)) * strength;
    // Rides capillaires toujours présentes (même par vent nul, la surface d'un lac frissonne) :
    // elles brisent les reflets en traits horizontaux (IMG_3019) et la traînée de la Lune en taches.
    float calm = ripple * (.22+.78*shelter) * (.3 + .95 * gust);
    slope += (s1 * .05 + s2 * .07 * k2 + s3 * .06 * k3) * calm;
    slope = slope * R; // retour au repère du monde (transposée)
    // Petite houle résiduelle même dans le dévent de la rive. Trains de rides
    // filtrés d'après leur empreinte pour garder des filets fins en perspective.
    float flow=dot(direction,p),crossFlow=dot(vec2(-direction.y,direction.x),p);
    float waveA=flow*13.4+crossFlow*3.8-time*4.7+1.6*sin(crossFlow*1.4+time*.34);
    float waveB=flow*23.2-crossFlow*5.2-time*6.6+1.24*sin(crossFlow*2.4+time*.67);
    float modulate=.55+.45*sin(.67*flow+.47*crossFlow-time*.38);
    float trains=sin(waveA)*(1.-smoothstep(1.7,4.6,fwidth(waveA)))+
                 .72*sin(waveB)*(1.-smoothstep(1.7,4.6,fwidth(waveB)));
    ridges=trains*modulate*(.0011+.021*strength+.004*calm);
    slope+=direction*ridges;
    // Petites ondes longues vues en raccourci. Elles restent résolues dans un
    // téléobjectif, même lorsque les rides capillaires deviennent subpixel.
    float slow = flow*3.3+crossFlow*.74-time*2.15+.76*sin(flow*1.1+crossFlow*1.93);
    float swell = flow*1.94-crossFlow*.37-time*1.39+.72*sin(crossFlow*.58);
    slope += direction*(sin(slow)*(1.-smoothstep(2.,5.,fwidth(slow)))*.0027
              +sin(swell)*(1.-smoothstep(2.,5.,fwidth(swell)))*.0019)*(.74+.75*modulate);

    return slope;
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = vWorld.xz;
    vec3 toEye = cameraPosition - vWorld;
    float dist = length(toEye);
    vec3 V = toEye / dist;

    // Fetch local : distance parcourue sur l'eau par le vent avant d'arriver ici.
    // Marche vers l'amont ; le passage à la terre est interpolé entre deux pas (pas de paliers).
    float fetch = 400.;
    float dPrev = 0., hPrev = max(.01, depthAt(p));
    for (int i = 1; i <= 14; i++) {
      float d = 2.2 * float(i * i);
      float h = depthAt(p - windDir * d);
      // (seul le premier passage à la terre compte : on s'arrête là, quatorze lectures de moins près des rives au vent)
      if (h <= 0.) { fetch = mix(dPrev, d, hPrev / max(1e-3, hPrev - h)); break; }
      dPrev = d; hPrev = h;
    }
    float shelter = .14 + .86*smoothstep(1., 146., fetch);
    // Dans le coude boisé, à l'est du pont, les rayons de fetch
    // espacés pouvaient sauter la berge et créer une cassure de reflet.
    // Abri local continu dans le chenal, fondu à l'entrée sur 16 m.
    float abriBras = smoothstep(770.,786.,p.x)*(1.-smoothstep(348.,366.,p.y));
    shelter = mix(shelter, .18 + .07*smoothstep(.04,.67,depthAt(p)), abriBras);
    // Risées : plaques de vent plus fort qui dérivent avec le vent.
    vec2 g = p - gustOrigin;
    float gust = .62 * vnoise(g / 95.) + .38 * vnoise(g / 37. + 11.);
    float strength = windForce * shelter * mix(1., .35 + 1.3 * gust, gustiness);

    vec2 s0,s1,s2,s3;
    float k3,ridges;
    vec2 slope=vagues(p,vec3(windRot,waveScale),windDir,strength,gust,shelter,s0,s1,s2,s3,k3,ridges);
    // Seule une nouvelle consigne de vent justifie le second échantillonnage.
    if(oldWeight>0.){
      vec2 b0,b1,b2,b3;
      float filtre,cretes;
      vec2 avant=vagues(p,oldMap,oldDir,strength,gust,shelter,b0,b1,b2,b3,filtre,cretes);
      slope=mix(slope,avant,oldWeight);
      s0=mix(s0,b0,oldWeight); s1=mix(s1,b1,oldWeight);
      s2=mix(s2,b2,oldWeight); s3=mix(s3,b3,oldWeight);
      k3=mix(k3,filtre,oldWeight); ridges=mix(ridges,cretes,oldWeight);
    }
    mat2 R=mat2(windRot.x,windRot.y,-windRot.y,windRot.x);
    vec2 q=R*p/waveScale;
    float pixel=length(fwidth(p));
    vec2 dxHerbe=dFdx(p),dyHerbe=dFdy(p);
    vec2 herbier=tapis(p,pixel);
    float calm=ripple*(.22+.78*shelter)*(.3+.95*gust);

    float bras=brasCalme(p);
    slope*=1.-.67*bras;
    float shadowWake;
    slope+=wash(p,pixel,shadowWake);
    float contact=0.;
    if(dist<95.&&hullCount>0)contact=vesselShade(p,slope);
    float foam=0., crest=0., wakePower=0.;
    vec2 field=(p-shipRect.xy)*shipRect.z;
    vec2 extent=abs(field-.5);
    float radius=max(extent.x,extent.y);
    if(shipRect.w>.5 && radius<.489){
      float fade=1.-smoothstep(.356,.489,radius);
      vec4 value=texture2D(shipMap,field);
      vec2 change=(value.rg-128./255.)*1.157*fade;
      crest=(value.a-128./255.)*fade;
      wakePower=min(1.,length(change)*8.+abs(crest)*1.3);
      vec2 broken=p+change*.41+vec2(s1)*.34+sin(p.yx*6.+time*1.1)*.027;
      float cells=vnoise(broken*3.1+vec2(time*.31,0.));
      float spray=salt(floor(127.*broken));
      float fleck=salt(floor(38.*broken+time*.31));
      float froth=value.b*fade;
      vec2 chop=(s0*1.27+s1+s2*1.76+s3*1.86);
      slope+=change+chop*(.62*froth+.147*wakePower);
      float bubbles=froth*(.23+.72*cells+.36*fleck+.41*spray)+max(crest,0.)*.16;
      foam=clamp((.32+.61*spray)*bubbles*smoothstep(.086,.95,bubbles+.21*fleck),0.,1.);
    }
    // ---- Bord de l'eau, d'après Sierra Water (Rehan, MIT ; runup.js shoreWaves, water.js swashLine, optics.js) ----
    // Profondeur exacte sous ce point : la carte du fond plus le même bruit que le maillage fin de la grève (terrain.js),
    // pente du fond, direction de la terre et distance horizontale à la ligne d'eau.
    float yBed = -depthAt(p);
    if(bras>0.){
      vec4 lit=litLocal(p);
      yBed=mix(yBed,lit.x,bras*lit.w);
    }
    yBed += (.037*sin(6.*p.x+4.*p.y)+.028*cos(11.*p.x-8.*p.y)+.02*sin(3.*p.x+2.*p.y))*(1.-smoothstep(.025,.095,abs(yBed)));
    float h0 = max(0., -yBed);
    herbier*=smoothstep(.049,.34,h0);
    // Les pointes à fleur d'eau freinent les petites rides. Un bateau
    // couche les feuilles au passage, son écume reste visible.
    herbier.g*=1.-min(1.,foam*2.+wakePower*.62+contact);
    slope*=1.-.49*herbier.g;
    vec2 gd = vec2(depthAt(p+vec2(1.,0.))-depthAt(p-vec2(1.,0.)), depthAt(p+vec2(0.,1.))-depthAt(p-vec2(0.,1.)))*.5;
    float pitch = max(.02, length(gd));
    vec2 inward = -gd/pitch, along2 = vec2(-inward.y, inward.x);
    float dShore = h0/pitch;
    // Le gel matinal commence sur les petits fonds abrités. Les contours
    // restent attachés aux galets, indépendamment de la phase des vagues.
    float glace=0., frasil=0., givre=0.;
    if(gel>.001 && h0<.81 && dShore<3.2 && dist<190.){
      float zone=smoothstep(.15,.55,vnoise(p*.077+vec2(6.7,2.4)));
      float abri=(1.-.38*shelter)*mix(.09,1.06,zone);
      float avance=.24+1.6*vnoise(p*.27)+.56*vnoise(p*1.6)+.25*vnoise(p*5.7);
      float bord=avance*gel*abri-dShore-.13-.38*h0;
      float coupe=.053+min(.19,pixel*.84);
      glace=smoothstep(-coupe,coupe,bord)*smoothstep(.0,.24,gel)
           *(1.-smoothstep(.33,.79,h0))*(1.-smoothstep(96.,188.,dist))
           *(1.-smoothstep(.01,.5,wakePower+foam));
      float grain=vnoise(p*9.1);
      frasil=1.-smoothstep(.0,.119+.105*grain,abs(bord));
      float craquelure=0.;
      if(glace>.01 && pixel<.073) {
        // Fronts de cristallisation irréguliers. Deux germes presque à
        // égale distance laissent une veine. Aucun quadrillage sur la rive.
        vec2 cell=mat2(.82,.58,-.58,.82)*p*1.14+.013*grain;
        vec2 i=floor(cell), f=fract(cell);
        float a=4.,b=4.;
        for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
          vec2 n=vec2(float(j),float(k));
          vec2 delta=n+.13+.74*vec2(salt(i+n),salt(i+n+31.7))-f;
          float d=dot(delta,delta);
          b=min(b,max(a,d));a=min(a,d);
        }
        float veine=sqrt(b)-sqrt(a);
        craquelure=(1.-smoothstep(.003,.022+pixel*.35,veine))*(1.-smoothstep(.014,.073,pixel));
      }
      givre=.093+.4*vnoise(p*2.7)+.237*grain+.22*craquelure+.27*frasil;
    }
    // Vaguelettes de bord (swash) : trois trains dont la longueur d'onde raccourcit vers la rive, plus forts sur la rive
    // au vent ; elles montent et redescendent sur les 2,5 derniers mètres. Toujours un peu présentes, même par calme.
    vec3 lap = vec3(0.);
    if (dShore < 2.55 && dist < 160.) {
      float sc = inversesqrt(1.+pitch*pitch), d = dShore*sc;
      // (axe fixe : l'axe local de la rive, tiré d'une carte du fond à 2 m, faisait des tourbillons en empreinte digitale)
      float al = dot(p, vec2(.8,.6));
      float incident = dot(-inward, windDir);
      float strengthS = .49+.51*smoothstep(-.69,.46,incident);
      float u = clamp((d-.55)/2.,0.,1.), env = 1.-u*u*(3.-2.*u);
      float inv = 1./(1.+.87*d), phase = d*(1.71+1.62*inv), k = 1.71+1.62*inv*inv;
      float first = 3.57*time+.43*al+1.3*vnoise(p*.21), second = 4.73*time-.69*al;
      vec3 a = vec3(first+phase, second+1.39*phase, first-phase-.51);
      vec3 amp = vec3(.026,.013,.0052)*strengthS;
      float hh = dot(amp, sin(a));
      vec3 gg = amp*cos(a)*env;
      float crossSlope = k*dot(gg, vec3(1.,1.39,-1.)) - 6.*u*(1.-u)*hh/2.;
      vec2 grad = inward*crossSlope + along2*dot(gg, vec3(.43,-.69,.43));
      lap = vec3(grad*.6*smoothstep(48.,14.,dist), hh*env) * (.35+.65*clamp(strength*2.2+calm*.5,0.,1.));
    }
    lap*=(1.-.87*bras)*(1.-glace);
    slope += lap.xy;
    // La vaguelette qui recule découvre la grève ; celle qui monte noie le bord : profondeur effective.
    float hEff = h0 + lap.z;
    // Ronds de pluie : dans chaque cellule de 60 cm, une goutte tombe à son heure et un anneau s'élargit puis s'éteint.
    if (rainRate > .01 && dist < 60.) {
      vec2 rp = p * 1.6, ci = floor(rp), ringSlope = vec2(0.);
      for (int a = -1; a <= 1; a++) for (int b = -1; b <= 1; b++) {
        vec2 c = ci + vec2(float(a), float(b));
        float r1 = salt(c), r2 = salt(c + 17.3);
        if (r2 > .35 + .65 * rainRate) continue;
        float life = fract(time * .85 + r1 * 7.);
        vec2 d = rp - c - vec2(r1, r2);
        float w = length(d) - life * 1.15;
        ringSlope += normalize(d + 1e-4) * exp(-w * w * 70.) * (1. - life) * cos(w * 32.) * .3;
      }
      slope += ringSlope * rainRate * .7 * (1. - smoothstep(10., 34., dist));
    }
    slope*=1.-.979*glace;
    float lightMask=dist<155.?sunlight(vWorld):1.;
    vec3 N = normalize(vec3(-slope.x, 1., -slope.y));

    // Reflet : rendu miroir de la scène. Une surface ridée renvoie, pour chaque pixel, la lumière
    // d'un éventail de directions : les facettes inclinées vers l'observateur montrent le ciel
    // au-dessus des arbres (Cox et Munk : écart-type des pentes ~ sqrt(0,003 + 0,00512 U)).
    // On moyenne le miroir sur cet éventail, surtout vers le ciel (vers le bas de l'image miroir).
    float cosV = max(.0001, dot(N, V));
    vec2 uv0 = vMirror.xy / vMirror.w;
    float sigma = .32 * sqrt(roughness2 * 2.) * strength / max(.05, windForce); // pente rms locale (rad)
    // Par calme plat, la division par la force du vent multipliait l'éventail par 20 : la Lune basse tirait une colonne
    // continue jusqu'au rivage (IMG_5277 : un disque et quelques éclats). Plafond : la pente rms de Cox et Munk.
    sigma = min(sigma, sqrt(roughness2 * 2.));
    // La part des pentes dessinée par les rides résolues ne doit plus être floutée une seconde fois.
    sigma *= mix(.57, .2, k3)*(1.-.73*bras);
    sigma *= 1.-.86*clamp(shadowWake*4.,0.,1.);
    float spread = 2. * sigma * projScale;          // angle doublé à la réflexion, en fraction d'image
    // La pente longitudinale déplace le reflet verticalement. La pente
    // transversale le déplace peu lorsque le regard rase la surface.
    vec2 forward = normalize(V.xz+vec2(.00001));
    vec2 across = vec2(-forward.y,forward.x);
    vec2 jitter = vec2(dot(across,slope)*(.035+.19*V.y),dot(forward,slope)*1.34)
                * projScale / (1.+.008*dist);
    jitter=clamp(jitter,vec2(-.026,-.12),vec2(.026,.12));
    float phase = fract(dot(slope, vec2(23., 41.)) * 6. + .5);
    vec3 reflected = vec3(0.);
    float wsum = 0.;
    for (int k = 0; k < 8; k++) {
      float t = (float(k) + phase) / 8.;          // 0 -> 1 : de la réflexion directe vers le ciel
      float off = spread * (t * 3. - .8);
      float w = exp(-.5 * (t * 3. - 1.) * (t * 3. - 1.));
      vec2 uv = uv0 + jitter + vec2(0., -off);
      uv = clamp(uv, vec2(.002), vec2(.998));
      reflected += texture2D(tDiffuse, uv).rgb * w;
      wsum += w;
    }
    reflected /= wsum;
    reflected *= 1. - mist * (.49 + .19*smoothstep(.04,.21,V.y));
    // Fresnel exact (Sierra). Sur une eau ridée, une part des facettes non résolues regarde l'observateur : au ras de
    // l'eau le Fresnel moyen reste un peu en deçà de celui du plan (angle effectif ~ un écart-type et demi de pente).
    // (avant : Schlick, l'angle effectif à 3,7 écarts-types, et un plancher de 5,3 % en regardant vers le bas ; le reflet
    // du ciel restait faible au loin, le corps de l'eau dominait partout : lac laiteux et plat en plein soleil)
    float cosE = sqrt(cosV * cosV + 2.2 * sigma * sigma);
    float F = fresnelEau(cosE);

    // Colonne d'eau turbide : on voit le fond seulement là où il y a peu d'eau.
    // (+12 cm : la carte du fond lisse la pente de la grève ; sans cela l'eau paraît claire sur des mètres)
    // (+12 cm au large comme avant, mais nul au bord : plus de ligne d'eau opaque à 40 % contre la terre)
    float depth = max(0., hEff) + .12*smoothstep(.0,.35,hEff);
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    // Lumière qui entre dans l'eau (éclairement) : soleil direct et tout le ciel, au même compte que la lumière
    // hémisphérique du décor (weather.js : 1,6 x 1,55 du ciel). light (moitié du ciel) reste celle de l'écume.
    vec3 light = sunColor * max(0., sunDir.y) * (.135+.865*lightMask) + skyLight * 1.25;
    vec3 irradiance = light + skyLight * 1.25;
    // Lumière qui ressort de la colonne d'eau (diffusion par les particules), comme dans Sierra Water (optics.js scatter) :
    // bodyColor est la réflectance de la colonne divisée par pi (setSecchi), quelques pour cent au plus. L'eau du lac
    // est donc sombre, vert bleu gris, sous un reflet du ciel qui grandit vers l'horizon. (avant : 8 % de l'éclairement
    // sans le facteur 1/pi, soit l'albédo d'un béton gris : un plan laiteux à midi)
    vec3 body = bodyColor * irradiance * (1. - .51*mist);
    // Criques abritées et peu profondes (anse de la base de voile, bord des pontons) : eau trouble vert brun, vase et
    // algues remises en suspension, plus claire que l'eau du large (photos du propriétaire ; vérificateur : #979385)
    float crique = (1. - smoothstep(.25, .7, shelter)) * (1. - smoothstep(1., 3., depth));
    body = mix(body, vec3(.028, .026, .017) * irradiance * (1. - .51*mist), crique * .75);
    // Sous un plafond gris (pluie, brume, gris sombre), l'eau des photos reste gris vert moyen (IMG_6511, IMG_3019) : l'œil
    // et l'appareil s'adaptent à une scène sans soleil, l'exposition du jeu non. Part diffuse de l'éclairement > 0,7 :
    // jusqu'à 2,5 fois plus de lumière remontante. En plein soleil (part diffuse ~0,3), rien ne change.
    float sunE = dot(sunColor, vec3(.2126,.7152,.0722)) * max(0., sunDir.y);
    float skyE = dot(skyLight, vec3(.2126,.7152,.0722)) * 2.5;
    body *= 1. + 1.5*smoothstep(.7,.95, skyE/(sunE+skyE+1e-4));
    // Facettes tournées vers le soleil : un peu plus de lumière réfractée vers l'œil (Sierra, focus), visible de haut.
    body *= 1. + smoothstep(.105,.78,cosV)*clamp(-1.56*dot(slope,sunDir.xz),-.36,.6)*lightMask;
    // Ciel blanc uniforme (couvert, IMG_3092) : eau gris clair laiteuse, réglage d'après la photo, gardé.
    body = mix(body,vec3(.43,.44,.407)*skyLight, whiteSky*whiteSky);
    // Le bras qui mène au petit pont reste à l'abri des frondaisons.
    // Teinte de la colonne d'eau, indépendante de celle du ciel réfléchi.
    float plantes=.63*vnoise(p*.243)+.37*vnoise(p*.94);
    body=mix(body,mix(vec3(.012,.024,.014),vec3(.029,.039,.014),plantes)*irradiance,bras*.92);
    Tr*=1.-.5*bras*smoothstep(.03,.38,depth);
    reflected*=mix(vec3(1.),vec3(.72,.79,.625),bras*.84);
    // Sous la surface, la masse des feuilles change la teinte de l'eau,
    // sans remplacer le reflet. La lame d'eau est plus sombre au milieu.
    float fondVert=herbier.r*(.37+.57*plantes);
    body=mix(body,mix(vec3(.005,.012,.006),vec3(.035,.038,.012),plantes)*irradiance,fondVert);
    Tr*=1.-.72*fondVert;

    // Soleil sur l'eau, d'après Sierra Water (optics.js directSun) :
    //  - disque solaire (rayon 0,00465 rad) sur la pente résolue, lobe GGX étroit élargi par la variance des normales
    //    dans le pixel (plus de traînée floue, des points nets qui scintillent) ;
    //  - rugosité non résolue de Cox et Munk au loin, là où les rides ne sont plus dessinées (traînée du soleil couchant,
    //    de la Lune) ;
    //  - éclats : une seconde population de petites facettes tirées du même spectre, qui renvoient le soleil par
    //    éclairs isolés hors de la tache principale.
    float NL = max(0., dot(N, sunDir));
    vec3 Rv = 2.*cosV*N - V;
    float ldotr = clamp(dot(Rv, sunDir), 0., 1.);
    vec3 toRay = Rv - sunDir*ldotr;
    vec3 closest = normalize(sunDir + toRay*min(1., .00465*inversesqrt(max(1e-6, dot(toRay,toRay)))));
    vec3 H = normalize(V + closest);
    float NH = max(0., dot(N, H)), HV = max(0., dot(H, V));
    float Fs = fresnelEau(HV);
    vec3 dNx = dFdx(N), dNy = dFdy(N);
    float variance = .039*(dot(dNx,dNx) + dot(dNy,dNy));
    float aS = .009 + .014*wakePower + .028*smoothstep(8.,50.,dist);
    float aa = aS*aS + min(.0034, variance);
    float dn = (1. - NH*NH) + NH*NH*aa;
    float Dn = aa / (3.14159265*dn*dn);
    float sunMask = smoothstep(.001,.09,NL)*smoothstep(0.,.047,cosV);
    float disk = min(25., Dn*Fs*.183/max(.19,cosV)) + .63*pow(NH,320.)*(.124+.68*Fs);
    // Au loin, les rides sont sous le pixel : lobe de Cox et Munk (pentes non résolues), d'autant plus que k3 s'éteint.
    float far = 1. - k3;
    float a2 = roughness2 * (1. + .00035 * dist);
    float t2 = (1. - NH * NH) / max(1e-4, NH * NH);
    float D = exp(-t2 / a2) / (3.14159 * a2 * pow(max(NH, 1e-3), 4.));
    float broad = Fs * D * NL / max(.05, 4. * cosV * max(NL, .05));
    // Éclats (Sierra, flashes) : facettes de 1,8 m de spectre lues avec leur empreinte (textureGrad, sans moiré).
    float flashes = 0.;
    vec2 qx = dFdx(q), qy = dFdy(q);
    float activity = smoothstep(.04,.35,strength+.3*calm);
    // (uniquement de jour, sous un soleil qui fait des reflets nets, et à moins de 180 m : une lecture de texture en plus)
    if (glintScale*sunDir.y > .005 && activity > .0001 && dist < 180. && V.y > .03 && V.y < .7) {
      const mat2 coord = mat2(.8936473,-.8258702,.6769428,.7324977);
      const mat2 turn = mat2(.73441,-.67871,.67871,.73441);
      vec4 facets = textureGrad(windMap, coord*q/1.76, coord*qx/1.76, coord*qy/1.76) - .5;
      vec2 rip = (transpose(turn)*facets.ba)*R;  // (repère du monde, comme la pente)
      vec2 fs = rip*(2.82*min(windForce*1.6+.25*ripple,1.13));
      vec3 facet = normalize(N + vec3(-fs.x, 0., -fs.y));
      float align = clamp(dot(facet, H), 0., 1.);
      float area = abs(qx.x*qy.y - qx.y*qy.x)*waveScale*waveScale;
      const float facetVar = .001125;
      float aa2 = facetVar*1.63 + min(.006, area*.72);
      float spot = aa2/(aa2 + max(0., 1. - align*align));
      float exposed = smoothstep(.01,.124,dot(facet,sunDir))*smoothstep(.05,.17,dot(facet,V));
      float edge = 1.53*(.081+.919*smoothstep(.001,.119,1.-NH*NH));
      float weight = smoothstep(.03,.2,V.y)*(1.-smoothstep(.395,.7,V.y));
      float energy = facetVar*.75*min(15.1, 105.*Fs);
      flashes = (1.-4.*oldWeight*(1.-oldWeight))*weight*activity*exposed*edge*energy/aa2*spot*spot*(1.-smoothstep(140.,180.,dist));
    }
    // Les reflets du soleil s'atténuent au loin (Sierra : 79 % de 47 à 135 m), sauf la traînée large du soleil bas.
    float sunFade = 1. - .79*smoothstep(47.,135.,dist);
    vec3 glint = sunColor * ((disk*sunMask + flashes)*sunFade*(1.-.6*far) + broad*mix(.35,1.,far))
               * smoothstep(-.02, .06, sunDir.y) * glintScale;

    // La fraction transmise est diffusée par la colonne d'eau ; dans l'eau mince, elle laisse voir le fond (alpha).
    float varLight=clamp(dot(forward,slope)*3.9-ridges*5.9+crest*.69,-.38,.47);
    F=mix(F,max(F,.02+.09*wakePower),smoothstep(.225,.52,cosV));
    // (la colonne ne diffuse que sur l'épaisseur d'eau traversée : 1 - Tr ; le fond, rendu par le terrain, fait le reste)
    vec3 colorOut = (F*reflected+(1.-F)*(1.-Tr)*body) * (1.+varLight) + glint*(1.-dusk)*lightMask;
    colorOut *= (1.-clamp(shadowWake,-.25,.78))*(1.-contact);
    colorOut=mix(colorOut,light*vec3(.397,.464,.504),foam*.94);
    // Ombre de contact (ménisque) et frange d'écume sur la crête des vaguelettes, dans moins de 14 cm d'eau.
    float contactShade = .3*(1.-smoothstep(.01,.14,hEff));
    colorOut *= 1. - contactShade*vec3(.98,.88,.75);
    float edgeF = 1.-smoothstep(.016,.144,hEff);
    float flecks = smoothstep(.49,.8, vnoise(p*6.3+vec2(time*.21,0.)) + .62*s3.x + .39*s2.y);
    float lapFoam = smoothstep(.002,.03,lap.z)*edgeF*(.12+.71*flecks)*smoothstep(.002,.019,hEff);
    vec3 bubbles = vec3(.69,.78,.75)*(skyLight*1.1+sunColor*max(0.,sunDir.y)*.35*lightMask)*(.68+.58*vnoise(p*11.));
    colorOut = mix(colorOut, bubbles, lapFoam);
    // Le reflet s'efface dans l'eau très mince (Sierra optics.js) et l'eau devient transparente à la ligne de contact.
    F *= .43+.57*smoothstep(.0,.13,hEff/max(cosT,.05));
    float alpha = (F + (1. - F) * (1. - Tr)) * smoothstep(.0,.022,hEff);
    alpha = max(alpha, lapFoam);
    if(herbier.g>.002){
      vec2 ruban=filaments(p,dxHerbe,dyHerbe,time);
      float touffe=.14+1.43*plantes;
      float couverture=clamp(herbier.g*touffe*(.12+1.79*ruban.x),0.,.87);
      vec3 teinte=mix(vec3(.012,.017,.004),vec3(.086,.098,.029),ruban.y);
      vec3 feuille=teinte*irradiance+reflected*(.047+.15*ruban.y);
      colorOut=mix(colorOut,feuille,couverture);
      alpha=mix(alpha,1.,couverture);
    }
    if(glace>0.){
      vec3 plaque=light*mix(vec3(.096,.168,.201),vec3(.48,.588,.605),min(1.,givre));
      plaque=mix(plaque,reflected,.29*(1.-.52*givre))+.058*glint;
      float opacite=clamp(.42+.43*givre+.085*frasil,0.,.97)*smoothstep(0.,.024,h0);
      colorOut=mix(colorOut,plaque*opacite,glace);
      alpha=mix(alpha,opacite,glace);
    }
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export function geometrieDuLac(lake) {
  const toV2 = ([x, z]) => new T.Vector2(x, -z);
  const shape = new T.Shape(expand(lake.outline.map(toV2), 1.5));
  for (const island of lake.islands) shape.holes.push(new T.Path(expand(island.map(toV2), -1)));
  return new T.ShapeGeometry(shape);
}

export function createWater(data, renderer, {low,sun}) {
  const geo = geometrieDuLac(data.lacEtBras);
  const shader = {
    name: 'Lac de Vesoul-Vaivre',
    uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {
      shipMap:{value:null}, shipRect:{value:new T.Vector4()},
      shadeMap:{value:null}, shadeMatrix:{value:new T.Matrix4()},shadeScale:{value:0},
      hull:{value:Array.from({length:maxCoques},()=>new T.Vector4())},
      lengthBeam:{value:Array.from({length:maxCoques},()=>new T.Vector4())},hullCount:{value:0},
      wakeCount:{value:0}, dusk:{value:0}, mist:{value:0}, whiteSky:{value:0}, gel:{value:0},
      swimmers:{value:Array.from({length:8},()=>new T.Vector4())},
      strokes:{value:Array.from({length:8},()=>new T.Vector4())},
      parcours:{value:Array.from({length:8},()=>new T.Vector4())},
      color: {value: null}, tDiffuse: {value: null}, textureMatrix: {value: null},
      windMap: {value: null}, bedMap: {value: null}, bedRect: {value: new T.Vector4()},
      oldMap:{value:new T.Vector3(1,0,1)}, oldDir:{value:new T.Vector2()}, oldWeight:{value:0},
      gustOrigin:{value:new T.Vector2()},
      time: {value: 0}, waveScale: {value: 1}, windForce: {value: .5}, gustiness: {value: .6},
      kd: {value: 2}, glintScale: {value: 1}, ripple: {value: .3}, roughness2: {value: .02}, projScale: {value: 1}, windDir: {value: new T.Vector2(1, 0)}, windRot: {value: new T.Vector2(1, 0)},
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color(3, 3, 3)}, skyLight: {value: new T.Color(.5, .6, .8)},
      bodyColor: {value: new T.Color()}, sandColor: {value: new T.Color()}, mudColor: {value: new T.Color()},
    }]),
    vertexShader, fragmentShader,
  };
  const size = new T.Vector2();
  renderer.getDrawingBufferSize(size);
  // Résolution du reflet, fraction de celle de l'écran.
  let scale = low ? .33 : .5;
  const mirror = new Reflector(geo, {
    textureWidth: Math.round(size.x * scale), textureHeight: Math.round(size.y * scale),
    clipBias: .002, shader, multisample: 0,
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.name = 'lac';
  // Le Reflector remet forceUpdate à false après un rendu effectif.
  // La première utilisation d'une cible neuve doit toujours l'alimenter,
  // même si cette image tombait sur un tour de repos du miroir.
  mirror.forceUpdate = true;
  // Sur certaines puces intégrées, la texture flottante est lisible
  // mais le framebuffer correspondant est incomplet.
  if(!renderer.extensions.has('EXT_color_buffer_float'))
    mirror.getRenderTarget().texture.type=T.UnsignedByteType;
  mirror.getRenderTarget().addEventListener('dispose', () => { mirror.forceUpdate = true; });
  const m = mirror.material;
  m.uniforms.ilotsDuLac={value:repartition()};
  m.uniforms.feuillesLongues={value:rubans(low)};
  m.uniforms.croissance={value:0};
  Object.assign(m.uniforms,litRiviere(data.levels.lake));
  const trail=createTrail(low);
  m.uniforms.shipMap.value=trail.map;
  m.uniforms.shipRect.value=trail.rect;
  if(sun)m.uniforms.shadeMatrix.value=sun.shadow.matrix;
  m.fog = true;
  m.transparent = true;
  m.uniforms.rainRate = weatherUniforms.rainRate;
  m.uniforms.color.value = new T.Color(1, 1, 1);
  const bed = bedTexture(data.levels.lake);
  const lv = data.levels.lake;
  m.uniforms.bedMap.value = bed;
  m.uniforms.bedRect.value.set(lv.x0, lv.z0, lv.x1 - lv.x0, lv.z1 - lv.z0);
  const wind = makeWind(renderer, low, false);
  m.uniforms.windMap.value = wind.texture;

  const state = {U: 4, from: 225, gustiness: .6, secchi: .8, clock: 0, scale: 1, force: .5, dir: new T.Vector2(), rot: new T.Vector2()};

  // Un changement de coordonnées q=R*p/échelle déphase les vagues jusqu'à
  // plusieurs centaines de longueurs d'onde aux deux bouts du lac. Séparer
  // le vent réel reçu par le bateau de l'orientation moyenne de la houle.
  const waveDir=new T.Vector2();
  const old=m.uniforms.oldMap.value;
  let transition=1;
  function souffle(U,fromDeg) {
    state.U=U; state.from=fromDeg;
    const a=(fromDeg+180)*Math.PI/180;
    state.dir.set(Math.sin(a),-Math.cos(a));
  }
  function setWind(U,fromDeg,fetch=1100) {
    const u=m.uniforms;
    if(state.clock>0){
      // Si on fait défiler les directions, garder le champ dominant comme origine.
      if(u.oldWeight.value<=.5) {
        old.set(state.rot.x,state.rot.y,state.scale);
        u.oldDir.value.copy(waveDir);
      }
      transition=0;u.oldWeight.value=1;
    }
    souffle(U,fromDeg);
    waveDir.copy(state.dir);
    const r=Math.atan2(waveDir.x,waveDir.y)-HEADING;
    state.rot.set(Math.cos(r),Math.sin(r));
    state.sea=windSea(U,fetch);
    state.scale=T.MathUtils.clamp(state.sea.Lp/waveBands[0].peak,.18,1.6);
    if(!state.clock)clapot(1);
  }
  function clapot(k) {
    const U=state.U, u=m.uniforms;
    state.force+=(Math.pow(T.MathUtils.clamp((U-.2)/9,0,1.39),.9)-state.force)*k;
    // Cox et Munk. Conserver un disque de lune par calme plat.
    const sigma=.00005+.5*(.003+.00512*U)*Math.min(1,U/2)**2;
    u.roughness2.value+=(sigma-u.roughness2.value)*k;
    u.ripple.value+=(T.MathUtils.clamp(.06+.45*U,.06,1)-u.ripple.value)*k;
    u.gustiness.value+=(state.gustiness-u.gustiness.value)*k;
  }
  function setSecchi(z) {
    state.secchi = z;
    // Coefficient d'atténuation diffuse ~ 1,7 / profondeur de Secchi (Poole et Atkins).
    m.uniforms.kd.value = 1.7 / z;
    // Lumière qui ressort de la colonne d'eau, en fraction de l'éclairement divisée par pi (luminance d'une surface
    // diffuse de même réflectance). Ordres de grandeur des lacs de plaine (réflectance de télédétection Rrs de 0,002 à
    // 0,01 par stéradian) et de l'eau profonde de Sierra Water (optics.js : vert bleu sombre, le rouge absorbé) :
    //  - eau claire (Secchi 1,2 m) : bleu vert sombre ; eau ordinaire (0,8 m) : vert bleu gris ;
    //  - plus l'eau est chargée, plus elle renvoie de lumière (particules en suspension, AERMC 2023) ;
    //  - efflorescence d'été (Secchi < 0,5 m) : le bleu est absorbé par les algues, la lumière remontante est verte.
    // (avant : 0,072 à 0,09 sans le facteur 1/pi, eau gris clair laiteuse en plein soleil ; mesure sur IMG_3019 et photo2
    // faite sous ciel blanc, où le gris vient surtout du reflet du ciel)
    const turbid = 1 - T.MathUtils.smoothstep(z, .3, 1.2);
    const algae = 1 - T.MathUtils.smoothstep(z, .25, .5);
    const k = .75 + .7 * turbid;
    m.uniforms.bodyColor.value.setRGB((.0042 + .0024 * algae) * k, (.0118 + .0035 * algae) * k, (.0102 - .0042 * algae) * k);
  }
  setWind(4, 225);
  setSecchi(.8);

  // Hauteur des vagues sous un point (pour faire tanguer la caméra sur l'eau).
  function heightAt(x, z) {
    const {rot, scale, force} = state;
    const qx = (rot.x * x - rot.y * z) / scale, qz = (rot.y * x + rot.x * z) / scale;
    if(!wind.heightAt)return 0;
    const h=wind.heightAt(qx,qz,0,state.clock)*scale;
    const poids=m.uniforms.oldWeight.value;
    if(poids<=0)return h*force*.8;
    const ox=(old.x*x-old.y*z)/old.z,oz=(old.y*x+old.x*z)/old.z;
    const h0=wind.heightAt(ox,oz,0,state.clock)*old.z;
    return (h+(h0-h)*poids)*force*.8;
  }

  // Garde les huit nageurs les plus proches sans allocation par image.
  const eye = new T.Vector3();
  function wake(x,z,a,length,speed,phase,trace) {
    const u=m.uniforms, n=u.wakeCount.value;
    const d2=(x-eye.x)**2+(z-eye.z)**2;
    if(d2>90**2) return;
    let i=n;
    if(n===8) {
      i=0;
      for(let j=1;j<n;j++)if(u.strokes.value[j].w>u.strokes.value[i].w)i=j;
      if(u.strokes.value[i].w<=d2)return;
    } else u.wakeCount.value++;
    u.swimmers.value[i].set(x,z,Math.cos(a),Math.sin(a));
    u.strokes.value[i].set(length,speed,phase,d2);
    if(trace)u.parcours.value[i].copy(trace);
    else u.parcours.value[i].set(0,0,0,0);
  }

  function update(dt, time, env, camera, fleet) {
    const active=fleet?.current;
    trail.update(dt,active?fleet.state:null);
    const mat=m.uniforms;
    mat.shadeMap.value=sun?.shadow.map?.texture??null;
    mat.shadeScale.value=sun?.castShadow&&mat.shadeMap.value?1/sun.shadow.mapSize.x:0;
    let count=0;
    for(const entry of fleet?.entries||[]){
      if(count===maxCoques)break;
      const b=entry.boat.state, a=b.heading*Math.PI/180;
      // (un bateau caché — ceux de la grève, tant qu'on n'y monte pas — n'assombrit pas l'eau : tache sombre devant la Louisette)
      if(!entry.boat.group.visible)continue;
      if(Math.hypot(b.x-camera.position.x,b.z-camera.position.z)>89)continue;
      mat.hull.value[count].set(b.x,b.z,Math.sin(a),-Math.cos(a));
      const cat=b.id==='dart';
      mat.lengthBeam.value[count++].set(.473*b.length,cat?.127:b.beam*.393,cat?1.09:0,1.0);
    }
    mat.hullCount.value=count;
    m.uniforms.wakeCount.value=0;
    eye.copy(camera.position);
    // Une pente de 1 rad décale le reflet de cot(fov/2)/2 hauteurs d'image.
    if (camera) m.uniforms.projScale.value = .5 / Math.tan(camera.fov * Math.PI / 360);
    clapot(-Math.expm1(-dt*2.35));
    transition=Math.min(1,transition+dt/1.35);
    const poids=1-transition*transition*(3-2*transition);
    m.uniforms.oldWeight.value=poids;
    m.uniforms.gustOrigin.value.addScaledVector(state.dir,dt*4.2);
    state.clock+=dt/Math.sqrt(state.scale+(old.z-state.scale)*poids);
    wind.update(state.clock, 0);
    const u = m.uniforms;
    u.time.value = time;
    u.mist.value = env.mist || 0;
    const heure=env.heures??12;
    const matin=T.MathUtils.smoothstep(heure,3.8,7.4)*(1-T.MathUtils.smoothstep(heure,9.25,11.85));
    const froid=T.MathUtils.smoothstep(weatherUniforms.saison.value.w,.38,.94);
    const saison=weatherUniforms.saison.value;
    u.croissance.value=.19*saison.x+saison.y+.41*saison.z;
    const gel=matin*froid*(1-.82*T.MathUtils.smoothstep(state.U,3,11))*(1-.8*u.rainRate.value);
    u.gel.value+=(gel-u.gel.value)*(time<.15?1:-Math.expm1(-dt*5.7));
    u.whiteSky.value = env.whiteSky || 0;
    u.waveScale.value = state.scale;
    u.windForce.value = state.force;
    u.windDir.value.copy(waveDir);
    u.windRot.value.copy(state.rot);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
  }

  function resize(w, h, fraction = scale) {
    scale = fraction;
    mirror.getRenderTarget().setSize(Math.max(1,Math.round(w*scale)), Math.max(1,Math.round(h*scale)));
  }

  return {mesh: mirror, update, wake, setWind, souffle, setSecchi, heightAt, resize, state};
}
