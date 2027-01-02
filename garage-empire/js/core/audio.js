// Alle Geräusche und die Musik werden live erzeugt (WebAudio) – keine Dateien, keine Lizenzen.
import { S } from './state.js';
let A, out, mus, nb, last = {};
export function unlock() {
  if (!A) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; A = new C(); const c = A.createDynamicsCompressor(); c.connect(A.destination); out = A.createGain(); out.gain.value = .5; out.connect(c); mus = A.createGain(); mus.gain.value = 0; mus.connect(c); nb = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; music(); apply(); }
  if (A.state === 'suspended' && !document.hidden) A.resume();
}
export function apply() { if (!A) return; out.gain.setTargetAtTime(S.set.sound ? .5 : 0, A.currentTime, .05); mus.gain.setTargetAtTime(S.set.music ? .16 : 0, A.currentTime, .3); }
document.addEventListener('visibilitychange', () => { if (A) document.hidden ? A.suspend() : A.resume(); });
function tone(f, d, o = {}) { const t = A.currentTime + (o.at || 0), q = A.createOscillator(), g = A.createGain(); q.type = o.type || 'sine'; q.frequency.setValueAtTime(f, t); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v ?? .2, t + (o.a ?? .006)); g.gain.exponentialRampToValueAtTime(.0006, t + d); let n = q; if (o.lp) { const l = A.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.lp; q.connect(l); n = l; } n.connect(g); g.connect(o.bus || out); q.start(t); q.stop(t + d + .03); }
function noise(d, o = {}) { const t = A.currentTime + (o.at || 0), q = A.createBufferSource(), g = A.createGain(), l = A.createBiquadFilter(); q.buffer = nb; q.loop = true; l.type = o.type || 'bandpass'; l.frequency.setValueAtTime(o.f || 1200, t); if (o.to) l.frequency.exponentialRampToValueAtTime(o.to, t + d); l.Q.value = o.q ?? .8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(o.v ?? .15, t + (o.a ?? .01)); g.gain.exponentialRampToValueAtTime(.0006, t + d); q.connect(l); l.connect(g); g.connect(o.bus || out); q.start(t, Math.random() * .5); q.stop(t + d + .03); }
const FXS = {
  coin: () => { tone(988, .09, { type: 'square', v: .05 }); tone(1319, .26, { type: 'square', v: .05, at: .07 }); tone(2637, .18, { v: .04, at: .07 }); },
  tap: () => tone(520, .07, { type: 'triangle', v: .16, to: 760 }), back: () => tone(520, .08, { type: 'triangle', v: .12, to: 340 }), no: () => { tone(190, .12, { type: 'square', v: .05 }); tone(150, .16, { type: 'square', v: .05, at: .09 }); },
  up: () => { [523, 659, 784].forEach((f, i) => tone(f, .14, { type: 'triangle', v: .15, at: i * .045 })); noise(.12, { f: 5000, v: .03 }); },
  tier: () => { [392, 523, 659, 784, 1047].forEach((f, i) => { tone(f, .3, { type: 'triangle', v: .16, at: i * .07 }); tone(f * 2, .25, { v: .05, at: i * .07 }); }); noise(.5, { f: 3000, to: 9000, v: .05, at: .2 }); },
  build: () => { noise(.35, { type: 'lowpass', f: 300, v: .5 }); tone(70, .4, { v: .4, to: 38 }); [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .45, { type: 'triangle', v: .15, at: .25 + i * .09 })); },
  hire: () => { [659, 784, 988].forEach((f, i) => tone(f, .16, { type: 'square', v: .05, at: i * .08 })); },
  gun: () => { for (let i = 0; i < 6; i++) noise(.045, { f: 2100, v: .07, at: i * .05, q: 3 }); tone(210, .3, { type: 'sawtooth', v: .035, to: 320, lp: 900 }); },
  wrench: () => { tone(1750, .05, { type: 'square', v: .025 }); tone(2300, .09, { v: .05, at: .01 }); }, weld: () => noise(.3, { f: 4200, v: .045, q: 2 }), hum: () => tone(440, .4, { v: .03, to: 660 }), vac: () => noise(.5, { f: 700, v: .05, a: .1, q: 1.5 }), buff: () => tone(150, .45, { type: 'sawtooth', v: .03, lp: 600, a: .08, to: 175 }), spray: () => noise(.4, { f: 6000, v: .04, a: .05 }),
  water: () => noise(.55, { f: 1500, v: .07, a: .08, to: 2600 }), squeak: () => tone(900 + Math.random() * 500, .09, { v: .05, to: 1700 }), pop: () => tone(400 + Math.random() * 300, .06, { v: .08, to: 900 }),
  engine: () => { tone(62, .7, { type: 'sawtooth', v: .1, to: 120, lp: 420, a: .05 }); tone(93, .7, { type: 'square', v: .03, to: 180, lp: 380, a: .05 }); }, rev: () => { tone(80, .9, { type: 'sawtooth', v: .17, to: 290, lp: 900, a: .05 }); tone(121, .9, { type: 'sawtooth', v: .1, to: 440, lp: 900, a: .05 }); tone(260, .7, { type: 'sawtooth', v: .1, to: 90, lp: 700, at: .8 }); },
  honk: () => { for (const f of [392, 494]) { tone(f, .13, { type: 'square', v: .05, lp: 1800 }); tone(f, .2, { type: 'square', v: .05, at: .17, lp: 1800 }); } }, door: () => { noise(.4, { type: 'lowpass', f: 380, v: .12, a: .04, to: 700 }); }, lift: () => tone(110, .6, { type: 'sawtooth', v: .03, to: 160, lp: 500, a: .1 }),
  rare: () => { [659, 831, 988, 1319, 1661].forEach((f, i) => { tone(f, .5, { type: 'triangle', v: .13, at: i * .08 }); tone(f * 1.5, .4, { v: .04, at: i * .08 }); }); }, fanfare: () => { [[523, 0], [523, .12], [523, .24], [698, .36], [880, .36], [784, .6], [1047, .72], [1319, .72]].forEach(([f, a]) => { tone(f, .42, { type: 'triangle', v: .16, at: a }); tone(f, .3, { type: 'square', v: .025, at: a }); }); }, swoosh: () => noise(.35, { f: 500, to: 2600, v: .1, a: .08 })
};
const GAP = { coin: .07, wrench: .11, weld: .22, hum: .5, vac: .4, buff: .4, spray: .3, water: .35, engine: .35, door: .2, gun: .2, squeak: .07, lift: .3 };
export function snd(k) { if (!A || !S.set.sound || document.hidden || A.state !== 'running') return; const n = A.currentTime; if (n - (last[k] || -9) < (GAP[k] || .03)) return; last[k] = n; FXS[k] && FXS[k](); }
// Ruhige, fröhliche Endlosmusik: Akkordfolge, gezupfte Melodie, Bass, leiser Beat
function music() {
  const CH = [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19], [2, 5, 9, 12], [7, 11, 14, 17]], hz = n => 261.63 * 2 ** (n / 12), B = .3; let step = 0, next = A.currentTime + .3, mel = 2;
  setInterval(() => { if (!S.set.music || A.state !== 'running') { next = Math.max(next, A.currentTime + .1); return; } while (next < A.currentTime + .6) {
    const at = next - A.currentTime, c = CH[Math.floor(step / 8) % 8], k = step % 8, sw = k % 2 ? .04 : 0;
    if (k === 0) c.forEach((n, i) => tone(hz(n), 2.5, { bus: mus, v: .07, a: .25, at: at + i * .01, type: 'triangle', lp: 1100 }));
    if (k === 0 || k === 3 || k === 6) tone(hz(c[0] - 24) * (k === 6 ? 1.5 : 1), .42, { bus: mus, v: .3, at, type: 'triangle', lp: 500 });
    if (k % 4 === 2) noise(.1, { bus: mus, f: 1900, v: .13, at }); noise(.03, { bus: mus, f: 8500, v: k % 2 ? .05 : .025, at: at + sw }); if (k === 0 || k === 5) tone(95, .16, { bus: mus, v: .42, to: 45, at });
    const p = [1, 0, .75, .5, .8, .3, .7, .4][k]; if (Math.random() < p * (Math.floor(step / 64) % 2 ? .85 : .55)) { mel = Math.max(0, Math.min(6, mel + Math.floor(Math.random() * 5) - 2)); const sc = [0, 2, 4, 7, 9, 12, 14][mel]; tone(hz(sc + 12), .5, { bus: mus, v: .13, type: 'triangle', at: at + sw }); tone(hz(sc + 24), .25, { bus: mus, v: .03, at: at + sw }); }
    step++; next += B; } }, 180);
}
