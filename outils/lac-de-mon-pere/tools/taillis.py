"""Couvert bas de la prairie du Breuil au sud du jet (© IGN, LiDAR HD).
Après bake.py, lancer python3 tools/taillis.py. Repère et cache de cimes.py.
Ces points échantillonnent un volume de feuillage, pas un inventaire de troncs.
"""
import numpy as np
from scipy import ndimage
import cimes


def relever():
    topo = cimes.mnh()[1400:2300, 1800:2700]
    # Bosquets continus repérés sur la BD ORTHO. Laisser les grands arbres
    # isolés, le cercle de peupliers et les jardins au relevé des cimes.
    cadres = [(228, 242, 299, 295), (161, 206, 214, 280),
              (124, 230, 160, 253), (85, 303, 122, 330),
              (21, 233, 93, 318)]
    haut = ndimage.gaussian_filter(topo, 1.65)
    autour = ndimage.minimum_filter(haut, 5)
    pts = []
    rng = np.random.default_rng(7633)
    for x0, z0, x1, z1 in cadres:
        for j, z in enumerate(np.arange(z0, z1, 4.1)):
            for x in np.arange(x0 + (j % 2)*2.3, x1, 4.6):
                a, b = np.rint((np.array([x, z]) + rng.uniform(-.88, .88, 2))*2).astype(int)
                h = haut[b, a]
                if 1.32 < h < 7.9 and autour[b, a] > .79:
                    pts.append([a*.5+.25, b*.5+.25, round(float(h), 1)])
    return pts


if __name__ == '__main__':
    pts = relever()
    with (cimes.LAC/'taillis-ign.js').open('w') as f:
        print('// © IGN, MNH LiDAR HD (Licence Ouverte 2.0). Généré par tools/taillis.py.', file=f)
        print('// Est, sud, hauteur lissée en mètres. Relevé du couvert arbustif.', file=f)
        print('export const taillis = [', file=f)
        for i in range(0, len(pts), 5):
            print('  '+','.join(f'[{x},{z},{h}]' for x,z,h in pts[i:i+5])+',', file=f)
        print('];', file=f)
    print(len(pts), 'points de couvert')
