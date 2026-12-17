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
- `src/lib/site/pages.ts` lists the ten routes with their title/description keys,
  head kind (home, game, legal) and body class. `Head.svelte` writes all head tags;
  JSON-LD comes from `src/lib/site/jsonld/*.json` and is localized by `schema.ts`.
- Shared chrome: `Header.svelte` (navigation and preferences panel),
  `Footer.svelte` (with the no-JS language list) and `LanguageDialog.svelte`
  (picker plus the runtime strings `/assets/studio.js` reads).
- Page bodies live in `src/lib/pages/*.svelte`, ported from `i18n/templates`.
  Use `current()` from `src/lib/i18n/current.ts` for `t`, `href` (localizes
  internal links), `lang` and `route`.
- Generated files are prerendered endpoints: `sitemap.xml`, the 15 translated
  `/<code>/games.json` catalogs and 151 `index.md` plain-text copies (made from
  the rendered pages by `src/lib/site/plaintext.ts`, a port of the old script).
- Hand-written files (`../assets`, robots.txt, app-ads.txt, llms.txt, the English
  games.json and index.md files, privacy.html, the Cyber Drive 2049 privacy page)
  are copied into `static/` before `dev` and `build` by `scripts/sync-static.mjs`.
  They move into `static/` for good at the switch-over.

Status: steps 1-4 are done. `compare-svelte-build.py` confirms all 160 pages match
the current site element by element and all 395 served files match.

```powershell
npm install
npm run build
npm run check
python ../scripts/compare-svelte-build.py
```
