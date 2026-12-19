// Haltes du tour. Les petits socles, la place occupée par la personne
// assise et la table sont indépendants du masque de rendu à distance.
import * as T from 'three';
import {mobilier} from './mobilier.js';
import {bancsTour} from './chemin.js';
import {tableClub} from './table-club.js';

// Plateau et bancs en long. La veinure suit l'orientation de chaque
// pièce. Le matériau de base est partagé avec la ville, ne pas le modifier.
function veinage(groupe,grain,x,z,a,y){
  const c=Math.cos(a),s=Math.sin(a);
  groupe.traverse(o=>{
    if(!o.isMesh||o.name!=='tissu')return;
    const p=o.geometry.attributes.position,f=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)-x,v=p.getZ(i)-z,h=p.getY(i)-y;
      f[i*3]=u*c+v*s;
      f[i*3+1]=v*c-u*s;
      f[i*3+2]=h;
    }
    o.geometry.setAttribute('lame',new T.BufferAttribute(f,3));
    const mat=o.material=o.material.clone();
    mat.customProgramCacheKey=()=> 'lames-banc';
    mat.onBeforeCompile=shader=>{
      shader.uniforms.fibres=grain;
      shader.vertexShader='attribute vec3 lame;varying vec3 vLame;\n'+shader.vertexShader
        .replace('#include <begin_vertex>','#include <begin_vertex>\n vLame=lame;');
      shader.fragmentShader='varying vec3 vLame;uniform sampler2D fibres;\n'+shader.fragmentShader
        .replace('#include <color_fragment>',`#include <color_fragment>
          vec2 axe=vec2(vLame.x,vLame.y+.86*vLame.z);
          vec3 veine=texture2D(fibres,axe*vec2(.073,1.61)).rgb;
          vec3 fine=texture2D(fibres,axe*vec2(.203,4.87)+.037*veine.rg).rgb;
          float humidite=1.-smoothstep(.0,.35,vLame.z);
          float usure=.18+.44*veine.r+.35*veine.b+.53*fine.g+.25*fine.b;
          diffuseColor.rgb*=mix(vec3(1.),vec3(.69,.67,.61),humidite)*usure;`);
    };
  });
}

// Tables en bois, OSM 9768567667 et 9768567668.
export const piqueNique=[[707,498.9,-.322],[710.7,500.1,-.314]];

export function installerHaltes(scene,data,low){
  const groupe=new T.Group(),lots=[],grain={value:null};
  groupe.name='haltes-du-tour';
  for(const [x,z,a,dossier] of bancsTour){
    const site=mobilier(data,low,'banc-de-rive');
    site.banc(x,z,a,dossier);
    const banc=site.finir(),p=site.repere(x,z,a);
    for(const i of [-.75,.75])for(const v of [-.186,.186]){
      const [u,,w]=p(i,0,v);
      data.piedsMobilier.push([u,w,.074]);
    }
    veinage(banc,grain,x,z,a,data.groundAt(x,z));
    groupe.add(banc);
    lots.push({x,z,o:banc});
  }
  for(const [x,z,a] of piqueNique){
    const table=tableClub(data,x,z,a,low);
    table.name='table-de-la-passerelle';
    table.updateMatrix();
    data.contacts.boite(table.matrix,[0,.369,0],[2.05,.805,1.546],'table de pique-nique');
    const p=(u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v];
    data.assises.push([p(-1.23,-1.02),p(1.23,-1.02),p(1.23,1.02),p(-1.23,1.02)]);
    veinage(table,grain,0,0,0,0);
    groupe.add(table);
    lots.push({x,z,o:table});
  }
  scene.add(groupe);
  return (camera,texture)=>{
    grain.value=texture;
    const lim=(low?99:152)*Math.max(1,Math.abs(camera.projectionMatrix.elements[5]));
    for(const {x,z,o} of lots){
      o.visible=(camera.position.x-x)**2+(camera.position.z-z)**2<lim*lim;
    }
  };
}
