# Website languages

This folder holds the translations for the studio website's 16 languages. The
pages themselves are SvelteKit components in `web/src/lib/pages/` (see
`web/README.md`); they reference these keys.

- `source.json`: stable translation keys, English text and page/element context.
  (The `context` entries name the original template files; the pages now live in
  `web/src/lib/pages/` under matching names.)
- `translations/`: full contextual translations, one JSON file for each non-English locale.

Brand and game names remain unchanged. Translate interface text, descriptions, accessible labels, metadata, support and policy text. Preserve factual details, destinations and placeholders such as `{name}`. Inline fragments must read naturally together in the original markup order. Do not invent availability, privacy guarantees, statistics or reviews.

To update a sentence, edit its English text in `source.json` and update that key in every translation. Add a new key for new text and use it in the page component as `t('sNNN')`; do not renumber existing keys. A new page needs a component, a route and an entry in `web/src/lib/site/pages.ts`.

Build and check:

```powershell
cd web; npm run build; cd ..
python scripts/check-site.py
python scripts/check-locales.py
```

Every translated page is static HTML. The language picker keeps the current page and fragment. Arabic pages use `dir=rtl`; artwork and the studio wordmark keep their original orientation. Language suggestions use browser language settings without redirecting visitors. Language selection does not add tracking, cookies or remote translation calls.

The build emits reciprocal HTML/sitemap alternates, localized canonical/OG URLs, descriptions, JSON-LD, Markdown and game catalogs. The existing English URLs stay unchanged.

Translation provenance: the first set was produced by three AI translation agents with the English text, element context, game facts and studio tone. These are context-adapted AI translations, not a claim of certified legal or native-speaker review. English policy originals remain linked from translated policy pages.

Context review, 4 November 2026: all 315 source entries and all 4,725 translated entries were checked against the templates and game context. The review corrected 147 entries across the 15 translation catalogs, including purchase unlocking, third-party deletion limits, controller terminology, linked-sentence grammar, gender-neutral quiz feedback, and natural game descriptions. Quiz character names were checked against the canonical game's locale catalogs. Facts, dates, placeholders, brands, and policy scope were preserved. This was an AI-assisted translation review, not native-speaker or legal certification.

The generated pages are published at ducknap.games. Review source and catalog changes locally, rebuild, and run the checks above before deployment.

Website policy separation, 4 November 2026: added 36 contextual entries (`s316`–`s351`) for the dedicated `/privacy/website/` policy, the privacy index, and game-policy references. All 16 language versions use the same current-practices scope; this change does not install analytics. The catalog now contains 351 source entries and the site has ten routes per language. Existing translation entries were preserved.

Website statistics, 4 November 2026: updated `s332` in all 16 languages to describe the nginx-based, identifier-free daily counters. Aggregates are retained for 90 days, DNT/GPC requests are excluded, and the dashboard is private. This feature measures page views, not unique visitors. Deployment and retention details are in `deploy/statistics/README.md`.

Portal redesign, 17 December 2026: added 14 short interface labels (`s352`–`s365`: featured tag, Details, All games, filter chips, Play in your browser, Genre, Plays on and the empty-filter message) in all 16 languages. These are AI translations in the same style as the existing catalog, not native-speaker reviewed. The homepage quiz, studio and contact sections were removed from the homepage; their entries are kept, and the studio, community and contact text now appears on the Support page.

Cyber Drive 2049, 19 December 2026: added 16 entries (`s366` to `s381`) and updated the homepage and Support descriptions (`s001`, `s137`) in all 16 languages. Farm Pals Forever is hidden; its entries are kept. These are AI translations, not native-speaker reviewed. The same day: 13 more entries (`s382` to `s394`) for the Cyber Drive 2049 page, a new homepage title (`s002`) and shorter French, Spanish, Portuguese and Polish game titles (`s374`). 21 entries (`s395` to `s415`) expand the Fox on Ice and Whose Stuff? pages the same way.
