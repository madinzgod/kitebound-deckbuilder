// Card pool for Kitebound. Every card is data; battle.js interprets the fields.
// dmg/hits: attack damage. block: gain block. draw/energy/heal: resources.
// vuln/weak/poison: debuffs on the target. str: strength. all: hits every foe.
// exhaust: leaves the fight. selfDmg: price paid in health.
export const CARDS = {
  // ---- starter deck ----
  gustSlash:  {name:"Gust Slash",   type:"attack", cost:1, art:"🪁", rarity:"starter", dmg:7,
               text:"Deal <b>7</b> damage.", up:{dmg:10, text:"Deal <b>10</b> damage."}},
  paperGuard: {name:"Paper Guard",  type:"skill",  cost:1, art:"✉️", rarity:"starter", block:6,
               text:"Gain <b>6</b> Block.", up:{block:9, text:"Gain <b>9</b> Block."}},
  tailwind:   {name:"Tailwind",     type:"skill",  cost:0, art:"🌬️", rarity:"starter", draw:1,
               text:"Draw <b>1</b> card.", up:{draw:2, text:"Draw <b>2</b> cards."}},
  // ---- common ----
  stampede:   {name:"Stampede Post",type:"attack", cost:1, art:"🐎", rarity:"common", dmg:4, hits:2,
               text:"Deal <b>4</b> damage twice.", up:{dmg:6, text:"Deal <b>6</b> damage twice."}},
  inkSplash:  {name:"Ink Splash",   type:"attack", cost:1, art:"🖋️", rarity:"common", dmg:5, weak:1,
               text:"Deal <b>5</b> damage. Apply <b>1 Weak</b>.",
               up:{dmg:7, weak:2, text:"Deal <b>7</b> damage. Apply <b>2 Weak</b>."}},
  waxSeal:    {name:"Wax Seal",     type:"skill",  cost:1, art:"🔴", rarity:"common", block:7, vuln:1,
               text:"Gain <b>7</b> Block. Apply <b>1 Vulnerable</b> to a foe.",
               up:{block:10, vuln:2, text:"Gain <b>10</b> Block. Apply <b>2 Vulnerable</b>."}},
  parcelToss: {name:"Parcel Toss",  type:"attack", cost:2, art:"📦", rarity:"common", dmg:12,
               text:"Deal <b>12</b> damage.", up:{dmg:16, text:"Deal <b>16</b> damage."}},
  kiteShield: {name:"Kite Shield",  type:"skill",  cost:2, art:"🛡️", rarity:"common", block:12,
               text:"Gain <b>12</b> Block.", up:{block:16, text:"Gain <b>16</b> Block."}},
  secondStamp:{name:"Second Stamp", type:"skill",  cost:1, art:"🎟️", rarity:"common", draw:2,
               text:"Draw <b>2</b> cards.", up:{draw:3, text:"Draw <b>3</b> cards."}},
  ribbonCut:  {name:"Ribbon Cut",   type:"attack", cost:0, art:"✂️", rarity:"common", dmg:4,
               text:"Deal <b>4</b> damage.", up:{dmg:7, text:"Deal <b>7</b> damage."}},
  cloudCover: {name:"Cloud Cover",  type:"skill",  cost:1, art:"☁️", rarity:"common", block:4, draw:1,
               text:"Gain <b>4</b> Block. Draw <b>1</b> card.",
               up:{block:7, draw:1, text:"Gain <b>7</b> Block. Draw <b>1</b> card."}},
  // ---- uncommon ----
  cycloneMail:{name:"Cyclone Mail", type:"attack", cost:2, art:"🌀", rarity:"uncommon", dmg:7, all:true,
               text:"Deal <b>7</b> damage to <b>ALL</b> foes.",
               up:{dmg:10, text:"Deal <b>10</b> damage to <b>ALL</b> foes."}},
  stormNeedle:{name:"Storm Needle", type:"attack", cost:1, art:"⚡", rarity:"uncommon", dmg:3, poison:3,
               text:"Deal <b>3</b> damage. Apply <b>3 Venom</b>.",
               up:{dmg:5, poison:4, text:"Deal <b>5</b> damage. Apply <b>4 Venom</b>."}},
  updraft:    {name:"Updraft",      type:"skill",  cost:0, art:"🎈", rarity:"uncommon", energy:1, exhaust:true,
               text:"Gain <b>1</b> Energy. <b>Exhaust</b>.",
               up:{energy:2, text:"Gain <b>2</b> Energy. <b>Exhaust</b>."}},
  expressLine:{name:"Express Line", type:"skill",  cost:1, art:"🚀", rarity:"uncommon", draw:2, energy:1, exhaust:true,
               text:"Draw <b>2</b> cards. Gain <b>1</b> Energy. <b>Exhaust</b>.",
               up:{draw:3, energy:1, text:"Draw <b>3</b> cards. Gain <b>1</b> Energy. <b>Exhaust</b>."}},
  anchorDrop: {name:"Anchor Drop",  type:"attack", cost:2, art:"⚓", rarity:"uncommon", dmg:10, vuln:2,
               text:"Deal <b>10</b> damage. Apply <b>2 Vulnerable</b>.",
               up:{dmg:14, vuln:3, text:"Deal <b>14</b> damage. Apply <b>3 Vulnerable</b>."}},
  mendingTape:{name:"Mending Tape", type:"skill",  cost:1, art:"🩹", rarity:"uncommon", heal:5, exhaust:true,
               text:"Heal <b>5</b> HP. <b>Exhaust</b>.",
               up:{heal:9, text:"Heal <b>9</b> HP. <b>Exhaust</b>."}},
  kiteDuel:   {name:"Kite Duel",    type:"attack", cost:1, art:"⚔️", rarity:"uncommon", dmg:5, hits:3,
               text:"Deal <b>5</b> damage <b>3</b> times.",
               up:{dmg:6, hits:3, text:"Deal <b>6</b> damage <b>3</b> times."}},
  posthorn:   {name:"Posthorn Blast",type:"skill", cost:1, art:"📯", rarity:"uncommon", weak:2, all:true, block:4,
               text:"Apply <b>2 Weak</b> to ALL foes. Gain <b>4</b> Block.",
               up:{weak:3, block:6, text:"Apply <b>3 Weak</b> to ALL foes. Gain <b>6</b> Block."}},
  skyhook:    {name:"Skyhook",      type:"attack", cost:1, art:"🪝", rarity:"uncommon", dmg:8, draw:1,
               text:"Deal <b>8</b> damage. Draw <b>1</b> card.",
               up:{dmg:11, draw:2, text:"Deal <b>11</b> damage. Draw <b>2</b> cards."}},
  // ---- rare ----
  thunderSeal:{name:"Thunder Seal", type:"attack", cost:3, art:"🌩️", rarity:"rare", dmg:24,
               text:"Deal <b>24</b> damage.", up:{dmg:32, text:"Deal <b>32</b> damage."}},
  monsoon:    {name:"Monsoon Season",type:"attack",cost:3, art:"🌊", rarity:"rare", dmg:14, all:true, vuln:1,
               text:"Deal <b>14</b> damage and <b>1 Vulnerable</b> to ALL foes.",
               up:{dmg:18, vuln:2, text:"Deal <b>18</b> damage and <b>2 Vulnerable</b> to ALL foes."}},
  goldenRoute:{name:"Golden Route", type:"power",  cost:2, art:"🧭", rarity:"rare", str:2,
               text:"Gain <b>2 Strength</b> for this fight.",
               up:{str:3, text:"Gain <b>3 Strength</b> for this fight."}},
  stormSail:  {name:"Storm Sail",   type:"power",  cost:1, art:"⛵", rarity:"rare", str:1, block:6,
               text:"Gain <b>1 Strength</b> and <b>6</b> Block.",
               up:{str:2, block:8, text:"Gain <b>2 Strength</b> and <b>8</b> Block."}},
  finalDelivery:{name:"Final Delivery",type:"attack",cost:2, art:"💌", rarity:"rare", dmg:16, heal:4,
               text:"Deal <b>16</b> damage. Heal <b>4</b> HP.",
               up:{dmg:22, heal:6, text:"Deal <b>22</b> damage. Heal <b>6</b> HP."}},
  glassKite:  {name:"Glass Kite",   type:"attack", cost:0, art:"💎", rarity:"rare", dmg:11, selfDmg:3, exhaust:true,
               text:"Deal <b>11</b> damage. Lose <b>3</b> HP. <b>Exhaust</b>.",
               up:{dmg:16, selfDmg:3, text:"Deal <b>16</b> damage. Lose <b>3</b> HP. <b>Exhaust</b>."}},
  auroraPost: {name:"Aurora Post",  type:"skill",  cost:2, art:"🌌", rarity:"rare", draw:3, energy:1,
               text:"Draw <b>3</b> cards. Gain <b>1</b> Energy.",
               up:{draw:4, energy:2, text:"Draw <b>4</b> cards. Gain <b>2</b> Energy."}},
  letterBomb: {name:"Letter Bomb",  type:"attack", cost:1, art:"🧨", rarity:"uncommon", dmg:6, all:true, exhaust:true,
               text:"Deal <b>6</b> damage to <b>ALL</b> foes. <b>Exhaust</b>.",
               up:{dmg:9, text:"Deal <b>9</b> damage to <b>ALL</b> foes. <b>Exhaust</b>."}},
  harborBell: {name:"Harbor Bell",  type:"skill",  cost:1, art:"🛎️", rarity:"common", block:6, energy:1, exhaust:true,
               text:"Gain <b>6</b> Block and <b>1</b> Energy. <b>Exhaust</b>.",
               up:{block:9, energy:1, text:"Gain <b>9</b> Block and <b>1</b> Energy. <b>Exhaust</b>."}},
};

