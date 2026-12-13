// Kitebound — Deck of the Storm Post. A roguelike deckbuilder: climb nine
// floating post-islands, draft cards after every fight, read enemy intents,
// spend energy wisely, and deliver the last letter to the Undeliverable
// Postmaster. This file owns the run state and renders every screen.
import { CARDS, STARTER_DECK, RELICS, ARCHETYPES, POTIONS, makeCard, cardDef, needsTarget, draftChoices } from "./cards.js";
import { encounterFor, currentMove } from "./foes.js";
import { generateMap, unlockNext, NODE_ART, NODE_NAME } from "./run-map.js";
import { startBattle, drawCards, playCard, endTurn, incomingDamage, usePotion } from "./battle.js";
import { heroArt, foeArt, cardArt } from "./art.js";
import { paintSky } from "./sky.js";
import { sfx, toggleMute } from "./audio.js";

const stage = document.getElementById("stage");
const toastEl = document.getElementById("toast");
let seed = (Date.now() % 2147483647) || 12345;
function rng() { seed = (seed * 48271) % 2147483647; return seed / 2147483647; }

let run = null;      // {hp,maxHp,gold,deck,relics,map,floor,kills,score,startedAt}
let battle = null;   // active battle state from battle.js
let selectedUid = null;
let screen = "title";
let pendingNode = null;

let chosenArch = "thunder", chosenAscension = 0;
function newRun(arch = chosenArch, ascension = chosenAscension) {
  seed = (Date.now() % 2147483647) || 99991;
  const bonus = (ARCHETYPES[arch]?.start || []).map(id => makeCard(id));
  run = {
    hp: 72, maxHp: 72, gold: 99, floor: 0, kills: 0, score: 0,
    arch, ascension,
    deck: [...STARTER_DECK.map(id => makeCard(id)), ...bonus],
    relics: [], potions: ["stormTea", "voltFlask"],
    map: generateMap(rng), startedAt: Date.now(),
  };
  battle = null; selectedUid = null;
}
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 2400);
}
function syncTopbar() {
  if (!run) return;
  document.getElementById("stat-hp").textContent = `♥ ${run.hp}/${run.maxHp}`;
  document.getElementById("stat-gold").textContent = `✦ ${run.gold}`;
  document.getElementById("stat-floor").textContent = `Island ${Math.min(9, run.floor + 1)}/9`;
  document.getElementById("stat-deck").textContent = `Deck ${run.deck.length}`;
  const rel = document.getElementById("stat-relics");
  rel.textContent = run.relics.map(r => r.art).join(" ") || "No relics yet";
  rel.title = run.relics.map(r => `${r.name}: ${r.text}`).join("\n");
  const archEl = document.getElementById("stat-arch");
  if (archEl) archEl.textContent =
    `${ARCHETYPES[run.arch]?.icon || ""} ${ARCHETYPES[run.arch]?.name || ""}` +
    (run.ascension ? ` · Asc ${run.ascension}` : "");
}
function cardHTML(card, opts = {}) {
  const d = cardDef(card);
  const unplayable = opts.energy !== undefined && d.cost > opts.energy;
  const archTag = d.arch
    ? `<span class="arch-tag ${d.arch}">${ARCHETYPES[d.arch].icon} ${ARCHETYPES[d.arch].name}</span>` : "";
  return `<div class="card ${d.type} rarity-${d.rarity} ${card.upgraded ? "upgraded" : ""} ${unplayable ? "unplayable" : ""} ${opts.selected ? "selected" : ""}"
    data-uid="${card.uid}" ${opts.style ? `style="${opts.style}"` : ""}>
    <div class="cost">${d.cost}</div>
    <div class="cname">${d.name}${card.upgraded ? "+" : ""}</div>
    <div class="ctype">${d.type}${d.retain ? " · Retain" : ""}${d.exhaust ? " · Exhaust" : ""}</div>
    <div class="cart">${cardArt(card.id, d.type)}</div>
    <div class="ctext">${d.text}</div>
    <div class="rarity">${archTag}${d.rarity.toUpperCase()}</div>
  </div>`;
}
function statusChips(unit, isHero, b) {
  const chips = [];
  const block = isHero ? b.heroBlock : unit.block;
  const str = isHero ? b.heroStr : unit.str;
  if (block > 0) chips.push(`<span class="chip block">🛡 ${block} Block</span>`);
  if (str > 0) chips.push(`<span class="chip str">💪 ${str} Strength</span>`);
  if (!isHero && unit.vuln > 0) chips.push(`<span class="chip vuln">💜 ${unit.vuln} Vulnerable</span>`);
  if (!isHero && unit.weak > 0) chips.push(`<span class="chip weak">🌫 ${unit.weak} Weak</span>`);
  if (!isHero && unit.poison > 0) chips.push(`<span class="chip poison">🧪 ${unit.poison} Venom</span>`);
  if (isHero && b.heroWeak > 0) chips.push(`<span class="chip weak">🌫 ${b.heroWeak} Weak</span>`);
  if (isHero && b.heroVuln > 0) chips.push(`<span class="chip vuln">💜 ${b.heroVuln} Vulnerable</span>`);
  return chips.join("");
}

