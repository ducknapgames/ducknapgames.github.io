# ducknap.games (SvelteKit)

The studio website. `npm run build` writes the complete static site to `build/`;
the repo's Dockerfile builds it and serves it with nginx (plus the private
statistics collector) on Dokploy.

```powershell
npm ci
npm run dev      # local preview
npm run check    # types
npm run build    # static site in build/
```

## How it works

- Every page is prerendered to static HTML with no client-side JavaScript
  (`csr = false`), at trailing-slash URLs (`/support/`, `/ar/games/fox-on-ice/`).
  SvelteKit still writes an unused `build/_app/` folder; the Dockerfile drops it.
  A page that later needs Svelte interactivity (the game player) can opt in
  with `export const csr = true`.
- Languages: English at the root, the other 15 under `/<code>/`
  (`src/params.ts`, `src/lib/i18n/languages.ts`). `<html lang dir>` and the body
  class are set in `src/hooks.server.ts`; Arabic is right-to-left.
- Translations come from `../i18n/source.json` and `../i18n/translations/*.json`.
  The build fails on a missing or empty translation or a dropped `{name}`
  placeholder. In components use `current()` from `src/lib/i18n/current.ts` for
  `t` (pass a key such as `'s138'` or the exact English text), `href` (localizes
  internal links), `lang` and `route`.
- `src/lib/site/pages.ts` lists the eleven routes with their title/description keys,
  head kind (home, game, legal) and body class. `Head.svelte` writes all head tags;
  JSON-LD comes from `src/lib/site/jsonld/*.json` and is localized by `schema.ts`.
- Shared chrome: `Header.svelte` (navigation and preferences panel),
  `Footer.svelte` (with the no-JS language list) and `LanguageDialog.svelte`
  (picker plus the runtime strings `static/assets/studio.js` reads).
- Page bodies live in `src/lib/pages/*.svelte`. The homepage (featured game +
  filterable grid) and the shared game page (`GamePage.svelte`) read the games
  from `src/lib/site/games.ts`: add a game there (plus its route slug in
  `pages.ts`, its JSON-LD file and its `static/games.json` entry). `hidden: true`
  on a game plus `unlisted: true` on its page take it off the site while its
  address and privacy policy keep working (Farm Pals Forever). Their styles
  are in `static/assets/portal.css`; `static/assets/portal.js` runs the filter
  chips (without JavaScript every game stays listed).
- Dark is the default theme (`data-theme="dark"` on `<html>`, `theme.js`); the
  switch still offers the light theme. Portal styles use the theme variables.
- Generated files are prerendered endpoints: `sitemap.xml`, the 15 translated
  `/<code>/games.json` catalogs and 166 `index.md` plain-text copies (made from
  the rendered pages by `src/lib/site/plaintext.ts`).
- Hand-written public files are in `static/`: assets, robots.txt, app-ads.txt,
  llms.txt, the English games.json and index.md files, the legacy privacy.html
  and the English-only Cyber Drive 2049 privacy page. When adding an
  English-only page there, also list it in `ENGLISH_ONLY` (pages.ts) so it is in
  the sitemap.

Svelte trims spaces at the start and end of an element's text, so write
meaningful edge spaces as an expression: `<span>{' / '}</span>`.

## Checks

The repo's Python checks read `build/` by default (override with `SITE_ROOT`):

```powershell
python ../scripts/check-site.py
python ../scripts/check-locales.py
python ../scripts/check-search-appearance.py
python ../scripts/test-pages-redirects.py
python ../scripts/build-statistics-shell.py   # commit changes in deploy/statistics/shells
```

`compare-site-builds.py --old <folder>` compares this build with another copy of
the site (pages element by element including text spacing, and every served
file). Use it with `git archive main` unpacked to confirm a change does not
alter the published site unexpectedly.

## Migration record

This app replaced the Python template build (`i18n/templates` +
`build-locales.py`) in December 2026. Before the switch, all 160 pages matched
the old site element by element, all 395 served files matched, full-page
screenshots of 160 page/language/theme/viewport combinations were
pixel-identical, and the Docker image's web root matched `main`.
