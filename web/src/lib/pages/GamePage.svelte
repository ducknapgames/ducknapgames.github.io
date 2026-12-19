<script lang="ts">
	// One game page for every game (design A): artwork and the game's story on
	// the left, a sticky panel with the call to action and facts on the right,
	// then the studio's other games. Data: src/lib/site/games.ts.
	import { current } from '../i18n/current.ts';
	import { AVAILABILITY_LABEL, GAMES, type Game } from '../site/games.ts';

	let { game }: { game: Game } = $props();
	const { t, href } = current();
	const label = (key: string) => (/^s\d{3}$/.test(key) ? t(key) : key);
	const others = $derived(GAMES.filter((g) => g.slug !== game.slug));
	const artKind = $derived(game.artFill ? 'is-fill' : game.art === game.icon ? 'is-icon' : game.artHeight > game.artWidth ? 'is-screenshot' : '');
	const external = (e?: boolean) => (e ? { target: '_blank', rel: 'noopener noreferrer' } : {});
</script>

<main id="main" class="portal-main">
	<nav class="crumbs" aria-label={t('s113')}><a href={href('/')}>Duck Nap Games</a><span aria-hidden="true">{' / '}</span><span aria-current="page">{game.name}</span></nav>

	<div class="game-layout">
		<div class="game-art-panel {artKind}" style="background: {game.tint}">
			<img src={game.art} alt={t(game.artAlt)} width={game.artWidth} height={game.artHeight} loading="eager" fetchpriority="high" />
		</div>
		<section class="game-about" aria-labelledby="about-title">
				<h2 id="about-title">{t(game.about.heading)}</h2>
				<p class="about-pitch">{t(game.pitch)}</p>
				<p>{t(game.description)}</p>
				<p>{t(game.about.text)}</p>
				<p><strong>{t('s116')}</strong> {t(game.about.availability)}</p>
				{#if game.about.extra}<p>{t(game.about.extra)}</p>{/if}
				{#each game.sections ?? [] as s (s.heading)}
					<h2>{t(s.heading)}</h2>
					<ul class="about-list">{#each s.items as item (item)}<li>{t(item)}</li>{/each}</ul>
				{/each}
				{#if game.screenshots}
					<h2>{t(game.screenshots.heading)}</h2>
					<div class="screenshots" class:is-portrait={(game.screenshots.images[0].height ?? 540) > (game.screenshots.images[0].width ?? 960)}>{#each game.screenshots.images as s (s.src)}<img src={s.src} alt={t(s.alt)} width={s.width ?? 960} height={s.height ?? 540} loading="lazy" />{/each}</div>
				{/if}
		</section>

		<aside class="game-panel" aria-label={t('s114')}>
			<div class="game-panel-head">
				<img src={game.icon} alt="" width="64" height="64" />
				<div>
					<h1>{game.name}</h1>
					<span class="game-panel-studio">Duck Nap Games</span>
				</div>
			</div>
			<span class="tag tag-{game.availability}" style="align-self: flex-start">{label(AVAILABILITY_LABEL[game.availability])}</span>
			<a class="btn btn-primary" href={game.cta.href} {...external(game.cta.external)}>{t(game.cta.label)}{#if game.cta.external}<span aria-hidden="true">{' ↗'}</span>{/if}</a>
			<dl class="game-facts-list">
				<div><dt>{t('s364')}</dt><dd>{t(game.genre)}</dd></div>
				{#if game.platform}<div><dt>{t('s365')}</dt><dd>{t(game.platform)}</dd></div>{/if}
			</dl>
			<ul class="fact-list">{#each game.facts as f (f.label)}<li><strong>{f.valueIsKey ? t(f.value) : f.value}</strong> {t(f.label)}</li>{/each}</ul>
			<div class="panel-links">
				{#each game.links as l (l.href)}<a href={href(l.href)} {...external(l.external)}>{t(l.label)}{#if l.external}<span aria-hidden="true">{' ↗'}</span>{/if}</a>{/each}
			</div>
		</aside>

		<section class="more-games" aria-labelledby="more-title">
			<h2 id="more-title">{t('s119')}</h2>
			<ul class="more-grid">
				{#each others as g (g.slug)}
					<li>
						<a class="more-card" href={href(`/games/${g.slug}/`)}>
							<img src={g.icon} alt="" width="72" height="72" loading="lazy" />
							<span><strong>{g.name}</strong><span>{t(g.genre)} · {label(AVAILABILITY_LABEL[g.availability])}</span></span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	</div>
</main>
