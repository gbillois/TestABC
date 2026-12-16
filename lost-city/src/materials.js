import * as THREE from 'three';

const v3 = (v) => { const [x, y, z] = v.isColor ? [v.r, v.g, v.b] : [v.x, v.y, v.z]; return `vec3(${x.toFixed(5)}, ${y.toFixed(5)}, ${z.toFixed(5)})`; };

/** Shared uniforms that every custom shader references (updated once per frame). */
export const shared = {
  uTime: { value: 0 },
  uWind: { value: 1 },
  uNoise: { value: null },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunColor: { value: new THREE.Color(1, 0.8, 0.6) },
};

export const FOG_HEIGHT_FALLOFF = 0.02;

/**
 * Replaces three's fog with an analytic height fog that scatters warm light towards the sun.
 * Must run before any material is compiled.
 */
export function installAtmosphericFog(sunDir, sunFogColor) {
  THREE.ShaderChunk.fog_pars_vertex = /* glsl */`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWPos;
#endif`;
  THREE.ShaderChunk.fog_vertex = /* glsl */`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vec4 fogW = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    fogW = instanceMatrix * fogW;
  #endif
  vFogWPos = ( modelMatrix * fogW ).xyz;
#endif`;
  THREE.ShaderChunk.fog_pars_fragment = /* glsl */`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWPos;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`;
  THREE.ShaderChunk.fog_fragment = /* glsl */`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    vec3 fogV = vFogWPos - cameraPosition;
    float fogD = length( fogV );
    fogV /= max( fogD, 1e-4 );
    float fogDy = fogV.y * fogD * ${FOG_HEIGHT_FALLOFF.toFixed(4)};
    float fogK = abs( fogDy ) > 1e-3 ? ( 1.0 - exp( - fogDy ) ) / fogDy : 1.0;
    float fogFactor = 1.0 - exp( - fogDensity * exp( - ${FOG_HEIGHT_FALLOFF.toFixed(4)} * max( cameraPosition.y, 0.0 ) ) * fogD * fogK );
    float fogSun = max( dot( fogV, ${v3(sunDir)} ), 0.0 );
    vec3 fogCol = mix( fogColor, ${v3(sunFogColor)}, pow( fogSun, 5.0 ) * 0.9 );
    fogCol += ${v3(sunFogColor)} * pow( fogSun, 48.0 ) * 0.6;
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogCol, clamp( fogFactor, 0.0, 1.0 ) );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif
#endif`;
}

const SMALL_SETS = new Set(['asphalt_02', 'leafy_grass', 'brick_wall_006', 'damaged_plaster']);

export class TextureBank {
  constructor(manager, renderer, small = false) {
    this.small = small;
    this.loader = new THREE.TextureLoader(manager);
    this.aniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
    this.cache = new Map();
  }
  tex(url, srgb = false, repeat = true) {
    const key = url + srgb;
    if (this.cache.has(key)) return this.cache.get(key);
    const t = this.loader.load(url);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = this.aniso;
    this.cache.set(key, t);
    return t;
  }
  /** Poly Haven PBR set: diff / nor (GL) / arm (AO, roughness, metalness). */
  pbr(name) {
    const base = this.small && SMALL_SETS.has(name) ? `assets/tex-1k/${name}/` : `assets/tex/${name}/`;
    return { map: this.tex(base + 'diff.jpg', true), normalMap: this.tex(base + 'nor.jpg'), arm: this.tex(base + 'arm.jpg') };
  }
}

/** Standard material from a PBR set with UVs given in metres (tile = metres per texture repeat). */
export function pbrMaterial(set, tile, opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    map: set.map, normalMap: set.normalMap, roughnessMap: set.arm, aoMap: set.arm,
    metalness: opts.metal ? 1 : 0, metalnessMap: opts.metal ? set.arm : null,
    roughness: 1, aoMapIntensity: 1, ...opts.params,
  });
  m.userData.tile = tile;
  return m;
}

/**
 * Age a material: world-space moss creeping up from the ground and over ledges, rain streaks,
 * large-scale colour drift so tiling never reads, and optional procedural tower windows.
 */
