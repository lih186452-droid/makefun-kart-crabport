[![Make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![Rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![Reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/lih186452-droid/makefun-kart-crabport/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

# CRABPORT GRAND PRIX

Race five rival crabs through a fishing port in a three-lap sprint. Take the northern ice bridge to cut the bend, or stay on asphalt for better steering and speed.

Hold drift while steering to charge blue sparks. Release for a short boost or wait for orange sparks to earn a longer burst. Collect yellow boxes and wait for the roulette to stop. Fire a fishing net ahead, drop a puffer behind, drink soda for speed, or send an octopus after the highest-ranked rival. Trailing racers have better odds of finding an octopus.

## Controls

| Keys | Action |
| --- | --- |
| Enter | Start or race again |
| W / ↑ | Accelerate |
| S / ↓ | Brake or reverse |
| A D / ← → | Steer |
| Space or Shift | Hold to drift, release to boost |
| E | Use item |
| M | Toggle sound |
| R | Restart |

## Run locally

With Node.js 22.18 or newer, run **node serve.ts** from the repository root and open [Crabport](http://localhost:8080). The game uses Canvas and Web Audio.

Run **node test.mjs** for the logic checks. In the Make.fun workspace, run **MAKEFUN_OUTPUT_DIR=out node main.ts** to generate four JPEGs using the Playwright installation in ../../tools.

Preview [hero](http://localhost:8080/?shot=hero), [grid](http://localhost:8080/?shot=grid), [shortcut](http://localhost:8080/?shot=shortcut) or [finish](http://localhost:8080/?shot=finish). Press Enter to leave a staged scene and start a race.

## License

[MIT](LICENSE) © 2026 lih186452-droid
