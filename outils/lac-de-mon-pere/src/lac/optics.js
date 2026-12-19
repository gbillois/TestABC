// Le premier rendu reste en lumière linéaire jusqu'à la conversion finale.
// La profondeur inversée, logarithmique ou classique est relue en mètres.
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
    if (farLog > 0.) return exp2(d * farLog) - 1.;
    return camNear * camFar / (camFar * (1.-d) + camNear*d);
  }
  vec3 positionAt(vec2 uv) {
    // Centrer les trois relevés sur les texels de pleine résolution. Entre deux
    // texels, les arrondis opposés créeraient un faux relief sur l'eau calme.
    uv = (floor(uv / pixel) + .5) * pixel;
    return vec3((uv - .5) * angle, -1.) * eyeZ(uv);
  }
`;

// Le fragment est recherché dans l'image précédente par sa position
// dans le monde, sans décaler la projection ni trembler au repos. Le Z
// en mètres tient dans le canal alpha du tampon linéaire demi-flottant.
const stabiliser = depth + /* glsl */`
  uniform sampler2D precedente;
  uniform mat4 versPrecedente;
  uniform float memoire;
  void main() {
    vec3 c=texture2D(sceneMap,coord).rgb;
    float z=eyeZ(coord);
    gl_FragColor=vec4(c,z);
    if(memoire<.001 || z<.025)return;
    vec4 clip=versPrecedente*vec4(vec3((coord-.5)*angle,-1.)*z,1.);
    if(clip.w<=0.)return;
    vec2 uv=clip.xy*(.5/clip.w)+.5;
    if(any(lessThan(uv,pixel*.5))||any(greaterThan(uv,1.-pixel*.5)))return;
    float vitesse=length((coord-uv)/pixel);
    if(vitesse>86.)return;
    // Sur une ligne très fine, des déplacements nettement inférieurs
    // au pixel changent les échantillons couverts. Ne pas étaler la
    // même ligne par plusieurs interpolations bilinéaires successives.
    vec2 q=mix(coord,uv,smoothstep(.22,.62,vitesse));
    vec4 avant=texture2D(precedente,q);
    float ecart=abs(clip.w-avant.a)/(.028+.017*clip.w);
    float continu=1.-smoothstep(.72,2.1,ecart);
    float immobile=1.-smoothstep(.27,1.3,vitesse);
    float poids=max(continu,.74*immobile);
    if(poids<.001)return;
    vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
    vec3 a=texture2D(sceneMap,coord+dx).rgb,b=texture2D(sceneMap,coord-dx).rgb;
    vec3 d=texture2D(sceneMap,coord+dy).rgb,e=texture2D(sceneMap,coord-dy).rgb;
    vec3 bas=min(c,min(min(a,b),min(d,e)));
    vec3 haut=max(c,max(max(a,b),max(d,e)));
    // Un personnage, les vaguelettes et les drapeaux ont leur propre
    // mouvement. Rejeter les couleurs disparues et les écarts importants.
    vec3 ancien=clamp(avant.rgb,bas,haut);
    vec3 luma=vec3(.2126,.7152,.0722);
    float rejet=abs(dot(ancien-c,luma))/(.08+dot(max(c,ancien),luma));
    float confiance=1.-.91*smoothstep(.29,.79,rejet);
    float stabilite=mix(.47,.725,immobile)*(1.-smoothstep(6.,86.,vitesse));
    if(z<7.)stabilite*=mix(.53,1.,smoothstep(.7,7.,z));
    gl_FragColor.rgb=mix(c,ancien,memoire*stabilite*confiance*poids);
  }`;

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

// Sans cible flottante multisample, conserver l'exposition et l'anticrénelage
// natifs du canevas. Une copie GPU de l'image déjà développée à chaque tour.
// Les deux images sont brutes, donc aucune traînée sur plusieurs images.
function lisserEcran(renderer,camera) {
  const u={
    courante:{value:null},precedente:{value:null},memoire:{value:0},
    pixel:{value:new T.Vector2()},versPrecedente:{value:new T.Matrix4()},pas:{value:0}
  };
  const passe=new FullScreenQuad(new T.ShaderMaterial({
    uniforms:u,vertexShader,depthTest:false,depthWrite:false,toneMapped:false,
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D courante,precedente;
      uniform vec2 pixel;
      uniform mat4 versPrecedente;
      uniform float memoire;
      uniform float pas;
      void main(){
        vec3 c=texture2D(courante,coord).rgb;
        gl_FragColor=vec4(c,1.);
        if(memoire<.5)return;
        vec4 q=versPrecedente*vec4(coord*2.-1.,.5,1.);
        if(q.w<=0.)return;
        vec2 uv=q.xy*(.5/q.w)+.5;
        if(any(lessThan(uv,pixel*.5))||any(greaterThan(uv,1.-pixel*.5)))return;
        float deplacement=length((uv-coord)/pixel);
        float poids=(1.-smoothstep(.012,.205,pas))*(1.-smoothstep(8.,50.,deplacement));
        if(poids<.001)return;
        // Rotation de l'appareil à centre fixe. Sans profondeur, limiter
        // l'apport ancien si la caméra avance ou si le sujet se déplace.
        vec2 p=mix(coord,uv,smoothstep(.22,.62,deplacement));
        vec3 a=texture2D(precedente,p).rgb;
        vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
        vec3 g=texture2D(courante,coord-dx).rgb,d=texture2D(courante,coord+dx).rgb;
        vec3 h=texture2D(courante,coord-dy).rgb,b=texture2D(courante,coord+dy).rgb;
        vec3 lo=min(c,min(min(g,d),min(h,b))),hi=max(c,max(max(g,d),max(h,b)));
        a=clamp(a,lo,hi);
        float changement=length(a-c);
        float fixe=1.-smoothstep(.27,1.3,deplacement);
        float accord=1.-smoothstep(.25,.68,changement);
        gl_FragColor.rgb=mix(c,a,mix(.32,.483,fixe)*accord*poids);
      }`
  }));
  const position=new T.Vector3(),regard=new T.Quaternion(),projection=new T.Matrix4();
  const rotation=new T.Matrix4(),images=[];
  let prete=false,dernierChamp=0;
  function resize(w,h){
    if(images[0]?.image.width===w&&images[0]?.image.height===h)return;
    for(let i=0;i<2;i++){
      images[i]?.dispose();
      const t=images[i]=new T.FramebufferTexture(w,h);
      t.minFilter=t.magFilter=T.LinearFilter;
    }
    u.pixel.value.set(1/w,1/h);prete=false;
  }
  const size=renderer.getDrawingBufferSize(new T.Vector2());
  resize(size.x,size.y);
  function render(scene){
    renderer.render(scene,camera);
    const [image,derniere]=images;
    renderer.copyFramebufferToTexture(image);
    u.pas.value=camera.position.distanceTo(position);
    const continuer=prete&&u.pas.value<.205&&Math.abs(camera.fov-dernierChamp)<2&&
      Math.abs(camera.quaternion.dot(regard))>.998;
    u.memoire.value=continuer?1:0;
    u.courante.value=image;
    u.precedente.value=continuer?derniere:image;
    rotation.makeRotationFromQuaternion(camera.quaternion);
    u.versPrecedente.value.multiplyMatrices(projection,rotation).multiply(camera.projectionMatrixInverse);
    passe.render(renderer);
    projection.multiplyMatrices(camera.projectionMatrix,rotation.transpose());
    position.copy(camera.position);regard.copy(camera.quaternion);
    dernierChamp=camera.fov;prete=true;
    images[0]=derniere;images[1]=image;
  }
  return {mode:'stabilisé 8 bits',render,resize,setQualite(){}};
}

