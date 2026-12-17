<script lang="ts">
	// Skip link, floating header, main navigation and the preferences panel
	// (language + appearance), as the former build-locales.py assembled them.
	import { LANGUAGES, language } from '../i18n/languages.ts';
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
	const here = language(lang);
	// Games are on the homepage; the studio and contact sections are on Support.
	const games = route === '/' ? '#games' : href('/#games');
	const onSupport = (id: string) => (route === '/support/' ? `#${id}` : href(`/support/#${id}`));
</script>

<a class="skip-link" href="#main">{t('Skip to content')}</a><header class="header wrap">
	<a class="brand" href={href('/')} aria-label={t('Duck Nap Games home')}
		><svg class="brand-mark" width="58" height="40" viewBox="0 0 285 185" aria-hidden="true">
			<use href="/assets/studio/duck-symbol.svg#duck"></use></svg
		><span>duck nap<span class="brand-small">GAMES</span></span></a
	>
	<nav class="nav" aria-label={t('Main navigation')}>
		<a href={games}>{t('Our games')}</a><a href={onSupport('studio')}>{t('The studio')}</a
		><a class="nav-contact" href={onSupport('contact')}>{t('Say hello')}</a>
		<div class="header-preferences">
			<button class="preferences-trigger" type="button" aria-label={t('Preferences')} aria-expanded="false" aria-controls="preferences-panel"
				><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"
					><path d="M4 7h8m4 0h4M4 17h3m4 0h9" /><circle cx="14" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></svg
				><span dir="ltr">{lang.toUpperCase()}</span></button
			>
			<section class="preferences-panel" id="preferences-panel" aria-labelledby="preferences-title" hidden>
				<h2 id="preferences-title">{t('Preferences')}</h2>
				<button class="language-toggle preferences-language" type="button" aria-haspopup="dialog" aria-controls="language-dialog" aria-label="{t('Language')}: {here.native}"
					><span class="preferences-copy"
						><span class="preferences-label">{t('Language')}</span><span class="preferences-value"
							><img class="language-current-flag" src="/assets/language-flags/{here.flag}.svg" width="30" height="22" alt="" aria-hidden="true" /><span lang={lang}>{here.native}</span></span
						></span
					><svg class="preferences-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 4 4 4-4 4" /></svg></button
				>
				<div class="preferences-appearance">
					<span>{t('Appearance')}</span><button class="theme-toggle" type="button" role="switch" aria-label={t('Dark mode')} aria-checked="true" title={t('Switch to light mode')}
						><svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"
							><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg
						><svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"
							><path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2Z" /></svg
						></button
					>
				</div>
			</section>
		</div>
	</nav>
</header>
