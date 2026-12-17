# Right_V2 — Mini Canvas Game: Design Token Catcher 🎮

> **Naming note:** this component is labelled `Right_V3` in the code comments (`index.html` and the `/* 8. Right_V3 */` block in `script.js`). `Right_V2` is the original name used when this file was written — they refer to the same game.

The interactive paddle game currently live in the hero right side of `index.html`.

## How it works
- Falling design tokens (`px`, `em`, `%`, `✦`, `Aa`, `rgb`, `svg`, `fn`…) drop from the top
- Player moves mouse (or touch) to control the glowing champagne paddle
- Catch = score + particle spark burst
- Miss = lose a life (3 lives shown as `●` pips)
- Every 8 catches = level up (faster spawns, faster fall)
- HUD shows Score / Lives / Level live
- Start screen → Play → Game Over → Restart flow

## Key HTML elements (inside `.hero__layout`)
- `#game-wrap` — main game container with 4:3 aspect ratio, dark border
- `#game-canvas` — HTML5 Canvas for all game rendering
- `#game-start` / `#game-over` — overlay screens
- `#game-hud` — Score, Lives (pips), Level

## Key CSS classes
- `.hero__game` — right column wrapper (max-width 420px)
- `.game-wrap` — 4:3 container with border and overflow hidden
- `.game-screen` — overlay (uses `.is-hidden` to toggle)
- `.game-hud` — absolute top HUD bar
- `.pip.is-alive` — accent-colored life pip

## Key JS logic (`script.js`)
- `loop()` — rAF game loop: clear → grid → spawn → update tokens → catch/miss → sparks → draw paddle
- `spawnToken()` — random token at top with velocity scaled to level
- `spawnSparks()` — burst 10 particles on catch
- `paddle.x` — normalized 0–1, driven by `mousemove` / `touchmove`
- Level = `1 + Math.floor(score / 8)`, spawnRate decreases to minimum 32 frames

## To restore
Copy the HTML snippet, CSS blocks (`.hero__game`, `.game-wrap`, `.game-screen`, `.game-hud`, `.pip`) and the JS section `/* 8. Right_V3 */` back into the respective files.
