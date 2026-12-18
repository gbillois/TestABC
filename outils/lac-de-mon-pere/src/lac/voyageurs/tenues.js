// Tailles, coupes et empiècements des tenues de promenade et de sport.
// Les patrons utilisent les articulations des DEUX squelettes d'origine,
// dont les proportions sont sensiblement différentes (bras, hanches).
import {MathUtils} from 'three';
import {patron,HAUT,BAS,ACCENT,PAN,PEAU,SEMELLE,TOILE,ANTHRACITE,INOX,NOIR,SAC,GILET} from './patron.js';
const {smoothstep,lerp}=MathUtils;
const {sin,cos,abs,max}=Math;
const coupes={
  debardeur: {manche:0,short:.65,sport:true,taille:.947},
  maillot:   {manche:.54,short:.81,sport:true,panneau:true,taille:.96},
  collant:   {manche:1.88,sport:true,panneau:true,zip:true,taille:.95},
  deriveur:  {manche:.63,short:.89,sport:true,gilet:true,taille:.96},
  neoprene:  {manche:1.94,sport:true,gilet:true,taille:.95},
  cycliste:  {manche:.76,short:.89,sport:true,panneau:true,zip:true,taille:.94},
  coupevent: {manche:1.98,sport:true,capuche:true,panneau:true,zip:true},
  polo:      {manche:.62,col:true},
  bermuda:   {manche:.56,short:.99},
  pull:      {manche:1.96,panneau:true},
  balade:    {manche:1.96,zip:true,sac:true,col:true},
  sweat:     {manche:1.96,capuche:true},
  anorak:    {manche:1.98,capuche:true,panneau:true,zip:true,taille:1.08},
  bain:      {manche:0,short:.391,plage:true,taille:.904},
  nage:      {manche:0,short:.232,plage:true,taille:.913},
  surf:      {manche:.54,short:.588,plage:true,taille:.917,panneau:true},
  polaire:   {manche:1.98,col:true,zip:true,taille:.947},
};
export const modeles=Object.keys(coupes);
export function confection(H,modele,corpulence=1,flottaison=false) {
  const {P,J}=H;
  const {point,serie,ovale,galon,finir,coudre}=patron();
  const homme=H.nom==='aventurier', coupe=coupes[modele];
  const {sport,manche,short,col,zip,sac,capuche,panneau,plage}=coupe;
  const maillot=modele==='nage', bain=modele==='bain';
  const legging=sport&&!short, velo=modele==='cycliste';
  const gabarit=[.91,1,1.135][corpulence];
  const k=(coupe.taille||1)*gabarit;
  const pli=plage?.002:sport?.009:modele==='polaire'?.011:.019;
  const yEpaule=P[J.LeftArm].y, yCol=P[J.Neck].y;
  const largeur=homme?.192:.157;
  // Les ceintures de l'un et de l'autre se portent au même niveau
  // au-dessus de l'aine, malgré les centres du bassin différents.
  const ceinture=P[J.LeftUpLeg].y+.095;
  const yBas=ceinture-(plage?.034:velo?.035:sport?.061:.085);
  const colonne=[J.Hips,J.Spine,J.Spine1,J.Spine2];
  function dos(y) {
    for(let i=1;i<4;i++){
      const a=colonne[i-1], b=colonne[i];
      if(y<P[b].y)return [a,b,smoothstep(y,P[a].y,P[b].y)];
    }
    return J.Spine2;
  }
  // Tricot épousant le cou, puis échancrure et bord côte. Le cou
  // se prolonge jusque dans la mâchoire, même tête tournée.
  serie(16,[[yCol-.112,.061],[yCol,.061],[yCol+.035,.052],[yCol+.104,.058]],
    ([y,r],s,c)=>point(.003+r*s,y,-.009+r*c,PEAU,[J.Neck,J.Head,smoothstep(y,yCol,P[J.Head].y)],.85));
  const degage=!manche;
  const haut=[
    [yBas-.006,.835,.094,-.005],[yBas,.935,.113,-.005],[yBas+.012,.941,.113,-.005],[yBas+.033,.912,.108,-.005],
    [ceinture+.012,.889,.104,-.004],[ceinture+.031,.887,.104,-.003],
    [ceinture+.058,.857,.105,-.002],[ceinture+.102,.846,.106,-.003],
    [yEpaule-.233,.84,.105,-.004],[yEpaule-.184,.866,.112,-.007],
    [yEpaule-.129,.929,.121,-.011],[yEpaule-.078,.983,.125,-.014],
    [yEpaule-.031,1.017,.115,-.017],[yEpaule+.006,1.027,.1,-.018],
    [yEpaule+.022,.921,.089,-.018],[yCol+.005,.662,.077,-.018],
    [yCol+.012,.074/largeur,.069,-.016],
  ];
  if(degage){
    // Raccorder le trapèze au cou sans arête de col ni volumes de
    // manches. Le deltoïde appartient au bras, même bras ballant.
    haut.splice(-4,4,[yEpaule-.006,.981,.095,-.018],
      [yEpaule+.01,.873,.086,-.018],[yCol+.002,.601,.073,-.015],
      [yCol+.012,.068/largeur,.066,-.012],[yCol+.027,.053/largeur,.054,-.009]);
  }
  const fermeture=[],buste=[],poches=[[],[]],empiecement=[],ourlet=[];
  const polaire=modele==='polaire';
  // Reprendre les points du patron et leurs attaches pour les coutures.
  // Les poches suivent le tissu quand le torse plie ou tourne.
  const peauDuDos=!degage&&!sac&&!coupe.gilet;
  serie(28,haut,([y,large,r,z],s,c,a,j)=>{
    const aisselle=smoothstep(y,yEpaule-.118,yEpaule+.012);
    const bord=smoothstep(y,yEpaule-.035,yCol+.01);
    const taille=smoothstep(y,yBas,ceinture+.118)*(1-smoothstep(y,yEpaule-.256,yEpaule-.13));
    const creux=homme?0:.089*taille;
    const tailleHaute=smoothstep(y,yBas,yBas+.073)*(1-smoothstep(y,ceinture+.09,ceinture+.181));
    const crete=sin(99*y+3.1*s+sin(5*a))+.49*sin(154*y-2.42*c+1.1*s);
    const plis=pli*(sin(y*80+2*a)*.53+sin(y*58-3*a)*.55+sin(11*a+y*14)+
      1.48*crete*tailleHaute*(.55+.45*s*s))*(1-bord);
    const volume=lerp(k,1,bord)+plis;
    const devant=max(c,0);
    const epaule=smoothstep(y,yEpaule-.16,yEpaule-.016)*smoothstep(abs(s),.52,.917);
    const ajustement=homme?1-(polaire?.095:.068)*smoothstep(y,yBas,yEpaule-.12):1;
    const x=.003+s*large*largeur*(1-creux)*lerp(volume,1,aisselle*.84)*(1-.169*epaule)*ajustement;
    // La couture de la polaire repose sur la clavicule. Relever son
    // extrémité sans élargir le torse ni déplacer les articulations.
    const rehausse=polaire?.0135*epaule:0;
    const yy=y-bord*devant*devant*(degage?.023:col||capuche?.012:.049)+.003*cos(3*a)*(1-bord)-.002*epaule+rehausse;
    const poitrine=homme?0:.027*smoothstep(y,yEpaule-.21,yEpaule-.105)*(1-smoothstep(y,yEpaule-.09,yEpaule+.017));
    // Élargir la découpe vers le haut du dos et le pectoral pour
    // répartir la rotation du bras sans pincer la couture latérale.
    const raccord=smoothstep(y,yEpaule-.18,yEpaule-.07)*(1-smoothstep(y,yEpaule,yCol+.01));
    const zz=z+c*(r*volume+devant*poitrine)+.019*sin(2.74*c)*raccord*abs(s);
    const ancre=epaule>0?[J.Spine2,s>0?J.LeftShoulder:J.RightShoulder,.54*epaule]:dos(y);
    let fil=bain?PEAU:maillot?BAS:HAUT;
    if(maillot&&abs(s)>.838)fil=PAN;
    if(bain&&y<=yBas+.012)fil=ACCENT;
    if(panneau&&(modele==='pull'?y>yEpaule-.22&&y<yEpaule-.128:
      (y>=yEpaule-.031&&y<yEpaule+.032)||(Math.abs(s)>.935&&y<=yEpaule-.078)))fil=PAN;
    if(velo&&y>=yEpaule-.18&&y<=yEpaule-.115)fil=ACCENT;
    if(degage&&!bain) {
      if(y>yCol+.006)fil=PEAU;
      else if(y>yCol||abs(s)>.965&&y>yEpaule-.131)fil=ACCENT;
    }
    const coteDos=peauDuDos&&c<0&&y>=yEpaule-.078;
    const sousBras=.19*smoothstep(abs(s),.635,.96)*raccord;
    const ton=(y<=yBas?.69:1)+plis*3.8-.108*abs(s)**6-sousBras;
    buste.push(point(x,yy,zz,fil,ancre,ton*(coteDos?.91:1)));
    if(polaire){
      const couture=[x+s*.0016,yy,zz+c*.0019,ancre];
      if(y===yEpaule-.129&&j>=10&&j<=18)empiecement.push(couture);
      if(y===yBas+.033)ourlet.push(couture);
      if((j===3||j===25)&&y>=yBas+.033&&y<=ceinture+.102)poches[j===3?0:1].push(couture);
    }
    if(!j)fermeture.push([x,yy,zz+.002,ancre]);
  },(ligne,j)=>ligne>10&&ligne<=15&&((j>=5&&j<9)||(j>=19&&j<23)));
  if(polaire){
    galon(empiecement,.0022,HAUT,J.Spine2,5,.62);
    galon([...ourlet,ourlet[0]],.0019,PAN,J.Hips,5,1.3);
    for(const poche of poches){
      galon(poche,.0036,PAN,J.Spine,6,.86);
      const [x,y,z,os]=poche.at(-1);
      galon([[x,y,z+.003,os],[x+.003,y-.029,z+.009,os]],.0033,INOX,os,5,.69);
    }
  }
  const colHaut=yCol+(capuche?.046:col?.032:.019);
  if(!degage)serie(28,[[yCol-.026,.078],[yCol+.002,.084],[yCol+.016,.081],[colHaut,.073],[colHaut+.003,.061],[yCol-.024,.05]],
    ([y,r],s,c)=>point(.003+s*r,y-max(c,0)**2*(col||capuche?.012:.049),-.016+c*r*.94,
      col?PAN:HAUT,J.Spine2,y<colHaut?.82:1.08));
  if(zip||col){
    const points=zip?fermeture:fermeture.slice(-6);
    const [x,y,z,os]=points.at(-1);
    points.push([x,colHaut-.012,.059,os]);
    galon(points,zip?.004:.006,zip?ANTHRACITE:PAN,J.Spine2);
    if(zip){
      ovale(x,colHaut-.035,.066,.0058,.012,.004,INOX,os,1,8,4);
      if(polaire){
        for(const s of [-1,1])galon(points.map(([a,b,c,o])=>[a+.0056*s,b,c+.0008,o]),.0024,PAN,os,5,1.3);
        galon([[x,colHaut-.038,.069],[x+.004,colHaut-.052,.074],[x+.003,colHaut-.081,.081]],.003,ANTHRACITE,os,6);
      }
    }
    else for(const i of [1,3]){
      const [x,y,z,os]=points[i];
      ovale(x,y,z+.004,.005,.005,.002,SEMELLE,os,1,7,4);
    }
  }
  if(coupe.gilet||flottaison) {
    // Aide à la flottabilité courte à larges emmanchures. La mousse,
    // les sangles et la fermeture suivent les mêmes vertèbres que le
    // vêtement, y compris quand on se penche au-dessus d'une coque.
    const r=largeur*(.981+.88*(gabarit-1))+.023;
    const y0=ceinture+.059, y1=yEpaule-.087;
    const forme=(t,s,c,e=0)=>{
      const rx=r*(.971+.077*t)+e,rz=(.143+.022*t)*gabarit+e;
      // Dégager l'aisselle, échancrer le col à l'avant et remonter
      // la mousse entre les omoplates. Les deux flancs restent souples.
      const haut=smoothstep(t,.59,1.05);
      const sommet=.067*max(0,-c)**2+.024*max(c,0)-.038*abs(s)**6;
      const gonflant=.005*(.6*cos(10*s)+.4*sin(8*t+.6*s))*c*c;
      return [.003+s*(rx-.01*haut*s*s),y0+(y1-y0)*t+haut*sommet,-.008+c*(rz+gonflant)];
    };
    const fils=[[-.01,-.033],[0,-.008],[.025,0],[.151,.002],[.215,0],[.412,.004],
      [.56,.001],[.612,-.001],[.672,.001],[.79,.004],[.922,.002],[.98,-.002],[1,-.011],[1.022,-.043]];
    const n=40;
    serie(n,fils,([t,e],s,c)=>{
      const [x,y,z]=forme(t,s,c,e);
      point(x,y,z,t<=0||t>=1||abs(s)>.906?ANTHRACITE:GILET,dos(y),1-.26*abs(s)**6);
    });
    for (const t of [.18,.617]) {
      serie(n,[t-.065,t-.057,t+.055,t+.066],(f,s,c)=>{
        const [x,y,z]=forme(f,s,c,abs(f-t)>.06?.003:.006);
        point(x,y,z,NOIR,dos(y),abs(f-t)>.06?1.95:1);
      });
      const [,y,z]=forme(t,0,1,.005);
      ovale(.044,y,z-.002,.026,.018,.009,ANTHRACITE,dos(y),1.2,10,5);
      ovale(.043,y,z+.004,.009,.012,.005,INOX,dos(y),.81,8,4);
    }
    for (const a of [0,.786,-.786,2.51,-2.51]){
      galon(fils.slice(1,-1).map(([t,e])=>{
        const [x,y,z]=forme(t,sin(a),cos(a),e+.001);
        return [x,y,z,dos(y)];
      }),a?.0018:.006,a?GILET:NOIR,J.Spine2,5,a?.61:.91);
    }
    // Patte de fermeture et boucle de suspension au milieu du dos.
    const [,yf,zf]=forme(.947,0,1,.006);
    ovale(.003,yf,zf,.007,.015,.003,INOX,dos(yf),.73,8,5);
    galon([[-.049,y1+.045,-.155],[-.038,y1+.063,-.181],[.043,y1+.063,-.181],[.055,y1+.045,-.155]],
      .007,ANTHRACITE,J.Spine2);
    for(const s of [-1,1]) {
      const x=.003+s*largeur*.565;
      // Bretelles rembourrées de section ovale et pattes réfléchissantes.
      serie(16,[[y1-.04,.119],[y1+.007,.119],[y1+.026,.116],[y1+.029,.115],[y1+.076,.097],
        [y1+.079,.096],[y1+.102,.077],[yCol+.009,.034],[yCol+.016,.009],
        [yCol+.014,-.054],[yCol+.003,-.08],[y1+.086,-.117],[y1+.036,-.139],[y1-.03,-.131]],([y,z],u,w)=>{
        const angle=Math.atan2(y-y1,z);
        const reflechissant=z>0&&y>=y1+.029&&y<=y1+.076&&w>.58;
        const fil=abs(u)>.975||y>yEpaule+.034?ANTHRACITE:reflechissant?SEMELLE:GILET;
        point(x+.039*u,y+.019*w*sin(angle),z+.02*w*cos(angle),fil,dos(y),reflechissant?.9:1);
      });
    }
  }
  if(capuche){
    ovale(.003,yCol-.048,-.109,.147,.097,.083,HAUT,J.Spine2,.8,20,11,-.5);
    ovale(.003,yCol-.013,-.092,.133,.079,.077,HAUT,J.Spine2,.97,20,10,-.58);
    ovale(.003,yCol+.036,-.104,.097,.036,.056,PAN,J.Spine2,.51,18);
    for(const s of [-1,1]){
      const pts=fermeture.slice(-8).reverse().map(([x,y,z,os],i)=>[s*(.047+.008*sin(i*.91)),y,z-.009,os]);
      galon(pts,.0032,ACCENT,J.Spine2,5);
    }
  }
  if(sac){
    const y=yEpaule-.126;
    ovale(0,y,-.163,.149,.213,.093,SAC,J.Spine2,1,20,14,.082);
    ovale(0,y-.06,-.229,.128,.105,.044,SAC,J.Spine2,.74,18);
    galon([[-.091,y-.01,-.257],[0,y,-.27],[.091,y-.01,-.257]],.005,ANTHRACITE,J.Spine2);
    for(const s of [-1,1]) {
      const x=s*largeur*.594;
      galon([[x,y+.125,-.172],[x,y+.178,-.078],[x,y+.175,.017],[x,y+.122,.074],
        [x,y+.031,.103],[x*1.13,y-.062,.081],[x*1.35,y-.111,0],[x,y-.128,-.142]],.019,SAC,J.Spine2,9);
    }
  }
  // Les deux jambes rejoignent le bassin au-dessus de l'entrejambe.
  const cote=(gabarit-1)*.63+1;
  for(const s of [1,-1]){
    const nom=s===1?'Left':'Right', os=n=>J[nom+n];
    const bras=os('Arm'),coude=os('ForeArm'),main=os('Hand');
    const han=os('UpLeg'),genou=os('Leg'),pied=os('Foot');
    function axe(a,b,c,t) {
      const u=t<1?a:b,v=t<1?b:c,f=t<1?t:t-1;
      return [lerp(P[u].x,P[v].x,f),lerp(P[u].y,P[v].y,f),lerp(P[u].z,P[v].z,f)];
    }
    // Partir du sommet du trapèze, longer le grand pectoral, passer
    // sous l'aisselle et revenir par l'omoplate. Les deux pièces restent
    // soudées pendant toute la rotation de la clavicule et de l'humérus.
    const contour=[];
    const bord=(i,j)=>contour.push(buste[i*28+(s===1?7:21)-j]);
    for(let j=0;j<2;j++)bord(15,j);
    for(let i=15;i>10;i--)bord(i,2);
    for(let j=2;j> -2;j--)bord(10,j);
    for(let i=10;i<15;i++)bord(i,-2);
    for(let j=-2;j<0;j++)bord(15,j);
    function manchette(rows,fil,plisse=false,raccorder=false) {
      let debut;
      serie(contour.length,rows,([t,r,clair=1],st,ct,a)=>{
        const [x,y,z]=axe(bras,coude,main,t);
        const rotation=smoothstep(t,-.114,.254);
        const attache=t<.25?[os('Shoulder'),bras,rotation]:
          t>1.8?[coude,main,smoothstep(t,1.84,2.1)]:[bras,coude,smoothstep(t,.79,1.21)];
        const pince=1-smoothstep(abs(t-.98),.04,.36);
        const replis=plisse?pli*(sin(4*a-22*t)+.68*sin(7*a+8*t)+
          1.32*pince*sin(t*53+2*st+.89*ct))*.94:0;
        const poignet=fil===PEAU?smoothstep(t,1.855,2.095):0;
        const deltoide=t<.44?1-.06*smoothstep(t,-.072,.17)*(1-smoothstep(t,.22,.44)):1;
        const mancheFine=homme?lerp(polaire?.715:.831,1,smoothstep(t,.69,2)):.819;
        const rayon=r*deltoide*(1+replis)*(1+(gabarit-1)*.62)*mancheFine;
        const ry=rayon*(1-.246*poignet),rz=rayon*(1+.082*poignet);
        const teinte=fil===HAUT&&panneau&&t<.29?PAN:fil;
        const raccord=1-smoothstep(t,-.012,.36);
        const penombre=.114*max(0,-ct)*(1-smoothstep(t,.06,.379));
        const teteManche=polaire?.0145*max(0,ct):0;
        const i=point(x,y+ct*ry-(.016+.011*max(0,ct)-teteManche)*raccord,z+s*st*rz*(.99+.06*raccord)+.015*raccord,
          teinte,attache,clair+replis*3.45-penombre);
        if(debut==null)debut=i;
      });
      if(raccorder)coudre(contour,debut);
    }
    const brasNu=[[-.151,.074],[-.067,.076],[.032,.073],[.16,.068],[.31,.064],[.54,.059],[.73,.049],[.91,.046],
      [1,.045],[1.08,.044],[1.21,.049],[1.39,.047],[1.65,.039],[1.91,.032],[2,.032],[2.082,.031],[2.153,.024],[2.208,.013],[2.226,.002]];
    if(manche<1)manchette(brasNu.filter(([t])=>!manche||t>manche-.18),PEAU,false,!manche);
    if(manche) {
      const lignes=[[-.161,.082],[-.069,.085],[.035,.082],[.133,.079],[.213,.076],[.289,.073],[.492,.071],
        [.701,.065],[.87,.063],[.936,.058],[1,.062],[1.064,.06],[1.173,.063],[1.34,.059],
        [1.451,.054],[1.62,.054],[1.68,.049],[1.795,.051],[1.855,.05]];
      const r=manche<1?(velo?.061:.073):.043;
      manchette([...lignes.filter(([t])=>t<manche-.107),[manche-.094,r*1.046],
        [manche-.071,r,.82],[manche-.016,r*1.02],[manche,r*.99,.88],[manche+.002,r*.63,.49]],HAUT,true,true);
      if(manche>1) manchette([[manche-.043,.032],[2,.032],[2.082,.031],[2.153,.024],[2.208,.013],[2.226,.002]],PEAU);
      if(polaire)manchette([[1.83,.051,.77],[1.84,.052,.91],[1.985,.046,.83],[1.995,.033,.67]],PAN);
      if(velo||modele==='maillot')manchette([[manche-.092,r*1.07],[manche-.067,r*1.042]],ACCENT);
    }
    if(s===1&&sport){
      const t=manche>1?1.775:1.866;
      const r=manche>1?.055:.036;
      manchette([[t-.064,r],[t+.055,r]],ANTHRACITE);
      const [x,y,z]=axe(bras,coude,main,t);
      ovale(x,y+r*(homme?1:.85),z,.024,.009,.023,NOIR,coude,1,10,5);
    }
    function pantalon(rows,fil,plisse=false) {
      const fourche=rows[0][0]<0;
      serie(20,rows,([t,rx,rz=rx,ombre=1,dz=0],st,ct,a)=>{
        // Chaque jambe reprend un demi-tour de la ceinture. En dedans,
        // les arcs partagent une couture qui descend sous le bassin.
        if(t<0) {
          const dedans=st*s>0;
          const f=1-smoothstep(-t,.01,.09);
          const bord=largeur*(.863*k+.168*f);
          const d=lerp(.102*k,.113*cote,f);
          const x=.003-(dedans?0:st*bord);
          const y=lerp(yBas+.017,P[han].y-.019,f)-f*(dedans?st*st*.075:0);
          point(x,y,-.005+d*ct,BAS,J.Hips,.76+f*.23);
          return;
        }
        const [x,y,z]=axe(han,genou,pied,t);
        const attache=t<.258?[J.Hips,han,smoothstep(t,-.102,.233)]:
          t>1.72?[genou,pied,smoothstep(t,1.88,2.14)]:[han,genou,smoothstep(t,.811,1.187)];
        const pliGenou=1-smoothstep(abs(t-1),0,.22);
        const plis=plisse?pli*(sin(a*7+t*16)+sin(3*a+t*31)+1.83*pliGenou*sin(51*t+1.3*ct+3*st)):0;
        const f=(1+plis)*cote*(homme?1:.928);
        const bande=fil===BAS&&sport&&-st*s>.976;
        // Répartir la couture de la fourche sur le haut des deux cuisses.
        const position=x+s*(homme?-.013:.023)*(1-smoothstep(t,0,.628));
        point(position-st*rx*f,y,z+ct*rz*f+dz,bande?PAN:fil,attache,ombre+plis*3);
      },(i,j)=>fourche&&i===1&&(s===1?j<10:j>=10));
    }
    const jambes=[[-.09],[-.01],[.179,.094,.108,1,-.001],
      [.252,.099,.108,1,.005],[.433,.09,.094,1,.009],[.667,.079,.081],[.828,.065,.067],
      [.928,.062,.066],[1,.058,.064],[1.066,.054,.057],[1.157,.054,.059,1,-.006],
      [1.307,.056,.065,1,-.013],[1.41,.054,.064,1,-.013],[1.59,.043,.049,1,-.01],
      [1.766,.036,.039],[1.89,.034,.036],[2,.035,.036],[2.11,.032,.034]];
    if(short) {
      const r=plage?(maillot?.091:.105):velo?.074:short>.9?.082:.089;
      const peau=maillot?jambes.filter(([t])=>t>.115):[[short-.119,r*.77,r*.8],...jambes.filter(([t])=>t>short-.088)];
      pantalon(peau,PEAU);
      pantalon([...jambes.filter(([t])=>t<short-.09),[short-.08,r*1.03,r*1.08],[short-.028,r,r*1.04],[short,r,r,.85],
        [short+.005,r*.769,r*.76,.6]],BAS,!velo);
      if(velo||plage)pantalon([[short-.068,r*1.1,r*1.13],[short-.039,r*1.069,r*1.082]],ACCENT);
    }else if(legging)pantalon(jambes,BAS);
    else pantalon([...jambes.slice(0,5),[.664,.083,.091],[.85,.077,.081],[.953,.075,.078,.87],
      [1,.074,.08],[1.069,.074,.078],[1.115,.072,.077,.88],[1.221,.067,.077,.96,-.01],
      [1.37,.066,.077,1,-.01],[1.611,.059,.067],[1.794,.054,.06],[1.86,.057,.061,.91],
      [1.904,.053,.058],[1.954,.054,.059],[1.998,.054,.057,.81],[2.012,.037,.039,.71]],BAS,true);
    if(plage){
      // Pied nu, cou-de-pied arrondi, voûte, talon et orteils. Les
      // nageurs utilisent les mêmes trois points de contact que les pas.
      const {x,y,z}=P[pied],f=homme?1:.916;
      serie(18,[[.005,.028,.064,.021],[.013,.044,.101,.049],[.032,.046,.109,.054],
        [.049,.044,.102,.049],[.064,.041,.087,.032],[y-.01,.036,.059,.009],
        [y+.007,.032,.039,0]],([h,w,l,d],st,ct)=>{
        const v=(d+l*ct)*f;
        point(x+f*w*st*(1-.161*(1-ct*ct))+s*v*.065,h,z+v,PEAU,pied,.8+Math.min(.2,3*h));
      },null,true);
      for(let j=0;j<5;j++){
        const d=.014-.0016*j;
        ovale(x+s*(j*.019-.029)*f,.023,z+(.168-.0025*j*j)*f,d,d,.032-.003*j,PEAU,pied,1,7,5);
      }
      continue;
    }
    if(short||legging) {
      const t=velo?1.617:sport?1.78:1.854;
      pantalon([[t,.043,.048],[t+.052,.042,.044],[1.89,.04,.043],[2,.039,.04],[2.104,.036]],SEMELLE);
      if(sport)pantalon([[t+.025,.044,.048],[t+.052,.043,.046]],PAN);
    }
    // Baskets. Volumes du talon, du bout et de la languette distincts.
    // La semelle est plate à l'appui et remonte sous les orteils.
    const {x,y,z}=P[pied], l=homme?1:.91, sens=homme?.105:.041;
    function basket(rows,fil) {
      serie(22,rows,([h,rx,rz,avant,ombre=1],st,ct)=>{
        const dz=(avant+ct*rz)*l;
        const bombe=.021*smoothstep(dz,.128*l,.213*l)+.005*smoothstep(-dz,.031,.067);
        const ex=Math.sign(st)*abs(st)**.763, r=rx*(1+.087*ct-.122*(1-ct*ct));
        point(x+ex*r*l+dz*s*sens,h+bombe,z+dz,fil,pied,ombre);
      },null,fil===ANTHRACITE);
    }
    basket([[.001,.005,.029,.035],[0,.054,.138,.074],[.011,.055,.139,.074]],ANTHRACITE);
    basket([[.009,.055,.139,.074,.85],[.026,.056,.139,.074],[.038,.052,.13,.071]],SEMELLE);
    basket([[.036,.053,.134,.074],[.061,.054,.128,.066],[.078,.052,.115,.052],
      [.093,.051,.094,.035],[y+.008,.048,.067,.009],[y+.013,.039,.054,.007,.69]],TOILE);
    for(const u of [-1,1]) {
      const xx=x+u*.048*l;
      galon([[xx,y*.76,z-.011],[xx+s*.008,.064,z+.049*l],[xx+s*.012,.061,z+.086*l]],
        .006,ACCENT,pied,5);
    }
    for(let j=0;j<4;j++) {
      const dz=(.059+j*.017)*l,b=x+dz*s*sens,h=lerp(y+.012,.086,j/3);
      galon([[b-.029,h-.008,z+dz],[b,h+.001,z+dz+.004],[b+.029,h-.008,z+dz]],
        .0028,SEMELLE,pied,5);
    }
  }
  return finir();
}
