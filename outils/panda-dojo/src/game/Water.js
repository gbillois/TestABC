import * as THREE from 'three';
import { POND, WATER_Y } from './Terrain.js';

/**
 * The pond: one disc at WATER_Y. Colour from the true depth (baked height map, Beer–Lambert),
 * the dusk sky reflected by Fresnel, a sun glitter path, small wind ripples and soft shore edges.
 */
export class Water {
  constructor(terrain, sunDir) {
    this.uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      tHeight: { value: terrain.heightTex }, uCell: { value: terrain.CELL }, uY: { value: WATER_Y }, uTime: { value: 0 },
      uSun: { value: sunDir.clone() }, uSunCol: { value: new THREE.Color(1.0, 0.55, 0.25).multiplyScalar(5.0) },
      uHorizon: { value: new THREE.Color(0.95, 0.45, 0.22) }, uZenith: { value: new THREE.Color(0.09, 0.11, 0.26) },
    }]);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false, fog: true,
      vertexShader: /* glsl */`
        #include <common>
        #include <fog_pars_vertex>
        varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */`
        #include <common>
        #include <fog_pars_fragment>
        uniform sampler2D tHeight; uniform float uCell, uY, uTime; uniform vec3 uSun, uSunCol, uHorizon, uZenith;
        varying vec3 vW;
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          float a = fract(sin(dot(i, vec2(127.1,311.7)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(127.1,311.7)))*43758.5);
          float c = fract(sin(dot(i+vec2(0,1), vec2(127.1,311.7)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(127.1,311.7)))*43758.5);
          return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);   // bilinear: a smooth shore line, no steps
        }
        float waves(vec2 p){ return n2(p * 1.7 + vec2(uTime * 0.35, uTime * 0.2)) * 0.6 + n2(p * 4.3 - vec2(uTime * 0.6, -uTime * 0.25)) * 0.4; }
        void main(){
          float depth = max(0.0, uY - hgt(vW.xz));
          vec2 e = vec2(0.06, 0.0);
          float h0 = waves(vW.xz);
          vec3 n = normalize(vec3((h0 - waves(vW.xz + e.xy)) * 0.9, 1.0, (h0 - waves(vW.xz + e.yx)) * 0.9));
          vec3 v = normalize(cameraPosition - vW);
          float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 r = reflect(-v, n);
          vec3 sky = mix(uHorizon, uZenith, smoothstep(0.0, 0.5, r.y));
          float glint = pow(max(dot(r, uSun), 0.0), 220.0);
          vec3 body = mix(vec3(0.05, 0.12, 0.1), vec3(0.008, 0.025, 0.035), 1.0 - exp(-depth * 0.9));
          vec3 col = mix(body, sky, fres) + uSunCol * glint;
          float alpha = smoothstep(0.0, 0.35, depth) * 0.92 + fres * 0.08;
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.CircleGeometry(POND.r + 6, 96), mat);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.set(POND.x, WATER_Y, POND.z);
    this.mesh.renderOrder = 2;
  }
  update(time) { this.uniforms.uTime.value = time; }
}
