#!/usr/bin/env bash
set -euo pipefail

# Focused second-pass evidence for route assets and UI states that cannot be
# inferred from a screenshot. Run in a normal macOS Terminal.
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/reference-capture-2026-11-22/focused"
mkdir -p "$OUT"
cd "$ROOT"

command -v playwright-cli >/dev/null
command -v chrome-devtools >/dev/null

PW=(playwright-cli -s=armory-focused-2026-11-22)
"${PW[@]}" close >/dev/null 2>&1 || true
"${PW[@]}" open https://armory.framer.ai/ --browser=chrome --headed > "$OUT/open.txt"
"${PW[@]}" resize 1440 900 > "$OUT/resize.txt"

RESET='async () => { window.scrollTo({top:0,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,700)); return {url:location.href,scrollY,viewport:[innerWidth,innerHeight],height:document.documentElement.scrollHeight} }'
ASSETS='() => { const box=e=>{const r=e.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,w:r.width,h:r.height}}; const urls=s=>String(s||"").split("url(").slice(1).map(x=>x.split(")")[0].replaceAll("\"","").trim()); return {url:location.href,pageHeight:document.documentElement.scrollHeight,images:[...document.images].map(x=>({alt:x.alt,src:x.currentSrc||x.src,box:box(x),natural:[x.naturalWidth,x.naturalHeight]})),backgrounds:[...document.querySelectorAll("body *")].map(e=>({tag:e.tagName,text:e.textContent.trim().replace(/\s+/g," ").slice(0,80),box:box(e),urls:urls(getComputedStyle(e).backgroundImage)})).filter(x=>x.urls.length),videos:[...document.querySelectorAll("video")].map(v=>({src:v.currentSrc||v.src,box:box(v),autoplay:v.autoplay,loop:v.loop,muted:v.muted})),links:[...document.querySelectorAll("a[href]")].map(a=>({text:a.textContent.trim().replace(/\s+/g," ").slice(0,100),href:a.href,box:box(a)})).filter(x=>x.box.w&&x.box.h)} }'

for route in about pricing project articles contact; do
  "${PW[@]}" goto "https://armory.framer.ai/$route" > "$OUT/goto-$route.txt"
  "${PW[@]}" eval "$RESET" --filename="$OUT/$route-reset.json" > /dev/null
  "${PW[@]}" eval "$ASSETS" --filename="$OUT/$route-assets.json" > "$OUT/$route-assets.txt"
done

# Toggle the published pricing switch by resolving the actual element at the
# midpoint between the MONTH and YEAR labels.
"${PW[@]}" goto https://armory.framer.ai/pricing > /dev/null
"${PW[@]}" eval "$RESET" > /dev/null
"${PW[@]}" eval 'async () => { const exact=t=>[...document.querySelectorAll("p,span,div")].filter(e=>e.children.length===0&&e.textContent.trim().toUpperCase()===t).sort((a,b)=>a.getBoundingClientRect().width-b.getBoundingClientRect().width)[0]; const m=exact("MONTH"),y=exact("YEAR"); if(!m||!y)return {clicked:false,reason:"labels not found"}; const a=m.getBoundingClientRect(),b=y.getBoundingClientRect(),x=(a.right+b.left)/2,cy=(a.top+a.bottom)/2; let hit=document.elementFromPoint(x,cy); const ancestry=[]; for(let e=hit;e&&e!==document.body;e=e.parentElement){const r=e.getBoundingClientRect(),c=getComputedStyle(e);ancestry.push({tag:e.tagName,class:String(e.className).slice(0,120),cursor:c.cursor,rect:{x:r.x,y:r.y,w:r.width,h:r.height}}); if(e.tagName==="BUTTON"||c.cursor==="pointer"||e.getAttribute("role")==="button"){hit=e;break}} hit?.click(); await new Promise(r=>setTimeout(r,900)); return {clicked:!!hit,ancestry,text:document.body.innerText.slice(0,1300)} }' --filename="$OUT/pricing-year.json" > "$OUT/pricing-year.txt"
"${PW[@]}" screenshot --filename="$OUT/pricing-year-1440x900.png" > "$OUT/pricing-year-screenshot.txt"

