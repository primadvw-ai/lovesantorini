# Lovesantorini

Il portale dell'isola di Santorini (lovesantorini.eu), del network Love.

- Astro 5, sito statico su Cloudflare Pages (build: `npm run build`, cartella `dist`).
- `scripts/aggregate.mjs` raccoglie eventi, notizie e meteo dalle fonti in `src/data/sources.json`.
- `scripts/rewrite-news.mjs` riscrive le notizie della redazione in IT, DE, EN (segreto LOVESANTORINI_KEY).
- Il workflow "Aggiorna dati" gira ogni 8 ore.
