// Ramures lointaines. Chaque arbre conserve sa position et ses dimensions LiDAR.
// Hors du premier plan on projette la couronne avec sa charpente ramifiée, les
// deux saisons partageant le même squelette. Les canaux codent la lumière locale,
// le feuillage et le bois. Aucune photographie dans l'atlas.
import * as T from 'three';

function crowns(size) {
  const img = document.createElement('canvas');
  img.width = img.height = 4 * size;
  const c = img.getContext('2d',{willReadFrequently:true});
  for (let k = 0; k < 16; k++) {
    let seed = 8093 + k * 751;
    const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const column = k >= 8 && k < 12, willow = k >= 12;
    const buds = [];
    c.save();
    c.translate((k % 4) * size, (k >> 2) * size);
    c.scale(size / 256, size / 256);
    c.beginPath(); c.rect(1, 1, 254, 254); c.clip();
    // Traits opaques au cœur et ramilles sous-pixel sur le pourtour.
    c.strokeStyle = '#0000ff'; c.lineCap = 'round';
    function branch(x, y, X, Y, radius, depth, shade) {
      const dx = X - x, dy = Y - y;
      const mx = x + dx * .5 + dy * (r() - .5) * .19;
      const my = y + dy * .5 + dx * (r() - .5) * .16;
      c.lineWidth = radius;
      c.beginPath(); c.moveTo(x, y); c.lineTo(mx, my); c.lineTo(X, Y); c.stroke();
      if (depth === 0) {
        buds.push([X, Y, shade]);
        return;
      }
      for (let i = -1; i <= 1; i++) {
        const t = i ? .44 + r() * .5 : 1;
        const a = i * (.5 + .55 * r()) + (r() - .5) * .48;
        const u = x + dx * t, v = y + dy * t, s = (.35 + r() * .32);
        const sx = (dx * Math.cos(a) - dy * Math.sin(a)) * s;
        const sy = (dy * Math.cos(a) + dx * Math.sin(a)) * s;
        branch(u, v, u + sx * .85, v + sy * .7 - Math.abs(sx) * .19, Math.max(.43, radius * .57), depth - 1, shade + (r() - .5) * .26);
      }
    }
    const root = column ? 225 + 8*r() : 185 + r() * 43;
    const lean = (r() - .5) * (column ? 9 : 26);
    for (let j = 0; j < 20; j++) {
      const t = j / 20;
      branch(128 + lean * t, 254 - t * 215, 128 + lean * (t + .05), 254 - (t + .05) * 215, (column ? 10 : 7) * (1 - t), 0, .25);
    }
    for (let j = 0; j < 58; j++) {
      const t = j / 58, a = j * 2.4, dir = Math.sin(a);
      const envelope = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2));
      const base = root - t * (root - 49);
      const lobe = .91+.13*Math.cos(a*4+k)+.093*Math.sin(16*t+k+dir*4.2);
      const spread = lobe * (column ? 17 + envelope*39 : 17+envelope*(k%2?54:47));
      const x = 128 + lean * (254 - base) / 215;
      const y = base - (column ? 43 : 29) * (1 - t) - 5 - r() * 18;
      branch(x, base, x + dir * spread * (.66 + .35 * r()), y, (column ? 3.5 : 2.8) * (1 - .63 * t), 4, .39 + .27 * r() + .15 * Math.cos(a));
    }
    // Ramilles du saule : arcs pendants dont les extrémités pendent en mèches.
    if (willow) {
      for (let i = 0; i < 250; i++) {
        const x = 128 + (r() - .5) * 169, y = 60 + r() * 49 + .53 * Math.abs(x - 128);
        const dx = (x - 128) * .14, len = (228 - y) * (.4 + r() * .6);
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx, y + len * .3, x + dx, y + len);
        c.lineWidth = .63; c.stroke();
        const value = .22 + r() * .49;
        for (let t = 0; t < 1; t += .12) buds.push([x + dx * t * (2 - t), y + len * t, value]);
      }
    }
    // Deux masques indépendants. Une branche recouverte reste disponible
    // en hiver et la lumière des feuilles ne se sature pas dans les zones denses.
    const left = size*(k%4), top = size*(k>>2);
    const skeleton = c.getImageData(left,top,size,size).data;
    c.clearRect(0,0,256,256);
    for (const [x, y, v] of buds) {
      const pockets = .115*Math.sin(x*.091 + y*.138) + .11*Math.cos(y*.18-x*.083);
      const val = Math.min(1, Math.max(.07, v + .21 - y * .0016 + pockets));
      c.fillStyle = 'rgba(' + Math.round(255 * val) + ',255,0,0.58)';
      for (let i = 0; i < 4; i++) {
        const a = r() * 6.28, d = r() * 9;
        c.fillRect(x - 1 + Math.cos(a) * d, y - 1 + Math.sin(a) * d, 1.2 + r() * 2.6, 1.6 + r() * 2.1);
      }
    }
    c.restore();
    const cell = c.getImageData(left,top,size,size);
    const pixels = cell.data;
    for (let i=0; i<pixels.length; i+=4) {
      pixels[i] = pixels[i] * pixels[i+3] / 255;
      pixels[i+1] = pixels[i+3];
      pixels[i+2] = skeleton[i+3];
      pixels[i+3] = 255;
    }
    c.putImageData(cell,left,top);
  }
  const tex = new T.CanvasTexture(img);
  tex.anisotropy = 2;
  tex.flipY = false;
  return tex;
}

