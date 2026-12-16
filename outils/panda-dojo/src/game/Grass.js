import * as THREE from 'three';

/**
 * Meadow grass as one instanced mesh that follows the panda (idea from "Ultra-Realistic Blockworld"):
 * every blade keeps its world place (positions wrap in a square around the focus), stands on the baked height map,
 * is sown by the splat map (none on the path, the shore, the arena or steep rock), sways in ONE gust field shared
 * with nothing else to compute on the CPU, and lies down where the panda walks. Nothing is rebuilt while playing.
 */
export class Grass {
  constructor(terrain, preset, sunDir) {
    const N = preset.grass, L = preset.grassSize;
    this.L = L;
    // one blade: 4 segments, tapered, slightly cupped
    const seg = 4, pos = [], uv = [], idx = [];
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, w = 0.045 * (1 - t * 0.85);
      pos.push(-w, t, 0.012 * (1 - t), w, t, 0.012 * (1 - t)); uv.push(0, t, 1, t);
      if (i < seg) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    const inst = new Float32Array(N * 4);
    let s = 99;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 0; i < N; i++) { inst[i * 4] = rnd() * L; inst[i * 4 + 1] = rnd() * L; inst[i * 4 + 2] = rnd(); inst[i * 4 + 3] = rnd(); }
    g.setAttribute('aInst', new THREE.InstancedBufferAttribute(inst, 4));
    g.instanceCount = N;

    this.uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
      tHeight: { value: terrain.heightTex }, tSplat: { value: terrain.splatTex },
      uFocus: { value: new THREE.Vector3() }, uPlayer: { value: new THREE.Vector3(0, -99, 0) },
      uTime: { value: 0 }, uL: { value: L }, uSun: { value: sunDir.clone() },
      uSunCol: { value: new THREE.Color(1.0, 0.62, 0.36).multiplyScalar(2.2) }, uSky: { value: new THREE.Color(0.32, 0.3, 0.5) },
      uMapN: { value: terrain.N }, uCell: { value: terrain.CELL },
    }]);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, side: THREE.DoubleSide, fog: true,
      vertexShader: /* glsl */`
        #include <common>
        #include <fog_pars_vertex>
        attribute vec4 aInst;
        uniform sampler2D tHeight, tSplat; uniform vec3 uFocus, uPlayer, uSun; uniform float uTime, uL, uMapN, uCell;
        varying float vT; varying vec3 vCol; varying float vLight;
        float hgt(vec2 p){
          vec2 g = (p + 200.0) / uCell; vec2 i = floor(g), f = g - i;
          float a = texelFetch(tHeight, ivec2(i), 0).r, b = texelFetch(tHeight, ivec2(i) + ivec2(1, 0), 0).r;
          float c = texelFetch(tHeight, ivec2(i) + ivec2(0, 1), 0).r, d = texelFetch(tHeight, ivec2(i) + ivec2(1, 1), 0).r;
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          float a = fract(sin(dot(i, vec2(127.1,311.7)))*43758.5), b = fract(sin(dot(i+vec2(1,0), vec2(127.1,311.7)))*43758.5);
          float c = fract(sin(dot(i+vec2(0,1), vec2(127.1,311.7)))*43758.5), d = fract(sin(dot(i+vec2(1,1), vec2(127.1,311.7)))*43758.5);
          return mix(mix(a,b,f.x), mix(c,d,f.x), f.y); }
        void main(){
          // keep each blade at a fixed world place inside a square that follows the focus
          vec2 wp = uFocus.xz + mod(aInst.xy - uFocus.xz + uL * 0.5, uL) - uL * 0.5;
          vec4 sp = texture2D(tSplat, (wp + 200.0) / 400.0);
          float edge = 1.0 - smoothstep(uL * 0.36, uL * 0.5, length(wp - uFocus.xz));
          float tall = (0.28 + 0.38 * aInst.z) * (0.55 + 0.45 * n2(wp * 0.21)) * step(aInst.w, sp.g) * edge;
          vec3 p = position; p.y *= tall; p.x *= 0.7 + aInst.w;
          float yaw = aInst.z * 37.0;
          p.xz = mat2(cos(yaw), -sin(yaw), sin(yaw), cos(yaw)) * p.xz;
          float t = position.y; vT = t;
          // one gust field rolling downwind, flutter on top
          vec2 wind = normalize(vec2(0.8, 0.45));
          float gust = n2(wp * 0.07 - wind * uTime * 1.1) * 0.75 + n2(wp * 0.23 - wind * uTime * 2.3) * 0.25;
          float bend = (0.18 + 0.75 * gust) * t * t;
          vec2 off = wind * bend * tall + vec2(sin(uTime * 3.1 + aInst.z * 40.0), cos(uTime * 2.7 + aInst.w * 40.0)) * 0.025 * t * tall;
          // the panda walks through: blades lean away and lie down
          vec2 dv = wp - uPlayer.xz; float dl = length(dv);
          float push = (1.0 - smoothstep(0.25, 1.1, dl)) * step(abs(uPlayer.y - hgt(wp)), 1.2);
          off += normalize(dv + 1e-4) * push * t * tall * 0.9;
          p.y -= push * 0.55 * t * tall;
          vec3 w = vec3(wp.x + p.x + off.x, hgt(wp) + p.y, wp.y + p.z + off.y);
          vec4 mvPosition = viewMatrix * vec4(w, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          // colour: dark base, sunlit tips, dry straw in patches, a little variety per blade
          float dry = smoothstep(0.55, 0.8, n2(wp * 0.06 + 3.0));
          vec3 base = vec3(0.05, 0.08, 0.03), tip = mix(vec3(0.24, 0.34, 0.1), vec3(0.5, 0.42, 0.2), dry * 0.8 + aInst.w * 0.15);
          vCol = mix(base, tip, t);
          vec3 nrm = normalize(vec3(-off.x, 1.2, -off.y));
          vLight = max(dot(nrm, uSun), 0.0);
          #include <fog_vertex>
        }`,
      fragmentShader: /* glsl */`
        #include <common>
        #include <fog_pars_fragment>
        uniform vec3 uSun, uSunCol, uSky;
        varying float vT; varying vec3 vCol; varying float vLight;
        void main(){
          vec3 view = normalize(cameraPosition);
          // translucency: low sun behind the blades lights them through
          float back = pow(max(0.0, 1.0 - vLight), 2.0) * vT;
          vec3 col = vCol * (uSky * 0.9 + uSunCol * (0.35 * vLight + 0.55 * back * vT));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
  }

  update(time, focus, player) {
    this.uniforms.uTime.value = time;
    this.uniforms.uFocus.value.copy(focus);
    this.uniforms.uPlayer.value.copy(player);
  }
}
