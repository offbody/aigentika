# Armory — fresh reference audit, 22 November 2026

This is a new observation log. Earlier reconstruction code and the 21 November audit were not used as measurement sources. The target is `https://armory.framer.ai/`. No fidelity percentage is claimed.

## Instrument status

| Instrument | Observation |
| --- | --- |
| Google Chrome 157, Elements and Device Toolbar | Live site opened; DOM, CSS rules and desktop/mobile first screens inspected. |
| `@playwright/cli` 0.1.25 | The official CLI was run from the user's normal Terminal. It produced accessibility snapshots, DOM/CSS/resource probes and screenshots for `/` at 1440×900, 1024×768 and 390×844. Evidence is under `reference-capture-2026-11-22/`. The sandbox still cannot attach to that browser session. |
| `chrome-devtools-mcp` 1.13.0 | Official CLI daemon completed an independent home capture. `list_network_requests` returned 114 requests with URLs and statuses; `list_console_messages` returned one browser issue and no runtime error. The verbose DOM snapshot is 122,630 bytes. The first `evaluate_script` probe used an invalid flag form and is excluded; `scripts/capture-armory-focused.sh` uses the corrected positional syntax. |
| npm / build | The installed official CLIs are available in the Node 26 toolchain. `npm run verify` builds and server-renders all 18 routes, verifies 54 local asset/font references and checks 35 source-derived fidelity contracts. Vite can bind locally. Chromium, Firefox and separately downloaded WebKit 27.2 all abort before page creation under the managed macOS process policy; published HTML, route modules and Framer CMS binaries remain accessible through terminal HTTP requests. |

## Live measurements

All positions below refer to `/`, scroll at the top, no hovered or clicked page control. Screens were viewed in Chrome Device Toolbar; screenshots were not exported. Device Toolbar had `Fit to window` scaling and DevTools docked on the right. Browser UI was excluded from design observations.

| Date | Viewport | State | Observed |
| --- | --- | --- | --- |
| 2026-11-22 | 390 × 877 CSS px | Initial hero, no interaction | White Armory mark at top left, two-line menu icon at top right. H1 breaks as “Power your / future with AI”, followed by a three-line description, rectangular white CTA with black animated-icon tile, then four large service labels. A dark monochrome block field, blurred horizontal light and thin vertical grid lines form the background. Partner logos sit lower in the hero. |
| 2026-11-22 | 1440 × 1019 CSS px | Initial hero, no interaction | Mark left and menu right. Four service labels align in an upper-right column; partner logos are below them. H1 occupies the lower-left in two lines, followed by description and CTA. The lower half is a deep black block field with an animated/blurred horizontal white light band. Thin vertical rules run through the scene. |

The first official Playwright CLI capture is available at **1440 × 900, DPR 1, scrollY 0**. Its initial screenshot is `reference-capture-2026-11-22/home-1440x900.png` and the direct DOM/CSS result is `home-1440x900.json`. The H1 has box `(40, 418.18, 600, 200)` in CSS px; computed font `Inter Display`, 100/100 px, weight 400, letter spacing −3 px. Document height is 15,595 px. Services begins at y=900, Case studies at 3714.51, Product at 4985.81, Approach at 7954.22, Features at 9135.32. These are direct CLI measurements, unlike the visual estimates in the table above.

The first-pass files named `home-1024x768.png` and `home-390x844.png` remain excluded because same-URL navigation preserved scroll. Corrected zero-scroll evidence now exists at `remainder/home-top-1024x768.png` and `remainder/home-top-390x844.png`, alongside a corrected 1440 frame. Their JSON probes record `scrollY=0`.

### Measured responsive geometry

| Viewport | Page height | Hero | Services | Case studies | Product | Statistics | Approach | Features |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1440×900 | 15,595 | 0–900 | 900–3,714.5 | 3,714.5–4,985.8 | 4,985.8–6,296.9 | 6,296.9–7,954.2 | 7,954.2–9,135.3 | 9,135.3–11,302.5 |
| 1024×768 | 17,904 | 0–915.0 | 915.0–4,359.2 | 4,359.2–5,597.5 | 5,597.5–7,054.4 | 7,054.4–8,687.7 | 8,687.7–10,321.8 | 10,321.8–12,443.0 |
| 390×844 | 25,281 | 0–830.2 | 830.2–5,485.0 | 5,485.0–7,999.7 | 7,999.7–10,116.6 | 10,116.6–12,260.3 | 12,260.3–14,360.7 | 14,360.7–17,300.3 |

| Viewport | H1 | H2 | Heading x | Content breakpoint behavior |
| --- | --- | --- | ---: | --- |
| 1440×900 | 100/100 px, −3 px tracking | 60/60 px, −1.8 px tracking | 390 px for main section headings | Approach is a 50/50 split; feature tabs span the full viewport in four columns. |
| 1024×768 | 80/80 px | 48/48 px | 40 px | Approach stacks the full-width media above content. |
| 390×844 | 54/54 px, −1.62 px tracking | 38/38 px, −1.14 px tracking | 40 px | Case media becomes full-width; feature tabs form a 2×2 grid; product canvas remains wider than the viewport and is clipped. |

