# Armory reference specification

Evidence date: 22 November 2026. Reference: `https://armory.framer.ai/`. This file contains observed facts from the fresh Chrome/Playwright pass. It is not a fidelity claim.

## Responsive system

The published Framer hydration container exposes three layouts:

| Layout | Media query | Verified viewport |
| --- | --- | --- |
| Desktop | `min-width: 1200px` | 1440×900 |
| Tablet | `810px–1199.98px` | 1024×768 |
| Phone | `max-width: 809.98px` | 390×844 |

The main vertical grid uses quarter-width guides. At 1440 px they fall at x=360, 720 and 1080. The global outer inset is 40 px at every verified viewport.

## Typography

| Role | Desktop | Tablet | Phone | Family / weight / tracking |
| --- | --- | --- | --- | --- |
| Hero H1 | 100/100 px | 80/80 px | 54/54 px | Inter Display, 400, −3%; white |
| Section H2 | 60/60 px | 48/48 px | 38/38 px | Inter Display, 400, −3% |

One observed Inter Display subset is `https://framerusercontent.com/assets/2uIBiALfCHVpWbHqRMZutfT7giU.woff2`. Other loaded font assets include `CnMzVKZxLPB68RITfNGUfLe65m4.woff2`, `bHYNJqzTyl2lqvmMiRRS6Y16Es.woff2`, `iwWTDc49ENF2tCHbqlNARXw6Ug.woff2`, Geist Mono, Orbitron and IBM Plex Mono subsets. Their exact role and Unicode coverage are pending CSS response capture.

## Published route map

Observed main navigation routes:

- `/`
- `/pricing`
- `/about`
- `/project`
- `/articles`
- `/contact`
- `/policies/terms-conditions`
- `/policies/privacy-policy`

Observed home detail links:

- `/project/cigna-smart-health-systems`
- `/project/aetna-health-data-ecosystem`
- `/project/anthem-neural-care-network`

External links observed in the menu include Contra, Cal.com, X, LinkedIn, YouTube and Instagram. Original form endpoints must not be used by the clone.

### Measured top-level route geometry at 1440×900

| Route | Document height | H1 box / color | Lower CTA video top |
| --- | ---: | --- | ---: |
| `/about` | 8,030 | x390, y206.9, 660×147.4, 67/73.7 px, black | 6,786.4 |
| `/pricing` | 3,981 | x390, y206.9, 660×147.4, 67/73.7 px, black | 2,737.0 |
| `/project` | 2,906 | x390, y206.9, 500×221.1, 67/73.7 px, white | 1,662.4 |
| `/articles` | 3,838 | x390, y206.9, 660×147.4, 67/73.7 px, white | 2,594.1 |
| `/contact` | 2,478 | x40, y206.9, 320×147.4, 67/73.7 px, white | 1,234.8 |

Every lower CTA video is `mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm`, measured at x=−60, width=1,560 and height=626.1 CSS px.

## Home structure and geometry

| Section | Desktop top / height | Tablet top / height | Phone top / height |
| --- | ---: | ---: | ---: |
| Hero | 0 / 900 | 0 / 915.0 | 0 / 830.2 |
| Services group | 900 / 2,814.5 | 915.0 / 3,444.2 | 830.2 / 4,654.8 |
| Case studies | 3,714.5 / 1,271.3 | 4,359.2 / 1,238.3 | 5,485.0 / 2,514.7 |
| Product | 4,985.8 / 1,311.1 | 5,597.5 / 1,456.9 | 7,999.7 / 2,116.9 |
| Product statistics | 6,296.9 / 1,657.3 | 7,054.4 / 1,633.3 | 10,116.6 / 2,143.7 |
| Approach | 7,954.2 / 1,181.1 | 8,687.7 / 1,634.1 | 12,260.3 / 2,100.4 |
| Features + integrations | 9,135.3 / 2,167.2 | 10,321.8 / 2,121.2 | 14,360.7 / 2,939.6 |
| Testimonials | 11,302.5 / 991.4 | 12,443.0 / 1,425.4 | 17,300.3 / 2,399.8 |
| Articles | 12,294.0 / 1,086.1 | 13,868.5 / 1,687.9 | 19,700.2 / 2,591.5 |
| FAQ | 13,380.1 / 971.0 | 15,556.4 / 1,243.3 | 22,291.7 / 1,470.5 |
| Newsletter | 14,351.1 / 626.1 | 16,799.7 / 582.1 | 23,762.2 / 612.5 |

The complete document heights are 15,595, 17,904 and 25,281 CSS px at the three verified viewports.

## Source media

| Use | URL | Observed behavior |
| --- | --- | --- |
| Hero | `https://framerusercontent.com/assets/9PJB6pimDu8LsjZi85rDKOpOc.mp4` | autoplay, loop, muted |
| Services | `https://framerusercontent.com/assets/bZCNeV0Nf7dOA5jTpmJFcT7C9qg.webm` | loop, muted; lazy playback |
| Approach | `https://framerusercontent.com/assets/xe0nnuNjChbThpMstFBYHkvU.webm` | loop, muted; lazy playback |
| Lower CTA | `https://framerusercontent.com/assets/mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm` | loop, muted; lazy playback |

