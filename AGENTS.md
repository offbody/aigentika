# Armory — working instructions

This directory contains the Armory reconstruction. The user requires an evidence-based copy of the published site, not a redesign.

- Inspect the reference before changing measured styles or behavior. Record viewport, path, scroll offset, state, and observation date in `docs/AUDIT.md`.
- Treat 100% fidelity as a target that requires screenshots and interaction checks; never report it as achieved from a successful build alone.
- Preserve the published route structure and literal content where it has been observed. Mark inferred detail copy and unknown animation behavior in `docs/VERIFICATION.md`.
- Keep interactive Canvas behavior interactive. Respect reduced motion and stop animation when offscreen.
- Run `npm run build`; when a browser server is available, compare both sites at 1440, 1024, and 390 px and record defects before declaring any area verified.
- Do not use the original site's contact/newsletter endpoints. Local forms intentionally report demo mode.
