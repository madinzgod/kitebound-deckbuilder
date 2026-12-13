// Painted storm-dusk backdrop: deep teal storm sky over a gold horizon,
// lightning-lit cloud banks, floating post-islands, rain streaks and kite
// strings. Pure canvas, redrawn on resize with a slow cloud drift.
export function paintSky(canvas, t = 0) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#123a5c");
  grad.addColorStop(0.38, "#1d6a8c");
  grad.addColorStop(0.68, "#7fc4c9");
  grad.addColorStop(0.88, "#ffd9a0");
  grad.addColorStop(1, "#ffb877");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // storm cloud ceiling with a lightning glow
  ctx.fillStyle = "rgba(13,38,64,.55)";
  for (let x = -60; x < W + 80; x += 92) {
    ctx.beginPath();
    ctx.arc(x + Math.sin(x * 0.01 + t * 0.2) * 8, 6, 74, 0, 7); ctx.fill();
  }
  const glow = ctx.createRadialGradient(W * 0.3, H * 0.1, 10, W * 0.3, H * 0.1, 340);
  glow.addColorStop(0, "rgba(255,240,170,.5)");
  glow.addColorStop(1, "rgba(255,240,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H * 0.6);
  ctx.strokeStyle = "rgba(255,243,176,.85)"; ctx.lineWidth = 3; ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W * 0.3, 30); ctx.lineTo(W * 0.285, 92); ctx.lineTo(W * 0.305, 92);
  ctx.lineTo(W * 0.275, 168); ctx.stroke();

  // rain streaks slanting through the storm light
  ctx.strokeStyle = "rgba(220,245,255,.28)"; ctx.lineWidth = 1.6;
  for (let i = 0; i < 70; i++) {
    const rx = (i * 173 + t * 260) % (W + 60) - 30;
    const ry = (i * 211 + t * 520) % H;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 7, ry + 22); ctx.stroke();
  }

  // sun with a stamp-ring halo
  const sx = W * 0.84, sy = H * 0.16;
  ctx.fillStyle = "rgba(255,183,3,.35)";
  ctx.beginPath(); ctx.arc(sx, sy, 86, 0, 7); ctx.fill();
  ctx.fillStyle = "#ffb703";
  ctx.beginPath(); ctx.arc(sx, sy, 54, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(255,246,227,.9)"; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.arc(sx, sy, 70, 0, 7); ctx.stroke();
  ctx.setLineDash([]);

  // distant island silhouettes with tiny post houses
  const islands = [
    [0.08, 0.34, 150], [0.30, 0.22, 110], [0.55, 0.30, 180],
    [0.72, 0.48, 120], [0.16, 0.58, 200], [0.92, 0.62, 170],
  ];
  for (const [fx, fy, w] of islands) {
    const x = fx * W, y = fy * H;
    ctx.fillStyle = "rgba(16,58,84,.62)";
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x + w * 0.18, y + w * 0.42); ctx.lineTo(x - w * 0.1, y + w * 0.5);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(42,157,92,.75)";
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, 13, 0, 0, 7); ctx.fill();
    ctx.fillStyle = "rgba(255,246,227,.95)";
    ctx.fillRect(x - 13, y - 26, 26, 24);
    ctx.fillStyle = "#ff6b4a";
    ctx.beginPath(); ctx.moveTo(x - 18, y - 26); ctx.lineTo(x, y - 42);
    ctx.lineTo(x + 18, y - 26); ctx.closePath(); ctx.fill();
  }

  // clouds drifting with t
  ctx.fillStyle = "rgba(240,248,255,.82)";
  for (let i = 0; i < 14; i++) {
    const seed = i * 197.3;
    const cx = ((seed + t * (6 + (i % 4) * 3)) % (W + 320)) - 160;
    const cy = 40 + (seed % (H * 0.72));
    const s = 0.7 + (i % 5) * 0.22;
    for (const [dx, dy, r] of [[0, 0, 34], [36, 6, 26], [-38, 8, 24], [12, -14, 26]]) {
      ctx.beginPath(); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, 7); ctx.fill();
    }
  }

  // kite strings arcing across the sky
  ctx.strokeStyle = "rgba(23,50,74,.4)"; ctx.lineWidth = 1.6;
  for (const [x1, y1, x2, y2] of [[0.05, 0.9, 0.34, 0.3], [0.98, 0.85, 0.66, 0.24]]) {
    ctx.beginPath(); ctx.moveTo(x1 * W, y1 * H);
    ctx.quadraticCurveTo(W * 0.5, H * 0.55, x2 * W, y2 * H); ctx.stroke();
    const kx = x2 * W, ky = y2 * H;
    ctx.fillStyle = "#ff6b4a";
    ctx.beginPath(); ctx.moveTo(kx, ky - 20); ctx.lineTo(kx + 15, ky);
    ctx.lineTo(kx, ky + 24); ctx.lineTo(kx - 15, ky); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffb703";
    ctx.beginPath(); ctx.moveTo(kx, ky - 20); ctx.lineTo(kx + 15, ky);
    ctx.lineTo(kx, ky); ctx.closePath(); ctx.fill();
  }

  // distant mail-birds riding the same wind as the courier
  ctx.strokeStyle = "rgba(23,50,74,.65)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const bx = ((i * 263 + t * 14) % (W + 120)) - 60;
    const by = 90 + (i * 71) % 240, flap = Math.sin(t * 3 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(bx - 13, by + flap); ctx.quadraticCurveTo(bx - 4, by - 6, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 6, bx + 13, by + flap);
    ctx.stroke();
  }

  // foreground cloud bank the arena stands on
  ctx.fillStyle = "rgba(238,246,252,.97)";
  for (let x = -40; x < W + 60; x += 74) {
    ctx.beginPath(); ctx.arc(x, H - 118 + Math.sin(x * 0.02) * 10, 58, 0, 7); ctx.fill();
  }
  ctx.fillRect(0, H - 112, W, 112);
}
