// Beaufort en mer, Guide marine Météo-France. Les fourchettes en nœuds
// entiers décrivent le réglage moyen. Le vent au bateau inclut les risées.
export const BRISES = [
  ['Calme', '< 1'], ['Très légère brise', '1–3'], ['Légère brise', '4–6'],
  ['Petite brise', '7–10'], ['Jolie brise', '11–16'], ['Bonne brise', '17–21'],
  ['Vent frais', '22–27'], ['Grand frais', '28–33'], ['Coup de vent', '34–40'],
  ['Fort coup de vent', '41–47'], ['Tempête', '48–55'], ['Violente tempête', '56–63'], ['Ouragan', '≥ 64']
];
// Limites en m/s, avant tout arrondi d'affichage.
const seuils = [.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
export function forceVent(u) {
  let i = 0;
  while (i < seuils.length && u >= seuils[i]) i++;
  return i;
}
export const noeuds = u => (u * 3600 / 1852).toFixed(1).replace('.', ',');
export const degres = a => String(((Math.round(a) % 360) + 360) % 360).padStart(3, '0') + '°';
export const secteur = a => ((Math.round(a / 45) % 8) + 8) % 8;
export function gisement(a) {
  const angle = Math.round(Math.abs(a));
  if (angle === 0) return 'De face';
  if (angle === 180) return 'Plein arrière';
  return angle + '° ' + (a > 0 ? 'tribord' : 'bâbord');
}
export function allureVoile(twa) {
  const a = Math.abs(twa);
  return a < 35 ? 'Face au vent' : a < 60 ? 'Au près' : a < 80 ? 'Bon plein' :
    a < 105 ? 'Au travers' : a < 135 ? 'Au largue' : a < 165 ? 'Grand largue' : 'Vent arrière';
}
