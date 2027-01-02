// Oberfläche: HUD, Weltschilder, Karten und Fenster. Alle Aktionen laufen über data-a="…".
import { S, wipe, save } from '../core/state.js';
import { t, nm, fmt, lang } from '../core/i18n.js';
import { snd, unlock, apply as applyAudio } from '../core/audio.js';
import { ic } from './icons.js';
import { FLOORS } from '../data/stations.js';
import { ROWS, FH } from '../data/layout.js';
import { VEHICLES, VBY, RARITY, RORDER, ORIGIN } from '../data/vehicles.js';
import { OUTFITS } from '../gfx/people.js';
import { baseInc, upCost, workTime, nextMile, prevMile, tierOf, miles, globalMult, avgMult, hireCost, mechCost, mechSpeed, mechBonus, MECH_MAX, totalRate, collBonus, boostOn } from '../game/economy.js';
import { MISSIONS, active, ACH, achState, DAILY, dailyReady, claimDaily, claimable } from '../game/goals.js';
import { MINIS, miniReady, miniWait } from '../minigames/minigames.js';

const $ = (s, r = document) => r.querySelector(s), el = (h) => { const d = document.createElement('template'); d.innerHTML = h.trim(); return d.content.firstChild; };
const money = n => `<span class="m">${ic('coin')}<b>${fmt(n)}</b></span>`, gems = n => `<span class="m">${ic('gem')}<b>${n}</b></span>`;
const buy = (a, x, cost, label, cur = 'cash') => `<button class="btn buy" data-a="${a}" data-x="${x}" data-cost="${cost}" data-cur="${cur}"><small>${label}</small>${cur === 'cash' ? money(cost) : gems(cost)}</button>`;
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export class UI {
  constructor(G) {
    this.G = G; this.root = $('#ui'); this.tags = []; this.q = []; this.cash = S.cash; this.sel = null; this.build(); this.tick = 0;
    document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a; if (this.held) { this.held = false; return; } if (b.classList.contains('off')) { snd('no'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; } this.act(a, b.dataset.x, b); });
    document.addEventListener('pointerdown', e => { unlock(); this.press = true; const b = e.target.closest('[data-hold]'); if (b) { const go = () => { if (!this.sel || b.classList.contains('off')) return this.stopHold(); this.held = true; this.act(b.dataset.a, b.dataset.x, b); this.ht = setTimeout(go, this.hv = Math.max(45, this.hv * .9)); }; this.hv = 150; clearTimeout(this.ht); this.ht = setTimeout(go, 380); } }, { passive: true });
    for (const k of ['pointerup', 'pointercancel']) document.addEventListener(k, () => { this.stopHold(); setTimeout(() => { this.held = this.press = false; }, 30); });
  }
  stopHold() { clearTimeout(this.ht); }
  build() {
    this.root.innerHTML = `<div class="tags"></div>
    <header class="top"><div class="cash">${ic('coin')}<div><b id="cash">0</b><small id="rate"></small></div></div><div class="gems">${ic('gem')}<b id="gems">0</b></div><button class="rb sm" data-a="settings" aria-label="${t('settings')}">${ic('gear')}</button></header>
    <div class="boost" hidden>${ic('bolt')}<b>×2</b><span></span></div>
    <aside class="rail"><div class="elev"></div><button class="rb" data-a="tasks" aria-label="${t('tasks')}">${ic('tasks')}<em></em></button><button class="rb" data-a="minis" aria-label="${t('minis')}" hidden>${ic('pad')}<em></em></button><button class="rb" data-a="team" aria-label="${t('team')}" hidden>${ic('team')}<em></em></button></aside>
    <button class="mission" data-a="mission"></button><div class="sheet"></div><div class="panel"><div class="ph"></div><div class="pb"></div></div>
    <nav class="nav">${[['home', 'garage', 'workshop'], ['album', 'car', 'cars'], ['map', 'map', 'map'], ['shop', 'bag', 'shop']].map(([a, i, l]) => `<button data-a="${a}">${ic(i)}<span>${t(l)}</span><em></em></button>`).join('')}</nav>
    <div class="banner"></div><div class="stage"></div><div class="modal"></div><div class="pops"></div><div class="hand"><svg viewBox="0 0 60 70"><path d="M22 30V10a6 6 0 0112 0v16l14 4c5 1 7 4 6 9l-3 15c-1 5-4 8-9 8H29c-4 0-7-2-9-5L8 42c-3-5 4-10 8-6z" fill="#fff" stroke="#1f2f4d" stroke-width="4" stroke-linejoin="round"/></svg></div>`;
    for (const k of ['tags', 'rail', 'elev', 'mission', 'sheet', 'panel', 'nav', 'banner', 'stage', 'modal', 'pops', 'hand', 'boost']) this[k + 'E'] = $('.' + k, this.root); this.pool = []; for (let i = 0; i < 12; i++) { const p = el('<div class="pop"></div>'); this.popsE.append(p); this.pool.push(p); } this.pi = 0; this.setNav('home'); this.floors(); this.refresh(true);
  }
  setNav(a) { this.nav = a; this.navE.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.a === a)); }
  // ---------- Etagenwahl als Aufzugtableau ----------
  floors() {
    const n = S.floors.length, v = this.G.floor; let h = ''; if (n < FLOORS.length) h += `<button class="nf" data-a="floor" data-x="${n}" data-nf="${FLOORS[n].cost}" aria-label="${nm(FLOORS[n])}">${ic('crane')}<small>${fmt(FLOORS[n].cost)}</small></button>`; for (let i = n - 1; i >= 0; i--) h += `<button class="fl ${i === v ? 'on' : ''}" data-a="go" data-x="${i}" aria-label="${nm(FLOORS[i])}">${i || (lang() === 'de' ? 'E' : 'G')}</button>`; this.elevE.innerHTML = h; this.mkTags();
  }
  // ---------- Schilder in der 3D-Welt ----------
  mkTags() {
    const f = this.G.floor, F = S.floors[f], y = f * FH; this.tagsE.innerHTML = ''; this.tags = []; const add = (h, x, yy, z, st) => { const e = el(h); this.tagsE.append(e); this.tags.push({ e, p: [x, yy, z], st }); return e; };
    FLOORS[f].st.forEach((s, i) => { if (F.st[i]) add(`<button class="tag" data-a="station" data-x="${i}" aria-label="${nm(s)}"><svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle class="pr" cx="22" cy="22" r="19" pathLength="100"/></svg>${ic(s.icon)}<b>${F.st[i]}</b><u>${ic('up')}</u></button>`, -1.75, y + 1.35, ROWS[i], i); else if (i === 0 || F.st[i - 1]) add(`<button class="sign" data-a="open" data-x="${i}" data-cost="${s.cost}" data-cur="cash" data-mark="1">${ic(s.icon)}<span><small>${nm(s)}</small>${money(s.cost)}</span></button>`, 0, y + 1.5, ROWS[i]); });
    const h = hireCost(f); if (h != null && F.st[0]) add(`<button class="sign hire" data-a="hire" data-x="${f}" data-cost="${h}" data-cur="cash" data-mark="1">${ic('team')}<span><small>${t('newMech')}</small>${money(h)}</span></button>`, -.4, y + .75, 7.1); this.afford();
  }
  place(project, W, H) { for (const q of this.tags) { const p = project(q.p); q.e.style.transform = `translate3d(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px,0) translate(-50%,-50%)`; q.e.style.visibility = p[2] && p[0] > -40 && p[0] < W + 40 && p[1] > 60 && p[1] < H - 40 ? '' : 'hidden'; if (q.st != null) { const s = this.G.sim.st[q.st], r = s && s.on ? 100 - s.p * 100 : 100; if (q.r !== r) { q.r = r; q.e.querySelector('.pr').style.strokeDashoffset = r; } } } }
  pop(p, txt, c) { const e = this.pool[this.pi = (this.pi + 1) % this.pool.length]; e.innerHTML = `${ic('coin')}+${txt}`; e.style.color = c || ''; e.style.left = p[0] + 'px'; e.style.top = p[1] + 'px'; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); }
  afford() {
    document.querySelectorAll('[data-cost]').forEach(b => { const ok = (b.dataset.cur === 'gems' ? S.gems : S.cash) >= +b.dataset.cost; b.classList.toggle('off', !ok); b.classList.toggle('can', ok); });
    const nf = $('.nf', this.elevE); if (nf) { const k = Math.min(1, S.cash / +nf.dataset.nf); nf.style.setProperty('--k', k); nf.classList.toggle('can', k >= 1); }
    for (const q of this.tags) if (q.st != null) { const l = S.floors[this.G.floor].st[q.st]; q.e.classList.toggle('can', S.cash >= upCost(this.G.floor, q.st, l)); }
  }
  refresh(force) { // mehrmals pro Sekunde
    const d = S.cash - this.cash; this.cash = Math.abs(d) < 1 || force ? S.cash : this.cash + d * .45; const c = fmt(this.cash); if (c !== this._c) { this._c = c; const e = $('#cash'); e.textContent = c; if (d > 0 && !force) { const q = e.closest('.cash'); q.classList.remove('bump'); void q.offsetWidth; q.classList.add('bump'); } } const g = String(S.gems); if (g !== this._g) { this._g = g; $('#gems').textContent = g; }
    if (this.tick++ % 3 && !force) return; this.afford(); $('#rate').textContent = `+${fmt(totalRate() * (boostOn() ? 2 : 1))}/s`; this.boostE.hidden = !boostOn(); if (boostOn()) $('span', this.boostE).textContent = mmss(Math.ceil((S.boost - Date.now()) / 1000));
    const b = (a, n) => { const e = $(`[data-a="${a}"] em`, this.root); if (e) { e.textContent = n || ''; e.classList.toggle('on', !!n); } }, rdy = Object.keys(MINIS).filter(miniReady).length; b('tasks', claimable() + (dailyReady() && S.jobs > 12 ? 1 : 0)); b('minis', rdy); $('[data-a="minis"]', this.railE).hidden = S.jobs < 10; $('[data-a="team"]', this.railE).hidden = S.floors[0].mech.length < 2;
    const tm = S.floors[this.G.floor].mech.some((l, k) => l < MECH_MAX && mechCost(this.G.floor, k, l) <= S.cash * .5); b('team', tm ? '!' : ''); b('album', this.fresh || ''); this.mission(); this.guide(); if (this.pKind === 'minis' && !this.press) this.minis(true);
  }
  mission() { const m = active()[0]; const k = m ? m.i + '|' + m.v + m.ok : 'x'; if (k === this._m) return; this._m = k; this.missionE.hidden = !m; if (m) { this.missionE.classList.toggle('ok', m.ok); this.missionE.innerHTML = `${ic(m.m.ic)}<span><b>${m.m.tx()}</b><i class="bar"><i style="width:${m.v / m.m.n * 100}%"></i></i></span><em>${m.ok ? t('claim') : ''}${gems(m.m.g)}</em>`; this.missionE.dataset.x = m.i; } }
  // Zeigefinger für die ersten Schritte
  guide() {
    let e = null; if (S.tut < 9 && !this.stageOn && !this.modalE.classList.contains('on') && !this.pKind) { const F = S.floors[0], f0 = this.G.floor === 0; if (F.st[0] >= 10 || F.st[1] || S.floors.length > 1) S.tut = 9; else if (!f0) e = null; else if (F.mech.length < 2 && S.cash >= hireCost(0) && !this.sel) e = $('.sign.hire', this.tagsE); else if (F.st[0] < 4 && S.cash >= upCost(0, 0, F.st[0])) e = this.sel ? $('.sheet .buy', this.root) : $('.tag', this.tagsE); else if (S.cash >= FLOORS[0].st[1].cost && !this.sel) e = $('.sign[data-x="1"]', this.tagsE); }
    this.handE.classList.toggle('on', !!e); if (e) { const r = e.getBoundingClientRect(); if (e.parentNode === this.tagsE && (e.style.visibility === 'hidden' || r.left < 4 || r.right > innerWidth - 4 || r.bottom > innerHeight - 150)) { const w = this.G.w, h = e.classList.contains('hire'); w.zm = 1; w.x = -.5; w.z = h ? 2.6 : .5; } const R = this.root.getBoundingClientRect(); this.handE.style.left = r.left - R.left + r.width * .6 + 'px'; this.handE.style.top = r.top - R.top + r.height * .62 + 'px'; }
  }
  // ---------- Stationskarte ----------
  station(i) {
    const f = this.G.floor, l = S.floors[f].st[i], s = FLOORS[f].st[i]; if (!l) return; this.sel = i; const nx = nextMile(l), pv = prevMile(l), T = tierOf(l), g = globalMult(), inc = baseInc(f, i, l) * g, up = (baseInc(f, i, l + 1) - baseInc(f, i, l)) * g, c = upCost(f, i, l);
    const html = `<div class="sh"><div class="bigic t${T}">${ic(s.icon)}</div><div class="st"><h3>${nm(s)}</h3><div class="stars">${[0, 1, 2].map(k => `<i class="${k <= T ? 'on' : ''}"></i>`).join('')}<b>${t('level')} ${l}</b></div></div><button class="x" data-a="shut" aria-label="${t('close')}">${ic('close')}</button></div>
    <div class="mile"><i style="width:${nx ? (l - pv) / (nx - pv) * 100 : 100}%"></i><span>${nx ? `${l}/${nx}` : t('maxed')}</span>${nx ? `<b>×2${nx === 10 || nx === 25 ? ic('sparkle') : ''}</b>` : ''}</div>
    <div class="row"><div class="stat">${ic('coin')}<span><b>${fmt(inc)}</b><small><q>+${fmt(up)}</q></small></span></div><div class="stat">${ic('clock')}<span><b>${workTime(f, i, l).toFixed(1).replace('.', lang() === 'de' ? ',' : '.')} s</b><small>${t('time')}</small></span></div>${buy('up', i, c, t('upgrade')).replace('<button', '<button data-hold="1"')}</div>`;
    const b = $('.buy', this.sheetE); if (this.sheetE.classList.contains('on') && b && this._si === `${f}${i}`) { const d = el(`<div>${html}</div>`), nb = $('.buy', d); b.dataset.cost = nb.dataset.cost; b.innerHTML = nb.innerHTML; for (const q of ['.sh', '.mile', '.stat']) this.sheetE.querySelectorAll(q).forEach((e, k) => { const n = d.querySelectorAll(q)[k]; if (e.innerHTML !== n.innerHTML) e.innerHTML = n.innerHTML; }); } else this.sheetE.innerHTML = html;
    this._si = `${f}${i}`; this.sheetE.classList.add('on'); this.root.classList.add('sheeton'); this.afford();
  }
  floorCard(n) { this.sel = null; const s = FLOORS[n]; this._si = ''; this.sheetE.innerHTML = `<div class="sh"><div class="bigic t2">${ic('crane')}</div><div class="st"><h3>${nm(s)}</h3><div class="fst">${s.st.map(q => ic(q.icon)).join('')}</div></div><button class="x" data-a="shut" aria-label="${t('close')}">${ic('close')}</button></div><div class="row"><div class="stat wide">${ic('car')}<span><b>${VEHICLES.filter(v => v.floor === n).length}</b><small>${t('newModels')}</small></span></div>${buy('build', n, s.cost, t('build'))}</div>`; this.sheetE.classList.add('on'); this.root.classList.add('sheeton'); this.afford(); }
  shut() { this.sel = null; this._si = ''; this.sheetE.classList.remove('on'); this.root.classList.remove('sheeton'); }
  // ---------- große Fenster ----------
  open(kind, title, icon, html) { this.shut(); this.pKind = kind; $('.ph', this.panelE).innerHTML = `${ic(icon)}<h2>${title}</h2><button class="x" data-a="home" aria-label="${t('close')}">${ic('close')}</button>`; const b = $('.pb', this.panelE); b.innerHTML = html; b.scrollTop = 0; this.panelE.classList.add('on'); this.root.classList.add('panelon'); this.afford(); }
  home() { this.pKind = null; this.shut(); this.panelE.classList.remove('on'); this.root.classList.remove('panelon'); this.setNav('home'); this.closeStage(); }
  album() {
    this.fresh = 0; this.setNav('album'); const n = Object.keys(S.cars).length; const L = [...VEHICLES].sort((a, b) => RORDER.indexOf(a.rarity) - RORDER.indexOf(b.rarity) || a.idx - b.idx);
    this.open('album', t('cars'), 'album', `<div class="coll"><div><b>${n}/${VEHICLES.length}</b><small>${t('discovered')}</small></div><i class="bar big"><i style="width:${n / VEHICLES.length * 100}%"></i></i><div><b>+${Math.round((collBonus() - 1) * 100)}%</b><small>${t('bonusTxt')}</small></div></div><div class="grid">${L.map(v => { const h = S.cars[v.id], R = RARITY[v.rarity]; return `<button class="card ${h ? '' : 'un'} ${v.rarity}" style="--c:${R.color}" data-a="car" data-x="${v.id}"><small>${nm(R)}</small><img data-v="${v.id}" alt="" width="132" height="90"><b>${h ? v.name : '???'}</b></button>`; }).join('')}</div>`);
    const im = [...this.panelE.querySelectorAll('img[data-v]')], nx = () => { const i = im.shift(); if (!i || !i.isConnected) return; i.src = this.G.stage.thumb(i.dataset.v); i.classList.add('in'); this.G.stage.thumbs.size && setTimeout(nx, 0); }; nx();
  }
  car(id) {
    const v = VBY[id], h = S.cars[id], R = RARITY[v.rarity]; if (!h) { snd('no'); return; } this.col = 0; this.G.mode = 'stage'; const st = this.G.stage; st.setCar(id, 0); st.off = .09; st.zoom = 1; this.stageOn = 'car'; this.root.classList.add('staged');
    this.stageE.innerHTML = `<button class="x back" data-a="backAlbum" aria-label="${t('close')}">${ic('close')}</button><div class="cinfo" style="--c:${R.color}"><span class="rar">${nm(R)}</span><h2>${v.name}</h2><div class="facts"><div><b>${ORIGIN[v.origin][lang() === 'de' ? 0 : 1]}</b><small>${t('origin')}</small></div><div><b>${h - 1}</b><small>${t('serviced')}</small></div><div><b>×${String(+(R.mult * v.value).toFixed(1)).replace('.', lang() === 'de' ? ',' : '.')}</b><small>${t('income')}</small></div></div><div class="sw">${v.colors.map((c, i) => `<button class="${i ? '' : 'on'}" style="background:#${c.toString(16).padStart(6, '0')}" data-a="color" data-x="${i}" aria-label="${t('paintjob')} ${i + 1}"></button>`).join('')}</div></div>`; this.stageE.classList.add('on'); snd(RORDER.indexOf(v.rarity) > 2 ? 'rev' : 'engine');
  }
  closeStage() { if (!this.stageOn) return; if (this.G.game) { this.G.game.end(); this.G.game = null; } else this.G.stage.clear(); this.stageOn = null; this.G.mode = 'world'; this.stageE.classList.remove('on'); this.stageE.innerHTML = ''; this.root.classList.remove('staged'); }
  tasks() {
    const A = active(); const day = S.daily.day % 7, rd = dailyReady();
    this.open('tasks', t('tasks'), 'tasks', `<section class="day"><h4>${ic('gift')}${t('daily')}</h4><div class="days">${DAILY.map((g, i) => `<div class="${i < day || (i === day && 0) ? 'got' : i === day && rd ? 'now' : ''}"><small>${i + 1}</small>${ic(i === 6 ? 'gift' : 'gem')}<b>${g}</b></div>`).join('')}</div>${rd ? `<button class="btn go" data-a="daily">${t('claim')}</button>` : `<p>${t('dailyGot')}</p>`}</section>
    ${A.length ? A.map(a => `<div class="task ${a.ok ? 'ok' : ''}">${ic(a.m.ic)}<span><b>${a.m.tx()}</b><i class="bar"><i style="width:${a.v / a.m.n * 100}%"></i></i><small>${fmt(a.v)}/${fmt(a.m.n)}</small></span>${a.ok ? `<button class="btn go" data-a="claimM" data-x="${a.i}">${gems(a.m.g)}</button>` : `<div class="rw">${gems(a.m.g)}</div>`}</div>`).join('') : `<p>${t('allDone')}</p>`}
    <h4>${ic('trophy')}${t('ach')}</h4>${ACH.map(a => { const s = achState(a); return `<div class="task ${s.ok ? 'ok' : ''}">${ic(a.ic)}<span><b>${t('a_' + a.id)} <q class="med m${s.n}">${'I'.repeat(Math.min(3, s.n)) || ''}${s.n > 3 ? 'V'.slice(0, 1) : ''}</q></b><i class="bar"><i style="width:${s.goal ? Math.min(100, s.v / s.goal * 100) : 100}%"></i></i><small>${fmt(s.v)}${s.goal ? '/' + fmt(s.goal) : ''} ${t('ad_' + a.id)}</small></span>${s.ok ? `<button class="btn go" data-a="claimA" data-x="${a.id}">${gems(s.g)}</button>` : s.goal ? `<div class="rw">${gems(s.g)}</div>` : `<div class="rw done">${ic('trophy')}</div>`}</div>`; }).join('')}`);
  }
  team() {
    const f = this.G.floor, F = S.floors[f], h = hireCost(f), sc = $('.pb', this.panelE).scrollTop, same = this.pKind === 'team'; this.open('team', `${t('team')} · ${nm(FLOORS[f])}`, 'team', F.mech.map((l, k) => `<div class="task mech"><div class="bigic t${l >= 15 ? 2 : l >= 7 ? 1 : 0}">${ic('team')}</div><span><b>${t('mech')} ${k + 1}</b><em class="lv">${t('level')} ${l}</em><small>${ic('bolt')}${Math.round(mechSpeed(l) * 100)}% ${ic('coin')}+${Math.round((mechBonus(l) - 1) * 100)}%</small></span>${l < MECH_MAX ? buy('mup', k, mechCost(f, k, l), t('upgrade')) : `<div class="rw done">${t('maxed')}</div>`}</div>`).join('') + (h != null ? `<div class="task add">${ic('team')}<span><b>${t('newMech')}</b></span>${buy('hire', f, h, t('hire'))}</div>` : `<p>${t('teamFull')}</p>`)); if (same) $('.pb', this.panelE).scrollTop = sc;
  }
  minis(soft) {
    const row = k => { const r = miniReady(k); return `<div class="mini ${k} ${r ? '' : 'wait'}"><div class="mi">${ic(MINIS[k].ic)}</div><span><b>${t(k)}</b><small>${t(k + 'D')}</small></span>${r ? `<button class="btn go" data-a="mini" data-x="${k}">${t('play')}</button>` : `<div class="rw tm">${ic('clock')}<b>${mmss(miniWait(k))}</b></div>`}</div>`; }, h = Object.keys(MINIS).map(row).join(''); if (soft) { const key = Object.keys(MINIS).map(k => miniReady(k) ? 1 : miniWait(k)).join(); if (key !== this._mk) { this._mk = key; $('.pb', this.panelE).innerHTML = h; } return; } this.open('minis', t('minis'), 'pad', h);
  }
  shop() { this.setNav('shop'); this.open('shop', t('shop'), 'bag', `<h4>${ic('team')}${t('outfits')}</h4><div class="grid two">${Object.entries(OUTFITS).map(([k, o]) => { const own = S.outfits.includes(k), on = S.outfit === k; return `<div class="card fit" style="--c:#${o.body.toString(16).padStart(6, '0')}"><img data-o="${k}" alt="" width="132" height="120" src="${this.G.fitThumb(k)}" class="in"><b>${nm(o)}</b>${on ? `<div class="rw done">${t('worn')}</div>` : own ? `<button class="btn go" data-a="wear" data-x="${k}">${t('wear')}</button>` : buy('fit', k, o.gems, t('unlock'), 'gems')}</div>`; }).join('')}</div><p class="hint">${t('gemsEarn')} ${t('noReal')}</p>`); }
  map() { this.home(); this.setNav('map'); this.G.mode = 'map'; this.stageOn = 'map'; this.root.classList.add('staged', 'mapped'); this.stageE.innerHTML = `<div class="mapt">${ic('map')}<h2>${t('mapT')}</h2><button class="x" data-a="home" aria-label="${t('close')}">${ic('close')}</button></div>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<div class="ml ${i ? '' : 'on'}"><b>${t('l' + i)}</b><small>${i ? t('dev') : t('here')}</small></div>`).join('')}<p class="mapd">${t('mapD')}</p>`; this.stageE.classList.add('on'); this.mls = [...this.stageE.querySelectorAll('.ml')]; }
  mapPlace(pr) { this.mls && this.mls.forEach((e, i) => { const p = pr(i); e.style.transform = `translate3d(${p[0]}px,${p[1]}px,0) translate(-50%,0)`; }); }
  settings() {
    const tg = (k, i) => `<div class="task set">${ic(i)}<span><b>${t(k)}</b></span><button class="tog ${S.set[k] ? 'on' : ''}" data-a="tog" data-x="${k}" role="switch" aria-checked="${S.set[k]}" aria-label="${t(k)}"><i></i></button></div>`, sg = (a, cur, L) => `<div class="seg">${L.map(([k, l]) => `<button class="${k === cur ? 'on' : ''}" data-a="${a}" data-x="${k}">${l}</button>`).join('')}</div>`;
    this.open('settings', t('settings'), 'gear', `${tg('sound', 'sound')}${tg('music', 'music')}<div class="task set">${ic('flag')}<span><b>${t('lang')}</b></span>${sg('lang', lang(), [['de', 'Deutsch'], ['en', 'English']])}</div><div class="task set">${ic('sparkle')}<span><b>${t('quality')}</b></span>${sg('qual', S.set.q, [['auto', t('auto')], ['high', t('high')], ['low', t('low')]])}</div><div class="links"><a href="datenschutz.html">${t('privacy')}</a><a href="impressum.html">${t('imprint')}</a></div><button class="btn red" data-a="reset">${t('reset')}</button>`);
  }
  // ---------- Hinweise ----------
  discover(v) { this.fresh = (this.fresh || 0) + 1; this.q.push(v); if (!this.bt) this.nextBanner(); }
  nextBanner() { const v = this.q.shift(); if (!v) { this.bt = null; return; } const R = RARITY[v.rarity]; this.bannerE.innerHTML = `<button data-a="seeCar" data-x="${v.id}" style="--c:${R.color}"><img src="${this.G.stage.thumb(v.id)}" alt=""><span><small>${t('isNew')}</small><b>${v.name}</b><i>${nm(R)}</i></span>${gems('+' + (1 + RORDER.indexOf(v.rarity)))}</button>`; this.bannerE.classList.remove('on'); void this.bannerE.offsetWidth; this.bannerE.classList.add('on'); this.bt = setTimeout(() => { this.bannerE.classList.remove('on'); this.bt = setTimeout(() => this.nextBanner(), 350); }, 3200); }
  toast(icon, txt) { const e = el(`<div class="toast">${ic(icon)}<b>${txt}</b></div>`); this.root.append(e); setTimeout(() => e.remove(), 2200); }
  modal(h) { this.modalE.innerHTML = `<div class="box">${h}</div>`; this.modalE.classList.add('on'); }
  offline(n, sec) { this.modal(`<div class="mic">${ic('garage')}</div><h2>${t('welcome')}</h2><p>${t('offline')}</p><div class="huge">${money(n)}</div><button class="btn go big" data-a="offl" data-x="${n}">${t('collect')}</button>`); }
  // ---------- Minispiel-Oberfläche ----------
  miniStart(k) { this.home(); this.G.mode = 'stage'; this.stageOn = 'mini'; this.root.classList.add('staged'); this.stageE.classList.add('on'); }
  miniHud(k, txt) { this.stageE.innerHTML = `<button class="x back" data-a="quitMini" aria-label="${t('close')}">${ic('close')}</button><div class="mh">${ic(MINIS[k].ic)}<b>${txt}</b><i class="bar big"><i style="width:0"></i></i></div><div class="dial" hidden><svg viewBox="-100 -100 200 200"><circle r="82" class="dt"/><path class="dz"/><g class="dn"><path d="M0-97 11-70H-11z"/><path d="M0-82v20"/></g></svg></div><div class="flash"></div>`; }
  miniBar(k) { const e = $('.mh .bar i', this.stageE); if (e) e.style.width = k * 100 + '%'; }
  dial(on) { const e = $('.dial', this.stageE); if (e) e.hidden = !on; }
  dialZone(a, w) { const p = q => `${Math.sin(q) * 82} ${-Math.cos(q) * 82}`, e = $('.dz', this.stageE); if (e) e.setAttribute('d', `M${p(a - w / 2)}A82 82 0 0 1 ${p(a + w / 2)}`); }
  dialNeedle(a) { const e = $('.dn', this.stageE); if (e) e.setAttribute('transform', `rotate(${a * 57.296})`); }
  flash(s, ok) { const e = $('.flash', this.stageE); if (!e) return; e.textContent = s; e.className = 'flash ' + (ok ? 'ok' : 'no'); void e.offsetWidth; e.classList.add('go'); }
  miniResult(r) { const c = r.car && RARITY[r.car.rarity]; setTimeout(() => { if (this.stageOn !== 'mini') return; const d = $('.dial', this.stageE); if (d) d.hidden = true; const h = $('.mh', this.stageE); if (h) h.remove(); this.stageE.append(el(`<div class="res" ${c ? `style="--c:${c.color}"` : ''}><h2>${r.title}</h2>${r.car ? `<span class="rar">${nm(c)}</span><h3>${r.car.name}</h3>` : ''}<div class="rews">${r.cash ? money(r.cash) : ''}${r.gems ? gems(r.gems) : ''}${r.boost ? `<span class="m">${ic('bolt')}<b>×2 · ${r.boost}s</b></span>` : ''}</div><button class="btn go big" data-a="home">${t('collect')}</button></div>`)); }, r.car ? 700 : 900); }
  // ---------- Aktionen ----------
  act(a, x, b) {
    const G = this.G; switch (a) {
      case 'station': snd('tap'); this.station(+x); G.focus(+x); break; case 'shut': snd('back'); this.shut(); break;
      case 'up': if (G.upgrade(G.floor, +x)) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); this.station(+x); } break;
      case 'open': G.unlockStation(+x); break; case 'hire': G.hire(+x); if (this.pKind === 'team') this.team(); break; case 'mup': G.mechUp(+x); this.team(); break;
      case 'floor': snd('tap'); this.floorCard(+x); break; case 'build': this.shut(); G.buildFloor(+x); break; case 'go': if (+x !== G.floor) { snd('swoosh'); this.shut(); G.goFloor(+x); } break;
      case 'home': snd('back'); this.root.classList.remove('mapped'); this.home(); break; case 'album': snd('tap'); this.home(); this.root.classList.remove('mapped'); this.album(); break; case 'car': this.car(x); break; case 'seeCar': snd('tap'); this.home(); this.album(); this.car(x); break;
      case 'backAlbum': snd('back'); this.closeStage(); break; case 'color': G.stage.car.mat.color.set(VBY[G.stage.car.vid].colors[+x]); G.stage.car.u.uFlash.value = 1; snd('spray'); this.stageE.querySelectorAll('.sw button').forEach((e, i) => e.classList.toggle('on', i === +x)); break;
      case 'map': snd('tap'); this.map(); break; case 'shop': snd('tap'); this.home(); this.root.classList.remove('mapped'); this.shop(); break; case 'team': snd('tap'); this.team(); break; case 'tasks': snd('tap'); this.tasks(); break; case 'minis': snd('tap'); this._mk = null; this.minis(); break; case 'settings': snd('tap'); this.home(); this.root.classList.remove('mapped'); this.settings(); break;
      case 'mission': { const m = MISSIONS[+x]; if (m.v() >= m.n) this.claimM(+x); else this.hint(m); break; } case 'claimM': this.claimM(+x); this.tasks(); break; case 'claimA': { const q = ACH.find(q => q.id === x), s = achState(q); if (s.ok) { S.ach[x] = s.n + 1; S.gems += s.g; snd('tier'); } this.tasks(); break; } case 'daily': if (dailyReady()) { const g = claimDaily(); snd('fanfare'); this.toast('gem', '+' + g); } this.tasks(); break;
      case 'mini': if (miniReady(x)) { this.miniStart(x); G.startMini(x); } break; case 'quitMini': snd('back'); this.home(); break;
      case 'fit': if (S.gems >= OUTFITS[x].gems && !S.outfits.includes(x)) { S.gems -= OUTFITS[x].gems; S.outfits.push(x); S.outfit = x; G.sim.outfit(); snd('fanfare'); } this.shop(); break; case 'wear': S.outfit = x; G.sim.outfit(); snd('hire'); this.shop(); break;
      case 'tog': S.set[x] = !S.set[x]; applyAudio(); snd('tap'); this.settings(); break; case 'lang': S.set.lang = x; document.documentElement.lang = x; this.build(); this.settings(); snd('tap'); break; case 'qual': S.set.q = x; G.quality(); snd('tap'); this.settings(); break;
      case 'reset': this.modal(`<h2>${t('reset')}</h2><p>${t('resetQ')}</p><div class="pair"><button class="btn go" data-a="mclose">${t('no')}</button><button class="btn red" data-a="wipe">${t('yes')}</button></div>`); break; case 'wipe': wipe(); break; case 'mclose': this.modalE.classList.remove('on'); break;
      case 'offl': this.modalE.classList.remove('on'); G.earn(+x); snd('coin'); setTimeout(() => snd('coin'), 120); break;
    } G.saveSoon();
  }
  hint(m) { const G = this.G; snd('tap'); if (m.k === 'up' || m.k === 'st') { if (S.floors.length > m.f) { if (G.floor !== m.f) G.goFloor(m.f); G.focus(m.i); if (S.floors[m.f].st[m.i]) setTimeout(() => G.floor === m.f && this.station(m.i), 60); } } else if (m.k === 'mini') S.jobs >= 10 && this.minis(); else if (m.k === 'cars') this.album(); else if (m.k === 'floor') S.floors.length === m.f && this.floorCard(m.f); else if (m.k === 'hire') S.floors[0].mech.length > 1 && this.team(); }
  claimM(i) { const m = MISSIONS[i]; if (S.mdone.includes(i) || m.v() < m.n) return; S.mdone.push(i); S.gems += m.g; snd('tier'); this.toast('gem', '+' + m.g); this._m = null; this.mission(); }
}
