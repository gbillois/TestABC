// Herbe en 3D autour du promeneur : des dizaines de milliers de brins posés sur le relief IGN,
// devant la caméra, plus denses près d'elle. Ils ondulent au vent du lac. Comme sur la photo n° 1
// (vérificateur, passe 5) : pelouse tondue, brins de 6 à 15 cm, souvent couchés, un sur cinq sec,
// quelques pâquerettes, taches de soleil et d'ombre de 1 à 2 m.
// Rien sur l'eau, sur la grève de galets ni sur les chemins (couleur de l'orthophoto).
import * as T from 'three';
import {weatherUniforms, empreinteGLSL} from './precip.js';
import {inGreve, noPave, gravelAt} from './terrain.js';

const vertexShader = /* glsl */`
  attribute vec4 blade;   // x, z, y du sol, hauteur
  attribute vec4 shape;   // cap, inclinaison, largeur, graine
  uniform float time, windForce, fadeStart, fadeEnd, snowCover, screenH;
  uniform vec2 windDir;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  #include <shadowmap_pars_vertex>
  ` + empreinteGLSL + `
  void main() {
    float t = position.y;                       // 0 au pied, 1 à la pointe
    vec2 dir = vec2(cos(shape.x), sin(shape.x));
    vec3 side = vec3(-dir.y, 0., dir.x);
    vec3 base = vec3(blade.x, blade.z - .012, blade.y);
    float d = distance(cameraPosition.xz, base.xz);
    // Sous la neige, l'herbe disparaît presque (seules les pointes dépassent).
    float h = blade.w * (1. - smoothstep(fadeStart, fadeEnd, d)) * (1. - .8 * snowCover);
    // les brins couchés dans les pas (dans la neige)
    if (snowCover > .2) h *= 1. - empreinte(base.xz);
    // Courbure naturelle + vent : la pointe se couche dans le sens du vent, par rafales.
    float gust = .55 + .45 * sin(time * 1.7 + base.x * .35 + base.z * .21 + shape.w * 6.28);
    vec2 bend = dir * shape.y + windDir * windForce * gust * .5;
    float k = t * t;
    // Un brin n'est jamais plus étroit qu'environ un pixel (sinon il apparaît et disparaît d'une image à l'autre :
    // scintillement) : au loin il s'élargit, et il se raccourcit pour garder la même masse.
    float pix = 1.3 * d / (projectionMatrix[1][1] * screenH);
    float wide = max(shape.z, pix * 1.15);
    h *= mix(1., .7, smoothstep(shape.z, shape.z * 3., pix));
    vec3 p = base + side * position.x * wide * (1. - .85 * t)
           + vec3(bend.x * k * h, t * h * (1. - .25 * dot(bend, bend)), bend.y * k * h);
    vNormal = normalize(vec3(dir.x, .55, dir.y) + vec3(bend.x, 0., bend.y) * .5);
    vWorld = p;
    vT = t;
    vSeed = shape.w;
    vec4 worldPosition = vec4(p, 1.);
    vec3 transformedNormal = mat3(viewMatrix) * vNormal;
    #include <shadowmap_vertex>
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
    #include <logdepthbuf_vertex>
  }
`;

