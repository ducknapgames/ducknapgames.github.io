<script lang="ts">
	// Site footer with the no-JavaScript language list at its end.
	import { LANGUAGES, localized } from '../i18n/languages.ts';
	import { current } from '../i18n/current.ts';
	import { PAGES } from './pages.ts';

	const { lang, route, t, href } = current();
	// Game pages historically point "Back to top" at the homepage anchor.
	const backTop = PAGES[route].head === 'game' ? href('/#main') : '#main';
</script>

<footer class="footer">
	<div class="wrap footer-inner">
		<a class="brand footer-brand" href={href('/')}
			><svg class="brand-mark" width="58" height="40" viewBox="0 0 285 185" aria-hidden="true">
				<use href="/assets/studio/duck-symbol.svg#duck"></use></svg
			><span>duck nap<span class="brand-small">GAMES</span></span></a
		>
		<p>{t('Made for a few free minutes. And the joy of “just one more.”')}</p>
		<div class="footer-links">
			<a href={href('/support/')}>{t('Support')}</a><a href={href('/privacy/website/')}>{t('Privacy')}</a
			><a href={href('/games/whose-stuff/delete-data/')}>{t('Data deletion')}</a>
		</div>
		<span class="copyright">© <span id="year">2026</span> Duck Nap Games</span><a class="back-top" href={backTop}
			>{t('Back to top')} <span aria-hidden="true">↑</span></a
		>
	</div>
	<noscript
		><nav class="wrap language-fallback" aria-label={t('All languages')}>
			{#each LANGUAGES as l, i (l.code)}{#if i > 0}{' · '}{/if}<a href={localized(route, l.code)} lang={l.code} hreflang={l.code}>{l.native}</a>{/each}
		</nav></noscript
	>
</footer>
