<script lang="ts">
	// Ported from the former i18n/templates/games/whose-stuff/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main" class="wrap game-page-main"><nav class="breadcrumbs" aria-label={t('s113')}><a href={href('/')}>Duck Nap Games</a><span aria-hidden="true">{' / '}</span><span aria-current="page">Whose Stuff? Character Quiz</span></nav><article class="featured-game" aria-labelledby="whose-title">
          <div class="game-content">
            <div class="game-heading">
              <img
                class="game-icon"
                src="/assets/studio/whose-stuff-icon.webp"
                alt=""
                width="80"
                height="80"
                loading="eager"
              /><span class="game-category"
                >{t('s036')}<br /><span class="game-status status-live">{t('s037')}</span></span
              >
            </div>
            <h1 id="whose-title">Whose Stuff? Character Quiz</h1>
            <p class="game-pitch">{t('s038')}</p>
            <p class="game-description">
              {t('s039')}
            </p>
            <ul class="game-facts">
              <li><strong>100</strong>{t('s040')}</li>
              <li><strong>16</strong>{t('s041')}</li>
              <li><strong>{t('s042')}</strong>{t('s043')}</li>
            </ul>
            <a
              class="button button-gold button-store"
              href="https://play.google.com/store/apps/details?id=com.ducknapgames.whosestuff"
              target="_blank"
              rel="noopener noreferrer"
              ><img
                class="play-mark"
                src="/assets/studio/google-play-mark.webp"
                width="24"
                height="26"
                alt=""
              />{t('s044')} <span aria-hidden="true">↗</span></a
            >
            <div class="game-legal">
              <a href={href('/games/whose-stuff/privacy/')}>{t('s046')}</a
              ><a href={href('/games/whose-stuff/delete-data/')}>{t('s047')}</a
              ><a href={href('/support/#whose-stuff')}>{t('s048')}</a>
            </div>
          </div>
          <div class="game-art-scene">
            <span class="art-feather" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><use href="/assets/studio/feather-symbol.svg?v=curve-9#feather"></use></svg></span><img
              class="scene-item cap-wrench"
              src="/assets/studio/mario.webp"
              alt={t('s049')}
              width="270"
              height="270"
              loading="eager"
            />
            <div class="phone">
              <div class="phone-speaker" aria-hidden="true"></div>
              <img
                src="/assets/studio/gameplay.webp"
                alt={t('s050')}
                width="540"
                height="959"
                loading="eager"
              />
            </div>
            <img
              class="scene-item santa"
              src="/assets/studio/santa.webp"
              alt={t('s051')}
              width="280"
              height="240"
              loading="eager"
            /><span class="scene-note"
              >{t('s052')}<br />{t('s053')}</span
            >
          </div>
        </article><section class="game-details" aria-label={t('s114')}><h2>{t('s115')}</h2><p>{t('s103')}</p><p><strong>{t('s116')}</strong> {t('s117')}</p><p>{t('s118')}</p><h2>{t('s119')}</h2><ul><li><a href={href('/games/fox-on-ice/')}>Fox on Ice</a></li><li><a href={href('/games/farm-pals-forever/')}>Farm Pals Forever</a></li></ul><p><a href={href('/support/#whose-stuff')}>{t('s120')}</a></p></section></main>
