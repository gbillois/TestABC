// Éléments ponctuels du lac : jet d'eau, bouée de balisage, cygnes.
// Positions relevées sur photos (À vérifier sur place) : aucune donnée officielle ne les décrit.
import * as T from 'three';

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
        float edge=pow(max(0.,abs(normalize(vN).z)),.6);
        float a=edge*streak*smoothstep(1.,.75,vUv.y)*(.55+.45*vUv.y);
        gl_FragColor=vec4(vec3(.93,.95,.97)*1.6,a*.85);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  // Colonne centrale qui s'évase en retombant.
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    pts.push(new T.Vector2(.35 + 1.6 * t * t + .4 * Math.sin(t * 3), t * height));
  }
  pts.push(new T.Vector2(0, height * 1.02));
  const jet = new T.Mesh(new T.LatheGeometry(pts, 16), mat);
  group.add(jet);
  const skirt = new T.Mesh(new T.CylinderGeometry(3.2, 4.5, 1.6, 20, 1, true).translate(0, .6, 0), mat);
  group.add(skirt);
  return {group, update(t) { mat.uniforms.time.value = t; }};
}

function buoy(x, z) {
  const g = new T.Group();
  g.position.set(x, 0, z);
  const yellow = new T.MeshStandardMaterial({color: 0xf2c800, roughness: .55});
  const body = new T.Mesh(new T.CylinderGeometry(.13, .2, 1.2, 12).translate(0, .35, 0), yellow);
  g.add(body);
  return g;
}

function swanGeometry() {
  const body = new T.SphereGeometry(1, 12, 8).scale(.45, .22, .2).translate(0, .14, 0);
  const tail = new T.ConeGeometry(.12, .3, 8).rotateZ(Math.PI / 2 + .5).translate(-.48, .24, 0);
  const neck = new T.TubeGeometry(new T.CatmullRomCurve3([
    new T.Vector3(.3, .2, 0), new T.Vector3(.42, .45, 0), new T.Vector3(.4, .68, 0), new T.Vector3(.46, .78, 0)]), 8, .045, 6);
  const head = new T.SphereGeometry(.07, 8, 6).scale(1.4, 1, 1).translate(.52, .78, 0);
  const parts = [body, tail, neck, head].map(g => g.toNonIndexed());
  const pos = [];
  for (const p of parts) pos.push(...p.attributes.position.array);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

export function createFeatures(data, water) {
  const group = new T.Group();
  group.name = 'elements';
  // Jet d'eau : visible (panache et ombre) sur l'orthophoto IGN, position confirmée par recoupement de deux photos.
  const jet = fountain(325, 139, 18);
  group.add(jet.group);
  // Bouée jaune : à ~65 m de la rive ouest, relevée sur la photo de référence n° 1.
  const b = buoy(-649, -229);
  group.add(b);
  // Cygnes tuberculés (espèce nicheuse citée par la fiche ZNIEFF) : un groupe qui dérive lentement.
  const swanMat = new T.MeshStandardMaterial({color: 0xf4f4f0, roughness: .8});
  const n = 14;
  const swans = new T.InstancedMesh(swanGeometry(), swanMat, n);
  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const birds = Array.from({length: n}, (_, i) => ({
    x: -340 + rnd() * 60, z: -230 + i * 6 + rnd() * 5, a: rnd() * 6.28, v: .05 + .1 * rnd(), phase: rnd() * 10,
  }));
  group.add(swans);
  const m = new T.Matrix4(), q = new T.Quaternion(), p = new T.Vector3(), s = new T.Vector3(1, 1, 1), up = new T.Vector3(0, 1, 0);
  function update(dt, t) {
    jet.update(t);
    b.position.y = water.heightAt(b.position.x, b.position.z) - .05;
    birds.forEach((w, i) => {
      w.a += Math.sin(t * .05 + w.phase) * dt * .15;
      const nx = w.x + Math.cos(w.a) * w.v * dt, nz = w.z + Math.sin(w.a) * w.v * dt;
      if (data.heightAt(nx, nz) < -.4) { w.x = nx; w.z = nz; } else w.a += Math.PI * .5;
      q.setFromAxisAngle(up, -w.a);
      p.set(w.x, water.heightAt(w.x, w.z) - .05, w.z);
      swans.setMatrixAt(i, m.compose(p, q, s));
    });
    swans.instanceMatrix.needsUpdate = true;
  }
  return {group, update};
}
