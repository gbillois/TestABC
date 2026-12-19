import * as T from 'three';
import {court,parc} from './aires-stade.js';
import {mobilier} from './mobilier.js';

const vert=0x284d3d,vertClair=0x34614b,ivoire=0xe6e1d0;
const {sin,cos,PI}=Math;

// Les portes basses sont décalées vers les angles. Laisser de la place
// entre l'enceinte extérieure et les panneaux du terrain multisport.
export function cityStade(data,low){
  const B=mobilier(data,low,'terrain-multisport');
  const {m,repere,obstacle,panneau,cloture,poteau,banc,poubelle}=B;
  const {x,z,a,l,p:largeur}=court;
  const p=repere(x,z,a),u=l/2,v=largeur/2;
  const boite=(r,h,t,d,e,f,c)=>m.box(p(r,h,t),[d,e,f],c,'trim',0,[0,-a,0]);
  cloture(parc,1.58,'grille',2.57);
  function paroi(r0,t0,r1,t1,h,bas=.081){
    const L=Math.hypot(r1-r0,t1-t0),n=Math.ceil(L/2.39);
    const q=(i,dy=0)=>p(r0+(r1-r0)*i/n,dy,t0+(t1-t0)*i/n);
    obstacle(q(0),q(n),h,.115,'palissade du city');
    for(let i=0;i<=n;i++){
      const [x,y,z]=q(i);
      m.cylinder([x,y-.035,z],[x,y+h+.051,z],.05,vert,'trim',7);
      if(!i)continue;
      for(const dh of [bas,h]){
        m.cylinder(q(i-1,dh),q(i,dh),.034,vertClair,'trim',6);
      }
      panneau(q(i-1),q(i),bas,h);
      if(bas<.2){
        const d=Math.min(1.055,h);
        for(let j=1,k=Math.ceil(L/n/(low?.236:.112));j<k;j++){
          const t=i-1+j/k;
          m.cylinder(q(t,bas),q(t,d),low?.022:.014,vert,'trim',5);
        }
        m.cylinder(q(i-1,d),q(i,d),.039,vert,'trim',6);
      }
    }
  }
  for(const s of [-1,1]){
    paroi(-u,s*v,-9.93,s*v,1.73);
    paroi(-8.52,s*v,8.52,s*v,1.131);
    paroi(9.93,s*v,u,s*v,1.73);
    paroi(s*u,-v,s*u,-1.512,3.98);
    paroi(s*u,1.512,s*u,v,3.98);
    paroi(s*u,-1.512,s*u,1.512,4.41,2.046);
    for(const t of [-1,1]){
      paroi(s*u,1.512*t,s*(u+.954),1.512*t,2.037);
      boite(s*u,1.017,1.488*t,.115,2.067,.095,vertClair);
      m.cylinder(p(s*u,2.03,1.54*t),p(s*(u+.96),1.992,1.54*t),.046,vert,'trim',7);
    }
    paroi(s*(u+.954),-1.512,s*(u+.954),1.512,2.035);
    boite(s*u,2.064,0,.136,.116,3.18,vertClair);
    // Panneau et cercle des paniers, cône ajouré du filet.
    for(const t of [-.45,.45]){
      boite(s*(u-.275),3.124,t,.609,.082,.08,vert);
      m.cylinder(p(s*u,2.346,t),p(s*(u-.572),3.1,t),.035,vert,'trim',7);
    }
    boite(s*(u-.602),3.351,0,.079,1.058,1.74,0xa44930);
    for(const [w,h] of [[1.624,.948],[.581,.444]]){
      const y=w>1?3.348:3.214;
      for(const d of [-1,1]){
        boite(s*(u-.652),y+d*h*.5,0,.022,.035,w,ivoire);
        boite(s*(u-.652),y,d*w*.5,.023,h,.039,ivoire);
      }
    }
    boite(s*(u-.72),2.964,0,.16,.098,.189,0xa33b22);
    const r=s*(u-1.021);
    m.add(new T.TorusGeometry(.23,.015,6,20).rotateX(PI/2),0xbc3e1b,'trim',p(r,2.996,0));
    const filet=(i,j)=>{
      const theta=(i+j*.5)/12*2*PI,R=.225-.022*j;
      return p(r+cos(theta)*R,2.99-j*.088,sin(theta)*R);
    };
    for(let i=0;i<12;i++){
      if(low){
        m.cylinder(filet(i,0),filet(i,4),.006,ivoire,'tissu',4);
        continue;
      }
      for(let j=0;j<4;j++)for(const d of [0,-1])
        m.cylinder(filet(i,j),filet(i+d,j+1),.003,ivoire,'tissu',4);
      m.cylinder(filet(i,4),filet(i+1,4),.005,ivoire,'tissu',4);
    }
  }
  for(const t of [-2.526,2.526]){
    const [x,,z]=p(u+3.627,0,t);
    banc(x,z,a+PI/2);
  }
  poubelle(-751.71,208.83);
  for(const [x,z,a] of [[-757.52,181.6,.19],[-718.8,201.02,2.228]]){
    const y=poteau(x,z,.094,6.35,0x7d817c),p=repere(x,z,a,y);
    m.box(p(0,6.541,0),[1.53,.1,1.014],0xbfc4c1,'trim',0,[.297,-a,0,'YXZ']);
    m.box(p(0,6.612,.025),[1.433,.034,.936],0x293342,'glass',0,[.297,-a,0,'YXZ']);
    m.box(p(0,5.88,.41),[.659,.112,.8],0x394244,'trim',0,[-.926,-a,0,'YXZ']);
    m.box(p(0,5.836,.469),[.581,.062,.61],0xd8d7c7,'tissu',0,[-.926,-a,0,'YXZ']);
  }
  return B.finir();
}
