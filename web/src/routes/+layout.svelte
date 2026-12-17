<script lang="ts">
	import { page } from '$app/state';
	import Seo from '#lib/site/Seo.svelte';
	import LanguageLinks from '#lib/site/LanguageLinks.svelte';
	import { splitPath } from '#lib/i18n/languages.ts';

	let { children } = $props();
	const current = $derived(splitPath(page.url.pathname));
</script>

<Seo lang={current.lang} route={current.route} />

<main id="main">
	{@render children()}
</main>

<footer>
	<LanguageLinks lang={current.lang} route={current.route} />
</footer>