export function distantTrees(trees, uniforms, low) {
  const geo = new T.InstancedBufferGeometry();
  const plane = new T.PlaneGeometry(1, 1);
  geo.setAttribute('position', plane.attributes.position);
  geo.setIndex(plane.index);
  const attr = (name, n) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(trees.length * n), n);
    geo.setAttribute(name, a); return a;
  };
  const origin = attr('origin', 4), shade = attr('shade', 4), shape = attr('shape', 2);
  trees.forEach(({x, y, z, h, rad, rayonRendu = rad, k, seed, col, willow}, i) => {
    const idx = willow ? 12 : (k === 4 || k === 5) ? 8 : k % 2 * 4;
    origin.setXYZW(i, x, y, z, h * (1.002 + seed*.094));
    shade.setXYZW(i, col.r, col.g, col.b, seed);
    shape.setXY(i, rayonRendu * (idx === 8 ? 2.49 : 3.08), idx + Math.floor(seed * 4));
  });
  const mat = new T.ShaderMaterial({
    uniforms: {...uniforms, crowns: {value: crowns(low ? 128 : 256)}},
    side: T.DoubleSide, fog: true, alphaToCoverage: !low,
    vertexShader: `
      attribute vec4 origin, shade;
      attribute vec2 shape;
      varying vec2 patchUV;
      varying vec4 pigment;
      varying vec3 right;
      varying float rangeFade;
      uniform float limit;
      uniform vec3 observer;
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      void main(){
        vec3 dir = cameraPosition - origin.xyz;
        float d = distance(observer, origin.xyz);
        right = normalize(vec3(dir.z, 0., -dir.x));
        patchUV = vec2(.5 + position.x, .5 - position.y);
        vec3 world = origin.xyz + right * shape.x * position.x;
        world.y += origin.w * (.5 + position.y) - .12;
        vec4 mvPosition = viewMatrix * vec4(world, 1.);
        rangeFade = smoothstep(limit - 32., limit, d);
        gl_Position = rangeFade > 0. ? projectionMatrix * mvPosition : vec4(2.,2.,2.,1.);
        pigment = vec4(shade.rgb, shape.y + shade.w * .9);
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform sampler2D crowns;
      uniform vec3 sunColor, skyLight, sunDir;
      uniform float leafAmount, autumn;
      varying vec2 patchUV;
      varying vec4 pigment;
      varying vec3 right;
      varying float rangeFade;
      #include <common>
      #include <fog_pars_fragment>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        float cell = floor(pigment.a);
        float seed = fract(pigment.a);
        vec2 st = vec2(seed < .45 ? patchUV.x : 1. - patchUV.x, patchUV.y);
        vec2 uv = (vec2(mod(cell,4.),floor(cell*.25)) + clamp(st,.014,.986))*.25;
        vec3 a = texture2D(crowns,uv,-.35).rgb;
        float leaf = smoothstep(.015,.84,leafAmount + .38 * (seed-.45));
        // (arbres nus au loin : une dentelle de branches, pas une masse pleine)
        float bare = a.b * (1.05+.25*(1.-leaf));
        float canopy = a.g * leaf;
        float cover = smoothstep(.085,.67,max(bare,canopy));
        float seuil = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
        if(cover < .08 || seuil < 1. - rangeFade) discard;
        vec3 bark = vec3(.11,.095,.08) * (.72 + seed * .5);
        vec3 fall = mix(vec3(.18,.083,.026),vec3(.31,.22,.07),seed);
        vec3 base = mix(pigment.rgb,fall,autumn);
        float mid = patchUV.x * 2. - 1.;
        float top = 1. - patchUV.y;
        vec3 N = normalize(right * mid * 1.7 + vec3(0.,top*2.-.75,0.) - cross(right,vec3(0.,1.,0.))*.65);
        float lobe = smoothstep(-.4,.95,dot(N,sunDir));
        float detail = (.26+1.07*a.r/max(.32,a.g))*(.45+.73*top);
        detail = mix(.84,detail,leaf);
        vec3 col = mix(bark,base,smoothstep(.02,.62,canopy));
        vec3 lit = skyLight*(.23+.46*top) + sunColor*(.031+.37*lobe)*(.23+.77*top);
        gl_FragColor = vec4(col * lit * detail, cover);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'ramures-lointaines';
  mesh.frustumCulled = false;
  return mesh;
}
