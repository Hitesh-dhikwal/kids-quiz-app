// -----------------------------
// src/utils/playTone.js
// -----------------------------
export function playTone(type = 'success') {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    if (type === 'success') o.frequency.value = 880;
    else if (type === 'fail') o.frequency.value = 220;
    else o.frequency.value = 440;
    g.gain.value = 0.05;
    o.start();
    setTimeout(() => { o.stop(); ctx.close(); }, 150);
  } catch (e) {}
}