// Matière des oiseaux : couleur et occlusion par sommet (fauna/sdf.js), et, par pixel :
//  - des plumes : des cellules (Voronoï 3D étiré le long du corps), chaque plume plus sombre à son bord, ou, pour les
//    plumages écaillés (cane), centre sombre et liseré clair ; s'efface quand une plume devient plus petite qu'un pixel ;
//  - les vermiculures (flancs du colvert), les lamelles du bord du bec ;
//  - l'irisation (tête verte du colvert, miroir bleu) : le vert vire au bleu violacé en lumière rasante ;
//  - un léger velouté des plumes en bord de silhouette, le brillant des becs et des yeux ;
//  - la ligne de flottaison : les plumes du bas, mouillées, plus sombres.
// Animation dans le nuanceur : la tête et le cou tournent autour de la base du cou (iPose.x lacet, iPose.y plongée),
// la queue se relève (iPose.z), les ailes battent (iAnim, comme avant).
import * as T from 'three';

export function birdMaterial(time) {
  const m = new T.MeshStandardMaterial({vertexColors: true, roughness: .85, metalness: 0, side: T.DoubleSide});
  m.onBeforeCompile = s => {
    s.uniforms.time = time;
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aFlap; attribute vec4 iAnim; attribute vec4 iPose;
        attribute vec4 aFeat; attribute vec4 aRig; attribute vec3 aPiv;
        uniform float time;
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec3 rigPos = position;
        {
          float w = aRig.x > 0. ? aRig.x : aRig.y;
          if (w > 0.) {
            float pitch = aRig.x > 0. ? -iPose.y * w : iPose.z * w;
            float yaw = aRig.x > 0. ? iPose.x * w : 0.;
            vec3 q = rigPos - aPiv;
            q.xy = rot2(pitch) * q.xy; objectNormal.xy = rot2(pitch) * objectNormal.xy;
            q.xz = rot2(-yaw) * q.xz; objectNormal.xz = rot2(-yaw) * objectNormal.xz;
            rigPos = aPiv + q;
          }
        }`)
      .replace('#include <begin_vertex>', `vec3 transformed = rigPos;
        vObj = position; vFeat = aFeat; vRigF = aRig;
        if (aFlap > 0.) {
          float a = iAnim.w + iAnim.y * sin(time * iAnim.x + iAnim.z) * (.75 + .25 * aFlap)
                  + .35 * iAnim.y * aFlap * sin(time * iAnim.x + iAnim.z - .9);
          float az = abs(transformed.z);
          transformed.y += az * sin(a);
          transformed.z *= cos(a);
        }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vObj; varying vec4 vFeat; varying vec4 vRigF;
        vec3 fhash(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
        // plume la plus proche : (distance au centre, position le long de la plume)
        vec2 plume(vec3 p) {
          vec3 i = floor(p), f = fract(p); float best = 9., lx = 0.;
          for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec3 g = vec3(x, y, z), r = g + fhash(i + g) * .8 + .1 - f;
            float d = length(r) + .45 * r.x;            // les plumes se recouvrent vers l'arrière
            if (d < best) { best = d; lx = r.x; }
          }
          return vec2(best, lx);
        }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          float dens = vRigF.z;
          vec3 pp = vObj * vec3(1., 1.5, 1.5) * dens;
          float px = length(fwidth(pp));                 // taille d'un pixel en plumes
          float vis = 1. - smoothstep(.25, .6, px);
          float sc = vFeat.x;
          if (sc > 0. && vis > 0.) {
            vec2 pl = plume(pp);
            float k;
            if (sc > 1.) {                                // écailles : centre sombre, liseré clair (cane)
              float e = smoothstep(.25, .75, pl.x);
              k = mix(.5, 1.32, e) * (1. - .15 * smoothstep(.0, .6, -pl.y));
              k = mix(1., k, (sc - 1.) * vis);
            } else {
              k = 1. - sc * vis * (.42 * smoothstep(.35, .8, pl.x) - .1 * smoothstep(.3, -.3, pl.y));
            }
            diffuseColor.rgb *= k;
          }
          if (vFeat.y > 0.) {                             // vermiculures
            float K = dens * 4.;
            float wv = sin(vObj.y * K + 2. * sin(vObj.x * K * .37) + 1.5 * sin(vObj.z * K * .5));
            float fv = 1. - smoothstep(.3, .7, length(fwidth(vObj * K)));
            diffuseColor.rgb *= 1. - .3 * vFeat.y * fv * smoothstep(.2, .9, wv);
          } else if (vFeat.y < 0.) {                      // lamelles du bec
            float K = 2600.;
            float fl = 1. - smoothstep(.4, .9, length(fwidth(vObj * K)));
            diffuseColor.rgb *= 1. - .35 * fl * smoothstep(.3, .9, sin(vObj.x * K));
          }
          // ligne de flottaison : plumes mouillées
          diffuseColor.rgb *= mix(1., .72 + .28 * smoothstep(-.004, .02, vObj.y), vRigF.w);
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, .26, vFeat.z);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          float ndv = clamp(abs(dot(normal, normalize(vViewPosition))), 0., 1.);
          // irisation : vert franc de face, bleu violacé en rasant
          vec3 rasant = vec3(dot(diffuseColor.rgb, vec3(.3, .4, .3))) * vec3(.9, .45, 2.2);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(rasant, diffuseColor.rgb * 1.45, smoothstep(.15, .85, ndv)), vFeat.w);
          // velouté des plumes au bord de la silhouette
          diffuseColor.rgb *= 1. + .35 * pow(1. - ndv, 3.) * (1. - vFeat.z);
        }`);
  };
  m.customProgramCacheKey = () => 'oiseau-2';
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
          rings += (1. - ph) * exp(-pow((bd - rr) / .05, 2.));
        }
        float vee = v > .02 ? smoothstep(.0, .2, -q.x) * exp(-pow((abs(q.y) - (-q.x) * .45) / .04, 2.)) * smoothstep(2.2, .6, -q.x) * min(1., v * 4.) : 0.;
        float a = (.32 * contact + .2 * rings + .28 * vee) * vWake.w;
        vec3 c = mix(vec3(.02, .03, .03), vec3(.85, .9, .95), clamp((rings + vee) / (contact * 1.5 + rings + vee + 1e-3), 0., 1.));
        vec4 diffuseColor = vec4(c, a * smoothstep(2.6, 2., length(q)));`);
  };
  m.customProgramCacheKey = () => 'remous-1';
  return m;
}
