// Avenue des Rives du Lac. Calage en mètres d'après la BD ORTHO de
// l'IGN. Les angles partent de l'est, sens horaire, dans le plan XZ.
export const skate=[[-761.87,201.4],[-758.8,185.6],[-744.7,186.6],[-744.61,182.64],[-735.64,174.59],[-733,178.5],
  [-725.27,183.65],[-723.63,188.47],[-732,194.4],[-743.1,200.3],[-748,202.5]];
export const court={x:-734.8,z:206.2,a:-.45,l:23.2,p:12.3};
export const pelouse={x:-777.96,z:276.39,a:.591,l:100.58,p:64.196};
export const abri={x:-769.6,z:189.66,a:-.465};
export const parc=[[-751.73,210.93],[-760.7,205.7],[-763.8,203],[-762.24,173.7],[-735.74,167.66],
  [-706.6,202.6],[-736.6,218.9],[-743.9,216.5],[-749,213.6]];
export const haie=[[-738.12,241.65],[-722.24,243.5],[-720.19,243.81]];
export const virage=[[-705.94,246.54],[-701.46,248.78],[-697.94,251.92],[-693.17,257.24],[-685.47,270.75]];
export const longStade=[[-804.32,205.5],[-743.33,248.03],[-711.5,269.43],[-753.87,334.68]];
// Premier trait, angle de chaque place et écartement. L'occupation est
// indicative. Deux cases bleues sont volontairement laissées libres.
export const rangees=[
  [-792.55,167.1,-.434,2.553,14,[[3,3],[8,0],[11,4]]],
  [-775.32,204.62,-.457,2.572,4,[[2,1]]],
  [-715.56,248.11,-1.36,3.407,2,[]],
  [-738.42,245.4,-1.461,2.613,8,[[0,0],[4,2]]],
  [-711.58,294.61,-2.083,2.506,10,[[3,3],[8,4]]],
  [-689.52,271.33,-.564,2.563,3,[[0,0]]]
];
export function caseStade([x,z,a,pas],i){
  return [x-Math.sin(a)*pas*i,z+Math.cos(a)*pas*i];
}
export const voituresStade=rangees.flatMap((r,n)=>r[5].map(([i,k])=>
  [...caseStade(r,i+.5),r[2]+((n+i)%2?Math.PI:0)+.017*Math.sin(13*i),k]));
// Dalles sportives planes, hors talus. Le raccord de la clôture suit
// ensuite le terrain, même sous la rangée de peupliers du stade.
export const solsPlans=[
  [[-760.35,201.89],[-759.38,185.03],[-745.46,181.85],[-735.83,174.77],
   [-721.61,188.27],[-726.15,193.52],[-719.47,207.26],[-742.68,218.09],[-750.23,204.22]],
  [[-773.4,188.14],[-767.91,185.98],[-765.72,191.14],[-771.17,193.73]]
];
