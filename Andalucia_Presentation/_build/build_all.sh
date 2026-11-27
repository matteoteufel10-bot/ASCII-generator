#!/usr/bin/env bash
# Baut beide Praesentationen neu, validiert sie und rendert Vorschaubilder.
# Aufruf: bash build_all.sh [--images] [--maps]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
PROJ="$(dirname "$HERE")"
export SKILL_DIR="${SKILL_DIR:-$(ls -d /root/.claude/skills/synced/*/pptx | head -1)}"
export NODE_PATH="$HERE/node_modules"
PHOTOS="${PHOTOS:-$PROJ/05_Assets/Originalfotografien}"
GEO="${GEO:-$HERE/geo}"  # Natural-Earth-GeoJSON (ne_10m_admin_0_countries, spain_admin1, ne_10m_rivers)
cd "$HERE"
for a in "$@"; do
  [[ "$a" == "--images" ]] && python3 prep_images.py "$PHOTOS" >/dev/null
  [[ "$a" == "--maps" ]] && python3 maps.py "$GEO" 2>&1 | grep -v findfont >/dev/null || true
done
python3 export_content.py >/dev/null
mkdir -p out
node build_pptx.js es "$PROJ/01_Presentation/Andalucia_ES.pptx" | tail -1
node build_pptx.js de "$PROJ/01_Presentation/Andalusien_DE.pptx" | tail -1
python3 post_pptx.py "$PROJ/01_Presentation/Andalucia_ES.pptx" "$PROJ/01_Presentation/Andalusien_DE.pptx"
for f in Andalucia_ES Andalusien_DE; do
  python3 "$SKILL_DIR/scripts/office/validate.py" "$PROJ/01_Presentation/$f.pptx" | tail -1
done
# Vorschau-Renderings (Arbeitskopien, nicht die finalen PDFs)
cd out
for f in Andalucia_ES Andalusien_DE; do
  cp "$PROJ/01_Presentation/$f.pptx" "prev_$f.pptx"
  python3 "$SKILL_DIR/scripts/office/soffice.py" --headless --convert-to pdf "prev_$f.pptx" >/dev/null 2>&1
  rm -f "${f}"-*.jpg
  pdftoppm -jpeg -r 80 "prev_$f.pdf" "$f"
done
ls "$HERE/out" | grep -c jpg
