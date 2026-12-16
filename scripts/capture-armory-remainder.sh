#!/usr/bin/env bash
set -euo pipefail

# Fresh top-of-page, route and interaction evidence. Run from a normal macOS
# Terminal where the official playwright-cli and chrome-devtools commands can
# launch Chrome. The script never submits the site's forms.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/reference-capture-2026-11-22/remainder"
mkdir -p "$OUT"
cd "$ROOT"

command -v playwright-cli >/dev/null
command -v chrome-devtools >/dev/null

PW=(playwright-cli -s=armory-remainder-2026-11-22)
"${PW[@]}" close >/dev/null 2>&1 || true
"${PW[@]}" open https://armory.framer.ai/ --browser=chrome --headed > "$OUT/open.txt"

RESET='async () => { window.scrollTo({top:0,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,350)); return {scrollY,viewport:[innerWidth,innerHeight],height:document.documentElement.scrollHeight} }'
PROBE='() => { const rect=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return {tag:e.tagName,text:e.textContent.trim().replace(/\s+/g," ").slice(0,160),rect:{x:r.x,y:r.y,w:r.width,h:r.height},css:{display:c.display,position:c.position,font:c.font,fontFamily:c.fontFamily,fontSize:c.fontSize,fontWeight:c.fontWeight,lineHeight:c.lineHeight,letterSpacing:c.letterSpacing,color:c.color,background:c.backgroundColor,transform:c.transform,opacity:c.opacity}}}; return {url:location.href,scrollY,viewport:[innerWidth,innerHeight,devicePixelRatio],pageHeight:document.documentElement.scrollHeight,breakpoints:[matchMedia("(min-width: 1200px)").matches,matchMedia("(min-width: 810px) and (max-width: 1199.98px)").matches,matchMedia("(max-width: 809.98px)").matches],headings:[...document.querySelectorAll("h1,h2")].map(rect),videos:[...document.querySelectorAll("video")].map(v=>({src:v.currentSrc||v.src,rect:v.getBoundingClientRect().toJSON(),autoplay:v.autoplay,loop:v.loop,muted:v.muted,paused:v.paused,duration:v.duration,currentTime:v.currentTime})),canvases:[...document.querySelectorAll("canvas")].map(c=>({width:c.width,height:c.height,rect:c.getBoundingClientRect().toJSON(),context:c.getAttribute("data-engine")||null})),animations:document.getAnimations().map(a=>({playState:a.playState,currentTime:a.currentTime,playbackRate:a.playbackRate,timing:a.effect&&a.effect.getComputedTiming?{duration:a.effect.getComputedTiming().duration,delay:a.effect.getComputedTiming().delay,iterations:a.effect.getComputedTiming().iterations}:null,target:a.effect&&a.effect.target?rect(a.effect.target):null})).slice(0,100)} }'

for spec in 1440x900 1024x768 390x844; do
  width="${spec%x*}"
  height="${spec#*x}"
  "${PW[@]}" resize "$width" "$height" > "$OUT/resize-$spec.txt"
  "${PW[@]}" goto https://armory.framer.ai/ > "$OUT/goto-$spec.txt"
  "${PW[@]}" eval "$RESET" --filename="$OUT/reset-$spec.json" > "$OUT/reset-$spec.txt"
  "${PW[@]}" screenshot --filename="$OUT/home-top-$spec.png" > "$OUT/home-top-$spec.txt"
  "${PW[@]}" eval "$PROBE" --filename="$OUT/home-top-$spec.json" > "$OUT/probe-$spec.txt"
done

# Menu at desktop and phone widths.
MENU_CLICK='async () => { const items=[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.top>=0&&r.top<100&&r.right>innerWidth-90&&r.width>=20&&r.width<=90&&r.height>=15&&r.height<=80&&c.cursor==="pointer"}); const e=items.sort((a,b)=>a.getBoundingClientRect().width*a.getBoundingClientRect().height-b.getBoundingClientRect().width*b.getBoundingClientRect().height)[0]; if(!e)return {clicked:false}; e.click(); await new Promise(r=>setTimeout(r,600)); return {clicked:true,tag:e.tagName,class:e.className,text:document.body.innerText.slice(0,1200)} }'
for spec in 1440x900 390x844; do
  width="${spec%x*}"
  height="${spec#*x}"
  "${PW[@]}" resize "$width" "$height" > /dev/null
  "${PW[@]}" goto https://armory.framer.ai/ > /dev/null
  "${PW[@]}" eval "$RESET" > /dev/null
  "${PW[@]}" eval "$MENU_CLICK" --filename="$OUT/menu-open-$spec.json" > "$OUT/menu-open-$spec.txt"
  "${PW[@]}" screenshot --filename="$OUT/menu-open-$spec.png" > "$OUT/menu-open-$spec-screenshot.txt"
done

# Early home sections omitted by the first capture.
for item in 'services|secure guard' 'statistics|statistics' 'video|2 minutes watch'; do
  target="${item%%|*}"
  needle="${item#*|}"
  "${PW[@]}" resize 1440 900 > /dev/null
  "${PW[@]}" goto https://armory.framer.ai/ > /dev/null
  "${PW[@]}" eval "async () => { const nodes=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p')]; const e=nodes.find(x=>x.textContent.trim().toLowerCase().includes('$needle')); if(!e)return {found:false}; window.scrollTo({top:e.getBoundingClientRect().top+scrollY-150,left:0,behavior:'instant'}); await new Promise(r=>setTimeout(r,600)); return {found:true,scrollY,text:e.textContent.trim()} }" --filename="$OUT/home-$target-scroll.json" > "$OUT/home-$target-scroll.txt"
  "${PW[@]}" screenshot --filename="$OUT/home-$target-1440x900.png" > "$OUT/home-$target-screenshot.txt"
