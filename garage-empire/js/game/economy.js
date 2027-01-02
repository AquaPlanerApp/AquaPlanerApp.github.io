// Reine Rechenregeln: Preise, Einnahmen, Auftragsrate, Seltenheiten.
import { S } from '../core/state.js';
import { FLOORS, TIERS, GROW } from '../data/stations.js';
import { VEHICLES, RARITY, RORDER } from '../data/vehicles.js';

export const miles = l => { let n = 0; for (const t of TIERS) if (t > 1 && l >= t) n++; return n; };
export const tierOf = l => l >= 25 ? 2 : l >= 10 ? 1 : 0;
export const nextMile = l => TIERS.find(t => t > l) || null;
export const prevMile = l => [...TIERS].reverse().find(t => t <= l) || 1;
export const baseInc = (f, i, l) => FLOORS[f].st[i].inc * l * 2 ** miles(l);
export const upCost = (f, i, l) => Math.ceil(FLOORS[f].st[i].up * GROW ** (l - 1));
export const workTime = (f, i, l) => FLOORS[f].st[i].t / (1 + .18 * tierOf(l));
export const collBonus = () => 1 + Object.keys(S.cars).length * .03;
export const boostOn = () => S.boost > Date.now();
export const globalMult = () => collBonus() * (boostOn() ? 2 : 1);
export const mechSpeed = l => 1 + .1 * (l - 1), mechBonus = l => 1 + .1 * (l - 1), MECH_MAX = 20;
export const mechCost = (f, k, l) => Math.ceil([60, 250000, 5e8][f] * (1 + k * .6) * 1.9 ** (l - 1));
export const hireCost = f => FLOORS[f].hire[S.floors[f].mech.length] ?? null;
export const pool = f => VEHICLES.filter(v => v.floor <= f);
const weight = (v, f) => RARITY[v.rarity].w * (v.floor === f ? 1.6 : 1);
const avg = {};
export const avgMult = f => avg[f] ??= (() => { let a = 0, b = 0; for (const v of pool(f)) { const w = weight(v, f); a += w * RARITY[v.rarity].mult * v.value; b += w; } return a / b; })();
// Geschätzte Einnahmen pro Sekunde einer Etage (für nicht sichtbare Etagen und Offline-Zeit)
export function rate(f) {
  const F = S.floors[f]; if (!F) return 0; const ml = F.mech.length, sp = F.mech.reduce((a, l) => a + mechSpeed(l), 0) / ml, bo = F.mech.reduce((a, l) => a + mechBonus(l), 0) / ml;
  const L = F.st.map((l, i) => l ? { v: baseInc(f, i, l), t: workTime(f, i, l) / sp } : null).filter(Boolean).sort((a, b) => b.v - a.v); let m = ml, r = 0;
  for (const s of L) { const cyc = s.t + 3.6, need = (s.t + 1.6) / cyc, k = Math.min(1, m / need); if (k <= 0) break; r += s.v / cyc * k; m -= need * k; }
  if (m > 0 && L.length) r *= 1 + .2 * Math.min(1, m / L.length);
  return r * avgMult(f) * bo * collBonus();
}
export const totalRate = () => S.floors.reduce((a, _, f) => a + rate(f), 0);
// Welches Auto kommt als Nächstes? Gewichtet nach Seltenheit, mit Garantie, damit die Sammlung stetig wächst.
const PITY = { common: 1, uncommon: 4, rare: 16, epic: 60, legendary: 220, mythic: 600, secret: 1200 };
export function pickCar(f, rnd = Math.random, queued = []) {
  const P = pool(f), fresh = P.filter(v => !S.cars[v.id] && !queued.includes(v.id)).sort((a, b) => RORDER.indexOf(a.rarity) - RORDER.indexOf(b.rarity) || a.idx - b.idx);
  if (fresh.length && S.sinceNew >= PITY[fresh[0].rarity]) return fresh[0];
  let s = 0; const W = P.map(v => s += weight(v, f) * (S.cars[v.id] ? 1 : 1.6) * (queued.includes(v.id) ? .15 : 1)), r = rnd() * s; return P[W.findIndex(w => w >= r)] || P[0];
}
