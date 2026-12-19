// Carte schématique calculée à partir du contour et des îles du jeu.
// Les bouées d'école apparaissent uniquement lorsqu'on lance une manche.
import * as T from 'three';
import {regatta,courses,length,duration,gate,bearing,distance,delta} from './courses.js';
import {model} from './models.js';
import {deg} from './props/outils.js';
import {pier,south} from './dock.js';

const $=id=>document.getElementById(id);
const meter=d=>d<1000?Math.round(d)+' m':(d/1000).toFixed(2).replace('.',',')+' km';
const cap=d=>String(Math.round((d+360)%360)%360).padStart(3,'0')+'°';
const at=({x,z})=>[x,z];

function marker(red) {
  const m=model();
  const c=red?0xf05a20:0xffbd17;
  const cyl=(y,h,r,t)=>m.cylinder([0,y,0],[0,y+h,0],r,t,'rubber',28);
  cyl(-.187,1.02,.413,c);
  cyl(.014,.097,.424,0x29302c);
  cyl(.54,.156,.419,0xf5ebd8);
  cyl(.733,.028,.42,0x2a2a27);
  cyl(.824,.06,.36,c);
  m.add(new T.TorusGeometry(.081,.015,8,18),0x6a6e68,'chrome',[0,.897,0]);
  const g=m.finish(red?'Balise de départ':'Balise du parcours');
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
  return g;
}