export function weather(mat, o = {}) {
  const u = {
    uNoise: shared.uNoise,
    uMossMap: { value: o.mossMap },
    uTint: { value: new THREE.Color(o.tint ?? 0xffffff) },
    uMoss: { value: o.moss ?? 1 },
    uGrime: { value: o.grime ?? 1 },
    uTile: { value: 1 / (mat.userData.tile || 1) },
  };
  mat.userData.weather = u;
  if (o.windows) mat.defines = { ...(mat.defines || {}), TOWER_WINDOWS: '' };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWPos;\nvarying vec3 vWNrm;\nvarying vec2 vUvM;\nuniform float uTile;`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
        vUvM = uv;
        #ifdef USE_MAP
          vMapUv = uv * uTile;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = uv * uTile;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = uv * uTile;
        #endif
        #ifdef USE_METALNESSMAP
          vMetalnessMapUv = uv * uTile;
        #endif
        #ifdef USE_AOMAP
          vAoMapUv = uv * uTile;
        #endif`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vec4 wP = vec4( transformed, 1.0 ); vec3 wN = objectNormal;
        #ifdef USE_INSTANCING
          wP = instanceMatrix * wP; wN = mat3( instanceMatrix ) * wN;
        #endif
        vWPos = ( modelMatrix * wP ).xyz; vWNrm = normalize( mat3( modelMatrix ) * wN );`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos; varying vec3 vWNrm; varying vec2 vUvM;
        uniform sampler2D uNoise; uniform sampler2D uMossMap; uniform vec3 uTint; uniform float uMoss; uniform float uGrime;
        float wMossM = 0.0; float wWin = 0.0; float wWinHash = 0.0;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        {
          vec2 wq = vWPos.xz + vWPos.yy * vec2( 0.37, 0.61 );
          vec3 nA = texture2D( uNoise, wq * 0.011 ).rgb;
          vec3 nB = texture2D( uNoise, wq * 0.063 ).rgb;
          float nC = texture2D( uNoise, wq * 0.29 ).a;
          float up = smoothstep( 0.35, 0.8, vWNrm.y );
          float low = 1.0 - smoothstep( 0.0, 1.6 + nA.r * 5.5, vWPos.y );
          float m = max( low * 0.62, up * 0.55 ) + ( nA.g - 0.5 ) * 1.1 + ( nB.r - 0.5 ) * 0.9;
          wMossM = smoothstep( 0.40, 0.62, m + ( nC - 0.5 ) * 0.45 ) * uMoss;
          float st = texture2D( uNoise, vec2( dot( vWPos.xz, vec2( 0.83, 0.56 ) ) * 0.55, vWPos.y * 0.022 ) ).g;
          st = smoothstep( 0.52, 0.78, st ) * ( 1.0 - up ) * ( 0.5 + 0.5 * nB.b );
          vec2 muv = mix( vec2( vWPos.x + vWPos.z, vWPos.y ), vWPos.xz, up ) * 0.45;
          vec3 mossC = texture2D( uMossMap, muv ).rgb * mix( vec3( 0.26, 0.31, 0.17 ), vec3( 0.52, 0.58, 0.30 ), nB.g );
          diffuseColor.rgb *= uTint * ( 0.70 + 0.55 * nA.b );
          #ifdef TOWER_WINDOWS
            vec2 cellId = floor( vUvM / vec2( 2.6, 3.4 ) );
            vec2 cell = fract( vUvM / vec2( 2.6, 3.4 ) );
            wWinHash = fract( sin( dot( cellId, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
            float wm = step( 0.16, cell.x ) * step( cell.x, 0.84 ) * step( 0.26, cell.y ) * step( cell.y, 0.84 );
            wWin = wm * ( 1.0 - up ) * step( abs( vWNrm.y ), 0.5 );
            vec3 glassC = mix( vec3( 0.012, 0.016, 0.02 ), vec3( 0.05, 0.075, 0.085 ), step( 0.45, wWinHash ) );
            diffuseColor.rgb = mix( diffuseColor.rgb, glassC, wWin );
          #endif
          diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.36, 0.32, 0.27 ), st * uGrime * ( 1.0 - wWin ) );
          diffuseColor.rgb = mix( diffuseColor.rgb, mossC, wMossM * ( 1.0 - wWin * 0.7 ) );
        }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = mix( roughnessFactor, 0.96, wMossM );
        #ifdef TOWER_WINDOWS
          roughnessFactor = mix( roughnessFactor, mix( 0.55, 0.06, step( 0.45, wWinHash ) ), wWin );
        #endif`);
  };
  mat.customProgramCacheKey = () => 'weather' + (o.windows ? 'W' : '');
  return mat;
}

