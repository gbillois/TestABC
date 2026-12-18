// Une seule texture pour les arbres distants. On projette les charpentières
// et les rameaux qui viennent de pousser dans trees.js, avant de les libérer.
// Six directions + leurs miroirs, et une vue de dessus par espèce pour le vol.
// R = clarté prémultipliée, G = feuillage, B = bois, A = ramilles fines.
import * as T from 'three';

const ANGLES = 6, CASES = ANGLES + 1, COLS = 8;
const LARGEUR = 2.12, HAUTEUR = 1.12, BASE = .035;
// Le même mouvement à grande échelle pour la silhouette, les branches,
// le reflet et les ombres. Le pied reste fixe même par forte rafale.
export const ventCimes = /* glsl */ `
  uniform float time, wind;
  uniform vec2 brise;
  vec3 balancement(vec2 pied, float hauteur, float graine) {
    float ph = graine * 6.283;
    float front = sin(dot(pied,brise)*.083 - time*.55);
    float rafale = smoothstep(.1,.94,front) * smoothstep(.6,1.9,wind);
    float onde = sin(time*.7 + ph)*.6 + sin(time*1.3 + ph*2.)*.4;
    float angle = (.0038*onde + .0021 + (.0042+.002*onde)*rafale)*wind;
    return vec3(brise.x,0.,brise.y)*max(hauteur,0.)*angle;
  }
`;
export function atlasArbres(n, low) {
  const size = low ? 112 : 208, rows = Math.ceil(n*CASES/COLS);
  const W = COLS*size, H = rows*size, pixels = new Uint8Array(W*H*4);
  const relief = new Float32Array(size*size);
  const tex = new T.DataTexture(pixels, W, H);
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;

  function ajouter(k, {axes, sprays}, hauteur, rayon) {
    for (let a = 0; a <= ANGLES; ++a) {
      const haut = a === ANGLES, id = k*CASES+a;
      const cos = haut ? 1 : Math.cos(a*Math.PI/ANGLES), sin = haut ? 0 : Math.sin(a*Math.PI/ANGLES);
      const sx = size/(rayon*LARGEUR), sy = haut ? sx : size/(hauteur*HAUTEUR);
      const dx = size*.5, dy = haut ? dx : hauteur*(HAUTEUR-BASE)*sy;
      const pos = (id%COLS*size + Math.floor(id/COLS)*size*W)*4;
      const X = p => (cos*p.x + sin*p.z)*sx;
      const Y = p => (haut ? p.z : -p.y)*sy;
      const Z = p => haut ? p.y/hauteur : (cos*p.z - sin*p.x)/rayon;
      relief.fill(0);
      // Bord antialiasé. L'opacité d'un rameau qui fait moins d'un pixel
      // reste proportionnelle à son épaisseur, même en hiver.
      function trait(x, y, u, v, r, canal) {
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(u), Math.abs(v))));
        const ax = u/steps, ay = v/steps;
        for(let i=0; i<=steps; ++i, x+=ax, y+=ay) {
          const left = Math.max(1,Math.floor(x-r)), right = Math.min(size-2,Math.floor(x+r));
          const bottom = Math.min(size-2,Math.floor(y+r));
          for (let j=Math.max(1, Math.floor(y-r)); j<=bottom; j++) {
            for(let t=left; t<=right; t++) {
              const p = pos + (j*W+t)*4 + canal;
              const d = (t+.5-x)**2 + (j+.5-y)**2;
              const val = Math.min(r*2, 1, r+.5-Math.sqrt(d));
              if (val*255 > pixels[p]) pixels[p] = val*255;
            }
          }
        }
      }
      for(const {pts, radii, ord} of axes) {
        let x = X(pts[0]), y = Y(pts[0]);
        for(let j=1; j<pts.length; ++j) {
          const u = X(pts[j]), v = Y(pts[j]);
          const r = Math.max(.24, .5*(radii[j]+radii[j-1])*sx);
          trait(dx+x, dy+y, u-x, v-y, r, ord>2 ? 3 : 2);
          x = u; y = v;
        }
      }

      // Mêmes positions, mêmes éclaircies d'une projection à l'autre.
      let seed = 8093 + k*751;
      const hasard = () => (seed = seed*16807%2147483647)/2147483647;
      const densite = Math.min(1, sx*sy/200);
      const nombre = Math.max(12, Math.round(54*densite));
      for(const {b, ax, side, L} of sprays) {
        const x = dx+X(b), y = dy+Y(b), u = X(ax)*L, v = Y(ax)*L;
        const w = X(side)*L, h = Y(side)*L;
        const z = Z(b), dz = Z(ax)*L, dw = Z(side)*L;
        trait(x, y, u*.94, v*.94, .18, 3);
        const lumiere = .12+.45*hasard() + .2*b.y/hauteur + .14*Math.sin(b.x*2.7 + b.z*3.1);
        for(let m=0; m<nombre; ++m) {
          const t = .1+.9*hasard(), f = (hasard()-.5)*(1.12-2*(t-.46)**2);
          const ix = Math.floor(x+t*u+f*w), iy = Math.floor(y+t*v+f*h);
          const clair = Math.max(0, Math.min(1, lumiere + .46*(hasard()-.5)));
          if (ix<2 || ix>=size-3 || iy<2 || iy>=size-3) continue;
          const p = pos+(iy*W+ix)*4;
          // Deux à quatre texels pour la nervure et le limbe.
          const largeur = m%3 === 0 ? 2 : 1;
          // La vue opposée réutilise la même case en miroir. Les feuilles
          // externes des deux côtés reçoivent davantage de lumière.
          const profondeur = Math.abs(z+t*dz+f*dw);
          for(let l=0; l<largeur; l++) for(let j=0; j<2; j++) {
            const q = p+4*(l*W+j);
            const r = (iy+l)*size+ix+j;
            relief[r] = Math.max(relief[r],profondeur);
            pixels[q] = pixels[q]*.38 + clair*158;
            pixels[q+1] = pixels[q+1]*.38 + 158;
          }
        }
      }
      // Relief à l'échelle d'un bouquet, avant la génération des mipmaps.
      // Un lobe en saillie éclaire son sommet et ombre ce qui est dessous.
      // Aucune lecture de texture supplémentaire pour les milliers de cimes.
      const pas = Math.round(size*.039);
      for (let j=2; j<size-1; j++) for(let i=2; i<size-1; i++) {
        const p = pos+(j*W+i)*4;
        if (!pixels[p+1]) continue;
        const r = j*size+i, toit = Math.max(0,j-pas)*size+i;
        const dessus = (relief[toit-2]+relief[toit]+relief[toit+1])*.333;
        const bord = .65*relief[r]+.175*(relief[r-1]+relief[r+1]);
        const valeur = (.45*bord-.16)+.37*(bord-dessus);
        pixels[p] = Math.round(Math.max(0,Math.min(pixels[p+1], pixels[p]+valeur*pixels[p+1])));
      }
    }
  }
  return {ajouter, tex, rows};
}