export function createOptics(renderer,camera,{low,direct=false,stable=true}={}) {
  const gl=renderer.getContext();
  const flottant=renderer.extensions.has('EXT_color_buffer_float');
  const possible=flottant&&gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)?.includes(4);
  if(direct||(!stable&&(!possible||low))){
    return {mode:'direct',render: scene => renderer.render(scene, camera), resize() {}, setQualite() {}};
  }
  if(!possible)return lisserEcran(renderer,camera);
  // Première passe HDR du profil léger. L'opacité est déjà composée
  // au moment de la lecture de sceneMap. Ne conserver que les couleurs,
  // sur 32 bits par échantillon, si le pilote permet le même MSAA 4×.
  // L'historique reste en RGBA16F (son alpha porte la profondeur).
  // https://registry.khronos.org/webgl/extensions/EXT_color_buffer_float/
  const compact=low&&gl.getInternalformatParameter(gl.RENDERBUFFER,gl.R11F_G11F_B10F,gl.SAMPLES)?.includes(4);
  const screen = new T.WebGLRenderTarget(1, 1, {
    format:compact?T.RGBFormat:T.RGBAFormat,
    type:compact?T.UnsignedInt101111Type:T.HalfFloatType,
    samples:4,
    depthTexture: new T.DepthTexture(1, 1, renderer.capabilities.reversedDepthBuffer ? T.FloatType : T.UnsignedIntType),
  });
  const small = (format = T.RGBAFormat, filter = T.LinearFilter) => new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType, format, depthBuffer: false, minFilter: filter, magFilter: filter,
  });
  const ao = small(T.RGFormat, T.NearestFilter), light = small(), spread = small();
  const uniforms = {
    versPrecedente:{value:new T.Matrix4()}, precedente:{value:null}, memoire:{value:0},
    distanceMap: {value: screen.depthTexture}, sceneMap: {value: screen.texture},
    contacts: {value: ao.texture}, glowMap: {value: spread.texture},
    pixel: {value: new T.Vector2()}, smallPixel: {value: new T.Vector2()},
    angle: {value: new T.Vector2()}, farLog: {value: renderer.capabilities.reversedDepthBuffer ? -1 : renderer.capabilities.logarithmicDepthBuffer ? Math.log2(camera.far+1) : 0}, camNear: {value: camera.near}, camFar: {value: camera.far},
    source: {value: screen.texture}, stepUV: {value: new T.Vector2()}, gain: {value: 1}, postOn: {value: 1},
  };
  const make = fragmentShader => new FullScreenQuad(new T.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false,
  }));
  const shade = make(contact), filter = make(glow), develop = make(finish);
  const lisser=stable?make(stabiliser):null;
  const histoire=stable?[small(),small()]:[];
  const projection=new T.Matrix4(),dernierePosition=new T.Vector3(),orientation=new T.Quaternion();
  let dernierChamp=0,index=0,prete=false;
  function resize(w,h) {
    if(w!==screen.width||h!==screen.height)prete=false;
    for(const t of histoire)t.setSize(w,h);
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
    post = p&&!low;
    if (screen.samples !== msaa) { screen.samples = msaa; screen.dispose(); }
  }
  function render(scene) {
    uniforms.camNear.value = camera.near; uniforms.camFar.value = camera.far;
    uniforms.postOn.value = post ? 1 : 0;
    const m=camera.projectionMatrix.elements;
    uniforms.sceneMap.value=screen.texture;
    uniforms.angle.value.set(2/m[0],2/m[5]);
    renderer.setRenderTarget(screen);
    renderer.render(scene, camera);
    if(lisser){
      // Invalider dès qu'on change de vue, de focale ou de résolution.
      const continueVue=prete&&Math.abs(camera.fov-dernierChamp)<2&&
        camera.position.distanceToSquared(dernierePosition)<2.25&&
        Math.abs(camera.quaternion.dot(orientation))>.998;
      uniforms.memoire.value=continueVue?1:0;
      uniforms.versPrecedente.value.multiplyMatrices(projection,camera.matrixWorld);
      uniforms.precedente.value=continueVue?histoire[1-index].texture:screen.texture;
      const tampon=histoire[index];
      renderer.setRenderTarget(tampon);
      lisser.render(renderer);
      uniforms.sceneMap.value=tampon.texture;
      index=1-index;
      projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      dernierePosition.copy(camera.position);orientation.copy(camera.quaternion);
      dernierChamp=camera.fov;prete=true;
    }
    if(post){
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
    }
    renderer.setRenderTarget(null);
    develop.render(renderer);
  }
  return {mode:stable?'stabilisé':'linéaire',couleur:compact?'R11G11B10F':'RGBA16F',render,resize,setQualite};
}
