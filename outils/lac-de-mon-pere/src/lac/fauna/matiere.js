// Matière des oiseaux : couleur et occlusion par sommet (fauna/sdf.js), et, par pixel :
//  - des plumes : des cellules (Voronoï 3D étiré le long du corps), chaque plume plus sombre à son bord, ou, pour les
//    plumages écaillés (cane), centre sombre et liseré clair ; s'efface quand une plume devient plus petite qu'un pixel ;
//  - les vermiculures (flancs du colvert), les lamelles du bord du bec ;
//  - l'irisation (tête verte du colvert, miroir bleu) : le vert vire au bleu violacé en lumière rasante ;
//  - un léger velouté des plumes en bord de silhouette, le brillant des becs et des yeux ;
//  - la ligne de flottaison : les plumes du bas, mouillées, plus sombres ;
//  - le relief des plumes dans la normale (chaque plume bombée, une petite marche à son bord arrière), qui accroche la
//    lumière rasante ; un voile (sheen) chaud sur les plumages clairs, pour que le blanc du cygne soit doux et non plastique.
// Animation dans le nuanceur : la tête et le cou tournent autour de la base du cou (iPose.x lacet, iPose.y plongée),
// la queue se relève (iPose.z), les ailes battent (iAnim, comme avant).
import * as T from 'three';

