#!/usr/bin/env bash
set -euo pipefail

# Click Framer controls by the exact accessibility refs emitted by the official
# Playwright CLI. This avoids guessing which nested text node owns the handler.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/reference-capture-2026-11-22/controls"
mkdir -p "$OUT"
cd "$ROOT"

PW=(playwright-cli -s=armory-controls-2026-11-22)
"${PW[@]}" close >/dev/null 2>&1 || true
"${PW[@]}" open https://armory.framer.ai/ --browser=chrome --headed > "$OUT/open.txt"
"${PW[@]}" resize 1440 900 > "$OUT/resize.txt"

wait_frame() {
  "${PW[@]}" eval 'async () => { await new Promise(r=>setTimeout(r,1400)); return {url:location.href,scrollY,text:document.body.innerText.slice(0,2200)} }' --filename="$1" > /dev/null
}

"${PW[@]}" goto https://armory.framer.ai/pricing > /dev/null
"${PW[@]}" snapshot --filename="$OUT/pricing-before.yml" > /dev/null
pricing_ref="$(sed -n 's/.*generic \[ref=\([^]]*\)\] \[cursor=pointer\].*/\1/p' "$OUT/pricing-before.yml" | sed -n '2p')"
test -n "$pricing_ref"
"${PW[@]}" click "$pricing_ref" > "$OUT/pricing-click.txt"
wait_frame "$OUT/pricing-after.json"
"${PW[@]}" snapshot --filename="$OUT/pricing-after.yml" > /dev/null
"${PW[@]}" screenshot --filename="$OUT/pricing-after.png" > /dev/null

"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" snapshot --filename="$OUT/home-before.yml" > /dev/null
training_ref="$(sed -n 's/.*\[ref=\([^]]*\)\].*TRAINING.*/\1/p' "$OUT/home-before.yml" | head -1)"
test -n "$training_ref"
"${PW[@]}" click "$training_ref" > "$OUT/training-click.txt"
wait_frame "$OUT/training-after.json"
"${PW[@]}" snapshot --filename="$OUT/training-after.yml" > /dev/null
"${PW[@]}" screenshot --filename="$OUT/training-after.png" > /dev/null

"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" snapshot --filename="$OUT/faq-before.yml" > /dev/null
security_ref="$(sed -n 's/.*\[ref=\([^]]*\)\].*Security.*/\1/p' "$OUT/faq-before.yml" | tail -1)"
test -n "$security_ref"
"${PW[@]}" click "$security_ref" > "$OUT/security-click.txt"
wait_frame "$OUT/security-after.json"
"${PW[@]}" snapshot --filename="$OUT/security-after.yml" > /dev/null
"${PW[@]}" screenshot --filename="$OUT/security-after.png" > /dev/null

"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" snapshot --filename="$OUT/menu-before.yml" > /dev/null
menu_ref="$(sed -n 's/.*generic \[ref=\([^]]*\)\] \[cursor=pointer\].*/\1/p' "$OUT/menu-before.yml" | head -1)"
test -n "$menu_ref"
"${PW[@]}" click "$menu_ref" > "$OUT/menu-click.txt"
wait_frame "$OUT/menu-after.json"
"${PW[@]}" snapshot --filename="$OUT/menu-after.yml" > /dev/null
"${PW[@]}" screenshot --filename="$OUT/menu-after.png" > /dev/null

"${PW[@]}" close > "$OUT/close.txt"
echo "Control capture saved in: $OUT"
