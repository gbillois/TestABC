// Une brasse en quatre temps. Le retour des talons attend la fin de la
// traction, les bras se referment avant la poussée et restent en flèche
// pendant la glisse. Les cibles des poignets et chevilles sont en mètres
// dans le repère du nageur (+Z devant). Un tour complet par cycle.
import * as T from 'three';
const {lerp:m,smoothstep:lisse}=T.MathUtils;
const v=()=>new T.Vector3(), X=new T.Vector3(1,0,0);
const {sin,cos,PI}=Math;
export function brasse(){
  const o={bassin:v(),corps:new T.Quaternion(),dos:new T.Euler(),tete:new T.Euler(),serre:.13};
  for(const cote of ['G','D'])for(const cle of ['main','pole','paume','pied','genou'])o[cle+cote]=v();
  return function animer(H,dt,{phase,effort,profondeur,immersion,pente,temps}){
    const cycle=phase%1,t=cycle*2*PI;
    const sous=lisse(immersion,.03,.52);
    const ouvrir=lisse(cycle,.02,.26)-lisse(cycle,.27,.5);
    const tirer=lisse(cycle,.155,.39)-lisse(cycle,.393,.617);
    const souffle=lisse(cycle,.06,.36)-lisse(cycle,.36,.642);
    const plier=lisse(cycle,.291,.518)-lisse(cycle,.534,.752);
    const fouet=lisse(cycle,.464,.614)-lisse(cycle,.614,.816);
    const air=(1-sous)*souffle;
    // Flotter presque vertical au repos, rester allongé dans l'eau
    // peu profonde et pendant la plongée. Soulever le buste à l'inspiration.
    const allonge=Math.max(effort,sous,.91*(1-lisse(profondeur,.73,1.43)));
    const repos=1-allonge;
    const angle=m(.234,1.392-.366*air,allonge)+pente;
    o.corps.setFromAxisAngle(X,angle);
    const y=m(-.407+.027*sin(3.21*temps),-.194+.046*sin(t-.27)-.056*air,allonge);
    o.bassin.set(.013*sin(t)*repos,y,0);
    o.dos.set(-.164*air*allonge-.074*repos,.034*sin(t),.019*cos(t));
    o.tete.set(m(-.176,-.352-.477*air+.214*sous,allonge),repos*.181*sin(temps*.83),0);
    for(const s of [-1,1]){
      const c=s===1?'G':'D';
      const k=temps*3.23+s*.21;
      const bras=.128+.466*ouvrir-.088*tirer;
      const z=1.023-.628*tirer-.091*ouvrir;
      const h=y+.061-.116*ouvrir+.113*air;
      o['main'+c].set(s*m(.473+.14*sin(k),bras,allonge),
        m(-.128+.069*cos(k),h-pente*z,allonge),
        m(.265+.137*cos(k),z,allonge));
      o['pole'+c].set(s*(.55+.45*tirer),-.63+.784*ouvrir,-.197-.37*tirer);
      o['paume'+c].set(s*(.123+.577*ouvrir),-1+.507*tirer,-.17-.67*tirer);
      const longueur=.786-.405*plier;
      const ciseau=s*cos(k-.23);
      o['pied'+c].set(s*m(.235+.06*sin(k),.111+.105*plier+.319*fouet,allonge),
        Math.max(-profondeur+immersion+.145,
          m(y-.66+.085*ciseau,y-.151+.159*plier-.119*fouet+pente*longueur,allonge)),
        m(-.157+.241*ciseau,-longueur,allonge));
      o['genou'+c].set(s*(.27+.54*plier),-allonge,.92*repos+.22);
    }
    o.cheville=.618-.81*plier;
    H.poser(o,dt);
  };
}
