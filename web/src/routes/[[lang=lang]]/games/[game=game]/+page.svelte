<script lang="ts">
	// Every game landing page uses the same template; its content comes from games.ts.
	import { page } from '$app/state';
	import GamePage from '#lib/pages/GamePage.svelte';
	import { gameBySlug } from '#lib/site/games.ts';

	const game = gameBySlug(page.params.game ?? '')!;
</script>

<GamePage {game} />
