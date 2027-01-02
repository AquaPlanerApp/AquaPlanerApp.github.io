// Einführung mit Opa Kalle: kurz, zum Mitmachen, jederzeit überspringbar.
// Neue Spieler machen die ersten Handgriffe selbst; wer schon weiter ist, bekommt dieselben Stationen als Rundgang.
import { S } from '../core/state.js';
import { t, nm } from '../core/i18n.js';
import { snd } from '../core/audio.js';
import { ic } from './icons.js';
import { FLOORS } from '../data/stations.js';
import { ROWS, FH } from '../data/layout.js';
import { upCost, hireCost } from '../game/economy.js';

export const TUT_DONE = 10, GIFT = 200, GEMS = 10;
const ease = (a, b, k) => a + (b - a) * k;

export class Tutorial {
  constructor(G, ui) {
    this.G = G; this.ui = ui; this.first = S.tut < TUT_DONE; const F = S.floors[0];
    this.tour = S.floors.length > 1 || F.mech.length > 1 || F.st[1] > 0 || S.jobs > 15; // schon weiter: nur zeigen
    if (!this.tour && G.floor) G.goFloor(0);
    this.el = document.createElement('div'); this.el.className = 'tut'; ui.root.insertBefore(this.el, ui.handE); ui.root.classList.add('tuton'); this.r = null; this.i = -1; this.at = performance.now(); this.kalle = G.kalle();
    this.el.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { if (b.dataset.t === 'skip') { snd('back'); this.end(true); } else { snd('tap'); this.next(); } return; } if (!this.step || performance.now() - this.at < 700) return; if (this.step.act) { this.bub.classList.remove('nudge'); void this.bub.offsetWidth; this.bub.classList.add('nudge'); } else { snd('tap'); this.next(); } });
    this.steps = this.plan(); this.welcome();
  }
  q(s) { return this.ui.root.querySelector(s); }
  plan() {
    const G = this.G, ui = this.ui, T = this.tour, w = G.w, f = () => S.floors[G.floor], lv = () => f().st[0], home = () => { ui.shut(); w.zm = 1; w.x = -.5; w.z = .5; };
    const need = c => { if (!T && S.cash < c) S.cash = c; };
    return [
      { k: 'watch', pose: 'wave', in: () => { ui.shut(); w.x = -.3; w.z = -3.4; w.zm = .8; this.j = S.jobs; }, box: () => this.world(0), auto: () => S.jobs > this.j, min: 3200 },
      { k: 'station', act: !T, in: () => { w.x = -.3; w.z = -3.4; w.zm = .8; }, el: () => this.q('.tag[data-x="0"]'), ok: () => ui.sel === 0 },
      { k: 'upgrade', act: !T, in: () => { need(upCost(G.floor, 0, lv())); if (ui.sel !== 0) ui.station(0); this.l = lv(); }, el: () => this.q('.sheet .buy'), ok: () => lv() > this.l, cheer: 1 },
      { k: T ? 'hireT' : 'hire', act: !T, in: () => { ui.shut(); w.zm = 1; w.x = -.5; w.z = 2.8; if (!T) this.gift(); this.m = f().mech.length; }, el: () => T ? this.vis('.rail [data-a="team"]') : this.q('.sign.hire'), ok: () => f().mech.length > this.m, cheer: 1 },
      { k: 'open', act: 1, off: T, in: () => { need(FLOORS[0].st[1].cost); w.zm = .88; w.x = -.3; w.z = -1.4; }, el: () => this.q('.sign[data-x="1"]'), ok: () => f().st[1] > 0, cheer: 1 },
      { k: 'album', in: home, el: () => this.q('.nav [data-a="album"]') },
      { k: 'floors', in: home, el: () => this.q('.elev') },
      { k: 'goal', in: home, el: () => this.vis('.mission') }
    ].filter(s => !s.off);
  }
  vis(s) { const e = this.q(s); return e && !e.hidden ? e : null; }
  gift() { if (S.tg) return; S.tg = 1; S.cash += GIFT; snd('coin'); this.ui.refresh(true); }
  world(i) { const y = this.G.floor * FH, a = this.G.project([-4.2, y + .5, ROWS[i]]), b = this.G.project([2, y + .5, ROWS[i]]), r = Math.hypot(a[0] - b[0], a[1] - b[1]) * .5; return [(a[0] + b[0]) / 2 - r, (a[1] + b[1]) / 2 - r * .88, r * 2, r * 1.62]; }
  face(pose) { this.pose = pose; }
  // ---------- Begrüßung und Abschluss ----------
  card(pose, html) { this.step = null; this.el.innerHTML = `<div class="tdim full"></div><div class="tcard"><canvas class="kalle" width="300" height="330"></canvas>${html}</div>`; this.cv = this.el.querySelector('canvas'); this.dim = this.bub = null; this.face(pose); this.at = performance.now(); this.ui.handE.classList.remove('on'); }
  welcome() {
    const s = (i, k) => `<div>${ic(i)}<b>${t(k)}</b></div>`, ar = '<svg class="ar" viewBox="0 0 24 24"><path d="M5 12h13M12 5l7 7-7 7"/></svg>';
    this.card('wave', `<h2>${t('tu_hi')}</h2><p>${t('tu_hi2')}</p><div class="loop">${s('car', 'tu_l1')}${ar}${s('coin', 'tu_l2')}${ar}${s('garage', 'tu_l3')}</div><button class="btn go big" data-t="next">${t('go')}</button><button class="skip" data-t="skip">${t('tu_skip')}</button>`); snd('hire');
  }
  finale() {
    this.ui.shut(); this.i = this.steps.length; this.card('cheer', `<h2>${t('tu_end')}</h2><p>${t('tu_end2')}</p>${this.first ? `<div class="huge"><span class="m">${ic('gem')}<b>+${GEMS}</b></span></div>` : ''}<button class="btn go big" data-t="next">${t('tu_start')}</button>`); snd('fanfare'); this.G.sim.confetti(0, this.G.floor * FH + 2, ROWS[2], 60);
  }
  // ---------- Schritte ----------
  next() {
    if (this.i >= this.steps.length) return this.end(false); this.i++; if (this.i >= this.steps.length) return this.finale(); const s = this.step = this.steps[this.i], n = this.steps.length; this.at = performance.now(); this.won = 0; this.ui.root.classList.toggle('tuw', s.k === 'watch'); s.in && s.in(); this.face(s.pose || 'talk');
    if (!this.dim) { this.el.innerHTML = `<div class="tcatch"></div><div class="tdim"></div><div class="tring"></div><div class="tbub"><canvas class="kalle" width="300" height="330"></canvas><div class="tx"><header><small>${t('tu_name')}</small><span class="dots"></span></header><p aria-live="polite"></p><footer><button class="skip" data-t="skip">${t('tu_skip')}</button><button class="btn go" data-t="next">${t('next')}</button></footer></div></div>`; this.cv = this.el.querySelector('canvas'); this.dim = this.el.querySelector('.tdim'); this.ring = this.el.querySelector('.tring'); this.bub = this.el.querySelector('.tbub'); this.r = null; }
    this.el.querySelector('p').innerHTML = t('tu_' + s.k, { n: `<b>${GIFT}</b>` }); this.el.querySelector('.dots').innerHTML = Array.from({ length: n }, (_, k) => `<i class="${k < this.i ? 'd' : k === this.i ? 'on' : ''}"></i>`).join(''); this.el.querySelector('.tcatch').hidden = !!s.act; this.el.querySelector('footer .btn').style.visibility = s.act ? 'hidden' : ''; this.bub.classList.remove('in', 'nudge'); void this.bub.offsetWidth; this.bub.classList.add('in'); this.G.saveSoon();
  }
  update(dt) { // jedes Bild: Figur, Lichtkegel, Zeigefinger
    const now = performance.now(); if (this.cv) { const F = this.kalle[this.won ? 'cheer' : this.pose], k = Math.floor(now / 1000 * F.fps) % F.n, x = this.cv.getContext('2d'); if (this._k !== k || this._F !== F || this._c !== this.cv) { this._k = k; this._F = F; this._c = this.cv; x.clearRect(0, 0, 300, 330); x.drawImage(F.img, k % 4 * 300, Math.floor(k / 4) * 330, 300, 330, 0, 0, 300, 330); } }
    const s = this.step; if (!s) return; const W = this.G.W, H = this.G.H, hand = this.ui.handE;
    if (!this.won && ((s.act && s.ok()) || (s.auto && s.auto() && now - this.at > s.min))) { if (s.cheer) { this.won = now; this.el.querySelector('p').innerHTML = `<b>${t('tu_yes' + (this.i % 3))}</b>`; } else return this.next(); } if (this.won) { hand.classList.remove('on'); if (now - this.won > 950) return this.next(); }
    let b = null; const e = s.el && s.el(); if (e && !this.won) { const r = e.getBoundingClientRect(); if (r.width && e.style.visibility !== 'hidden') b = [r.left - 9, r.top - 9, r.width + 18, r.height + 18]; } else if (s.box) b = s.box();
    const k = 1 - Math.exp(-dt * 9), R = this.r; if (b) this.r = R ? R.map((v, i) => ease(v, b[i], k)) : [b[0] - 60, b[1] - 60, b[2] + 120, b[3] + 120]; else this.r = null;
    if (this.r) { const [x, y, w, h] = this.r, q = Math.min(s.box ? 90 : 26, w / 2, h / 2); this.dim.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0ZM${x + q} ${y}h${w - 2 * q}a${q} ${q} 0 0 1 ${q} ${q}v${h - 2 * q}a${q} ${q} 0 0 1 ${-q} ${q}h${2 * q - w}a${q} ${q} 0 0 1 ${-q} ${-q}v${2 * q - h}a${q} ${q} 0 0 1 ${q} ${-q}z")`; Object.assign(this.ring.style, { opacity: 1, left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: q + 'px' }); this.bub.classList.toggle('up', b ? b[1] + b[3] / 2 > H * .52 : false); } else { this.dim.style.clipPath = ''; this.ring.style.opacity = 0; }
    const show = !!(b && s.act && !this.won); hand.classList.toggle('on', show); if (show) { hand.style.left = b[0] + b[2] * .78 + 'px'; hand.style.top = b[1] + b[3] * .72 + 'px'; }
  }
  end(skip) {
    if (!this.tour) this.gift(); if (this.first) { S.gems += GEMS; if (!skip) snd('coin'); } S.tut = TUT_DONE; const ui = this.ui, w = this.G.w; ui.shut(); w.zm = 1; w.x = -.5; w.z = .5; ui.handE.classList.remove('on'); ui.root.classList.remove('tuton', 'tuw'); this.el.classList.add('bye'); setTimeout(() => this.el.remove(), 300); ui.tu = null; ui.refresh(true); if (ui.q.length && !ui.bt) ui.nextBanner(); this.G.saveSoon();
  }
}
