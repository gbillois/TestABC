#!/usr/bin/env python3
"""Compare les stations de tour-aerien.cjs avec la BD ORTHO de l'IGN.

Mesure de calage, pas un relevé de géomètre. L'estimation par luminance
est fragile sous les arbres, sur les ombres et aux carrefours. Les planches
sont donc produites aussi pour les tronçons écartés du bilan numérique.
"""
import csv
import json
import os
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter1d, map_coordinates

from bake import WMS, X0, Y0, fetch

DOSSIER = Path(os.environ.get('LAC_OUT', '/tmp/lactour'))
PAS = 5  # pixels par mètre
ORIGINE = np.array([-900, -700])


def photo():
    """Tuiles du WMS orthophoto en Lambert 93, couvrant toutes les vues."""
    im = Image.new('RGB', (10000, 8000))
    for j in range(4):
        for i in range(5):
            if (i == 4 and j < 2) or (j == 3 and i < 3):
                continue
            x, z = ORIGINE + np.array([i, j]) * 400
            a, b = X0+x, Y0-z
            url = (f'{WMS}&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&BBOX={a},{b-400},{a+400},{b}'
                   '&WIDTH=2000&HEIGHT=2000&TRANSPARENT=FALSE&FORMAT=image/jpeg')
            with Image.open(fetch(url, f'tour20_{i}_{j}.jpg')) as tuile:
                im.paste(tuile, (i*2000, j*2000))
    return im


def axe_osm():
    code = "import {TOUR} from './src/lac/promeneurs-osm.js'; console.log(JSON.stringify([...TOUR]));"
    brut = subprocess.check_output(['node', '--input-type=module', '-e', code],
                                    cwd=Path(__file__).resolve().parents[1])
    return np.asarray(json.loads(brut)).reshape(-1, 2)


def bande(ligne):
    # Centre et largeur de la bande claire qui ressemble le plus à la piste.
    clair = gaussian_filter1d(ligne, 1) > 178
    bords = np.flatnonzero(np.diff(np.r_[False, clair, False]))
    if len(bords):
        a, b = min(bords.reshape(-1, 2), key=lambda p: abs(p.mean()-60) + .6*abs(p[1]-p[0]-32))
        if 20 <= b-a <= 49 and abs(a+b-121) < 66:
            return [(a+b-121)/20, (b-a)/10]
    return [np.nan, np.nan]


def profils(im, jeu):
    osm = axe_osm()
    assert len(jeu) == len(osm) == 981, 'Le nombre de stations a changé. Revoir les plages de contrôle.'
    axe = np.roll(osm, -1, 0) - np.roll(osm, 1, 0)
    axe /= np.linalg.norm(axe, axis=1)[:, None]
    normale = np.stack([-axe[:, 1], axe[:, 0]], axis=1)
    # Médiane de 13 coupes perpendiculaires de 12 m par point OSM.
    p = (osm[:, None, None, :] + normale[:, None, None, :]*np.arange(-6, 6.01, .1)[None, :, None, None]
         + axe[:, None, None, :]*np.linspace(-1.6, 1.6, 13)[None, None, :, None])
    p = (p-ORIGINE)*PAS-.5
    lum = map_coordinates(np.asarray(im.convert('L')), [p[..., 1], p[..., 0]], order=1)
    centre, largeur = np.array([bande(r) for r in np.median(lum, axis=2)]).T
    i = np.arange(len(jeu))
    # La passerelle, la plage et les dalles du parvis à l'ouest ont
    # plusieurs surfaces claires contiguës, à contrôler visuellement.
    ok = np.isfinite(centre) & ((i < 332) | (i > 396)) & ((i < 826) | (i > 849))
    ecart = np.sum((jeu[:, :2]-osm)*normale, axis=1)-centre
    diff = jeu[:, 2]-largeur
    with (DOSSIER/'calage.csv').open('w', newline='') as f:
        out = csv.writer(f)
        out.writerow(('station', 'retenue', 'ecart_osm_m', 'ecart_jeu_m', 'largeur_lue_m', 'largeur_jeu_m'))
        for k in i:
            out.writerow([k, int(ok[k])]+[round(y, 3) if np.isfinite(y) else ''
                                           for y in (-centre[k], ecart[k], largeur[k], jeu[k, 2])])
    print(f'{ok.sum()} stations retenues sur {len(i)}. Écarts absolus en mètres')
    for nom, d in [('Axe OSM', centre), ('Axe du jeu', ecart), ('Largeur', diff)]:
        v = np.abs(d[ok])
        print(f'{nom}   moyenne {v.mean():.3f}   médiane {np.median(v):.3f}   P90 {np.percentile(v,90):.3f}')


def planches(im, jeu, meta):
    r = meta['largeur']*.5*PAS
    for vue, taille, colonnes in [('dessus', 440, 2), ('pied', 360, 4)]:
        stations = [v['i'] for v in meta['vues'] if v['vue'] == vue]
        double = 2 if vue == 'dessus' else 1
        n = colonnes * 5
        for j in range(0, len(stations), n):
            plan = Image.new('RGB', (taille*colonnes*double, 5*(taille+25)), '#14232a')
            for k, i in enumerate(stations[j:j+n]):
                x, z = k % colonnes * taille * double, k // colonnes * (taille+25)
                legende = f'{i:03d}   '
                if double == 2:
                    u, v = (jeu[i, :2]-ORIGINE)*PAS
                    cadre = tuple(np.rint([u-r, v-r, u+r, v+r]).astype(int))
                    plan.paste(im.crop(cadre).resize((taille, taille)), (x, z))
                    legende += 'BD ORTHO (c) IGN   /   Jeu   -   (c) contributeurs OpenStreetMap'
                with Image.open(DOSSIER/f'{vue}-{i:03d}.jpg') as rendu:
                    plan.paste(rendu.resize((taille, taille)), (x+(double-1)*taille, z))
                ImageDraw.Draw(plan).text((x+5, z+taille+4), legende, fill='white')
            plan.save(DOSSIER/f'planche-{vue}-{j//n+1}.jpg', quality=94)


if __name__ == '__main__':
    chemin = np.asarray(json.loads((DOSSIER/'chemin.json').read_text()))
    fond = photo()
    profils(fond, chemin)
    planches(fond, chemin, json.loads((DOSSIER/'vues.json').read_text()))