export function birdMaterial(time) {
  const m = new T.MeshPhysicalMaterial({vertexColors: true, roughness: .85, metalness: 0, side: T.DoubleSide,
    sheen: .55, sheenRoughness: .55, sheenColor: new T.Color('#fff1e0')});
  m.onBeforeCompile = s => {
    s.uniforms.time = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aFlap; attribute vec4 iAnim; attribute vec4 iPose;
        attribute vec4 aFeat; attribute vec4 aRig; attribute vec3 aPiv;
        uniform float time;
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
        void cervicale(inout vec3 p,inout vec3 n,vec2 axe,float a) {
          mat2 r=rot2(a);
          p.xy=axe+r*(p.xy-axe);
          n.xy=r*n.xy;
        }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec3 rigPos = position;
        {
          float w = aRig.x > 0. ? aRig.x : aRig.y;
          if (iPose.w>0. && aRig.y<0.) {
            // Frémissement des plumes externes, à partir de leur insertion.
            float t=-aRig.y*iPose.z;
            rigPos.y+=.024*t;
            rigPos.z+=sign(position.z)*.015*t;
            objectNormal.xy=rot2(-.19*t)*objectNormal.xy;
          } else if (w>0. && iPose.w>0.) {
            // Cygne : chaîne du crâne vers le thorax. Rotations articulées
            // autour de la ligne du cou, sans comprimer le milieu du S.
            float b=iPose.w, plong=iPose.y;
            // Le bec, les yeux et le crâne sont solidaires même lorsque le
            // bout du bec descend sous la nuque dans la pose de référence.
            float haut=smoothstep(.513,.589,position.y+.4*max(0.,position.x-.417));
            // Une partie du regard se prend à la nuque uniquement.
            mat2 regard=rot2(-iPose.x*.72*haut);
            rigPos.xz=vec2(.397,0.)+regard*(rigPos.xz-vec2(.397,0.));
            objectNormal.xz=regard*objectNormal.xz;
            cervicale(rigPos,objectNormal,vec2(.361,.6),(-.28*b-.255*plong)*haut);
            cervicale(rigPos,objectNormal,vec2(.343,.52),(-.54*b-.18*plong)*smoothstep(.451,.571,position.y));
            cervicale(rigPos,objectNormal,vec2(.389,.33),(.655*b-.252*plong)*smoothstep(.212,.444,position.y));
            cervicale(rigPos,objectNormal,vec2(.347,.191),(.051*b-.819*plong)*w);
            regard=rot2(-iPose.x*.28*w);
            rigPos.xz=aPiv.xz+regard*(rigPos.xz-aPiv.xz);
            objectNormal.xz=regard*objectNormal.xz;
          } else if (w > 0.) {
            float pitch = aRig.x > 0. ? -iPose.y * w : iPose.z * w;
            float yaw = aRig.x > 0. ? iPose.x * w : 0.;
            vec3 q = rigPos - aPiv;
            q.xy = rot2(pitch) * q.xy; objectNormal.xy = rot2(pitch) * objectNormal.xy;
            q.xz = rot2(-yaw) * q.xz; objectNormal.xz = rot2(-yaw) * objectNormal.xz;
            rigPos = aPiv + q;
          }
        }
        if(aFlap>0.) {
          float phase=time*iAnim.x+iAnim.z;
          float a=iAnim.w+iAnim.y*(sin(phase)*(.75+.25*aFlap)
                    +.35*aFlap*sin(phase-.9));
          mat2 aile=rot2(sign(position.z)*a);
          rigPos.zy+=aile[0]*rigPos.z-vec2(rigPos.z,0.);
          objectNormal.zy=aile*objectNormal.zy;
        }`)
      .replace('#include <begin_vertex>', `vec3 transformed = rigPos;
        vObj = position; vFeat = aFeat; vRigF = aRig;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        float gH = 0.;           // relief des plumes (en mètres), lu par la normale
        float gLum = 0.;         // clarté du plumage, pour le voile
        vec3 fhash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
        // plumes : (F1 distance au centre, F2 - F1 distance au bord, teinte propre de la plume, position le long)
        vec4 plume(vec3 p) {
          vec3 i = floor(p), f = fract(p); float d1 = 9., d2 = 9., h = 0., lx = 0.;
          for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec3 g = vec3(x, y, z), o = fhash(i + g), r = g + o * .8 + .1 - f;
            float d = length(r) + .35 * r.x;            // les plumes se recouvrent vers l'arrière
            if (d < d1) { d2 = d1; d1 = d; h = o.x; lx = r.x; } else if (d < d2) d2 = d;
          }
          return vec4(d1, d2 - d1, h, lx);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float dens = vRigF.z;
          vec3 pp = vObj * vec3(.75, 1.6, 1.6) * dens;       // plumes plus longues que larges, couchées vers l'arrière
          float px = length(fwidth(pp));                 // taille d'un pixel en plumes
          float vis = 1. - smoothstep(.3, .7, px);
          float sc = vFeat.x;
          if (sc > 0. && vis > 0.) {
            vec4 pl = plume(pp);
            float edge = 1. - smoothstep(0., .1 + px, pl.y);       // liseré entre deux plumes
            float k;
            if (sc > 1.) {                                // centre sombre, liseré clair (cane, jeunes)
              float e = smoothstep(.32, .72, pl.x - .2 * pl.w);
              k = mix(.52, 1.3, e) * (1. + .1 * (pl.z - .5));
              k = mix(1., k, (sc - 1.) * vis);
            } else {
              // chaque plume : sa teinte, l'ombre de la plume qui la recouvre à l'avant, un fin liseré à l'arrière
              float rear = smoothstep(-.15, .35, pl.w);
              k = 1. + sc * vis * (.22 * (pl.z - .5) - .16 * edge * rear - .1 * smoothstep(.0, -.5, pl.w));
            }
            diffuseColor.rgb *= k;
            // relief : la plume bombée vers sa pointe, une marche à son bord ; en mètres (une plume = 1 / dens)
            // la plume est couchée : sa base glisse sous la plume de devant, sa pointe (vers la queue) se soulève sur
            // celle de derrière ; le relief monte donc d'avant en arrière dans la plume et retombe à son bord arrière
            float hp = clamp(.5 + .7 * pl.w, 0., 1.) + .2 * (pl.z - .5);
            gH = vis * min(abs(sc), 1.) * hp * .09 / max(dens, 1.);
          }
          if (vFeat.y > 0.) {                             // vermiculures
            float K = dens * 14.;
            float wv = sin(vObj.y * K + 2.6 * sin(vObj.x * K * .21 + 1.7 * sin(vObj.z * K * .13)) + 1.3 * sin(vObj.z * K * .31));
            float br = smoothstep(-.2, .6, sin(vObj.x * K * .11 + vObj.y * K * .07));      // lignes interrompues
            float fv = 1. - smoothstep(.25, .6, length(fwidth(vObj * K)) / 6.283);
            diffuseColor.rgb *= 1. - vFeat.y * (.2 * fv * br * smoothstep(.55, .95, wv) + .06 * (1. - fv));
          } else if (vFeat.y < 0.) {                      // lamelles du bec
            float K = 2600.;
            float fl = 1. - smoothstep(.4, .9, length(fwidth(vObj * K)));
            diffuseColor.rgb *= 1. - .14 * fl * smoothstep(.5, .95, sin(vObj.x * K));
          }
          // ligne de flottaison : plumes mouillées
          diffuseColor.rgb *= mix(1., .72 + .28 * smoothstep(-.004, .02, vObj.y), vRigF.w);
          // les blancs ne sont pas des blancs de peinture : un peu chauds dans la masse
          gLum = dot(diffuseColor.rgb, vec3(.3, .55, .15));
          diffuseColor.rgb *= mix(vec3(1.), vec3(1., .968, .925), smoothstep(.45, .8, gLum) * (1. - vFeat.z));
        }`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
        // le voile : les plumes claires seulement (pas les becs ni les yeux, brillants)
        material.sheenColor *= smoothstep(.25, .7, gLum) * (1. - vFeat.z) * step(.5, vRigF.z);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .26, vFeat.z);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          // relief des plumes (bump de Mikkelsen sur gH)
          vec3 sp = -vViewPosition;
          vec3 dpx = dFdx(sp), dpy = dFdy(sp);
          vec3 R1 = cross(dpy, normal), R2 = cross(normal, dpx);
          float det = dot(dpx, R1) * faceDirection;
          vec2 dH = vec2(dFdx(gH), dFdy(gH));
          vec3 grad = sign(det) * (dH.x * R1 + dH.y * R2);
          if (abs(det) > 1e-12) normal = normalize(abs(det) * normal - grad);
        }
        {
          float ndv = clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.);
          // irisation : vert franc de face, bleu violacé en rasant
          vec3 rasant = vec3(dot(diffuseColor.rgb, vec3(.3, .4, .3))) * vec3(.9, .45, 2.2);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(rasant, diffuseColor.rgb * 1.45, smoothstep(.15, .85, ndv)), vFeat.w);
          // velouté des plumes au bord de la silhouette
          diffuseColor.rgb *= 1. + .35 * pow(1. - ndv, 3.) * (1. - vFeat.z);
        }`);
  };
  m.customProgramCacheKey = () => 'oiseau-5';
  return m;
}
// Le remous autour d'un nageur : l'ombre de contact sur l'eau tout contre la coque, des rides qui s'éloignent
// (plus serrées devant et en V derrière quand il nage). Un disque par oiseau, posé sur l'eau.
// iWake : (vitesse m/s, phase, longueur de l'oiseau, opacité)
export function wakeMaterial(time) {
  const m = new T.MeshBasicMaterial({color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2});
  m.onBeforeCompile = s => {
    s.uniforms.time = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 iWake;\nvarying vec4 vWake;\nvarying vec2 vQ;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWake = iWake; vQ = position.xz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float time;\nvarying vec4 vWake;\nvarying vec2 vQ;')
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', `
        // vQ : en longueurs d'oiseau (x vers l'avant) ; le corps occupe |q| < .5 en long, .28 en large
        vec2 q = vQ;
        float body = length(q / vec2(.5, .3));
        float v = vWake.x;
        float contact = exp(-pow(max(body - .92, 0.) / .1, 2.)) * smoothstep(.75, .95, body);
        float rings = 0.;
        for (int i = 0; i < 3; i++) {
          float ph = fract(time * .32 + vWake.y + float(i) / 3.);
          float rr = .95 + ph * 1.6;
          // en nageant, les rides s'écartent derrière en V
          vec2 qq = q - vec2(-ph * v * 1.6, 0.);
          float bd = length(qq / vec2(.5, .3));
          rings += (1. - ph) * (1. - ph) * exp(-pow((bd - rr) / .07, 2.)) * (.7 + .3 * sin(atan(qq.y, qq.x) * 7. + vWake.y));
        }
        // sillage de Kelvin : deux bras à 19,5° derrière l'oiseau, faits de courtes vaguelettes qui s'estompent
        float behind = -q.x;
        float arm = abs(abs(q.y) - behind * .354 - .25) ;
        float crest = .5 + .5 * sin(behind * 22. - time * 5. + vWake.y);
        float vee = v > .02 ? smoothstep(.0, .3, behind) * exp(-pow(arm / .09, 2.)) * crest * exp(-behind * .9) * min(1., v * 4.) : 0.;
        float a = (.3 * contact + .12 * rings + .22 * vee) * vWake.w;
        vec3 c = mix(vec3(.02, .03, .03), vec3(.8, .85, .9), clamp((rings + vee) / (contact * 1.5 + rings + vee + 1e-3), 0., 1.));
        vec4 diffuseColor = vec4(c, a * smoothstep(2.6, 2., length(q)));`);
  };
  m.customProgramCacheKey = () => 'remous-1';
  return m;
}
