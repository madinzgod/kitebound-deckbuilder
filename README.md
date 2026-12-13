# kitebound-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/madinzgod/kitebound-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/madinzgod/kitebound-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Kitebound — Deck of the Storm Post.** A complete roguelike deckbuilder in the
browser: you are Pip, a kite courier climbing nine floating post-islands to
deliver the last letter to the Undeliverable Postmaster. Pick one of three
archetypes — Tailwind (draw and Retain), Thunder (Storm Charge: every Charge
adds +1 to your attacks) or Waxguard (Block that bites) — and an Ascension
level 0–3, then fight card battles with 3 Energy a turn, a fanned hand, draw
and discard piles, potions, Block, Strength, Vulnerable, Weak, Venom, honest
enemy intents and a live incoming-damage forecast. Win and you draft 1 of 3
new cards from a pool of 45 (commons, uncommons, rares, all upgradable, tagged
by archetype); between fights you route across a branching island map through
elite crews, rest islets (heal or smith a card forever), stamp shops (buy
cards and relics, shred starters), strange-letter events and lost parcels.
Ten relics bend the rules, twelve hand-drawn foe types escalate from Puff
Sprites to Captain Squall, the Thunder Roc and the Stamp Collector, and the
Postmaster ends runs with a 22-damage FINAL NOTICE. Every figure and card
scene is original inline SVG art; keyboard: 1–9 play cards, E ends the turn,
M the map. Synth sound effects, painted storm-dusk canvas sky, no network,
no build step.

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
