#!/usr/bin/env bash
set -euo pipefail

# Remaining published component states: two feature visuals, two FAQ categories,
# product mode, and the phone menu. Uses exact accessibility refs only.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/reference-capture-2026-11-22/final-states"
mkdir -p "$OUT"
cd "$ROOT"

# Keep the CLI daemon and all transient browser state inside writable,
# task-scoped locations. This also makes the capture reproducible in a
# sandboxed terminal without touching the user's normal Chrome profile.
export PWTEST_DAEMON_SESSION_DIR="${PWTEST_DAEMON_SESSION_DIR:-/tmp/armory-playwright-daemon}"
export PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/tmp/armory-playwright-browsers}"

PW=(playwright-cli -s=armory-final-states-2026-11-22)
"${PW[@]}" close >/dev/null 2>&1 || true
"${PW[@]}" open https://armory.framer.ai/ --config="$ROOT/.playwright/cli.config.json" > "$OUT/open.txt"
"${PW[@]}" resize 1440 900 > "$OUT/resize-desktop.txt"

capture_text_state() {
  local name="$1" label="$2"
  "${PW[@]}" goto https://armory.framer.ai/ > /dev/null
  "${PW[@]}" snapshot --filename="$OUT/$name-before.yml" > /dev/null
  local ref
  ref="$(grep -F "$label" "$OUT/$name-before.yml" | head -1 | sed -n 's/.*\[ref=\([^]]*\)\].*/\1/p')"
  test -n "$ref"
  "${PW[@]}" click "$ref" > "$OUT/$name-click.txt"
  "${PW[@]}" eval 'async () => { await new Promise(r=>setTimeout(r,1400)); return {url:location.href,scrollY,text:document.body.innerText.slice(0,2400)} }' --filename="$OUT/$name-after.json" > /dev/null
  "${PW[@]}" snapshot --filename="$OUT/$name-after.yml" > /dev/null
  "${PW[@]}" screenshot --filename="$OUT/$name-after.png" > /dev/null
}

capture_text_state analysis ANALYSIS
capture_text_state deploy DEPLOY
capture_text_state protocols Protocols
capture_text_state licensing Licensing
capture_text_state product-agent 'AI AGENT'

"${PW[@]}" resize 390 844 > "$OUT/resize-phone.txt"
"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" snapshot --filename="$OUT/menu-phone-before.yml" > /dev/null
menu_ref="$(sed -n 's/.*generic \[ref=\([^]]*\)\] \[cursor=pointer\].*/\1/p' "$OUT/menu-phone-before.yml" | head -1)"
test -n "$menu_ref"
"${PW[@]}" click "$menu_ref" > "$OUT/menu-phone-click.txt"
"${PW[@]}" eval 'async () => { await new Promise(r=>setTimeout(r,1400)); return {url:location.href,scrollY,text:document.body.innerText.slice(0,1800)} }' --filename="$OUT/menu-phone-after.json" > /dev/null
"${PW[@]}" snapshot --filename="$OUT/menu-phone-after.yml" > /dev/null
"${PW[@]}" screenshot --filename="$OUT/menu-phone-after.png" > /dev/null

"${PW[@]}" close > "$OUT/close.txt"
echo "Final state capture saved in: $OUT"
