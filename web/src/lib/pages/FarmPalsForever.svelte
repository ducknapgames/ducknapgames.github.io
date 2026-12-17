<script lang="ts">
	// Ported from the former i18n/templates/games/farm-pals-forever/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="wrap game-page-main"><nav class="breadcrumbs" aria-label={t('s113')}><a href={href('/')}>Duck Nap Games</a><span aria-hidden="true">{' / '}</span><span aria-current="page">Farm Pals Forever</span></nav><article class="featured-game farm-showcase" id="farm-pals-forever" aria-labelledby="farm-title">
            <div class="game-content">
              <div class="game-heading"><img class="game-icon" src="/assets/studio/farm-pals-icon.webp" alt="" width="512" height="512" loading="eager"><span class="game-category">{t('s069')}<br><span class="game-status status-soon">{t('s070')}</span></span></div>
              <h1 id="farm-title">Farm Pals Forever</h1>
              <p class="game-pitch">{t('s071')}</p>
              <p class="game-description">{t('s072')}</p>
              <ul class="game-facts" aria-label={t('s073')}><li><strong>100</strong>{t('s074')}</li><li><strong>20</strong>{t('s075')}</li></ul>
              <a class="button button-gold" href="mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever">{t('s076')} <span aria-hidden="true">↗</span></a>
              <div class="game-legal"><a href={href('/games/farm-pals-forever/privacy/')}>{t('s046')}</a><a href={href('/support/#farm-pals-forever')}>{t('s048')}</a></div>
            </div>
            <div class="game-art-scene character-scene"><span class="art-feather" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><use href="/assets/studio/feather-symbol.svg?v=curve-9#feather"></use></svg></span><img class="showcase-character farm-character" src="/assets/studio/farm-pals-icon.webp" alt={t('s077')} width="512" height="512" loading="eager"><span class="scene-note">{t('s078')}<br>{t('s079')}</span></div>
          </article><section class="game-details" aria-label={t('s114')}><h2>{t('s125')}</h2><p>{t('s109')}</p><p><strong>{t('s116')}</strong> {t('s126')}</p><h2>{t('s119')}</h2><ul><li><a href={href('/games/whose-stuff/')}>Whose Stuff? Character Quiz</a></li><li><a href={href('/games/fox-on-ice/')}>Fox on Ice</a></li></ul><p><a href={href('/support/#farm-pals-forever')}>{t('s120')}</a></p></section></main>
