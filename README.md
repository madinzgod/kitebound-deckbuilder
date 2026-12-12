# kitebound-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/madinzgod/kitebound-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/madinzgod/kitebound-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Kitebound — Deck of the Storm Post.** A complete roguelike deckbuilder in the
browser: you are Pip, a kite courier climbing nine floating post-islands to
deliver the last letter to the Undeliverable Postmaster. Every fight is a card
battle — 3 Energy a turn, a fanned hand, draw and discard piles, Block,
Strength, Vulnerable, Weak and Venom — and every foe telegraphs its next move
with an honest intent badge. Win and you draft 1 of 3 new cards from a pool of
28 (commons, uncommons, rares, all upgradable); between fights you route across
a branching island map through elite crews, rest islets (heal or smith a card
forever), stamp shops (buy cards and relics, shred starters), strange-letter
events and lost parcels. Six relics bend the rules, nine foe types escalate
from Puff Sprites to Captain Squall, and the Postmaster ends runs with a
22-damage FINAL NOTICE. Keyboard: 1–9 play cards, E ends the turn, M the map.
Synth sound effects, painted canvas sky, no network, no build step.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Hand-in (copies `game/` and `screenshots/` out and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
