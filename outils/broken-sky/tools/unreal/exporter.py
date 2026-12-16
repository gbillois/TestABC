# Exporte de Broken Sky (dans le projet fait par preparer-projet.sh) vers glTF, pour TestABC :
#  - chaque modèle (StaticMesh, SkeletalMesh) et chaque animation de créature/monture, en .glb ;
#  - le niveau L_Zone : la liste des objets posés (modèle, position, rotation, échelle) et la végétation, en JSON ;
#  - le relief : les hauteurs du paysage, échantillonnées tous les mètres, en binaire.
# Lancement (sans ouvrir l'éditeur) :
#   UnrealEditor-Cmd BSExport.uproject -run=pythonscript -script=exporter.py -unattended -nosplash
import json, os, struct
import unreal

OUT = os.environ.get('BS_OUT', os.path.expanduser('~/Downloads/BrokenSky/gltf'))
os.makedirs(OUT, exist_ok=True)
reg = unreal.AssetRegistryHelpers.get_asset_registry()
log = []

def export(obj, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    opts = unreal.GLTFExportOptions()
    opts.export_unlit = False
    opts.bake_material_inputs = unreal.GLTFMaterialBakeMode.USE_MESH_DATA
    opts.default_material_bake_size = unreal.GLTFMaterialBakeSize(1024, 1024)
    opts.export_vertex_colors = True
    ok = unreal.GLTFExporter.export_to_gltf(obj, path, opts, set())
    log.append({'asset': obj.get_path_name(), 'file': os.path.relpath(path, OUT), 'ok': bool(ok)})

# 1. modèles et animations
for cls in ['StaticMesh', 'SkeletalMesh', 'AnimSequence']:
    for a in reg.get_assets_by_class(unreal.TopLevelAssetPath('/Script/Engine', cls)):
        p = str(a.package_name)
        if not p.startswith('/Game/BrokenSky'):
            continue
        if cls == 'AnimSequence' and '/Heroes/' in p:
            continue     # mouvements du héros : venus de Mixamo, non redistribuables
        obj = unreal.EditorAssetLibrary.load_asset(p)
        if obj:
            export(obj, os.path.join(OUT, cls, p.replace('/Game/BrokenSky/', '') + '.glb'))

# 2. le niveau : objets posés et végétation
world = unreal.EditorLoadingAndSavingUtils.load_map('/Game/BrokenSky/Maps/L_Zone')
placed, foliage = [], {}
def tr(t):
    l, r, s = t.translation, t.rotation.rotator(), t.scale3d
    return [round(l.x, 1), round(l.y, 1), round(l.z, 1), round(r.yaw, 2), round(r.pitch, 2), round(r.roll, 2), round(s.x, 3), round(s.y, 3), round(s.z, 3)]
for actor in unreal.EditorLevelLibrary.get_all_level_actors():
    for c in actor.get_components_by_class(unreal.StaticMeshComponent):
        mesh = c.static_mesh
        if not mesh:
            continue
        name = mesh.get_path_name()
        if isinstance(c, unreal.InstancedStaticMeshComponent):
            lst = foliage.setdefault(name, [])
            for i in range(c.get_instance_count()):
                lst.append(tr(c.get_instance_transform(i, True)))
        else:
            placed.append({'mesh': name, 'actor': actor.get_name(), 'class': actor.get_class().get_name(), 't': tr(c.get_world_transform())})
with open(os.path.join(OUT, 'level.json'), 'w') as f:
    json.dump({'about': 'L_Zone, unités Unreal (cm, X est, Y sud, Z haut) ; t = x y z yaw pitch roll sx sy sz', 'placed': placed, 'instances': foliage}, f)

# 3. le relief : une trace verticale par mètre carré, du nord au sud
land = [a for a in unreal.EditorLevelLibrary.get_all_level_actors() if isinstance(a, unreal.LandscapeProxy)]
N, E = 4081, 204000.0
with open(os.path.join(OUT, 'height.f32'), 'wb') as f:
    for j in range(N):
        y = -E + j * 100.0
        row = []
        for i in range(N):
            x = -E + i * 100.0
            hit = unreal.SystemLibrary.line_trace_single(world, unreal.Vector(x, y, 200000.0), unreal.Vector(x, y, -100000.0),
                unreal.TraceTypeQuery.TRACE_TYPE_QUERY1, False, [], unreal.DrawDebugTrace.NONE, True)
            row.append(hit.to_tuple()[4].z if hit and hit.to_tuple()[0] else 0.0)
        f.write(struct.pack('<%df' % N, *row))
with open(os.path.join(OUT, 'export-log.json'), 'w') as f:
    json.dump({'landscapes': [a.get_name() for a in land], 'assets': log}, f, indent=1)
unreal.log('Broken Sky : export fini -> ' + OUT)
