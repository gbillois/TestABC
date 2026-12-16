#!/usr/bin/env python3
"""Prépare les données du lac de Vesoul-Vaivre à partir des sources publiques officielles.

Sources (Licence Ouverte Etalab 2.0, © IGN) :
  - RGE ALTI (MNT) via le WMS raster de la Géoplateforme IGN
  - BD ORTHO (orthophotographie) via le même WMS
  - BD TOPO V3 (contour du lac, bâtiments, ouvrages, végétation) via le WFS
Chiffres de calibration (Agence de l'eau Rhône-Méditerranée-Corse, suivi 2023) :
  - superficie 86 ha, volume ~1,7 million de m3, profondeur maximale ~2 m (2,2 m mesurés en 2011)

Usage :  python3 tools/bake.py            (télécharge dans tools/.cache puis écrit public/data)
Dépendances : numpy, pillow, pyproj, scipy
"""
import json, math, os, sys, urllib.request
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE = os.path.join(HERE, '.cache')
OUT = os.path.join(HERE, '..', '..', '..', 'lac-de-mon-pere', 'data')  # à côté du jeu compilé
os.makedirs(CACHE, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# Origine du repère du jeu (Lambert 93, EPSG:2154) : centre du lac.
X0, Y0 = 934024, 6730683
# Niveau normal du lac (m NGF), voir docs/SOURCES.md.
WATER_LEVEL = 215.70

# Repère du jeu : x = est, z = sud (le nord est -z), y = altitude - niveau du lac.
LAKE_AREA_HA = 86.0      # AERMC 2023
LAKE_VOLUME_M3 = 1.7e6   # AERMC 2023
LAKE_MAX_DEPTH = 2.2     # AERMC 2011 (2023 : "environ 2 m")

# Trois niveaux de détail emboîtés (demi-côté en m, résolution du MNT en m, côté de l'ortho en px).
LEVELS = {
    'lake': dict(cx=20, cy=15, hw=860, hh=620, dem=2.0, ortho=4096),
    # Les environs s'étendent vers l'est jusqu'à la Motte de Vesoul (3,5 km), visible depuis la rive ouest.
    'near': dict(cx=900, cy=-150, hw=2900, hh=2100, dem=4.0, ortho=4096),
    'far':  dict(cx=0, cy=0, hw=12000, hh=12000, dem=30.0, ortho=2048),
}

WMS = 'https://data.geopf.fr/wms-r?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154'
WFS = 'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&SRSNAME=EPSG:2154&OUTPUTFORMAT=application/json&COUNT=5000'


def fetch(url, name):
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        print('  téléchargement', name)
        data = urllib.request.urlopen(url, timeout=300).read()
        with open(path, 'wb') as f:
            f.write(data)
    return path


def bbox(level):
    L = LEVELS[level]
    return (X0 + L['cx'] - L['hw'], Y0 + L['cy'] - L['hh'], X0 + L['cx'] + L['hw'], Y0 + L['cy'] + L['hh'])


def dem(level):
    L = LEVELS[level]
    x0, y0, x1, y1 = bbox(level)
    w, h = int(round((x1 - x0) / L['dem'])), int(round((y1 - y0) / L['dem']))
    url = f"{WMS}&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES&BBOX={x0},{y0},{x1},{y1}&WIDTH={w}&HEIGHT={h}&FORMAT=image/x-bil;bits=32"
    a = np.fromfile(fetch(url, f'dem_{level}.bil'), dtype='<f4').reshape(h, w)
    a[a < -100] = np.nan
    if np.isnan(a).any():
        idx = ndimage.distance_transform_edt(np.isnan(a), return_distances=False, return_indices=True)
        a = a[tuple(idx)]
    return a  # ligne 0 = nord


def ortho(level, tiles=1):
    """Orthophoto. Le WMS limite la taille par requête : on assemble des tuiles."""
    L = LEVELS[level]
    x0, y0, x1, y1 = bbox(level)
    W = L['ortho']
    H = int(round(W * (y1 - y0) / (x1 - x0)))
    n = max(1, math.ceil(W / 2048))
    out = Image.new('RGB', (W, H))
    tw, th = W // n, math.ceil(H / n)
    for j in range(n):
        for i in range(n):
            px0, py0 = i * tw, j * th
            pw, ph = (W - px0 if i == n - 1 else tw), (H - py0 if j == n - 1 else th)
            bx0 = x0 + (x1 - x0) * px0 / W
            bx1 = x0 + (x1 - x0) * (px0 + pw) / W
            by1 = y1 - (y1 - y0) * py0 / H
            by0 = y1 - (y1 - y0) * (py0 + ph) / H
            url = f"{WMS}&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&BBOX={bx0},{by0},{bx1},{by1}&WIDTH={pw}&HEIGHT={ph}&FORMAT=image/jpeg"
            out.paste(Image.open(fetch(url, f'ortho_{level}_{i}_{j}.jpg')).convert('RGB'), (px0, py0))
    return out


def wfs(layer, level='near'):
    x0, y0, x1, y1 = bbox(level)
    feats, start = [], 0
    while True:  # le service renvoie au plus 5000 objets par page
        url = f"{WFS}&TYPENAMES=BDTOPO_V3:{layer}&BBOX={x0},{y0},{x1},{y1},urn:ogc:def:crs:EPSG::2154&STARTINDEX={start}"
        with open(fetch(url, f'bdtopo_{layer}_{start}.geojson')) as f:
            page = json.load(f)['features']
        feats += page
        if len(page) < 5000:
            return feats
        start += 5000


def local(coords):
    a = np.asarray(coords, dtype=float)[:, :2]
    return np.stack([a[:, 0] - X0, -(a[:, 1] - Y0)], 1)  # x est, z sud


def raster_mask(rings_xz, level):
    """Rasterise des anneaux (repère local) sur la grille du niveau donné."""
    L = LEVELS[level]
    x0, y0, x1, y1 = bbox(level)
    w, h = int(round((x1 - x0) / L['dem'])), int(round((y1 - y0) / L['dem']))
    img = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(img)
    for ring, value in rings_xz:
        px = [((x + X0 - x0) / L['dem'], (z - (Y0 - y1)) / L['dem']) for x, z in ring]
        d.polygon(px, fill=value)
    return np.array(img)


def write_u16(name, alt, base):
    """Altitude -> centimètres au-dessus de `base` (uint16)."""
    v = np.clip(np.round((alt - base) * 100), 0, 65535).astype('<u2')
    v.tofile(os.path.join(OUT, name))


def tree_zone(x, z, outline):
    """Zone où les arbres sont des objets 3D : autour du lac et sur la Motte."""
    bx0, bx1 = np.min(outline[:, 0]) - 600, np.max(outline[:, 0]) + 600
    bz0, bz1 = np.min(outline[:, 1]) - 600, np.max(outline[:, 1]) + 600
    near_lake = (x > bx0) & (x < bx1) & (z > bz0) & (z < bz1)
    return near_lake | (np.hypot(x - 2650, z - 520) < 900)


def mns(level):
    L = LEVELS[level]
    x0, y0, x1, y1 = bbox(level)
    w, h = int(round((x1 - x0) / L['dem'])), int(round((y1 - y0) / L['dem']))
    url = f"{WMS}&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS&BBOX={x0},{y0},{x1},{y1}&WIDTH={w}&HEIGHT={h}&FORMAT=image/x-bil;bits=32"
    a = np.fromfile(fetch(url, f'mns_{level}.bil'), dtype='<f4').reshape(h, w)
    a[~np.isfinite(a) | (a < -100)] = -1e4
    return a


def canopy(level='near', cell=2.0):
    """Hauteur de la végétation (MNH du LiDAR HD IGN), en tuiles, puis détection des houppiers."""
    x0, y0, x1, y1 = bbox(level)
    W, H = int(round((x1 - x0) / cell)), int(round((y1 - y0) / cell))
    n = max(1, math.ceil(max(W, H) / 2000))
    tw, th = math.ceil(W / n), math.ceil(H / n)
    chm = np.zeros((H, W), np.float32)
    for j in range(n):
        for i in range(n):
            px0, py0 = i * tw, j * th
            pw, ph = min(tw, W - px0), min(th, H - py0)
            bx0, bx1 = x0 + px0 * cell, x0 + (px0 + pw) * cell
            by1, by0 = y1 - py0 * cell, y1 - (py0 + ph) * cell
            url = (f"{WMS}&LAYERS=IGNF_LIDAR-HD_MNH_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93"
                   f"&BBOX={bx0},{by0},{bx1},{by1}&WIDTH={pw}&HEIGHT={ph}&FORMAT=image/x-bil;bits=32")
            a = np.fromfile(fetch(url, f'mnh_{level}_{i}_{j}.bil'), dtype='<f4').reshape(ph, pw)
            chm[py0:py0 + ph, px0:px0 + pw] = np.nan_to_num(a, nan=0)
    return chm, (x0, y1, cell)


def trees_from_chm(chm, origin, mask_fn):
    """Sommets locaux du MNH = arbres. Rayon et forme (rond ou colonnaire) estimés autour du sommet."""
    x0, ytop, cell = origin
    sm = ndimage.gaussian_filter(chm, 0.8)
    peak = (sm == ndimage.maximum_filter(sm, size=5)) & (sm > 4.0)
    js, is_ = np.nonzero(peak)
    out = []
    # Rayon du houppier : la moitié de la distance au sommet voisin, bornée par une allométrie simple.
    pts = np.stack([is_ * cell, js * cell], 1).astype(float)
    tree_ix = {}
    grid = {}
    for n, (px, pz) in enumerate(pts):
        grid.setdefault((int(px // 20), int(pz // 20)), []).append(n)
    def nearest(n):
        px, pz = pts[n]; gx, gz = int(px // 20), int(pz // 20); best = 30.0
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                for m in grid.get((gx + a, gz + b), ()):
                    if m != n:
                        best = min(best, math.hypot(pts[m][0] - px, pts[m][1] - pz))
        return best
    for n, (j, i) in enumerate(zip(js, is_)):
        h = float(chm[j, i])
        x = x0 + (i + .5) * cell - X0
        z = -((ytop - (j + .5) * cell) - Y0)
        if not mask_fn(x, z):
            continue
        # Largeur réelle du houppier : distance médiane, sur 8 directions, où le MNH tombe sous 55 % du sommet.
        reach = []
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, 1), (1, -1), (-1, -1)):
            k = 1
            while k < 8 and 0 <= j + dj * k < chm.shape[0] and 0 <= i + di * k < chm.shape[1] and chm[j + dj * k, i + di * k] > .55 * h:
                k += 1
            reach.append(k * cell * (1.414 if di and dj else 1))
        width = float(np.median(reach))
        nn = nearest(n)
        # Canopée fermée : les houppiers se touchent (rayon ~0,7 x la distance au voisin).
        radius = float(np.clip(min(.72 * nn, .22 * h + 2), 1.2, 8))
        columnar = h > 15 and width < .26 * h  # peupliers : rayon mesuré < 26 % de la hauteur
        if columnar:
            radius = float(np.clip(min(radius, .11 * h + .6), 1.2, 3.8))
        out.append((round(x, 1), round(z, 1), round(h, 1), round(radius, 1), 1 if columnar else 0))
    return out


def main():
    print('Contour du lac (BD TOPO plan_d_eau)')
    lake = [f for f in wfs('plan_d_eau') if f['properties'].get('toponyme') == 'Lac de Vaivre'][0]
    poly = lake['geometry']['coordinates'][0]
    outline = local(poly[0])
    islands = [local(r) for r in poly[1:]]

    def ring_area(r):
        x, z = r[:, 0], r[:, 1]
        return 0.5 * abs(np.dot(x, np.roll(z, -1)) - np.dot(z, np.roll(x, -1)))

    area = ring_area(outline) - sum(ring_area(r) for r in islands)
    print(f'  surface BD TOPO : {area/1e4:.2f} ha (AERMC : {LAKE_AREA_HA} ha)')

    print('MNT RGE ALTI')
    dems = {k: dem(k) for k in LEVELS}
    cell = LEVELS['lake']['dem']
    water_mask = raster_mask([(outline, 1)] + [(r, 0) for r in islands], 'lake').astype(bool)
    inner = ndimage.binary_erosion(water_mask, iterations=10)
    lidar_level = float(np.median(dems['lake'][inner]))
    ring = ndimage.binary_dilation(water_mask, iterations=3) & ~water_mask
    bank = float(np.median(dems['lake'][ring]))
    print(f'  surface de l\'eau vue par le LiDAR : {lidar_level:.2f} m NGF ; rives : {bank:.2f} m NGF (médiane)')
    # Le LiDAR a survolé un lac abaissé (rives 2,4 m au-dessus de l'eau). Niveau normal retenu :
    # AERMC « 215 m », grève de galets de la photo 1 juste sous l'herbe -> 215,70 m NGF (à vérifier).
    level = WATER_LEVEL
    print(f'  niveau normal retenu : {level:.2f} m NGF')

    # Bathymétrie : aucune carte publique trouvée. Profil de gravière calé sur les chiffres officiels :
    # talus depuis la rive puis fond quasi plat, volume total = 1,7 Mm3, maximum ~2,2 m.
    dist = ndimage.distance_transform_edt(water_mask) * cell
    rng = np.random.default_rng(1976)
    lowfreq = ndimage.gaussian_filter(rng.standard_normal(water_mask.shape), 25)
    lowfreq /= np.abs(lowfreq).max()
    ripple = ndimage.gaussian_filter(rng.standard_normal(water_mask.shape), 4)
    ripple /= np.abs(ripple).max()
    talus = 14.0  # m : largeur du talus de berge

    def profile(floor):
        t = np.clip(dist / talus, 0, 1)
        ramp = t * t * (3 - 2 * t)
        return (floor + 0.12 * lowfreq + 0.03 * ripple) * ramp * 0.92 + 0.08 * np.clip(dist / 3, 0, 1)

    lo, hi = 1.0, 3.0
    for _ in range(40):
        mid = (lo + hi) / 2
        vol = profile(mid)[water_mask].sum() * cell * cell
        lo, hi = (mid, hi) if vol < LAKE_VOLUME_M3 * area / (LAKE_AREA_HA * 1e4) else (lo, mid)
    depth = np.where(water_mask, profile(lo), 0)
    vol = depth.sum() * cell * cell
    print(f'  bathymétrie modélisée : volume {vol/1e6:.2f} Mm3, profondeur max {depth.max():.2f} m, moyenne {depth[water_mask].mean():.2f} m')

    # Berges : le MNT LiDAR voit la surface de l'eau ; on garde les rives au-dessus du niveau.
    lake_dem = dems['lake'].copy()
    shore = ndimage.binary_dilation(water_mask, iterations=2) & ~water_mask
    lake_dem[shore] = np.maximum(lake_dem[shore], level + 0.15)
    # Le LiDAR a été survolé lac abaissé : à 40 m de la rive, la pelouse ne descend pas sous le niveau
    # normal + 22 cm (sinon l'eau affleurerait au milieu de l'herbe, ce que les photos démentent).
    bankzone = (ndimage.distance_transform_edt(~water_mask) * cell < 40) & ~water_mask
    lake_dem[bankzone] = np.maximum(lake_dem[bankzone], level + 0.22)
    lake_dem = np.where(water_mask, level - depth, lake_dem)

    base = 150.0
    write_u16('lake_dem.bin', lake_dem, base)
    # Végétation hors des zones d'arbres 3D : on la garde dans le relief (MNS pour le lointain,
    # MNT + hauteur de végétation pour les environs) afin que les crêtes boisées aient leur vraie silhouette.
    dems['far'] = np.maximum(dems['far'], mns('far'))
    chm_near, _ = canopy('near')
    Ln = LEVELS['near']
    cn = ndimage.zoom(ndimage.maximum_filter(chm_near, 3), 2.0 / Ln['dem'], order=1)[:dems['near'].shape[0], :dems['near'].shape[1]]
    zz, xx = np.mgrid[0:dems['near'].shape[0], 0:dems['near'].shape[1]]
    xw = Ln['cx'] - Ln['hw'] + (xx + .5) * Ln['dem']
    zw = -(Ln['cy'] + Ln['hh']) + (zz + .5) * Ln['dem']
    treezone = tree_zone(xw, zw, outline)
    canopy_add = np.where(treezone, 0, ndimage.gaussian_filter(cn, 1.0))
    dems['near'] = dems['near'] + np.where(canopy_add > 3, canopy_add * .9, 0)
    # Les niveaux plus grossiers : on enfonce sous l'eau tout ce qui est dans le plan d'eau.
    for k in ('near', 'far'):
        m = raster_mask([(outline, 1)] + [(r, 0) for r in islands], k).astype(bool)
        d = dems[k].copy()
        d[m] = level - 1.8
        write_u16(f'{k}_dem.bin', d, base)

    print('Orthophotos BD ORTHO')
    for k in LEVELS:
        img = ortho(k)
        img.save(os.path.join(OUT, f'{k}_ortho.jpg'), quality=86, optimize=True)
        small = img.resize((img.width // 2, img.height // 2), Image.LANCZOS)
        small.save(os.path.join(OUT, f'{k}_ortho_small.jpg'), quality=82, optimize=True)

    print('Bâtiments BD TOPO')
    buildings = []
    for f in wfs('batiment'):
        p, g = f['properties'], f['geometry']
        rings = g['coordinates'][0] if g['type'] == 'MultiPolygon' else g['coordinates']
        r = local(rings[0])
        c = r.mean(0)
        Ln = LEVELS['near']
        if not (Ln['cx'] - Ln['hw'] + 20 < c[0] < Ln['cx'] + Ln['hw'] - 20 and -Ln['cy'] - Ln['hh'] + 20 < c[1] < -Ln['cy'] + Ln['hh'] - 20):
            continue
        h = p.get('hauteur') or (3.0 * (p.get('nombre_d_etages') or 1) + 1.5)
        buildings.append({
            'r': np.round(r, 1).tolist(),
            'h': round(float(h), 1),
            'z': round(float(p.get('altitude_minimale_sol') or level), 1) - round(level, 2),
            'u': p.get('usage_1'), 'n': p.get('nature'), 'hmax': p.get('altitude_maximale_toit')})
    print(f'  {len(buildings)} bâtiments')

    print('Arbres (MNH LiDAR HD IGN)')
    chm, origin = canopy('near')
    # La chapelle de la Motte domine les arbres : on dégage ses abords (12 m) pour qu'elle reste visible.
    chapels = [np.mean(b['r'], 0) for b in buildings if b['u'] == 'Religieux']
    def keep(x, z):
        if any(math.hypot(x - c[0], z - c[1]) < 12 for c in chapels):
            return False
        return bool(tree_zone(np.array(x), np.array(z), outline))
    trees = trees_from_chm(chm, origin, keep)
    print(f'  {len(trees)} arbres, dont {sum(t[4] for t in trees)} colonnaires (peupliers)')
    with open(os.path.join(OUT, 'trees.json'), 'w') as f:
        json.dump(trees, f, separators=(',', ':'))

    print('Ouvrages et lieux')
    works = []
    for f in wfs('construction_lineaire'):
        p = f['properties']
        if p['nature'] in ('Barrage', 'Mur', 'Mur de soutènement'):
            g = f['geometry']
            c = g['coordinates'][0] if g['type'].startswith('Multi') else g['coordinates']
            works.append({'nature': p['nature'], 'line': np.round(local(c), 1).tolist()})
    rivers = []
    for f in wfs('troncon_hydrographique'):
        p, g = f['properties'], f['geometry']
        lines = g['coordinates'] if g['type'].startswith('Multi') else [g['coordinates']]
        for c in lines:
            rivers.append({'name': p.get('cpx_toponyme_de_cours_d_eau') or p.get('toponyme'), 'line': np.round(local(c), 1).tolist()})

    pois = {}
    for f in wfs('toponymie'):
        p = f['properties']
        c = f['geometry']['coordinates']
        while isinstance(c[0], list):
            c = c[0]
        name = p.get('graphie_du_toponyme')
        if name in ('base de voile', 'le lac', 'ludolac', 'lac de vaivre', 'les rives du lac', 'pelouse de vesoul-vaivre', 'le marais'):
            pois[name] = [round(c[0] - X0, 1), round(-(c[1] - Y0), 1)]

    meta = {
        'source': 'IGN Géoplateforme (RGE ALTI, BD ORTHO, BD TOPO V3), Licence Ouverte Etalab 2.0',
        'crs': 'EPSG:2154', 'origin': [X0, Y0], 'axes': 'x = est, z = sud, y = altitude - niveau du lac',
        'waterLevel': round(level, 2), 'heightBase': base, 'heightScale': 0.01,
        'levels': {k: {
            'x0': L['cx'] - L['hw'], 'x1': L['cx'] + L['hw'],
            'z0': -(L['cy'] + L['hh']), 'z1': -(L['cy'] - L['hh']),
            'w': int(round(2 * L['hw'] / L['dem'])), 'h': int(round(2 * L['hh'] / L['dem'])), 'cell': L['dem'],
        } for k, L in LEVELS.items()},
        'lake': {
            'outline': np.round(outline, 1).tolist(),
            'islands': [np.round(r, 1).tolist() for r in islands],
            'areaHa': round(area / 1e4, 2), 'volumeM3': round(vol), 'maxDepth': round(float(depth.max()), 2),
            'meanDepth': round(float(depth[water_mask].mean()), 2),
            'secchi': [0.3, 1.2],
        },
        'pois': pois, 'works': works, 'rivers': rivers,
    }
    with open(os.path.join(OUT, 'lake.json'), 'w') as f:
        json.dump(meta, f, separators=(',', ':'), ensure_ascii=False)
    with open(os.path.join(OUT, 'buildings.json'), 'w') as f:
        json.dump(buildings, f, separators=(',', ':'), ensure_ascii=False)
    print('Terminé :', OUT)


if __name__ == '__main__':
    sys.exit(main())
