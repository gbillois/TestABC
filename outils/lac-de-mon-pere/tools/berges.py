"""Fonds de vallée et sections des bras autour du barrage.

Exécuter avec python3 tools/berges.py. IGN, MNT LiDAR HD et BD TOPO V3
(tronçons hydrographiques), Licence Ouverte 2.0. Le MNT ne mesure pas
la bathymétrie. Dans le sous-bois les largeurs restent des estimations.
"""
from pathlib import Path
import json

import numpy as np
from scipy import ndimage
import bake

LAC = Path(bake.HERE).parent / 'src' / 'lac'


def mnt(x, z, w, h):
    a, b = bake.X0+x, bake.Y0-z
    url = (f'{bake.WMS}&LAYERS=IGNF_LIDAR-HD_MNT_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93'
           f'&BBOX={a},{b-h},{a+w},{b}&WIDTH={w*2}&HEIGHT={h*2}&FORMAT=image/x-bil;bits=32')
    path = bake.fetch(url, f'hd_{x}_{z}_{w}_{h}_2.bil')
    raster = np.fromfile(path, '<f4').reshape(2*h, 2*w)
    assert np.isfinite(raster).all() and raster.min() > 180

    def hauteur(xe, zs):
        # Les sommets du jeu correspondent aux intersections des pixels.
        coord = [(zs-z)*2-.5, (xe-x)*2-.5]
        return ndimage.map_coordinates(raster, coord, order=1, mode='nearest') - bake.WATER_LEVEL
    return hauteur


def troncons():
    a, b = bake.X0, bake.Y0
    url = (f'{bake.WFS}&TYPENAMES=BDTOPO_V3:troncon_hydrographique'
           f'&BBOX={a+390},{b-710},{a+1135},{b+270},urn:ogc:def:crs:EPSG::2154')
    with open(bake.fetch(url, 'bras-ign.geojson')) as f:
        lignes = json.load(f)['features']
    table = {}
    for ligne in lignes:
        p = ligne['properties']
        if str(p['position_par_rapport_au_sol']) != '0' or p['persistance'] != 'Permanent':
            continue
        coords = np.array(ligne['geometry']['coordinates'], dtype=float)
        xy = coords.reshape((-1, coords.shape[-1]))[:, :2]
        table[int(p['cleabs'].split('EAU')[-1])] = (xy - [a, b]) * [1, -1]
    return table


def section(trace, hauteur, maxi):
    # Recaler les axes simplifiés sur le fond du lit dans les coupes où
    # les deux berges se lisent. Médiane sur les voisins pour ne pas suivre
    # un point bas isolé. Aucune rectification des extrémités raccordées.
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(trace, axis=0), axis=1))]
    a = np.linspace(0, d[-1], int(d[-1]/2.55)+2)
    xy = np.array([np.interp(a, d, q) for q in trace.T])
    smooth = lambda v, s: ndimage.gaussian_filter1d(v, s, axis=-1, mode='nearest')
    normal = np.gradient(smooth(xy, 1.15), axis=1)[::-1] * [[1], [-1]]
    normal /= np.linalg.norm(normal, axis=0)
    r = np.linspace(-7, 7, 57)
    base = smooth(xy, .94)
    def coupe(axe):
        return hauteur(*(axe[:, :, None]+normal[:, :, None]*r))
    y = smooth(coupe(base), 1.32)
    fond = y[:, 12:-12].min(axis=1)
    contraste = (np.minimum(y[:, :5].mean(axis=1), y[:, -5:].mean(axis=1))-fond)
    poids = np.exp(-(y-fond[:, None])/.16-(r/3.5)**2)
    ecart = np.average(np.broadcast_to(r, y.shape), axis=1, weights=poids)
    decal = smooth(np.clip(ecart, -3.2, 3.2)*np.clip(contraste/.58, .08, 1), .92)
    coef = np.clip(np.minimum(a, a[-1]-a)/5, 0, 1)
    axe = xy+(base-xy+normal*decal)*coef
    y = coupe(axe)
    bas = y[:, 25:32].min(axis=1)
    rayon = smooth(np.sum(y < bas[:, None]+.49, axis=1)*.125, 1.32)
    rayon = np.clip(rayon, .91, maxi)
    return np.column_stack((axe.T, rayon)).round(2)


def main():
    est = mnt(270, -650, 930, 1080)
    sud = mnt(858, 390, 256, 320)
    # Pas de 50 cm, origine sur le premier sommet du maillage de 2 m.
    # Les secteurs à l'ouest du petit pont gardent le relief du lac.
    x, z = np.meshgrid(np.arange(769, 1137.25, .5), np.arange(110, 382.25, .5))
    y = est(x, z)
    # Quelques points isolés ont été interpolés sur des branches.
    milieu = ndimage.median_filter(y, 3)
    y = np.clip(y, milieu-.23, milieu+.23)
    bits = np.array([x[0, 0], z[0, 0], x.shape[1], x.shape[0]], '<i2')
    with (Path(bake.OUT)/'berges.bin').open('wb') as f:
        bits.tofile(f)
        np.rint(y*100).astype('<i2').tofile(f)

    bd = troncons()
    # La dérivation souterraine sous le petit bassin est volontairement
    # absente du dessin de surface. Les canaux de liaison sont très courts.
    axes = {
        'DIGUE': ([220634773, 319052429], 1.76),
        'MARAIS': ([319052428], 1.49),
        'DERIVATION': ([220634767, 220634772, 2222785868], 4.12),
        'SUD': ([43712851], 4.11),
        'LIAISON_OUEST': ([2222665079], 1.36),
        'LIAISON_EST': ([2222665078], 1.46),
        'FOSSE_EST': ([2222671626], 1.78),
    }
    def mnt_global(x, z):
        return np.where(z > 410, sud(x, z), est(x, z))
    with (LAC/'rus-ign.js').open('w') as f:
        print('// © IGN, BD TOPO et MNT LiDAR HD. Licence Ouverte 2.0. Généré par tools/berges.py.', file=f)
        print('// x, z, demi-largeur estimée (m). Les portions souterraines sont exclues.', file=f)
        for nom, (cles, largeur) in axes.items():
            ligne = np.concatenate([bd[k][int(i > 0):] for i, k in enumerate(cles)])
            p = section(ligne, mnt_global, largeur)
            print('export const '+nom+' = [', file=f)
            for i in range(0, len(p), 5):
                print('  '+','.join('[%g,%g,%g]' % tuple(v) for v in p[i:i+5])+',', file=f)
            print('];', file=f)


if __name__ == '__main__':
    main()
