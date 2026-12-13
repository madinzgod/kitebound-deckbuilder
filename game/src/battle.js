// Turn-based card battle: energy, draw/discard piles, block, statuses,
// honest enemy intents. Pure state transitions; app.js renders and animates.
import { cardDef, makeCard } from "./cards.js";
import { spawnFoe, currentMove } from "./foes.js";

export function shuffle(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function startBattle(run, foeIds, rng) {
  const asc = run.ascension || 0;
  const scale = run.floor * 1.5 + asc * 4;
  const foes = foeIds.map(id => spawnFoe(id, rng, scale));
  if (asc >= 2) for (const f of foes) f.str += 1;
  const has = (id) => run.relics.some(r => r.id === id);
  return {
    foes, turn: 1, energy: 3 + (has("brassCompass") ? 1 : 0), maxEnergy: 3,
    hand: [], drawPile: shuffle(run.deck.map(c => makeCard(c.id, c.upgraded)), rng),
    discardPile: [], exhaustPile: [],
    heroBlock: has("stormBell") ? 8 : 0, heroStr: has("ironKite") ? 1 : 0,
    heroWeak: 0, heroVuln: 0, log: [], over: null,
    charge: has("copperRod") ? 2 : 0, maxCharge: 5,
    keepBlock: has("waxAegis"),
    extraDraw: has("paperCrane") ? 1 : 0,
    turnDraw: 5 + (has("featherSatchel") ? 1 : 0),
  };
}
// Honest forecast: total incoming damage next enemy phase, before Block.
export function incomingDamage(b) {
  let total = 0, hits = 0;
  for (const foe of b.foes) {
    if (foe.hp <= 0) continue;
    const move = currentMove(foe);
    if (move.kind !== "atk") continue;
    let per = move.dmg + foe.str;
    if (foe.weak > 0) per = Math.floor(per * 0.75);
    if (b.heroVuln > 0) per = Math.floor(per * 1.5);
    total += per * (move.hits || 1); hits += move.hits || 1;
  }
  return { total, hits, afterBlock: Math.max(0, total - b.heroBlock) };
}

export function drawCards(b, n, rng) {
  for (let i = 0; i < n; i++) {
    if (b.hand.length >= 10) break;
    if (!b.drawPile.length) {
      if (!b.discardPile.length) break;
      b.drawPile = shuffle(b.discardPile, rng);
      b.discardPile = [];
      b.log.push("Discard pile reshuffled into the deck.");
    }
    b.hand.push(b.drawPile.pop());
  }
}

function damageFoe(b, foe, raw, events) {
  let dmg = raw;
  if (foe.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(foe.block, dmg);
  foe.block -= blocked;
  const dealt = dmg - blocked;
  foe.hp = Math.max(0, foe.hp - dealt);
  events.push({ kind:"foeHit", foe, dealt, blocked });
  if (foe.hp <= 0) {
    events.push({ kind:"foeDown", foe });
    b.log.push(`${foe.name} scatters into the storm.`);
  }
  return dealt;
}

export function playCard(run, b, cardUid, targetIdx, rng) {
  const idx = b.hand.findIndex(c => c.uid === cardUid);
  if (idx < 0) return [];
  const card = b.hand[idx], d = cardDef(card);
  if (d.cost > b.energy) return [];
  const events = [];
  b.energy -= d.cost;
  b.hand.splice(idx, 1);
  const targets = d.all ? b.foes.filter(f => f.hp > 0)
    : [b.foes[targetIdx] ?? b.foes.find(f => f.hp > 0)].filter(Boolean);
  if (d.dmg) {
    const per = Math.max(0, d.dmg + b.heroStr + b.charge -
      (b.heroWeak > 0 ? Math.ceil(d.dmg * 0.25) : 0));
    for (const foe of targets)
      for (let h = 0; h < (d.hits || 1); h++)
        if (foe.hp > 0) damageFoe(b, foe, per, events);
  }
  for (const foe of targets) {
    if (d.vuln) foe.vuln += d.vuln;
    if (d.weak) foe.weak += d.weak;
    if (d.poison) foe.poison += d.poison;
  }
  if (d.charge) {
    b.charge = Math.min(b.maxCharge, b.charge + d.charge);
    events.push({ kind:"charge", n:b.charge });
  }
  if (d.block) { b.heroBlock += d.block; events.push({ kind:"heroBlock", n:d.block }); }
  if (d.str) { b.heroStr += d.str; events.push({ kind:"heroStr", n:d.str }); }
  if (d.energy) b.energy += d.energy;
  if (d.draw) drawCards(b, d.draw, rng);
  if (d.heal) { run.hp = Math.min(run.maxHp, run.hp + d.heal); events.push({ kind:"heal", n:d.heal }); }
  if (d.selfDmg) { run.hp = Math.max(0, run.hp - d.selfDmg); events.push({ kind:"selfDmg", n:d.selfDmg }); }
  (d.exhaust ? b.exhaustPile : b.discardPile).push(card);
  b.log.push(`Played ${d.name}.`);
  if (b.foes.every(f => f.hp <= 0)) b.over = "won";
  if (run.hp <= 0) b.over = "lost";
  return events;
}

function hurtHero(run, b, raw, events) {
  let dmg = raw;
  if (b.heroVuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(b.heroBlock, dmg);
  b.heroBlock -= blocked;
  const dealt = dmg - blocked;
  run.hp = Math.max(0, run.hp - dealt);
  events.push({ kind:"heroHit", dealt, blocked });
  if (run.hp <= 0) b.over = "lost";
}

export function usePotion(run, b, potionId) {
  const events = [];
  if (potionId === "stormTea") {
    const n = Math.min(14, run.maxHp - run.hp);
    run.hp += n; events.push({ kind:"heal", n });
  } else if (potionId === "voltFlask") {
    b.energy += 2; b.charge = Math.min(b.maxCharge, b.charge + 2);
    events.push({ kind:"charge", n:b.charge });
  } else if (potionId === "inkBomb") {
    for (const foe of b.foes) if (foe.hp > 0) damageFoe(b, foe, 10, events);
    if (b.foes.every(f => f.hp <= 0)) b.over = "won";
  }
  b.log.push(`Used a potion.`);
  return events;
}

export function endTurn(run, b, rng) {
  const events = [];
  const retained = b.hand.filter(c => cardDef(c).retain);
  b.discardPile.push(...b.hand.filter(c => !cardDef(c).retain));
  b.hand = retained;
  for (const foe of b.foes) {
    if (foe.hp <= 0 || b.over) continue;
    if (foe.poison > 0) {
      foe.hp = Math.max(0, foe.hp - foe.poison);
      events.push({ kind:"poison", foe, dealt: foe.poison });
      foe.poison = Math.max(0, foe.poison - 1);
      if (foe.hp <= 0) { events.push({ kind:"foeDown", foe }); continue; }
    }
    foe.block = 0;
    const move = currentMove(foe);
    if (move.kind === "atk") {
      let per = move.dmg + foe.str;
      if (foe.weak > 0) per = Math.floor(per * 0.75);
      for (let h = 0; h < (move.hits || 1); h++) hurtHero(run, b, per, events);
      if (move.weak) b.heroWeak += move.weak;
      if (move.vuln) b.heroVuln += move.vuln;
    } else if (move.kind === "def") {
      foe.block += move.block;
      events.push({ kind:"foeBlock", foe, n: move.block });
    } else if (move.kind === "buff") {
      foe.str += move.str;
      events.push({ kind:"foeBuff", foe, n: move.str });
    }
    foe.moveIdx++;
    foe.vuln = Math.max(0, foe.vuln - 1);
    foe.weak = Math.max(0, foe.weak - 1);
  }
  if (b.foes.every(f => f.hp <= 0)) b.over = "won";
  if (!b.over) {
    b.turn++;
    b.energy = b.maxEnergy;
    b.heroBlock = b.keepBlock ? Math.floor(b.heroBlock / 2) : 0;
    b.charge = Math.max(0, b.charge - 1);
    b.heroWeak = Math.max(0, b.heroWeak - 1);
    b.heroVuln = Math.max(0, b.heroVuln - 1);
    drawCards(b, b.turnDraw || 5, rng);
  }
  return events;
}
export { currentMove };
