<script lang="ts">
	// Head tags for every page: title, description, canonical, hreflang
	// alternates and Open Graph, matching what build-locales.py emits.
	import { CODES, DEFAULT_LANG, language } from '#lib/i18n/languages.ts';
	import { translator } from '#lib/i18n/catalog.ts';
	import { PAGES, absolute } from './pages.ts';

	let { lang, route }: { lang: string; route: string } = $props();

	const t = $derived(translator(lang));
	const meta = $derived(PAGES[route]);
	const title = $derived(meta ? t(meta.title) : '');
	const description = $derived(meta ? t(meta.description) : '');
	const canonical = $derived(absolute(route, lang));
</script>

<svelte:head>
	{#if meta}
		<title>{title}</title>
		<meta name="description" content={description} />
		<link rel="canonical" href={canonical} />
		{#each CODES as code (code)}
			<link rel="alternate" hreflang={code} href={absolute(route, code)} />
		{/each}
		<link rel="alternate" hreflang="x-default" href={absolute(route, DEFAULT_LANG)} />
		<meta property="og:site_name" content="Duck Nap Games" />
		<meta property="og:locale" content={language(lang).ogLocale} />
		<meta property="og:title" content={title} />
		<meta property="og:description" content={description} />
		<meta property="og:url" content={canonical} />
	{/if}
</svelte:head>
