// Éléments ponctuels du lac : jet d'eau, bouée de balisage (les cygnes sont dans fauna.js).
// Positions relevées sur photos (À vérifier sur place) : aucune donnée officielle ne les décrit.
import * as T from 'three';
import {fromPhoto1} from './camera.js';

function fountain(x, z, height) {
  const group = new T.Group();
  group.position.set(x, 0, z);
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {time: {value: 0}},
    vertexShader: /* glsl */`
      varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_vertex>
      void main(){ vUv=uv; vN=normalMatrix*normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: /* glsl */`
      uniform float time; varying vec2 vUv; varying vec3 vN;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){
        #include <logdepthbuf_fragment>
        float streak=.65+.35*h(floor(vec2(vUv.x*40.,vUv.y*30.-time*14.)));
        float edge=pow(max(0.,abs(normalize(vN).z)),.25);
        float a=edge*streak*smoothstep(1.,.85,vUv.y);
        gl_FragColor=vec4(vec3(.95,.96,.97)*1.8,min(1.,a*.6));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  // Colonne centrale qui s'évase en retombant.
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push(new T.Vector2(.3 + .6 * t * t + .15 * Math.sin(t * 3), t * height));
  }
  pts.push(new T.Vector2(0, height * 1.02));
  const jet = new T.Mesh(new T.LatheGeometry(pts, 16), mat);
  group.add(jet);
  const skirt = new T.Mesh(new T.CylinderGeometry(3.2, 4.5, 1.6, 20, 1, true).translate(0, .6, 0), mat);
  group.add(skirt);
  return {group, update(t) { mat.uniforms.time.value = t; }};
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

export function createFeatures(data, water) {
  const group = new T.Group();
  group.name = 'elements';
  // Jet d'eau : visible (panache et ombre) sur l'orthophoto IGN, position confirmée par recoupement de deux photos.
  const jet = fountain(325, 139, 19);
  group.add(jet.group);
  const arc = rainbow(19);
  jet.group.add(arc.mesh);
  // Bouée jaune : à 0,778 de la largeur de la photo n° 1, pied de l'espar à 1,77° sous l'horizon, soit 74 m.
  const b = buoy(...fromPhoto1(.778, 74));
  group.add(b);
  // night : 0 le jour, 1 la nuit. Le jet est coupé la nuit (IMG_5277 : pas de jet devant la Motte) ; sa matière
  // n'est pas éclairée par la scène, si bien qu'allumé il brillait en trait blanc dans l'axe de la Lune.
  function update(dt, t, night = 0, mist = 0, env = null, camera = null) {
    jet.update(t);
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
