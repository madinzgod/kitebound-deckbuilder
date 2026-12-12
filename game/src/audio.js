// Tiny WebAudio synth: paper whooshes, stamp thumps, chime rewards. No files.
let ctx = null, muted = false;
function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type = "sine", vol = 0.16, slideTo = null, delay = 0) {
  if (muted) return;
  try {
    const a = ac(), t = a.currentTime + delay;
    const osc = a.createOscillator(), gain = a.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(a.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* audio is decoration */ }
}
export const sfx = {
  card()  { tone(520, 0.14, "triangle", 0.14, 880); },
  hit()   { tone(180, 0.16, "square", 0.12, 70); tone(90, 0.2, "sine", 0.2, 45); },
  block() { tone(320, 0.18, "triangle", 0.15, 240); },
  hurt()  { tone(240, 0.25, "sawtooth", 0.13, 110); },
  draw()  { tone(700, 0.09, "sine", 0.08, 980); },
  gold()  { tone(1180, 0.12, "sine", 0.13); tone(1560, 0.18, "sine", 0.13, null, 0.09); },
  reward(){ [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.22, "triangle", 0.15, null, i * 0.1)); },
  death() { tone(420, 0.7, "sawtooth", 0.14, 60); },
  win()   { [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.34, "triangle", 0.16, null, i * 0.13)); },
  click() { tone(840, 0.06, "sine", 0.08); },
  turn()  { tone(440, 0.16, "triangle", 0.12, 660); },
};
export function toggleMute() { muted = !muted; return muted; }
