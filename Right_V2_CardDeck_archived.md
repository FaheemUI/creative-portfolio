# Right_V2 — Interactive 3D Parallax Card Deck

Saved for reuse. 3D card stack with cursor tilt, sheen spotlight, discipline previews, click-to-cycle, and switcher tabs.

## HTML (`index.html` inside `.hero__layout`)
```html
          <div class="hero__deck reveal" id="hero-deck" aria-label="Interactive 3D discipline stack">
            <div class="deck-stage" id="deck-stage">
              <!-- Card 1: UI/UX -->
              <div class="deck-card is-front" data-index="0" tabindex="0" role="button" aria-label="Preview UI/UX & Web Design">
                <div class="deck-card__sheen" aria-hidden="true"></div>
                <div class="deck-card__head">
                  <span class="mono-label">01 / UI/UX &amp; Web</span>
                  <span class="deck-card__dot"></span>
                </div>
                <div class="deck-card__preview deck-preview--ui" aria-hidden="true">
                  <div class="ui-bar"><span></span><span></span></div>
                  <div class="ui-grid">
                    <div class="ui-box ui-box--lg"></div>
                    <div class="ui-box"></div>
                    <div class="ui-box"></div>
                  </div>
                </div>
                <div class="deck-card__foot">
                  <strong>Healthcare &amp; Clinic Prototypes</strong>
                  <a href="#work" class="mono-label deck-card__link">View Section &rarr;</a>
                </div>
              </div>
              <!-- Card 2: Branding -->
              <div class="deck-card is-mid" data-index="1" tabindex="0" role="button" aria-label="Preview Graphic Design & Branding">
                <div class="deck-card__sheen" aria-hidden="true"></div>
                <div class="deck-card__head">
                  <span class="mono-label">02 / Graphic &amp; Brand</span>
                  <span class="deck-card__dot"></span>
                </div>
                <div class="deck-card__preview deck-preview--brand" aria-hidden="true">
                  <div class="brand-geo"><span class="geo-circle"></span><span class="geo-square"></span></div>
                </div>
                <div class="deck-card__foot">
                  <strong>Logos, Identity &amp; Campaigns</strong>
                  <a href="#design" class="mono-label deck-card__link">View Section &rarr;</a>
                </div>
              </div>
              <!-- Card 3: Motion -->
              <div class="deck-card is-back" data-index="2" tabindex="0" role="button" aria-label="Preview Video Editing & Motion Graphics">
                <div class="deck-card__sheen" aria-hidden="true"></div>
                <div class="deck-card__head">
                  <span class="mono-label">03 / Video &amp; Motion</span>
                  <span class="deck-card__dot"></span>
                </div>
                <div class="deck-card__preview deck-preview--motion" aria-hidden="true">
                  <svg viewBox="0 0 220 70" fill="none">
                    <path d="M10 55 C 55 55, 65 15, 110 35 C 155 55, 165 12, 210 18" stroke="#d9c3a3" stroke-width="1.5"/>
                    <circle cx="10" cy="55" r="3" fill="#d9c3a3"/>
                    <circle cx="110" cy="35" r="3" fill="#d9c3a3"/>
                    <circle cx="210" cy="18" r="3" fill="#d9c3a3"/>
                  </svg>
                </div>
                <div class="deck-card__foot">
                  <strong>Reels, Promos &amp; After Effects</strong>
                  <a href="#editing" class="mono-label deck-card__link">View Section &rarr;</a>
                </div>
              </div>
            </div>
            <div class="deck-controls">
              <button type="button" class="deck-tab is-active" data-target="0">01 UI/UX</button>
              <button type="button" class="deck-tab" data-target="1">02 Brand</button>
              <button type="button" class="deck-tab" data-target="2">03 Motion</button>
            </div>
          </div>
```

## CSS — See styles.css `.hero__deck`, `.deck-stage`, `.deck-card`, `.deck-controls` etc.
## JS — `deckStage` tilt + sheen + cycle logic via click and tabs.
