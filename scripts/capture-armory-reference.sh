#!/usr/bin/env bash
set -euo pipefail

# Run from a normal Terminal on the Mac. This uses the official Microsoft
# @playwright/cli and Google chrome-devtools-mcp packages installed globally.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/reference-capture-2026-11-22"
mkdir -p "$OUT"
cd "$ROOT"

command -v playwright-cli >/dev/null
command -v chrome-devtools >/dev/null

PW=(playwright-cli -s=armory-capture-2026-11-22)
"${PW[@]}" close >/dev/null 2>&1 || true
"${PW[@]}" open https://armory.framer.ai/ --browser=chrome --headed > "$OUT/playwright-open.txt"

METRICS='() => { const pick = (e) => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e); return {text:e.textContent.trim().slice(0,160), rect:{x:r.x,y:r.y,width:r.width,height:r.height}, css:{fontFamily:c.fontFamily,fontSize:c.fontSize,fontWeight:c.fontWeight,lineHeight:c.lineHeight,letterSpacing:c.letterSpacing,color:c.color,background:c.backgroundColor}} }; return {url:location.href, viewport:{width:innerWidth,height:innerHeight,dpr:devicePixelRatio}, scrollY, pageHeight:document.documentElement.scrollHeight, headings:[...document.querySelectorAll("h1,h2")].map(pick), sections:[...document.querySelectorAll("section")].map(e=>({name:e.getAttribute("data-framer-name"),id:e.id,top:e.getBoundingClientRect().top+scrollY,height:e.getBoundingClientRect().height})), media:[...document.querySelectorAll("video")].map(e=>({src:e.currentSrc||e.src,poster:e.poster,autoplay:e.autoplay,loop:e.loop,muted:e.muted})), canvases:[...document.querySelectorAll("canvas")].map(e=>({width:e.width,height:e.height,rect:e.getBoundingClientRect().toJSON()})), images:[...document.images].map(e=>({src:e.currentSrc||e.src,alt:e.alt,naturalWidth:e.naturalWidth,naturalHeight:e.naturalHeight})), links:[...document.querySelectorAll("a[href]")].map(e=>({text:e.textContent.trim().slice(0,80),href:e.href})), resources:performance.getEntriesByType("resource").map(e=>({name:e.name,type:e.initiatorType,size:e.transferSize,duration:e.duration}))} }'

for spec in 1440x900 1024x768 390x844; do
  width="${spec%x*}"
  height="${spec#*x}"
  "${PW[@]}" resize "$width" "$height" > "$OUT/resize-$spec.txt"
  "${PW[@]}" goto https://armory.framer.ai/ > "$OUT/goto-$spec.txt"
  "${PW[@]}" eval '() => { window.scrollTo({top:0,left:0,behavior:"instant"}); return {scrollY,viewport:[innerWidth,innerHeight]} }' > "$OUT/reset-$spec.txt"
  "${PW[@]}" snapshot --filename="$OUT/home-$spec.yml" > "$OUT/snapshot-$spec.txt"
  "${PW[@]}" eval "$METRICS" --filename="$OUT/home-$spec.json" > "$OUT/metrics-$spec.txt"
  "${PW[@]}" screenshot --filename="$OUT/home-$spec.png" > "$OUT/screenshot-$spec.txt"
  "${PW[@]}" screenshot --full-page --filename="$OUT/home-full-$spec.png" > "$OUT/full-screenshot-$spec.txt" || echo "Full-page screenshot timed out at $spec; continuing with viewport captures" >> "$OUT/full-screenshot-$spec.txt"
  "${PW[@]}" requests > "$OUT/requests-$spec.txt"
  "${PW[@]}" console > "$OUT/console-$spec.txt"
  for section in case-studies product approach features; do
    "${PW[@]}" eval "() => { const e=document.querySelector(\"#$section\"); if (!e) return {found:false}; window.scrollTo(0,e.getBoundingClientRect().top+scrollY); return {found:true,scrollY,section:\"$section\"} }" > "$OUT/scroll-$spec-$section.txt"
    "${PW[@]}" screenshot --filename="$OUT/home-$spec-$section.png" > "$OUT/screenshot-$spec-$section.txt"
  done
done

for route in about pricing project articles contact; do
  "${PW[@]}" resize 1440 900 > "$OUT/resize-$route.txt"
  "${PW[@]}" goto "https://armory.framer.ai/$route" > "$OUT/goto-$route.txt"
  "${PW[@]}" eval '() => { window.scrollTo({top:0,left:0,behavior:"instant"}); return {scrollY,viewport:[innerWidth,innerHeight]} }' > "$OUT/reset-$route.txt"
  "${PW[@]}" screenshot --filename="$OUT/$route-1440.png" > "$OUT/screenshot-$route.txt"
  "${PW[@]}" snapshot --filename="$OUT/$route-1440.yml" > "$OUT/snapshot-$route.txt"
  "${PW[@]}" eval "$METRICS" --filename="$OUT/$route-1440.json" > "$OUT/metrics-$route.txt"
done
"${PW[@]}" close > "$OUT/playwright-close.txt"

# An independent DevTools Network capture from a separate clean Chrome profile.
CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS=1 chrome-devtools start \
  --headless --userDataDir=/tmp/armory-devtools-capture-profile --workspace="$OUT" \
  --no-usage-statistics --no-performance-crux > "$OUT/devtools-start.txt"
chrome-devtools list_pages --output-format=json > "$OUT/devtools-pages.json"
chrome-devtools navigate_page 1 --type=url --url=https://armory.framer.ai/ > "$OUT/devtools-navigate.txt"
chrome-devtools take_snapshot 1 --filePath="$OUT/devtools-home-snapshot.txt" > "$OUT/devtools-snapshot-result.txt"
chrome-devtools list_network_requests 1 --output-format=json > "$OUT/devtools-network.json"
chrome-devtools list_console_messages 1 --output-format=json > "$OUT/devtools-console.json"
chrome-devtools stop > "$OUT/devtools-stop.txt"

echo "Capture saved in: $OUT"
