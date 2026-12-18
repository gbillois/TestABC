"""Relever les pans de toit des bâtiments proches du circuit, hors ligne.

BD TOPO = emprise au mur, usage, hauteur et contrôle du faîtage. La hauteur
du toit est mesurée par le MNH LiDAR HD + le MNT RGE ALTI (Lambert 93).
Pas de façade ni d'image privée utilisée. Exécuter après tools/bake.py.
"""
import json
from pathlib import Path
import math
import numpy as np
from scipy.spatial import cKDTree
import bake
from cimes import LAC, mnh

NIVEAU = json.loads((Path(bake.OUT)/'lake.json').read_text())['waterLevel']


def mnt():
    tiles = []
    for z in (-700, 0):
        row = []
        for x in (-900, -200, 500):
            e, n = x + bake.X0, bake.Y0 - z
            url = (f'{bake.WMS}&LAYERS=ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES'
                   f'&BBOX={e},{n-700},{e+700},{n}&WIDTH=1400&HEIGHT=1400&FORMAT=image/x-bil;bits=32')
            path = bake.fetch(url, f'mnt_{x}_{z}_700_700_2.bil')
            row.append(np.fromfile(path, dtype='<f4').reshape(1400, 1400))
        tiles.append(row)
    return np.block(tiles)


def interieur(poly, surface):
    # Écarter les retours du bord (mélange façade / toit) et les points
    # au sol. Un arbre qui dépasse d'une toiture ne doit pas créer un pic.
    x0,z0 = np.floor((poly.min(0) + [900,700])*2).astype(int)
    x1,z1 = np.ceil((poly.max(0) + [900,700])*2).astype(int)
    if x0<0 or z0<0 or x1>surface.shape[1] or z1>surface.shape[0]:
        return np.empty((0,2)),np.empty(0)
    j,i = np.mgrid[z0:z1,x0:x1]
    x,z = (i+.5)*.5-900,(j+.5)*.5-700
    dedans,loin = np.zeros(x.shape,bool),np.ones(x.shape,bool)
    for (a,b),(u,v) in zip(poly,np.roll(poly,-1,axis=0)):
        dx,dz = u-a,v-b
        if dx*dx+dz*dz<.01:
            continue
        if dz:
            dedans ^= ((z>b)!=(z>v)) & (x<a+(z-b)*dx/dz)
        t = np.clip(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1)
        loin &= (x-a-t*dx)**2+(z-b-t*dz)**2>.42**2
    choix = dedans & loin
    return np.column_stack((x[choix],z[choix])),surface[j[choix],i[choix]]


def rectangle(poly):
    # Orientation du grand côté de la boîte de plus petite aire.
    def enveloppe(angle):
        c,s = math.cos(angle),math.sin(angle)
        d = poly @ np.array([[c,-s],[s,c]])
        u,v = d.min(0),d.max(0)
        return (np.prod(v-u),angle,(v-u))
    angles = np.arctan2(*(np.roll(poly,-1,axis=0)-poly).T[::-1])
    _,a,(w,h) = min((enveloppe(a) for a in angles),key=lambda q:q[0])
    return (a+(math.pi/2 if w<h else 0))%math.pi