export function distantTrees(trees, uniforms, atlas, species) {
  const geo = new T.InstancedBufferGeometry();
  // La seconde face n'apparaît qu'à partir d'une vue plongeante. Au
  // zénith, les arbres restent visibles et les cimes occupent le bon sol.
  geo.setAttribute('position', new T.Float32BufferAttribute([
    -.5,.5,0, .5,.5,0, -.5,-.5,0, .5,-.5,0,
    -.5,.5,1, .5,.5,1, -.5,-.5,1, .5,-.5,1,
  ], 3));
  geo.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]);
  const attr = (name, n) => {
    const a = new T.InstancedBufferAttribute(new Float32Array(trees.length * n), n);
    geo.setAttribute(name, a); return a;
  };
  const origin = attr('origin', 4), shade = attr('shade', 4), shape = attr('shape', 4);
  const fall = new T.InstancedBufferAttribute(new Uint8Array(trees.length*3),3,true);
  geo.setAttribute('iFall',fall);
  trees.forEach(({x, y, z, h, k, seed, col, sx, rot, automne}, i) => {
    fall.setXYZ(i,automne.r,automne.g,automne.b);
    origin.setXYZW(i, x, y, z, h);
    shade.setXYZW(i, col.r, col.g, col.b, seed);
    shape.setXYZW(i, sx*species[k].rayonBas(Infinity)*LARGEUR, k*CASES, rot, species[k].sp.fleurs ?? -1);
  });
  const mat = new T.ShaderMaterial({
    uniforms: {...uniforms, crowns: {value: atlas.tex}},
    defines: {ANGLES: ANGLES+'.0', ROWS: atlas.rows+'.0', COLS: COLS+'.0', HAUTEUR: HAUTEUR.toFixed(3), BASE: BASE.toFixed(3)},
    side: T.DoubleSide, fog: true, alphaToCoverage: true,
    vertexShader: `
      ${ventCimes}
      attribute vec3 iFall;
      attribute vec4 origin, shade;
      attribute vec4 shape;
      varying vec2 patchUV;
      varying vec3 vFall;
      varying float fleurs;
      varying vec4 pigment, masques;
      varying vec3 right;
      varying vec3 fondu;
      uniform float limit;
      uniform vec3 observer;
      #include <common>
      #include <fog_pars_vertex>
      #include <logdepthbuf_pars_vertex>
      vec2 proj(float a) {
        float col = mod(a, ANGLES) + shape.y;
        vec2 st = vec2(.5+position.x*(a>=ANGLES ? -1. : 1.),.5-position.y);
        return (vec2(mod(col,COLS),floor(col/COLS)) + clamp(st,.005,.995))/vec2(COLS,ROWS);
      }
      void main(){
        vec3 dir = cameraPosition - origin.xyz;
        float d = distance(observer, origin.xyz);
        bool haut = position.z > .5;
        float angle = smoothstep(.49,.93,dir.y/max(.01,length(dir)));
        float relais = smoothstep(limit - 32., limit, d);
        fondu = vec3(haut ? angle : 1.-angle, relais, 0.);
        if (fondu.x * relais < .001) { gl_Position = vec4(2.,2.,2.,1.); return; }
        right = normalize(vec3(dir.z, 0., -dir.x) + vec3(.00001,0.,0.));
        vec3 world;
        float fraction;
        if (haut) {
          float c = cos(shape.z), s = sin(shape.z);
          vec2 offset = mat2(c,s,-s,c)*position.xy * shape.x;
          world = origin.xyz + vec3(offset.x,origin.w*.68,offset.y);
          float cell = shape.y + ANGLES;
          vec2 uv = (vec2(mod(cell,COLS),floor(cell/COLS)) + .5 + position.xy*.99)/vec2(COLS,ROWS);
          masques = vec4(uv, uv);
          fraction = 0.;
        } else {
          world = origin.xyz + right * shape.x * position.x;
          world.y += origin.w * (HAUTEUR*(.5+position.y)-BASE);
          float az = mod((atan(right.z, right.x)-shape.z) * ANGLES / PI, 2.*ANGLES);
          fraction = smoothstep(.2,.8,fract(az));
          masques = vec4(proj(floor(az)), proj(mod(floor(az)+1.,2.*ANGLES)));
        }
        world += balancement(origin.xz,world.y-origin.y,shade.w);
        patchUV = vec2(.5 + position.x, haut ? .28 : .5 - position.y);
        vFall = iFall;
        pigment = shade;
        fleurs = shape.w;
        fondu.z = fraction;
        vec4 mvPosition = viewMatrix * vec4(world, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <logdepthbuf_vertex>
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform sampler2D crowns;
      uniform vec3 sunColor, skyLight, sunDir;
      uniform float leafAmount, autumn, snowCover;
      uniform vec4 saison;
      varying vec2 patchUV;
      varying vec3 vFall;
      varying float fleurs;
      varying vec4 pigment, masques;
      varying vec3 right, fondu;
      #include <common>
      #include <fog_pars_fragment>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        vec4 a = mix(texture2D(crowns,masques.xy,-.25), texture2D(crowns,masques.zw,-.25), fondu.z);
        float seed = pigment.a;
        // À mi-saison une partie des bouquets a perdu ses feuilles.
        // Conserver l'opacité des bouquets restants, comme sur le modèle 3D.
        float masse = 1.-pow(clamp((1.-leafAmount)/.98,0.,1.),2.9);
        float local = a.r/max(.1,a.g);
        float phase = clamp(.45+1.23*(local-.52)+.12*(seed-.5),.11,.89);
        float leaf = smoothstep(phase-.11,phase+.11,masse);
        float bare = max(a.b*1.12, a.a*.87);
        float canopy = a.g*leaf;
        // La couverture suit le masque du houppier. Pas de points fixes
        // à l'écran qui vibreraient avec les changements de résolution.
        float taux = smoothstep(.01,.74,fondu.y);
        float cover = smoothstep(mix(.84,.065,taux),mix(1.05,.74,taux),max(bare,canopy));
        cover *= smoothstep(.0,.19,fondu.y) * smoothstep(.0,.78,fondu.x);
        if(cover < .08) discard;
        vec3 bark = vec3(.168,.154,.135) * (.8 + seed * .4);
        float turnA = min(1.,autumn*(.72+.34*fract(seed*7.3)));
        vec3 base = mix(pigment.rgb,vFall,turnA);
        base = mix(base, base * vec3(1.08,1.28,.68)+vec3(.01,.02,0.), saison.x*(1.-turnA));
        base = mix(base,vec3(.92,.84,.86),saison.x * step(fract(seed*5.17),fleurs) * .32);
        float mid = patchUV.x * 2. - 1.;
        float top = 1. - patchUV.y;
        vec3 face = cross(right,vec3(0.,1.,0.));
        vec3 N = normalize(right*mid*1.48 + vec3(0.,top*2.-.94+.55*(local-.5),0.) + face*.78);
        float lobe = smoothstep(-.4,.95,dot(N,sunDir));
        float detail = (.28+1.02*local)*(.52+.61*top);
        float feuilles = smoothstep(.02,.62,canopy);
        detail = mix(1.05,detail,feuilles);
        vec3 col = mix(bark,base,feuilles);
        col = mix(col,vec3(.79,.83,.9),snowCover*smoothstep(.0,.64,N.y));
        float transmission = pow(max(0.,dot(-face,sunDir)),3.)*.085*feuilles;
        vec3 lit = skyLight*(.23+.46*top) + sunColor*(.041+.35*lobe+transmission)*(.23+.77*top);
        lit += (1.-feuilles) * (.046*sunColor + .12*skyLight);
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
