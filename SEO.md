# Search and agent discovery maintenance

The production origin is https://ducknap.games/. Keep canonical URLs on that origin unless the whole site is deliberately migrated.

Homepage search titles and descriptions use keys `s002` and `s001` in the source/translation catalogs. Update these together with the English homepage template, then rebuild all locales. The stable `WebSite.name` remains Duck Nap Games. Google may rewrite titles, descriptions, site names and thumbnails; these are hints, not a controlled search-result layout or a promised click-through improvement.

The public favicon is a stable 192px PNG at `/assets/studio/favicon.png`, with an ICO fallback. The studio pictures are `search-preview-v3.jpg` (1200x630) and `search-square-v3.jpg` (800x800). Each listed game page shares its own `share-<slug>.jpg` (1200x630). The homepage offers the wide version in Open Graph/Twitter metadata and the square version through its page image schema. Original artwork and editable composition masters are preserved in the studio asset archive; do not build new revisions from these compressed JPEGs. Previous preview assets remain available.

Run `python scripts/check-search-appearance.py` to check consistent metadata in all locales. After deployment, verify the live page/assets and request a fresh crawl if appropriate. Compare clicks and impressions over comparable periods in Search Console before claiming a result.

## GitHub Pages is a redirect, not a second website

Dokploy builds the full website from `main`. GitHub Pages publishes only the generated `pages-redirect` branch. Do not point Pages back at `main`: serving both complete sites caused Google to choose the old GitHub address as canonical despite the correct canonical tags.

Build the site first (`npm run build` in `web/`), then generate the Pages artifact into a new empty location with `python scripts/build-pages-redirects.py --output <new-output-directory>`, then publish its contents to `pages-redirect`. It derives every localized HTML destination from the canonical sitemap, preserves the legacy privacy URL, the public verification tag and app-ads.txt, and keeps crawling allowed. Update this branch after adding or moving public routes. No production HTML is rewritten by this build.

GitHub Pages cannot issue application-configured HTTP 301 responses. These HTML pages use a zero-delay meta refresh, which Google treats as a permanent redirect, plus JavaScript that preserves query strings and fragments. Do not describe the HTML response itself as a 301. See [Google's redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects).

Run `python scripts/test-pages-redirects.py` before publishing. Check the root, a locale, a game privacy page and app-ads.txt on the deployed Pages domain. The canonical Dokploy site should still serve the full pages.

- Each game has an HTML landing page under `/games/<slug>/`, linked from the homepage. Keep its availability and play destination accurate.
- Update visible game descriptions, `VideoGame` JSON-LD, `games.json`, and the corresponding `index.md` together. The validator checks description/name consistency between catalog and game schema.
- Add new canonical HTML pages to `sitemap.xml`. Do not include fragment URLs, query variants or the legacy `privacy.html` redirect.
- `robots.txt` permits crawling and advertises the sitemap. It is not access control.
- `llms.txt` indexes concise Markdown game information. This is an emerging discovery convention, not a ranking guarantee or authorization for an agent to act.
- Keep social image metadata synchronized with the actual 1200x630 image. Do not invent ratings, reviews, prices or platform availability for structured data.
- Preserve the public Google Search Console verification meta tag in the homepage. It is a verification token, not a private credential.
- The website has the same 16 languages as Whose Stuff: `en`, `ja`, `ko`, `de`, `zh-Hant`, `fr`, `es`, `pt-BR`, `it`, `ar`, `th`, `tr`, `id`, `pl`, `nl`, `vi`. English retains the existing root URLs; other languages use `/<locale>/` prefixes. Each of the eleven pages has a complete static translation, its own canonical, reciprocal `hreflang` links and sitemap alternates. Arabic uses native right-to-left layout.
- The site is built by SvelteKit in `web/` (see `web/README.md`). Page markup lives in `web/src/lib/pages/` and uses keys from `i18n/source.json`; translations live in `i18n/translations/<locale>.json`. The build fails on a missing or empty translation. Hand-written public files (assets, robots.txt, app-ads.txt, llms.txt, the English games.json and index.md files) are in `web/static/`.
- Marketing copy is adapted for the studio context. Game and studio names, destinations and factual claims stay consistent. Policy translations include a link to their English original. The English hosting copy also describes both the custom domain and GitHub Pages mirror.
- Localized plain-text pages and game catalogs are generated alongside HTML for readers and agents; these do not guarantee search ranking or inclusion in AI answers.

Run before publishing (CI runs the same):

```powershell
cd web; npm ci; npm run check; npm run build; cd ..
python scripts/check-site.py
python scripts/check-locales.py
python scripts/check-search-appearance.py
python scripts/test-pages-redirects.py
python scripts/build-statistics-shell.py   # then commit any change in deploy/statistics/shells
node --check web/static/assets/studio.js
node --check web/static/assets/languages.js
git diff --check
```

To check that a change does not alter the published site unexpectedly, compare the build with the live version: unpack `git archive main` into an empty folder and run `python scripts/compare-site-builds.py --old <folder>`.

Search Console ownership and sitemap submission are account-side operations. Passing the local checks does not prove Google has indexed a page or granted a rich result. Monitor indexing and search performance there after release.
