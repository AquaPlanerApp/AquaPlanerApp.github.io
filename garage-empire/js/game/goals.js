// Aufgaben (der Reihe nach, drei gleichzeitig), Erfolge, Tagesgeschenk
import { S } from '../core/state.js';
import { FLOORS } from '../data/stations.js';
import { t, nm, fmt } from '../core/i18n.js';
const lv = (f, i) => S.floors[f]?.st[i] || 0, team = () => S.floors.reduce((a, f) => a + f.mech.length, 0), nCars = () => Object.keys(S.cars).length;
const up = (f, i, n, g) => ({ g, k: 'up', f, i, n, ic: FLOORS[f].st[i].icon, tx: () => t('m_up', { s: nm(FLOORS[f].st[i]), n }), v: () => lv(f, i) }), st = (f, i, g) => ({ g, k: 'st', f, i, n: 1, ic: FLOORS[f].st[i].icon, tx: () => t('m_st', { s: nm(FLOORS[f].st[i]) }), v: () => +(lv(f, i) > 0) });
const jobs = (n, g) => ({ g, k: 'jobs', n, ic: 'car', tx: () => t('m_jobs', { n: fmt(n) }), v: () => S.jobs }), cars = (n, g) => ({ g, k: 'cars', n, ic: 'album', tx: () => t('m_cars', { n }), v: nCars }), hire = (n, g) => ({ g, k: 'hire', n, ic: 'team', tx: () => t('m_hire', { n }), v: team }), fl = (f, g) => ({ g, k: 'floor', f, n: 1, ic: 'crane', tx: () => t('m_floor', { s: nm(FLOORS[f]) }), v: () => +(S.floors.length > f) }), mini = (n, g) => ({ g, k: 'mini', n, ic: 'pad', tx: () => t('m_mini', { n }), v: () => S.mini.n }), rare = g => ({ g, k: 'rare', n: 1, ic: 'sparkle', tx: () => t('m_rare'), v: () => Math.min(1, S.rare) });
export const MISSIONS = [up(0, 0, 3, 2), hire(2, 3), st(0, 1, 3), up(0, 0, 10, 4), cars(5, 4), mini(1, 4), up(0, 1, 10, 4), jobs(40, 4), st(0, 2, 5), hire(3, 5), up(0, 2, 10, 5), cars(8, 6), rare(6), up(0, 0, 25, 6), st(0, 3, 6), jobs(120, 6), up(0, 1, 25, 6), hire(4, 6), up(0, 3, 10, 7), fl(1, 15), mini(4, 6), up(1, 0, 10, 7), st(1, 1, 7), cars(12, 8), up(0, 2, 50, 8), hire(6, 8), st(1, 2, 8), jobs(400, 8), up(1, 1, 25, 8), st(1, 3, 10), cars(15, 10), up(1, 3, 25, 10), fl(2, 25), up(2, 0, 10, 10), st(2, 1, 10), mini(10, 10), st(2, 2, 12), up(2, 0, 25, 12), st(2, 3, 15), jobs(1500, 15), cars(18, 15), up(2, 3, 25, 20), cars(20, 50)];
export const active = () => { const r = []; for (let i = 0; i < MISSIONS.length && r.length < 3; i++) if (!S.mdone.includes(i)) { const m = MISSIONS[i]; r.push({ i, m, v: Math.min(m.n, m.v()), ok: m.v() >= m.n }); } return r; };
export const ACH = [
  { id: 'jobs', ic: 'car', v: () => S.jobs, s: [25, 100, 500, 2000, 10000] }, { id: 'cars', ic: 'album', v: nCars, s: [3, 8, 12, 16, 20] }, { id: 'cash', ic: 'coin', v: () => S.earned, s: [1e3, 1e5, 1e7, 1e9, 1e12] },
  { id: 'rare', ic: 'sparkle', v: () => S.rare, s: [1, 10, 50, 200, 1000] }, { id: 'upg', ic: 'up', v: () => S.upg, s: [10, 50, 150, 400, 1000] }, { id: 'mini', ic: 'pad', v: () => S.mini.n, s: [1, 5, 20, 50, 100] }];
export const achState = a => { const n = S.ach[a.id] || 0, goal = a.s[n]; return { n, goal, v: a.v(), ok: goal != null && a.v() >= goal, g: 5 * (n + 1) }; };
export const DAILY = [5, 8, 10, 12, 15, 20, 40];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; };
export const dailyReady = () => S.daily.last !== today();
export const claimDaily = () => { const g = DAILY[S.daily.day % 7]; S.daily.last = today(); S.daily.day++; S.gems += g; return g; };
export const claimable = () => active().filter(a => a.ok).length + ACH.filter(a => achState(a).ok).length;