/* ---------------- title ---------------- */
function showTitle() {
  screen = "title"; syncTopbar();
  const showcase = ["thunderSeal", "stormCell", "heldLetter"].map(id => makeCard(id));
  const archBtns = Object.entries(ARCHETYPES).map(([id, a]) =>
    `<button class="arch-btn ${id === chosenArch ? "picked" : ""}" data-arch="${id}">
       <b>${a.icon} ${a.name}</b><small>${a.text}</small></button>`).join("");
  stage.innerHTML = `<div class="title-wrap">
    <div class="game-title">KITE<span class="accent">BOUND</span></div>
    <div class="tagline">🪁 Deck of the Storm Post — 45 cards, 12 foes, 10 relics, potions and
      Storm Charge. Draft a deck, read every intent, deliver the last letter across nine islands.</div>
    <div class="title-cards">${showcase.map(c => cardHTML(c)).join("")}</div>
    <div class="arch-row">${archBtns}
      <button class="arch-btn" id="btn-asc"><b>▲ Ascension ${chosenAscension}</b>
      <small>Harder foes, prouder stamp. Click to raise (0–3).</small></button></div>
    <button class="big-btn" id="btn-start">▶ Start the delivery run</button>
    <div class="howto">
      <div><b>⚔ Battle</b><br>3 Energy, Storm Charge, potions. Intents and forecasts never lie.</div>
      <div><b>🃏 Draft</b><br>Pick 1 of 3 after every fight. Three archetypes, all cards upgradable.</div>
      <div><b>🗺 Route</b><br>Elites, rest islets, stamp shops and one very rude Postmaster.</div>
    </div>
  </div>`;
  stage.querySelectorAll("[data-arch]").forEach(el =>
    el.onclick = () => { chosenArch = el.dataset.arch; sfx.click(); showTitle(); });
  document.getElementById("btn-asc").onclick = () => {
    chosenAscension = (chosenAscension + 1) % 4; sfx.click(); showTitle();
  };
  document.getElementById("btn-start").onclick = () => { sfx.reward(); newRun(); showMap(); };
}

/* ---------------- map ---------------- */
function showMap() {
  screen = "map"; battle = null; syncTopbar();
  const { nodes, edges } = run.map;
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
  const edgeSvg = edges.map(([a, b]) =>
    `<line class="map-edge" x1="${byId[a].x}" y1="${byId[a].y}" x2="${byId[b].x}" y2="${byId[b].y}"/>`).join("");
  const nodeSvg = nodes.map(n => `
    <g class="map-node ${n.state}" data-node="${n.id}">
      <polygon class="island" points="${n.x - 52},${n.y + 18} ${n.x + 52},${n.y + 18} ${n.x + 14},${n.y + 58} ${n.x - 12},${n.y + 62}"/>
      <ellipse class="island-top" cx="${n.x}" cy="${n.y + 18}" rx="52" ry="11"/>
      <circle cx="${n.x}" cy="${n.y}" r="${n.kind === "boss" ? 40 : 31}"/>
      <text x="${n.x}" y="${n.y + 2}">${NODE_ART[n.kind]}</text>
      ${n.kind === "boss"
        ? `<text class="node-label" x="${n.x}" y="${n.y - 52}">${NODE_NAME[n.kind]}</text>` : ""}
      <title>${NODE_NAME[n.kind]}</title>
    </g>`).join("");
  stage.innerHTML = `<div class="map-wrap">
    <div class="map-title">🗺 The Storm Route — Island ${Math.min(9, run.floor + 1)}/9${run.ascension ? ` · Ascension ${run.ascension}` : ""}</div>
    <div class="map-sub">${ARCHETYPES[run.arch].icon} ${ARCHETYPES[run.arch].name} route · ♥ ${run.hp}/${run.maxHp} · ✦ ${run.gold} stamps ·
      deck of ${run.deck.length} · ${run.relics.length} relics · ${run.potions.length} potions — pick a glowing island</div>
    <svg id="map-svg" viewBox="0 0 1060 700">${edgeSvg}${nodeSvg}</svg>
    <div class="map-legend"><span>⚔️ battle</span><span>💀 elite</span><span>🏕️ rest</span>
      <span>🛒 shop</span><span>❓ letter</span><span>🎁 parcel</span><span>👑 boss</span></div>
  </div>`;
  stage.querySelectorAll(".map-node.available").forEach(el => {
    el.onclick = () => enterNode(byId[el.dataset.node]);
  });
}
function enterNode(node) {
  sfx.click();
  pendingNode = node;
  run.floor = node.row;
  if (node.kind === "battle" || node.kind === "elite" || node.kind === "boss") {
    battle = startBattle(run, encounterFor(node.kind, node.row, rng), rng);
    drawCards(battle, 5 + battle.extraDraw, rng);
    selectedUid = null;
    showBattle(node.kind === "boss" ? "👑 The Undeliverable Postmaster blocks the last island!"
      : node.kind === "elite" ? "💀 An elite crew guards this island!" : "⚔ Storm sprites inbound!");
  } else if (node.kind === "rest") showRest();
  else if (node.kind === "shop") showShop();
  else if (node.kind === "treasure") showTreasure();
  else showEvent();
}
function finishNode() {
  unlockNext(run.map, pendingNode.id);
  run.score += 100 + run.floor * 25;
  syncTopbar();
  if (pendingNode.kind === "boss") return showVictory();
  showMap();
}

