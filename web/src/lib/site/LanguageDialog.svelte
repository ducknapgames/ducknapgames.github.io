<script lang="ts">
	// The language picker dialog plus the strings the page scripts read at runtime.
	import { LANGUAGES, localized } from '../i18n/languages.ts';
	import { current } from '../i18n/current.ts';

	const { lang, route, t } = current();

	// The homepage quiz was removed with the portal redesign; only the theme
	// switch and language suggestion strings are still read at runtime.
	const RUNTIME_STRINGS = ['Switch to light mode', 'Switch to dark mode', 'Based on your browser'];
	const dictionary = Object.fromEntries(RUNTIME_STRINGS.map((s) => [s, t(s)]));
	const runtime = `<script type="application/json" id="site-translations">${JSON.stringify(dictionary).replaceAll('<', '\\u003c')}<\/script>`;
</script>

<dialog class="language-dialog" id="language-dialog" aria-labelledby="language-title">
	<div class="language-dialog-header">
		<h2 id="language-title">{t('Choose your language')}</h2>
		<button class="language-close" type="button" aria-label={t('Close language picker')}
			><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button
		>
	</div>
	<div class="language-grid">
		{#each LANGUAGES as l (l.code)}<a
				class="language-option"
				href={localized(route, l.code)}
				hreflang={l.code}
				lang={l.code}
				data-language={l.code}
				data-search="{l.native} {l.label} {t(l.label)}"
				aria-current={l.code === lang ? 'true' : undefined}
				><span class="language-flag" aria-hidden="true"><img src="/assets/language-flags/{l.flag}.svg" width="30" height="22" alt="" /></span><span class="language-copy"
					><span class="language-name" dir="auto">{l.native}</span><span class="language-description" lang={lang}>{t(l.label)}</span></span
				></a
			>{/each}
	</div>
</dialog>
{@html runtime}
