#!/usr/bin/env bash
# Crée un projet Unreal vide qui ne sert qu'à exporter les modèles de Broken Sky (pas besoin de compiler leur C++).
# Leurs fichiers sont « clonés » (cp -c, APFS) : aucune place disque en plus.
# Usage : bash tools/unreal/preparer-projet.sh [repo Broken Sky] [dossier du projet d'export]
set -euo pipefail
SRC="${1:-$HOME/Downloads/BrokenSky/src}"
OUT="${2:-$HOME/Downloads/BrokenSky/export}"
mkdir -p "$OUT/Content" "$OUT/Config"
cat > "$OUT/BSExport.uproject" <<'JSON'
{
  "FileVersion": 3,
  "EngineAssociation": "5.9",
  "Category": "",
  "Description": "Export des modèles de Broken Sky vers glTF pour TestABC",
  "Plugins": [
    {"Name": "GLTFExporter", "Enabled": true},
    {"Name": "PythonScriptPlugin", "Enabled": true},
    {"Name": "EditorScriptingUtilities", "Enabled": true},
    {"Name": "ModelingToolsEditorMode", "Enabled": false}
  ]
}
JSON
[ -d "$OUT/Content/BrokenSky" ] || cp -cR "$SRC/game/Content/BrokenSky" "$OUT/Content/BrokenSky"
# leurs réglages de rendu, sans ce qui vise leur module C++
grep -v -E "BrokenSky\.|/Script/BrokenSky|GameDefaultMap|GlobalDefaultGameMode|EditorStartupMap" "$SRC/game/Config/DefaultEngine.ini" > "$OUT/Config/DefaultEngine.ini" || true
echo "Projet prêt : $OUT/BSExport.uproject"
