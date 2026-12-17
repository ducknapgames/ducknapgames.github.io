<script lang="ts">
	// Ported from the former i18n/templates/games/farm-pals-forever/privacy/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="site-main document"><h1>{t('s165')}</h1>
<p><strong>Farm Pals Forever</strong><br>{t('s226')} <code>{t('s227')}</code></p>
<p class="date">{t('s228')}</p><p class="date">{t('s319')}</p>
<div class="summary"><strong>{t('s229')}</strong><p>{t('s230')}</p></div>
<nav class="policy-nav" aria-label={t('s231')}><a href="#local-data">{t('s232')}</a><a href="#purchases">{t('s233')}</a><a href="#deletion">{t('s234')}</a><a href="#contact">{t('s235')}</a></nav>
<h2>{t('s157')}</h2>
<p>{t('s236')}</p>
<h2 id="local-data">{t('s237')}</h2>
<p>{t('s238')}</p>
<p>{t('s239')}</p>
<p>{t('s240')}</p>
<h2>{t('s241')}</h2>
<p>{t('s242')}</p>
<h2 id="purchases">{t('s243')}</h2>
<p>{t('s244')} <a href="https://policies.google.com/privacy">{t('s165')}</a>{t('s245')}</p>
<p>{t('s246')}</p>
<p>{t('s247')}</p>
<p>{t('s248')}</p>
<h2>{t('s249')}</h2>
<p>{t('s250')}</p>
<h2>{t('s251')}</h2>
<p>{t('s252')}</p>
<p>{t('s253')}</p>
<p>{t('s254')}</p>
<h2 id="deletion">{t('s234')}</h2>
<p>{t('s255')} <strong>{t('s256')}</strong> {t('s257')}</p>
<p>{t('s258')}</p>
<h2>{t('s259')}</h2>
<p>{t('s260')}</p>
<h2>{t('s261')}</h2>
<p>{t('s262')}</p>
<h2>{t('s263')}</h2>
<p>{t('s348')}</p><p><a href={href('/privacy/website/')}>{t('s349')}</a></p>
<h2>{t('s269')}</h2>
<p>{t('s270')}</p>
<h2 id="contact">{t('s271')}</h2>
<p>{t('s202')} <a href="mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever%20privacy">ducknapgames@gmail.com</a> {t('s272')}</p>

{#if lang !== 'en'}<p class="original-policy"><a href={route} lang="en">{t('Read the English original')}</a></p>{/if}</main>