# Select TRAINING by clicking the smallest clickable ancestor of the exact tab.
"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval 'async () => { const root=document.querySelector("#features"); if(!root)return {clicked:false,reason:"features missing"}; const label=[...root.querySelectorAll("*")].filter(e=>e.children.length===0&&e.textContent.trim().toUpperCase()==="TRAINING").sort((a,b)=>a.getBoundingClientRect().width-b.getBoundingClientRect().width)[0]; if(!label)return {clicked:false,reason:"label missing"}; let hit=label; while(hit.parentElement&&hit!==root){const c=getComputedStyle(hit),r=hit.getBoundingClientRect(); if(hit.tagName==="BUTTON"||hit.getAttribute("role")==="button"||c.cursor==="pointer")break; hit=hit.parentElement} const rr=root.getBoundingClientRect(); window.scrollTo({top:rr.top+scrollY,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,700)); hit.click(); await new Promise(r=>setTimeout(r,1200)); return {clicked:true,tag:hit.tagName,class:String(hit.className).slice(0,160),scrollY,text:root.innerText.slice(0,1200)} }' --filename="$OUT/features-training.json" > "$OUT/features-training.txt"
"${PW[@]}" screenshot --filename="$OUT/features-training-1440x900.png" > "$OUT/features-training-screenshot.txt"

# Scroll FAQ with document coordinates, then activate Security.
"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval 'async () => { const heading=[...document.querySelectorAll("h2")].find(e=>e.textContent.trim()==="Common inquiries"); if(!heading)return {clicked:false,reason:"heading missing"}; let root=heading; while(root.parentElement&&![...root.parentElement.querySelectorAll("*")].some(e=>e.children.length===0&&e.textContent.trim().toUpperCase()==="SECURITY"))root=root.parentElement; const rr=heading.getBoundingClientRect(); window.scrollTo({top:rr.top+scrollY-160,left:0,behavior:"instant"}); await new Promise(r=>setTimeout(r,700)); const label=[...root.querySelectorAll("*")].filter(e=>e.children.length===0&&e.textContent.trim().toUpperCase()==="SECURITY").sort((a,b)=>a.getBoundingClientRect().width-b.getBoundingClientRect().width)[0]; let hit=label; while(hit?.parentElement&&hit!==root){const c=getComputedStyle(hit);if(hit.tagName==="BUTTON"||hit.getAttribute("role")==="button"||c.cursor==="pointer")break;hit=hit.parentElement} hit?.click(); await new Promise(r=>setTimeout(r,900)); return {clicked:!!hit,scrollY,text:root.innerText.slice(0,1800)} }' --filename="$OUT/faq-security.json" > "$OUT/faq-security.txt"
"${PW[@]}" screenshot --filename="$OUT/faq-security-1440x900.png" > "$OUT/faq-security-screenshot.txt"

# Open menu through the top-right control and wait for the complete transition.
"${PW[@]}" goto https://armory.framer.ai/ > /dev/null
"${PW[@]}" eval "$RESET" > /dev/null
"${PW[@]}" eval 'async () => { const items=[...document.querySelectorAll("button,[role=button],a,body *")].filter(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.top>=0&&r.top<95&&r.right>innerWidth-100&&r.width>=24&&r.width<=100&&r.height>=20&&r.height<=80&&(e.tagName==="BUTTON"||e.getAttribute("role")==="button"||c.cursor==="pointer")}); const hit=items.sort((a,b)=>a.children.length-b.children.length||a.getBoundingClientRect().width-b.getBoundingClientRect().width)[0]; if(!hit)return {clicked:false}; hit.click(); await new Promise(r=>setTimeout(r,1800)); return {clicked:true,tag:hit.tagName,class:String(hit.className).slice(0,160),text:document.body.innerText.slice(0,1800)} }' --filename="$OUT/menu-open.json" > "$OUT/menu-open.txt"
"${PW[@]}" screenshot --filename="$OUT/menu-open-1440x900.png" > "$OUT/menu-open-screenshot.txt"
"${PW[@]}" close > "$OUT/close.txt"

# Correct positional syntax for the official Chrome DevTools CLI.
set +e
CHROME_DEVTOOLS_MCP_NO_UPDATE_CHECKS=1 chrome-devtools start --headless \
  --userDataDir=/tmp/armory-devtools-focused-profile --workspace="$OUT" \
  --no-usage-statistics --no-performance-crux > "$OUT/devtools-start.txt" 2>&1
chrome-devtools navigate_page 1 --type=url --url=https://armory.framer.ai/articles > "$OUT/devtools-navigate.txt" 2>&1
chrome-devtools emulate 1 --viewport=1440x900x1 --prefersReducedMotion=no-preference --output-format=json > "$OUT/devtools-emulate.json" 2>&1
chrome-devtools evaluate_script "$ASSETS" --pageId 1 --waitForStableDom=false --filePath="$OUT/devtools-articles-assets.json" --output-format=json > "$OUT/devtools-assets-result.txt" 2>&1
chrome-devtools list_network_requests 1 --includePreservedRequests --output-format=json > "$OUT/devtools-articles-network.json" 2> "$OUT/devtools-network-error.txt"
chrome-devtools stop > "$OUT/devtools-stop.txt" 2>&1
set -e

echo "Focused capture saved in: $OUT"
