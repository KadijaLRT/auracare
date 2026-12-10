# AuraCare Studio v6.70.0

Minimalist, compact, dropdown-assisted studio PWA for Black hair, melanin-rich face skin, body care, and personal fragrance profiling.

- `index.html` & `public/index.html` — Compact, well-organized UI across all 5 tabs (`Check-In`, `Routines`, `My Stash`, `Shop`, `Profile & Pro`) using clean dropdown selectors alongside quick controls.
- `app.js` & `public/app.js` — Client state, weather/AQI, separate `Hair` / `Face / Skin` / `Body` routine sub-tabs, verified product function & ingredient compatibility checks, separate Stash sub-tabs (`All`, `Hair`, `Face`, `Body`, `Review`), strict `Unclassified` handling, Shop recommendations, and backup/restore.
- `api/analyze.js` — Serverless API with multi-model fallback and deterministic local fallbacks.
- `public/sw.js` & `public/manifest.json` — Offline-capable PWA caching (`auracare-studio-v6-70-0`).
- `tests/app.test.cjs` — Automated verification suite.
