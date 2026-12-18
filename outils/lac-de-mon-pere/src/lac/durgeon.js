// Le Durgeon et le barrage du déversoir (photos du propriétaire) :
//  - la rivière : surfaces d'eau le long des berges IGN (BD TOPO), bordé d'arbres ;
//    des nénuphars en nappes sur les eaux lentes (feuilles rondes vert jaune, quelques fleurs blanches) ;
//  - le barrage : passerelle de béton (1,4 m) sur piles, garde-corps galvanisés à treillis, deux clapets basculants
//    verts manœuvrés par des vérins, une lame d'eau blanche qui tombe à l'aval.
import * as T from 'three';
import {biefs, barrage} from './hydrologie.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const seeded = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296;

export function createDurgeon(data, {low} = {}) {
  const group = new T.Group();
  group.name = 'durgeon';
  const h = (x, z) => data.heightAt(x, z);
  const rnd = seeded(31);
  const anim = [];
  const lake = data.meta.lake.outline;
  const inLake = (x, z) => {
    let c = false;
    for (let i = 0, j = lake.length - 1; i < lake.length; j = i++) {
      const [xi, zi] = lake[i], [xj, zj] = lake[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c;
    }
    return c;
  };

  // ---------------------------------------------------------------- l'eau de la rivière
  const eau = new T.MeshStandardMaterial({color: 0x253d35, roughness: .18, metalness: .04, envMapIntensity: .46});
  const temps = {value: 0};
  anim.push(t => { temps.value=t; });
  // Rides en coordonnées monde. Le courant crée des reflets étirés et
  // une frange d'écume au pied des deux clapets, côté aval seulement.
  eau.onBeforeCompile = shader => {
    shader.uniforms.tempsBief = temps;
    shader.uniforms.seuil = {value:new T.Vector4(barrage.cx,barrage.cz,Math.cos(barrage.angle),Math.sin(barrage.angle))};
    shader.vertexShader = 'varying vec3 vBief;\n'+shader.vertexShader.replace('#include <project_vertex>', `
      #include <project_vertex>
      vBief = (modelMatrix * vec4(transformed,1.)).xyz;`);
    shader.fragmentShader = 'varying vec3 vBief; uniform float tempsBief; uniform vec4 seuil;\n'+
      shader.fragmentShader.replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      vec2 b = vBief.xz - seuil.xy;
      float u = dot(b,seuil.zw), v = dot(b,vec2(-seuil.w,seuil.z));
      float t = tempsBief;
      float a = sin(15.7*v + 3.8*u - t*3.1 + 1.65*sin(4.*u+.6*t));
      float c = cos(28.6*v - 10.1*u + 1.7*t + 1.8*sin(12.*v-2.2*t));
      float d = sin(42.*v + 22.*u - 3.5*t + 2.4*a);
      float detail = 1.-smoothstep(20.,100.,distance(cameraPosition,vBief));
      float remous = (1.-smoothstep(10.3,12.4,abs(u+1.8)))*
        smoothstep(1.02,1.35,v)*(1.-smoothstep(1.5,4.7,v+.18*a+.2*c+.4*sin(2.5*u+t)));
      float amplitude = (.35+.65*detail)*(.026 + remous*.10);
      normal = normalize(normal + mat3(viewMatrix)*vec3(a+.56*c,0.,c+.74*d)*amplitude);
      float ecume = remous*smoothstep(-1.3,1.45,a+c+d+1.4*remous);
      diffuseColor.rgb = mix(diffuseColor.rgb * (1.+.055*a),vec3(.69,.78,.74),ecume);
      roughnessFactor = mix(roughnessFactor,.67,ecume);
    `);
  };
  // Les contours officiels entourent aussi le lit sous les arbres, où le
  // LiDAR ne voit pas toujours l'eau. Un seul plan par bief, sans tronçon
  // tronqué dès qu'un pixel de relief remonte.
  for (const {points,niveau} of biefs) {
    const shape = new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
    const geo = new T.ShapeGeometry(shape).rotateX(-Math.PI/2);
    const pos = geo.attributes.position;
    for(let i=0;i<pos.count;i++) pos.setY(i,niveau(pos.getX(i),pos.getZ(i)));
    geo.computeVertexNormals();
    const m = new T.Mesh(geo,eau);
    m.name='durgeon-bief';
    m.receiveShadow=true;
    group.add(m);
  }
  eau.userData.gloss = .9;
  const lilies = [];
  for (const r of data.meta.rivers) {
    if (!/urgeon/.test(r.name || '') || r.line.length < 2) continue;
    // points rééchantillonnés tous les 2 m ; on garde les tronçons dont le lit est bas (moins de 30 cm au-dessus du lac)
    const pts = [];
    for (let i = 0; i < r.line.length - 1; i++) {
      const [ax, az] = r.line[i], [bx, bz] = r.line[i + 1], L = Math.hypot(bx - ax, bz - az);
      for (let d = 0; d < L; d += 2) pts.push([ax + (bx - ax) * d / L, az + (bz - az) * d / L]);
    }
    let run = [];
    const flush = () => {
      if (run.length > 3) ribbon(run);
      run = [];
    };
    for (const [x, z] of pts) {
      if (x > -726 && x < 1130 && z > -642 && z < 382) {
        flush();
        const y=data.niveauRiviere(x,z);
        if (y!=null && h(x,z)<y-.19 && Math.sin(x*.05 + z*.07)>.6 && rnd()<.18) {
          lilies.push([x,y+.016,z,rnd()*6.28,.16+.14*rnd(),rnd()<.08]);
        }
      } else if (h(x, z) < .3 && !inLake(x, z)) run.push([x, z]); else flush();
    }
    flush();
  }
  function ribbon(run) {
    const w = 3.4, pos = [], idx = [];
    run.forEach(([x, z], i) => {
      const [px, pz] = run[Math.max(0, i - 1)], [nx, nz] = run[Math.min(run.length - 1, i + 1)];
      let tx = nx - px, tz = nz - pz; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
      // surface : le niveau le plus bas des deux berges proches, un peu sous la berge (le lit du LiDAR est l'eau)
      const y = Math.min(h(x, z), 0) + .04;
      pos.push(x - tz * w, y, z + tx * w, x + tz * w, y, z - tx * w);
      if (i) idx.push(2 * i - 2, 2 * i, 2 * i - 1, 2 * i - 1, 2 * i, 2 * i + 1);
      // nénuphars : en nappes sur un tronçon sur trois
      if (i % 3 === 0 && Math.sin(x * .05 + z * .07) > .1) for (let k = 0; k < (low ? 3 : 7); k++) {
        const s = (rnd() - .5) * 2 * w * .9, a = rnd() * 6.28;
        lilies.push([x - tz * s + (rnd() - .5) * 2, y + .015, z + tx * s + (rnd() - .5) * 2, a, .16 + .14 * rnd(), rnd() < .08]);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new T.Mesh(g, eau); m.name = 'riviere'; m.receiveShadow = true;
    group.add(m);
  }
  if (lilies.length) {
    // feuille ronde échancrée (une part de disque manque), vert jaune
    const leaf = new T.CircleGeometry(1, 16, .3, Math.PI * 2 - .3); leaf.rotateX(-Math.PI / 2);
    const im = new T.InstancedMesh(leaf, new T.MeshStandardMaterial({color: 0x8a9a3a, roughness: .55, side: T.DoubleSide}), lilies.length);
    const fl = new T.InstancedMesh(new T.SphereGeometry(.06, 8, 6), new T.MeshStandardMaterial({color: 0xf4f2ea, roughness: .5}), lilies.length);
    const m = new T.Matrix4(), q = new T.Quaternion(), c = new T.Color();
    let nf = 0;
    lilies.forEach(([x, y, z, a, s, fleur], i) => {
      im.setMatrixAt(i, m.compose(V(x, y, z), q.setFromAxisAngle(V(0, 1, 0), a), V(s, 1, s)));
      im.setColorAt(i, c.setHSL(.2 + .05 * rnd(), .45, .3 + .12 * rnd()));
      if (fleur) fl.setMatrixAt(nf++, m.makeTranslation(x, y + .04, z));
    });
    fl.count = nf;
    group.add(im, fl);
  }

  // ---------------------------------------------------------------- le barrage du déversoir
  {
    const {cx,cz,angle,tablier:haut,amont,aval} = barrage;
    const L=32;
    const beton = new T.MeshStandardMaterial({color: 0x9c9a92, roughness: .85});
    const galva = new T.MeshStandardMaterial({color: 0xb5babd, roughness: .45, metalness: .7});
    const vert = new T.MeshStandardMaterial({color: 0x2f8a6e, roughness: .5, metalness: .2});
    const g = new T.Group();
    const yd = haut - .125;
    const tablier = new T.Mesh(new T.BoxGeometry(L, .25, 1.5), beton); tablier.position.y = yd; g.add(tablier);
    // piles et culées
    for (const u of [-14.25,-1.8,10.65]) {
      const p = new T.Mesh(new T.BoxGeometry(.76,2.7,4.75),beton);
      p.position.set(u,yd-1.47,.14); g.add(p);
    }
    for (const [u,l] of [[-15.15,1.7],[13.25,5.5]]) {
      const c = new T.Mesh(new T.BoxGeometry(l,2.42,1.75),beton);
      c.position.set(u,yd-1.34,0); g.add(c);
    }
    // garde-corps : poteaux, main courante, treillis (plan semi-transparent quadrillé)
    for (const s of [-.72, .72]) {
      for (let u = -L / 2; u <= L / 2; u += 1.6) { const p = new T.Mesh(new T.CylinderGeometry(.03, .03, 1.1, 6), galva); p.position.set(u, yd + .65, s); g.add(p); }
      const main = new T.Mesh(new T.CylinderGeometry(.03, .03, L, 6), galva); main.rotation.z = Math.PI / 2; main.position.set(0, yd + 1.2, s); g.add(main);
      const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64;
      const c2 = cv.getContext('2d'); c2.strokeStyle = '#c8cccf'; c2.lineWidth = 3; c2.strokeRect(0, 0, 64, 64);
      const tex = new T.CanvasTexture(cv); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(L / .15, 1 / .15);
      const grille = new T.Mesh(new T.PlaneGeometry(L, 1), new T.MeshStandardMaterial({map: tex, transparent: true, alphaTest: .3, side: T.DoubleSide, metalness: .6, roughness: .4}));
      tex.colorSpace = T.SRGBColorSpace;
      grille.position.set(0, yd + .65, s); g.add(grille);
    }
    // deux clapets verts (vannes basculantes) entre les piles, et leurs vérins obliques
    const acier = new T.MeshStandardMaterial({color:0x366b56,roughness:.43,metalness:.55});
    const mousse = new T.MeshStandardMaterial({color:0xd9e8e4,roughness:.34,side:T.DoubleSide});
    for (const u of [-8.025,4.425]) {
      const largeur=11.76;
      const cl = new T.Mesh(new T.BoxGeometry(largeur,.14,1.65),vert);
      cl.position.set(u,amont-.26,.38); cl.rotation.x=-.52; g.add(cl);
      for (const e of [-1,1]) {
        const verin = new T.Mesh(new T.CylinderGeometry(.09,.09,1.23,10),acier);
        verin.position.set(u + e*5.2,amont+.16,1.36); verin.rotation.x=-.77; g.add(verin);
      }
      // Le rideau d'eau rejoint le plan d'aval. Le haut reste fixé au
      // déversoir, les filets du bas varient sans découvrir le lit.
      const lame = new T.PlaneGeometry(largeur,1,low?36:78,5);
      const pos=lame.attributes.position, uv=lame.attributes.uv;
      for(let i=0;i<pos.count;i++) {
        const q=1-uv.getY(i), x=pos.getX(i);
        pos.setY(i,amont+.15-(amont+.22-aval)*q*q);
        pos.setZ(i,1.04+q*(.43+.06*Math.sin(13*x)+.06*Math.sin(21*x)));
      }
      lame.computeVertexNormals();
      const nappe=new T.Mesh(lame,mousse);
      nappe.position.x=u; g.add(nappe);
    }
    g.position.set(cx,0,cz);
    g.rotation.y = -angle;
    g.traverse(o => { if (o.isMesh) { o.castShadow = o.material!==mousse; o.receiveShadow = true; } });
    data.ponts.push((x,z) => (Math.abs(x-cx)<17 && Math.abs(z-cz)<9 &&
      Math.abs(barrage.u(x,z))<=L/2 && Math.abs(barrage.v(x,z))<=.53) ? haut : null);
    g.name = 'barrage';
    group.add(g);
  }
  let t = 0;
  return {group, update(dt) { t += dt; for (const f of anim) f(t); }};
}
