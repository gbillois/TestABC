// Extrait de Sierra Water (world.js) : uniquement les utilitaires génériques.
// La vallée fictive (lit, berges, rochers) n'est pas reprise : le terrain vient de l'IGN.
export const clamp = (x, lo, hi) => Math.max(lo, Math.min(x,hi));
export function smooth(a,b,x) {
  const t = clamp((x-a)/(b-a),0,1);
  return t*t*(3-2*t);
}
export function rand(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let v = Math.imul(s ^ (s>>>15), 1|s);
    v ^= v + Math.imul(v ^ (v>>>7), 61|v);
    return ((v ^ (v>>>14))>>>0) / 4294967296;
  };
}
const rng = rand(35881);
const values = Float32Array.from({length:65536},()=>rng()*2-1);
export function noise(x,z) {
  let i=Math.floor(x), j=Math.floor(z);
  x -= i; z -= j; x=x*x*(3-2*x); z=z*z*(3-2*z);
  const a=i&255, b=(i+1)&255, c=(j&255)<<8, d=((j+1)&255)<<8;
  return (values[a+c]*(1-x)+values[b+c]*x)*(1-z) + (values[a+d]*(1-x)+values[b+d]*x)*z;
}
const {sin,cos,abs,exp} = Math;
const bell = t => exp(-t*t);