/** The street: asphalt, cobbled plaza, lane paint, moss, grass and standing water blended in one shader. */
export function groundMaterial(bank, growthGLSL) {
  const asp = bank.pbr('asphalt_02'), cob = bank.pbr('mossy_cobblestone'), grs = bank.pbr('leafy_grass'), moss = bank.pbr('concrete_moss');
  const m = new THREE.MeshStandardMaterial({ map: asp.map, roughness: 1, metalness: 0 });
  const u = {
    uNoise: shared.uNoise,
    tAspD: { value: asp.map }, tAspN: { value: asp.normalMap }, tAspA: { value: asp.arm },
    tCobD: { value: cob.map }, tCobN: { value: cob.normalMap }, tCobA: { value: cob.arm },
    tGrsD: { value: grs.map }, tGrsN: { value: grs.normalMap }, tGrsA: { value: grs.arm },
    tMossD: { value: moss.map },
    uWet: { value: 1 },
  };
  m.userData.uniforms = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWPos;`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>\nvWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWPos;
        uniform sampler2D uNoise; uniform float uWet;
        uniform sampler2D tAspD; uniform sampler2D tAspN; uniform sampler2D tAspA;
        uniform sampler2D tCobD; uniform sampler2D tCobN; uniform sampler2D tCobA;
        uniform sampler2D tGrsD; uniform sampler2D tGrsN; uniform sampler2D tGrsA;
        uniform sampler2D tMossD;
        vec3 gNrm = vec3( 0.0, 0.0, 1.0 ); float gRough = 1.0; float gAO = 1.0;
        ${growthGLSL}`)
      .replace('#include <map_fragment>', `
        {
          vec2 p = vWPos.xz;
          float grow = growth( p );
          float nL = texture2D( uNoise, p * 0.0047 + 0.21 ).b;
          float nP = texture2D( uNoise, p * 0.013 + 0.37 ).a;
          float nF = texture2D( uNoise, p * 0.23 ).r;
          float dRoad = min( abs( p.x ), abs( p.y ) );
          float plaza = 1.0 - smoothstep( 13.0, 15.5, length( p ) + ( nF - 0.5 ) * 2.0 );
          float grass = smoothstep( 0.53, 0.60, grow + ( nF - 0.5 ) * 0.07 );
          float mossT = smoothstep( 0.44, 0.53, grow + ( nF - 0.5 ) * 0.10 ) * ( 1.0 - grass );
          float puddle = smoothstep( 0.36, 0.30, nP + grow * 0.12 ) * ( 1.0 - grass ) * uWet;
          float damp = smoothstep( 0.46, 0.34, nP + grow * 0.12 ) * ( 1.0 - grass ) * uWet;

          vec2 uvA = p / 3.2, uvC = p / 2.6, uvG = p / 2.8;
          vec3 aD = texture2D( tAspD, uvA ).rgb, aN = texture2D( tAspN, uvA ).xyz * 2.0 - 1.0, aA = texture2D( tAspA, uvA ).rgb;
          vec3 cD = texture2D( tCobD, uvC ).rgb, cN = texture2D( tCobN, uvC ).xyz * 2.0 - 1.0, cA = texture2D( tCobA, uvC ).rgb;
          vec3 gD = texture2D( tGrsD, uvG ).rgb, gN = texture2D( tGrsN, uvG ).xyz * 2.0 - 1.0, gA = texture2D( tGrsA, uvG ).rgb;
          vec3 mD = texture2D( tMossD, p / 2.1 ).rgb;

          // faded lane paint on the two streets
          float dash = step( fract( p.y / 7.0 ), 0.45 ) * ( 1.0 - smoothstep( 0.07, 0.10, abs( p.x ) ) ) * step( 16.0, abs( p.y ) );
          dash += step( fract( p.x / 7.0 ), 0.45 ) * ( 1.0 - smoothstep( 0.07, 0.10, abs( p.y ) ) ) * step( 16.0, abs( p.x ) );
          float edge = ( 1.0 - smoothstep( 0.06, 0.09, abs( dRoad - 5.4 ) ) ) * step( 16.0, max( abs( p.x ), abs( p.y ) ) );
          float paint = clamp( dash + edge, 0.0, 1.0 ) * smoothstep( 0.42, 0.62, texture2D( uNoise, p * 0.11 ).g + nF * 0.3 );
          aD = mix( aD * vec3( 0.80, 0.82, 0.86 ), vec3( 0.62, 0.60, 0.52 ), paint * 0.75 );

          vec3 col = mix( aD, cD, plaza );
          vec3 nrm = mix( aN, cN, plaza );
          vec3 arm = mix( aA, cA, plaza );
          col *= 0.72 + 0.5 * nL;
          col = mix( col, mD * vec3( 0.36, 0.44, 0.22 ), mossT * 0.8 );
          arm.g = mix( arm.g, 0.95, mossT );
          col = mix( col, gD * vec3( 0.60, 0.72, 0.40 ) * ( 0.6 + 0.6 * nL ), grass );
          nrm = mix( nrm, gN, grass );
          arm = mix( arm, gA, grass );
          col *= mix( 1.0, 0.55, damp );
          arm.g = mix( arm.g, 0.32, damp * 0.8 );
          col *= mix( 1.0, 0.45, puddle );
          arm.g = mix( arm.g, 0.03, puddle );
          nrm = normalize( mix( nrm, vec3( 0.0, 0.0, 1.0 ), puddle * 0.97 ) );
          diffuseColor.rgb = col;
          gNrm = nrm; gRough = arm.g; gAO = arm.r;
        }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = gRough;`)
      .replace('#include <normal_fragment_maps>', `normal = normalize( ( viewMatrix * vec4( gNrm.x, gNrm.z, gNrm.y, 0.0 ) ).xyz );`)
      .replace('#include <aomap_fragment>', `
        reflectedLight.indirectDiffuse *= gAO;
        #if defined( USE_ENVMAP ) && defined( STANDARD )
          float dotNVg = saturate( dot( geometryNormal, geometryViewDir ) );
          reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNVg, gAO, material.roughness );
        #endif`);
  };
  m.customProgramCacheKey = () => 'ground';
  return m;
}

