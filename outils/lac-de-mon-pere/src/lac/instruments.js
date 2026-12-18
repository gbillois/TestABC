// Commandes du ponton et instruments. Les données de cap, de vent et de voile
// sont celles du modèle de navigation et non un deuxième calcul dans l'interface.
import * as T from 'three';
import {vessels} from './fleet.js';

const $=id=>document.getElementById(id);
const clamp=v=>T.MathUtils.clamp(v,-1,1);
const cap=a=>String((Math.round(a)+360)%360).padStart(3,'0')+'°';
const knots=u=>(1.943844*u).toFixed(1).replace('.',',');
const show=(id,t)=>{const el=$(id);if(el.textContent!==t)el.textContent=t;};
const icons={
  caravelle:'M3 22h33l-6 5H9ZM20 21V2L7 18h10M23 7l10 11H23Z',
  dart:'M3 21h34l-7 3H7ZM7 28h23l6-3M20 2v17H6Q16 10 20 2ZM23 8l10 11H23',
  optimist:'M5 22h30l-4 5H8ZM26 21V2M10 6l16-3v14H12ZM10 6l16 11',
  kayak:'M2 18q18 5 36 0l-7 6H9ZM9 8l22 10M5 4l5 2 3 4-6-1ZM27 16l6 1 4 4-7-2Z',
  zodiac:'M5 18h23l7-3q4 0 2 5l-8 5H9L5 21ZM4 24 2 14h6v4M15 18l1-8h6l3 8M9 22h18',
  pedales:'M3 20h35l-7 6H9ZM9 20V9l4-1 3 9h6l6-6h5l4 9M24 13l-2-2m-2 2 4-4',
  barque:'M4 17h23l10-4-7 11H9ZM3 23V12h5v5M14 17l-2-6h10l4 6',
  lou:'M4 17h23l10-4-7 11H9ZM3 23V12h5v5M14 17l-2-6h10l4 6',
  'pedalo-greve':'M3 20h35l-7 6H9ZM9 20V9l4-1 3 9h6l6-6h5l4 9M24 13l-2-2m-2 2 4-4',
};
const descriptions={
  caravelle:'Dériveur école · Grand-voile et foc',
  dart:'Catamaran · Deux coques, deux voiles',
  optimist:'Petit dériveur · Une voile',
  kayak:'Monoplace · Pagaie double',
  zodiac:'Semi-rigide · Moteur hors-bord',
  pedales:'Deux places · Roue à aubes',
  barque:'Rive sud · Moteur hors-bord',
  lou:'Sur la grève · Petit moteur électrique',
  'pedalo-greve':'Sur la grève · Pédalo, deux places',
};

