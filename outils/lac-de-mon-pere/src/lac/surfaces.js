// Microrelief commun aux allées et aux places de stationnement. 4 m par tuile.
// Rouge : granulats. Vert : fines fissures. Bleu : poudre et inclusions calcaires.
import * as T from 'three';
let road;
export function aggregate() {
  if (road) return road;
  const n = 1024, bytes = new Uint8Array(n*n*4);
  let seed = 1344;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const cv = document.createElement('canvas');
  cv.width = cv.height = n;
  const c = cv.getContext('2d');
  function crack(x, y, angle, count, width) {
    c.beginPath(); c.moveTo(x,y);
    const forks = [];
    for(let i=0;i<count;i++) {
      angle += (rnd()-.5)*.49;
      x += Math.cos(angle)*5 + (rnd()-.5)*4;
      y += Math.sin(angle)*5 + (rnd()-.5)*4;
      c.lineTo(x,y);
      if (width > .6 && rnd()<.043) forks.push([x,y,angle + (rnd()>.5 ? .96 : -.96)]);
    }
    c.lineWidth=width; c.stroke();
    for(const f of forks) crack(...f, count*.32, width*.52);
  }
  for(let i=0;i<5;i++) crack(200+rnd()*624,200+rnd()*624,rnd()*6.28,38+rnd()*70,.5+rnd()*.94);
  const a = c.getImageData(0,0,n,n).data;
  for(let j=0;j<n;j++) for(let i=0;i<n;i++) {
    const k=4*(i+n*j);
    const edge = Math.min(1,i*.02,j*.02,(n-i)*.02,(n-j)*.02);
    bytes[k]=255*(.6*rnd()+.4*rnd());
    bytes[k+1]=a[k+3]*edge;
    bytes[k+2]=255*Math.pow(rnd(),11);
    bytes[k+3]=255;
  }
  road = new T.DataTexture(bytes,n,n);
  road.wrapS = road.wrapT = T.RepeatWrapping;
  road.magFilter = T.LinearFilter;
  road.minFilter = T.LinearMipmapLinearFilter;
  road.generateMipmaps=true; road.anisotropy=4; road.needsUpdate=true;
  return road;
}
export const pavementGLSL = `
  uniform sampler2D gritMap;
  vec3 aggregate(vec2 p) {
    vec3 a = texture2D(gritMap,p*.25).rgb;
    vec3 b = texture2D(gritMap,mat2(.8,.6,-.6,.8)*p*.096).rgb;
    float grit = .34 + a.r * .81 + b.r*.39 + .55*a.b + .21*b.b;
    return vec3(grit*(1.-.49*b.g-.35*a.g)) + (b.b-.1)*vec3(.09,.04,-.03);
  }
`;