/** Wind sway plus cheap back-lit translucency for leaves and grass. */
export function foliage(mat, o = {}) {
  const u = {
    uTime: shared.uTime, uWind: shared.uWind, uSunDir: shared.uSunDir, uSunColor: shared.uSunColor,
    uSway: { value: o.sway ?? 0.05 }, uSwayBase: { value: o.swayBase ?? 0 }, uSwayHeight: { value: o.swayHeight ?? 1 },
    uTrans: { value: o.translucency ?? 0.5 },
  };
  mat.userData.foliage = u;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uTime; uniform float uWind; uniform float uSway; uniform float uSwayBase; uniform float uSwayHeight;
        varying vec3 vFolW;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          vec4 fw = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            fw = instanceMatrix * fw;
          #endif
          fw = modelMatrix * fw;
          float hgt = clamp( ( position.y - uSwayBase ) / uSwayHeight, 0.0, 1.0 );
          float ph = fw.x * 0.21 + fw.z * 0.17;
          float gust = sin( uTime * 0.7 + ph ) * 0.6 + sin( uTime * 1.9 + ph * 2.3 + fw.y * 0.3 ) * 0.3 + sin( uTime * 4.3 + fw.x * 1.7 + fw.z * 1.3 ) * 0.1;
          float amt = uSway * uWind * hgt * hgt;
          transformed.x += gust * amt;
          transformed.z += cos( uTime * 0.9 + ph * 1.3 ) * amt * 0.6;
          vFolW = fw.xyz;
        }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uTrans; varying vec3 vFolW;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          vec3 fv = normalize( vFolW - cameraPosition );
          float bl = pow( max( dot( fv, uSunDir ), 0.0 ), 2.5 );
          totalEmissiveRadiance += diffuseColor.rgb * uSunColor * bl * uTrans;
        }`);
  };
  mat.customProgramCacheKey = () => 'foliage';
  return mat;
}

/** Sky dome: photographed sky, re-lit sun disc, and a horizon that dissolves into exactly the same fog as the world. */
export function skyMaterial(tex, yaw, sunDir, sunColor, sunFogColor, vCrop) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: {
      tSky: { value: tex }, uYaw: { value: yaw }, uSunDir: { value: sunDir.clone() }, uSunColor: { value: sunColor.clone() },
      uFogColor: { value: new THREE.Color() }, uFogSun: { value: sunFogColor.clone() }, uFogDensity: { value: 0.004 },
      uIntensity: { value: 1.15 }, uCrop: { value: vCrop }, uCamY: { value: 2 },
    },
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * viewMatrix * vec4( position + cameraPosition, 1.0 );
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tSky; uniform float uYaw; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uFogColor; uniform vec3 uFogSun;
      uniform float uFogDensity; uniform float uIntensity; uniform float uCrop; uniform float uCamY;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize( vDir );
        float u = ( atan( d.z, d.x ) + uYaw ) / 6.28318530718 + 0.5;
        float v = asin( clamp( d.y, -1.0, 1.0 ) ) / 3.14159265359 + 0.5;
        v = clamp( ( v - uCrop ) / ( 1.0 - uCrop ), 0.002, 0.998 );
        vec3 sky = texture2D( tSky, vec2( u, v ) ).rgb;
        sky = pow( sky, vec3( 1.25 ) ) * uIntensity;
        float sd = max( dot( d, uSunDir ), 0.0 );
        sky += uSunColor * ( pow( sd, 2600.0 ) * 18.0 + pow( sd, 60.0 ) * 0.35 + pow( sd, 6.0 ) * 0.04 );
        float f = 1.0 - exp( - uFogDensity * exp( - ${FOG_HEIGHT_FALLOFF.toFixed(4)} * max( uCamY, 0.0 ) ) / ( ${FOG_HEIGHT_FALLOFF.toFixed(4)} * max( d.y, 0.004 ) ) );
        vec3 fogCol = mix( uFogColor, uFogSun, pow( sd, 5.0 ) * 0.9 ) + uFogSun * pow( sd, 48.0 ) * 0.6;
        gl_FragColor = vec4( mix( sky, fogCol, clamp( f, 0.0, 1.0 ) ), 1.0 );
      }`,
  });
}
