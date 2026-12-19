// Voiles et fanions, toujours indexés, triplets Float32 contigus.
// Même somme des normales pondérées par l'aire que computeVertexNormals,
// dans l'ordre des triangles. Pas de lecture composante par composante
// à travers les accesseurs de BufferAttribute pendant la navigation.
export function normalesToile(g) {
  const pos=g.attributes.position.array, ind=g.index.array;
  const normal=g.attributes.normal, n=normal.array;
  n.fill(0);
  for(let i=0;i<ind.length;i+=3){
    const a=3*ind[i],b=3*ind[i+1],c=3*ind[i+2];
    const ux=pos[c]-pos[b],uy=pos[c+1]-pos[b+1],uz=pos[c+2]-pos[b+2];
    const vx=pos[a]-pos[b],vy=pos[a+1]-pos[b+1],vz=pos[a+2]-pos[b+2];
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
    n[a]+=x;n[a+1]+=y;n[a+2]+=z;
    n[b]+=x;n[b+1]+=y;n[b+2]+=z;
    n[c]+=x;n[c+1]+=y;n[c+2]+=z;
  }
  for(let i=0;i<n.length;i+=3){
    const x=n[i],y=n[i+1],z=n[i+2];
    const k=1/(Math.sqrt(x*x+y*y+z*z)||1);
    n[i]=x*k;n[i+1]=y*k;n[i+2]=z*k;
  }
  normal.needsUpdate=true;
}
