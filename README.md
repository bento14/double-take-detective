# Double Take Detective

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/double-take-detective/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/bento14/double-take-detective/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete spot-the-difference game in the browser — no build step, no
dependencies, no network. Open `game/index.html` via any static server
(`node serve.ts`, then http://localhost:8080).

Two near-identical pictures sit side by side: the ORIGINAL and THE TWIN.
One of them is lying. Click either picture to circle a difference — found
ones get a red ring and a numbered badge on both panels, and the HUD always
shows how many are found and how many remain.

## The four cases

1. **Park Picnic** — 8 differences (Pip circles 3 to teach you)
2. **Beach Day** — 9 differences by the sea
3. **Cozy Kitchen** — 9 differences indoors
4. **Moon Base** — 10 differences, final case

Every scene is painted in canvas code — sun, kite, cottage, lighthouse,
cat, rocket and all — so the twin differs in exactly the listed spots:
a balloon gone, a clock telling another time, Earth growing a ring.

## How it plays

- Click either panel to mark a difference. Correct: +100 and a combo
  bonus for streaks, a satisfying ring-pop and a rising chime.
- Wrong click: red X, −5 seconds, combo reset. The clock is always ticking.
- **Hint (H, −50):** a pulsing orange ring with a "?" around one hiding
  difference. **Restart (R)**, **Sound (M)**, **1–4** switch scenes.
- Keyboard-only play: arrow keys move a magnifier, Tab swaps panels,
  Enter marks. Sound is synthesised with WebAudio.
- Clear a scene for a star rating (misses and hints cost stars) plus a
  time bonus; run out of time and blue dashed rings reveal the rest.

## Layout

- `game/src/levels.js` — the four cases and every hidden difference
- `game/src/paint-scenes.js` — all four pictures, drawn in code
- `game/src/audio-synth.js` — WebAudio sound effects
- `game/src/main.js` — state machine, input, timer, hints, staging
- `main.ts` — hand-in program (copies `game/` + `screenshots/`, writes dossier)

MIT licensed. Original name, art, scenes and sounds.
