// Foes of the storm route: sprite crews, parcel pirates and the Postmaster.
// Each foe cycles a move pattern; the intent icon shows the next move honestly.
export const FOES = {
  puffSprite: { name:"Puff Sprite", art:"🌤️", hp:[16,20], tier:1,
    moves:[{kind:"atk", dmg:5, label:"⚔ 5"}, {kind:"atk", dmg:4, hits:2, label:"⚔ 4×2"},
           {kind:"buff", str:1, label:"⬆ Strength"}] },
  parcelPirate:{ name:"Parcel Pirate", art:"🏴‍☠️", hp:[24,30], tier:1,
    moves:[{kind:"atk", dmg:7, label:"⚔ 7"}, {kind:"def", block:8, label:"🛡 Block"},
           {kind:"atk", dmg:8, label:"⚔ 8"}] },
  inkImp:     { name:"Ink Imp", art:"🦑", hp:[18,24], tier:1,
    moves:[{kind:"atk", dmg:4, weak:1, label:"⚔ 4 + Weak"}, {kind:"atk", dmg:8, label:"⚔ 8"},
           {kind:"buff", str:2, label:"⬆ Strength"}] },
  hailHound:  { name:"Hail Hound", art:"🐺", hp:[28,36], tier:2,
    moves:[{kind:"atk", dmg:6, hits:2, label:"⚔ 6×2"}, {kind:"atk", dmg:11, label:"⚔ 11"},
           {kind:"def", block:10, label:"🛡 Block"}] },
  fogWitch:   { name:"Fog Witch", art:"🧙‍♀️", hp:[34,42], tier:2,
    moves:[{kind:"atk", dmg:6, vuln:1, label:"⚔ 6 + Vuln"}, {kind:"buff", str:2, label:"⬆ Strength"},
           {kind:"atk", dmg:13, label:"⚔ 13"}] },
  galeGolem:  { name:"Gale Golem", art:"🗿", hp:[44,54], tier:2,
    moves:[{kind:"def", block:14, label:"🛡 Block"}, {kind:"atk", dmg:14, label:"⚔ 14"},
           {kind:"atk", dmg:7, hits:2, label:"⚔ 7×2"}] },
  // elites
  captainSquall:{ name:"Captain Squall", art:"🦜", hp:[72,80], tier:3, elite:true,
    moves:[{kind:"atk", dmg:9, hits:2, label:"⚔ 9×2"}, {kind:"buff", str:2, label:"⬆ Strength"},
           {kind:"atk", dmg:20, label:"⚔ 20"}, {kind:"def", block:16, label:"🛡 Block"}] },
  stampCollector:{ name:"The Stamp Collector", art:"🎩", hp:[84,92], tier:3, elite:true,
    moves:[{kind:"atk", dmg:12, weak:1, label:"⚔ 12 + Weak"}, {kind:"atk", dmg:8, hits:3, label:"⚔ 8×3"},
           {kind:"buff", str:3, label:"⬆ Strength"}] },
  stormEel:   { name:"Storm Eel", art:"⚡", hp:[30,38], tier:2,
    moves:[{kind:"atk", dmg:5, hits:3, label:"⚔ 5×3"}, {kind:"buff", str:2, label:"⬆ Strength"},
           {kind:"atk", dmg:12, label:"⚔ 12"}] },
  mailMimic:  { name:"Mail Mimic", art:"📦", hp:[38,46], tier:2,
    moves:[{kind:"atk", dmg:10, label:"⚔ 10"}, {kind:"def", block:12, label:"🛡 Block"},
           {kind:"atk", dmg:7, weak:1, label:"⚔ 7 + Weak"}] },
  thunderRoc: { name:"Thunder Roc", art:"🦅", hp:[88,98], tier:3, elite:true,
    moves:[{kind:"atk", dmg:11, hits:2, label:"⚔ 11×2"}, {kind:"atk", dmg:18, vuln:1, label:"⚔ 18 + Vuln"},
           {kind:"buff", str:2, label:"⬆ Strength"}] },
  // boss
  postmaster: { name:"The Undeliverable Postmaster", art:"👹", hp:[132,132], tier:4, boss:true,
    moves:[{kind:"atk", dmg:13, label:"⚔ 13"}, {kind:"buff", str:2, label:"⬆ Strength"},
           {kind:"atk", dmg:8, hits:3, label:"⚔ 8×3"}, {kind:"def", block:18, label:"🛡 Block"},
           {kind:"atk", dmg:22, label:"⚔ 22 — FINAL NOTICE"}] },
};

export function spawnFoe(id, rng, floorScale = 0) {
  const base = FOES[id];
  const hp = Math.round(base.hp[0] + rng() * (base.hp[1] - base.hp[0]) + floorScale);
  return {
    id, name: base.name, art: base.art, boss: !!base.boss, elite: !!base.elite,
    hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, poison: 0,
    moves: base.moves, moveIdx: Math.floor(rng() * base.moves.length),
  };
}
export function currentMove(foe) { return foe.moves[foe.moveIdx % foe.moves.length]; }

export function encounterFor(nodeKind, row, rng) {
  if (nodeKind === "boss") return ["postmaster"];
  if (nodeKind === "elite") {
    const elites = ["captainSquall", "stampCollector", "thunderRoc"];
    const pick = elites[Math.floor(rng() * elites.length)];
    return rng() < 0.45 ? [pick, "inkImp"] : [pick];
  }
  const early = [["puffSprite"], ["inkImp"], ["parcelPirate"], ["puffSprite","inkImp"]];
  const mid = [["hailHound"], ["fogWitch"], ["parcelPirate","inkImp"], ["galeGolem"],
               ["hailHound","puffSprite"], ["fogWitch","inkImp"], ["stormEel"],
               ["mailMimic"], ["stormEel","puffSprite"]];
  const late = [["galeGolem","inkImp"], ["hailHound","fogWitch"], ["galeGolem"],
                ["fogWitch","hailHound"], ["parcelPirate","hailHound"],
                ["mailMimic","stormEel"], ["galeGolem","fogWitch"]];
  const table = row <= 2 ? early : row <= 5 ? mid : late;
  return table[Math.floor(rng() * table.length)];
}
