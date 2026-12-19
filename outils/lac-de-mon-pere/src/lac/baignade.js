// Accessoires de baignade. Le sable et la géométrie de la plage restent
// ceux du terrain. Les deux ancrages dépendent du profil réel du rivage.
import * as T from 'three';

export function ligneBaignade(data, water) {
  const group = new T.Group();
  group.name = 'ligne-baignade';
  // Arc de la ligne flottante relevé sur BD ORTHO. Le polygone OSM
  // délimite la zone de nage, son pourtour ne donne pas les ancrages.
  const points = [[773,415],[759,428],[743,445],[732,458],[723.5,470],[715,487.2]]
    .map(([x,z])=>new T.Vector3(x,.045,z));
  const inox = new T.MeshStandardMaterial({color: 0x9ca5a6, metalness: .48, roughness: .38});
  const rouge = new T.MeshStandardMaterial({color: 0xc02729, roughness: .47});
  const orange = new T.MeshStandardMaterial({color: 0xf48621, roughness: .38});
  for (const [a, b] of [[0, 1], [points.length-1,points.length-2]]) {
    const p = points[a], dir = p.clone().sub(points[b]).normalize();
    // Prolonger la tangente jusque sur la berge, puis revenir à la ligne d'eau.
    for (let i = 0; i < 150 && data.groundAt(p.x, p.z) < .20; i++) p.addScaledVector(dir, .1);
    const y = data.groundAt(p.x, p.z);
    const pieu = new T.Mesh(new T.CylinderGeometry(.065, .075, .77, 12), inox);
    pieu.position.set(p.x, y + .19, p.z);
    const coiffe = new T.Mesh(new T.CylinderGeometry(.072, .072, .085, 12), rouge);
    coiffe.position.set(p.x, y + .56, p.z);
    const rive = p.clone();
    for (let i = 0; i < 80 && data.groundAt(p.x, p.z) > -.13; i++) p.addScaledVector(dir, -.08);
    rive.y = y + .32;
    const attache = new T.Mesh(new T.TubeGeometry(new T.LineCurve3(p, rive), 2, .026, 8), inox);
    group.add(pieu, coiffe, attache);
  }
  const courbe = new T.CatmullRomCurve3(points, false, 'catmullrom', .34);
  const n = Math.round(courbe.getLength() / 3.2);
  const geo = new T.TubeGeometry(courbe, n * 5, .108, 12);
  // Même tracé que le tube, d'une rive à l'autre, pour arrêter le nageur
  // en surface (nage.js). Il ne passe dessous qu'en plongée.
  const trace = Array.from({length: n * 5 + 1}, (_, i) => { const p = courbe.getPointAt(i / (n * 5)); return [p.x, p.z]; });
  const xs = trace.map(p => p[0]), zs = trace.map(p => p[1]);
  data.ligneBouees = {trace, x0: Math.min(...xs) - 1.5, x1: Math.max(...xs) + 1.5, z0: Math.min(...zs) - 1.5, z1: Math.max(...zs) + 1.5};
  const ligne = new T.Mesh(geo, rouge);
  const flotteurs = new T.InstancedMesh(new T.SphereGeometry(.182, 20, 12), orange, n + 1);
  // Les flotteurs terminaux ferment aussi les sections du tube. Une même
  // déformation verticale entraîne le câble et les flotteurs sans les séparer.
  const stations = Array.from({length: n + 1}, (_, i) => courbe.getPointAt(i / n));
  const y = new Float32Array(n + 1);
  const pos = geo.attributes.position, repos = pos.array.slice();
  const mat = new T.Matrix4();
  group.add(ligne, flotteurs);
  function update() {
    for (let i = 0; i <= n; i++) {
      const p = stations[i];
      y[i] = i === 0 || i === n ? 0 : T.MathUtils.clamp(water.heightAt(p.x, p.z), -.09, .09);
      flotteurs.setMatrixAt(i, mat.makeTranslation(p.x, p.y + y[i], p.z));
    }
    flotteurs.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < pos.count; i++) {
      const k = Math.floor(i / 13) / 5, j = Math.floor(k);
      pos.setY(i, repos[i * 3 + 1] + T.MathUtils.lerp(y[j], y[Math.min(j + 1, n)], k - j));
    }
    pos.needsUpdate = true;
  }
  update();
  return {group, update};
}

// Origine et angle du groupe, décalage longitudinal de la serviette.
// Les fibres et les bandes du tissage sont colorées aux sommets, sans texture.
export function serviette(data, x, z, y, angle, decalage, couleur, kind) {
  const geo = new T.PlaneGeometry(.92, 1.91, 24, 64).rotateX(-Math.PI / 2);
  const p = geo.attributes.position, couleurs = [];
  const base = new T.Color(couleur), ecru = new T.Color(0xfaf4e5);
  const ca = Math.cos(angle), sa = Math.sin(angle);
  for (let i = 0; i < p.count; i++) {
    const a = p.getX(i), b = p.getZ(i) + decalage;
    const px = x + a * ca + b * sa, pz = z + b * ca - a * sa;
    const sol = data.surDalle(px, pz) ? data.ludoSol : data.groundAt(px, pz);
    const ourlet = Math.abs(a) > .43 || Math.abs(b - decalage) > .93;
    const pli = .0028 * Math.sin(25 * a + 8 * b) + .002 * Math.sin(41 * a - 13 * b);
    p.setXYZ(i, a, sol - y + .012 + pli + (ourlet ? .003 : 0), b);
    const bande = Math.abs(Math.floor(i / 25) - 32)/2;
    const c = base.clone().lerp(ecru, bande === 12 || bande === 14 ? .86 : ourlet ? .25 : .075);
    const contact=(u,v,w,h)=>Math.exp(-(((a-u)/w)**2+((b-decalage-v)/h)**2));
    const ombre=kind==='allonge'?contact(0,-.214,.239,.55)+.65*contact(0,-.697,.147,.165)+
      .34*(contact(-.11,.446,.09,.38)+contact(.11,.446,.09,.38)):
      contact(0,-.215,.26,.237)+.52*contact(0,.086,.36,.19);
    c.multiplyScalar(1-.48*ombre);
    couleurs.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(couleurs, 3));
  geo.computeVertexNormals();
  const tissu = new T.Mesh(geo, new T.MeshStandardMaterial({vertexColors: true, roughness: .98, side: T.DoubleSide}));
  tissu.name = 'serviette';
  tissu.receiveShadow = true;
  return tissu;
}
