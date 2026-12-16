// Circuits de jeu fictifs dans la zone navigable. Mètres dans le repère IGN
// du jeu, nord en haut. Chaque manche passe par la porte de départ au retour.
export const courses=[
  {id:'ecole',title:'Premiers bords',description:'Un tour court devant la base. Vire à droite après le départ.',
    points:[[-611,-381],[-528,-334],[-546,-248],[-603,-314]]},
  {id:'triangle',title:'Le triangle',description:'Deux longs bords puis une remontée vers le ponton.',
    points:[[-611,-381],[-334,-325],[-440,-79]]},
  {id:'ile',title:'Le tour de l’île',description:'Contourne l’île aux hérons. Il faudra tirer des bords au retour.',
    points:[[-611,-381],[-311,-296],[-52,-205],[190,-222],[246,-345],[75,-393],[5,-272],[-261,-244],[-417,-116]]},
];

export const width=26;
export const delta=a=>((a+540)%360+360)%360-180;
export const distance=([x,z],[a,b])=>Math.hypot(a-x,b-z);
export const bearing=([x,z],[a,b])=>(Math.atan2(a-x,z-b)*180/Math.PI+360)%360;
export const length=({points:p})=>p.reduce((d,q,i)=>d+distance(q,p[(i+1)%p.length]),0);
export function duration(t) {
  const ticks=Math.round(10*t);
  return Math.floor(ticks/600)+'′ '+((ticks%600)/10).toFixed(1).padStart(4,'0').replace('.',',')+'″';
}

// La porte est orientée selon la bissectrice. Un parcours peut être validé
// dans les deux sens de franchissement, mais ses portes sont prises dans l'ordre.
export function gate(points,i) {
  const n=points.length;
  const [x,z]=points[i], [u,v]=points[(i+1)%n], [a,b]=points[(i+n-1)%n];
  const d1=Math.hypot(x-a,z-b),d2=Math.hypot(u-x,v-z);
  const dx=(x-a)/d1+(u-x)/d2, dz=(z-b)/d1+(v-z)/d2;
  const k=width*.5/Math.max(.0001,Math.hypot(dx,dz));
  return [[x-dz*k,z+dx*k],[x+dz*k,z-dx*k]];
}

export function crossing(previous,current,ends){
  // Intersection de deux segments même à plein régime et à basse fréquence.
  const [a,b]=ends;
  const dx=b[0]-a[0], dz=b[1]-a[1];
  const before=dx*(previous[1]-a[1])-dz*(previous[0]-a[0]);
  const after=dx*(current[1]-a[1])-dz*(current[0]-a[0]);
  if(before*after>0||Math.abs(before-after)<1e-10)return false;
  const fraction=before/(before-after);
  const x=previous[0]+(current[0]-previous[0])*fraction-a[0];
  const z=previous[1]+(current[1]-previous[1])*fraction-a[1];
  const d=x*dx+z*dz;
  return d>=0 && d<=dx*dx+dz*dz;
}

export function regatta(){
  let course=null,goal=null,previous=null,ends=null,elapsed=0,index=0,finished=false;
  function target(point) {goal=point;ends=course?gate(course.points,index%course.points.length):null;}
  function start(route,pin){
    course=route||null;
    previous=null;elapsed=0;index=0;finished=false;
    target(course?.points[0]||pin||null);
  }
  function update(dt,x,z){
    if(!goal||finished)return;
    const pos=[x,z];
    if(index)elapsed+=dt;
    const passed=ends?previous&&crossing(previous,pos,ends):distance(pos,goal)<9;
    previous=pos;
    if(!passed)return;
    if(!course||index===course.points.length){
      finished=true;
      return 'arrivee';
    }
    index++;
    target(course.points[index%course.points.length]);
    return index===1?'depart':'porte';
  }
  return {start,update,
    get course(){return course;},get goal(){return goal;},get ends(){return ends;},
    get index(){return index;},get elapsed(){return elapsed;},get finished(){return finished;}};
}
