<script lang="ts">
	// One route for the three game landing pages. Step 5 (catalog) replaces
	// these three components with a single data-driven game page.
	import { page } from '$app/state';
	import WhoseStuff from '#lib/pages/WhoseStuff.svelte';
	import FoxOnIce from '#lib/pages/FoxOnIce.svelte';
	import FarmPalsForever from '#lib/pages/FarmPalsForever.svelte';

	const pages = { 'whose-stuff': WhoseStuff, 'fox-on-ice': FoxOnIce, 'farm-pals-forever': FarmPalsForever };
	const Game = pages[page.params.game as keyof typeof pages];
</script>

<Game />
