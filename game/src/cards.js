// Card pool for Kitebound: 45 cards, three archetypes (Tailwind draw,
// Thunder charge, Waxguard block). Every card is data; battle.js interprets
// the fields. dmg/hits: attack damage. block: gain block. draw/energy/heal:
// resources. vuln/weak/poison: debuffs. str: strength. all: hits every foe.
// exhaust: leaves the fight. selfDmg: price in health. charge: Storm Charge
// gained (attacks deal +1 per Charge, max 5). retain: stays in hand at
// end of turn. arch: which archetype the draft synergy tag shows.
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
  // ---- Thunder archetype: build Storm Charge, cash it in ----
  staticPost: {name:"Static Post",  type:"skill",  cost:0, art:"⚡", rarity:"common", charge:2, arch:"thunder",
               text:"Gain <b>2 Storm Charge</b>.", up:{charge:3, text:"Gain <b>3 Storm Charge</b>."}},
  voltParcel: {name:"Volt Parcel",  type:"attack", cost:1, art:"📦", rarity:"common", dmg:6, charge:1, arch:"thunder",
               text:"Deal <b>6</b> damage. Gain <b>1 Charge</b>.",
               up:{dmg:9, charge:1, text:"Deal <b>9</b> damage. Gain <b>1 Charge</b>."}},
  lightningRod:{name:"Lightning Rod",type:"power", cost:1, art:"🗼", rarity:"uncommon", charge:2, block:4, arch:"thunder",
               text:"Gain <b>2 Charge</b> and <b>4</b> Block.",
               up:{charge:3, block:6, text:"Gain <b>3 Charge</b> and <b>6</b> Block."}},
  thunderclap:{name:"Thunderclap",  type:"attack", cost:2, art:"🌩️", rarity:"uncommon", dmg:9, all:true, arch:"thunder",
               text:"Deal <b>9</b> damage to <b>ALL</b> foes. <b>Charge</b> boosts this.",
               up:{dmg:13, text:"Deal <b>13</b> damage to <b>ALL</b> foes. <b>Charge</b> boosts this."}},
  stormCell:  {name:"Storm Cell",   type:"power",  cost:2, art:"🌀", rarity:"rare", charge:4, str:1, arch:"thunder",
               text:"Gain <b>4 Charge</b> and <b>1 Strength</b>.",
               up:{charge:5, str:2, text:"Gain <b>5 Charge</b> and <b>2 Strength</b>."}},
  // ---- Tailwind archetype: draw, retain, cycle ----
  featherPost:{name:"Feather Post", type:"skill",  cost:0, art:"🪶", rarity:"common", draw:1, retain:true, arch:"tailwind",
               text:"Draw <b>1</b> card. <b>Retain</b>.", up:{draw:2, text:"Draw <b>2</b> cards. <b>Retain</b>."}},
  jetstream:  {name:"Jetstream",    type:"skill",  cost:1, art:"🌬️", rarity:"uncommon", draw:2, energy:1, arch:"tailwind",
               text:"Draw <b>2</b> cards. Gain <b>1</b> Energy.",
               up:{draw:3, energy:1, text:"Draw <b>3</b> cards. Gain <b>1</b> Energy."}},
  paperFlurry:{name:"Paper Flurry", type:"attack", cost:1, art:"✉️", rarity:"uncommon", dmg:3, hits:2, draw:1, arch:"tailwind",
               text:"Deal <b>3</b> damage twice. Draw <b>1</b>.",
               up:{dmg:4, draw:1, text:"Deal <b>4</b> damage twice. Draw <b>1</b>."}},
  heldLetter: {name:"Held Letter",  type:"attack", cost:2, art:"💌", rarity:"rare", dmg:18, retain:true, arch:"tailwind",
               text:"Deal <b>18</b> damage. <b>Retain</b>.",
               up:{dmg:25, text:"Deal <b>25</b> damage. <b>Retain</b>."}},
  // ---- Waxguard archetype: block that bites back ----
  waxWall:    {name:"Wax Wall",     type:"skill",  cost:1, art:"🧱", rarity:"common", block:9, retain:true, arch:"waxguard",
               text:"Gain <b>9</b> Block. <b>Retain</b>.", up:{block:13, text:"Gain <b>13</b> Block. <b>Retain</b>."}},
  sealSlam:   {name:"Seal Slam",    type:"attack", cost:1, art:"🔴", rarity:"uncommon", dmg:7, block:5, arch:"waxguard",
               text:"Deal <b>7</b> damage. Gain <b>5</b> Block.",
               up:{dmg:10, block:7, text:"Deal <b>10</b> damage. Gain <b>7</b> Block."}},
  ironEnvelope:{name:"Iron Envelope",type:"skill", cost:2, art:"🛡️", rarity:"uncommon", block:14, draw:1, arch:"waxguard",
               text:"Gain <b>14</b> Block. Draw <b>1</b>.",
               up:{block:19, draw:1, text:"Gain <b>19</b> Block. Draw <b>1</b>."}},
  fortressPost:{name:"Fortress Post",type:"power", cost:2, art:"🏰", rarity:"rare", block:10, str:1, arch:"waxguard",
               text:"Gain <b>10</b> Block and <b>1 Strength</b>.",
               up:{block:14, str:2, text:"Gain <b>14</b> Block and <b>2 Strength</b>."}},
  // ---- wild cards ----
  moonStamp:  {name:"Moon Stamp",   type:"skill",  cost:1, art:"🌙", rarity:"uncommon", heal:4, draw:1,
               text:"Heal <b>4</b> HP. Draw <b>1</b>.", up:{heal:7, draw:1, text:"Heal <b>7</b> HP. Draw <b>1</b>."}},
  sunPost:    {name:"Sun Post",     type:"attack", cost:2, art:"☀️", rarity:"rare", dmg:12, vuln:2,
               text:"Deal <b>12</b> damage. Apply <b>2 Vulnerable</b>.",
               up:{dmg:17, vuln:3, text:"Deal <b>17</b> damage. Apply <b>3 Vulnerable</b>."}},
  skeletonKey:{name:"Skeleton Key", type:"skill",  cost:0, art:"🗝️", rarity:"rare", energy:2, exhaust:true,
               text:"Gain <b>2</b> Energy. <b>Exhaust</b>.",
               up:{energy:3, text:"Gain <b>3</b> Energy. <b>Exhaust</b>."}},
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
  { id:"copperRod",    art:"⚡", name:"Copper Rod",    text:"Start each fight with 2 Storm Charge." },
  { id:"featherSatchel",art:"🪶", name:"Feather Satchel", text:"Draw 1 extra card every turn." },
  { id:"waxAegis",     art:"🛡️", name:"Wax Aegis",     text:"Block no longer resets at end of turn (halved instead)." },
  { id:"postmastersKey",art:"🗝️", name:"Postmaster's Key", text:"Shops are 25% cheaper; +20 stamps now." },
];
export const ARCHETYPES = {
  tailwind: { name:"Tailwind", icon:"🌬️", text:"Draw and Retain: cycle to your best cards.",
              start:["featherPost","secondStamp"] },
  thunder:  { name:"Thunder",  icon:"⚡", text:"Storm Charge: every Charge adds +1 to your attacks.",
              start:["staticPost","voltParcel"] },
  waxguard: { name:"Waxguard", icon:"🛡️", text:"Block that bites: outlast every intent.",
              start:["waxWall","sealSlam"] },
};
export const POTIONS = {
  stormTea:  { name:"Storm Tea",  icon:"🍵", text:"Heal 14 HP" },
  voltFlask: { name:"Volt Flask", icon:"⚡", text:"+2 Energy, +2 Charge" },
  inkBomb:   { name:"Ink Bomb",   icon:"🧪", text:"10 damage to ALL foes" },
};
