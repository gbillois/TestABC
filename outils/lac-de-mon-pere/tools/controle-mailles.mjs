// node tools/controle-mailles.mjs — sans serveur ni WebGL
import {normalesDuRelief} from '../src/lac/compact.js';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {buildGrid} from '../src/lac/terrain.js';
import {COTE_TUILE,maillesLointaines} from '../src/lac/mailles.js';
import {loadData} from '../src/lac/data.js';
import {createStreet} from '../src/lac/street.js';
import {createChemin} from '../src/lac/chemin.js';

globalThis.document={baseURI:new URL('../../../lac-de-mon-pere/',import.meta.url).href};
globalThis.fetch=async url=>new Response(await readFile(new URL(url)));
globalThis.location=new URL('http://localhost/?campings=5');
// Seule la géométrie des accotements est utilisée. Les inscriptions
// dessinées sur les panneaux ne nécessitent pas de tampon d'image.
const contexte=new Proxy({},{get:(o,k)=>o[k]??(()=>{})});
document.createElement=()=>({getContext:()=>contexte});

// Une grille irrégulière sur plusieurs lots, sans berge ni trou de
// piscine. Les arêtes intérieures doivent toutes avoir un partenaire
// de même longueur, dans le sens opposé, y compris au dernier bloc.
{
  const w=2*COTE_TUILE+17,h=COTE_TUILE+12,n=w*h,y=new Float32Array(n);
  for(let i=0;i<n;i++)y[i]=.15*Math.sin(i*.107)+.3*Math.cos(.0098*i);
  const vide=new Uint8Array(n),bords=new Set();
  const grille=maillesLointaines({w,h,y},vide,vide,new Map(),null,.094);
  const cote=(a,b)=>{
    if(!bords.delete(n*b+a)){
      assert.ok(!bords.has(n*a+b),'Arête répétée');
      bords.add(n*a+b);
    }
  };
  for(let z=0;z<h-1;z+=COTE_TUILE)for(let x=0;x<w-1;x+=COTE_TUILE){
    const t=grille({x0:x,z0:z,x1:Math.min(x+COTE_TUILE,w-1),z1:Math.min(z+COTE_TUILE,h-1)});
    for(let i=0;i<t.length;i+=3){
      const a=t[i],b=t[i+1],c=t[i+2];
      cote(a,b);cote(b,c);cote(c,a);
    }
  }
  assert.equal(bords.size,2*(w+h-2));
  for(const p of bords){
    const a=Math.floor(p/n),b=p%n;
    assert.ok(Math.abs(a-b)===1&&(a<w||a>=n-w) || Math.abs(a-b)===w&&[0,w-1].includes(a%w));
  }
}

function inspecter(m,g,mesurer){
  const p=m.attributes.position,t=m.index.array,{min,max}=m.boundingBox;
  const normal=m.attributes.normal;
  let aire=0,deviation=0;
  const limite=[];
  function bord(a,b){
    const x=p.getX(a),z=p.getZ(a);
    if((x===min.x||x===max.x)&&p.getX(b)===x || (z===min.z||z===max.z)&&p.getZ(b)===z)
      limite.push([x,p.getY(a),z,p.getX(b),p.getY(b),p.getZ(b)].join('/'));
  }
  for(let j=0;j<t.length;j+=3){
    const a=t[j],b=t[j+1],c=t[j+2];
    for(let k=j;k<j+3;k++){
      const i=t[k],n=normal.getX(i)**2+normal.getY(i)**2+normal.getZ(i)**2;
      if(!(Math.abs(n-1)<.00001))throw Error('Normale invalide à '+[p.getX(i),p.getZ(i)]);
    }
    const x=p.getX(a),z=p.getZ(a);
    const u=p.getX(b)-x,v=p.getZ(b)-z,s=p.getX(c)-x,r=p.getZ(c)-z;
    const det=s*v-u*r;
    if(!(det>0))throw Error('Triangle retourné à '+[x,z]);
    aire+=det*.5;
    bord(a,b);bord(b,c);bord(c,a);
    if(!mesurer||Math.max(a,b,c)>=g.w*g.h)continue;
    for(let X=Math.min(0,u,s);X<=Math.max(0,u,s);X+=g.cell)
      for(let Z=Math.min(0,v,r);Z<=Math.max(0,v,r);Z+=g.cell){
        const f=(Z*s-X*r)/det,h=(X*v-Z*u)/det;
        if(f<0||h<0||f+h>1)continue;
        const y=(1-f-h)*p.getY(a)+f*p.getY(b)+h*p.getY(c);
        const original=g.y[a+(X+Z*g.w)/g.cell];
        deviation=Math.max(deviation,Math.abs(y-original));
      }
  }
  return {aire,limite:limite.sort(),deviation};
}

