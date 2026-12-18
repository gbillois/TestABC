// Sillage local. La grille se décale sur des mailles entières du lac.
// Elle ne pivote pas avec la coque : après un virement, la trace reste
// sur le bord précédent et les ondes continuent de s'y propager.
import * as T from 'three';
import {deg} from './props/outils.js';

const clamp=T.MathUtils.clamp;
const lerp=T.MathUtils.lerp;
const byte=x=>clamp(Math.round(x),0,255);

export function createTrail(low=false) {
  const N=low?144:256, dx=low?.204:.14, scale=1/dx, span=N*dx;
  const count=N*N, step=1/45;
  // h en mètres, v = variation de hauteur en un pas de temps.
  const h=new Float32Array(count), v=new Float32Array(count);
  const foam=new Float32Array(count), absorb=new Float32Array(count);
  const packed=new Uint8Array(count*4);
  const map=new T.DataTexture(packed,N,N);
  map.minFilter=map.magFilter=T.LinearFilter;
  map.generateMipmaps=false;
  map.needsUpdate=true;
  const rect=new T.Vector4(0,0,1/span,0);
  let live=false, lastX=0,lastZ=0,lastTime=0,previousBoat;
  let left=0,top=0, time=0, lag=0, cx=0,cz=0;
  for(let z=0;z<N;z++)for(let x=0;x<N;x++){
    const d=Math.min(x,z,N-1-x,N-1-z)*dx;
    absorb[x+z*N]=.991*(1-.38*Math.max(0,1-d/2.6)**2);
  }

  function translate(arr,di,dj){
    const shift=dj*N+di;
    // copyWithin accepte les recouvrements. Effacer les bords réintroduits.
    if(shift>=0) arr.copyWithin(0,shift);
    else arr.copyWithin(-shift,0,count+shift);
    if(dj>0)arr.fill(0,(N-dj)*N);
    if(dj<0)arr.fill(0,0,-dj*N);
    const start=di>0?N-di:0, end=di>0?N:-di;
    if(di)for(let k=0;k<count;k+=N)arr.fill(0,k+start,k+end);
  }
  function snap(x,z,reset){
    const nx=Math.round(x*scale)-N/2,nz=Math.round(z*scale)-N/2;
    const di=nx-left,dj=nz-top;
    if(reset||Math.abs(di)>N/2||Math.abs(dj)>N/2){
      h.fill(0);v.fill(0);foam.fill(0);
    }else if(di||dj){
      translate(h,di,dj);translate(v,di,dj);translate(foam,di,dj);
    }
    left=nx;top=nz;
    rect.set((nx-.5)*dx,(nz-.5)*dx,1/span,1);
  }

  // Empreinte compacte. La dépression au creux de la carène suit le bateau,
  // une impulsion dans v s'en éloigne. L'écume, elle, persiste en surface.
  function press(x,z,radius,level,push,bubbles) {
    const r=Math.max(1.47,radius*scale);
    const x0=Math.max(1,Math.floor(x-r)), x1=Math.min(N-2,Math.ceil(x+r));
    const z0=Math.max(1,Math.floor(z-r)), z1=Math.min(N-2,Math.ceil(z+r));
    const inv=1/(r*r);
    for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
      const q=1-((x-i)**2+(z-j)**2)*inv;
      if(q<=0)continue;
      const b=q*q,k=j*N+i;
      h[k]+=(level-h[k])*b*.51;
      v[k]=v[k]*(1-.29*b)+push*b;
      foam[k]=Math.max(foam[k],bubbles*(b*.67+q*.33));
    }
  }

  function disturb(s,u,x,z,reste){
    const d=s.heading*deg,fx=Math.sin(d),fz=-Math.cos(d);
    const seed=(a,b,r,y,p,f)=>press(x+(fx*a-fz*b)*scale,z+(fz*a+fx*b)*scale,r,y,p,f);
    const L=s.length, B=s.beam;
    const paddle=s.id==='kayak', cat=s.id==='dart', prop=s.type==='moteur', pedalo=s.type==='pédales';
    const drive=clamp(Math.abs(u)*.385,0,1);
    const heavy=drive*(paddle?.43:cat?.69:1)+.71*clamp((Math.abs(u)-2.85)/9.6,0,1);
    const aft=u<0?-1:1, trim=s.planing||0;
    const bow=L*aft*(.385-.276*trim), stern=-L*aft*.452;
    const turbulence=(.625+.235*Math.sin(time*17)+.14*Math.sin(time*39));
    const radius=paddle?.224:cat?.296:pedalo?.258:.326+B*.074;
    if(heavy>.001){
      // Distinguer les deux flotteurs du catamaran et du pédalo.
      for(let j=0;j<(cat||pedalo?2:1);j++){
        const a=(j?1:-1)*(cat?1.063:pedalo?.459:0);
        seed(bow,a,radius*1.41,.054*heavy,.00265*heavy,.44*heavy);
        seed(bow-.69*aft,a,radius*1.625,-.034*heavy,-.0027*heavy,.16*heavy);
        for(const side of [-1,1]){
          const lateral=cat?.137:pedalo?.185:Math.min(B*.41,.83);
          const f=heavy*(1+clamp(s.heel*side*1.97,-.6,.6));
          seed(bow-.38*aft,a+side*lateral,radius,.036*f,.002*f,(.5+.45*trim)*f);
          seed(stern,a+side*(lateral+.088),radius*.93,-.023*f,-.0017*f,.534*f);
          seed(stern-.191*aft,a+side*(lateral+.19),radius*1.39,.032*f,.0027*f,.32*f*turbulence);
        }
      }
    }
    if(paddle&&s.bladeWet>.005){
      const f=s.bladeWet;
      const side=s.bladeSide;
      // Coordonnées du bout de pale dans le repère horizontal de la coque.
      seed(s.bladeX,s.bladeZ,.306,-.016*f,-.0093*f,.653*f);
      seed(s.bladeX-.23,side*1.13,.37,.025*f,.0042*f,.336*f);
    }
    if(pedalo){
      // Six aubes par tour. Reconstituer la phase à chacun des sous-pas
      // de la grille, même quand deux frappes tombent sur la même image.
      const phase=(s.phase-reste*s.cadence)*6;
      const f=Math.abs(s.throttle), coup=(.5+.5*Math.cos(phase))**3;
      const sens=Math.sign(s.throttle), bras=.114*Math.sin(phase*.5);
      seed(-1.22,bras,.326,-.029*coup*f,-.006*f*coup,.51*f*coup);
      seed(-1.22-.31*sens,-bras,.401,.026*coup*f,.0043*f*Math.sin(phase),.32*f*(.34+coup));
    }
    if(prop){
      const f=Math.abs(s.throttle);
      for(let j=0;j<4;j++){
        const b=Math.sin(18*time+j)*.104+j*(.094*s.rudder+.038*Math.cos(time*16));
        const force=f*(1-j*.128);
        seed(-L*.447-.527-j*.225*aft,b,.436+.091*j,force*.058*Math.sin(j+time*22),
          .012*force*Math.sin(time*39+j*.68),.89*force*(1.07+.45*turbulence));
      }
    }
  }

  function advance(speed){
    // Courant inférieur à 1/racine(2) même à plein régime. La célérité du
    // paquet donne des bras en V plus serrés quand le canot déjauge.
    const C=clamp(.967+.262*Math.abs(speed),.967,3.8)*step*scale;
    const c2=C*C;
    for(let j=1;j<N-1;j++){
      const end=(j+1)*N-1;
      for(let i=j*N+1;i<end;i++){
        v[i]=(v[i]+c2*(h[i-1]+h[i+1]+h[i-N]+h[i+N]-4*h[i]))*absorb[i];
      }
    }
    // Diffusion modérée de l'écume : le bouillonnement de l'hélice s'élargit
    // et se dissipe, les fins sillages de dériveur se perdent plus vite.
    for(let i=N+1;i<count-N-1;i++){
      h[i]=(h[i]+v[i])*(.45+.55*absorb[i]);
      if(foam[i]>.003||foam[i-1]+foam[i+1]+foam[i-N]+foam[i+N]>.023)
        foam[i]=(.783*foam[i]+.051*(foam[i-1]+foam[i+1]+foam[i-N]+foam[i+N]))*absorb[i];
      else foam[i]=0;
    }
  }
  function encode(){
    const gain=119*.5*scale/.54;
    for(let i=N+1;i<count-N-1;i++){
      const k=i*4;
      packed[k]=byte(128+(h[i+1]-h[i-1])*gain);
      packed[k+1]=byte(128+(h[i+N]-h[i-N])*gain);
      packed[k+2]=byte(255*foam[i]);
      packed[k+3]=byte(128+h[i]*749);
    }
    map.needsUpdate=true;
  }
  function update(dt,s) {
    if(!s&&!live)return;
    const reset=s&&(!live||s.id!==previousBoat||Math.hypot(s.x-lastX,s.z-lastZ)>4.4);
    if(reset){
      live=true;
      lag=0; lastX=cx=s.x; lastZ=cz=s.z; time=0;
    }
    if(s){
      const a=s.heading*deg, offset=clamp(s.u*1.8,-4,span*.216);
      cx=T.MathUtils.damp(cx,s.x-Math.sin(a)*offset,6,dt);
      cz=T.MathUtils.damp(cz,s.z+Math.cos(a)*offset,6,dt);
      snap(cx,cz,reset);
      lastTime=time;
    }else if(time-lastTime>5.85){
      live=false;rect.w=0;return;
    }
    lag+=dt;
    const steps=Math.min(6,Math.floor(lag/step));
    if(!steps&&!reset)return;
    for(let i=1;i<=steps;i++){
      time+=step;lag-=step;
      advance(s?.u||0);
      if(s)disturb(s,s.u,lerp(lastX,s.x,i/steps)*scale-left,lerp(lastZ,s.z,i/steps)*scale-top,lag);
    }
    if(s){lastX=s.x;lastZ=s.z;}
    previousBoat=s?.id;
    encode();
  }
  return {map,rect,update};
}
