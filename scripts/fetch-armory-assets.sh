#!/usr/bin/env bash
set -euo pipefail

# Downloads every Framer-hosted resource observed in the fresh Playwright probe.
# Run after reference-capture-2026-11-22/home-1440x900.json exists.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$ROOT/reference-capture-2026-11-22/home-1440x900.json"
FOCUSED="$ROOT/reference-capture-2026-11-22/focused"
OUT="$ROOT/reference-assets-2026-11-22"

test -f "$SOURCE"
mkdir -p "$OUT/files"

node - "$SOURCE" "$FOCUSED" > "$OUT/urls.txt" <<'NODE'
const fs = require('fs');
const path = require('path');
const source = process.argv[2], focused = process.argv[3];
const urls = new Set();
function visit(value) {
  if (typeof value === 'string') {
    if (value.startsWith('https://framerusercontent.com/')) urls.add(value);
    return;
  }
  if (Array.isArray(value)) return value.forEach(visit);
  if (value && typeof value === 'object') Object.values(value).forEach(visit);
}
visit(JSON.parse(fs.readFileSync(source, 'utf8')));
if (fs.existsSync(focused)) for (const name of fs.readdirSync(focused)) {
  if (!name.endsWith('-assets.json') || name.startsWith('devtools-')) continue;
  visit(JSON.parse(fs.readFileSync(path.join(focused, name), 'utf8')));
}
for (const url of [...urls].sort()) process.stdout.write(url + '\n');
NODE

: > "$OUT/manifest.tsv"
: > "$OUT/failed.tsv"
while IFS= read -r url; do
  test -n "$url" || continue
  filename="$(node -e 'const u=new URL(process.argv[1]); process.stdout.write(decodeURIComponent(u.pathname.split("/").pop()))' "$url")"
  target="$OUT/files/$filename"
  if [ ! -s "$target" ]; then
    partial="$target.partial"
    if curl --location --fail --retry 2 --connect-timeout 10 --max-time 90 --silent --show-error "$url" --output "$partial"; then
      mv "$partial" "$target"
    else
      printf 'FAILED\t%s\n' "$url" >> "$OUT/failed.tsv"
      continue
    fi
  fi
  size="$(stat -f '%z' "$target")"
  printf '%s\t%s\t%s\n' "$filename" "$size" "$url" >> "$OUT/manifest.tsv"
done < "$OUT/urls.txt"

echo "Reference assets saved in: $OUT"