The first DOM snapshot reports four `video` elements on `/`: hero MP4 `9PJB6pimDu8LsjZi85rDKOpOc.mp4` with autoplay/loop/muted and three WebM sources (`bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm`, `xe0nnuNjChbThpMstFBYHkvU.webm`, `mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm`) with loop/muted and autoplay false. It reports 42 `img` elements, 95 resource entries, and no `<canvas>` at initial scrollY 0; Canvas might mount only in another state. The full-page screenshot command timed out after 5 seconds and is not evidence of a capture.

### DOM and CSS evidence from Elements

- Framer DOM declares layout media queries at `min-width: 1200px`, `810px–1199.98px`, and `max-width: 809.98px` in `#main[data-framer-hydrate-v2]`.
- The hero heading is an `h1` with preset `RZSRtUQhH`, class `framer-styles-preset-qq6leb`, literal text “Power your future with AI”.
- At 390 px, its active preset declares `Inter Display`, weight `400`, size `54px`, line height `1em`, letter spacing `-.03em`.
- At 1440 px, the same heading preset declares `Inter Display`, weight `400`, size `100px`, line height `1em`, letter spacing `-.03em`.
- The body background token resolves to `#060606`. A live `@font-face` rule for `Inter Display` normal 400 points to `https://framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2` for one Unicode subset. Other font subsets and weights remain to be enumerated.
- DOM exposes Framer `data-framer-appear-id` on the hero container and heading wrapper, and the loaded module list includes `motion`, `AnimatedNumberCounter_Prod` and `ImagePixels`. Their exact runtime behavior is **not** established by module names alone.
- The visible home structure and navigation include Services, Case studies, Product, Approach, Features, Articles, FAQ, newsletter and footer; the page links to `/pricing`, `/about`, `/project`, `/articles`, `/contact`, and policy routes. Fresh 1440 route screenshots, accessibility snapshots and DOM probes now exist for every listed route and both policy routes.
- At desktop, Case studies is a pale section with three horizontal rows. Each row aligns the brand mark near x≈145, year at x≈390, title and description at x≈720, and an arrow at the right. At phone width, each row exposes a full-width image with its client logo overlaid; text follows below the image.
- The product canvas has a 260 px left tool rail, AI Agent/AI Chat state, a dotted stage, branching node connections and AUTO/HOST labels. It remains a wide clipped surface at phone width instead of collapsing into cards.
- Feature controls span all four desktop columns and become two columns by two rows on mobile. The observed screenshot had Training active after the section entered view, while the initial accessibility snapshot reported Discovery content. This is consistent with a timed state change, but its exact interval still requires the remainder capture.

## Published bundle and CMS evidence

- The original SSR HTML, route chunks and their dependency modules were downloaded directly from the published Framer deployment. The home route module is 1.1 MB and exposes the literal state copy and component definitions used by Discovery, Analysis, Training and Deploy.
- The FAQ module exposes all 24 source questions, answers and icon identifiers. These values are now transcribed literally in the clone.
- Framer's binary CMS collections were decoded through the same collection reader shipped by the reference. The project collection returned five complete records with 39 fields each: four animated metrics, six detail images, logo, quote, author, body paragraphs, bullet points and facts. The article collection returned five records and the original rich-text AST for each article.
- `src/cms-content.json` is a 76 KB local snapshot of those records. All 44 project/article asset references in the snapshot resolve to local files under `public/assets`.
- Terms and Privacy were extracted from the reference's server-rendered route HTML. Both contain the source date `Mar 19, 2026`, complete numbered sections, subsections and lists.
- `reference-assets-2026-11-22/manifest.tsv` contains 127 successful download records and `failed.tsv` is empty.

## Outstanding evidence

- Equal-size clone screenshots and matched animation timestamps at 1440, 1024 and 390.
- Same-viewport clone screenshots are still unavailable in this managed session because Chromium, Firefox and WebKit are terminated by the host sandbox. Loopback Vite serving itself works. Reference screenshots at 1440, 1024 and 390 remain valid.
- Exact matched timestamps for video, automatic feature cycling, menu easing and accordion height transitions.
- Mobile states beyond the captured menu frame and the initial reference sections.
- Canvas/Rive identification in lazy or clicked states. No `<canvas>` was present in any initial route probe, which does not establish absence in every state.
- Clone comparison and quantified defects. A successful build establishes only compilability.

## Tool references

- Chrome DevTools MCP: https://github.com/ChromeDevTools/chrome-devtools-mcp
- Playwright CLI: https://github.com/microsoft/playwright-cli
