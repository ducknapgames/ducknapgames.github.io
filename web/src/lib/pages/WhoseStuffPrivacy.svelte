<script lang="ts">
	// Ported from the former i18n/templates/games/whose-stuff/privacy/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="site-main document"><h1>{t('s046')}</h1>
<p><strong>Whose Stuff? Character Quiz</strong></p>
<p class="date">{t('s319')}</p>
<h2>{t('s157')}</h2>
<p>{t('s158')} <a href="mailto:ducknapgames@gmail.com">ducknapgames@gmail.com</a>.</p>
<h2>{t('s159')}</h2>
<p>{t('s160')}</p>
<h2>{t('s161')}</h2>
<p>{t('s162')}</p>
<p>{t('s163')}</p>
<p>{t('s164')} <a href="https://policies.google.com/privacy">{t('s165')}</a>{t('s166')} <a href="https://developers.google.com/admob/android/next-gen/privacy/play-data-disclosure">{t('s167')}</a>{t('s168')} <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">{t('s169')}</a>{t('s170')}</p>
<p>{t('s171')}</p>
<h2>{t('s172')}</h2>
<p>{t('s173')}</p>
<h2>{t('s174')}</h2>
<p>{t('s175')}</p>
<h2>{t('s176')}</h2>
<p>{t('s177')}</p>
<p>{t('s178')}</p>
<p>{t('s179')}</p>
<h2>{t('s180')}</h2>
<p>{t('s181')} <a href="https://policies.google.com/privacy/frameworks">{t('s182')}</a>.</p>
<h2>{t('s183')}</h2>
<p><a href={href('/games/whose-stuff/delete-data/')}>{t('s184')}</a>.</p>
<p>{t('s185')}</p>
<p>{t('s186')} <a href="https://uodo.gov.pl/en">{t('s187')}</a>{t('s188')}</p>
<h2>{t('s189')}</h2>
<p>{t('s190')}</p>
<p>{t('s191')}</p>
<p>{t('s192')}</p>
<h2>{t('s193')}</h2>
<p>{t('s348')}</p><p><a href={href('/privacy/website/')}>{t('s349')}</a></p>
<h2>{t('s196')}</h2>
<p>{t('s197')} <a href="mailto:ducknapgames@gmail.com">ducknapgames@gmail.com</a>.</p>
{#if lang !== 'en'}<p class="original-policy"><a href={route} lang="en">{t('Read the English original')}</a></p>{/if}</main>