/* ---------------- battle ---------------- */
function showBattle(banner = "") {
  screen = "battle"; syncTopbar();
  const b = battle;
  const foeHTML = b.foes.map((foe, i) => {
    if (foe.hp <= 0) return "";
    const move = currentMove(foe);
    const intentClass = move.kind === "atk" ? "atk" : move.kind === "buff" ? "buff" : "def";
    const intentIcon = move.kind === "atk" ? "⚔ Intent" : move.kind === "buff" ? "⬆ Intent" : "🛡 Intent";
    return `<div class="foe ${foe.boss ? "boss" : ""} ${foe.elite ? "elite" : ""} ${selectedUid ? "targetable" : ""}" data-foe="${i}">
      <div class="intent ${intentClass}">${intentIcon}: ${move.label}</div>
      <div class="figure">${foeArt(foe.id)}</div>
      <div class="nameplate">${foe.name}
        <div class="hpbar"><i style="width:${100 * foe.hp / foe.maxHp}%"></i>
        <span>♥ ${foe.hp}/${foe.maxHp}</span></div>
      </div>
      <div class="status-row">${statusChips(foe, false, b)}</div>
    </div>`;
  }).join("");
  const handHTML = b.hand.map((card, i) => {
    const rot = (i - (b.hand.length - 1) / 2) * 2.6;
    const lift = Math.abs(i - (b.hand.length - 1) / 2) * 5;
    return cardHTML(card, { energy: b.energy, selected: card.uid === selectedUid,
      style: `transform:rotate(${rot}deg) translateY(${lift}px);z-index:${10 + i}` });
  }).join("");
  const fc = incomingDamage(b);
  const pips = Array.from({ length: b.maxCharge }, (_, i) =>
    `<i class="${i < b.charge ? "on" : ""}"></i>`).join("");
  const potionHTML = run.potions.map((pid, i) =>
    `<button class="potion" data-potion="${i}" title="${POTIONS[pid].name}: ${POTIONS[pid].text}">
       ${POTIONS[pid].icon}<small>${POTIONS[pid].name}</small></button>`).join("") ||
    `<span class="potion empty">No potions</span>`;
  const logHTML = b.log.slice(-1).map(l => `<div>📜 ${l}</div>`).join("");
  stage.innerHTML = `<div class="battle">
    <div class="arena">
      ${banner ? `<div class="turn-banner">${banner}</div>` : ""}
      <div class="forecast">🌩 Incoming <b>${fc.total}</b> (${fc.hits} hits) · Block ${b.heroBlock} →
        <b class="${fc.afterBlock ? "danger" : "safe"}">${fc.afterBlock} through</b></div>
      <div class="hero-side">
        <div class="hero-figure">${heroArt()}</div>
        <div class="nameplate">Pip, Storm Courier
          <div class="hpbar"><i style="width:${100 * run.hp / run.maxHp}%"></i>
          <span>♥ ${run.hp}/${run.maxHp}</span></div>
        </div>
        <div class="status-row">${statusChips(null, true, b)}</div>
      </div>
      <div class="foes">${foeHTML}</div>
    </div>
    <div class="combat-log">${logHTML}</div>
    <div class="hand-zone">
      <div class="energy-orb"><b>${b.energy}/${b.maxEnergy}</b><small>ENERGY</small></div>
      <div class="storm-meter" title="Storm Charge: attacks deal +1 per Charge (max ${b.maxCharge}); decays 1 a turn">
        <b>⚡ STORM ${b.charge}/${b.maxCharge}</b><span class="pips">${pips}</span>
        <small>attacks +${b.charge}</small></div>
      <div class="pile draw"><b>${b.drawPile.length}</b><small>DRAW</small></div>
      <div class="hand">${handHTML}</div>
      <div class="potion-row">${potionHTML}</div>
      <button id="end-turn">End Turn ⏭<br><small>Turn ${b.turn}</small></button>
      <div class="pile discard"><b>${b.discardPile.length}</b><small>DISCARD</small></div>
    </div>
  </div>`;
  stage.querySelectorAll(".hand .card").forEach(el => {
    el.onclick = () => clickCard(Number(el.dataset.uid));
  });
  stage.querySelectorAll(".foe").forEach(el => {
    el.onclick = () => clickFoe(Number(el.dataset.foe));
  });
  document.getElementById("end-turn").onclick = doEndTurn;
  stage.querySelectorAll("[data-potion]").forEach(el => {
    el.onclick = () => {
      const pid = run.potions.splice(Number(el.dataset.potion), 1)[0];
      const events = usePotion(run, battle, pid);
      toast(`${POTIONS[pid].icon} ${POTIONS[pid].name} — ${POTIONS[pid].text}`);
      sfx.reward(); showBattle(); animateEvents(events); afterBattleAction();
    };
  });
}
function floatNum(anchorEl, text, cls = "") {
  if (!anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = `float-num ${cls}`;
  el.textContent = text;
  el.style.left = `${rect.left + rect.width / 2 - 20}px`;
  el.style.top = `${rect.top + 10}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}
function animateEvents(events) {
  for (const ev of events) {
    if (ev.kind === "foeHit" || ev.kind === "poison") {
      const i = battle.foes.indexOf(ev.foe);
      floatNum(stage.querySelector(`[data-foe="${i}"]`), `-${ev.dealt}`);
      sfx.hit();
    } else if (ev.kind === "heroHit") {
      floatNum(stage.querySelector(".hero-side"), `-${ev.dealt}`);
      if (ev.dealt > 0) sfx.hurt();
    } else if (ev.kind === "heroBlock") {
      floatNum(stage.querySelector(".hero-side"), `🛡 +${ev.n}`, "blocknum"); sfx.block();
    } else if (ev.kind === "heal") {
      floatNum(stage.querySelector(".hero-side"), `♥ +${ev.n}`, "good");
    }
  }
}
function clickCard(uid) {
  const card = battle.hand.find(c => c.uid === uid);
  if (!card) return;
  const d = cardDef(card);
  if (d.cost > battle.energy) { toast("⚡ Not enough Energy!"); return; }
  if (needsTarget(card)) {
    selectedUid = selectedUid === uid ? null : uid;
    sfx.click();
    showBattle(selectedUid ? `🎯 Choose a target for ${d.name}` : "");
  } else {
    resolvePlay(uid, battle.foes.findIndex(f => f.hp > 0));
  }
}
function clickFoe(i) {
  if (selectedUid) resolvePlay(selectedUid, i);
  else {
    const foe = battle.foes[i];
    const move = currentMove(foe);
    toast(`${foe.art} ${foe.name} — next: ${move.label} · ♥ ${foe.hp}/${foe.maxHp}`);
  }
}
function resolvePlay(uid, targetIdx) {
  const events = playCard(run, battle, uid, targetIdx, rng);
  selectedUid = null;
  sfx.card();
  showBattle();
  animateEvents(events);
  afterBattleAction();
}
function doEndTurn() {
  if (battle.over) return;
  selectedUid = null;
  const events = endTurn(run, battle, rng);
  showBattle(`🌪 Turn ${battle.turn} — the storm answers…`);
  animateEvents(events);
  sfx.turn(); sfx.draw();
  afterBattleAction();
}
function afterBattleAction() {
  if (!battle.over) return;
  if (battle.over === "lost") { sfx.death(); setTimeout(showDefeat, 700); return; }
  run.kills += battle.foes.length;
  const isElite = pendingNode.kind === "elite", isBoss = pendingNode.kind === "boss";
  let gold = Math.round((isBoss ? 120 : isElite ? 55 : 18 + rng() * 16) *
    (run.relics.some(r => r.id === "gildedStamp") ? 1.4 : 1));
  run.gold += gold;
  if (run.relics.some(r => r.id === "waxHeart"))
    run.hp = Math.min(run.maxHp, run.hp + 4);
  sfx.reward();
  setTimeout(() => showReward(gold, isElite || isBoss), 650);
}

/* ---------------- reward / rest / shop / event ---------------- */
function showReward(gold, bonusRelic) {
  screen = "reward"; syncTopbar();
  const picks = draftChoices(rng, 3, pendingNode.kind === "elite" ? 0.18 : 0);
  let relicNote = "";
  if (bonusRelic) {
    const owned = new Set(run.relics.map(r => r.id));
    const fresh = RELICS.filter(r => !owned.has(r.id));
    if (fresh.length) {
      const relic = fresh[Math.floor(rng() * fresh.length)];
      run.relics.push(relic);
      relicNote = `<p>${relic.art} Relic claimed: <b>${relic.name}</b> — ${relic.text}</p>`;
      syncTopbar();
    }
  }
  let potionNote = "";
  if (run.potions.length < 3 && rng() < 0.55) {
    const pid = Object.keys(POTIONS)[Math.floor(rng() * 3)];
    run.potions.push(pid);
    potionNote = `<p>${POTIONS[pid].icon} Potion found: <b>${POTIONS[pid].name}</b> — ${POTIONS[pid].text}.</p>`;
  }
  stage.innerHTML = `<div class="panel-wrap">
    <div class="panel"><h2>🎉 Island cleared!</h2>
      <p>The storm crew scatters. You collect <b>✦ ${gold} stamps</b>.${relicNote}${potionNote}</p>
      <p><b>Draft 1 card</b> for your deck (${run.deck.length} cards) — watch the archetype tags:</p></div>
    <div class="choice-row">${picks.map(id =>
      cardHTML(makeCard(id))).join("")}</div>
    <button class="skip-btn" id="skip-reward">Skip — keep the deck lean</button>
  </div>`;
  stage.querySelectorAll(".choice-row .card").forEach((el, i) => {
    el.onclick = () => {
      run.deck.push(makeCard(picks[i]));
      toast(`🃏 ${CARDS[picks[i]].name} added to your deck!`);
      sfx.gold(); finishNode();
    };
  });
  document.getElementById("skip-reward").onclick = finishNode;
}
function showRest() {
  screen = "rest"; syncTopbar();
  const heal = Math.round(run.maxHp * 0.3);
  const upgradable = run.deck.filter(c => !c.upgraded);
  stage.innerHTML = `<div class="panel-wrap"><div class="panel">
    <div class="big-emoji">🏕️</div><h2>Rest Islet</h2>
    <p>A kettle, a hammock strung between two kites, and ten quiet minutes.</p>
    <button class="option-btn" id="rest-heal">🍵 <b>Rest</b> — heal ${heal} HP (♥ ${run.hp} → ${Math.min(run.maxHp, run.hp + heal)})</button>
    <button class="option-btn" id="rest-upgrade" ${upgradable.length ? "" : "disabled"}>
      🔨 <b>Smith</b> — upgrade a card forever (${upgradable.length} upgradable)</button>
  </div></div>`;
  document.getElementById("rest-heal").onclick = () => {
    run.hp = Math.min(run.maxHp, run.hp + heal); sfx.reward(); finishNode();
  };
  document.getElementById("rest-upgrade").onclick = () => {
    stage.innerHTML = `<div class="panel-wrap">
      <div class="panel"><h2>🔨 Choose a card to upgrade</h2></div>
      <div class="choice-row" style="max-width:1100px">${upgradable.slice(0, 10).map(c =>
        cardHTML(c)).join("")}</div></div>`;
    stage.querySelectorAll(".choice-row .card").forEach((el, i) => {
      el.onclick = () => {
        upgradable[i].upgraded = true;
        toast(`⬆ ${CARDS[upgradable[i].id].name}+ forged!`);
        sfx.reward(); finishNode();
      };
    });
  };
}
function showShop() {
  screen = "shop"; syncTopbar();
  const discount = run.relics.some(r => r.id === "postmastersKey") ? 0.75 : 1;
  const stock = draftChoices(rng, 3).map(id => ({
    id, price: Math.round((CARDS[id].rarity === "rare" ? 150 : CARDS[id].rarity === "uncommon" ? 95 : 55) * discount),
  }));
  const owned = new Set(run.relics.map(r => r.id));
  const relic = RELICS.find(r => !owned.has(r.id));
  const render = () => {
    syncTopbar();
    stage.innerHTML = `<div class="panel-wrap">
      <div class="panel"><h2>🛒 Stamp Shop</h2>
      <p>“Fine cards, fair stamps!” You carry <b>✦ ${run.gold}</b>.</p></div>
      <div class="choice-row">${stock.map((s, i) => s.sold
        ? `<div class="panel" style="width:150px">SOLD</div>`
        : `<div>${cardHTML(makeCard(s.id))}<div class="shop-price">✦ ${s.price}</div></div>`).join("")}
      </div>
      ${relic && !relic._sold ? `<button class="option-btn" style="max-width:520px" id="buy-relic">
        ${relic.art} <b>${relic.name}</b> — ${relic.text} · ✦ 140</button>` : ""}
      <button class="option-btn" style="max-width:520px" id="buy-remove">
        🗑️ <b>Card removal</b> — shred a starter card · ✦ 75</button>
      <button class="skip-btn" id="leave-shop">Leave the shop →</button>
    </div>`;
    stage.querySelectorAll(".choice-row .card").forEach((el, i) => {
      el.onclick = () => {
        const s = stock.filter(x => !x.sold)[i];
        if (!s) return;
        if (run.gold < s.price) { toast("✦ Not enough stamps!"); return; }
        run.gold -= s.price; s.sold = true;
        run.deck.push(makeCard(s.id));
        toast(`🃏 Bought ${CARDS[s.id].name}!`); sfx.gold(); render();
      };
    });
    const rb = document.getElementById("buy-relic");
    if (rb) rb.onclick = () => {
      if (run.gold < 140) { toast("✦ Not enough stamps!"); return; }
      run.gold -= 140; relic._sold = true; run.relics.push(relic);
      toast(`${relic.art} ${relic.name} claimed!`); sfx.reward(); render();
    };
    document.getElementById("buy-remove").onclick = () => {
      const idx = run.deck.findIndex(c => CARDS[c.id].rarity === "starter");
      if (idx < 0) { toast("No starter cards left to shred."); return; }
      if (run.gold < 75) { toast("✦ Not enough stamps!"); return; }
      run.gold -= 75;
      toast(`🗑️ Shredded ${CARDS[run.deck[idx].id].name}. Deck: ${run.deck.length - 1}`);
      run.deck.splice(idx, 1); sfx.gold(); render();
    };
    document.getElementById("leave-shop").onclick = finishNode;
  };
  render();
}
function showTreasure() {
  screen = "treasure";
  const gold = 60 + Math.floor(rng() * 50);
  run.gold += gold; syncTopbar(); sfx.gold();
  stage.innerHTML = `<div class="panel-wrap"><div class="panel">
    <div class="big-emoji">🎁</div><h2>Lost Parcel</h2>
    <p>Inside: <b>✦ ${gold} stamps</b> and a sandwich of mysterious age. You take the stamps.</p>
    <button class="big-btn" id="take-treasure">Pocket the stamps →</button>
  </div></div>`;
  document.getElementById("take-treasure").onclick = finishNode;
}
const EVENTS = [
  { art:"🦉", title:"The Owl Postmistress", body:"An owl in spectacles offers a trade: your blood for her best stamp.",
    options:[
      { label:"🩸 <b>Pay 8 HP</b> — gain a random rare card", run(){ run.hp = Math.max(1, run.hp - 8);
          const id = draftChoices(rng, 3, 1)[0]; run.deck.push(makeCard(id));
          return `You gain ${CARDS[id].name}!`; } },
      { label:"🍵 <b>Decline politely</b> — heal 6 HP", run(){
          run.hp = Math.min(run.maxHp, run.hp + 6); return "The tea was excellent."; } },
    ] },
  { art:"🌪️", title:"A Friendly Tornado", body:"It spins your satchel and offers to rearrange your deck — violently.",
    options:[
      { label:"🌀 <b>Let it spin</b> — upgrade 2 random cards", run(){
          const pool = run.deck.filter(c => !c.upgraded);
          for (let i = 0; i < 2 && pool.length; i++)
            pool.splice(Math.floor(rng() * pool.length), 1)[0].upgraded = true;
          return "Your cards come back shinier!"; } },
      { label:"✦ <b>Shake it down</b> — gain 70 stamps", run(){ run.gold += 70;
          return "Loose stamps rain from the funnel."; } },
    ] },
  { art:"🐢", title:"The Ancient Sky-Turtle", body:"“Every courier pays the toll, little kite.” Its shell is a garden.",
    options:[
      { label:"✦ <b>Pay 50 stamps</b> — gain +8 max HP and heal 8", run(){
          if (run.gold < 50) return "You cannot afford the toll…";
          run.gold -= 50; run.maxHp += 8; run.hp += 8; return "The garden blesses you."; } },
      { label:"🪁 <b>Race it</b> — 50%: gain a relic, else lose 10 HP", run(){
          if (rng() < 0.5) {
            const owned = new Set(run.relics.map(r => r.id));
            const fresh = RELICS.filter(r => !owned.has(r.id));
            if (fresh.length) { const r = fresh[0]; run.relics.push(r); return `You win ${r.art} ${r.name}!`; }
            run.gold += 80; return "You win 80 stamps!";
          }
          run.hp = Math.max(1, run.hp - 10); return "The turtle was faster. Ouch."; } },
    ] },
  { art:"🗼", title:"The Lightning Lighthouse", body:"Its keeper charges the storm itself and sells the surplus.",
    options:[
      { label:"⚡ <b>Buy a Volt Flask</b> — 45 stamps, +2 Energy & Charge in a fight", run(){
          if (run.gold < 45) return "Not enough stamps…";
          run.gold -= 45; if (run.potions.length < 3) run.potions.push("voltFlask");
          return "The flask hums against your ribs."; } },
      { label:"🌩️ <b>Stand in the storm</b> — gain a Thunder card, lose 6 HP", run(){
          run.hp = Math.max(1, run.hp - 6);
          const pool = ["staticPost","lightningRod","thunderclap","stormCell"];
          const id = pool[Math.floor(rng() * pool.length)];
          run.deck.push(makeCard(id)); return `The lightning writes ${CARDS[id].name} into your deck!`; } },
    ] },
  { art:"📬", title:"The Dead-Letter Office", body:"A thousand undelivered letters. One of them has your name on it.",
    options:[
      { label:"✉️ <b>Open your letter</b> — upgrade a random card, gain 40 stamps", run(){
          const pool = run.deck.filter(c => !c.upgraded);
          if (pool.length) pool[Math.floor(rng() * pool.length)].upgraded = true;
          run.gold += 40; return "Past-you left excellent advice and loose stamps."; } },
      { label:"🔥 <b>Burn the pile</b> — remove a starter card, heal 10 HP", run(){
          const idx = run.deck.findIndex(c => CARDS[c.id].rarity === "starter");
          if (idx >= 0) run.deck.splice(idx, 1);
          run.hp = Math.min(run.maxHp, run.hp + 10);
          return "The smoke spells thank-you in three languages."; } },
    ] },
];
function showEvent() {
  screen = "event"; syncTopbar();
  const ev = EVENTS[Math.floor(rng() * EVENTS.length)];
  stage.innerHTML = `<div class="panel-wrap"><div class="panel">
    <div class="big-emoji">${ev.art}</div><h2>${ev.title}</h2><p>${ev.body}</p>
    ${ev.options.map((o, i) => `<button class="option-btn" data-opt="${i}">${o.label}</button>`).join("")}
  </div></div>`;
  stage.querySelectorAll("[data-opt]").forEach(el => {
    el.onclick = () => {
      const msg = ev.options[Number(el.dataset.opt)].run();
      syncTopbar(); sfx.reward();
      stage.innerHTML = `<div class="panel-wrap"><div class="panel">
        <div class="big-emoji">${ev.art}</div><h2>${ev.title}</h2><p>${msg}</p>
        <button class="big-btn" id="event-done">Fly on →</button></div></div>`;
      document.getElementById("event-done").onclick = finishNode;
    };
  });
}

/* ---------------- endings ---------------- */
function runSummary() {
  const mins = Math.max(1, Math.round((Date.now() - run.startedAt) / 60000));
  return `Islands cleared: <b>${run.floor + 1}/9</b> · Foes scattered: <b>${run.kills}</b> ·
    Deck: <b>${run.deck.length} cards</b> · Relics: <b>${run.relics.length}</b> ·
    Stamps: <b>✦ ${run.gold}</b> · Time: <b>${mins} min</b>`;
}
function showVictory() {
  screen = "victory"; run.score += 1000 + run.hp * 10; sfx.win();
  stage.innerHTML = `<div class="panel-wrap"><div class="panel">
    <div class="big-emoji">💌🏆</div><h2>DELIVERED!</h2>
    <p>The Undeliverable Postmaster stamps your letter himself, weeping with respect.
       The storm route is open and every island gets its mail.</p>
    <p class="score-line">Final score: <b>${run.score}</b></p><p>${runSummary()}</p>
    <button class="big-btn" id="again">▶ Fly another run</button>
  </div></div>`;
  document.getElementById("again").onclick = () => { newRun(); showMap(); };
}
function showDefeat() {
  screen = "defeat";
  stage.innerHTML = `<div class="panel-wrap"><div class="panel">
    <div class="big-emoji">🪁💨</div><h2>Return to Sender…</h2>
    <p>Your kite folds, your satchel spills, and the storm keeps the letter — this time.</p>
    <p class="score-line">Score: <b>${run.score}</b></p><p>${runSummary()}</p>
    <button class="big-btn" id="again">▶ Try the route again</button>
  </div></div>`;
  document.getElementById("again").onclick = () => { newRun(); showMap(); };
}

/* ---------------- deck modal, keys, backdrop ---------------- */
function showDeckModal() {
  if (!run) return;
  const modal = document.getElementById("modal");
  document.getElementById("modal-card").innerHTML =
    `<h3>🃏 Your deck (${run.deck.length} cards)</h3>
     <div class="deck-grid">${run.deck.map(c => cardHTML(c)).join("")}</div>
     <p style="margin-top:12px"><button class="skip-btn" id="close-modal">Close</button></p>`;
  modal.classList.remove("hidden");
  document.getElementById("close-modal").onclick = () => modal.classList.add("hidden");
  modal.onclick = (e) => { if (e.target === modal) modal.classList.add("hidden"); };
}
document.getElementById("stat-deck").onclick = showDeckModal;
document.getElementById("stat-deck").style.cursor = "pointer";
document.getElementById("btn-map").onclick = () => {
  if (run && (screen === "battle")) toast("🗺 Finish this fight first, courier!");
  else if (run) showMap();
};
document.getElementById("btn-sound").onclick = (e) => {
  e.target.textContent = toggleMute() ? "♪̸" : "♪";
};
document.addEventListener("keydown", (e) => {
  if (screen !== "battle" || !battle || battle.over) {
    if (e.key.toLowerCase() === "m" && run && screen !== "title") showMap();
    return;
  }
  if (e.key >= "1" && e.key <= "9") {
    const card = battle.hand[Number(e.key) - 1];
    if (card) clickCard(card.uid);
  } else if (e.key.toLowerCase() === "e" || e.key === " ") {
    e.preventDefault(); doEndTurn();
  }
});
const canvas = document.getElementById("backdrop");
function resize() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  paintSky(canvas, performance.now() / 1000);
}
addEventListener("resize", resize);
resize();
setInterval(() => paintSky(canvas, performance.now() / 1000), 4000);

/* ---------------- screenshot demo states (#shot=…) ---------------- */
function demoRun() {
  newRun("thunder", 1);
  seed = 424242;
  run.hp = 54; run.gold = 187; run.floor = 5; run.kills = 11;
  run.deck.push(makeCard("cycloneMail"), makeCard("stormNeedle", true),
    makeCard("goldenRoute"), makeCard("anchorDrop"), makeCard("updraft"),
    makeCard("kiteDuel"), makeCard("mendingTape"));
  run.relics = [RELICS[0], RELICS[2], RELICS[4], RELICS[6]];
  run.potions = ["stormTea", "voltFlask", "inkBomb"];
  // walk the map to row 5 so done/available states read clearly
  let node = run.map.nodes.find(n => n.state === "available");
  for (let r = 0; r < 5 && node; r++) {
    unlockNext(run.map, node.id);
    node = run.map.nodes.find(n => n.state === "available" && n.row === r + 1);
  }
  pendingNode = run.map.nodes.find(n => n.row === 5) || run.map.nodes[0];
}
const shot = new URLSearchParams(location.hash.slice(1)).get("shot");
if (shot === "battle") {
  demoRun();
  pendingNode = { kind: "elite", row: 5, id: pendingNode.id };
  battle = startBattle(run, ["captainSquall", "inkImp", "stormEel"], rng);
  battle.turn = 3; battle.energy = 2; battle.heroBlock = 9; battle.heroStr = 2;
  battle.charge = 3;
  battle.foes[0].hp = 47; battle.foes[0].vuln = 2; battle.foes[0].moveIdx = 2;
  battle.foes[1].hp = 13; battle.foes[1].poison = 3; battle.foes[1].moveIdx = 0;
  battle.foes[2].hp = 24; battle.foes[2].weak = 1; battle.foes[2].moveIdx = 0;
  battle.hand = ["thunderSeal", "cycloneMail", "waxSeal", "kiteDuel", "staticPost", "tailwind"]
    .map((id, i) => makeCard(id, i === 2));
  battle.drawPile = run.deck.slice(0, 8);
  battle.discardPile = run.deck.slice(8, 13);
  battle.log = ["Played Static Post — Storm Charge 3/5.", "Captain Squall is Vulnerable.",
    "Ink Imp takes 3 Venom damage."];
  showBattle("💀 Elite crew — Captain Squall wants your satchel!");
} else if (shot === "map") {
  demoRun(); showMap();
} else if (shot === "reward") {
  demoRun();
  pendingNode = { kind: "elite", row: 5, id: pendingNode.id };
  showReward(58, true);
} else if (shot === "boss") {
  demoRun();
  run.floor = 8; run.hp = 41;
  pendingNode = { kind: "boss", row: 8, id: pendingNode.id };
  battle = startBattle(run, ["postmaster"], rng);
  battle.turn = 6; battle.energy = 3; battle.heroBlock = 14; battle.heroStr = 3;
  battle.charge = 4;
  battle.foes[0].hp = 88; battle.foes[0].vuln = 1; battle.foes[0].str = 4;
  battle.foes[0].moveIdx = 4;
  battle.hand = ["finalDelivery", "monsoon", "stormSail", "glassKite", "heldLetter", "secondStamp"]
    .map((id, i) => makeCard(id, i === 0));
  battle.drawPile = run.deck.slice(0, 6);
  battle.discardPile = run.deck.slice(6, 12);
  battle.log = ["Played Lightning Rod — Storm Charge 4/5.", "The Postmaster gains Strength.",
    "FINAL NOTICE is coming: block or die."];
  showBattle("👑 FINAL NOTICE — survive the Postmaster's stamp!");
} else {
  newRun(); showTitle();
}
