# ducknap.games in SvelteKit (migration in progress)

This app will replace the Python template build (`i18n/templates` +
`scripts/build-locales.py`). Until the switch-over, production still serves the
existing static files from the repo root; nothing here is deployed.

- Every page is prerendered to static HTML with no client-side JavaScript
  (`csr = false`), at the same trailing-slash URLs as today.
- Languages: English at the root, the other 15 under `/<code>/`
  (`src/params.ts`, `src/lib/i18n/languages.ts`). `<html lang dir>` is set in
  `src/hooks.server.ts`; Arabic is right-to-left.
- Translations are read from the existing `../i18n/source.json` and
  `../i18n/translations/*.json`. The build fails on a missing or empty
  translation or a dropped `{name}` placeholder. In components use
  `translator(lang)` and pass a key (`'s138'`) or the exact English text.
- `src/lib/site/pages.ts` lists the ten routes with their title/description keys;
  `Seo.svelte` writes title, description, canonical, hreflang and Open Graph tags.
- `../assets` is copied into `static/` before `dev` and `build`.

Status: steps 1-2 (setup, languages, routing, head tags) are done. Page bodies are
placeholders until the pages are ported.

```powershell
npm install
npm run build
npm run check
python ../scripts/compare-svelte-build.py
```
