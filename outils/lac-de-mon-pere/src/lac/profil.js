// Certains portables signalent 8 à 12 processeurs logiques et 8 Go ou
// plus de mémoire tout en partageant la RAM entre le CPU et le GPU.
// Ne choisir qu'un point de départ. Le rythme mesuré prend ensuite
// le relais. Les options de développement high et faible restent prioritaires.
export function profilModeste({carte='',coeurs=8,memoire=8,taille=16384,flottant=true}){
  if(coeurs<=4||memoire<=4||taille<8192||!flottant)return true;
  if(/swiftshader|llvmpipe|software|Mali|Adreno|PowerVR/i.test(carte))return true;
  const gpu=carte.replace(/\((?:R|TM)\)|[®™]/gi,'').replace(/\s+/g,' ');
  if(/Intel.*\b(?:U?HD|Iris)\b|\bIntel Graphics\b/i.test(gpu))return true;
  return /\bRadeon (?:Vega \d+ |RX Vega \d+ )?Graphics\b|\bRadeon (?:610|660|740)M\b/i.test(gpu);
}
