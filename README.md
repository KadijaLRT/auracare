# AuraCare Studio v5.1.0

Obsidian & Brass Studio PWA for Black hair, melanin-rich face skin, targeted body care, and personal fragrance profiling.

- `index.html` & `public/index.html` — High-contrast obsidian & brass studio UI shell (`v5.0`).
- `app.js` & `public/app.js` — Client state, weather/AQI, separate `Hair` / `Face / Skin` / `Body` routine sub-tabs, product function & ingredient compatibility checks, separate Stash sub-tabs (`All`, `Hair`, `Face`, `Body`, `Review`), strict `Unclassified` handling, Shop recommendations, and backup/restore.
- `api/analyze.js` — Vercel serverless API with multi-model fallback and deterministic local fallbacks.
- `public/sw.js` & `public/manifest.json` — Offline-capable PWA caching (`auracare-studio-v5-1-0`).
- `tests/app.test.cjs` — Automated test suite (`npm test`).
