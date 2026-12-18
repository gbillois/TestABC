"""Relevé des cimes près de la promenade, du bras est et du barrage.

python3 tools/cimes.py, après bake.py. Même repère, pas de 50 cm.
Les positions de cimes ne déterminent pas à elles seules le pied des arbres.
"""
import json
from pathlib import Path
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
import bake

LAC = Path(bake.HERE).parent / 'src' / 'lac'


def mnh():
    # Dalles de 700 m. Pas de reprojection du MNH, livré en Lambert 93.
    tiles = []
    for z in (-700, 0):
        row = []
        for x in (-900, -200, 500):
            e, n = x + bake.X0, bake.Y0 - z
            url = (f'{bake.WMS}&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93'
                   f'&BBOX={e},{n-700},{e+700},{n}&WIDTH=1400&HEIGHT=1400&FORMAT=image/x-bil;bits=32')
            path = bake.fetch(url, f'mnh_{x}_{z}_700_700_2.bil')
            row.append(np.fromfile(path, dtype='<f4').reshape(1400, 1400))
        tiles.append(row)
    return np.nan_to_num(np.block(tiles))


def relever():
    topo = mnh()
    # Cimes isolées et jeunes sujets que le lissage sur 2 m confondait.
    sm = ndimage.gaussian_filter(topo, 1.7)
    j, i = np.nonzero((ndimage.maximum_filter(sm, 11) == sm) & (sm >= 3))
    xy = (np.stack([i, j], axis=1) + .5) / 2 - [900, 700]
    source = (LAC/'promeneurs-osm.js').read_text()
    tour = np.array(json.loads(source.split('Float32Array(')[1].split(')')[0])).reshape(-1, 2)
    d, k = cKDTree(tour).query(xy)
    h = ndimage.maximum_filter(topo, 5)[j, i]
    # Exclure la partie aménagée à la main de la base.
    # Le sentier de la dérivation passe sous une couverture forestière
    # dense, peu lisible sur les orthophotos à la résolution de jeu.
    x, z = xy.T
    derive = (x > 770) & (x < 1090) & (z > 95) & (z < 325)
    marais = (x > 200) & (x < 462) & (z > 250) & (z < 456)
    masque = ((d < 32) | derive | marais) & ((k < 826) | (k > 850))
    candidats = np.where(masque)[0]
    retenus = []
    for ix in candidats[np.argsort(-h[candidats])]:
        if retenus and np.min(np.linalg.norm(xy[ix]-xy[retenus], axis=1)) < min(5, 2.2+h[ix]*.135):
            continue
        retenus.append(int(ix))
    j, i, xy, h = [a[retenus] for a in (j, i, xy, h)]
    # Médiane de 16 rayons à mi-hauteur, bornée par la cime voisine.
    a = np.arange(16)[:, None] * np.pi/8
    r = np.arange(1, 22)
    rayons = [j[:, None, None]+np.sin(a)*r, i[:, None, None]+np.cos(a)*r]
    couvert = ndimage.map_coordinates(sm, rayons, order=1) > .55*h[:, None, None]
    largeur = np.median((np.cumprod(couvert, axis=-1).sum(axis=-1)+1)*.5, axis=1)
    voisin = cKDTree(xy).query(xy, k=2)[0][:, 1]
    rayon = np.clip(np.minimum(np.minimum(largeur+.35, .24*h+1.6), .74*voisin), 1.25, 8)
    col = ((h > 15) & (largeur < .25*h)).astype(int)
    return np.column_stack((xy, h, rayon, col))


if __name__ == '__main__':
    pics = relever()
    with (LAC/'cimes-ign.js').open('w') as f:
        print('// © IGN, MNH LiDAR HD (Licence Ouverte 2.0). Généré par tools/cimes.py.', file=f)
        print('// x, z, hauteur, rayon en mètres, port colonnaire. Tri par hauteur.', file=f)
        print('export const CIMES = [', file=f)
        for i in range(0, len(pics), 4):
            print('  '+','.join('[%.2f,%.2f,%.1f,%.1f,%d]' % tuple(p) for p in pics[i:i+4])+',', file=f)
        print('];', file=f)
    print(len(pics), 'cimes à examiner')
