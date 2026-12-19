<script lang="ts">
	// Everything in <head>: search and social tags, hreflang alternates,
	// JSON-LD and the stylesheet/script set for the page kind.
	import { CODES, DEFAULT_LANG, language, localized } from '../i18n/languages.ts';
	import { current } from '../i18n/current.ts';
	import { gameBySlug } from './games.ts';
	import { PAGES, absolute } from './pages.ts';
	import { jsonLdScript } from './schema.ts';

	const { lang, route, t } = current();
	const meta = PAGES[route];
	const title = t(meta.title);
	const description = t(meta.description);
	const canonical = absolute(route, lang);
	// Game pages share their own picture; every other page shares the studio one.
	const game = meta.head === 'game' ? gameBySlug(route.split('/')[2]) : undefined;
	const own = game && !game.hidden ? game : undefined;
	const image = `https://ducknap.games/assets/studio/${own ? `share-${own.slug}.jpg` : 'search-preview-v3.jpg'}`;
	const imageAlt = own ? `${own.name} | Duck Nap Games` : t('s003');
	// Scripts are written as strings: a <script> tag in Svelte markup would be
	// read as component code.
	// theme.js runs first and blocks, so the saved colour theme applies before paint.
	const themeScript = '<script src="/assets/theme.js?v=dark-default-1"><\/script>';
	const scripts = [
		'<script src="/assets/studio.js?v=localized-names-2" defer><\/script>',
		jsonLdScript(route, lang),
		'<script src="/assets/languages.js?v=language-picker-3" defer><\/script>',
		'<script src="/assets/header.js?v=floating-c-6" defer><\/script>',
		'<script src="/assets/portal.js?v=portal-1" defer><\/script>'
	].join('');
</script>

<svelte:head>
	{@html themeScript}
	<meta name="color-scheme" content="light dark" />
	<!-- Dark is the default theme; theme.js updates this after a light choice. -->
	<meta name="theme-color" content="#1b1920" />
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />

	{#if meta.head === 'home'}
		<link rel="icon" href="/assets/studio/favicon.png" type="image/png" sizes="192x192" />
		<link rel="shortcut icon" href="/assets/studio/favicon.ico" />
		<link rel="preload" href="/assets/studio/outfit-semibold.ttf" as="font" type="font/ttf" crossorigin="" />
		<link rel="stylesheet" href="/assets/studio.css?v=light-borders-9" />
		<link rel="stylesheet" href="/assets/studio-refresh.css?v=status-tags-13" />
		<meta name="google-site-verification" content="R6fLekucYSMGch-R-HPo3uEbZfqTLD6GT_CZhvxAYLw" />
		<meta name="google-site-verification" content="PDb5Zx-O9wvYh4bJxfZ8kGJjtQSslBKH7s454pL5dkE" />
	{:else if meta.head === 'game'}
		<link rel="icon" href="/assets/studio/favicon.svg?v=theme-1" type="image/svg+xml" />
		<link rel="stylesheet" href="/assets/studio.css?v=seo-9" />
		<link rel="stylesheet" href="/assets/studio-refresh.css?v=seo-feather-10" />
	{:else}
		<link rel="icon" href="/assets/studio/favicon.svg?v=theme-1" type="image/svg+xml" />
		<link rel="stylesheet" href="/assets/studio.css?v=light-borders-9" />
		<link rel="stylesheet" href="/assets/site.css?v=light-borders-9" />
	{/if}

	<meta name="robots" content={meta.unlisted ? 'noindex,follow' : 'index,follow,max-image-preview:large'} />
	<meta property="og:site_name" content="Duck Nap Games" />
	<meta property="og:locale" content={language(lang).ogLocale} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:type" content="image/jpeg" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />
	<link rel="sitemap" type="application/xml" href="/sitemap.xml" />
	<link rel="describedby" href="/llms.txt" type="text/plain" />
	<link rel="alternate" type="application/json" href={localized('/games.json', lang)} title={t('s004')} />
	{#if meta.markdown}
		<link
			rel="alternate"
			type="text/markdown"
			href={localized(route, lang) + 'index.md'}
			title={route === '/privacy/website/' ? undefined : t('s005')}
		/>
	{/if}
	<link rel="stylesheet" href="/assets/theme.css?v=original-logo-10" />
	<link rel="stylesheet" href="/assets/mobile.css?v=phone-3" />
	{#each CODES as code (code)}
		<link rel="alternate" hreflang={code} href={absolute(route, code)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={absolute(route, DEFAULT_LANG)} />
	<link rel="stylesheet" href="/assets/languages.css?v=language-picker-3" />
	<link rel="stylesheet" href="/assets/header.css?v=floating-c-6" />
	<link rel="stylesheet" href="/assets/portal.css?v=portal-4" />
	{@html scripts}
</svelte:head>
