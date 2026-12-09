# AuraCare v3.0.0

A clean, modular rebuild of **AuraCare**, an evidence-informed cosmetology and cosmetic-chemistry Progressive Web App (PWA) for Black hair, melanin-rich face skin, body care, and personal fragrance profiling.

## Project Structure
- `index.html` & `public/index.html` — Clean, minimalist mobile-first PWA markup across 5 tabs (`Check-In`, `Routines`, `My Stash`, `Shop`, `Profile & Pro`).
- `app.js` & `public/app.js` — Standalone client application logic (profile builder, weather/AQI geocoding, separate `Hair` / `Face / Skin` / `Body` routine sub-tabs, ingredient-level compatibility checks, separate `All` / `Hair` / `Face` / `Body` / `Review` Stash sub-tabs, strict `Unclassified` handling, Shop recommendations, and JSON backup/restore).
- `api/analyze.js` — Vercel serverless API supporting `routine`, `shop_recs`, `product_photo`, `product_name`, and `scent_profile_from_stash` with multi-model fallback and deterministic local fallbacks.
- `public/sw.js` & `public/manifest.json` — Offline PWA caching (network-first HTML navigation, cache-first static assets).
- `tests/app.test.cjs` — Automated syntax, sync, and regression tests (`npm test`).

## Setup
1. Set `GROQ_API_KEY` in `.env` locally or in **Vercel → Settings → Environment Variables**.
2. Deploy to Vercel (`vercel --prod`) or run locally (`npm run dev`).
