import * as THREE from 'three';
import {
  EffectComposer, RenderPass, EffectPass, BloomEffect, SMAAEffect, SMAAPreset, EdgeDetectionMode, ToneMappingEffect, ToneMappingMode,
  VignetteEffect, NoiseEffect, ChromaticAberrationEffect, GodRaysEffect, Effect, BlendFunction, KernelSize,
} from 'postprocessing';
import { N8AOPostPass } from 'n8ao';

class ExposureEffect extends Effect {
  constructor() {
    super('ExposureEffect', /* glsl */`
      uniform float exposure;
      void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) { outputColor = vec4( inputColor.rgb * exposure, inputColor.a ); }`,
    { uniforms: new Map([['exposure', new THREE.Uniform(1)]]) });
  }
}

/** Display-referred colour grade: vibrance, saturation, filmic contrast, split toning. */
class GradeEffect extends Effect {
  constructor() {
    super('GradeEffect', /* glsl */`
      uniform float vibrance; uniform float saturation; uniform float contrast; uniform float toning; uniform float blacks;
      void mainImage( const in vec4 inputColor, const in vec2 uv, out vec4 outputColor ) {
        vec3 g = pow( clamp( inputColor.rgb, 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );
        float l = dot( g, vec3( 0.2126, 0.7152, 0.0722 ) );
        float sat = max( g.r, max( g.g, g.b ) ) - min( g.r, min( g.g, g.b ) );
        g = mix( vec3( l ), g, 1.0 + vibrance * ( 1.0 - sat ) );
        g = mix( vec3( l ), g, saturation );
        g = clamp( g, 0.0, 1.0 );
        vec3 s = g * g * ( 3.0 - 2.0 * g );
        g = mix( g, s, contrast );
        g = max( g - blacks, 0.0 ) / ( 1.0 - blacks );
        l = dot( g, vec3( 0.2126, 0.7152, 0.0722 ) );
        g += toning * ( vec3( -0.020, 0.004, 0.030 ) * ( 1.0 - l ) * ( 1.0 - l ) + vec3( 0.030, 0.010, -0.025 ) * l * l );
        outputColor = vec4( pow( clamp( g, 0.0, 1.0 ), vec3( 2.2 ) ), inputColor.a );
      }`,
    { uniforms: new Map([['vibrance', new THREE.Uniform(0.45)], ['saturation', new THREE.Uniform(1.08)], ['contrast', new THREE.Uniform(0.35)], ['toning', new THREE.Uniform(1)], ['blacks', new THREE.Uniform(0.012)]]) });
  }
}

export function buildPost(renderer, scene, camera, sunMesh) {
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: 0 });
  composer.addPass(new RenderPass(scene, camera));

  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const ao = new N8AOPostPass(scene, camera, size.x, size.y);
  Object.assign(ao.configuration, { aoRadius: 2.2, distanceFalloff: 1.0, intensity: 3.2, aoSamples: 16, denoiseSamples: 6, denoiseRadius: 10, halfRes: true, depthAwareUpsampling: true, gammaCorrection: false });
  ao.configuration.color = new THREE.Color(0x05070a);
  composer.addPass(ao);

  const godrays = new GodRaysEffect(camera, sunMesh, { resolutionScale: 0.5, kernelSize: KernelSize.SMALL, density: 0.97, decay: 0.94, weight: 0.3, exposure: 0.5, samples: 60, clampMax: 1.0, blur: true });
  const bloom = new BloomEffect({ mipmapBlur: true, luminanceThreshold: 0.92, luminanceSmoothing: 0.35, intensity: 0.85, radius: 0.78, levels: 8 });
  const lightPass = new EffectPass(camera, godrays, bloom);
  composer.addPass(lightPass);

  const exposure = new ExposureEffect();
  const tone = new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC });
  const grade = new GradeEffect();
  const vignette = new VignetteEffect({ offset: 0.28, darkness: 0.62 });
  const grain = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY, premultiply: false });
  grain.blendMode.opacity.value = 0.07;
  composer.addPass(new EffectPass(camera, exposure, tone, grade, vignette, grain));

  const smaa = new SMAAEffect({ preset: SMAAPreset.ULTRA, edgeDetectionMode: EdgeDetectionMode.COLOR });
  const smaaPass = new EffectPass(camera, smaa);
  composer.addPass(smaaPass);

  // always-on final pass (a zero offset makes it a plain copy), so the passes before it can be toggled freely
  const chroma = new ChromaticAberrationEffect({ offset: new THREE.Vector2(0.0006, 0.0006), radialModulation: true, modulationOffset: 0.3 });
  const chromaPass = new EffectPass(camera, chroma);
  composer.addPass(chromaPass);

  const u = (fx, n) => fx.uniforms.get(n);
  return {
    composer, ao, godrays, bloom, exposure, tone, grade, vignette, grain, chroma, chromaPass, smaa, smaaPass, lightPass, ToneMappingMode,
    set: {
      exposure: (v) => { u(exposure, 'exposure').value = v; },
      vibrance: (v) => { u(grade, 'vibrance').value = v; },
      saturation: (v) => { u(grade, 'saturation').value = v; },
      contrast: (v) => { u(grade, 'contrast').value = v; },
      toning: (v) => { u(grade, 'toning').value = v; },
      grain: (v) => { grain.blendMode.opacity.value = v; },
      chroma: (v) => { chroma.offset.set(v, v); },
      godrays: (v) => { godrays.godRaysMaterial.weight = v; godrays.blendMode.opacity.value = v > 0 ? 1 : 0; },
    },
    setSize(w, h) { composer.setSize(w, h); },
  };
}
