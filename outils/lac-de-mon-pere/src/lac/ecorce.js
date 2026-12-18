// Une seule écorce répétable pour tout le bois. Le pas est d'environ
// 55 cm autour du tronc et 1,70 m dans le sens des fibres. La normale
// s'amortit naturellement avec la distance grâce aux mipmaps.
// R, G : pentes du relief, B : creux et éclats, A : plaques de lichen.
import * as T from 'three';

export function reliefEcorce() {
  const w = 256, h = 512;
  const relief = new Float32Array(w*h), pixels = new Uint8ClampedArray(w*h*4);
  const graines = new Float32Array(256*256);
  let seed = 1163;
  for(let i=0; i<graines.length; i++) graines[i] = (seed=seed*16807%2147483647)/2147483647;
  const doux = x => x*x*(3-2*x);
  function bruit(x,y,a,b) {
    const u = x*a, v = y*b, i = Math.floor(u), j = Math.floor(v);
    const fx = doux(u-i), fy = doux(v-j);
    // a et b sont des puissances de deux. Le dernier texel
    // se raccorde au premier même à travers une fissure.
    const l = i&(a-1), r = (i+1)&(a-1), t = (j&(b-1))*256, d = ((j+1)&(b-1))*256;
    return (graines[t+l]*(1-fx)+graines[t+r]*fx)*(1-fy)
         + (graines[d+l]*(1-fx)+graines[d+r]*fx)*fy;
  }
  for(let j=0; j<h; j++) for(let i=0; i<w; i++) {
    const x = i/w, y = j/h, k = j*w+i;
    const grain = bruit(x,y,128,256)-.5;
    const u = x+.046*bruit(x,y,4,4)+.011*bruit(x,y,16,16)+.004*grain;
    const fibre = bruit(u,y,32,8), eclat = bruit(u,y,64,32);
    const faille = Math.abs(bruit(u,y,16,4)-.5)+.1*(fibre-.5);
    const creux = doux(Math.min(1,Math.max(0,faille*8)));
    relief[k] = .45*creux+.31*fibre+.17*eclat+.07*grain;
    pixels[k*4+2] = 43+88*creux+62*fibre+32*eclat+42*grain;
    pixels[k*4+3] = 255*doux(T.MathUtils.clamp((bruit(x,y,4,16)+.46*bruit(u,y,16,64)+.19*grain-.84)*3.9,0,1));
  }
  for(let j=0; j<h; j++) for(let i=0; i<w; i++) {
    const k = j*w+i;
    pixels[k*4] = 128+205*(relief[j*w+((i-1)&(w-1))]-relief[j*w+((i+1)&(w-1))]);
    pixels[k*4+1] = 128+138*(relief[((j-1)&(h-1))*w+i]-relief[((j+1)&(h-1))*w+i]);
  }
  const tex = new T.DataTexture(new Uint8Array(pixels.buffer),w,h);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