export const STARTER_DECK = [
  "gustSlash","gustSlash","gustSlash","gustSlash","gustSlash",
  "paperGuard","paperGuard","paperGuard","paperGuard","tailwind",
];

let uid = 0;
export function makeCard(id, upgraded = false) {
  return { uid: ++uid, id, upgraded };
}
export function cardDef(card) {
  const base = CARDS[card.id];
  return card.upgraded && base.up ? { ...base, ...base.up } : base;
}
export function needsTarget(card) {
  const d = cardDef(card);
  return (d.type === "attack" && !d.all) || (d.vuln && !d.all && d.type === "skill");
}
export function draftChoices(rng, count = 3, rareBoost = 0) {
  const pool = Object.entries(CARDS).filter(([, c]) => c.rarity !== "starter");
  const picks = [];
  while (picks.length < count) {
    const roll = rng();
    const want = roll < 0.10 + rareBoost ? "rare" : roll < 0.45 ? "uncommon" : "common";
    const tier = pool.filter(([, c]) => c.rarity === want);
    const [id] = tier[Math.floor(rng() * tier.length)];
    if (!picks.includes(id)) picks.push(id);
  }
  return picks;
}
export const RELICS = [
  { id:"brassCompass", art:"🧭", name:"Brass Compass", text:"+1 Energy on turn 1 of each fight." },
  { id:"waxHeart",     art:"❤️", name:"Wax Heart",     text:"Heal 4 HP after every fight." },
  { id:"stormBell",    art:"🔔", name:"Storm Bell",    text:"Start each fight with 8 Block." },
  { id:"gildedStamp",  art:"✦",  name:"Gilded Stamp",  text:"Foes drop 40% more stamps." },
  { id:"paperCrane",   art:"🕊️", name:"Paper Crane",   text:"Draw 1 extra card on turn 1." },
  { id:"ironKite",     art:"🪁", name:"Iron Kite",     text:"Start each fight with 1 Strength." },
];
