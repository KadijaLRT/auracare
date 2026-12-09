# AuraCare Studio v4.0.0

A ground-up rebuild of **AuraCare**, an evidence-informed cosmetology and cosmetic-chemistry Progressive Web App (PWA) for Black hair, melanin-rich face skin, body care, and personal fragrance profiling.

## What's Inside
- **Studio UI & Versioned Assets (`index.html`, `public/index.html`, `app.js`, `public/app.js`):**
  - **Check-In:** Live weather/AQI, hair/protective style state, styling/roller method, symptom triggers, notes, and photo attachment.
  - **Routines (built exclusively here):** Three separate sub-tabs (**💇🏾‍♀️ Hair**, **✨ Face / Skin**, **🧴 Body**) with interactive step checkboxes, ingredient-compatibility guardrails, root-cause-to-step links, and Hair Styling & Roller Guide.
  - **My Stash:** Label photo scanner, manual entry, and five sub-tabs (**All**, **💇🏾‍♀️ Hair**, **✨ Face**, **🧴 Body**, **❓ Review**) so uncertain items stay `Unclassified / Needs Review` instead of defaulting to Hair.
  - **Shop:** Concern-matched store picks, brand-set completion, active layering compatibility notes, and hard-capped fragrance profile matching.
  - **Profile & Pro:** 5-step Guided Profile, Black hair & skin chemistry reference guide, and JSON backup/restore/reset.
- **Serverless AI Backend (`api/analyze.js`):** Multi-model fallback (`openai/gpt-oss-120b` → `qwen/qwen3.8-27b`), strict product classification, and deterministic local fallbacks.
- **Automated Tests (`tests/app.test.cjs`):** Run `npm test` to verify JS syntax, file parity, and tab boundaries.
