# Right_V1 — Interactive Orbital Rings & Particle Constellation

Saved for reuse later. This contains the exact HTML, CSS, and JS for the **Right_V1** hero right-side component.

## HTML (`index.html` inside `.hero__layout`)
```html
          <div class="hero__stage reveal" id="hero-stage" aria-label="Interactive creative discipline explorer">
            <canvas class="hero-stage__canvas" id="hero-canvas" aria-hidden="true"></canvas>
            <div class="hero-stage__glow" id="hero-glow" aria-hidden="true"></div>

            <div class="hero-stage__rings" id="hero-rings" aria-hidden="true">
              <div class="stage-ring stage-ring--outer"></div>
              <div class="stage-ring stage-ring--mid"></div>
              <div class="stage-ring stage-ring--inner"></div>
              <div class="stage-core">
                <span class="mono-label">FJ</span>
              </div>
            </div>

            <a href="#work" class="hero-node hero-node--1" data-magnetic>UI/UX</a>
            <a href="#design" class="hero-node hero-node--2" data-magnetic>Branding</a>
            <a href="#editing" class="hero-node hero-node--3" data-magnetic>Motion</a>

            <div class="hero-stage__coords mono-label" id="hero-coords">X 000 &bull; Y 000</div>
          </div>
```

## CSS (`styles.css`)
```css
.hero__stage {
  position: relative;
  aspect-ratio: 1 / 1;
  max-width: 440px;
  width: 100%;
  justify-self: end;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.025), rgba(10, 10, 11, 0.85));
  overflow: hidden;
  display: grid;
  place-items: center;
  perspective: 900px;
}
.hero-stage__canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.hero-stage__glow { position: absolute; width: 260px; height: 260px; border-radius: 50%; background: radial-gradient(circle, rgba(217, 195, 163, 0.18), transparent 70%); pointer-events: none; transform: translate(-50%, -50%); left: 50%; top: 50%; opacity: 0.55; transition: opacity 0.3s ease; }
.hero-stage__rings { position: relative; width: 72%; height: 72%; display: grid; place-items: center; transform-style: preserve-3d; pointer-events: none; }
.stage-ring { position: absolute; border-radius: 50%; border: 1px solid var(--border); }
.stage-ring--outer { inset: 0; border-style: dashed; border-color: rgba(255, 255, 255, 0.1); animation: spinSlow 42s linear infinite; }
.stage-ring--mid { inset: 16%; border-color: rgba(217, 195, 163, 0.22); }
.stage-ring--inner { inset: 34%; border-color: rgba(255, 255, 255, 0.12); }
.stage-core { width: 56px; height: 56px; border-radius: 50%; border: 1px solid rgba(217, 195, 163, 0.45); background: rgba(18, 18, 21, 0.9); display: grid; place-items: center; box-shadow: 0 0 30px rgba(217, 195, 163, 0.12); }
.stage-core .mono-label { color: var(--accent); }
@keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.hero-node { position: absolute; font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.4rem 0.85rem; border-radius: 999px; border: 1px solid var(--border-hover); background: rgba(18, 18, 21, 0.88); backdrop-filter: blur(8px); color: var(--text); transition: border-color 0.25s ease, color 0.25s ease, transform 0.25s var(--ease-out-expo); z-index: 2; }
.hero-node:hover { border-color: var(--accent); color: var(--accent); }
.hero-node--1 { top: 18%; left: 14%; }
.hero-node--2 { top: 24%; right: 10%; }
.hero-node--3 { bottom: 18%; left: 50%; transform: translateX(-50%); }
.hero-stage__coords { position: absolute; bottom: 1.15rem; font-size: 0.62rem; color: var(--text-dim); pointer-events: none; }
```

## JS (`script.js`)
The `#hero-stage` / `#hero-canvas` particle constellation, click ripples, 3D ring tilt, and magnetic nodes.
