"""Sommet de la Motte. Lancer python3 tools/motte.py.

MNT et MNH LiDAR HD IGN, Lambert-93, maille de 50 cm, Licence Ouverte 2.0.
Les axes des chemins et la clôture proviennent d'OpenStreetMap (ODbL).
Contours affinés sur la BD ORTHO. La végétation correspond à des cimes,
pas à un inventaire des troncs ni à des déterminations botaniques.
"""
import json
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
import bake

TRACE = json.loads((Path(bake.HERE).parent/'src/lac/motte-traces.json').read_text())
X, Z, COTE = 2336, 191, 640
OUEST, NORD = 2514, 380


def lidar(nom):
    a, b = bake.X0 + X, bake.Y0 - Z
    url = (f'{bake.WMS}&LAYERS=IGNF_LIDAR-HD_{nom}_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93'
           f'&BBOX={a},{b-COTE},{a+COTE},{b}&WIDTH={2*COTE}&HEIGHT={2*COTE}&FORMAT=image/x-bil;bits=32')
    path = bake.fetch(url, f'motte-{nom}-640-2.bil')
    r = np.fromfile(path, '<f4').reshape(2*COTE, 2*COTE)
    assert np.isfinite(r).all() and r.min() > -1
    return r


def chemin(x, z, ligne):
    d = np.full(x.shape, np.inf)
    for (a, b), (u, v) in zip(ligne, ligne[1:]):
        dx, dz = u-a, v-b
        t = np.clip(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz), 0, 1)
        d = np.minimum(d, (x-a-t*dx)**2+(z-b-t*dz)**2)
    return np.sqrt(d)


def main():
    sol, hauteur = lidar('MNT'), lidar('MNH')
    # Les maxima sur les deux ouvrages et sur le mât ne sont pas des arbres.
    z, x = np.indices(sol.shape, dtype=np.float32)*.5
    x += X+.25
    z += Z+.25
    # La paroi de la grotte, la plateforme de la table et les grilles
    # produisent aussi des pics dans le modèle de hauteur.
    hauteur[((x>2642)&(x<2681)&(z>506)&(z<543)) |
            ((x-2701)**2+(z-499)**2 < 8**2)] = 0
    couvert = nd.gaussian_filter(np.clip((hauteur-1)*.178, 0, 1), 4.7)
    # Deux grilles emboîtées. Le relief et l'ombre du sous-bois sont
    # échantillonnés aux sommets des triangles, non au centre des cases.
    donnees = bytearray()
    for marge, pas in [(0, 2), (84, .5)]:
        n = round((288-2*marge)/pas)+1
        zs, xs = np.indices((n, n))*pas + marge
        coords = np.array([(zs+NORD-Z)*2-.5, (xs+OUEST-X)*2-.5])
        y = nd.map_coordinates(sol, coords, order=1)-bake.WATER_LEVEL
        masque = nd.map_coordinates(couvert, coords, order=1)
        donnees.extend(np.rint(y*100).astype('<i2').tobytes())
        donnees.extend(np.rint(masque*255).astype('u1').tobytes())

    # Écarter les petites bosses d'un même houppier. Conserver les
    # lisières, même basses, et quelques arbres de l'étage intermédiaire.
    lisse = nd.gaussian_filter(hauteur, 1.65)
    candidats = (lisse == nd.maximum_filter(lisse, 9)) & (hauteur > 3.6)
    candidats &= (np.abs(x-2658) < 140) & (np.abs(z-524) < 140)
    xx, zz, h = x[candidats], z[candidats], hauteur[candidats]
    libre = np.full(h.shape, np.inf)
    for trace, largeur in [(TRACE['enrobe'], 1.95), (TRACE['piste'], 1.55),
                           (TRACE['cloture'], .47), (TRACE['grotte'], 1.3),
                           *[(l, 1) for l in TRACE['sentiers']]]:
        libre = np.minimum(libre, chemin(xx, zz, trace)-largeur)
    arbres = []
    for i in np.argsort(-h, kind='stable'):
        if libre[i] < .45:
            continue
        if any((xx[i]-a)**2+(zz[i]-b)**2 < (.58*(r+min(h[i]*.32, 7)))**2
               for a, b, _, r in arbres):
            continue
        rayon = min(7.5, h[i]*.38, 2.3+h[i]*.17)
        if h[i] < 11:
            rayon = min(rayon, libre[i]+1)
        arbres.append((xx[i], zz[i], h[i], rayon))

    # x, z en quarts de mètre depuis l'origine de la grille, h et r en cm.
    for a, b, h, r in arbres:
        donnees.extend(np.rint([(a-OUEST)*4, (b-NORD)*4, h*100, r*100]).astype('<u2').tobytes())
    (Path(bake.OUT)/'motte.bin').write_bytes(donnees)
    print(len(arbres), 'cimes,', len(donnees), 'octets')


if __name__ == '__main__':
    Path(bake.CACHE).mkdir(parents=True, exist_ok=True)
    main()
