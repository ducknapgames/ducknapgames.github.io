<script lang="ts">
	// Ported from the former i18n/templates/index.html. Text uses catalog keys from i18n/source.json.
	import { current } from '../i18n/current.ts';

	const { lang, route, t, href } = current();
</script>

<main id="main">
      <section class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow">
            <svg class="feather-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 12.2a6 6 0 0 0-8.4-8.4L3 12.5V21h8.5Z"/><path d="m16 8-14 14M9 15V9"/></svg> {t('s014')}
          </p>
          <h1 id="hero-title">
            {t('s015')}<br />{t('s016')}
            <span class="love"
              >{t('s017')}<svg viewBox="0 0 280 22" aria-hidden="true">
                <path d="M4 16C71 1 183 2 274 9" /></svg
            ></span>
          </h1>
          <p class="hero-description">
            {t('s018')}
          </p>
          <div class="hero-actions">
            <a class="button button-dark" href="https://play.google.com/store/apps/details?id=com.ducknapgames.whosestuff" target="_blank" rel="noopener noreferrer"><img class="play-mark" src="/assets/studio/google-play-mark.webp" width="24" height="26" alt="">{t('s019')} <span aria-hidden="true">↗</span></a><a class="text-link" href="#games">{t('s020')} <span aria-hidden="true">↓</span></a
            >
          </div>
        </div>
        <div
          class="clue-world"
          aria-label={t('s021')}
        >
          <div class="clue-brand-row"><div class="floating-icon">
            <img
              src="/assets/studio/whose-stuff-icon.webp"
              alt={t('s022')}
              width="114"
              height="114"
            /><span><strong>Whose Stuff?</strong><br>{t('s023')}</span>
          </div><span class="play-sticker" aria-hidden="true">{t('s024')}</span></div>
          <div class="back-card back-card-one" aria-hidden="true"></div><div class="back-card back-card-two" aria-hidden="true"></div>
          <div class="clue-card">
            <div class="clue-top">
              <span>{t('s025')}</span><span id="clue-count">01 / 03</span>
            </div>
            <div class="clue-art">
              <img
                id="clue-image"
                fetchpriority="high"
                src="/assets/studio/mario.webp"
                width="380"
                height="330"
                alt={t('s026')}
              />
            </div>
            <p class="clue-question">{t('s027')}</p>
            <div
              class="answer-options"
              id="answer-options"
              aria-label={t('s028')}
            >
              <button type="button" data-answer="Thor">{t('s308')}</button
              ><button type="button" data-answer="Mario">{t('s309')}</button
              ><button type="button" data-answer="Luigi">{t('s310')}</button>
            </div>
            <div class="clue-result"><p
              class="clue-feedback"
              id="clue-feedback"
              role="status"
              aria-live="polite"
            >
              {t('s029')}
            </p>
            <button class="next-clue" id="next-clue" type="button" hidden>
              {t('s030')} <span aria-hidden="true">→</span></button
            ></div><noscript
              ><p class="no-script">
                {t('s031')}
              </p></noscript
            >
          </div>
          <div class="world-caption">
            {t('s032')}
          </div>
        </div>
      </section>

      <section
        class="games-section wrap"
        id="games"
        aria-labelledby="games-title"
      >
        <div class="section-heading">
          <div>
            <p class="eyebrow">{t('s033')}</p>
            <h2 id="games-title">{t('s034')}</h2>
          </div>
          <p>
            {t('s035')}
          </p>
        </div>
        <article class="featured-game" aria-labelledby="whose-title">
          <div class="game-content">
            <div class="game-heading">
              <img
                class="game-icon"
                src="/assets/studio/whose-stuff-icon.webp"
                alt=""
                width="80"
                height="80"
                loading="lazy"
              /><span class="game-category"
                >{t('s036')}<br /><span class="game-status status-live">{t('s037')}</span></span
              >
            </div>
            <h3 id="whose-title">Whose Stuff?</h3>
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
            <div class="game-legal"><a href={href('/games/whose-stuff/')}>{t('s045')}</a>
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
              loading="lazy"
            />
            <div class="phone">
              <div class="phone-speaker" aria-hidden="true"></div>
              <img
                src="/assets/studio/gameplay.webp"
                alt={t('s050')}
                width="540"
                height="959"
                loading="lazy"
              />
            </div>
            <img
              class="scene-item santa"
              src="/assets/studio/santa.webp"
              alt={t('s051')}
              width="280"
              height="240"
              loading="lazy"
            /><span class="scene-note"
              >{t('s052')}<br />{t('s053')}</span
            >
          </div>
        </article>
        <div class="game-lineup">
          <article class="featured-game fox-showcase" id="fox-on-ice" aria-labelledby="fox-title">
            <div class="game-content">
              <div class="game-heading"><img class="game-icon" src="/assets/studio/fox-on-ice-icon.png" alt="" width="180" height="180" loading="lazy"><span class="game-category">{t('s054')}<br><span class="game-status status-demo">{t('s055')}</span></span></div>
              <h3 id="fox-title">Fox on Ice</h3>
              <p class="game-pitch">{t('s056')}</p>
              <p class="game-description">{t('s057')}</p>
              <ul class="game-facts" aria-label={t('s058')}><li><strong>50</strong>{t('s059')}</li><li><strong>10</strong>{t('s060')}</li><li><strong>{t('s061')}</strong>{t('s062')}</li></ul>
              <a class="button button-gold" href="https://fox-on-ice.ducknap.games/" target="_blank" rel="noopener noreferrer">{t('s063')} <span aria-hidden="true">↗</span></a>
              <div class="game-legal"><a href={href('/games/fox-on-ice/')}>{t('s045')}</a><a href={href('/support/#fox-on-ice')}>{t('s048')}</a><a href="https://discord.gg/hSvPDagmDz" target="_blank" rel="noopener noreferrer">{t('s064')} <span aria-hidden="true">↗</span></a><a href="#community-title">{t('s065')}</a></div>
            </div>
            <div class="game-art-scene character-scene"><span class="art-feather" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><use href="/assets/studio/feather-symbol.svg?v=curve-9#feather"></use></svg></span><img class="showcase-character fox-character" src="/assets/studio/fox-on-ice.webp" alt={t('s066')} width="640" height="640" loading="lazy"><span class="scene-note">{t('s067')}<br>{t('s068')}</span></div>
          </article>
          <article class="featured-game farm-showcase" id="farm-pals-forever" aria-labelledby="farm-title">
            <div class="game-content">
              <div class="game-heading"><img class="game-icon" src="/assets/studio/farm-pals-icon.webp" alt="" width="512" height="512" loading="lazy"><span class="game-category">{t('s069')}<br><span class="game-status status-soon">{t('s070')}</span></span></div>
              <h3 id="farm-title">Farm Pals Forever</h3>
              <p class="game-pitch">{t('s071')}</p>
              <p class="game-description">{t('s072')}</p>
              <ul class="game-facts" aria-label={t('s073')}><li><strong>100</strong>{t('s074')}</li><li><strong>20</strong>{t('s075')}</li></ul>
              <a class="button button-gold" href="mailto:ducknapgames@gmail.com?subject=Farm%20Pals%20Forever">{t('s076')} <span aria-hidden="true">↗</span></a>
              <div class="game-legal"><a href={href('/games/farm-pals-forever/')}>{t('s045')}</a><a href={href('/games/farm-pals-forever/privacy/')}>{t('s046')}</a><a href={href('/support/#farm-pals-forever')}>{t('s048')}</a></div>
            </div>
            <div class="game-art-scene character-scene"><span class="art-feather" aria-hidden="true"><svg viewBox="0 0 64 64" fill="currentColor"><use href="/assets/studio/feather-symbol.svg?v=curve-9#feather"></use></svg></span><img class="showcase-character farm-character" src="/assets/studio/farm-pals-icon.webp" alt={t('s077')} width="512" height="512" loading="lazy"><span class="scene-note">{t('s078')}<br>{t('s079')}</span></div>
          </article>
        </div>
      </section>

      <section
        class="studio-section wrap"
        id="studio"
        aria-labelledby="studio-title"
      >
        <div class="studio-heading">
          <p class="eyebrow">{t('s080')}</p>
          <h2 id="studio-title">{t('s081')}<br />{t('s082')}</h2>
          <div class="studio-signature">
            <svg
              class="brand-mark"
              width="58"
              height="40"
              viewBox="0 0 285 185"
              aria-hidden="true"
            >
              <use href="/assets/studio/duck-symbol.svg#duck"></use></svg
            ><span>{t('s083')}</span>
          </div>
        </div>
        <div class="studio-copy">
          <p class="studio-lead">
            {t('s084')}
          </p>
          <p>
            {t('s085')}
          </p>
          <div class="studio-principles">
            <div>
              <h3>{t('s086')}</h3>
              <p>{t('s087')}</p>
            </div>
            <div>
              <h3>{t('s088')}</h3>
              <p>{t('s089')}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="community-section" aria-labelledby="community-title">
        <div class="wrap community-inner">
          <div>
            <p class="eyebrow">{t('s090')}</p>
            <h2 id="community-title">{t('s091')}</h2>
            <p>{t('s092')}</p>
          </div>
          <div class="social-links">
            <a
              href="https://www.instagram.com/ducknapgames/"
              target="_blank"
              rel="noopener noreferrer"
              ><img
                src="/assets/studio/instagram.svg"
                alt=""
                width="25"
                height="25"
              />Instagram<span aria-hidden="true">↗</span></a
            ><a
              href="https://www.tiktok.com/@ducknapgames"
              target="_blank"
              rel="noopener noreferrer"
              ><img
                src="/assets/studio/tiktok.svg"
                alt=""
                width="25"
                height="25"
              />TikTok<span aria-hidden="true">↗</span></a
            ><a
              href="https://www.youtube.com/@ducknapgames"
              target="_blank"
              rel="noopener noreferrer"
              ><img
                src="/assets/studio/youtube.svg"
                alt=""
                width="25"
                height="25"
              />YouTube<span aria-hidden="true">↗</span></a
            ><a
              href="https://x.com/ducknapgames"
              target="_blank"
              rel="noopener noreferrer"
              ><img src="/assets/studio/x.svg" alt="" width="25" height="25" />X
              / Twitter<span aria-hidden="true">↗</span></a
            ><a
              href="https://discord.gg/hSvPDagmDz"
              target="_blank"
              rel="noopener noreferrer"
              ><img
                src="/assets/studio/discord.svg"
                alt=""
                width="25"
                height="25"
              />Discord<span aria-hidden="true">↗</span></a
            >
          </div>
        </div>
      </section>

      <section
        class="contact-section wrap"
        id="contact"
        aria-labelledby="contact-title"
      >
        <p class="eyebrow">{t('s093')}</p>
        <div class="contact-layout">
          <h2 id="contact-title">
            {t('s094')}<br />{t('s095')} <span>{t('s096')}</span>
          </h2>
          <div>
            <p>
              {t('s097')}<br />{t('s098')}
            </p>
            <a
              class="contact-email"
              href="mailto:ducknapgames@gmail.com?subject=Let%27s%20talk%20games"
              >ducknapgames@gmail.com <span aria-hidden="true">↗</span></a
            ><a class="support-link" href={href('/support/')}
              >{t('s099')}
              <span aria-hidden="true">→</span></a
            >
          </div>
        </div>
      </section>
    </main>
