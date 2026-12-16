# Aigentika

Русскоязычный сайт на React и Vite с локальными ассетами и демонстрационными формами. Для запуска выполните `npm ci`, затем `npm run dev`. Команда `npm run verify` собирает проект и проверяет ресурсы, компоненты и маршруты.

Дизайн основан на [Armory](https://armory.framer.ai/). В репозиторий входят исходники и отчёты. Снимки из `evidence/`, архивы и служебные копии остаются локально.

React/Vite reconstruction of the public [Armory](https://armory.framer.ai/) website. This is a measured implementation, **not yet a verified exact copy**. Reference DOM/CSS, route HTML, published modules and Framer CMS records were audited directly; see [docs/VERIFICATION.md](docs/VERIFICATION.md) for the remaining proof gap.

## Start

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build:

```bash
npm run build
npm run preview
```

For the full non-visual verification pass:

```bash
npm run verify
```

This builds the app, checks 56 local CMS/media/font references, validates 35 source-derived fidelity contracts and server-renders all 18 published routes.

Requires Node 20.19+ or 22.12+. Hosting needs a single page app fallback to `index.html` for nested paths. The router uses the History API. The project does not need a backend.

## Routes

`/`, `/about`, `/pricing`, `/project`, five `/project/:slug` detail pages, `/articles`, five `/articles/:slug` detail pages, `/contact`, `/policies/terms-conditions`, `/policies/privacy-policy`. Unknown paths render a 404 screen.

## Main files

| File | Purpose |
|---|---|
| `package-lock.json` | Locked dependency tree for reproducible installs |
| `src/main.jsx` | Components, navigation, interactive workflow/radar/map effects, forms and routing |
| `src/data.js` | Public route data and local asset references |
| `src/cms-content.json` | Offline snapshot of all five project and five article records decoded from the published Framer CMS collection |
| `src/policies.js` | Complete Terms and Privacy content extracted from the server-rendered reference routes |
| `src/style.css`, `src/pages.css`, `src/fidelity.css` | Main layout, route styles and measured fidelity overrides |
| `public/assets/` | Locally packaged videos, fonts, logos, route images, CMS detail media and textures |
| `scripts/verify-fidelity-contract.mjs` | Automated checks for exact geometry, typography and markup values extracted from the published modules |
| `docs/AUDIT_RESTART_2026-11-22.md` | Fresh measured reference facts and technical findings |
| `docs/VERIFICATION.md` | Evidence, verification results and discrepancies |

The application source no longer depends on Framer-hosted media or Google Fonts at runtime: captured videos, Inter Display, Geist Mono, Gasoek One, integration graphics, article images and all project detail media are local. The asset manifest contains 127 successful downloads and no logged failures. The contact and newsletter forms validate input locally and display an explicit demo status; they never use the original endpoints.

Project and article detail copy comes directly from the published CMS fields. The legal pages reproduce the reference site's public copy for visual fidelity only; they are not legal advice and should be replaced before adapting the project for another organization.

Reference capture scripts are in `scripts/`. They use the official `playwright-cli` and `chrome-devtools` commands and never submit the published forms. See [the audit](docs/AUDIT.md) for the latest home page comparisons and [the verification report](docs/VERIFICATION.md) for remaining differences.

## Reproduction notes

Reference breakpoints: desktop ≥1200 px, tablet 810–1199 px, mobile ≤809 px. Target comparison viewports: 1440×900, 1024×768, 390×844. Use the same video playback time, scroll offset, and hover/focus state for each screenshot. Details in `docs/VERIFICATION.md`.
