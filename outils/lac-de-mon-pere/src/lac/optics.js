// Le premier rendu reste en lumière linéaire jusqu'à la conversion finale.
// La profondeur est logarithmique pour couvrir les brins d'herbe et les collines.
import * as T from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';

const vertexShader = /* glsl */`
  varying vec2 coord;
  void main() {
    coord = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }`;

const depth = /* glsl */`
  varying vec2 coord;
  uniform sampler2D distanceMap, sceneMap;
  uniform vec2 angle, pixel;
  uniform float farLog, camNear, camFar;
  // Distance à l'œil. Profondeur inversée (flottante) : z = n f / ((f - n) d + n) ; profondeur logarithmique (ancienne).
  float eyeZ(vec2 uv) {
    float d = texture2D(distanceMap, uv).r;
    if (farLog < 0.) return camNear * camFar / ((camFar - camNear) * d + camNear);
    return exp2(d * farLog) - 1.;
  }
  vec3 positionAt(vec2 uv) {
    // Centrer les trois relevés sur les texels de pleine résolution. Entre deux
    // texels, les arrondis opposés créeraient un faux relief sur l'eau calme.
    uv = (floor(uv / pixel) + .5) * pixel;
    return vec3((uv - .5) * angle, -1.) * eyeZ(uv);
  }
`;

// Occlusion ambiante à demi-résolution. Les rayons sont en mètres, la normale est
// reconstruite du côté sans discontinuité de profondeur. Au-delà de 65 m on ne
// distingue plus ces petits détails de contact.
const contact = depth + /* glsl */`
  vec3 gradient(vec3 p, vec2 delta) {
    vec2 center = (floor(coord / pixel) + .5) * pixel;
    vec3 a = positionAt(center + delta) - p;
    vec3 b = p - positionAt(center - delta);
    return abs(a.z) < abs(b.z) ? a : b;
  }
  float occlusion(vec3 p) {
    float z = -p.z;
    if(z > 65. || z < .1) return 0.;
    vec3 N = normalize(cross(gradient(p, vec2(pixel.x,0.)), gradient(p,vec2(0.,pixel.y))));
    float radius = min(.91, .29 + z * .024);
    float phi = 6.283185 * fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
    vec2 ray = vec2(cos(phi), sin(phi));
    float sum = 0.;
    for(int k = 0; k < 18; k++) {
      float t = (float(k) + .8) / 18.;
      vec2 uv = coord + ray * max(vec2(1.7)*pixel, radius * t * t / (z * angle));
      vec3 v = positionAt(uv) - p;
      float r2 = dot(v,v);
      float horizon = dot(N,v) * inversesqrt(.000012 + r2);
      sum += max(0., horizon - .108) * max(0., 1. - r2 / (radius*radius));
      ray = mat2(-.73737,.67549,-.67549,-.73737) * ray;
    }
    return min(.69, sum * (3.15/18.)) * (1.-smoothstep(27.,65.,z));
  }
  void main() {
    vec3 p = positionAt(coord);
    gl_FragColor = vec4(occlusion(p), -p.z, 0., 1.);
  }`;

// Diffusion très légère des hautes lumières. Le petit tampon n'est alimenté
// que par des sources plus brillantes que le blanc diffus.
const glow = /* glsl */`
  varying vec2 coord;
  uniform sampler2D source;
  uniform float gain;
  uniform vec2 stepUV;
  vec3 sampleLight(vec2 uv) {
    vec3 c = max(vec3(0.),texture2D(source,uv).rgb);
    if (gain == 0.) return c;
    float peak = max(c.r,max(c.g,c.b)) * gain;
    return min(c,vec3(16.)) * smoothstep(.83,2.4,peak);
  }
  void main() {
    vec3 c = .227027 * sampleLight(coord);
    for(int k = -1; k <= 1; k+=2) {
      c += .316216 * sampleLight(coord + stepUV*(1.384615*float(k)));
      c += .070270 * sampleLight(coord + stepUV*(3.230769*float(k)));
    }
    gl_FragColor = vec4(c,1.);
  }`;

