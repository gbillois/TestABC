// Accès à la base de voile. Emprises IGN en mètres, détails de façade,
// racks et mobilier d'après les vues depuis la chaussée et le stationnement.
import * as T from 'three';
import {dansBase, versJeu} from './basevoile.js';
const V=(x,y,z)=>new T.Vector3(x,y,z), C=hex=>new T.Color(hex);
// (bardage blanc crème : vues de la base depuis l'anse — avant gris beige, qui rendait gris bleu)
const alu=C(0xe9e5da), frame=C(0x65696a), glass=C(0x394451), chalk=C(0xf1f0e5);
const zinc=C(0xc8cbca), spruce=C(0x405e25), dark=C(0x2d393e);
const ground=C(0x80776f);

export function clubAccess(B,group,data,tools) {   // (B est réaffecté plus bas : filtre des appels de dessin)
  const {cylAxis,signMesh,placeSign,rnd,flags}=tools;
  const h=(x,z)=>data.heightAt(x,z);
  const post=(p,q,r=.036,col=frame)=>cylAxis(B,p,q,r,col,0,7,false);
  const sign=(text,w,height,p,nx,nz,bg='#714782')=>{
    const mesh=signMesh(text,{w,h:height,bg,fg:'#fcfcf5'});
    group.add(placeSign(mesh,p.x,p.y,p.z,nx,nz));
  };
  // Rubans subdivisés dans les deux sens : épousent la pente sans couper le sol.
  function ribbon(points,l,r,y,color,pat=1) {
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,0,z)),false,'centripetal');
    const n=Math.ceil(curve.getLength()/.64), m=Math.ceil((r-l)/1.45);
    let prev;
    for(let i=0;i<=n;i++){
      const p=curve.getPointAt(i/n), t=curve.getTangentAt(i/n), row=[];
      for(let j=0;j<=m;j++){
        const s=l+(r-l)*j/m,x=p.x-t.z*s,z=p.z+t.x*s;
        row.push(V(x,h(x,z)+y,z));
        if(i&&j)B.quad(prev[j-1],prev[j],row[j],row[j-1],color,pat);
      }
      if(i && pat===1) for(const j of [0,m]){
        const down=V(0,-.18,0);
        B.quad(prev[j],row[j],row[j].clone().add(down),prev[j].clone().add(down),ground,7);
      }
      prev=row;
    }
    return prev;
  }
  // Un seul niveau pour les raccords bitume-bitume. Les faces verticales
  // masquent les bords du remblai sur la pente de la voie.
  const access=[[-742.6,-289.7],[-732,-290.2],[-724,-291.5],[-717,-296.6],[-713,-303],[-709.5,-315]];
  // Contour unique des deux renfoncements du parking nord. Les profils
  // terminaux s'enfoncent dans le stabilisé, dans l'axe du chemin.
  let profil = ribbon(access,-4.4,4.2,.09,ground);
  const coupes = [
    [-714.6,-322,-702.7,-321],[-715.5,-326.4,-703.1,-325.4],
    [-716.6,-330.3,-704.3,-330.4],[-717.5,-334,-704.1,-334.2],
    [-722.6,-334.2,-704.4,-335.8],[-725,-335.4,-705.1,-338.4],
    [-726.3,-343.1,-704.7,-344.6],[-721,-344.6,-704.7,-346],
    [-720.1,-345.4,-705.3,-348],[-720.1,-346.5,-707,-349.5],
    [-720.4,-348.7,-712.5,-349.6],[-720.9,-349.7,-715.5,-351,.055],
    [-721.3,-351.6,-718.6,-353.6,-.032],
  ];
  for (const [x,z,X,Z,niveau=.09] of coupes) {
    const gauche=profil[0], droite=profil.at(-1), colonnes=profil.length-1;
    const n=Math.ceil(Math.max(Math.hypot(x-gauche.x,z-gauche.z),Math.hypot(X-droite.x,Z-droite.z))/.64);
    for(let i=1;i<=n;i++) {
      const ligne=[];
      for(let j=0;j<=colonnes;j++) {
        const t=j/colonnes, u=i/n;
        const a=T.MathUtils.lerp(T.MathUtils.lerp(gauche.x,droite.x,t),T.MathUtils.lerp(x,X,t),u);
        const b=T.MathUtils.lerp(T.MathUtils.lerp(gauche.z,droite.z,t),T.MathUtils.lerp(z,Z,t),u);
        const y=h(a,b)+T.MathUtils.lerp(gauche.y-h(gauche.x,gauche.z),niveau,u);
        ligne.push(V(a,y,b));
        if(j) {
          const quad=[profil[j-1],profil[j],ligne[j],ligne[j-1]];
          B.quad(...quad,ground,1,quad.map(p=>[p.x,p.z]));
        }
      }
      for(const j of [0,colonnes]){
        const descente=V(0,-.18,0);
        B.quad(profil[j],ligne[j],ligne[j].clone().add(descente),profil[j].clone().add(descente),ground,7);
      }
      profil=ligne;
    }
  }
  ribbon([[-766.8,-316.1],[-763,-311.8],[-761.4,-303.4]],-8.67,4.62,.077,ground);
  ribbon([[-762,-311],[-755.1,-311],[-752.8,-309.8]],-3.54,2.38,.112,ground);
  ribbon([[-742.6,-290],[-739,-290.1],[-733,-290.2]],-5.7,5.8,.101,ground);
  ribbon([[-708,-329],[-702,-324.5],[-694,-318]],-7.5,6.1,.111,ground);
  ribbon(access.slice(1,6),-4.58,-4.37,.154,alu,7);
  ribbon(access.slice(1,6),-3.13,-3.04,.113,chalk,10);
  ribbon(access.slice(0,2),-.05,.05,.121,chalk,10);
  ribbon([[-740,-290],[-739.9,-294.45]],-.19,.19,.159,chalk,10);
  // Cour et parvis entre chaussée et ateliers, puis aire devant le portail.
  ribbon([[-718.8,-294],[-712.6,-301],[-701,-317.2]],-1.6,10.8,.108,ground);
  ribbon([[-725,-291],[-717.1,-290.6],[-709,-286.3]],-3.6,3,.134,ground);
  ribbon([[-706,-334.6],[-697,-334.4],[-690.72,-330.1]],-3.23,2.86,.11,ground);
  ribbon([[-708,-313],[-697,-327],[-694,-333]],-5.3,6,.121,ground);
  ribbon([[-699,-323],[-686,-317]],-4.5,4.4,.155,ground);
  // La promenade qui longe le massif jusqu'au guichet est intégrée
  // au parvis (aire.js). Pas de deuxième route par-dessus le béton.
  ribbon([[-725.62,-292.74],[-720,-294.2],[-714.56,-296.6]],-1.28,1.48,.126,ground);
  for(let i=0;i<5;i++){
    const a=-293.21+i*1.26;
    ribbon([[-726,a],[-724.25,a-.34]],-.3,.3,.139,chalk,10);
  }
  // Marquage vélo et chevrons, peints (pas de texte flottant).
  const line=(x,z,X,Z,w=.06)=>ribbon([[x,z],[X,Z]],-w/2,w/2,.174,chalk,10);
  for(const x of [-727.7,-726.84]) {
    const ring=Array.from({length:17},(_,j)=>[x+.257*Math.cos(j*Math.PI/8),-293.12+.257*Math.sin(j*Math.PI/8)]);
    ribbon(ring,-.039,.039,.135,chalk,10);
  }
  line(-727.7,-293.12,-727.41,-293.6);line(-727.41,-293.6,-726.98,-293.57);
  line(-727.7,-293.12,-727.25,-293.12);line(-727.25,-293.12,-726.98,-293.57);line(-726.84,-293.12,-727.02,-293.73);
  line(-727.41,-293.6,-727.25,-293.12);
  for(let j=0;j<5;j++)line(-713.5+1.6*j,-295.7-2.09*j,-709.2+1.6*j,-292.4-2.09*j,.105);
  // Stationnement face au parvis, deux places accessibles.
  const A=(u,v)=>[-709+u*.793+v*.61,-330+u*.61-v*.793];
  const whiteLine=(a,b)=>line(...a,...b,.115);
  for(const u of [0,2.55,5.1,7.65,10.95,14.25])whiteLine(A(u,0),A(u,5));
  whiteLine(A(0,5),A(14.25,5));
  for(const u of [9.3,12.6]){
    const arc=Array.from({length:17},(_,i)=>A(u+.49*Math.cos(i*.326+.84),2.6+.49*Math.sin(i*.326+.84)));
    ribbon(arc,-.067,.067,.179,chalk,10);
    whiteLine(A(u-.24,3.55),A(u-.08,2.62));
    whiteLine(A(u-.13,2.62),A(u+.58,2.62));
    whiteLine(A(u+.58,2.62),A(u+.83,2.16));
    const [x,z]=A(u-.24,3.71);
    const y=h(x,z)+.181;
    for(let i=0;i<16;i++){
      const p=a=>V(x+.16*Math.cos(a),y,z+.16*Math.sin(a));
      B.tri(V(x,y,z),p(i*.3927),p((i+1)*.3927),chalk,10,[0,0],[1,0],[0,1]);
    }
    for(let i=0;i<3;i++)whiteLine(A(u-1.5+i,0),A(u-1+i,0));
  }
  // Une façade est décrite dans le repère horizontal de son arête.
  function facade(x,z,X,Z,base,n=1) {
    const L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L;
    const nx=n*dz,nz=-n*dx;
    const p=(u,v,d=.18)=>V(x+dx*u+d*nx,base+v,z+dz*u+d*nz);
    const panel=(a,b,y,Y,col,pat=0,d=.18)=>{
      B.quad(p(a,y,d),p(b,y,d),p(b,Y,d),p(a,Y,d),col,pat);
    };
    function window(a,b,y,Y,count,col=glass) {
      panel(a-.07,b+.07,y-.075,Y+.075,frame,0,.2);
      panel(a,b,y,Y,col,6,.224);
      for(let i=0;i<=count;i++){
        const u=a+(b-a)*i/count;
        panel(u-.033,u+.033,y,Y,zinc,0,.244);
      }
      post(p(a,y,.26),p(b,y,.26),.052,zinc);
      post(p(a,Y,.26),p(b,Y,.26),.067,frame);
    }
    function door(a,b,white=false){
      panel(a-.14,b+.14,-.25,3.33,frame,0,.18);
      panel(a,b,-.16,3.23,white?chalk:dark,white?12:11,.21);
      const n=Math.ceil((b-a)/.86);
      for(let i=0;i<=n;i++) {
        const x=a+(b-a)*i/n;
        panel(x-.054,x+.054,-.18,3.28,white?alu:frame,0,.232);
      }
      if(white)for(const y of [1.01,2.06,3.2])panel(a,b,y,y+.061,alu,0,.245);
      else window(a,b,2.49,3.09,n);
    }
    return {p,panel,window,door,L,nx,nz};
  }
  // Les bâtiments de la base viennent désormais de la maquette du propriétaire (basevoile.js) : les façades et ateliers
  // faits à la main ci-dessous ne sont plus construits ; leurs emprises BD TOPO sont écartées (sheds).
  const sheds=new Set();
  for(const b of data.buildings){
    const r=b.r; if(!r||r.length<3)continue;
    const cx=r.reduce((a,p)=>a+p[0],0)/r.length, cz=r.reduce((a,p)=>a+p[1],0)/r.length;
    if(dansBase(cx,cz,1.5))sheds.add(b);
  }
  // l'enseigne du mur A01 (côté lac) : panneau violet « Base de Voile / Jean-Marie Savet », X 8,80 à 12,85, Z 2,43 à 3,25
  {
    const [x,z]=versJeu(10.83,-.06), A=52.4*Math.PI/180;
    sign(['Base de Voile','Jean-Marie Savet'],4.05,.82,V(x,1+2.84,z),Math.sin(A),Math.cos(A),'#632d72');
  }
  if(false){
  const g=Math.min(...[[-699.5,-283.4],[-680.2,-315.3],[-690.2,-323],[-706.3,-288.6]].map(q=>h(...q)));
  // Normale ouest (dz, -dx) : vers le parking.
  const wing=facade(-689.6,-317,-702.2,-300.8,g,-1);
  wing.window(1.3,3.7,1.98,2.57,2);
  wing.panel(4.4,5.75,-.1,2.74,alu,11);
  for(const a of [6.8,10.5,14.2])wing.window(a,a+2.8,1.98,2.53,3);
  wing.door(15.8,20.46,true);
  for(const [a,back] of [[14.34,'#268797'],[13.39,'#5274a2']])
    sign(['VOILE','École du lac'],.83,1.98,wing.p(a,1.62,.31),wing.nx,wing.nz,back);
  // Avancée de l'atelier et couvertine en zinc.
  const topCorner=wing.p(17.93,4.12,-1.7);
  B.box(topCorner.x,topCorner.y,topCorner.z,5.7,.64,4.02,Math.atan2(16.2,-12.6),zinc,11);
  B.box(topCorner.x,topCorner.y+.64,topCorner.z,5.8,.08,4.14,Math.atan2(16.2,-12.6),frame);
  const south=facade(-706.3,-288.6,-698.9,-298.2,g);
  south.window(.82,6.35,2.11,2.77,5);
  south.door(7.5,11,true);
  const end=facade(-699.5,-283.4,-706.3,-288.6,g);
  sign(['Base de Voile','Lac de Vaivre'],4.45,1.18,end.p(4.65,3.35,.24),end.nx,end.nz);
  end.window(3,8.15,2.08,2.62,4);
  end.panel(.81,2,-.12,2.65,alu,11);
  const middle=facade(-702.2,-300.8,-698.9,-298.2,g,-1);
  sign(['Tous à l’eau !'],2.95,.96,middle.p(2.1,3.24,.21),middle.nx,middle.nz,'#518cb1');
  for(let i=0;i<3;i++) {
    const p=wing.p(12+i*1.16,3.8,-1.92);
    post(p,p.clone().add(V(.19,1.18,0)),.053,alu);
  }
  const chimney=wing.p(4,4.1,-3);
  B.box(chimney.x,chimney.y,chimney.z,.87,1.25,.97,.65,zinc,3);
  B.box(chimney.x,chimney.y+1.25,chimney.z,1.21,.1,1.25,.65,frame);
  for(const k of [-.25,.25])B.cyl(chimney.x+k,chimney.y+1.33,chimney.z,.13,.14,.29,frame);
  // Mât, girouette et aérateurs au-dessus de l'atelier.
  const mast=wing.p(1.38,4,-4.75);
  const up=mast.clone().add(V(0,4.14,0));
  post(mast,up,.032,alu);
  post(up.clone().add(V(-.31,-.08,-.14)),up.clone().add(V(.31,-.08,.14)),.046,frame);
  for(const s of [-1,1]) post(up.clone().add(V(0,-.55,0)),mast.clone().add(V(0,0,s*1.41)),.008,frame);
  // Deux ateliers à toit plat. Les volumes remplacent les toits génériques.
  // (photos de la base, vues du lac et de la pelouse : volumes bas à toit plat en enduit blanc lisse, fine corniche,
  // longues fenêtres en bandeau à cadres blancs et vitres bleutées, portes vitrées alu ; avant : bardage zinc gris aveugle)
  const enduit=C(0xece8de), corniche=C(0xdedad0), vitreBleue=C(0x4a6690), cadreBlanc=C(0xf4f3ee), aluSombre=C(0x5b6168);
  function shed(ring,y,height) {
    for(let i=0;i<ring.length;i++){
      const a=ring[i], b=ring[(i+1)%ring.length], f=facade(...a,...b,y);
      f.panel(0,f.L,-.94,height,enduit,3,0);
      f.panel(0,f.L,height,height+.32,corniche,3,0);
      f.panel(0,f.L,height+.32,height+.38,cadreBlanc,0,-.04);
      if(f.L<4.5)continue;
      // les ouvertures, dessinées des deux côtés du mur (l'un est caché dedans) : bandeau de fenêtres et porte vitrée
      const deux=(u0,u1,y0,y1,col,pat=0)=>{ for(const d of [.03,-.03]){ f.panel(u0,u1,y0,y1,col,pat,d); f.panel(u1,u0,y0,y1,col,pat,d); } };
      const n=Math.max(1,Math.floor((f.L-2)/7));
      for(let k=0;k<n;k++){
        const c0=f.L*(k+.5)/n, w=Math.min(5.2,f.L/n-1.6);
        if(k===n-1&&f.L>9){
          // porte vitrée à deux vantaux, cadre alu sombre
          deux(c0-1.2,c0+1.2,-.05,2.3,aluSombre);
          deux(c0-1.1,c0+1.1,.05,2.2,glass,6);
          deux(c0-.03,c0+.03,.05,2.2,aluSombre);
          continue;
        }
        deux(c0-w/2-.07,c0+w/2+.07,1.0,2.3,cadreBlanc);
        deux(c0-w/2,c0+w/2,1.07,2.23,vitreBleue,6);
        const m=Math.max(2,Math.round(w/1.2));
        for(let j=1;j<m;j++){ const u=c0-w/2+w*j/m; deux(u-.03,u+.03,1.07,2.23,cadreBlanc); }
      }
    }
    const poly=ring.map(q=>new T.Vector2(...q));
    for(const tri of T.ShapeUtils.triangulateShape(poly,[])){
      const [a,b,c]=tri.map(i=>V(ring[i][0],y+height,ring[i][1]));
      B.tri(a,b,c,frame,7,[0,0],[1,0],[0,1]);
    }
  }
  for(const b of data.buildings){
    const [x,z]=b.r[0];
    if(!((x===-684.1 && z===-324.5)||(x===-681.7 && z===-354.1)||(x===-699.4 && z===-351.1)))continue;
    sheds.add(b);
    const ring=b.r.slice(0,-1);
    shed(ring,1.21,b.h);
    // (portes et fenêtres de ces ateliers : posées par shed() sur leurs vrais murs ; les anciennes, sur des lignes de
    // façade tracées à la main, sortaient du bâtiment de travers)
  }
  }
  // Tout ce qui suit (racks, clôtures, haies, mâts, arbustes) a été placé contre les anciens volumes : on écarte ce qui
  // tomberait dans les murs de la maquette (40 cm de marge) en filtrant les appels de dessin.
  {
    const dedans=(x,z)=>dansBase(x,z,.4), B0=B;
    const moy=(...pts)=>[pts.reduce((a,p)=>a+p.x,0)/pts.length,pts.reduce((a,p)=>a+p.z,0)/pts.length];
    B=Object.create(B0);
    B.box=(x,y,z,...r)=>dedans(x,z)?undefined:B0.box(x,y,z,...r);
    B.blob=(x,y,z,...r)=>dedans(x,z)?undefined:B0.blob(x,y,z,...r);
    B.cyl=(x,y,z,...r)=>dedans(x,z)?undefined:B0.cyl(x,y,z,...r);
    if(B0.tuft)B.tuft=(x,y,z,...r)=>dedans(x,z)?undefined:B0.tuft(x,y,z,...r);
    B.quad=(a,b,c,d,...r)=>dedans(...moy(a,b,c,d))?undefined:B0.quad(a,b,c,d,...r);
    B.tri=(a,b,c,...r)=>dedans(...moy(a,b,c))?undefined:B0.tri(a,b,c,...r);
  }
  // Supports galvanisés et coques retournées, dessous et liston distincts.
  function rack(x,z,a,count) {
    const y=h(x,z)+.14, dx=Math.cos(a), dz=Math.sin(a);
    const P=(u,v,w)=>V(x+u*dx-w*dz,y+v,z+u*dz+w*dx);
    for(const u of [-1.4,1.4])for(const w of [-.71,.71])post(P(u,-.12,w),P(u,2.86,w),.038,alu);
    for(let k=0;k<count;k++){
      const v=.19+k*.66;
      for(const u of [-1.4,1.4])post(P(u,v,-.72),P(u,v,.72),.04,alu);
      for(const side of [-1,1]){
        for(let i=0;i<16;i++){
          const section=t=>{
            const u=t*4.06-2.03, w=side*(.04+.56*Math.pow(Math.sin(Math.PI*t),.55));
            const lift=.12*(2*t-1)**2;
            return [P(u,v+lift,w),P(u,v+.17+lift,w*.96),P(u,v+.32+lift,w*.61),P(u,v+.38+lift,0)];
          };
          const A=section(i/16),D=section((i+1)/16);
          for(let j=0;j<3;j++)B.quad(A[j],D[j],D[j+1],A[j+1],j===0&&k%3===1?C(0x8c9fb4):chalk);
          post(A[0],D[0],.021,frame);
        }
      }
    }
  }
  rack(-709.9,-292,.65+Math.PI/2,4);
  rack(-705.4,-288.9,.61,4);
  rack(-709.5,-280.4,.66,3);
  function fence(x,z,X,Z,height,gate=false) {
    const f=facade(x,z,X,Z,0);
    const p=(u,v)=>{const a=f.p(u,v,0);a.y+=h(a.x,a.z)+.14;return a;};
    const n=Math.ceil(f.L/(gate?.166:2.05));
    const metal=gate?C(0xe4ddbb):frame;
    for(let i=0;i<=n;i++){
      const end=i===0||i===n;
      post(p(f.L*i/n,-.02),p(f.L*i/n,height+(end?.17:0)),end?.077:gate?.027:.04,metal);
    }
    for(const v of [.09,height])post(p(0,v),p(f.L,v),gate?.06:.025,metal);
    if(!gate)for(let i=0;i<f.L;i+=.135)post(p(i,.095),p(i,height),.0076,frame);
  }
  // la grille d'entrée de la base : un vantail animé (portes.js), dessiné à part
  tools.portes?.push({hinge: [-712.8, -289.4], end: [-714.4, -282.8], y: h(-713.6, -286.1) + .0, style: 'grille', hauteur: 1.5, dedans: [-700, -286], nom: 'grille-base'});
  fence(-714.4,-282.8,-712.5,-274.1,1.52);
  fence(-712.8,-289.4,-707.6,-295.8,1.5);
  // Limite des places réservées et haie de thuya devant le bardage.
  const key=signMesh([],{w:.47,h:.47,bg:'transparent',picto(c,w,h){
    c.fillStyle='#255592';c.strokeStyle='#c42821';c.lineWidth=w*.091;
    c.beginPath();c.arc(w*.5,h*.5,w*.439,0,Math.PI*2);c.fill();c.stroke();
    for(const a of [-.29,.29]){c.beginPath();c.moveTo(w*(.5-a),h*.21);c.lineTo(w*(.5+a),h*.79);c.stroke();}
  }});
  const stopH=h(-695.9,-325.85);
  post(V(-695.9,stopH,-325.85),V(-695.9,stopH+1.343,-325.85),.026,alu);
  group.add(placeSign(key,-695.93,stopH+1.14,-325.84,-.91,.413));
  for (let i=0;i<15;i++) {
    const x=-696.3+2.4*rnd(),z=-320.03+.86*rnd();
    B.blob(x,h(x,z)+1.22,z,.538,1.228+.24*rnd(),.513,C(0x54652c),rnd);
  }
  // Mât du parking et fanion de l'entrée, toile galbée et ourlet.
  function flag(x,z,height,tricolor) {
    const y=h(x,z), tilt=tricolor ? 0 : .19;
    post(V(x,y,z),V(x+tilt*height,y+height,z),.052,frame);
    flags.add(x+tilt*height,y+height-.05,z,tricolor?2.16:1.04,tricolor?1.46:2.76,tricolor?'france':'blanc',tilt,!tricolor);
  }
  flag(-710.8,-293.4,6.2,false);flag(-693.8,-326.4,8.15,true);
  // Grillage de la propriété qui suit le coude de la route.
  const panels=[[-729.46,-295.44],[-736,-296],[-740.4,-298.6],[-741.3,-306.5],[-742.6,-312.5],
    [-744.7,-317.1],[-747.56,-321.4],[-751.8,-325.6],[-753.68,-329.2],[-754.72,-334.43]];
  for(let i=1;i<panels.length;i++){
    const f=facade(...panels[i-1],...panels[i],0),n=Math.ceil(f.L/2.35);
    const loc=(s,y)=>{const a=f.p(s,y,0); a.y+=h(a.x,a.z);return a;};
    for(let j=0;j<n;j++){
      const a=j*f.L/n,b=(j+1)*f.L/n;
      B.quad(loc(a,-.08),loc(b,-.08),loc(b,1.76),loc(a,1.76),C(0xe9e4d4),11);
      post(loc(a,0),loc(a,1.84),.066,dark);
      for(const y of [.15,1.13,1.75])post(loc(a,y),loc(b,y),.031,dark);
    }
  }
  const x=-740.912,z=-300.27,y=h(x,z);
  post(V(x,y,z),V(x,y+3.1,z),.045,alu);
  const marker=signMesh([],{w:2.16,h:.49,bg:'#194494',picto(c,w,h){
    c.fillStyle='#eee';
    for(let i=0;i<4;i++){const u=i*w/4;c.beginPath();c.moveTo(u,h*.5);
      for(const [a,b] of [[.5,0],[1,0],[.5,.5],[1,1],[.5,1]])c.lineTo(u+a*w/4,b*h);
      c.fill();}
  }});
  group.add(placeSign(marker,x,y+1.04,z+.12,-.23,1));
  const zone=signMesh([],{w:.66,h:.697,bg:'#edf0ed',picto(c,w,h){
    c.fillStyle=c.strokeStyle='#282d32';c.lineWidth=.039*w;
    c.strokeRect(4,4,w-8,h-8);
    c.font='bold '+Math.round(w*.12)+'px Arial'; c.textAlign='center';
    c.fillText('FIN DE ZONE',.5*w,.166*h);
    c.beginPath();c.arc(w*.5,h*.547,.255*w,0,Math.PI*2);c.stroke();
    c.font='bold '+Math.round(w*.266)+'px Arial'; c.fillText('30',.5*w,.633*h);
    for(const t of [0,.054,.108]){
      c.lineWidth=.018*w;c.beginPath();c.moveTo(.014*w,h*(1-t));c.lineTo(w*(.828-t),.197*h);c.stroke();
    }
  }});
  group.add(placeSign(zone,x,y+1.79,z+.11,-.23,1));
  const stop=signMesh(['STOP'],{w:.689,h:.689,bg:'transparent',sizes:[.319],picto(c,w,h){
    c.beginPath();
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+Math.PI/8;
      c.lineTo(w*(.5+.493*Math.sin(a)),h*(.5+.493*Math.cos(a)));
    }
    c.closePath();c.fillStyle='#be2c30';c.fill();
    c.strokeStyle='#f8f6ea';c.lineWidth=.036*w;c.stroke();
  }});
  group.add(placeSign(stop,x+.059,y+2.56,z+.092,.542,.843));
  // Réseau aérien, câbles légèrement fléchis entre les supports.
  const poles=[[-737.14,-294.93,7.59],[-755.78,-318.53,7.51],[-765.5,-335,7.8]];
  let last;
  for(const [x,z,height] of poles){
    const y=h(x,z);B.cyl(x,y-.05,z,.14,.088,height,frame,7,9);
    const a=V(x,y+height-.2,z);
    if(last)for(const d of [0,.28]){
      const at=t=>last.clone().lerp(a,t).add(V(0,-d-2.7*t*(1-t),d));
      for(let j=0;j<20;j++)post(at(j/20),at((j+1)/20),.013,dark);
    }
    last=a;
  }
  // Le talus accompagne le bord courbe de la voie d'accès.
  for(let i=0;i<37;i++){
    const t=i/36, x=-738.3+t*10.1,z=-283.04-.62*Math.cos(t*2.7)+.75*(rnd()-.5),y=h(x,z);
    B.blob(x,y+.535,z,.65+.44*rnd(),.82+.45*rnd(),.82,C(0x52632b).multiplyScalar(.62+.67*rnd()),rnd);
    for(let side of [-1,1])B.tuft(x,y+.06,z+side*.8,.79+.52*rnd(),.45,C(0x778049),rnd,86);
  }
  // Buissons du terre-plein, haie basse et bordure de la placette.
  for(let i=0;i<38;i++){
    const t=i/38, x=-739+6*t+(rnd()-.5)*2,z=-282+15*t;
    B.blob(x,h(x,z)+.42,z,.66+.74*rnd(),.38+.63*rnd(),1.1,C(i%4?0x64732b:0x4d612c),rnd);
  }
  for(let i=0;i<18;i++){
    const x=-741.27+i*.189,z=-315+i;
    const red = i>5 && i<10, height = red ? 1.73 : 1.17+.28*rnd();
    B.blob(x,h(x,z)+height,z,1.49,height,1.54,C(red ? 0x69223a : 0x394d29),rnd);
  }
  for(const [x,z,r,hei] of [[-694,-326,2.25,1.5],[-686,-320,1.2,2.1],[-720,-283.6,2.1,1.35],[-715,-280,2.3,1.6],[-688,-322.6,1.4,2.6],[-692,-332,1.7,1.25],[-704,-337,2.4,1.5],[-706,-336,1.75,1.5]]){
    for(let i=0;i<12;i++){
      const a=2.4*i,u=x+Math.sin(a)*r*rnd(),v=z+Math.cos(a)*r*rnd();
      B.blob(u,h(u,v)+hei*.39,v,.47+rnd()*.6,hei*(.23+.46*rnd()),.76,spruce.clone().multiplyScalar(.64+.93*rnd()),rnd);
    }
  }
  return sheds;
}
