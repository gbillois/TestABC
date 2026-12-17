// Éléments ponctuels du lac : jet d'eau, bouée de balisage (les cygnes sont dans fauna.js).
// Positions relevées sur photos (À vérifier sur place) : aucune donnée officielle ne les décrit.
import * as T from 'three';
import {fromPhoto1} from './camera.js';

// Jet d'eau en gouttes (le propriétaire trouvait l'ancienne colonne pleine « ultra moche ») : 2 600 gouttes en vol
// balistique calculé sur la carte graphique — départ à v0 = √(2gH) dans un cône de 2 à 7°, freinées par l'air (le haut
// du jet s'ouvre en panache), poussées par le vent —, petites et nettes en montant, grosses et vaporeuses en retombant ;
// un cœur de jet plus dense au centre ; de l'écume et de la brume au pied, sur l'eau.
function fountain(x, z, height, low) {
  const group = new T.Group();
  group.position.set(x, 0, z);
  const n = low ? 2400 : 5200, seed = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) seed.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
  geo.setAttribute('seed', new T.BufferAttribute(seed, 4));
  const v0 = Math.sqrt(2 * 9.81 * height), vol = 2 * v0 / 9.81;
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {time: {value: 0}, v0: {value: v0}, vol: {value: vol}, echelle: {value: 600}, vent: {value: new T.Vector2()}, lum: {value: new T.Color(1, 1, 1)}},
    vertexShader: /* glsl */`
      attribute vec4 seed; uniform float time, v0, vol, echelle; uniform vec2 vent;
      varying float vA, vT;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){
        float coeur = step(seed.w, .55);                       // 30 % des gouttes : le cœur du jet, presque vertical
        float t = fract(time / vol + seed.x) * vol;
        float ang = mix(radians(.2), radians(1.8), seed.y * seed.y) * (1. - .8 * coeur), az = seed.z * 6.2832;
        float vh = v0 * sin(ang) * (1. + 1.4 * smoothstep(.42, .55, t / vol)), vv = v0 * cos(ang) * (1. - .04 * seed.w);
        vec3 p = vec3(cos(az) * vh * t, vv * t - 4.905 * t * t, sin(az) * vh * t);
        p.xz += vent * t * t * .12;
        vT = t / vol;
        vA = smoothstep(-.3, .6, p.y) * (1. - .55 * smoothstep(.55, 1., vT));
        if (p.y < -.2) vA = 0.;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.5, mix(.07, .42, smoothstep(.3, 1., vT)) * (1. - .4 * coeur) * echelle / -mv.z);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 lum; varying float vA, vT;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        float r = length(gl_PointCoord - .5) * 2.;
        float a = smoothstep(1., .1, r) * vA * mix(.4, .14, vT);
        if (a < .01) discard;
        gl_FragColor = vec4(lum, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const gouttes = new T.Points(geo, mat);
  gouttes.frustumCulled = false;
  gouttes.renderOrder = 4;
  group.add(gouttes);
  // le cœur du jet : une colonne d'eau fine et striée qui monte (le panache de gouttes l'entoure et retombe)
  const coeurMat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: {time: mat.uniforms.time, lum: mat.uniforms.lum},
    vertexShader: `varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){ vUv=uv; vN=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `uniform float time; uniform vec3 lum; varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        #include <logdepthbuf_fragment>
        float stri=.55+.45*h(floor(vec2(vUv.x*24.,vUv.y*60.-time*30.)));
        float bord=pow(abs(normalize(vN).z),.6);
        float a=bord*stri*smoothstep(1.,.7,vUv.y)*.55;
        gl_FragColor=vec4(lum,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const coeurJet = new T.Mesh(new T.CylinderGeometry(.16, .32, height * .92, 12, 1, true).translate(0, height * .46, 0), coeurMat);
  coeurJet.renderOrder = 4;
  group.add(coeurJet);
  // écume au pied : un disque blanc à bord effiloché qui bouillonne
  const ecume = new T.Mesh(new T.CircleGeometry(4.2, 40).rotateX(-Math.PI / 2), new T.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: {time: mat.uniforms.time, lum: mat.uniforms.lum},
    vertexShader: `varying vec2 vP;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `uniform float time; uniform vec3 lum; varying vec2 vP;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        #include <logdepthbuf_fragment>
        float r=length(vP)/4.2, b=n(vP*2.2+time*1.3)*.6+n(vP*5.-time*2.)*.4;
        float a=smoothstep(1.,.35,r+b*.35)*(.5+.5*b)*.75;
        gl_FragColor=vec4(lum,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  ecume.position.y = .04;
  group.add(ecume);
  return {group, update(t, env, camera, renderer, wind) {
    mat.uniforms.time.value = t;
    if (camera && renderer) mat.uniforms.echelle.value = renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360));
    if (env) mat.uniforms.lum.value.copy(env.skyLight).multiplyScalar(1.6).add(env.sunColor.clone().multiplyScalar(.35));
    if (wind) mat.uniforms.vent.value.copy(wind);
  }};
}

// Arc-en-ciel dans les gouttelettes du jet (demande du propriétaire, d'après sa photo) : l'arc primaire est à 40,6° (violet)
// – 42,3° (rouge) du point opposé au Soleil. Une enveloppe autour du panache (cylindre de 9 m, vue de l'intérieur) calcule
// pour chaque pixel l'angle entre le regard et la direction opposée au Soleil, et n'éclaire que la bande de l'arc, là où
// il y a des gouttes (plus dense dans le rideau qui retombe, de 1 à 7 m de l'axe), Soleil plus bas que 42°, assez fort et
// dans le dos ; plus vif de près, à moins de 150 m.
function rainbow(height) {
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.BackSide,
    uniforms: {sunDir: {value: new T.Vector3(0, 1, 0)}, force: {value: 0}, haut: {value: height}, axe: {value: new T.Vector3()}},
    vertexShader: /* glsl */`
      varying vec3 vW, vL;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){ vL=position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 sunDir, axe; uniform float force, haut; varying vec3 vW, vL;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      vec3 spectre(float t){ // 0 violet -> 1 rouge
        return clamp(vec3(abs(t*6.-4.)-1., 2.-abs(t*6.-2.), 2.-abs(t*6.-4.)).bgr*vec3(1.,1.,1.),0.,1.);
      }
      void main(){
        #include <logdepthbuf_fragment>
        vec3 d=normalize(vW-cameraPosition);
        float a=degrees(acos(clamp(dot(d,-sunDir),-1.,1.)));
        float t=(a-40.4)/2.1;
        float bande=smoothstep(0.,.18,t)*smoothstep(1.,.82,t);
        // gouttes : là où le regard passe au plus près de l'axe du jet (rideau de 1 à 7 m de l'axe, du pied aux trois quarts
        // de la hauteur)
        vec2 o=cameraPosition.xz-axe.xz, dh=d.xz; float l2=max(dot(dh,dh),1e-5);
        float tc=max(0.,-dot(o,dh)/l2);
        float r=length(o+dh*tc), y=cameraPosition.y+d.y*tc-axe.y;
        float gouttes=smoothstep(6.,2.5,r)*smoothstep(haut*.6,haut*.25,y)*smoothstep(-.2,.8,y);
        vec3 c=spectre(clamp(t,0.,1.));
        gl_FragColor=vec4(c*bande*gouttes*force*.45,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new T.Mesh(new T.CylinderGeometry(9, 9, height, 32, 1, true).translate(0, height / 2, 0), mat);
  m.frustumCulled = false;
  m.renderOrder = 5;
  return {mesh: m, mat};
}

function buoy(x, z) {
  const g = new T.Group();
  g.position.set(x, 0, z);
  const yellow = new T.MeshStandardMaterial({color: 0xfff27a, emissive: 0x3a3510, roughness: .45});
  // Espar jaune : ~0,65 m hors de l'eau, 0,15 m de large (photo n° 1).
  const body = new T.Mesh(new T.CylinderGeometry(.07, .09, 1.1, 10).translate(0, .2, 0), yellow);
  g.add(body);
  return g;
}

export function createFeatures(data, water, {low} = {}) {
  const group = new T.Group();
  group.name = 'elements';
  // Jet d'eau : visible (panache et ombre) sur l'orthophoto IGN, position confirmée par recoupement de deux photos.
  const jet = fountain(325, 139, 19, low);
  group.add(jet.group);
  const arc = rainbow(19), vent = new T.Vector2();
  jet.group.add(arc.mesh);
  // Bouée jaune : à 0,778 de la largeur de la photo n° 1, pied de l'espar à 1,77° sous l'horizon, soit 74 m.
  const b = buoy(...fromPhoto1(.778, 74));
  group.add(b);
  // night : 0 le jour, 1 la nuit. Le jet est coupé la nuit (IMG_5277 : pas de jet devant la Motte) ; sa matière
  // n'est pas éclairée par la scène, si bien qu'allumé il brillait en trait blanc dans l'axe de la Lune.
  function update(dt, t, night = 0, mist = 0, env = null, camera = null, renderer = null) {
    jet.update(t, env, camera, renderer, water.state?.dir ? vent.set(water.state.dir.x, water.state.dir.y).multiplyScalar(Math.min(6, water.state.U ?? 2)) : null);
    if (env) {
      arc.mat.uniforms.sunDir.value.copy(env.sunDir);
      const soleil = Math.min(1, env.sunColor.r / 2.2), bas = 1 - T.MathUtils.smoothstep(env.sunDir.y, .45, .67);
      jet.group.getWorldPosition(arc.mat.uniforms.axe.value);
      const pres = camera ? T.MathUtils.smoothstep(camera.position.distanceTo(jet.group.position), 220, 60) : 1;
      arc.mat.uniforms.force.value = soleil * bas * (.35 + .65 * pres) * (1 - night);
      arc.mesh.visible = arc.mat.uniforms.force.value > .01;
    }
    jet.group.visible = night < .3 && !mist;
    b.position.y = water.heightAt(b.position.x, b.position.z) - .05;
  }
  return {group, update};
}
