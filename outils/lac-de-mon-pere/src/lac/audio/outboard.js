// Boucle d'un hors-bord. 64 tours à 1 920 tr/min. Le vilebrequin, les
// impulsions d'échappement et le bruit des soupapes restent synchrones
// lorsqu'on change la vitesse de lecture. Aucune prise de son extérieure.
export function outboard(ac,random){
  const n=2*ac.sampleRate, buffer=ac.createBuffer(1,n,ac.sampleRate);
  const out=buffer.getChannelData(0);
  let low=0,mid=0,high=0,mean=0;
  const tau=Math.PI*2;
  for(let i=0;i<n;i++){
    const t=i/n;
    const a=tau*(t*64+.011*Math.sin(t*tau*7)+.018*Math.cos(t*tau*3));
    const firing=2*a+.036*Math.cos(a)-.062*Math.sin(.5*a);
    const knock=(.5+.5*Math.cos(firing))**5;
    const noise=2*random()-1;
    low+=.032*(noise-low);
    mid+=.18*(noise-mid);
    high+=.43*(noise-high);
    const valve=(mid-low)*(.21+.74*knock)+(high-mid)*(.045+.245*knock);
    const crank=.178*Math.sin(a)+.21*Math.sin(firing)+.074*Math.sin(3*a+.37)+.067*Math.sin(4*a-1.6);
    const mechanical=.038*Math.sin(7*a+.34*Math.sin(2*a))+.024*Math.cos(8.5*a);
    // Fermeture douce du bruit seul, les harmoniques bouclent sans couture.
    const blend=Math.min(1,t*100,(1-t)*100);
    out[i]=.74*Math.tanh((crank+mechanical+valve*blend+knock*.3+low*1.41*blend)*1.41);
    mean+=out[i]/n;
  }
  for(let i=0;i<n;i++)out[i]-=mean;
  return buffer;
}
