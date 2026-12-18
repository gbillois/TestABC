// Le spectre de houle dépend du vent moyen. Les bascules et les risées
// agissent sur les voiles, le clapot et les drapeaux à chaque image.
export function brise(water,weather,hasard=Math.random) {
  let temps=0,moyenne,origine,type;
  let debut=0,duree=0,prochaine=0;

  function avancer(dt) {
    temps+=dt;
    let k=1,ecart=0;
    if(type==='risees')k+=.18*Math.sin(temps*.21)*Math.sin(temps*.057+1);
    if(type==='oscillant'){
      ecart=15*Math.sin(temps*2*Math.PI/90);
      k+=.06*Math.sin(temps*.3);
    }
    if(type==='rafaleux'){
      // Programmer en temps absolu. Une image lente ne raccourcit
      // ni l'établissement ni la retombée du coup de vent.
      while(temps>=prochaine){
        debut=prochaine;
        duree=4+4*hasard();
        prochaine+=12+14*hasard();
      }
      const age=temps-debut;
      const t=Math.max(0,Math.min(1,age/.95,(duree-age)/2.2));
      k=.92+.4*t*t*(3-2*t);
    }
    const U=moyenne*k, from=(origine+ecart+360)%360;
    water.souffle(U,from);
    weather.state.windSpeed=U;
    weather.state.windFrom=from;
  }
  function regler(U,from,regime) {
    if(type!==regime){
      type=regime;
      debut=temps;duree=0;prochaine=temps+3.5;
      water.state.gustiness=({etabli:.2,risees:.7,rafaleux:.95,oscillant:.45})[type]??.45;
    }
    if(moyenne!==U||origine!==from){
      moyenne=U;origine=from;
      water.setWind(U,from);
    }
    avancer(0);
  }
  return {regler,avancer};
}
