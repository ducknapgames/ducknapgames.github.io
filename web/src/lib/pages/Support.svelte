<script lang="ts">
	// Support, plus the studio, community and contact sections that used to sit
	// on the homepage (moved here with the portal redesign). Text uses catalog
	// keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { t, href } = current();
	const socials = [
		{ href: 'https://www.instagram.com/ducknapgames/', icon: 'instagram', name: 'Instagram' },
		{ href: 'https://www.tiktok.com/@ducknapgames', icon: 'tiktok', name: 'TikTok' },
		{ href: 'https://www.youtube.com/@ducknapgames', icon: 'youtube', name: 'YouTube' },
		{ href: 'https://x.com/ducknapgames', icon: 'x', name: 'X / Twitter' },
		{ href: 'https://discord.gg/hSvPDagmDz', icon: 'discord', name: 'Discord' }
	];
</script>

<main id="main" class="site-main document"><p class="eyebrow">{t('s139')}</p><h1>{t('s140')}</h1><p class="lead">{t('s141')}</p><section class="contact-box"><h2>{t('s142')}</h2><p><a href="mailto:ducknapgames@gmail.com">ducknapgames@gmail.com</a></p><p>{t('s143')}</p><p>{t('s144')}</p></section><h2 id="fox-on-ice">Fox on Ice</h2><p>{t('s145')}</p><p><a href="mailto:ducknapgames@gmail.com?subject=Fox%20on%20Ice%20support">{t('s146')}</a> · <a href="https://fox-on-ice.ducknap.games/" target="_blank" rel="noopener noreferrer">{t('s147')}</a></p><h2 id="farm-pals-forever">Farm Pals Forever</h2><p><a href="mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever%20support">{t('s148')}</a></p><p><a href={href('/games/farm-pals-forever/privacy/')}>{t('s046')}</a> · <a href={href('/games/farm-pals-forever/privacy/#deletion')}>{t('s149')}</a></p><h2 id="whose-stuff">Whose Stuff? Character Quiz</h2><p><a href="mailto:ducknapgames@gmail.com?subject=Whose%20Stuff%20support">{t('s150')}</a></p><p><a href={href('/games/whose-stuff/privacy/')}>{t('s046')}</a> · <a href={href('/games/whose-stuff/delete-data/')}>{t('s136')}</a></p><h2>{t('s151')}</h2><p>{t('s152')}</p>

	<section id="studio" class="support-extra" aria-labelledby="studio-title">
		<p class="eyebrow">{t('s080')}</p>
		<h2 id="studio-title">{t('s081')}<br />{t('s082')}</h2>
		<p class="lead">{t('s083')}</p>
		<p>{t('s084')}</p>
		<p>{t('s085')}</p>
		<h3>{t('s086')}</h3>
		<p>{t('s087')}</p>
		<h3>{t('s088')}</h3>
		<p>{t('s089')}</p>
	</section>

	<section id="community" class="support-extra" aria-labelledby="community-title">
		<p class="eyebrow">{t('s090')}</p>
		<h2 id="community-title">{t('s091')}</h2>
		<p>{t('s092')}</p>
		<ul class="social-list">
			{#each socials as s (s.icon)}<li><a href={s.href} target="_blank" rel="noopener noreferrer"><img src="/assets/studio/{s.icon}.svg" alt="" width="22" height="22" />{s.name}<span aria-hidden="true">{' ↗'}</span></a></li>{/each}
		</ul>
	</section>

	<section id="contact" class="support-extra" aria-labelledby="contact-title">
		<p class="eyebrow">{t('s093')}</p>
		<h2 id="contact-title">{t('s094')}<br />{t('s095')} {t('s096')}</h2>
		<p>{t('s097')}<br />{t('s098')}</p>
		<p><a href="mailto:ducknapgames@gmail.com?subject=Let%27s%20talk%20games">ducknapgames@gmail.com</a></p>
	</section>
</main>
