#!/bin/sh
# คัดลอกเกม WebXR ที่ build จาก Unity มาไว้ที่ public/play/ (เว็บเปิดเกมที่ /play/index.html)
# ใช้: sh scripts/sync-game.sh                      → ใช้ build ล่าสุดใน Builds/WedXr
#      sh scripts/sync-game.sh <โฟลเดอร์ build>
set -e
BUILDS="$HOME/Documents/UnityProjects/Cookverse-Thai/Builds/WedXr"
SRC="${1:-$(ls -d "$BUILDS"/WedXr[0-9]* | sort -V | tail -1)}"
[ -f "$SRC/index.html" ] || { echo "ไม่พบ index.html ใน $SRC"; exit 1; }
DEST="$(cd "$(dirname "$0")/.." && pwd)/public/play"
rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$SRC/index.html" "$SRC/Build" "$SRC/TemplateData" "$DEST/"
[ -d "$SRC/StreamingAssets" ] && cp -R "$SRC/StreamingAssets" "$DEST/"
echo "คัดลอก $(basename "$SRC") → public/play แล้ว ($(du -sh "$DEST" | cut -f1))"