Five hero partner-logo images were observed:

- `FIkeNB0CMpKHgxqL0a3aPHKlAyQ.png`
- `nJbNnh8E8FlHfzjwzNY6HTfjGnE.png`
- `3EwtMm1CTn3V13Xu2ufZVUnW4.png`
- `C7otSLQhZagCjkAC4M6MX1Ns.png`
- `PNxA5d1umCQiNSezotkgCnArwqU.png`

Each is requested at 338×102 and appears inside a moving horizontal logo rail.

Twelve integration images are exposed immediately after the performance artwork in the home DOM. Their hashes are `7VcU1qOYwgKXsKvmvZGBuTaftg`, `r9UAuHkgdRhjYN56cB9oRLEHWz8`, `YlRlJnhqQraX7huzZhITzkH4U`, `6EoqcAKfYnRVpVY7Le3pIKCy3Q`, `WOhKACILgXsnGfhQKAGjo4TYIM`, `RkMSApweL1xYKjC7arctmx5nYo`, `KURqdjInfzhoRDp34xaacvGYdg`, `FIXONOogIRheuO0xDAKZ06R8o`, `VmEqP9bksrHeavdl3RX0Hu5ye8`, `H26tCwLRPt99xYPOzhRktmzdWo`, `fAczYhal0HdKW16WBx1Q3I4Tg` and `4PRmQjze0wUzC05yTTRTUw2KU`.

### Focused route assets

The route asset probe records these exact desktop boxes and sources:

- About carousel: four 600×400 images at y=508.7 with a 40 px gap and initial x positions −98.8, 541.2, 1181.2 and 1821.2. Source hashes: `PyrgbIwjD0R8PqOfZt2t4AeYjLk`, `HWaOf3yfKX1yvbcqbwr5TcT3aN4`, `Yu52cuR8rXlt0dMZtOxc8V6PvMg`, `boDMy8yYOr2THDtpReC0JaqPR4`.
- Project rows: media boxes are x=1, width=358, height=188; row tops are 543.4, 733.4, 923.4, 1113.4 and 1303.4, establishing a 190 px row interval. Fourth/fifth media hashes are `FQXmVhMzqNUJFPsDuEOeUrQLJDw` and `2J86IufU7HsGsWmOgdkU7asaFA`; logo hashes are `3ICxPpL7nA6WiDyreZSZlU70E8` and `qA80rXn5OyEhaPlYKJ8gIEE6Ds`.
- Article list: images are 640×397 at x=40/760 and y=508.7/1153.5/1798.3. The row interval is 644.8 px. The five image hashes are `ISoLw6PSh4xS9nin2lTPuMIHLg`, `QhnRCU05HIThe7YrPBQ1fM4pN8`, `nfJD7l1Zz3Hz2ymb7HBqxht4Eao`, `7GQUeJyVytWfRvRooAxs0HFQSpg`, `fuBwlvljnPNp2bE3W2cEBXojM`.
- Contact map: the settled state uses CARTO `dark_all` tiles at zoom 16, columns 32743–32746 and rows 21790–21794. The earlier `API KEY REQUIRED` screenshot was a transient loading/error frame, not the settled reference state.

## Theme sequence

Computed heading colors and section frames establish this home-page sequence:

| Section | Theme |
| --- | --- |
| Hero, Services, Statistics, Product, Product statistics | Dark |
| Case studies | Pale |
| Approach | Pale, including black fixed navigation over its dark media column |
| Features and integrations | Dark |
| Testimonials, Articles and FAQ | Pale |
| Newsletter and footer | Dark |

## Interactions requiring matched-state verification

| Control | Observed | Pending evidence |
| --- | --- | --- |
| Menu | Full-screen pale overlay, desktop and phone variants | Exact open/close duration, easing and item stagger |
| Case row | Default pale row; phone exposes image and logo | Desktop hover frame and transition duration |
| Product | AI Agent/AI Chat controls, node workbench | State differences, pointer/pan behavior and connection timing |
| Features | Discovery in initial DOM; Training active in captured later state; published module exposes Analysis and Deploy structures | Matched-time Analysis/Deploy frames and exact spring timing |
| FAQ | Category tabs, 24 exact module-sourced answers and expandable questions | Height-transition timing and clone matched-state frames |
| Pricing | Month/year source states captured | Clone matched-state frame and transition timing |

## Evidence files

- `reference-capture-2026-11-22/home-1440x900.json`: direct DOM, computed CSS, section, media and resource data.
- `reference-capture-2026-11-22/home-1440x900.yml`: accessible page structure and literal content.
- `reference-capture-2026-11-22/home-*-case-studies.png`, `product.png`, `approach.png`, `features.png`: section frames at all three widths.
- `scripts/capture-armory-remainder.sh`: corrected top frames, routes and interaction-state capture.
- `reference-capture-2026-11-22/remainder/devtools-network.json`: 114 Chrome DevTools request records with statuses.
- `scripts/capture-armory-focused.sh`: route image/background URLs and corrected control-state capture.

The files `home-1024x768.png` and `home-390x844.png` from the first pass are excluded from hero verification because their recorded scroll offsets were not zero.
