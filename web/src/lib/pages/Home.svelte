<script lang="ts">
	// Portal homepage (design A): one featured game, then every game in a
	// filterable grid. Filtering is progressive: /assets/portal.js shows the
	// chips and hides cards; without JavaScript all games stay listed.
	import { current } from '../i18n/current.ts';
	import { AVAILABILITY_LABEL, FEATURED, FILTERS, GAMES, gameBySlug, type Game } from '../site/games.ts';

	const { t, href } = current();
	const featured = gameBySlug(FEATURED)!;
	const label = (key: string) => (/^s\d{3}$/.test(key) ? t(key) : key);
	const fact = (f: Game['facts'][number]) => `${f.valueIsKey ? t(f.value) : f.value} ${t(f.label)}`;
	const factText = (g: Game) => g.facts.map(fact).join(' · ');
	const filterIds = (g: Game) => FILTERS.filter((f) => f.id !== 'all' && f.match(g)).map((f) => f.id).join(' ');
</script>

<main id="main" class="portal-main">
	<!-- Same line break and spacing as the previous hero, which the translations were written for. -->
	<h1 class="portal-title">{t('s015')}<br />{t('s016')} {t('s017')}</h1>

	<article class="featured" style="background: {featured.tint}" aria-labelledby="featured-title">
		<div class="featured-copy">
			<div class="featured-tags">
				<span class="tag tag-{featured.availability}">{label(AVAILABILITY_LABEL[featured.availability])}</span>
				<span class="tag tag-plain">{t('s352')}</span>
			</div>
			<h2 id="featured-title">{featured.name}</h2>
			<p class="featured-text">{t(featured.description)}</p>
			<p class="featured-facts">{t(featured.genre)} · {factText(featured)}</p>
			<div class="featured-actions">
				<a class="btn btn-primary" href={featured.cta.href} target={featured.cta.external ? '_blank' : undefined} rel={featured.cta.external ? 'noopener noreferrer' : undefined}
					><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>{t(featured.cta.label)}</a
				>
				<a class="btn btn-ghost" href={href(`/games/${featured.slug}/`)}>{t('s353')}</a>
			</div>
		</div>
		<div class="featured-art" class:is-fill={featured.artFill}>
			<img src={featured.art} alt={t(featured.artAlt)} width={featured.artWidth} height={featured.artHeight} loading="eager" fetchpriority="high" />
		</div>
	</article>

	<section id="games" aria-labelledby="games-title" class="games">
		<div class="games-head">
			<h2 id="games-title">{t('s354')}</h2>
			<div class="filters" role="group" aria-label={t('s362')} hidden>
				{#each FILTERS as f (f.id)}
					<button type="button" class="filter" data-filter={f.id} aria-pressed={f.id === 'all' ? 'true' : 'false'}>{t(f.label)}</button>
				{/each}
			</div>
		</div>
		<ul class="portal-grid">
			{#each GAMES as g (g.slug)}
				<li data-filters={filterIds(g)}>
					<a class="portal-card" href={href(`/games/${g.slug}/`)}>
						<span class="portal-card-art" style="background: {g.tint}">
							<img src={g.icon} alt="" width="180" height="180" loading="lazy" />
							<span class="tag tag-{g.availability}">{label(AVAILABILITY_LABEL[g.availability])}</span>
						</span>
						<span class="portal-card-title"><strong>{g.name}</strong>{#if g.platform}<span>{t(g.platform)}</span>{/if}</span>
						<span class="chips"><span class="chip">{t(g.genre)}</span><span class="chip">{fact(g.facts[0])}</span></span>
					</a>
				</li>
			{/each}
		</ul>
		<p class="games-empty" hidden>{t('s363')}</p>
	</section>
</main>
