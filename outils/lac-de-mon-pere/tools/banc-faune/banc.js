// Banc d'essai de la faune : les oiseaux de près, sur une eau miroir, éclairés comme dans le jeu.
// ?cam=x,y,z,tx,ty,tz  ?fov=  ?pose=lacet,plongée,queue  ?loin=1 (modèles de loin)  ?sun=azimut,hauteur (degrés)
import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {mallard, swan, moorhen, heronStanding, heronFlying, kiteFlying, smallFlyer, crowStanding} from '../../src/lac/fauna/especes.js';
import {birdMaterial, wakeMaterial} from '../../src/lac/fauna/matiere.js';
const q = new URLSearchParams(location.search);
const renderer = new T.WebGLRenderer({antialias: true, logarithmicDepthBuffer: true});
renderer.setPixelRatio(+(q.get('dpr') || 1));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = T.ACESFilmicToneMapping;
document.body.append(renderer.domElement);
const scene = new T.Scene();
scene.background = new T.Color(.55, .66, .78);
scene.fog = new T.FogExp2(0xa8bccf, .002);
const camera = new T.PerspectiveCamera(+(q.get('fov') || 35), innerWidth / innerHeight, .02, 3000);
const c = (q.get('cam') || '1.2,.5,2.6,1.2,.2,0').split(',').map(Number);
camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]);
const [saz, sel] = (q.get('sun') || '210,35').split(',').map(v => +v * Math.PI / 180);
const sun = new T.DirectionalLight(new T.Color(1, .95, .88), 3);
sun.position.set(Math.sin(saz) * Math.cos(sel), Math.sin(sel), -Math.cos(saz) * Math.cos(sel)).multiplyScalar(50);
scene.add(sun, new T.HemisphereLight(new T.Color(.32, .42, .6).multiplyScalar(1.6), 0x3a3a2e, 1));
// eau : miroir teinté, et un fond vert sombre sous la surface
const mirror = new Reflector(new T.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), {color: 0x6a7a80, textureWidth: 1024, textureHeight: 1024});
scene.add(mirror);
const bank = new T.Mesh(new T.PlaneGeometry(400, 60).rotateX(-Math.PI / 2).translate(0, .3, -40), new T.MeshLambertMaterial({color: 0x3d5a22}));
scene.add(bank);
const time = {value: 3};
const mat = birdMaterial(time), wmat = wakeMaterial(time);
const far = q.get('loin') ? 0 : 1;
const pose = (q.get('pose') || '0,0,0').split(',').map(Number);
const list = [
  [mallard(true, far), 0, 0, 0], [mallard(false, far), .8, 0, .2], [moorhen(far), 1.6, 0, 0], [swan(far), 3.2, 0, -.3],
  [heronStanding(far), 5.2, -.25, 0], [crowStanding(far), 6.4, .3, -1],
  [heronFlying(), 2.4, 1.6, -2], [kiteFlying(), 4.6, 1.8, -2.4],
  [smallFlyer({len: .18, span: .33, body: '#101a3a', under: '#e2d2b8', wingCol: '#0c1228', tailFork: true, head: '#6a2a1a'}), .6, .8, -.6],
];
const sp = q.get('sp');
for (const [g, x, y, z] of list) {
  if (sp && g.userData.name !== sp) continue;
  const mesh = new T.InstancedMesh(g, mat, 1);
  const anim = new T.InstancedBufferAttribute(new Float32Array([0, 0, 0, 0]), 4), ip = new T.InstancedBufferAttribute(new Float32Array(pose.concat([0]).slice(0, 4)), 4);
  g.setAttribute('iAnim', anim); g.setAttribute('iPose', ip);
  const yaw = +(q.get('yaw') || 0) * Math.PI / 180;
  mesh.setMatrixAt(0, new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw), new T.Vector3(1, 1, 1)));
  mesh.frustumCulled = false;
  scene.add(mesh);
  if (g.userData.foot) {
    const L = g.userData.foot[0] * 2;
    const wg = new T.PlaneGeometry(6, 6, 1, 1).rotateX(-Math.PI / 2);
    wg.setAttribute('iWake', new T.InstancedBufferAttribute(new Float32Array([+(q.get('v') || 0), .3, L, 1]), 4));
    const wm = new T.InstancedMesh(wg, wmat, 1);
    wm.setMatrixAt(0, new T.Matrix4().compose(new T.Vector3(x, .002, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), yaw), new T.Vector3(L, 1, L)));
    wm.frustumCulled = false;
    scene.add(wm);
  }
}
renderer.render(scene, camera);
window.ready = true;
