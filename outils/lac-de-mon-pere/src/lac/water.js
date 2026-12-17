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

const g = 9.81;
const HEADING = waveBands[0].heading; // direction de propagation du spectre dans sa tuile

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
  uniform sampler2D tDiffuse, windMap, bedMap, shipMap, shadeMap;
  uniform vec4 shipRect;
  uniform vec4 hull[8], lengthBeam[8];
  uniform int hullCount;
  uniform mat4 shadeMatrix;
  uniform float shadeScale;
  uniform vec3 color;
  uniform int wakeCount;
  uniform vec4 swimmers[8], strokes[8];  // xz, cap ; longueur, vitesse, phase, distance
  uniform float dusk, mist, whiteSky, rainRate;
  uniform vec4 bedRect;
  uniform float time, waveScale, windForce, gustiness, kd, roughness2, projScale, glintScale, ripple;
  uniform vec2 windDir, windRot;
  uniform vec3 sunDir, sunColor, skyLight, bodyColor, sandColor, mudColor;
  varying vec4 vMirror;
  varying vec3 vWorld;
  #include <common>
  #include <packing>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>

  float depthAt(vec2 p) { return texture2D(bedMap, (p - bedRect.xy) / bedRect.zw).r; }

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

  // Ombre de contact sous les bordés et liseré de tension de surface.
  float vesselShade(vec2 p,inout vec2 slope){
    float shade=0.;
    for(int i=0;i<8;i++){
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
      float trail=smoothstep(-.43,.34,x)*(1.-smoothstep(3.,9.,x));
      float amp=trail*smoothstep(.01,.23,swim.y);
      float arm=abs(y)-(.183+max(0.,x)*.252);
      float freq=31./(1.+max(x,0.)*.095);
      float ripple=arm*freq+.57*sin(x*5.-time*2.4+swim.z);
      float crest=exp(-abs(arm)*4.7);
      float wheel=exp(-abs(y)*2.5)*sin(x*15.-time*4.7+swim.z);
      float wave=amp*(crest*sin(ripple)+.31*wheel);
      float bow=sin(edge*9.-time*3.3)*exp(-abs(edge-1.)*1.23);
      float reduce=1.-smoothstep(.085,.56,pixel/swim.x);
      deltaSlope+=((side*sign(y)+bird.zw*.28)*wave*.036+normalize(rel+vec2(.0001))*bow*.024)*reduce;
      shade+=reduce*(.47*contact+.17*amp*crest+.19*wave+.095*bow+.13*amp*exp(-abs(y)*6.));
    }
    return deltaSlope;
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
      if (h <= 0. && fetch >= 400.) fetch = mix(dPrev, d, hPrev / max(1e-3, hPrev - h));
      dPrev = d; hPrev = h;
    }
    float shelter = .14 + .86*smoothstep(1., 146., fetch);
    // Risées : plaques de vent plus fort qui dérivent avec le vent.
    vec2 g = p - windDir * time * 4.2;
    float gust = .62 * vnoise(g / 95.) + .38 * vnoise(g / 37. + 11.);
    float strength = windForce * shelter * mix(1., .35 + 1.3 * gust, gustiness);

    // Pentes des deux bandes du spectre Sierra, tournées dans le vent et mises à l'échelle.
    mat2 R = mat2(windRot.x, windRot.y, -windRot.y, windRot.x);
    vec2 q = R * p / waveScale;
    vec2 s0 = texture2D(windMap, q / 26.4).rg - .5;
    vec2 s1 = texture2D(windMap, q / 5.82).ba - .5;
    vec2 s2 = texture2D(windMap, mat2(.8, .6, -.6, .8) * q / 1.93).ba - .5;
    // Vaguelettes de près (vérificateur : l'eau proche doit casser les reflets des nuages).
    vec2 s3 = texture2D(windMap, mat2(.6, -.8, .8, .6) * q / .71).rg - .5;
    // Les deux bandes fines s'éteignent quand une ride devient plus petite qu'un pixel (pas de moiré),
    // et non plus à 70 m : de loin, vues en raccourci, elles font les traits horizontaux des photos.
    float fw2 = length(fwidth(q / 1.93)), fw3 = length(fwidth(q / .71));
    float k2 = 1. - smoothstep(.25, .9, fw2), k3 = 1. - smoothstep(.25, .9, fw3);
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
    float pixel=length(fwidth(p));
    float flow=dot(windDir,p),crossFlow=dot(vec2(-windDir.y,windDir.x),p);
    float waveA=flow*13.4+crossFlow*3.8-time*4.7+1.6*sin(crossFlow*1.4+time*.34);
    float waveB=flow*23.2-crossFlow*5.2-time*6.6+1.24*sin(crossFlow*2.4+time*.67);
    float modulate=.55+.45*sin(.67*flow+.47*crossFlow-time*.38);
    float trains=sin(waveA)*(1.-smoothstep(1.7,4.6,fwidth(waveA)))+
                 .72*sin(waveB)*(1.-smoothstep(1.7,4.6,fwidth(waveB)));
    float ridges=trains*modulate*(.0011+.021*strength+.004*calm);
    slope+=windDir*ridges;
    // Petites ondes longues vues en raccourci. Elles restent résolues dans un
    // téléobjectif, même lorsque les rides capillaires deviennent subpixel.
    float slow = flow*3.3+crossFlow*.74-time*2.15+.76*sin(flow*1.1+crossFlow*1.93);
    float swell = flow*1.94-crossFlow*.37-time*1.39+.72*sin(crossFlow*.58);
    slope += windDir*(sin(slow)*(1.-smoothstep(2.,5.,fwidth(slow)))*.0027
              +sin(swell)*(1.-smoothstep(2.,5.,fwidth(swell)))*.0019)*(.74+.75*modulate);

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
    yBed += (.037*sin(6.*p.x+4.*p.y)+.028*cos(11.*p.x-8.*p.y)+.02*sin(3.*p.x+2.*p.y))*(1.-smoothstep(.025,.095,abs(yBed)));
    float h0 = max(0., -yBed);
    vec2 gd = vec2(depthAt(p+vec2(1.,0.))-depthAt(p-vec2(1.,0.)), depthAt(p+vec2(0.,1.))-depthAt(p-vec2(0.,1.)))*.5;
    float pitch = max(.02, length(gd));
    vec2 inward = -gd/pitch, along2 = vec2(-inward.y, inward.x);
    float dShore = h0/pitch;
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
    sigma *= mix(.57, .2, k3);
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
    // Sur une eau ridée, une part des facettes regarde l'observateur : le Fresnel moyen reste
    // loin de 1 même au ras de l'eau (angle effectif ~ deux écarts-types de pente).
    float cosE = sqrt(cosV * cosV + 14. * sigma * sigma);
    float F = .02 + .98 * pow(1. - min(1., cosE), 5.);

    // Colonne d'eau turbide : on voit le fond seulement là où il y a peu d'eau.
    // (+12 cm : la carte du fond lisse la pente de la grève ; sans cela l'eau paraît claire sur des mètres)
    // (+12 cm au large comme avant, mais nul au bord : plus de ligne d'eau opaque à 40 % contre la terre)
    float depth = max(0., hEff) + .12*smoothstep(.0,.35,hEff);
    float cosT = sqrt(1. - (1. - cosV * cosV) / 1.777);
    float Tr = exp(-kd * (depth + depth / cosT));
    // Lumière qui entre dans l'eau : soleil direct et tout le ciel (sous un ciel couvert, le ciel entier éclaire).
    vec3 light = sunColor * max(0., sunDir.y) * (.135+.865*lightMask) + skyLight * 1.25;
    vec3 body = bodyColor * light * (1. - .51*mist);
    // Diffusion en eau libre. La profondeur teinte le vert et absorbe le rouge.
    float blue=smoothstep(.15,1.43,depth)*smoothstep(.5,.8,bodyColor.b*8.);
    body*=mix(vec3(1.),vec3(.385,.694,.749),blue*(1.-mist));
    body = mix(body,vec3(.43,.44,.407)*skyLight, whiteSky*whiteSky);

    // Scintillement du soleil : rugosité non résolue (Cox et Munk).
    vec3 H = normalize(sunDir + V);
    float NH = max(0., dot(N, H));
    float a2 = roughness2 * (1. + .00035 * dist);
    float t2 = (1. - NH * NH) / max(1e-4, NH * NH);
    float D = exp(-t2 / a2) / (3.14159 * a2 * pow(max(NH, 1e-3), 4.));
    float NL = max(0., dot(N, sunDir));
    float Fs = .02 + .98 * pow(1. - max(0., dot(H, V)), 5.);
    vec3 glint = sunColor * Fs * D * NL / max(.05, 4. * cosV * max(NL, .05)) * smoothstep(-.02, .06, sunDir.y) * glintScale;

    // Un polynôme de Schlick sous-estime légèrement les angles intermédiaires
    // sur l'eau chargée. La fraction transmise est diffusée par la colonne d'eau.
    float varLight=clamp(dot(forward,slope)*3.9-ridges*5.9+crest*.69,-.38,.47);
    F=mix(F,max(F,.053+.09*wakePower),smoothstep(.225,.52,cosV));
    vec3 colorOut = (F*reflected+(1.-F)*body) * (1.+varLight) + glint*(1.-dusk)*lightMask;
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
    // Le fond (rendu par le terrain) apparaît à travers l'eau peu profonde.
    gl_FragColor = vec4(colorOut / max(alpha, 1e-3), clamp(alpha, 0., 1.));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export function createWater(data, renderer, {low,sun}) {
  const {lake} = data.meta;
  const toV2 = ([x, z]) => new T.Vector2(x, -z);
  const shape = new T.Shape(expand(lake.outline.map(toV2), 1.5));
  for (const island of lake.islands) shape.holes.push(new T.Path(expand(island.map(toV2), -1)));
  const geo = new T.ShapeGeometry(shape);
  const shader = {
    name: 'Lac de Vesoul-Vaivre',
    uniforms: T.UniformsUtils.merge([T.UniformsLib.fog, {
      shipMap:{value:null}, shipRect:{value:new T.Vector4()},
      shadeMap:{value:null}, shadeMatrix:{value:new T.Matrix4()},shadeScale:{value:0},
      hull:{value:Array.from({length:8},()=>new T.Vector4())},
      lengthBeam:{value:Array.from({length:8},()=>new T.Vector4())},hullCount:{value:0},
      wakeCount:{value:0}, dusk:{value:0}, mist:{value:0}, whiteSky:{value:0},
      swimmers:{value:Array.from({length:8},()=>new T.Vector4())},
      strokes:{value:Array.from({length:8},()=>new T.Vector4())},
      color: {value: null}, tDiffuse: {value: null}, textureMatrix: {value: null},
      windMap: {value: null}, bedMap: {value: null}, bedRect: {value: new T.Vector4()},
      time: {value: 0}, waveScale: {value: 1}, windForce: {value: .5}, gustiness: {value: .6},
      kd: {value: 2}, glintScale: {value: 1}, ripple: {value: .3}, roughness2: {value: .02}, projScale: {value: 1}, windDir: {value: new T.Vector2(1, 0)}, windRot: {value: new T.Vector2(1, 0)},
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color(3, 3, 3)}, skyLight: {value: new T.Color(.5, .6, .8)},
      bodyColor: {value: new T.Color()}, sandColor: {value: new T.Color()}, mudColor: {value: new T.Color()},
    }]),
    vertexShader, fragmentShader,
  };
  const size = new T.Vector2();
  renderer.getDrawingBufferSize(size);
  // Résolution du reflet (fraction de l'écran) : réglée par la qualité adaptative (setReflet).
  let scale = low ? .33 : .5;
  const mirror = new Reflector(geo, {
    textureWidth: Math.round(size.x * scale), textureHeight: Math.round(size.y * scale),
    clipBias: .002, shader, multisample: 0,
  });
  mirror.rotation.x = -Math.PI / 2;
  mirror.name = 'lac';
  const m = mirror.material;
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

  function setWind(U, fromDeg, fetch = 1100) {
    state.U = U; state.from = fromDeg;
    // Direction vers laquelle souffle le vent (un vent de sud-ouest pousse vers le nord-est).
    const a = (fromDeg + 180) * Math.PI / 180;
    state.dir.set(Math.sin(a), -Math.cos(a));
    // Rotation qui aligne le spectre sur ce vent.
    const target = Math.atan2(state.dir.x, state.dir.y);
    const r = target - HEADING;
    state.rot.set(Math.cos(r), Math.sin(r));
    const sea = windSea(U, fetch);
    state.sea = sea;
    state.scale = T.MathUtils.clamp(sea.Lp / waveBands[0].peak, .18, 1.6);
    state.force = Math.pow(T.MathUtils.clamp((U - .2) / 9, 0, 1.2), .9);
    // Cox et Munk : variance des pentes = 0,003 + 0,00512 U ; la moitié n'est pas résolue par la texture.
    // Plancher : par calme plat, écart-type des pentes de 0,6° ; la part du vent monte en U² sous 2 m/s (IMG_5277 : la
    // Lune basse se reflète en disque avec quelques éclats, et non en colonne continue jusqu'au rivage).
    m.uniforms.roughness2.value = .00005 + .5 * (.003 + .00512 * U) * Math.min(1, U / 2) ** 2;
    // Frisson de surface : faible par calme plat (le miroir reste), plus marqué dès une brise légère.
    m.uniforms.ripple.value = T.MathUtils.clamp(.06 + .45 * U, .06, 1);
  }
  function setSecchi(z) {
    state.secchi = z;
    // Coefficient d'atténuation diffuse ~ 1,7 / profondeur de Secchi (Poole et Atkins).
    m.uniforms.kd.value = 1.7 / z;
    // Plus l'eau est chargée (efflorescence), plus elle est verte.
    const bloom = 1 - T.MathUtils.smoothstep(z, .3, 1.2);
    // Diffusion par les particules en suspension (eau turbide, AERMC 2023) : le bleu est absorbé, la lumière remontante est vert-jaune.
    // Mesuré sur IMG_3019 et photo2 : l'eau proche est gris bleu (sRGB 118, 128, 133), pas olive ; elle ne verdit
    // qu'en efflorescence d'été.
    // Eau turbide sans algues (novembre, IMG_3092) : gris ; le vert ne vient qu'avec une vraie efflorescence (Secchi < 0,4 m).
    const algae = 1 - T.MathUtils.smoothstep(z, .25, .5);
    m.uniforms.bodyColor.value.setRGB(.072 + .006 * algae, .082 + .016 * algae, .09 - .03 * algae);
  }
  setWind(4, 225);
  setSecchi(.8);

  // Hauteur des vagues sous un point (pour faire tanguer la caméra sur l'eau).
  function heightAt(x, z) {
    const {rot, scale, force} = state;
    const qx = (rot.x * x - rot.y * z) / scale, qz = (rot.y * x + rot.x * z) / scale;
    return wind.heightAt ? wind.heightAt(qx, qz, 0, state.clock) * scale * force * .8 : 0;
  }

  // Garde les huit nageurs les plus proches sans allocation par image.
  const eye = new T.Vector3();
  function wake(x,z,a,length,speed,phase) {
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
  }

  function update(dt, time, env, camera, fleet) {
    const active=fleet?.current;
    trail.update(dt,active?fleet.state:null);
    const mat=m.uniforms;
    mat.shadeMap.value=sun?.shadow.map?.texture??null;
    mat.shadeScale.value=sun?.castShadow&&mat.shadeMap.value?1/sun.shadow.mapSize.x:0;
    let count=0;
    for(const entry of fleet?.entries||[]){
      const b=entry.boat.state, a=b.heading*Math.PI/180;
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
    state.clock += dt / Math.sqrt(state.scale);
    wind.update(state.clock, 0);
    const u = m.uniforms;
    u.time.value = time;
    u.mist.value = env.mist || 0;
    u.whiteSky.value = env.whiteSky || 0;
    u.waveScale.value = state.scale;
    u.windForce.value = state.force;
    u.gustiness.value = state.gustiness;
    u.windDir.value.copy(state.dir);
    u.windRot.value.copy(state.rot);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
  }

  let lastW = size.x, lastH = size.y;
  function resize(w, h) {
    lastW = w; lastH = h;
    mirror.getRenderTarget().setSize(Math.round(w * scale), Math.round(h * scale));
  }
  function setReflet(f) { if (f === scale) return; scale = f; resize(lastW, lastH); }

  return {mesh: mirror, update, wake, setWind, setSecchi, heightAt, resize, setReflet, state};
}