const finish = depth + /* glsl */`
  uniform sampler2D contacts, glowMap;
  uniform vec2 smallPixel;
  uniform float postOn;
  float filterAO() {
    float z = eyeZ(coord);
    if(z > 65.) return 0.;
    vec2 base = floor(coord / smallPixel - .5) + .5;
    float value = 0., total = .00001;
    for(int i = -1; i <= 2; i++) for(int j = -1; j <= 2; j++) {
      vec2 q = (base + vec2(float(i),float(j))) * smallPixel;
      vec2 a = texture2D(contacts,q).rg;
      vec2 d = (coord - q) / smallPixel;
      float dz = (a.g - z) / (.041 + .011 * z);
      float weight = exp2(-dot(d,d)*.58 - dz*dz);
      total += weight;
      value += a.r * weight;
    }
    return value / total;
  }
  void main() {
    vec3 c = texture2D(sceneMap,coord).rgb;
    if (postOn > .5) {
      float ao = filterAO();
      c *= 1. - vec3(1.,.98,.92) * ao;
      c += texture2D(glowMap,coord).rgb * .044;
    }
    vec2 lens = (coord - .5);
    c *= 1. - .27 * dot(lens,lens);
    gl_FragColor = vec4(max(c,vec3(0.)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function createOptics(renderer, camera, low) {
  if (low || !renderer.extensions.has('EXT_color_buffer_float')) {
    return {render: scene => renderer.render(scene, camera), resize() {}, setQualite() {}};
  }
  const screen = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType, samples: 4, // profondeur flottante : avec le tampon inversé (main.js), précision constante jusqu'à l'horizon sans profondeur
    // logarithmique (qui écrivait la profondeur à chaque pixel et coupait le test précoce : 4 à 8 fois plus lent)
    depthTexture: new T.DepthTexture(1, 1, renderer.capabilities.reversedDepthBuffer ? T.FloatType : T.UnsignedIntType),
  });
  const small = (format = T.RGBAFormat, filter = T.LinearFilter) => new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType, format, depthBuffer: false, minFilter: filter, magFilter: filter,
  });
  const ao = small(T.RGFormat, T.NearestFilter), light = small(), spread = small();
  const uniforms = {
    distanceMap: {value: screen.depthTexture}, sceneMap: {value: screen.texture},
    contacts: {value: ao.texture}, glowMap: {value: spread.texture},
    pixel: {value: new T.Vector2()}, smallPixel: {value: new T.Vector2()},
    angle: {value: new T.Vector2()}, farLog: {value: renderer.capabilities.reversedDepthBuffer ? -1 : Math.log2(camera.far + 1)}, camNear: {value: camera.near}, camFar: {value: camera.far},
    source: {value: screen.texture}, stepUV: {value: new T.Vector2()}, gain: {value: 1}, postOn: {value: 1},
  };
  const make = fragmentShader => new FullScreenQuad(new T.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false,
  }));
  const shade = make(contact), filter = make(glow), develop = make(finish);
  function resize(w,h) {
    screen.setSize(w,h);
    ao.setSize(Math.ceil(w/2),Math.ceil(h/2));
    light.setSize(Math.ceil(w/4),Math.ceil(h/4));
    spread.setSize(light.width,light.height);
    uniforms.pixel.value.set(1/w,1/h);
    uniforms.smallPixel.value.set(1/ao.width,1/ao.height);
  }
  const size = renderer.getDrawingBufferSize(new T.Vector2());
  resize(size.x, size.y);
  // Qualité : anticrénelage (0, 2, 4) et post-traitement (occlusion ambiante et halo) ; sans post, rendu direct.
  let post = true;
  function setQualite({msaa, post: p}) {
    post = p;
    if (screen.samples !== msaa) { screen.samples = msaa; screen.dispose(); }
  }
  function render(scene) {
    uniforms.camNear.value = camera.near; uniforms.camFar.value = camera.far;
    uniforms.postOn.value = post ? 1 : 0;
    if (!post) {
      // sans occlusion ni halo : rendu dans la cible (profondeur flottante) puis développement direct
      renderer.setRenderTarget(screen);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      develop.render(renderer);
      return;
    }
    const m = camera.projectionMatrix.elements;
    uniforms.angle.value.set(2/m[0],2/m[5]);
    renderer.setRenderTarget(screen);
    renderer.render(scene, camera);
    renderer.setRenderTarget(ao);
    shade.render(renderer);
    uniforms.source.value = screen.texture;
    uniforms.gain.value = renderer.toneMappingExposure;
    uniforms.stepUV.value.set(1/light.width,0);
    renderer.setRenderTarget(light);
    filter.render(renderer);
    uniforms.source.value = light.texture;
    uniforms.gain.value = 0;
    uniforms.stepUV.value.set(0,1/light.height);
    renderer.setRenderTarget(spread);
    filter.render(renderer);
    renderer.setRenderTarget(null);
    develop.render(renderer);
  }
  return {render, resize, setQualite};
}
