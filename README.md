# The Lighthouse Keeper's Last Night

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/wendyarya/point-click-lighthouse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/wendyarya/point-click-lighthouse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point and click game for the make.fun bounty
**"Make the best point and click game"**.

Mira, the lighthouse keeper, spends one last night on the cliff: the great lamp is
dark, a storm is coming, and three ships are running blind in the bay. She has a
brass key and an oil lantern — and somewhere above, the last keeper left a signal
flare.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network, no build step, no libraries.

- **Click the glowing spots** — or press **1**, **2**, **3** on the keyboard:
  1. **Lighthouse Door** — unlock it with the Brass Key.
  2. **Brass Telescope** — read the sea and the storm, and find what the night needs.
  3. **Old Chest** — hidden behind the cottage, in the dark.
- **Click inventory items to use them:** the Oil Lantern lights the dark stairwell,
  the Signal Flare (found in the chest) lights the beacon.
- **Esc** closes the dialogue line.

## The puzzle chain

Brass Key → Lighthouse Door → Oil Lantern → dark stairwell → Old Chest →
Signal Flare → beacon → win screen ("The light is lit") with a Play Again reset.

Mira walks to each spot you click, and she remembers what you did: the telescope,
the door, and the chest all answer differently before and after each step.

## The scene

One painted night scene, drawn as inline SVG: crescent moon, storm clouds, sea,
cliff, keeper's cottage, and the striped lighthouse tower. The lamp beams appear
only when the beacon is lit. Dialogue, inventory strip, and win screen are plain
HTML over the painting.

## Entry

- `main.ts` — the kit entrypoint (Node 22): copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` with `buildDossier` from
  `vendor/makefun-game.ts` (copied unchanged from the kit).
- `game/` — `index.html`, `style.css`, `game.js`, all static, no network.
- `screenshots/` — 3–4 real browser renders of this game (taken before submitting).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
