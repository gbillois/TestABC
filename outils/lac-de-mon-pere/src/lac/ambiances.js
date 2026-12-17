// Ambiances du matin et du soir (photos du propriétaire) :
//  - la brume qui monte du lac au lever du soleil, par temps calme et frais : des nappes basses (de 0 à 3 m), éclairées
//    en doré par le soleil rasant, qui dérivent lentement et se dissipent quand le soleil monte ;
//  - les mouettes rieuses au coucher du soleil, qui tournent bas au-dessus de l'eau près des pontons.
import * as T from 'three';

const brumeVertex = /* glsl */`
  attribute vec4 seed;               // x, z du centre, taille, phase
  uniform float time;
  varying vec2 vUv;
  varying float vA, vPhase;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vUv = uv;
    vPhase = seed.w;
    vec3 c = vec3(seed.x + sin(time * .03 + seed.w * 6.) * 6., .6 + .9 * fract(seed.w * 3.7), seed.y + cos(time * .025 + seed.w * 4.) * 6.);
    // carte face caméra, couchée (plus large que haute) : une nappe
    vec3 toCam = normalize(cameraPosition - c);
    vec3 side = normalize(cross(vec3(0., 1., 0.), toCam));
    vec3 up = vec3(0., 1., 0.);
    vec3 p = c + side * (uv.x - .5) * seed.z * 2. + up * (uv.y - .5) * seed.z * .28;
    float d = length(cameraPosition - c);
    vA = smoothstep(4., 18., d) * (1. - smoothstep(500., 900., d));
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
    #include <logdepthbuf_vertex>
  }
`;
const brumeFragment = /* glsl */`
  uniform float amount;
  uniform vec3 tint;
  varying vec2 vUv;
  varying float vA, vPhase;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    #include <logdepthbuf_fragment>
    vec2 c = vUv - .5;
    float edge = smoothstep(.5, .1, length(c * vec2(1., 1.8)));
    float wisps = .55 + .45 * n2(vUv * vec2(6., 2.) + vPhase * 10.);
    float a = edge * wisps * amount * vA * .32;
    if (a < .005) discard;
    gl_FragColor = vec4(tint, a);
  }
`;

export function createAmbiances(data, {low} = {}) {
  const group = new T.Group();
  group.name = 'ambiances';
  // ---- brume : nappes posées sur l'eau, là où il y a plus de 60 cm d'eau
  const n = low ? 120 : 320, seeds = [];
  const outline = data.meta.lake.outline;
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const [x, z] of outline) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
  let r = 12345; const rnd = () => ((r = Math.imul(r ^ (r >>> 15), 2246822507) ^ Math.imul(r ^ (r >>> 13), 3266489909)) >>> 0) / 4294967296;
  for (let k = 0; k < n * 20 && seeds.length < n * 4; k++) {
    const x = x0 + (x1 - x0) * rnd(), z = z0 + (z1 - z0) * rnd();
    if (data.heightAt(x, z) > -.6) continue;
    seeds.push(x, z, 14 + 26 * rnd(), rnd());
  }
  const quad = new T.PlaneGeometry(1, 1), geo = new T.InstancedBufferGeometry();
  geo.index = quad.index; geo.setAttribute('position', quad.attributes.position); geo.setAttribute('uv', quad.attributes.uv);
  geo.setAttribute('seed', new T.InstancedBufferAttribute(new Float32Array(seeds), 4));
  geo.instanceCount = seeds.length / 4;
  const mat = new T.ShaderMaterial({uniforms: {time: {value: 0}, amount: {value: 0}, tint: {value: new T.Color(1, .9, .8)}},
    vertexShader: brumeVertex, fragmentShader: brumeFragment, transparent: true, depthWrite: false});
  const brume = new T.Mesh(geo, mat);
  brume.frustumCulled = false; brume.renderOrder = 4; brume.name = 'brume-du-lac';
  group.add(brume);

  // ---- mouettes : petits oiseaux blancs aux ailes qui battent, en cercles bas près du ponton de bois de la plage
  const mouettes = [];
  const aile = new T.Shape(); aile.moveTo(0, 0); aile.lineTo(.42, .06); aile.lineTo(.3, -.1); aile.lineTo(0, -.06);
  const ag = new T.ShapeGeometry(aile); ag.rotateX(-Math.PI / 2);
  const blanc = new T.MeshStandardMaterial({color: 0xf4f4f0, roughness: .6, side: T.DoubleSide}), gris = new T.MeshStandardMaterial({color: 0x9aa0a6, roughness: .6, side: T.DoubleSide});
  for (let k = 0; k < (low ? 6 : 12); k++) {
    const g = new T.Group();
    const corps = new T.Mesh(new T.CapsuleGeometry(.06, .22, 3, 8), blanc); corps.rotation.z = Math.PI / 2; g.add(corps);
    const tete = new T.Mesh(new T.SphereGeometry(.05, 8, 6), new T.MeshStandardMaterial({color: 0x2b2420})); tete.position.set(.17, .03, 0); g.add(tete);
    const ailes = [1, -1].map(s => { const w = new T.Mesh(ag, gris); w.scale.z = s; g.add(w); return w; });
    group.add(g);
    mouettes.push({g, ailes, r: 8 + 14 * rnd(), h: 1.5 + 4 * rnd(), v: .25 + .2 * rnd(), ph: rnd() * 6.28, cx: 760 + (rnd() - .5) * 40, cz: 395 + (rnd() - .5) * 30});
  }
  let t = 0;
  function update(dt, camera, weather) {
    t += dt;
    const st = weather.state, sol = st.solar, elev = sol ? sol.elevation : 30;
    // brume : par temps calme, du lever du soleil jusqu'à ce qu'il dépasse 12°, et un peu par le préréglage « aube »
    const matin = st.hours < 11 ? 1 - T.MathUtils.smoothstep(elev, 4, 12) : 0;
    const calme = 1 - T.MathUtils.smoothstep(st.windSpeed ?? 1, 1.5, 4);
    const voulu = Math.max(st.sky === 'aube' ? 1 : 0, st.sky === 'brume' ? .7 : 0, matin * .8 * calme) * (elev > -3 ? 1 : 0);
    mat.uniforms.amount.value += (voulu - mat.uniforms.amount.value) * Math.min(1, dt * .5);
    mat.uniforms.time.value = t;
    // teinte : la lumière du ciel, dorée par un soleil rasant
    const env = weather.env;
    mat.uniforms.tint.value.copy(env.skyLight).multiplyScalar(1.4).add(env.sunColor.clone().multiplyScalar(.12)).multiplyScalar(1.1);
    brume.visible = mat.uniforms.amount.value > .01;
    // mouettes : au coucher et au lever (soleil sous 15°), de jour aussi mais plus rares
    const visibles = elev < 15 && elev > -4 ? mouettes.length : Math.floor(mouettes.length / 3);
    mouettes.forEach((m, i) => {
      m.g.visible = i < visibles;
      if (!m.g.visible) return;
      const a = t * m.v + m.ph;
      const x = m.cx + Math.cos(a) * m.r, z = m.cz + Math.sin(a) * m.r * .7;
      m.g.position.set(x, m.h + .6 * Math.sin(a * 2.3), z);
      m.g.rotation.set(0, -a - Math.PI / 2 * (m.v > 0 ? 1 : -1), Math.sin(a * 1.7) * .3);
      const bat = Math.sin(t * 11 + m.ph) * .7;
      m.ailes[0].rotation.x = bat; m.ailes[1].rotation.x = -bat;
    });
  }
  return {group, update};
}
