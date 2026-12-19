#!/usr/bin/env bash
# Trích văn bản từ file nguồn trong ../Triết sang tools/.raw (không commit).
set -euo pipefail
HERE="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$HERE/../Triết"
OUT="$HERE/tools/.raw"
mkdir -p "$OUT"
find "$SRC" -name '*.pdf' -not -name '780897357*' -print0 | while IFS= read -r -d '' f; do
  b="$(basename "$f" .pdf | iconv -f utf-8 -t ascii//TRANSLIT | tr -c 'A-Za-z0-9\n' '_')"
  pdftotext -layout "$f" "$OUT/$b.txt"
  pdftohtml -xml -i -q "$f" "$OUT/$b" >/dev/null 2>&1 || true
done
d="$(find "$SRC" -name '*.docx' | head -1)"
unzip -p "$d" word/document.xml > "$OUT/docx.xml"
unzip -p "$d" word/document.xml | sed -e 's#</w:p>#\n#g' -e 's/<[^>]*>//g' > "$OUT/Trac_nghiem_docx.txt"
pdftotext -bbox "$(find "$SRC" -name "B*.pdf" | head -1)" "$OUT/Bo_cau_hoi_bbox.html"
cp "$SRC"/780897357*.md "$OUT/giaotrinh.md"
ls "$OUT"
