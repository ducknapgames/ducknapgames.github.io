<script lang="ts">
	// Ported from the former i18n/templates/support/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="site-main document"><p class="eyebrow">{t('s139')}</p><h1>{t('s140')}</h1><p class="lead">{t('s141')}</p><section class="contact-box"><h2>{t('s142')}</h2><p><a href="mailto:ducknapgames@gmail.com">ducknapgames@gmail.com</a></p><p>{t('s143')}</p><p>{t('s144')}</p></section><h2 id="fox-on-ice">Fox on Ice</h2><p>{t('s145')}</p><p><a href="mailto:ducknapgames@gmail.com?subject=Fox%20on%20Ice%20support">{t('s146')}</a> · <a href="https://fox-on-ice.ducknap.games/" target="_blank" rel="noopener noreferrer">{t('s147')}</a></p><h2 id="farm-pals-forever">Farm Pals Forever</h2><p><a href="mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever%20support">{t('s148')}</a></p><p><a href={href('/games/farm-pals-forever/privacy/')}>{t('s046')}</a> · <a href={href('/games/farm-pals-forever/privacy/#deletion')}>{t('s149')}</a></p><h2 id="whose-stuff">Whose Stuff? Character Quiz</h2><p><a href="mailto:ducknapgames@gmail.com?subject=Whose%20Stuff%20support">{t('s150')}</a></p><p><a href={href('/games/whose-stuff/privacy/')}>{t('s046')}</a> · <a href={href('/games/whose-stuff/delete-data/')}>{t('s136')}</a></p><h2>{t('s151')}</h2><p>{t('s152')}</p></main>
