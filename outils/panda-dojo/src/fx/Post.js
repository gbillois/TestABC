import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Manga } from './Manga.js';

const Grade = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, aberration: { value: 0 }, vignette: { value: 1 }, flash: { value: 0 } },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float time, aberration, vignette, flash; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * (0.0025 + aberration * 0.02) * r2 * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= mix(1.0, smoothstep(0.95, 0.2, sqrt(r2)), 0.55 * vignette);
      col += flash * vec3(1.0, 0.85, 0.7) * 0.25;
      col *= 1.0 + (hash(vUv * 900.0 + time) - 0.5) * 0.05;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

export class Post {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(renderer, rt);
    this.composer.addPass(new RenderPass(scene, camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.34, 0.65, 1.0);
    this.composer.addPass(this.bloom);
    this.grade = new ShaderPass(Grade);
    this.composer.addPass(this.grade);
    // manga style (?style=manga, key Y): replaces bloom and grade by the inker's pass
    this.manga = new Manga(renderer, scene, camera);
    this.composer.addPass(this.manga.pass);
    this.composer.addPass(new OutputPass());
    this.enabled = true;
    this.scene = scene; this.camera = camera;
  }
  setSize(w, h, pr) { this.composer.setPixelRatio(pr); this.composer.setSize(w, h); this.manga.setSize(w, h, pr); }
  setManga(on) {
    this.manga.set(on);
    this.bloom.enabled = !on; this.grade.enabled = !on;
    if (this.petals) this.petals.visible = !on;   // pink petals would print as black specks
    if (on) { this._tm = this.renderer.toneMapping; this.renderer.toneMapping = THREE.NoToneMapping; }
    else if (this._tm !== undefined) this.renderer.toneMapping = this._tm;
  }
  render(realDt, time) {
    const u = this.grade.uniforms;
    u.time.value = time % 100;
    u.aberration.value = Math.max(0, u.aberration.value - realDt * 3);
    u.flash.value = Math.max(0, u.flash.value - realDt * 6);
    if (this.manga.enabled) this.manga.prepass();
    if (this.enabled || this.manga.enabled) this.composer.render(realDt); else this.renderer.render(this.scene, this.camera);
  }
  punch(a) { this.manga.impact(a * 2.2); const u = this.grade.uniforms; u.aberration.value = Math.min(1, u.aberration.value + a); u.flash.value = Math.min(1, u.flash.value + a * 0.6); }
}
