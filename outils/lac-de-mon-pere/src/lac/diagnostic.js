// Lecture locale et volontaire avec ?fluidite. Rien à actualiser dans
// le DOM pendant une partie ordinaire. Ne jamais relire le framebuffer.
export function compteurLocal(perf,canvas){
  const boite=document.createElement('aside');
  boite.id='fluidite';
  boite.setAttribute('aria-label','Fluidité du jeu');
  const vitesse=document.createElement('strong');
  const mesure=document.createElement('span');
  boite.append(vitesse,mesure);
  boite.hidden=true;
  document.body.append(boite);
  let prochain=0;
  return ()=>{
    const t=performance.now();
    if(t<prochain)return;
    prochain=t+750;
    const r=perf.report();
    if(r.echantillons<15)return;
    vitesse.textContent=Math.round(r.ips)+' i/s';
    const lentes=r.lentes===1?'1 image lente':r.lentes+' images lentes';
    mesure.textContent=canvas.width+' × '+canvas.height+'  ·  '+lentes+' sur '+r.echantillons;
    boite.title='Images de plus de 40 ms. Neuf images sur dix en '+Math.ceil(r.p90)+' ms ou moins.';
    boite.hidden=false;
  };
}
