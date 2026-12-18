// Enveloppe inférieure des plans d'un toit sur une emprise quelconque.
// Les mêmes plans coupent la couverture, les pignons et les planches de
// rive. Aucun éventail passant en travers d'une cour ou d'un décroché.
export const det = (a,b)=>a[0]*b[1]-a[1]*b[0];
export const longueur = (p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
export const interp = (a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
export const aire = p=>p.reduce((r,a,i)=>r+det(a,p[(i+1)%p.length]),0)*.5;
export function repere(p,angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  const x=p.map(([x,z])=>x*c+z*s),z=p.map(([x,z])=>z*c-x*s);
  const l=Math.min(...x),r=Math.max(...x),t=Math.min(...z),b=Math.max(...z);
  const X=(r+l)/2,Z=(b+t)/2;
  const local=([a,b])=>[a*c+b*s-X,b*c-a*s-Z];
  const monde=(u,v)=>[c*(X+u)-s*(Z+v),s*(X+u)+c*(Z+v)];
  return {local,monde,L:(r-l)/2,W:(b-t)/2};
}

export function coupe(poly,distance){
  const sortie=[];
  for(let i=0;i<poly.length;i++) {
    const a=poly[i],b=poly[(i+1)%poly.length];
    const da=distance(a),db=distance(b);
    if(da<=1e-8)sortie.push(a);
    if((da< -1e-8 && db>1e-8)||(db< -1e-8&&da>1e-8))sortie.push(interp(a,b,da/(da-db)));
  }
  return sortie;
}

export function toiture(contour,{angle,pente,croupe,asym,haut}) {
  const {L,W,local,monde}=repere(contour,angle);
  const plans=[];
  if(pente<=.001)plans.push([0,0,0]);
  else if(croupe<0)plans.push([0,pente*asym,pente*W]);
  else {
    for(const k of [-1,1]){
      const f=pente/(1+k*asym);
      plans.push([0,f*k,f*W]);
      if(croupe>0)plans.push([pente*croupe*k,0,pente*croupe*L]);
    }
  }
  const eq=([a,b,d],[u,v])=>a*u+b*v+d;
  const y=p=>{
    const q=local(p);
    let min=Infinity;
    for(const plan of plans)min=Math.min(min,eq(plan,q));
    return haut+min;
  };
  // Décomposer un bord aux intersections de deux pans dominants.
  function bord(a,b) {
    const coupes=[0,1],p=local(a),q=local(b);
    for(let i=1;i<plans.length;i++)for(let j=0;j<i;j++){
      const d=eq(plans[i],p)-eq(plans[j],p),e=eq(plans[i],q)-eq(plans[j],q);
      if(d*e>=0)continue;
      const t=d/(d-e);
      if(t<1e-5||t>.99999)continue;
      const x=interp(a,b,t);
      if(eq(plans[i],local(x))+haut-y(x)<1e-6 && !coupes.some(a=>Math.abs(a-t)<1e-6))coupes.push(t);
    }
    return coupes.sort((a,b)=>a-b).map(t=>interp(a,b,t));
  }
  function pans(triangle,dessiner){
    const tri=triangle.map(local);
    for(const plan of plans) {
      let pl=tri;
      for(const autre of plans)if(plan!==autre){
        pl=coupe(pl,q=>eq(plan,q)-eq(autre,q));
        if(pl.length<3)break;
      }
      if(pl.length<3||Math.abs(aire(pl))<1e-7)continue;
      const sens=plan[0]||plan[1]||1;
      const f=Math.sign(sens)*Math.hypot(1,sens);
      const points=pl.map(q=>monde(...q));
      const uv=pl.map(([u,v])=>plan[0]?[v,u*f]:[u,v*f]);
      dessiner(points,uv);
    }
  }
  return {y,bord,pans,local,monde,L,W};
}

// Décaler deux droites consécutives du même débord, puis les recouper.
// Éviter les pointes aux angles aigus et les replis des petits retraits.
export function debord(contour,d){
  return contour.map((b,i)=>{
    const a=contour[(i+contour.length-1)%contour.length],c=contour[(i+1)%contour.length];
    const l=longueur(a,b),r=longueur(b,c);
    const u=(b[1]-a[1])/l,v=(a[0]-b[0])/l,s=(c[1]-b[1])/r,t=(b[0]-c[0])/r;
    const k=Math.min(d,.31*l,.31*r)/Math.max(.54,1+u*s+v*t);
    return [b[0]+k*(u+s),b[1]+k*(v+t)];
  });
}