done

# Hover and active UI states. Every state starts from a clean navigation.
"${PW[@]}" resize 1440 900 > /dev/null
"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval 'async () => { const e=document.querySelector("#case-studies"); window.scrollTo({top:e.offsetTop,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,500)); return {scrollY} }' > "$OUT/case-scroll.txt"
"${PW[@]}" hover 'a[href="./project/cigna-smart-health-systems"],a[href="/project/cigna-smart-health-systems"]' > "$OUT/case-hover.txt"
"${PW[@]}" screenshot --filename="$OUT/case-hover-1440x900.png" > "$OUT/case-hover-screenshot.txt"

"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval 'async () => { const e=document.querySelector("#features"); window.scrollTo({top:e.offsetTop,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,500)); const hit=[...e.querySelectorAll("*")].find(x=>x.textContent.trim()==="TRAINING"&&getComputedStyle(x).cursor==="pointer"); if(hit)hit.click(); await new Promise(r=>setTimeout(r,500)); return {clicked:!!hit,scrollY,text:e.innerText.slice(0,1200)} }' --filename="$OUT/features-training.json" > "$OUT/features-training.txt"
"${PW[@]}" screenshot --filename="$OUT/features-training-1440x900.png" > "$OUT/features-training-screenshot.txt"

"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval 'async () => { const h=[...document.querySelectorAll("h2")].find(x=>x.textContent.includes("Common inquiries")); const e=h&&h.closest("section"); if(!e)return {found:false}; window.scrollTo({top:e.offsetTop,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,500)); const hit=[...e.querySelectorAll("*")].find(x=>x.textContent.trim()==="SECURITY"&&getComputedStyle(x).cursor==="pointer"); if(hit)hit.click(); await new Promise(r=>setTimeout(r,500)); return {found:true,clicked:!!hit,scrollY,text:e.innerText.slice(0,1800)} }' --filename="$OUT/faq-security.json" > "$OUT/faq-security.txt"
"${PW[@]}" screenshot --filename="$OUT/faq-security-1440x900.png" > "$OUT/faq-security-screenshot.txt"

for route in about pricing project articles contact policies/terms-conditions policies/privacy-policy; do
  name="${route//\//-}"
  "${PW[@]}" resize 1440 900 > /dev/null
  "${PW[@]}" goto "https://armory.framer.ai/$route" > "$OUT/goto-$name.txt"
  "${PW[@]}" eval "$RESET" --filename="$OUT/reset-$name.json" > /dev/null
  "${PW[@]}" screenshot --filename="$OUT/$name-1440x900.png" > "$OUT/screenshot-$name.txt"
  "${PW[@]}" snapshot --filename="$OUT/$name-1440x900.yml" > "$OUT/snapshot-$name.txt"
  "${PW[@]}" eval "$PROBE" --filename="$OUT/$name-1440x900.json" > "$OUT/probe-$name.txt"
done

"${PW[@]}" goto https://armory.framer.ai/pricing > /dev/null
"${PW[@]}" eval 'async () => { const hit=[...document.querySelectorAll("*")].find(x=>x.textContent.trim()==="YEARLY"&&getComputedStyle(x).cursor==="pointer"); if(hit)hit.click(); await new Promise(r=>setTimeout(r,500)); return {clicked:!!hit,text:document.body.innerText.slice(0,2400)} }' --filename="$OUT/pricing-yearly.json" > "$OUT/pricing-yearly.txt"
"${PW[@]}" screenshot --filename="$OUT/pricing-yearly-1440x900.png" > "$OUT/pricing-yearly-screenshot.txt"
"${PW[@]}" close > "$OUT/close.txt"

# Independent Chrome DevTools protocol evidence. Failure here is recorded but
# does not discard the Playwright captures above.
set +e
CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS=1 chrome-devtools start --headless \
  --userDataDir=/tmp/armory-devtools-remainder-profile --workspace="$OUT" \
  --no-usage-statistics --no-performance-crux > "$OUT/devtools-start.txt" 2>&1
chrome-devtools list_pages --output-format=json > "$OUT/devtools-pages.json" 2> "$OUT/devtools-pages-error.txt"
chrome-devtools navigate_page 1 --type=url --url=https://armory.framer.ai/ > "$OUT/devtools-navigate.txt" 2>&1
chrome-devtools emulate 1 --viewport=1440x900x1 --prefersReducedMotion=no-preference --output-format=json > "$OUT/devtools-emulate.json" 2>&1
chrome-devtools take_snapshot 1 --verbose --filePath="$OUT/devtools-home-verbose.txt" > "$OUT/devtools-snapshot-result.txt" 2>&1
chrome-devtools evaluate_script --pageId=1 --function "$PROBE" --waitForStableDom=false --filePath="$OUT/devtools-home-probe.json" --output-format=json > "$OUT/devtools-probe-result.txt" 2>&1
chrome-devtools list_network_requests 1 --includePreservedRequests --output-format=json > "$OUT/devtools-network.json" 2> "$OUT/devtools-network-error.txt"
chrome-devtools list_console_messages 1 --output-format=json > "$OUT/devtools-console.json" 2> "$OUT/devtools-console-error.txt"
chrome-devtools stop > "$OUT/devtools-stop.txt" 2>&1
set -e

echo "Remainder capture saved in: $OUT"