const fragmentShader = /* glsl */`
  uniform vec3 sunDir, sunColor, skyLight;
  uniform float dull, snowCover;
  varying vec3 vNormal, vWorld;
  varying float vT, vSeed;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  #include <packing>
  uniform bool receiveShadow;
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorld);
    if (dot(N, V) < 0.) N = -N;
    // Teinte : vert sombre au pied (ombre des autres brins), vert-jaune à la pointe, brins secs, pâquerettes.
    float s = vSeed;
    vec3 green = mix(vec3(.06, .095, .01), vec3(.21, .26, .035), fract(s * 7.13));
    vec3 dry = mix(vec3(.2, .19, .05), vec3(.36, .32, .1), fract(s * 3.7));
    vec3 col = mix(green, dry, step(.8, fract(s * 13.7)));
    float daisy = step(.993, fract(s * 29.3)) * smoothstep(.86, .92, vT);
    col = mix(col, vec3(.85, .85, .8), daisy * (1. - dull));
    // Hiver et fin d'automne : herbe plus sombre, olive et nettement moins saturée.
    float lum = dot(col, vec3(.3, .59, .11));
    col = mix(col, mix(vec3(lum), col, .45) * vec3(1., .97, .8) * .85, dull);
    col = mix(col, vec3(.8, .83, .88), snowCover * .85);
    float ao = mix(.1, 1., smoothstep(0., .9, vT));
    float NL = max(0., dot(N, sunDir));
    float back = pow(max(0., dot(-V, sunDir)), 3.) * .5;   // lumière à travers le brin
    // Plaques de soleil et d'ombre (relief fin, herbe couchée) : grandes taches douces.
    vec2 q = vWorld.xz * 2.4;
    float sunPatch = .5 + .22 * sin(q.x * 1.3 + sin(q.y * .9) * 1.7) + .18 * sin(q.y * 1.1 - q.x * .4)
                   + .1 * sin(vWorld.x * .4 + vWorld.z * .3);
    float direct = getShadowMask();
    vec3 light = direct * sunColor * (.13 + NL * .75 + back) * mix(.66, 1.36, smoothstep(.15, .85, sunPatch)) + skyLight * .84;
    gl_FragColor = vec4(col * light * ao, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Masque des surfaces dures (enrobé, trottoirs, bordures, aire des camping-cars) : les faces presque
// horizontales des objets donnés, rastérisées en cellules de 20 cm. Aucun brin n'y pousse.
export function coverMask(objects) {
  const cell = .2, tris = [];
  let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9;
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
  for (const root of objects) {
    root.updateMatrixWorld(true);
    root.traverse(o => {
      if (!o.isMesh || !o.geometry?.attributes.position || o.isInstancedMesh) return;
      const p = o.geometry.attributes.position, idx = o.geometry.index;
      const n = idx ? idx.count : p.count;
      for (let k = 0; k + 2 < n; k += 3) {
        const i0 = idx ? idx.getX(k) : k, i1 = idx ? idx.getX(k + 1) : k + 1, i2 = idx ? idx.getX(k + 2) : k + 2;
        a.fromBufferAttribute(p, i0).applyMatrix4(o.matrixWorld);
        b.fromBufferAttribute(p, i1).applyMatrix4(o.matrixWorld);
        c.fromBufferAttribute(p, i2).applyMatrix4(o.matrixWorld);
        e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);
        const len = e1.length();
        if (len < 1e-6 || Math.abs(e1.y) / len < .6) continue;
        tris.push(a.x, a.z, b.x, b.z, c.x, c.z);
        x0 = Math.min(x0, a.x, b.x, c.x); x1 = Math.max(x1, a.x, b.x, c.x);
        z0 = Math.min(z0, a.z, b.z, c.z); z1 = Math.max(z1, a.z, b.z, c.z);
      }
    });
  }
  if (!tris.length) return () => false;
  const W = Math.ceil((x1 - x0) / cell) + 1, H = Math.ceil((z1 - z0) / cell) + 1;
  if (W * H > 4e7) return () => false;
  const m = new Uint8Array(W * H);
  for (let t = 0; t < tris.length; t += 6) {
    const [ax, az, bx, bz, cx, cz] = tris.slice(t, t + 6);
    const i0 = Math.floor((Math.min(ax, bx, cx) - x0) / cell), i1 = Math.ceil((Math.max(ax, bx, cx) - x0) / cell);
    const j0 = Math.floor((Math.min(az, bz, cz) - z0) / cell), j1 = Math.ceil((Math.max(az, bz, cz) - z0) / cell);
    const d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) continue;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = x0 + (i + .5) * cell, pz = z0 + (j + .5) * cell;
      const l1 = ((bz - cz) * (px - cx) + (cx - bx) * (pz - cz)) / d, l2 = ((cz - az) * (px - cx) + (ax - cx) * (pz - cz)) / d;
      // Marge d'une demi-cellule : pas de brin qui dépasse au bord de la bordure.
      if (l1 > -.08 && l2 > -.08 && l1 + l2 < 1.08) m[i + j * W] = 1;
    }
  }
  return (x, z) => {
    const i = Math.floor((x - x0) / cell), j = Math.floor((z - z0) / cell);
    return i >= 0 && j >= 0 && i < W && j < H && m[i + j * W] === 1;
  };
}

export function createGrass(data, {low, shoreAt, orthoColor, covers = []}) {
  const covered = data.surRoute ?? coverMask(covers);
  const max = low ? 60000 : 380000;
  // (34 m et un fondu sur les 40 % du bout : les brins n'apparaissent plus d'un coup devant le promeneur)
  const R = low ? 22 : 34;
  // Un pli suffit pour la courbure à cette échelle, même au premier plan.
  const geo = new T.InstancedBufferGeometry();
  const pos = [-.5,0,0, .5,0,0, -.5,.58,0, .5,.58,0, 0,1,0];
  const idx = [0,1,2, 1,3,2, 2,3,4];
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const blade = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4);
  const shape = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4);
  blade.setUsage(T.DynamicDrawUsage); shape.setUsage(T.DynamicDrawUsage);
  geo.setAttribute('blade', blade);
  geo.setAttribute('shape', shape);
  geo.instanceCount = 0;
  geo.boundingSphere = new T.Sphere(new T.Vector3(), 1e5);

  const mat = new T.ShaderMaterial({
    lights: true,
    uniforms: {
      ...T.UniformsUtils.clone(T.UniformsLib.lights),
      time: {value: 0}, windForce: {value: .3}, windDir: {value: new T.Vector2(1, 0)},
      fadeStart: {value: R * .6}, fadeEnd: {value: R}, screenH: {value: 900},
      sunDir: {value: new T.Vector3(0, 1, 0)}, sunColor: {value: new T.Color()}, skyLight: {value: new T.Color()}, dull: {value: 0}, snowCover: weatherUniforms.snowCover, pas: weatherUniforms.pas,
    },
    vertexShader, fragmentShader, side: T.DoubleSide,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'herbe';
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const tmp = new T.Color();
  let cx = 1e9, cz = 1e9, ch = 1e9;
  // Générateur pseudo-aléatoire stable par cellule : la même herbe revient au même endroit.
  const hash = (x, z, k) => {
    let h = (Math.imul(x | 0, 73856093) ^ Math.imul(z | 0, 19349663) ^ Math.imul(k, 83492791)) >>> 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  function grassy(x, z) {
    const y = data.groundAt(x, z);
    if (y < .12) return null;                                   // eau ou rive mouillée
    if (shoreAt(x, z) < (gravelAt(x, z) > .5 ? 1.1 : .4) + .25 * hash(x * 9, z * 9, 7)) return null;   // grève de galets, berge de terre
    if (covered(x, z) || data.surChemin?.(x, z, .18) || inGreve(x, z, .3 * hash(x * 7, z * 7, 3))) return null;   // enrobé, grève de terre
    if (Math.hypot(x - 785, z - 468) < 50) return null;   // plage de sable
    // Chemin, route, toit : pas vert sur l'orthophoto, au point et chez au moins trois voisins à 1,2 m. Un pixel isolé
    // (ombre, tache de terre) ne fait plus de carré sans brins dans la pelouse (vérificateur, vue du ponton).
    if (!bare(x, z)) return y;
    if (paved) return null;
    let n = 0;
    for (const [dx, dz] of [[1.2, 0], [-1.2, 0], [0, 1.2], [0, -1.2]]) n += bare(x + dx, z + dz);
    return n >= 3 ? null : y;
  }
  let paved = false;
  function bare(x, z) {
    // Point lu décalé au hasard de ±40 cm : le bord des allées n'est plus en escalier de pixels de l'orthophoto.
    orthoColor(x + .8 * (hash(x * 31, z * 31, 11) - .5), z + .8 * (hash(x * 37, z * 37, 13) - .5), tmp);
    // Enrobé et béton : gris clair peu saturé (même règle que le sol, terrain.js).
    const mx = Math.max(tmp.r, tmp.g, tmp.b), mn = Math.min(tmp.r, tmp.g, tmp.b);
    paved = (mx - mn) / Math.max(mx, 1e-3) < .15 && (tmp.r * .3 + tmp.g * .59 + tmp.b * .11) > .3;
    if (paved && noPave(x, z)) paved = false;
    if (paved) return 1;
    const green = tmp.g - Math.max(tmp.r, tmp.b) * .92;
    return green < -.02 && tmp.r + tmp.g + tmp.b > .35 ? 1 : 0;
  }

  // Remplit un secteur de ±60° devant la caméra ; densité décroissante avec la distance.
  // Part du budget de brins utilisée (qualité adaptative, perf.js).
  let budget = 1;
  function generate(x0, z0, heading) {
    cx = x0; cz = z0; ch = heading;
    const B = blade.array, S = shape.array;
    let n = 0;
    const cell = .25;                       // tirage par cellules de 25 cm, plusieurs brins par cellule
    const span = Math.ceil(R / cell);
    const hx = Math.sin(heading), hz = -Math.cos(heading);
    // Densité réglée pour tenir dans le budget : sinon le tirage, fait rangée par rangée, s'arrêtait net
    // sur une ligne droite (bandes claires sans brins). Intégrale de la densité sur le secteur de ±85°.
    // tout autour du promeneur (un secteur devant lui faisait surgir les brins quand il tournait)
    const sector = 2 * Math.PI;
    const expected = 5000 * sector * 8 * Math.log((1 + (R / 4) ** 2) / (1 + (.6 / 4) ** 2));
    const cap = Math.max(1000, Math.floor(max * budget));
    const fit = Math.min(1, cap * .92 / expected);
    for (let j = -span; j <= span && n < cap; j++) {
      for (let i = -span; i <= span && n < cap; i++) {
        const gx = Math.floor(x0 / cell) + i, gz = Math.floor(z0 / cell) + j;
        const px = (gx + .5) * cell, pz = (gz + .5) * cell;
        const dx = px - x0, dz = pz - z0, r = Math.hypot(dx, dz);
        if (r > R || r < .6) continue;
        const density = 5000 / (1 + (r / 4) ** 2) * cell * cell * (r < 4 ? 1 : fit);    // brins par cellule
        let count = Math.floor(density) + (hash(gx, gz, 1) < density % 1 ? 1 : 0);
        if (!count) continue;
        const y = grassy(px, pz);
        if (y === null) continue;
        for (let k = 0; k < count && n < cap; k++) {
          const bx = px + (hash(gx, gz, 10 + k) - .5) * cell, bz = pz + (hash(gx, gz, 30 + k) - .5) * cell;
          const s = hash(gx, gz, 50 + k);
          const tall = .06 + .09 * hash(gx, gz, 70 + k) ** 1.5 + (s > .993 ? .03 : 0);
          B[n * 4] = bx; B[n * 4 + 1] = bz; B[n * 4 + 2] = data.groundAt(bx,bz); B[n * 4 + 3] = tall;
          S[n * 4] = hash(gx, gz, 90 + k) * Math.PI * 2;
          S[n * 4 + 1] = .2 + 1.1 * hash(gx, gz, 110 + k) ** 2;
          S[n * 4 + 2] = .005 + .006 * hash(gx, gz, 130 + k) + (s > .993 ? .012 : 0);
          S[n * 4 + 3] = s;
          n++;
        }
      }
    }
    geo.instanceCount = n;
    blade.needsUpdate = true; shape.needsUpdate = true;
  }

  function update(camera, heading, time, env, water, state) {
    const u = mat.uniforms;
    if (state) {
      // Herbe terne de mi-octobre à mars (jour de l'année).
      const doy = (Date.UTC(2001, state.month, state.day) - Date.UTC(2001, 0, 1)) / 864e5;
      u.dull.value = doy > 200 ? T.MathUtils.smoothstep(doy, 280, 320) : 1 - T.MathUtils.smoothstep(doy, 70, 110);
    }
    u.time.value = time;
    u.screenH.value = innerHeight * Math.min(devicePixelRatio, 2);
    u.sunDir.value.copy(env.sunDir);
    u.sunColor.value.copy(env.sunColor);
    u.skyLight.value.copy(env.skyLight);
    if (water) {
      u.windDir.value.copy(water.state.dir);
      u.windForce.value = Math.min(1, .15 + water.state.U / 8);
    }
    const ground = data.heightAt(camera.position.x, camera.position.z);
    mesh.visible = camera.position.y - ground < 12;
    if (!mesh.visible) return;
    const moved = Math.hypot(camera.position.x - cx, camera.position.z - cz);
    let turn = Math.abs(heading - ch) % (Math.PI * 2);
    if (turn > Math.PI) turn = Math.PI * 2 - turn;
    // (régénéré tous les 1,5 m : les cellules sont tirées au hasard de façon fixe, seuls les brins du bord changent)
    if (moved > 1.5) generate(camera.position.x, camera.position.z, heading);
  }
  function setDensity(f) { if (Math.abs(f - budget) < .01) return; budget = f; cx = 1e9; }
  return {mesh, update, setDensity};
}
