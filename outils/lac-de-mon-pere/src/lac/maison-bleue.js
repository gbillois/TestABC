// Repère de l'emprise BD TOPO. u suit le faîtage vers l'avenue,
// v descend vers la petite rue. Le garage sous appentis EST dans
// l'emprise de 14,00 × 8,40 m, le corps de logis n'en occupe que 10,60 m.
import * as T from 'three';
import {vitrage} from './eclairage.js';

export const angle = Math.atan2(.22146671,.97516793);
const c=Math.cos(angle), s=Math.sin(angle);
export const monde = (u,v) => [-785.875+c*u-s*v,-248.05+s*u+c*v];
export function local(x,z) {
  const dx=x+785.875,dz=z+248.05;
  return [dx*c+dz*s,dz*c-dx*s];
}
export function point(u,v,y) {
  const [x,z]=monde(u,v);
  return new T.Vector3(x,y,z);
}

const solGarage=1.359, toit=9.43, pente=.566, egout=toit-4.2*pente;
const palier=3.48, depart=5.96, pas=.286, marches=15;
export const fin=depart+marches*pas;
export const marche=i=>palier-i*(palier-.884)/marches;
export const numero=u=>T.MathUtils.clamp(1+Math.floor((u-depart)/pas),0,marches);
export function profilMaison(x,z,y) {
  if(x < -803 || x> -772 || z< -260 || z> -226) return y;
  const [u,v]=local(x,z);
  if(u < -13 || u>12 || v< -7 || v>21.38) return y;
  const melange=(a,b,d)=>T.MathUtils.lerp(a,b,1-T.MathUtils.smoothstep(d,0,1));
  // Terrasse et dalle du rez-de-jardin. Faible pente d'écoulement.
  y=melange(y,.937-.016*(u-6.8)-.006*v,
    Math.max((-3.2-u)/1.8,(u-8.62)/1.65,(v-6.43)/2.1,(-v-3.85)/1.2));
  y=melange(y,.88+.006*(10-u),Math.max(3.6-u,u-10.95,-v-5.8,v+4.14));
  // Le dénivelé de la descente est repris par les deux murs de pierre.
  const h=solGarage+.0352*Math.max(0,v-4.18);
  const a=T.MathUtils.smoothstep(v,16.3,20.2);
  y=melange(y,h,Math.max((-9+a*1.54-u)/1.16,(u+3.33)/.92,(v-18.38)/1.72,(-v-2)/2.3));
  // Le rail du coulissant se prolonge à plat derrière la clôture
  // jusqu'au bout de la course, côté haie. L'allée rejoint la rue
  // par un tablier légèrement en éventail.
  return melange(y,1.876,Math.max((-11.64-u)/1.32,(u+2.67)/.91,
    (18.7-v)/1.95,(v-19.51)/1.66));
}

const col=h=>new T.Color(h), bleu=col(0x739bb9), blanc=col(0xf6f5ee), socle=col(0xe4e4dc);
const bois=col(0x84604a), pierre=col(0xd8d4c7), terre=col(0x9b6248), zinc=col(0x939d9d);
const ombre=col(0x49453f), metal=col(0x423e37), vitre=col(0x5b717f);
const penteGarage=u=>3.77+(u+7)*.309;

