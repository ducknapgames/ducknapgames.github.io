<script lang="ts">
	// Temporary body for each route until its real content is ported (step 3).
	import { page } from '$app/state';
	import { splitPath } from '#lib/i18n/languages.ts';
	import { translator } from '#lib/i18n/catalog.ts';
	import { PAGES } from './pages.ts';

	const current = $derived(splitPath(page.url.pathname));
	const t = $derived(translator(current.lang));
	const heading = $derived.by(() => {
		const h = PAGES[current.route]?.heading ?? '';
		return /^s\d{3}$/.test(h) ? t(h) : h;
	});
</script>

<h1>{heading}</h1>
<p data-placeholder>{t(PAGES[current.route]?.description ?? 's001')}</p>
