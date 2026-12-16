import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { ATMO } from './Atmosphere.js';

/**
 * The pond of the forest: a real mirror (the scene drawn again from below the surface, at reduced size, only when the
 * pond is on screen), broken by waves that follow the wind and by rings where raindrops fall; the peaty water darkens
 * with depth (from the baked height map); the sky of the atmosphere where the mirror sees nothing.
 */
export class Pond {
  constructor(terrain, { x, z, r, y }, { reflect = true, scale = 0.5 } = {}) {
    this.u = {
      tHeight: { value: terrain.heightTex }, uCell: { value: terrain.CELL }, uY: { value: y },
      tReflect: { value: null }, uTexMat: { value: new THREE.Matrix4() }, uHasReflect: { value: reflect ? 1 : 0 },
      uSunCol: { value: new THREE.Color() },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...ATMO.u, ...this.u }, transparent: true, depthWrite: false, fog: true,
      vertexShader: /* glsl */`
        uniform mat4 uTexMat;
        varying vec3 vW; varying vec4 vRefl;
        #include <fog_pars_vertex>
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vRefl = uTexMat * vec4(position, 1.0);
          vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D tHeight, tReflect; uniform float uCell, uY, uHasReflect; uniform vec3 uSunCol;
        varying vec3 vW; varying vec4 vRefl;
        #include <fog_pars_fragment>
        float hsh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hsh(i), hsh(i + vec2(1, 0)), f.x), mix(hsh(i + vec2(0, 1)), hsh(i + vec2(1, 1)), f.x), f.y); }
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        // three wave fields turned against each other, moving with the wind; strength from the wind speed
        float waves(vec2 p){
          float w = length(uWindVec); vec2 wd = w > 0.01 ? uWindVec / w : vec2(1.0, 0.0);
          float t = uEnvTime;
          mat2 R1 = mat2(0.8, -0.6, 0.6, 0.8), R2 = mat2(0.28, 0.96, -0.96, 0.28);
          float h = n2(p * 0.9 - wd * t * 0.5) * 0.5 + n2(R1 * p * 2.3 - wd * t * 0.9) * 0.3 + n2(R2 * p * 5.1 + wd.yx * t * 1.3) * 0.2;
          return h * (0.25 + clamp(w / 8.0, 0.0, 1.2));
        }
        // raindrops: one ring per cell, starting at a random moment
        vec2 rain(vec2 p){
          vec2 g = vec2(0.0);
          for (int k = 0; k < 2; k++) {
            vec2 q = p * (2.2 + float(k) * 1.3) + float(k) * 7.0, c = floor(q), f = fract(q);
            vec2 o = vec2(hsh(c), hsh(c + 3.1)) * 0.6 + 0.2;
            float age = fract(uEnvTime * 0.8 + hsh(c + 9.7));
            vec2 d = f - o; float l = length(d);
            float ring = sin((l - age * 0.55) * 55.0) * smoothstep(0.55, 0.0, l) * (1.0 - age) * smoothstep(age * 0.55 + 0.08, age * 0.55, l);
            g += d / max(l, 1e-3) * ring;
          }
          return g * uRain;
        }
        void main(){
          float depth = max(0.0, uY - hgt(vW.xz));
          vec2 e = vec2(0.05, 0.0);
          float h0 = waves(vW.xz);
          vec2 slope = vec2(h0 - waves(vW.xz + e.xy), h0 - waves(vW.xz + e.yx)) * 1.2 + rain(vW.xz) * 0.35;
          vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
          vec3 v = normalize(cameraPosition - vW);
          float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
          vec3 r = reflect(-v, n);
          vec3 sky = atmoDome(vec3(r.x, max(r.y, 0.02), r.z));
          vec3 refl = sky;
          if (uHasReflect > 0.5) {
            vec2 uv = vRefl.xy / vRefl.w + n.xz * 0.045;
            vec4 m = texture2D(tReflect, uv);
            refl = mix(sky, m.rgb, m.a);
          }
          float glint = pow(max(dot(r, uSunDir), 0.0), 400.0) * 60.0 + pow(max(dot(r, uSunDir), 0.0), 40.0) * 0.6;
          vec3 body = mix(vec3(0.035, 0.05, 0.03), vec3(0.006, 0.012, 0.012), 1.0 - exp(-depth * 0.8));
          body *= atmoDome(vec3(0.0, 1.0, 0.0)) * 0.6 + 0.02;
          vec3 col = mix(body, refl, fres) + uSunCol * glint;
          float alpha = smoothstep(0.0, 0.3, depth) * 0.94 + fres * 0.06;
          gl_FragColor = vec4(col, alpha);
          #include <fog_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(new THREE.CircleGeometry(r + 6, 96), mat);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.set(x, y, z);
    this.mesh.renderOrder = 2;
    if (reflect) {
      // three's Reflector does the mirrored camera and the oblique clip plane; it is never drawn itself
      this.mirror = new Reflector(new THREE.CircleGeometry(r + 6, 8), { textureWidth: 512, textureHeight: 512, clipBias: 0.02 });
      this.mirror.rotation.x = -Math.PI / 2; this.mirror.position.set(x, y + 0.01, z); this.mirror.updateMatrixWorld(true);
      this.u.tReflect.value = this.mirror.getRenderTarget().texture;
      this.u.uTexMat.value = this.mirror.material.uniforms.textureMatrix.value;
      this.scale = scale;
      this._busy = false;
      this.mesh.onBeforeRender = (renderer, scene, camera) => {
        if (this._busy) return;
        this._busy = true;
        const rt = this.mirror.getRenderTarget(), size = renderer.getDrawingBufferSize(new THREE.Vector2());
        const w = Math.max(64, Math.round(size.x * this.scale)), h = Math.max(64, Math.round(size.y * this.scale));
        if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
        const au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
        this.mesh.visible = false;
        this.mirror.onBeforeRender(renderer, scene, camera);
        this.mesh.visible = true;
        renderer.shadowMap.autoUpdate = au;
        this._busy = false;
      };
    }
  }
  setSun(sun) { this.u.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity); }
  update() {}
}
