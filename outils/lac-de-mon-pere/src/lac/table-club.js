import * as T from 'three';
import {model} from './models.js';

// La dalle horizontalise la table sur la pente. La cote locale y=0
// correspond à sa face supérieure. Les pieds descendent jusqu'à la dalle.
export function tableClub(data,x,z,angle,low=false) {
  const b=model(low), c=Math.cos(angle),s=Math.sin(angle);
  const sol=(u,v)=>data.groundAt(x+u*c+v*s,z-u*s+v*c);
  const coins=[sol(-1.22,-1),sol(-1.22,1),sol(1.22,1),sol(1.22,-1)];
  const y=Math.max(...coins,sol(0,0))+.036, e=y-Math.min(...coins)+.064;
  const bois=[0x877666,0x927969,0x998474,0x8f7c6b,0x987e6a], zinc=0x9ca49e;
  b.box([0,-e/2,0],[2.46,e,2.04],0x978e81,'tissu',.014);
  function traverse(j,z,a,w) {
    b.box([0,a-.029,z],[2.05,.058,w],bois[j],'tissu',.008);
    for(const x of [-.727,.727])for(const k of [-1,1]){
      const zz=z+k*(w*.5-.031);
      b.cylinder([x,a-.002,zz],[x,a+.003,zz],.007,zinc,'chrome',8);
    }
  }
  for(let i=0;i<5;i++)traverse(i,(i-2)*.155,.772,.147);
  for(const s of [-1,1]) {
    for(let i=0;i<2;i++)traverse(i+1,s*(.555+i*.148),.46,.14);
    const x=s*.727;
    b.box([x,.351,0],[.076,.103,1.492],bois[0],'tissu',.005);
    b.box([x,.661,0],[.086,.108,.743],bois[1],'tissu',.006);
    b.box([x*.68,.55,0],[.587,.085,.098],bois[1],'tissu',.005,[0,0,.644*s]);
    for(const k of [-1,1]) {
      b.box([x-.076*s,.356,k*.432],[.09,.819,.111],bois[1],'tissu',.005,[-.575*k,0,0]);
      b.cylinder([x-.152*s,.347,k*.44],[x+.044*s,.347,k*.44],.016,zinc,'chrome');
      b.cylinder([x-.152*s,.656,k*.244],[x+.053*s,.656,k*.244],.016,zinc,'chrome');
    }
  }
  const g=b.finish('table-du-club');
  g.position.set(x,y,z); g.rotation.y=angle;
  g.userData.obstacle=true;
  g.children.forEach(o=>{o.castShadow=o.receiveShadow=true;});
  return g;
}

// Le petit plan du parcours reste sur la table tant que le groupe
// travaille. Deux plis, trois bouées et la ligne de départ.
export function parcours() {
  const m=model();
  for(let i=-1;i<=1;i++) {
    m.box([.136*i,.782,0],[.136,.003,.287],0xf4eddb,'tissu',0,[0,.012,i*.041]);
    m.box([.136*i,.784,0],[.135,.002,.237],0x9cbdc3,'tissu',0,[0,.012,i*.041]);
  }
  const pts=[[.121,.789,.072],[-.125,.791,.007],[.041,.789,-.074],[.121,.789,.072]];
  for(let i=0;i<3;i++) {
    m.cylinder(pts[i],pts[i+1],.0018,0x2e4560,'tissu');
    const [x,y,z]=pts[i];
    m.cylinder([x,y,z],[x,y+.002,z],.007,0xe6462c,'tissu');
  }
  for(const s of [-1,1]) {
    const x=s*.53,z=-s*.18;
    m.cylinder([x,.773,z],[x,.961,z],.041,s>0?0x4a727b:0xa14534,'trim',20);
    m.add(new T.SphereGeometry(.041,16,10),s>0?0x4a727b:0xa14534,'trim',[x,.961,z]);
    m.cylinder([x,.99,z],[x,1.027,z],.028,0x25282b,'rubber');
  }
  return m.finish('parcours');
}
