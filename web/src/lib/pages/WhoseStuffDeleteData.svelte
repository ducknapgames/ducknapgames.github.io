<script lang="ts">
	// Ported from the former i18n/templates/games/whose-stuff/delete-data/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="site-main document"><h1>{t('s136')}</h1>
<p><strong>Whose Stuff? Character Quiz</strong><br>{t('s200')}</p>
<section class="request" aria-labelledby="request">
<h2 id="request" style="margin-top:0">{t('s201')}</h2>
<ol>
<li>{t('s202')} <a href="mailto:ducknapgames@gmail.com?subject=Whose%20Stuff%20-%20Data%20deletion%20request">ducknapgames@gmail.com</a> {t('s203')} <strong>{t('s204')}</strong>.</li>
<li>{t('s205')}</li>
<li>{t('s206')}</li>
</ol>
<p>{t('s207')}</p>
</section>
<h2>{t('s208')}</h2>
<p>{t('s209')}</p>
<h2>{t('s210')}</h2>
<p>{t('s211')}</p>
<h2>{t('s212')}</h2>
<p>{t('s213')}</p>
<h2>{t('s214')}</h2>
<p>{t('s215')} <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">{t('s216')}</a>{t('s217')}</p>
<p>{t('s218')} <a href="https://policies.google.com/privacy">{t('s165')}</a>{t('s219')} <a href="https://support.google.com/policies/answer/9581826">{t('s220')}</a> {t('s221')}</p>
<p>{t('s222')}</p>
<p><a href={href('/games/whose-stuff/privacy/')}>{t('s223')}</a></p>
{#if lang !== 'en'}<p class="original-policy"><a href={route} lang="en">{t('Read the English original')}</a></p>{/if}</main>
