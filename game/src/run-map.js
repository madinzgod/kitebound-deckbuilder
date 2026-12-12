// The island route: 9 rows of floating post-islands ending at the boss.
// Nodes branch and merge; the courier picks one reachable island per row.
export const NODE_ART = {
  battle:"⚔️", elite:"💀", rest:"🏕️", shop:"🛒", event:"❓", treasure:"🎁", boss:"👑",
};
export const NODE_NAME = {
  battle:"Storm skirmish", elite:"Elite crew", rest:"Rest islet", shop:"Stamp shop",
  event:"Strange letter", treasure:"Lost parcel", boss:"The Undeliverable Postmaster",
};

export function generateMap(rng) {
  const rows = 9, cols = 4, nodes = [], edges = [];
  const kindsFor = (row) => {
    if (row === 0) return ["battle"];
    if (row === 4) return ["treasure", "rest", "event", "battle"];
    if (row === 7) return ["rest", "shop"];
    return ["battle","battle","battle","elite","event","shop","rest"];
  };
  for (let r = 0; r < rows; r++) {
    const count = r === rows - 1 ? 1 : 2 + Math.floor(rng() * 3); // 2..4 islands
    const usedCols = new Set();
    for (let i = 0; i < count; i++) {
      let col = r === rows - 1 ? 1.5 : Math.floor(rng() * cols);
      while (usedCols.has(col)) col = (col + 1) % cols;
      usedCols.add(col);
      const kinds = kindsFor(r);
      const kind = r === rows - 1 ? "boss" : kinds[Math.floor(rng() * kinds.length)];
      nodes.push({ id:`n${r}-${i}`, row:r, col, kind,
        x: 120 + col * 270 + (rng() * 70 - 35),
        y: 640 - r * 72, state: r === 0 ? "available" : "locked" });
    }
  }
  // connect each node to 1-2 nearest nodes in the next row
  for (let r = 0; r < rows - 1; r++) {
    const here = nodes.filter(n => n.row === r);
    const next = nodes.filter(n => n.row === r + 1);
    for (const a of here) {
      const sorted = [...next].sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x));
      edges.push([a.id, sorted[0].id]);
      if (sorted[1] && rng() < 0.55) edges.push([a.id, sorted[1].id]);
    }
    // guarantee every next-row node is reachable from somewhere
    for (const b of next) {
      if (!edges.some(([, to]) => to === b.id)) {
        const near = [...here].sort((p, q) => Math.abs(p.x - b.x) - Math.abs(q.x - b.x))[0];
        edges.push([near.id, b.id]);
      }
    }
  }
  return { nodes, edges, currentId: null };
}

export function unlockNext(map, fromId) {
  for (const n of map.nodes) if (n.state === "available") n.state = "locked";
  const from = map.nodes.find(n => n.id === fromId);
  if (from) from.state = "done";
  map.currentId = fromId;
  for (const [a, b] of map.edges) {
    if (a === fromId) {
      const target = map.nodes.find(n => n.id === b);
      if (target && target.state !== "done") target.state = "available";
    }
  }
}
