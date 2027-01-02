// Spielstand: lokal gespeichert, versioniert, fehlertolerant.
const KEY = 'garage-empire-save-v1';
export const fresh = () => ({
  v: 1, cash: 0, gems: 5, earned: 0, jobs: 0, last: Date.now(), born: Date.now(), tut: 0,
  floors: [{ st: [1, 0, 0, 0], mech: [1] }], cars: {}, rare: 0, sinceNew: 0, view: 0,
  mi: 0, mprog: {}, mdone: [], ach: {}, mini: { n: 0 }, upg: 0, boost: 0,
  daily: { day: 0, last: '' }, outfit: 'classic', outfits: ['classic'], set: { sound: true, music: true, lang: null, q: 'auto' }
});
export let S = fresh();
export const isNew = () => !S.jobs;
export function load() {
  try {
    const raw = localStorage.getItem(KEY); if (raw) {
      const d = JSON.parse(raw), f = fresh(); if (d && d.v === 1 && Array.isArray(d.floors)) { S = { ...f, ...d, mini: { ...f.mini, ...d.mini }, daily: { ...f.daily, ...d.daily }, set: { ...f.set, ...d.set } }; for (const k of ['cash', 'gems', 'earned', 'jobs']) if (!Number.isFinite(S[k])) S[k] = 0; }
    }
  } catch (e) { console.warn('Spielstand nicht lesbar', e); }
  return S;
}
let off = false;
export function save() { if (off) return; S.last = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* Speicher voll oder gesperrt */ } }
export function wipe() { off = true; try { localStorage.removeItem(KEY); } catch (e) { } location.reload(); }
