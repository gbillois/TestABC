// Banc d'essai des arbres : les douze silhouettes en rang, puis un bois au loin. ?saison=juin|oct|nov|jan  ?cam=x,y,z,tx,ty,tz
import * as T from 'three';
import {createTrees} from '../../src/lac/trees.js';
const q = new URLSearchParams(location.search);
const renderer = new T.WebGLRenderer({antialias: true, logarithmicDepthBuffer: true});
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = T.ACESFilmicToneMapping;
document.body.append(renderer.domElement);
const scene = new T.Scene();
scene.background = new T.Color(.55, .68, .82);
scene.fog = new T.FogExp2(0xa8bccf, .0012);
const camera = new T.PerspectiveCamera(+(q.get('fov') || 50), innerWidth / innerHeight, .1, 5000);
const c = (q.get('cam') || '0,1.7,-2,0,6,30').split(',').map(Number);
camera.position.set(c[0], c[1], c[2]); camera.lookAt(c[3], c[4], c[5]);
const ground = new T.Mesh(new T.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({color: 0x3d5a22}));
scene.add(ground, new T.HemisphereLight(0xb8cce0, 0x334422, 1.2));
const sun = new T.DirectionalLight(0xffffff, 2.5); sun.position.set(-30, 40, 60); scene.add(sun);
const list = [];
// rond, grand, aulne, saule, peuplier, peuplier noir, frêne, érable negundo, cerisier, tilleul, saule retombant, aulne de cépée
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((k, i) => {
  const kind = k === 4 || k === 5 ? 1 : 0, h = [8, 16, 11, 12, 25, 25, 18, 10, 6.8, 13, 11, 14][k], r = [3.8, 5.6, 3.6, 5.2, 3.4, 4.2, 5, 4.6, 3.9, 5.3, 5.8, 4.1][k];
  list.push([-60.5 + i * 11, 18, h, r, kind, k]);
});
const rr = (() => { let s = 5; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
for (let i = 0; i < 1500; i++) list.push([(rr() - .5) * 1600, 120 + rr() * 900, 6 + rr() * 14, 3 + rr() * 3, rr() < .08 ? 1 : 0]);
const data = {heightAt: (x, z) => (z < 40 && list.some(t => t[1] === z && t[0] === x && t[5] >= 2 && t[5] <= 3)) ? 1 : 3, url: u => u};
const trees = await createTrees(data, {low: false, orthoColor: (x, z, o) => o.setRGB(.08, .13, .05), list});
scene.add(trees.group);
const months = {juin: [5, 20], oct: [9, 20], nov: [10, 9], jan: [0, 10]};
const [month, day] = months[q.get('saison') || 'juin'];
const sunDir = sun.position.clone().normalize();
const env = {sunDir, sunColor: new T.Color(1, .95, .88).multiplyScalar(3.2 * .9), skyLight: new T.Color(.32, .42, .6)};
trees.sort({position: new T.Vector3(1e8, 0, 0)});
function frame() {
  trees.update(env, {month, day}, camera);
  renderer.render(scene, camera);
  window.ready = true;
}
frame();
setInterval(frame, 500);