export function createChart({data,boat,controls,instruments,water,camera,weather,params}){
  const reg=regatta();
  const c=controls.state,dialog=$('chart'),canvas=$('map');
  const g=canvas.getContext('2d');
  const chart=new T.Group();
  chart.name='Parcours de voile';
  let zoomed=false,unit=.664;
  const origin=[554,414], screen=([x,z])=>[origin[0]+x*unit,origin[1]+z*unit];
  let preview=null,pin=null,owner=null,countdown=0;
  let run=null,bestKey='',assisted=false;
  const base=at(pier.at(7,0)), southBase=at(south.at(8,0));
  const readBest=key=>{try{return Number(localStorage.getItem(key))||0;}catch{return 0;}};
  const remember=(key,value)=>{try{localStorage.setItem(key,String(value));}catch{/* Stockage privé désactivé. */}};
  const key=(route,id)=>'lac/chrono/'+route.id+'/'+id+'/'+weather.state.windSpeed+'/'+weather.state.windFrom;
  const lines=({points})=>points.map((_,i)=>gate(points,i));
  const markers=[marker(false),marker(true)];
  const pool=Array.from({length:Math.max(...courses.map(r=>r.points.length))*2},(_,i)=>{
    const buoy=markers[i<2?1:0].clone();
    chart.add(buoy);buoy.visible=false;return buoy;
  });
  const point=new T.Vector3();
  const worldToScreen=(x,z)=>point.set(x,1.95,z).project(camera);
  // Dessins ajoutés par d'autres modules (amis.js : les amis et le rendez-vous), sous la flèche du joueur.
  const dessins=[];

  function draw(){
    const lac=data.meta.lake;
    $('zoomMap').hidden=!preview;
    $('zoomMap').textContent=zoomed?'Tout le lac':'Agrandir le parcours';
    unit=.664;origin[0]=554;origin[1]=414;
    if(zoomed&&preview){
      const X=preview.points.map(p=>p[0]),Z=preview.points.map(p=>p[1]);
      unit=Math.min(830/(Math.max(...X)-Math.min(...X)),566/(Math.max(...Z)-Math.min(...Z)));
      origin[0]=570-unit*(Math.max(...X)+Math.min(...X))*.5;
      origin[1]=400-unit*(Math.max(...Z)+Math.min(...Z))*.5;
    }
    g.clearRect(0,0,canvas.width,canvas.height);
    g.strokeStyle='#e6eddb1c';g.lineWidth=1;
    g.beginPath();
    for(let i=-8;i<=8;i++){
      const [x,y]=screen([i*100,i*100]);
      g.moveTo(x,0);g.lineTo(x,800);g.moveTo(0,y);g.lineTo(1140,y);
    }
    g.stroke();
    function shape(points){
      points.forEach((v,i)=>{const [x,y]=screen(v);if(i===0)g.moveTo(x,y);else g.lineTo(x,y);});
      g.closePath();
    }
    g.beginPath();shape(lac.outline);for(const isle of lac.islands)shape(isle);
    g.fillStyle='#33626f';g.fill('evenodd');
    g.strokeStyle='#8cbbb1';g.lineWidth=3;g.stroke();
    // Liseré de rive à l’intérieur du contour du lac.
    g.save();g.clip('evenodd');
    for(const [w,color] of [[22,'#80c2bc2e'],[8,'#b4d2ae45']]){
      g.strokeStyle=color;g.lineWidth=w;g.stroke();
    }
    g.restore();
    g.textAlign='center';g.textBaseline='middle';
    // (gros noms lisibles pour un malvoyant : blanc cerné de sombre, et les lieux du menu LIEUX)
    g.font='bold 40px system-ui';g.lineJoin='round';
    for(const [a,t] of [
      [[-588,-504],'Base de voile'],[[-610,-215],'Maison bleue'],[[-560,300],'Ponton sud'],
      [[640,330],'Plage'],[[122,-454],'Île aux hérons'],[[246,192],'Jet d’eau'],[[-250,395],'Jeux']
    ]){const [x,y]=screen(a);g.lineWidth=7;g.strokeStyle='#08201f';g.strokeText(t,x,y);g.fillStyle='#fffbe8';g.fillText(t,x,y);}
    g.strokeStyle='#f8efd3';g.fillStyle='#f8efd3';g.lineWidth=3;
    for(const a of [base,southBase,[325,139],[751,454]]){
      const [x,y]=screen(a);
      g.beginPath();g.arc(x,y,5,0,Math.PI*2);g.fill();
    }
    g.fillText('N',1070,48);
    g.beginPath();g.moveTo(1070,72);g.lineTo(1081,115);g.lineTo(1070,107);g.lineTo(1059,115);g.closePath();g.fill();
    const scale=unit>3?50:unit>1?100:200;
    g.beginPath();g.moveTo(54,722);g.lineTo(54,735);g.lineTo(54+unit*scale,735);g.lineTo(54+unit*scale,722);g.stroke();
    g.fillText(scale+' m',54+unit*scale*.5,765);
    const pos=at(c);
    if(preview||pin){
      const pts=preview?preview.points:[pos,pin];
      const first=preview?(preview===reg.course?reg.index%pts.length:0):1;
      const goal=pts[first];
      g.strokeStyle='#fed582';g.lineWidth=zoomed?4.6:3.1;g.setLineDash([11,7]);
      g.beginPath();shape(pts);g.stroke();g.setLineDash([]);
      if(preview) {
        pts.forEach((v,i)=>{
          const a=screen(v), b=screen(pts[(i+1)%pts.length]);
          if(distance(a,b)<73)return;
          g.save();g.translate((a[0]+b[0])*.5,(a[1]+b[1])*.5);g.rotate(bearing(a,b)*deg);
          g.beginPath();g.moveTo(-8,5);g.lineTo(0,-6);g.lineTo(8,5);g.stroke();g.restore();
        });
        g.strokeStyle='#fff9ea';g.lineWidth=3;
        for(const [a,b] of lines(preview)){
          g.beginPath();g.moveTo(...screen(a));g.lineTo(...screen(b));g.stroke();
        }
      }
      pts.forEach((p,i)=>{
        if(pin&&i===0)return;
        const [x,y]=screen(p);
        g.beginPath();g.arc(x,y,zoomed?25:preview===courses[0]?12:19,0,Math.PI*2);
        g.fillStyle=i===first?'#fffbd9':'#ffd88a';g.fill();
        g.fillStyle='#0b2936';g.font='bold '+(zoomed?33:preview===courses[0]?18:25)+'px system-ui';
        g.fillText(pin?'•':i===0?'D':String(i),x,y);
      });
      $('mapDistance').textContent=meter(distance(pos,goal))+' · '+cap(bearing(pos,goal));
    }else $('mapDistance').textContent='';
    for(const f of dessins)f(g,screen);
    const [x,y]=screen(pos);
    g.save();g.translate(x,y);g.scale(2.4,2.4);g.rotate(deg*(boat.current?boat.state.heading:c.heading));
    g.fillStyle='#ffd84a';g.strokeStyle='#092427';g.lineWidth=3.5;
    g.beginPath();g.moveTo(0,-22);g.lineTo(13,15);g.lineTo(0,9);g.lineTo(-13,15);g.closePath();g.fill();g.stroke();
    g.restore();
    $('mapWind').textContent='Vent du '+cap(weather.state.windFrom)+' · '+Math.round(weather.state.windSpeed*1.944)+' nd';
    const id=boat.current?.id||instruments.selected||'caravelle';
    const best=preview?readBest(key(preview,id)):0;
    for(const b of $('routeList').children)b.setAttribute('aria-pressed',String(b.dataset.course===preview?.id));
    const same=!!reg.goal&&!reg.finished&&((preview&&preview===reg.course)||(pin&&pin===reg.goal));
    $('setCourse').disabled=!preview&&!pin;
    $('clearCourse').hidden=!reg.goal;
    $('setCourse').textContent=same?'Reprendre':pin?'Viser ce point':boat.current?'Rejoindre le départ':'Embarquer · '+(instruments.selected?$('dockName').textContent:'Caravelle');
    $('routeInfo').textContent=pin?'Une flèche indique le cap direct. Vérifie les rives et les îles en chemin.':
      preview?preview.description+(best?' Record '+duration(best)+'.':''):'';
  }
  function choose(route,waypoint=null){
    // (s'ouvre sur tout le lac, avec les noms des lieux ; « Agrandir le parcours » zoome)
    preview=route;pin=waypoint;zoomed=false;draw();
  }
  for(const r of courses){
    const button=document.createElement('button');
    button.dataset.course=r.id;
    button.innerHTML='<span>'+r.title+'</span><small>'+meter(length(r))+'</small>';
    button.onclick=()=>choose(r);
    $('routeList').append(button);
  }
  $('zoomMap').onclick=()=>{zoomed=!zoomed;draw();};
  function inside(x,z,border){
    let value=false;
    for(let i=0,j=border.length-1;i<border.length;j=i++){
      const [u,v]=border[i],[a,b]=border[j];
      if((v>z)!==(b>z)&&x<u+(a-u)*(z-v)/(b-v))value=!value;
    }
    return value;
  }
  canvas.addEventListener('click',e=>{
    const rect=canvas.getBoundingClientRect();
    const x=((e.clientX-rect.left)*canvas.width/rect.width-origin[0])/unit;
    const z=((e.clientY-rect.top)*canvas.height/rect.height-origin[1])/unit;
    const lake=data.meta.lake;
    if(!inside(x,z,lake.outline)||lake.islands.some(l=>inside(x,z,l))||data.groundAt(x,z)>-.69){
      $('routeInfo').textContent='Choisis une zone en eau plus profonde.';
      return;
    }
    choose(null,[x,z]);
  });
  function close(){dialog.close();document.activeElement?.blur();controls.stop();}
  function open(){
    controls.stop();
    choose(reg.course||(!reg.goal?courses[0]:null),reg.course?null:reg.goal);
    dialog.showModal();
  }
  function tip(t,n=4){$('routeTip').textContent=t;$('routeTip').hidden=false;countdown=n;}
  function stop(){
    reg.start(null);
    owner=null;
    for(const b of pool)b.visible=false;
    $('leg').hidden=$('pin').hidden=$('routeTip').hidden=true;
  }
  function launch(route,waypoint){
    if(!boat.current){
      if(instruments.selected)instruments.embark();
      else {
        const view=$('view');
        view.value='caravelle';
        view.dispatchEvent(new Event('change'));
      }
    }
    if(!boat.current)return;
    stop();
    owner=boat.current;
    run=boat.voyage;
    reg.start(route,waypoint);
    assisted=false;
    if(route){
      bestKey=key(route,owner.id);
      lines(route).flat().forEach(([x,z],i)=>{
        const b=pool[i];
        b.position.set(x,0,z);b.visible=true;
      });
      tip('Passe entre les deux bouées orange pour lancer le chrono.',5);
    }
  }
  $('chartOpen').onclick=$('leg').onclick=open;
  $('closeChart').onclick=close;
  dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
  $('clearCourse').onclick=()=>{stop();close();};
  $('setCourse').onclick=()=>{
    close();
    if(!reg.finished&&(preview&&reg.course===preview||pin&&pin===reg.goal))return;
    launch(preview,pin);
  };
  addEventListener('keydown',e=>{
    if(e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.target.closest?.('input,textarea,select'))return;
    if(e.code==='KeyN'){e.preventDefault();if(dialog.open)close();else open();}
  });
  function update(dt,t){
    if(!owner||dialog.open)return;
    if(!boat.current||run!==boat.voyage){stop();return;}
    const b=boat.state;
    const event=reg.update(dt,b.x,b.z);
    const route=reg.course;
    countdown-=dt;
    if(countdown<=0)$('routeTip').hidden=true;
    if(route){
      if(event==='depart')tip('Chrono lancé · passe la première porte',2.4);
      if(event==='porte')tip('Porte '+(reg.index-1)+' franchie',1.8);
      if(reg.index&&(b.sculling||key(route,owner.id)!==bestKey))assisted=true;
      for(let i=0;i<route.points.length*2;i++){
        const mark=pool[i],p=mark.position;
        p.y=water.heightAt(p.x,p.z)+.041*Math.sin(1.65*t+i);
        mark.rotation.z=.067*Math.sin(t*1.5+i*2.9);
      }
    }
    if(event==='arrivee'){
      const best=readBest(bestKey);
      const record=!assisted&&(!best||reg.elapsed<best);
      if(record&&route)remember(bestKey,reg.elapsed);
      tip(route?'Arrivée · '+duration(reg.elapsed)+(assisted?' · hors classement':record?' · meilleur temps':''):'Destination atteinte',6);
    }
    $('leg').hidden=false;
    $('elapsed').textContent=route?duration(reg.elapsed):'';
    if(reg.finished){
      $('leg').firstElementChild.style.transform='';
      $('legName').textContent=route?route.title+' · Arrivée':'Destination atteinte';
      $('legDesc').textContent='Choisir une autre sortie';
      $('pin').hidden=true;
      return;
    }
    const pos=[b.x,b.z], dir=bearing(pos,reg.goal), range=distance(pos,reg.goal);
    const aim=delta(dir-b.heading);
    const tack=owner.type==='voile'&&Math.abs(delta(dir-weather.state.windFrom))<37;
    const end=route&&reg.index===route.points.length;
    const mark=route?reg.index===0?'Départ':end?'Arrivée':'Porte '+reg.index+'/'+(route.points.length-1):'Destination';
    $('legName').textContent=mark+' · '+meter(range);
    $('legDesc').textContent='Cap '+cap(dir)+(tack?' · Louvoie':Math.abs(aim)<5?' · Garde le cap':aim>0?' · Tribord':' · Bâbord');
    $('leg').firstElementChild.style.transform='rotate('+aim+'deg)';
    const p=worldToScreen(...reg.goal);
    const on=p.z>0&&p.z<1&&Math.abs(p.x)<.934&&p.y>-.62&&p.y<.59;
    $('pin').hidden=!on||range<9;
    if(on){
      $('pin').style.left=((1+p.x)*50)+'%';
      $('pin').style.top=((1-p.y)*50)+'%';
    }
  }
  $('atlas').hidden=false;
  const course=courses.find(r=>r.id===params.get('course'));
  if(course)launch(course);
  return {group:chart,open,stop,update,reg,launch,dessins,dessiner:draw,get paused(){return dialog.open;}};
}