export function navigationUI({views,controls,boat,weather,canvas,camera}){
  const c=controls.state;
  const byId=id=>views.find(v=>v.id===id);
  let nearest,selected,origin;
  let boardable=[];
  const select=id=>{
    if(!boardable.some(v=>v.id===id))return;
    selected=id;origin={x:c.x,z:c.z};
    const v=vessels.find(v=>v.id===id);
    show('dockName',v.name);
    show('dockHelp',descriptions[id]);
    for(const b of $('vessels').children)b.setAttribute('aria-pressed',String(b.dataset.id===id));
    $('board').setAttribute('aria-label','Embarquer · '+v.name);
  };
  function offer(location) {
    const next=boat.entries.filter(({spec:v,parked})=>location.parked ? v.id===location.id :
      !parked&&(location.shore?v.shore:!!v.south===location.south&&!v.shore)).map(e=>e.spec);
    if(next.length!==boardable.length||next.some((v,i)=>v!==boardable[i])){
      boardable=next;
      $('vessels').replaceChildren();
      for(const [i,v] of next.entries()){
        const b=document.createElement('button');
        b.dataset.id=v.id;
        b.title=v.name+' ('+(i+1)+')';
        b.innerHTML='<svg viewBox="0 0 40 30" aria-hidden="true"><path d="'+icons[v.id]+'"/></svg><span>'+v.name+'</span>';
        b.onclick=()=>{select(v.id);b.blur();};
        $('vessels').append(b);
      }
      $('vessels').hidden=next.length===1;
      selected=null;
    }
    const moved=origin&&Math.hypot(c.x-origin.x,c.z-origin.z)>.94;
    if(!selected||moved&&selected!==location.id)select(location.id);
    nearest=location.id;
  }

  function embark(id=selected){
    if(c.mode!=='pied'||!boat.boarding(c.x,c.z)||!boardable.some(v=>v.id===id))return;
    rejoindre(id);
  }
  function rejoindre(id){
    if(!vessels.some(v=>v.id===id))return;
    controls.go(byId(id));
    $('view').value=id;
    refresh();
  }
  function disembark(){
    if(!boat.current)return;
    const south=boat.current.south, shore=boat.current.shore;
    controls.go(boat.disembark());
    $('view').value=shore?shore.view:south?'amarrage':'depart';
    refresh();
  }
  function home(){
    if(boat.current){disembark();return;}
    $('view').value='depart';
    $('view').dispatchEvent(new Event('change'));
  }
  function toggleCamera(){
    if(!boat.current)return;
    c.chase=!c.chase;
    c.heading=0;c.pitch=c.chase?-6:-5;
    refresh();
  }
  function auto(){
    if(boat.current?.type==='voile')boat.state.auto=true;
    refresh();
  }
  function refresh(){
    const spec=boat.current, b=boat.state;
    const sail=spec?.type==='voile';
    const near=c.mode==='pied'&&boat.boarding(c.x,c.z);
    $('dock').hidden=!near;
    $('back').hidden=!!spec||!!near||c.mode==='autour';   // (pas d'invite en balade : elle clignotait)
    $('hud').hidden=!spec;
    $('scull').hidden=!sail;
    $('fast').hidden=!['pied','vol'].includes(c.mode);
    if(near)offer(near);
    else {selected=nearest=origin=null;}
    if(!spec)return;
    const tw=Math.abs(b.twa), angle=sail?b.awa:weather.state.windFrom-b.heading;
    const calm=weather.state.windSpeed<.5;
    const berth=boat.home();
    const close=berth.distance<10;
    const helm=sail?'↑ Border · ↓ Choquer':spec.id==='kayak'?'↑ Pagayer · ↓ Dénager':spec.id==='pedales'?'↑ Pédaler · ↓ Reculer':'↑ Gaz · ↓ Frein et recul';
    show('hudSpeed',knots(b.u));
    show('hudCap',cap(b.heading));
    show('windLabel',sail?'Vent app.':'Vent');
    show('hudWind',knots(sail?b.aws:weather.state.windSpeed)+' nd');
    $('windNeedle').style.transform='rotate('+angle+'deg)';
    $('boom').style.transform='rotate('+(-b.side*b.boomAngle||0)+'deg)';
    $('noGo').style.display=$('boom').style.display=sail?'':'none';
    $('auto').hidden=!sail;
    $('auto').setAttribute('aria-pressed',String(b.auto));
    const allure=tw<35?'Face au vent':tw<60?'Au près':tw<80?'Bon plein':tw<105?'Au travers':tw<160?'Au largue':'Vent arrière';
    show('hudAllure',sail?calm?'Vent calme':allure+' · '+Math.round(Math.abs(b.heel)*57.3)+'° de gîte':spec.name);
    const propulsion=spec.type==='moteur'?(b.throttle<-.01?'Marche arrière':b.throttle<.03?'Ralenti':(b.planing>.96?'Déjaugé · ':'Gaz ')+Math.round(b.throttle*100)+' %'):
      Math.round(Math.abs(b.throttle)*(spec.id==='kayak'?90:52))+(spec.id==='kayak'?' coups/min':' tr/min');
    const sheet=calm||tw<35?'Espace pour godiller':b.luff>.53?'Voile qui faseye · ↑ border':(b.auto?'Écoute auto':'Écoute manuelle')+' · '+Math.round(b.boomAngle)+'°';
    show('hudSheet',boat.blocking?'Obstacle · change de cap':sail?sheet:propulsion);
    show('hint','← → Barre   ·   '+helm);
    $('changeView').lastElementChild.textContent=c.chase?'À bord':'Extérieur';
    $('land').firstElementChild.textContent=close?'E':'P';
    $('land').lastElementChild.textContent=close?'Débarquer':'Ponton';
    $('land').title='Retour au ponton · '+Math.round(berth.distance)+' m · cap '+cap(berth.bearing);
  }
  for(const [id,action] of Object.entries({board:()=>embark(),back:home,land:disembark,auto,changeView:toggleCamera})){
    $(id).onclick=e=>{e.currentTarget.blur();action();};
  }
  $('view').addEventListener('change',()=>{
    selected=null;
    refresh();
  });
  addEventListener('keydown',e=>{
    if($('chart').open||e.repeat||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('input,select,textarea'))return;
    if(e.code==='KeyP'){home();return;}
    if(e.code==='KeyE'&&c.mode!=='vol'){
      if(boat.current){if(boat.home().distance<10)disembark();}
      else embark();
    }
    if(boat.current){
      if(e.code==='KeyV')toggleCamera();
      if(e.code==='KeyR')auto();
    }
    if(nearest&&/^Digit[1-6]$/.test(e.code))select(boardable[+e.code.at(-1)-1]?.id);
  });
  // Un clic sans glisser sur une coque permet aussi de monter directement à bord.
  const ray=new T.Raycaster(), cursor=new T.Vector2();
  let start;
  canvas.addEventListener('pointerdown',e=>{start=nearest?[e.clientX,e.clientY]:null;});
  canvas.addEventListener('pointerup',e=>{
    if(!nearest||!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return;
    const r=canvas.getBoundingClientRect();
    cursor.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
    ray.setFromCamera(cursor,camera);
    let id,dist=39;
    for(const v of boat.entries){
      if(!boardable.includes(v.spec))continue;
      const hit=ray.intersectObject(v.boat.group,true).find(h=>h.object.visible&&!h.object.material.transparent);
      if(hit&&hit.distance<dist){dist=hit.distance;id=v.spec.id;}
    }
    if(id)embark(id);
  });
  // Chaque doigt ne relâche que sa commande. Barre et gaz sont indépendants.
  const fingers=new Map();
  function touch(){
    const t=controls.touch;
    t.turn=t.forward=t.scull=t.fast=0;
    for(const key of fingers.values())for(const k of Object.keys(t))t[k]=clamp(t[k]+Number(key[k]||0));
    for(const b of $('pad').querySelectorAll('button'))b.classList.toggle('held',[...fingers.values()].includes(b.dataset));
  }
  for(const b of $('pad').querySelectorAll('button')){
    b.addEventListener('pointerdown',e=>{
      e.preventDefault();b.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,b.dataset);touch();
    });
    b.addEventListener('lostpointercapture',e=>{fingers.delete(e.pointerId);touch();});
    b.oncontextmenu=e=>e.preventDefault();
  }
  addEventListener('blur',()=>{fingers.clear();touch();});
  $('navigation').hidden=false;
  refresh();
  return {refresh,embark,rejoindre,home,get selected(){return selected;}};
}
