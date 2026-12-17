<script lang="ts">
	// Ported from the former i18n/templates/games/fox-on-ice/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="wrap game-page-main"><nav class="breadcrumbs" aria-label={t('s113')}><a href={href('/')}>Duck Nap Games</a><span aria-hidden="true">{' / '}</span><span aria-current="page">Fox on Ice</span></nav><article class="featured-game fox-showcase" id="fox-on-ice" aria-labelledby="fox-title">
            <div class="game-content">
              <div class="game-heading"><img class="game-icon" src="/assets/studio/fox-on-ice-icon.png" alt="" width="180" height="180" loading="eager"><span class="game-category">{t('s054')}<br><span class="game-status status-demo">{t('s055')}</span></span></div>
              <h1 id="fox-title">Fox on Ice</h1>
              <p class="game-pitch">{t('s056')}</p>
              <p class="game-description">{t('s057')}</p>
              <ul class="game-facts" aria-label={t('s058')}><li><strong>50</strong>{t('s059')}</li><li><strong>10</strong>{t('s060')}</li><li><strong>{t('s061')}</strong>{t('s062')}</li></ul>
              <a class="button button-gold" href="https://fox-on-ice.ducknap.games/" target="_blank" rel="noopener noreferrer">{t('s063')} <span aria-hidden="true">↗</span></a>
              <div class="game-legal"><a href={href('/support/#fox-on-ice')}>{t('s048')}</a><a href="https://discord.gg/hSvPDagmDz" target="_blank" rel="noopener noreferrer">{t('s064')} <span aria-hidden="true">↗</span></a><a href={href('/#community-title')}>{t('s065')}</a></div>
            </div>
            <div class="game-art-scene character-scene"><span class="art-feather" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><use href="/assets/studio/feather-symbol.svg?v=curve-9#feather"></use></svg></span><img class="showcase-character fox-character" src="/assets/studio/fox-on-ice.webp" alt={t('s066')} width="640" height="640" loading="eager"><span class="scene-note">{t('s067')}<br>{t('s068')}</span></div>
          </article><section class="game-details" aria-label={t('s114')}><h2>{t('s122')}</h2><p>{t('s106')}</p><p><strong>{t('s116')}</strong> {t('s123')}</p><h2>{t('s119')}</h2><ul><li><a href={href('/games/whose-stuff/')}>Whose Stuff? Character Quiz</a></li><li><a href={href('/games/farm-pals-forever/')}>Farm Pals Forever</a></li></ul><p><a href={href('/support/#fox-on-ice')}>{t('s120')}</a></p></section></main>
