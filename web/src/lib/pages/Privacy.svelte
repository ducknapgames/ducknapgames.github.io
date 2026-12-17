<script lang="ts">
	// Ported from the former i18n/templates/privacy/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="site-main"><p class="eyebrow">{t('s129')}</p><h1>{t('s130')}</h1><p class="lead">{t('s350')}</p><section class="support-panel" aria-labelledby="website-privacy-title"><div><h2 id="website-privacy-title">{t('s316')}</h2><p>{t('s318')}</p></div><a href={href('/privacy/website/')}>{t('s349')}</a></section><div class="game-grid" style="margin-top:40px"><article class="game-card"><p class="game-kind">{t('s110')}</p><h2>Farm Pals Forever</h2><p>{t('s132')}</p><div class="card-links"><a href={href('/games/farm-pals-forever/privacy/')}>{t('s133')}</a><a href={href('/games/farm-pals-forever/privacy/#deletion')}>{t('s134')}</a></div></article><article class="game-card quiz"><p class="game-kind">{t('s104')}</p><h2>Whose Stuff?</h2><p>{t('s135')}</p><div class="card-links"><a href={href('/games/whose-stuff/privacy/')}>{t('s133')}</a><a href={href('/games/whose-stuff/delete-data/')}>{t('s136')}</a></div></article></div>{#if lang !== 'en'}<p class="original-policy"><a href={route} lang="en">{t('Read the English original')}</a></p>{/if}</main>
