// Distance signée aux segments, y compris les arcs échantillonnés et les
// angles rentrants de la rivière. Une marge ne dépend pas du sens du bord.
export function distanceContour(x, z, p) {
  let dedans = false, d2 = Infinity;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xa, za] = p[j], [xb, zb] = p[i], dx = xb - xa, dz = zb - za;
    if ((za > z) !== (zb > z) && x < xa + dx * (z - za) / dz) dedans = !dedans;
    const t = Math.max(0, Math.min(1, ((x - xa) * dx + (z - za) * dz) / (dx * dx + dz * dz || 1)));
    d2 = Math.min(d2, (x - xa - t * dx) ** 2 + (z - za - t * dz) ** 2);
  }
  return (dedans ? -1 : 1) * Math.sqrt(d2);
}
