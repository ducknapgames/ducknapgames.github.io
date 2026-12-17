<script lang="ts">
	// Plain links to the same page in every language. The styled picker dialog
	// comes with the shared layout in step 3; this list stays as the no-JS fallback.
	import { LANGUAGES, localized } from '#lib/i18n/languages.ts';
	import { translator } from '#lib/i18n/catalog.ts';

	let { lang, route }: { lang: string; route: string } = $props();
	const t = $derived(translator(lang));
</script>

<nav class="language-fallback" aria-label={t('All languages')}>
	{#each LANGUAGES as l, i (l.code)}
		{#if i > 0}{' · '}{/if}
		<a
			href={localized(route, l.code)}
			lang={l.code}
			hreflang={l.code}
			aria-current={l.code === lang ? 'true' : undefined}>{l.native}</a
		>
	{/each}
</nav>