def mesures(poly, pts, y, egout, faitage):
    # Une direction de faîte par axe principal. Chaque candidat est une
    # enveloppe de plans : terrasse, deux versants, croupes partielles
    # ou entières. Tester aussi les combles dissymétriques et les appentis.
    alpha = rectangle(poly)
    candidats = []
    profils = []
    for a in [alpha,alpha+math.pi/2]:
        c,s = math.cos(a),math.sin(a)
        mat=np.array([[c,-s],[s,c]])
        p=poly@mat
        centre=(p.min(0)+p.max(0))*.5
        l,w=(p.max(0)-p.min(0))*.5
        x,z=(pts@mat-centre).T
        if min(l,w)<.8:
            break
        for hanche in (0,1,1.65):
            for asym in (0,-.18,.18,-.34,.34) if not hanche else (0,):
                h=np.minimum((w+z)/(1+asym),(w-z)/(1-asym))
                if hanche:
                    h=np.minimum(h,hanche*(l-np.abs(x)))
                profils.append(h)
                candidats.append([a,hanche,asym,w if not hanche else min(w,l*hanche)])
        for k in (-1,1):
            profils.append(w+k*z)
            candidats.append([a,-1,k,w*2])
    if len(pts)<18 or not profils:
        return alpha,0,0,0,egout,None
    # Régression robuste. Les résidus > 25 cm pèsent peu : cheminée,
    # lucarne, gouttière, feuillage ou appentis d'une autre hauteur.
    X=np.stack(profils)
    W=np.ones_like(X)
    for _ in range(4):
        t=np.maximum(1,W.sum(1))
        mx=(X*W).sum(1)/t
        my=(y*W).sum(1)/t
        dx=X-mx[:,None]
        pente=np.clip(np.sum(W*dx*(y-my[:,None]),axis=1)/np.maximum(.1,(W*dx**2).sum(1)),0,1.29)
        b=np.maximum(my-mx*pente,egout-1.6)
        ecart=np.abs(b[:,None]+X*pente[:,None]-y)
        W=1/(1+(ecart/.25)**2)
    cout=np.mean(np.minimum(1.6,ecart),axis=1)
    for i,(_,hanche,asym,largeur) in enumerate(candidats):
        cout[i]+=.02*abs(b[i]-egout)+.03*max(0,b[i]+pente[i]*largeur-faitage-.24)
        if hanche<0:
            cout[i]+=.038
        elif asym:
            cout[i]+=.016
    i=int(np.argmin(cout))
    a,q,k,l=candidats[i]
    if pente[i]*l<.55 or pente[i]<.14 or np.mean(np.minimum(1.6,np.abs(y-np.median(y))))<cout[i]+.031:
        return alpha,0,0,0,float(np.median(y)),float(np.median(np.abs(y-np.median(y))))
    return a,q,k,float(pente[i]),float(b[i]),float(np.median(ecart[i]))


def relever():
    topo=mnh()+mnt()-NIVEAU
    source=(LAC/'promeneurs-osm.js').read_text()
    tour=cKDTree(np.array(json.loads(source.split('Float32Array(')[1].split(')')[0])).reshape(-1,2))
    bat=json.loads((Path(bake.OUT)/'buildings.json').read_text())
    for i,b in enumerate(bat):
        poly=np.array(b['r'])
        if np.all(poly[0]==poly[-1]):
            poly=poly[:-1]
        if len(poly)<3:
            continue
        d=min(tour.query(poly)[0])
        if d>300 or b['u']=='Religieux':
            continue
        x,z=poly.T
        aire=abs(np.dot(x,np.roll(z,1))-np.dot(z,np.roll(x,1)))/2
        if aire<5 or b['h']<1.6 or aire>2400:
            continue
        egout=b['h']+b['z']
        faitage=b['hmax']-NIVEAU if b.get('hmax') else egout+6
        pts,y=interieur(poly,topo)
        ok=(y>b['z']+1.5)&(y<faitage+1.45)
        a,q,k,p,h,e=mesures(poly,pts[ok],y[ok],egout,faitage)
        if e is None or e>.83 or abs(egout-h)>max(2.4,.28*b['h']):
            # Hors emprise du MNH ou bâtiment trop complexe : ne pas
            # présenter une forme estimée comme un résultat du relevé.
            continue
        yield [i,*poly[0],round(a,5),q,k,round(p,3),round(h,2),round(d),round(e,2)]


if __name__=='__main__':
    rows=list(relever())
    with (LAC/'toitures-ign.js').open('w') as f:
        print('// © IGN, BD TOPO, LiDAR HD, RGE ALTI. Licence Ouverte 2.0. tools/toitures.py',file=f)
        print('// Index et 1er sommet, orientation, croupe, décentrage, pente, égout, distance au tour, écart médian (m).',file=f)
        print('export const TOITURES = [',file=f)
        for i in range(0,len(rows),3):
            print('  '+','.join(json.dumps(r,separators=(',',':')) for r in rows[i:i+3])+',',file=f)
        print('];',file=f)
    print(len(rows),'profils, dont',sum(q[6]>0 for q in rows),'toits en pente')
