// Position réelle du soleil au-dessus du lac (algorithme de la NOAA, précision ~0,1°).
// Repère : +x est, -z nord, +y zénith (même convention que Sierra Water).
export const VESOUL = {lat: 47.6350, lon: 6.1173};

const rad = Math.PI / 180;
// Convergence des méridiens du Lambert 93 au centre du lac.
// Le nord du quadrillage IGN diffère du nord vrai de 2,26°.
export const convergence = .725607765 * (VESOUL.lon - 3);

// Heure légale française : UTC+1, UTC+2 du dernier dimanche de mars au dernier dimanche d'octobre.
function lastSunday(year, month) {
  const d = new Date(Date.UTC(year, month + 1, 0));
  return d.getUTCDate() - d.getUTCDay();
}
export function parisOffset(year, month, day, hour) {
  const start = lastSunday(year, 2), end = lastSunday(year, 9);
  const summer = (month > 2 && month < 9) ||
    (month === 2 && (day > start || (day === start && hour >= 2))) ||
    (month === 9 && (day < end || (day === end && hour < 3)));
  return summer ? 2 : 1;
}

// month: 0-11, hours: heure légale décimale.
export function sunPosition(year, month, day, hours, {lat, lon} = VESOUL) {
  const utc = hours - parisOffset(year, month, day, hours);
  const t0 = Date.UTC(year, month, day) / 864e5 + 2440587.5 + utc / 24;
  const T = (t0 - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * .0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - .0001537 * T);
  const e = .016708634 - T * (.000042037 + .0000001267 * T);
  const C = Math.sin(M * rad) * (1.914602 - T * (.004817 + .000014 * T)) +
    Math.sin(2 * M * rad) * (.019993 - .000101 * T) + Math.sin(3 * M * rad) * .000289;
  const lambda = L0 + C - .00569 - .00478 * Math.sin((125.04 - 1934.136 * T) * rad);
  const eps = 23 + (26 + (21.448 - T * (46.815 + T * (.00059 - T * .001813))) / 60) / 60 +
    .00256 * Math.cos((125.04 - 1934.136 * T) * rad);
  const decl = Math.asin(Math.sin(eps * rad) * Math.sin(lambda * rad));
  const y = Math.tan(eps * rad / 2) ** 2;
  const eqTime = 4 / rad * (y * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) +
    4 * e * y * Math.sin(M * rad) * Math.cos(2 * L0 * rad) - .5 * y * y * Math.sin(4 * L0 * rad) -
    1.25 * e * e * Math.sin(2 * M * rad));
  const solarMinutes = utc * 60 + eqTime + 4 * lon;
  const ha = (solarMinutes / 4 - 180) * rad;
  const phi = lat * rad;
  const cosZ = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha);
  const elevation = Math.asin(Math.max(-1, Math.min(1, cosZ)));
  const azimuth = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi)) + Math.PI;
  const c = Math.cos(elevation);
  return {
    elevation: elevation / rad, azimuth: azimuth / rad,
    direction: {x: c * Math.sin(azimuth - convergence*rad), y: Math.sin(elevation), z: -c * Math.cos(azimuth - convergence*rad)},
  };
}

// Lever et coucher (élévation -0,833°), en heures légales, par recherche simple.
export function daylight(year, month, day) {
  const at = h => sunPosition(year, month, day, h).elevation + .833;
  const find = (a, b) => { for (let i = 0; i < 40; i++) { const m = (a + b) / 2; (at(a) < 0) === (at(m) < 0) ? a = m : b = m; } return (a + b) / 2; };
  return {sunrise: find(2, 13), sunset: find(13, 23.5)};
}
