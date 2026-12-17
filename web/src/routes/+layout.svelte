<script lang="ts">
	import Head from '#lib/site/Head.svelte';
	import Header from '#lib/site/Header.svelte';
	import Footer from '#lib/site/Footer.svelte';
	import LanguageDialog from '#lib/site/LanguageDialog.svelte';

	import { page } from '$app/state';
	import { splitPath } from '#lib/i18n/languages.ts';
	import { PAGES } from '#lib/site/pages.ts';

	let { children } = $props();
	// Only the ten known routes get the site chrome; anything else is an error page.
	const known = splitPath(page.url.pathname).route in PAGES;
</script>

{#if known}
	<Head />
	<Header />
	{@render children()}
	<Footer />
	<LanguageDialog />
{:else}
	{@render children()}
{/if}