export function maisonBleue(B,cylAxis) {
  const p=point;
  function bloc(u,v,h,l,d,H,co,pat=0) {
    const [x,z]=monde(u,v);
    B.box(x,h,z,l,H,d,angle,co,pat);
  }
  const tube=(a,b,r,teinte=zinc,pat=0,n=9)=>cylAxis(B,p(...a),p(...b),r,teinte,pat,n);
  const plaquette=(a,b,c,d,co,pat=0)=>B.quad(p(...a),p(...b),p(...c),p(...d),co,pat);

  // La maçonnerie s'arrête aux tableaux. Les vitres et les volets sont
  // en retrait derrière le nu extérieur, sans faces coplanaires.
  function facade(axe,sens,origine,g,d,corniche,baies,pied=.33) {
    const pt=(t,y,r=0)=>axe ? p(origine+sens*r,t,y) : p(t,origine+sens*r,y);
    function panneau(t,y,r,L,H,D,co,pat=0) {
      const q=pt(t,y,r);
      B.box(q.x,y,q.z,L,H,D,angle+axe*Math.PI/2,co,pat);
    }
    const rect=(a,b,bas,haut,co,motif=3,r=0)=>{
      if(b<=a || haut<=bas)return;
      const A=pt(a,bas,r),C=pt(b,haut,r),D=pt(a,haut,r),E=pt(b,bas,r);
      const ha=motif===24?B.data.groundAt(A.x,A.z):0;
      const hb=motif===24?B.data.groundAt(C.x,C.z):0;
      const uv=[[a,bas-ha],[b,bas-hb],[b,haut-hb],[a,haut-ha]];
      if((axe?1:-1)*sens>0)B.quad(A,E,C,D,co,motif,uv);
      else B.quad(D,C,E,A,co,motif,uv.reverse());
    };
    const bornes=[g,d,...baies.flatMap(([t,,w])=>[t-w/2,t+w/2])].sort((a,b)=>a-b);
    // Chaque bande porte au plus deux ouvertures superposées.
    for(let i=1;i<bornes.length;i++){
      const a=bornes[i-1],b=bornes[i];
      if(b-a<.00001)continue;
      let y=pied;
      const mur=h=>{
        rect(a,b,y,Math.min(h,2.104),socle,24);
        rect(a,b,Math.max(y,2.104),h,bleu);
      };
      for(const [t,h,w,H] of baies) if(Math.abs((a+b)*.5-t)<w/2){
        mur(h); y=h+H;
      }
      mur(corniche);
    }
    for(const [t,y,w,h,type='fenetre'] of baies) {
      const l=t-w/2,r=t+w/2,haut=y+h;
      const porte=type==='porte'||type==='entree', garage=type==='garage', bas=type==='cave';
      const seuil=porte||garage;
      const cadre=bas?.102:.133;
      // Ébrasement, appui à rejingot et linteau légèrement saillant.
      for(const x of [l,r]) {
        B.quad(pt(x,y),pt(x,haut),pt(x,haut,-.151),pt(x,y,-.151),pierre,3);
        if(!garage)panneau(x+(x<t?-1:1)*cadre/2,y-.015,.014,cadre,h+.03,.045,pierre,3);
      }
      B.quad(pt(l,haut,0),pt(r,haut),pt(r,haut,-.16),pt(l,haut,-.16),ombre,7);
      if(!garage) {
        panneau(t,haut+.012,.021,w+2*cadre+.043,.139,.069,pierre,3);
        panneau(t,haut+.136,.035,w+2*cadre+.09,.031,.087,socle,7);
      }
      panneau(t,y-(seuil?.051:.105),-.012,w+.241,seuil?.051:.105,.313,pierre,7);
      if(!seuil)panneau(t,y-.123,.088,w+.19,.027,.077,col(0x978f7d),7);
      rect(l,r,y,haut,ombre,0,-.153);
      if(garage) {
        panneau(t,y+.015,-.117,w-.042,h-.065,.043,socle,21);
        panneau(t,y+.049,-.081,w-.134,.046,.026,zinc);
        panneau(t,y+.68,-.064,.135,.029,.083,metal);
        for(const e of [-1,1])panneau(t+e*(w/2-.022),y,-.07,.044,h,.088,socle);
        continue;
      }
      const teinte=type==='porte'?col(0x645f55):blanc;
      const ep=porte?.093:bas?.047:.064;
      for(const x of [l+.5*ep,r-.5*ep])panneau(x,y,-.094,ep,h,.089,teinte);
      for(const yc of [y,haut-ep])panneau(t,yc,-.091,w-.018,ep,.097,teinte);
      const alleg=porte?(type==='porte'?.61:.302):0;
      if(porte) {
        panneau(t,y+.045,-.085,w-.12,alleg,.078,teinte,3);
        panneau(t,y+alleg,-.072,w-.13,.075,.075,teinte);
        panneau(r-.107,y+.956,-.019,.05,.255,.045,metal);
        panneau(r-.156,y+1.079,.012,.144,.024,.047,zinc);
      }
      const n=w>=.92&&!porte?2:1, span=(w-2*ep)/n;
      const lo=y+alleg+ep;
      for(let j=0;j<n;j++){
        const a=l+ep+j*span,b=a+span;
        B.quad(pt(a,lo,-.112),pt(b,lo,-.112),pt(b,haut-ep,-.112),pt(a,haut-ep,-.112),
          vitre,vitrage(16,t,y,origine),[[j/n,0],[(j+1)/n,0],[(j+1)/n,1],[j/n,1]]);
        for(const f of [a+.011,b-.011])panneau(f,lo,-.079,.022,haut-ep-lo,.048,teinte);
      }
      if(!seuil&&!bas){
        for(const x of [l+.017,r-.017])panneau(x,y,-.022,.034,h,.041,socle);
        // Volets ouverts, avec la lame finale et les glissières visibles.
        panneau(t,haut-.116,-.021,w-.014,.113,.029,blanc,12);
        panneau(t,haut-.128,-.017,w-.035,.018,.038,zinc);
      }
    }
  }

  facade(0,1,4.2,-3.6,7,egout,[[.28,1.965,.74,.72,'cave'],[-.99,4.04,1.048,1.746],[1.56,4.593,.655,1.19]]);
  facade(0,-1,-4.2,-3.6,7,egout,[[-.57,2.08,.67,.56,'cave'],[5.055,palier,1.06,2.214,'entree'],[-.645,4.16,1.04,1.556],[3.23,4.283,.566,1.238]]);
  for(const cote of [-1,1]){
    const u=cote===1?7:-3.6;
    const baies=cote===1 ?
      [[-.42,.936,.956,2.091,'porte'],[1.61,2.092,.74,.651,'cave'],[-1.793,4.072,1.055,1.684],[1.805,4.072,1.055,1.684]] :
      [[-3.39,4.343,.728,1.339]];
    // Pignon percé jusqu'au-dessus de l'égout. Le meneau de
    // la baie du comble reste à l'aplomb du faîtage.
    facade(1,cote,u,-4.2,4.2,egout,baies);
    const demi=.554, appui=7.136, haut=8.576, bord=toit-demi*pente;
    facade(1,cote,u,-demi,demi,bord,[[0,appui,1.012,haut-appui]],egout);
    for(const k of [-1,1]){
      const vs=k*demi, ve=k*4.2;
      const tri=(a,b,d)=>{
        if(((b[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(b[1]-a[1]))*cote<0)[b,d]=[d,b];
        B.tri(p(u,...a),p(u,...b),p(u,...d),bleu,3,a,b,d);
      };
      tri([ve,egout],[vs,egout],[vs,bord]);
      tri([vs,bord],[0,toit],[0,bord]);
    }
  }

  // Applique à cage et capot sur la porte du rez-de-jardin.
  function lanterne(u,v,y) {
    bloc(u,v,y-.09,.105,.116,.197,metal);
    tube([u,v,y],[u+.157,v,y],.023,metal);
    const [x,z]=monde(u+.153,v);
    B.cyl(x,y-.07,z,.067,.088,.217,col(0xf8e8bd),25,8);
    (B.data.reverberes??=[]).push({x,y:y+.025,z,hauteur:2.07});
    for(const sign of [-1,1])tube([u+.163,v+.071*sign,y-.076],[u+.163,v+.092*sign,y+.149],.011,metal);
    B.cyl(x,y+.146,z,.136,.029,.091,metal);
    B.cyl(x,y-.145,z,.026,.097,.076,metal);
    B.cyl(x,y+.227,z,.024,.018,.044,metal);
  }
  lanterne(7.033,-.423,3.349);

  // Couverture. Recouvrement des rangs en relief réel au bord des pans.
  // Les UV en mètres restent continus malgré les ressauts de 18 mm.
  const couverture=col(0xa5654a);
  for(const e of [-1,1]){
    const cote=e*4.59;
    const Y=(v,h=0)=>toit-Math.abs(v)*pente+h;
    const L=-3.965, R=7.365, boisGris=col(0x836b57);
    for(let k=0;k<16;k++) {
      const a=cote*k/16,b=cote*(k+1)/16;
      const q=(u,v,h)=>p(u,v,Y(v,h));
      const uv=(u,v)=>[u-L,(4.59-Math.abs(v))*1.15];
      const A=q(L,a,.089),D=q(L,b,.107),C=q(R,b,.107),E=q(R,a,.089);
      B.quad(A,E,C,D,couverture,2,[uv(L,a),uv(R,a),uv(R,b),uv(L,b)]);
      B.quad(D,C,q(R,b,.084),q(L,b,.084),boisGris);
    }
    // Volige, planche de rive, pannes débordantes et gouttière en zinc.
    B.quad(p(L,cote,Y(cote,-.063)),p(R,cote,Y(cote,-.063)),p(R,0,toit-.063),p(L,0,toit-.063),boisGris,4);
    bloc((R+L)/2,cote,Y(cote,-.071),R-L,.09,.158,boisGris,4);
    for(const u of [L,R]) {
      const a=(h,v)=>p(u,v,Y(v,h));
      B.quad(a(-.078,0),a(-.078,cote),a(.099,cote),a(.099,0),boisGris,4);
      tube([u,0,Y(0,.1)],[u,cote,Y(cote,.1)],.067,terre,0,10);
      for(const v of [.25,1.83,3.43,4.16])bloc(u+(u>0?-.2:.2),e*v,Y(v,-.261),.57,.162,.137,bois,4);
    }
    tube([L-.026,cote+e*.072,Y(cote,-.021)],[R+.026,cote+e*.072,Y(cote,-.021)],.078,zinc,0,12);
    for(let i=0;i<18;i++) {
      const u=L+.255+i*.629;
      tube([u,cote+e*.04,Y(cote,-.088)],[u,cote-e*.15,Y(cote,-.088)],.016,metal,0,6);
    }
    for(const u of e===1?[-2.845,6.796]:[6.796]){
      const v=e*4.289;
      const pipe=[[u,e*4.658,Y(cote)],[u,e*4.658,Y(cote,-.177)],[u,v,Y(cote,-.523)],[u,v,.591]];
      for(let i=1;i<pipe.length;i++)tube(pipe[i-1],pipe[i],.047,zinc);
      for(const h of [1.476,3.69,5.956])tube([u,v,h],[u,v,h+.04],.057,ombre);
      tube([u,v,.646],[u,v,1.426],.06,ombre);
    }
  }
  for(let k=0;k<31;k++) {
    const u=-4+11.41*k/31;
    tube([u,0,toit+.099],[u+.369,0,toit+.099],k%2?.142:.146,terre,0,12);
  }
  // Trappe vitrée du versant sud et chatières. Les souches sont sur
  // le versant opposé et non au milieu de l'arêtier.
  function accessoire(u,v,l,d,h,pigment) {
    const haut=(a,b,y)=>p(u+a,v+b,toit-(v+b)*pente+y);
    function cadre(a,b,y,color) {
      B.quad(haut(-a,b,y),haut(a,b,y),haut(a,-b,y),haut(-a,-b,y),color);
    }
    cadre(l+.043,d+.046,.131,metal);
    cadre(l,d,.145,zinc);
    cadre(l-.033,d-.033,h,pigment);
    for(const a of [-l,l])B.quad(haut(a,-d,.145),haut(a,d,.145),haut(a,d,h),haut(a,-d,h),ombre);
    B.quad(haut(-l,d,.145),haut(l,d,.145),haut(l,d,h),haut(-l,d,h),metal);
  }
  accessoire(-1.369,1.616,.285,.321,.217,vitre);
  for(const [u,v] of [[-2.85,3.64],[2.11,1.85],[2.37,3.64],[5.49,3.5]])accessoire(u,v,.1,.132,.209,terre);
  for(const [u,v,h] of [[5.477,-3.137,9.331],[5.042,-2.738,9.468]]){
    const bas=toit-Math.abs(v)*pente-.25;
    bloc(u,v,bas,.404,.411,h-bas,col(0xb57152),8);
    bloc(u,v,h-.037,.438,.455,.051,ombre);
    for(const a of [-.126,.126])for(const b of [-.133,.133])bloc(u+a,v+b,h,.044,.044,.218,metal);
    bloc(u,v,h+.194,.565,.537,.054,col(0xa29785),7);
  }

  // Garage sous appentis, marquise au-dessus de la baie et antenne.
  facade(0,1,4.2,-7,-3.6,3.77,[[-5.354,solGarage,2.445,2.04,'garage']]);
  facade(0,-1,-2.746,-7,-3.6,3.77,[]);
  facade(1,-1,-7,-2.746,4.2,3.77,[]);
  for(const v of [-2.746,4.2]){
    const a=v>0?-3.6:-7,b=v>0?-7:-3.6;
    B.tri(p(a,v,3.77),p(b,v,3.77),p(-3.6,v,penteGarage(-3.6)),bleu,3,[a,3.77],[b,3.77],[-3.6,4.82]);
  }
  const toitBas=(u,v,h)=>p(u,v,penteGarage(u)+h);
  B.quad(toitBas(-7.23,-3.04,.101),toitBas(-7.23,4.423,.101),toitBas(-3.58,4.423,.101),toitBas(-3.58,-3.04,.101),terre,2);
  for(const v of [-3.04,4.423]){
    B.quad(toitBas(-7.23,v,-.082),toitBas(-3.58,v,-.082),toitBas(-3.58,v,.119),toitBas(-7.23,v,.119),col(0x704635),4);
  }
  B.quad(toitBas(-7.23,4.423,-.082),toitBas(-7.23,-3.04,-.082),toitBas(-3.58,-3.04,-.082),toitBas(-3.58,4.423,-.082),bois,4);
  tube([-7.288,-3,3.645],[-7.288,4.47,3.645],.07);
  tube([-7.288,4.08,3.645],[-7.086,4.08,3.347],.051);
  tube([-7.086,4.08,3.347],[-7.086,4.08,1.203],.05);
  bloc(-5.238,4.33,3.728,.281,.217,.092,metal);
  bloc(-5.238,4.34,3.669,.241,.205,.065,col(0xffefd0));
  tube([-6.756,2.17,3.859],[-6.756,2.17,4.773],.033);
  const centre=p(-6.756,2.17,4.793);
  const assiette=new T.Vector3(-.43,.414,.81).normalize();
  const droit=assiette.clone().cross(new T.Vector3(0,1,0)).normalize();
  const haut=droit.clone().cross(assiette);
  const bord=t=>centre.clone().addScaledVector(assiette,.073).addScaledVector(droit,.268*Math.cos(t)).addScaledVector(haut,.322*Math.sin(t));
  for(let i=0;i<24;i++)B.tri(centre,bord(i*Math.PI/12),bord((i+1)*Math.PI/12),blanc,0,[0,0],[1,0],[0,1]);
  cylAxis(B,bord(1.5*Math.PI),centre.clone().addScaledVector(assiette,.26),.012,ombre);

  // Entrée haute, marches orientées vers l'avenue, retour de garde-corps.
  bloc(5.055,-4.891,.646,1.81,1.379,palier-.667,socle,3);
  bloc(5.055,-4.891,palier-.063,1.858,1.406,.063,pierre,7);
  for(let i=1;i<=marches;i++){
    const u=depart+(i-.5)*pas;
    bloc(u,-4.893,.641,pas,1.323,marche(i)-.697,socle,3);
    bloc(u+.007,-4.893,marche(i)-.062,pas+.025,1.363,.062,pierre,7);
  }
  for(const v of [-5.525,-4.262]){
    const premiere=v> -5?7.076:depart;
    const ligne=u=>marche((u-depart)/pas+.45);
    for(const h of [.172,.946])tube([premiere,v,ligne(premiere)+h],[fin,v,ligne(fin)+h],.024,blanc);
    for(let u=premiere;u<fin+.06;u+=pas*.5)tube([u,v,ligne(u)-.087],[u,v,ligne(u)+.945],.013,blanc,0,6);
  }
  for(const [u,v,d,e] of [[4.239,-5.536,depart,-5.536],[4.239,-5.536,4.239,-4.244]]){
    tube([u,v,palier+.931],[d,e,palier+.931],.031,blanc);
    for(let i=0;i<=11;i++){
      const a=u+(d-u)*i/11,b=v+(e-v)*i/11;
      tube([a,b,palier-.011],[a,b,palier+.932],.014,blanc,0,6);
    }
  }
  for(const u of [4.191,5.073,5.956]){
    tube([u,-4.2,5.985],[u,-5.612,5.814],.03,blanc);
    tube([u,-4.24,5.517],[u,-5.187,5.866],.017,blanc);
  }
  tube([4.133,-5.61,5.826],[6.02,-5.61,5.826],.037,blanc);
  plaquette([4.122,-4.202,6.01],[6.035,-4.202,6.01],[6.035,-5.609,5.849],[4.122,-5.609,5.849],col(0xbbc8c3),6);
}
