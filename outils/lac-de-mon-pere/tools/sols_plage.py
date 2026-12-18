"""Projeter les surfaces du dossier Plage dans le repère du jeu.

La source du propriétaire reste hors dépôt. Les contours en mètres sont
livrés avec le jeu, sans dépendance au dossier lors de la compilation.
"""
from pathlib import Path
import math
import json

root = Path(__file__).resolve().parents[1]
plan = json.loads((root / 'photos-reference/plage/plage-modele/Plage.json').read_text())
angle = math.radians(-plan['orientation_deg'])
c, s = math.cos(angle), math.sin(angle)


def projeter(point):
    x, y = point
    return [round(836+c*x+s*y, 2), round(513+s*x-c*y, 2)]


def boucle(points):
    anneau = [projeter(p) for p in points]
    if anneau[-1] == anneau[0]:
        anneau.pop()
    return anneau


with (root/'src/lac/sols-plage-data.js').open('w') as f:
    print('// Dossier Plage, contours projetés en mètres par tools/sols_plage.py.', file=f)
    print('export const SOLS = [', file=f)
    for sol in reversed(plan['sols']):
        # Le rivage, la plage et la promenade ont leur propre calage IGN.
        if sol['id'] in ('Eau', 'Sol', 'Sable', 'Rive', 'Sud'):
            continue
        for pol in sol['polygones']:
            points = [boucle(p) for p in [pol['exterieur'], *pol['trous']]]
            contour = json.dumps(points, separators=(',', ':'))
            print(f"  ['{sol['id']}','{sol['matiere']}',{contour}],", file=f)
    print('];', file=f)
    print('export const BATIMENTS_PLAGE = {', file=f)
    for k, v in plan['volumes'].items():
        print(f"  {k}: {json.dumps(boucle(v['contour_xy']))},", file=f)
    print('};', file=f)
    print('export const SEUILS = {', file=f)
    for k, v in plan['volumes'].items():
        print(f"  {k}: {1.8 + v['z_sol']:.2f},", file=f)
    print('};', file=f)
    print('export const MAIL = '+json.dumps(boucle(plan['alignements_placette']))+';', file=f)