for(const low of [true,false]){
  const data=await loadData(),g=data.levels.lake,c=createChemin(g);
  data.bordChemin=c.bordProche;data.surChemin=c.surChemin;
  createStreet(data,{low});
  assert.ok(data.accotements);
  const {tiles,simples,distantes}=buildGrid(g,1,4,null,low,data.accotements);
  let bords=0;
  const mesures=[0,0];
  for(let i=0;i<tiles.length;i++){
    const m=tiles[i];
    if(!m.boundingBox)continue; // jupe unique
    const base=inspecter(m,g,false);
    bords+=base.limite.length;
    for(const [k,lod] of [simples[i],distantes[i]].entries()){
      assert.equal(lod.attributes.position,m.attributes.position);
      assert.equal(lod.attributes.normal,m.attributes.normal);
      const autre=inspecter(lod,g,true);
      assert.equal(autre.aire,base.aire,'Trou ou recouvrement sur '+i);
      assert.deepEqual(autre.limite,base.limite,'Bord déplacé sur '+i);
      mesures[k]=Math.max(mesures[k],autre.deviation);
    }
  }
  if(low){
    const avant=tiles[0].attributes.normal;
    normalesDuRelief({tiles,simples,distantes});
    const n=tiles[0].attributes.normal;
    assert.ok([...tiles,...simples,...distantes].every(g=>!g||g.attributes.normal===n));
    let ecart=0;
    for(let i=0;i<avant.count;i++){
      const x=n.getX(i),y=n.getY(i),z=n.getZ(i),taille=Math.sqrt(x*x+y*y+z*z);
      if(!taille){
        assert.equal(avant.getX(i)**2+avant.getY(i)**2+avant.getZ(i)**2,0);
        continue;
      }
      const dx=x/taille-avant.getX(i),dy=y/taille-avant.getY(i),dz=z/taille-avant.getZ(i);
      ecart=Math.max(ecart,dx*dx+dy*dy+dz*dz);
    }
    const angle=2*Math.asin(Math.sqrt(ecart)*.5)*180/Math.PI;
    assert.ok(angle<.4);
    console.log({angle});
  }
  const total=a=>a.reduce((n,t)=>n+(t?.index.count||0),0)/3;
  console.log({low,bords,mesures,proche:total(tiles),moyen:total(simples),lointain:total(distantes)});
  assert.ok(mesures[0]<=(low?.1121:.0831));
  assert.ok(mesures[1]<=(low?.2501:.1701));
  assert.ok(total(distantes)<=(low?240000:320000));
}

// Les collines sont échantillonnées tous les 8 ou 12 mètres. Vérifier
// les bords, les normales, la hauteur et l'absence de recouvrement de la
// chapelle et du lac, y compris au dernier bloc incomplet.
for(const low of [true,false]){
  const {near,lake}=(await loadData()).levels;
  const pas=low?3:2;
  near.motte.raccorder(pas);
  const {tiles,simples}=buildGrid(near,pas,12,lake,low);
  const w=Math.floor((near.w-1)/pas)+1,h=Math.floor((near.h-1)/pas)+1;
  const y=new Float32Array(w*h),g={w,h,y,cell:near.cell*pas};
  for(let i=0;i<y.length;i++)y[i]=tiles[0].attributes.position.getY(i);
  let deviation=0,av=0,ap=0;
  for(const [i,t] of tiles.entries()){
    if(!t.boundingBox)continue;
    const origine=inspecter(t,g,false), loin=inspecter(simples[i],g,true);
    assert.deepEqual(origine.limite,loin.limite);
    assert.equal(origine.aire,loin.aire);
    av+=t.index.count/3;ap+=simples[i].index.count/3;
    deviation=Math.max(deviation,loin.deviation);
  }
  console.log({collines:true,low,deviation,av,ap});
  assert.ok(deviation<=(low?.3801:.2301));
  assert.ok(ap<av);
}
