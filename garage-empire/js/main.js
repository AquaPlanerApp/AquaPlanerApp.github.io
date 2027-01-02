// Einstieg: Renderer, Kamera, Eingabe, Spielschleife. Verbindet Simulation, Oberfläche und Spielstand.
import * as T from './three.js';
import { S, load, save } from './core/state.js';
import { t, fmt, lang, nm } from './core/i18n.js';
import { snd, unlock } from './core/audio.js';
import { ROWS, FH } from './data/layout.js';
import { FLOORS } from './data/stations.js';
import { RARITY, VEHICLES, RORDER } from './data/vehicles.js';
import { makeEnv, time } from './gfx/materials.js';
import { World } from './gfx/world.js';
import { Building } from './gfx/building.js';
import { FX } from './gfx/fx.js';
import { Stage } from './gfx/stage.js';
import { MapScene } from './gfx/mapScene.js';
import { Person } from './gfx/people.js';
import { getModel } from './gfx/car.js';
import { Sim } from './game/sim.js';
import { baseInc, upCost, tierOf, miles, globalMult, mechBonus, mechCost, hireCost, rate, totalRate, pool, boostOn, MECH_MAX } from './game/economy.js';
import { startMini } from './minigames/minigames.js';
import { UI } from './ui/ui.js';

load(); document.documentElement.lang = lang();
const cv = document.getElementById('c'), bar = document.querySelector('#load i'), wait = () => new Promise(r => setTimeout(r, 0));
const YAW = 28 * Math.PI / 180, PIT = 44 * Math.PI / 180, FOV = 20, SKY = 0xa9dcf0;

let G2;
class Game {
  constructor() { this.mode = 'world'; this.floor = Math.min(S.view, S.floors.length - 1); this.speed = 1; }
  async init() {
    let r; try { r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { document.getElementById('load').innerHTML = '<p>WebGL wird von diesem Gerät nicht unterstützt.<br>WebGL is not supported on this device.</p>'; throw e; }
    r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.info.autoReset = true;
    const s = this.s = new T.Scene(); s.background = new T.Color(SKY); s.fog = new T.Fog(SKY, 60, 130); const env = s.environment = makeEnv(r); s.environmentIntensity = .55;
    const l = this.sun = new T.DirectionalLight(0xfff0d8, 2.3); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0006; l.shadow.normalBias = .03; Object.assign(l.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 60 }); s.add(l, l.target, new T.HemisphereLight(0xd8ecff, 0xb59a78, .85));
    this.cam = new T.PerspectiveCamera(FOV, 1, 5, 260); this.c = { x: -.5, y: 9, z: .5, d: 1.75, p: .5, yw: YAW + .55 }; this.w = { x: -.5, y: this.floor * FH, z: .5, zm: 1 }; if (S.floors.length === 1 && !S.floors[0].st[1]) Object.assign(this.w, { x: -.3, z: -3.2, zm: .8 });
    try { await Promise.all([document.fonts.load('40px Lilita'), document.fonts.load('16px Rubik')]); } catch (e) { }
    bar.style.width = '12%'; await wait(); this.world = new World(s); bar.style.width = '30%'; await wait(); this.b = new Building(s); this.b.show(this.floor, S.floors.length); this.b.lift = 0; this.b.open = false; await wait();
    const P = pool(this.floor).filter(v => RORDER.indexOf(v.rarity) < 3); for (let i = 0; i < P.length; i++) { getModel(P[i].id); bar.style.width = 30 + 55 * (i + 1) / P.length + '%'; await wait(); }
    this.fx = new FX(s); this.stage = new Stage(r, env); this.env = env; this.sim = new Sim(s, this.b, this.fx, { seen: d => this.discover(d), pay: (...a) => this.pay(...a) }); this.sim.enter(this.floor); this.ui = new UI(this); bar.style.width = '95%'; await wait();
    this.input(); addEventListener('resize', () => this.size()); this.quality(); this.light(1); r.compile(s, this.cam); await wait(); this.last = performance.now(); this.acc = 0; this.bootT = 0; this.frame(1 / 60); bar.style.width = '100%';
    const away = (Date.now() - S.last) / 1000, off = S.jobs > 3 && away > 90 ? Math.floor(Math.min(away, 8 * 3600) * totalRate() * .5) : 0;
    document.getElementById('load').classList.add('out'); setTimeout(() => document.getElementById('load').remove(), 700); setTimeout(() => { this.b.open = true; this.intro = false; snd('swoosh'); }, 750); this.intro = true; setTimeout(() => off > 0 ? this.ui.offline(off, away) : this.ui.tutorial(), 2300);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.hid = Date.now(); save(); } else { this.last = performance.now(); if (this.hid) { const d = (Date.now() - this.hid) / 1000; this.hid = 0; if (d > 90 && S.jobs > 3 && !this.ui.stageOn) { const n = Math.floor(Math.min(d, 8 * 3600) * totalRate() * .5); if (n > 0) this.ui.tu ? this.earn(n) : this.ui.offline(n, d); } } } }); addEventListener('pagehide', save); setInterval(save, 5000);
    r.setAnimationLoop(() => this.loop());
  }
  // ---------- Spielaktionen ----------
  earn(n) { S.cash += n; S.earned += n; }
  saveSoon() { clearTimeout(this.sv); this.sv = setTimeout(save, 400); }
  pay(f, i, d, k, p) { const R = RARITY[d.rarity], n = Math.max(1, Math.round(baseInc(f, i, S.floors[f].st[i]) * R.mult * d.value * mechBonus(S.floors[f].mech[k] || 1) * globalMult())); this.earn(n); S.jobs++; S.sinceNew++; S.cars[d.id]++; if (RORDER.indexOf(d.rarity) >= 2) S.rare++; snd('coin'); if (this.mode === 'world') { const q = this.project(p); if (q[2]) this.ui.pop(q, fmt(n), R.mult > 1 ? R.color : ''); } }
  discover(d, quiet) { if (S.cars[d.id]) return false; S.cars[d.id] = 1; S.sinceNew = 0; if (!quiet) { S.gems += 1 + RORDER.indexOf(d.rarity); this.ui ? this.ui.discover(d) : setTimeout(() => this.ui.discover(d), 2600); } this.saveSoon(); return true; }
  upgrade(f, i) { const l = S.floors[f].st[i], c = upCost(f, i, l); if (!l || S.cash < c) return false; S.cash -= c; S.floors[f].st[i]++; S.upg++; const a = miles(l + 1) > miles(l), big = tierOf(l + 1) > tierOf(l); snd(big ? 'build' : a ? 'tier' : 'up'); if (big) { this.sim.sync(); this.ui.toast(FLOORS[f].st[i].icon, t('stageUp')); } else if (a) { this.sim.confetti(0, f * FH + 1.4, ROWS[i], 30); this.ui.toast(FLOORS[f].st[i].icon, '×2'); } else this.fx.burst(2, 7, 0, f * FH + 1, ROWS[i], { c: [0x9dffbf, 0xffffff], s: .24, r: 1, v: 1.2, vy: 1.6, l: .6 }); const g = this.ui.tags.find(q => q.st === i); if (g) g.e.querySelector('b').textContent = l + 1; return true; }
  unlockStation(i) { const f = this.floor, c = FLOORS[f].st[i].cost; if (S.floors[f].st[i] || S.cash < c) return; S.cash -= c; S.floors[f].st[i] = 1; this.sim.sync(); snd('build'); this.sim.confetti(0, f * FH + 1, ROWS[i]); this.ui.mkTags(); this.focus(i); }
  hire(f) { const c = hireCost(f); if (c == null || S.cash < c) return; S.cash -= c; S.floors[f].mech.push(1); this.sim.sync(); const m = this.sim.mech.at(-1); m.cheer = 1.6; this.sim.confetti(m.o.position.x, f * FH + 1, m.o.position.z, 26); snd('hire'); this.ui.mkTags(); }
  mechUp(k) { const f = this.floor, l = S.floors[f].mech[k], c = mechCost(f, k, l); if (l >= MECH_MAX || S.cash < c) return; S.cash -= c; S.floors[f].mech[k]++; S.upg++; snd('up'); this.sim.mech[k].cheer = 1; }
  buildFloor(n) { if (S.floors.length !== n || S.cash < FLOORS[n].cost) return; S.cash -= FLOORS[n].cost; S.floors.push({ st: [1, 0, 0, 0], mech: [1] }); snd('build'); this.goFloor(n, true); this.ui.toast('crane', nm(FLOORS[n])); }
  goFloor(f, neu) { S.view = this.floor = f; this.b.show(f, S.floors.length); this.sim.enter(f); this.fx.clear(); this.w.y = f * FH; this.w.x = -.5; this.w.z = .5; this.w.zm = 1; this.b.lift = neu ? 1 : .55; this.b.open = true; if (neu) { this.b.fl[f].position.y = f * FH + 9; this.drop = { f, v: 0 }; } this.ui.floors(); this.ui.mission(); }
  focus(i) { this.w.z = ROWS[i] + 2.4; this.w.x = -.3; this.w.zm = Math.max(this.w.zm, .8); }
  startMini(k) { this.game = startMini(k, this, this.ui); }
  fitThumb(k) { this._ft ||= {}; if (this._ft[k]) return this._ft[k]; const r = this.r, s = new T.Scene(); s.environment = this.env; s.environmentIntensity = .6; const l = new T.DirectionalLight(0xfff0d8, 2); l.position.set(3, 4, 2); s.add(l, new T.HemisphereLight(0xffffff, 0x9a8fb0, 1)); const p = new Person({ seed: 1, outfit: k, face: 0 }); p.pose = 'wave'; for (let i = 0; i < 40; i++) p.update(.03); p.rotation.y = -.35; s.add(p); const c = new T.PerspectiveCamera(20, 1.1, .1, 20); c.position.set(3.5, 1.15, .9); c.lookAt(0, .5, 0); const W = 264, H = 240, rt = new T.WebGLRenderTarget(W, H, { samples: 4 }), ca = new T.Color(); r.getClearColor(ca); const al = r.getClearAlpha(); r.setClearColor(0, 0); r.setRenderTarget(rt); r.clear(); r.render(s, c); const px = new Uint8Array(W * H * 4); r.readRenderTargetPixels(rt, 0, 0, W, H, px); r.setRenderTarget(null); r.setClearColor(ca, al); rt.dispose(); const q = document.createElement('canvas'); q.width = W; q.height = H; const x = q.getContext('2d'), im = x.createImageData(W, H); for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4, b = (y * W + i) * 4, A = px[a + 3]; for (let n = 0; n < 3; n++) im.data[b + n] = A ? 255 * Math.min(1, px[a + n] / A) ** (1 / 2.2) : 0; im.data[b + 3] = A; } x.putImageData(im, 0, 0); return this._ft[k] = q.toDataURL('image/webp', .9); }
  // Opa Kalle fürs Tutorial: je Pose 12 Einzelbilder, einmal gerendert und dann als Bildfolge abgespielt
  kalle() {
    if (this._ka) return this._ka; const r = this.r, W = 300, H = 330, s = new T.Scene(), l = new T.DirectionalLight(0xfff0d8, 2.1), c = new T.PerspectiveCamera(20, W / H, .1, 20), old = new T.Color(), al = r.getClearAlpha(); s.environment = this.env; s.environmentIntensity = .6; l.position.set(3, 4, 2); s.add(l, new T.HemisphereLight(0xffffff, 0x9a8fb0, 1)); c.position.set(3.85, 1.06, .76); c.lookAt(0, .63, 0); r.getClearColor(old);
    const p = new Person({ seed: 1, face: 1, specs: 1, body: 0x2e9c93, shirt: 0xffd9a0, hat: 'cap', hatC: 0xff8a2b }); p.rotation.y = -.1; s.add(p); const rt = new T.WebGLRenderTarget(W * 4, H * 3, { samples: 4 }), out = {}, sh = r.shadowMap.enabled; r.shadowMap.enabled = false; r.setClearColor(0, 0);
    for (const [k, w, fps] of [['wave', 12, 23], ['talk', 6, 12], ['cheer', 8, 31]]) { const per = Math.PI * (k === 'cheer' ? 1 : 2) / w; p.pose = k; p.t = 0; for (let i = 0; i < 36; i++) p.update(per / 12); r.setRenderTarget(rt); r.clear(); rt.scissorTest = true; for (let i = 0; i < 12; i++) { p.update(per / 12); const x = i % 4 * W, y = (2 - Math.floor(i / 4)) * H; rt.viewport.set(x, y, W, H); rt.scissor.set(x, y, W, H); r.setRenderTarget(rt); r.render(s, c); } const px = new Uint8Array(W * H * 48); r.readRenderTargetPixels(rt, 0, 0, W * 4, H * 3, px); const q = document.createElement('canvas'); q.width = W * 4; q.height = H * 3; const x = q.getContext('2d'), im = x.createImageData(W * 4, H * 3); G2 ||= Uint8ClampedArray.from({ length: 256 }, (_, i) => 255 * (i / 255) ** (1 / 2.2)); for (let y = 0; y < H * 3; y++) for (let i = 0; i < W * 4; i++) { const a = ((H * 3 - 1 - y) * W * 4 + i) * 4, b = (y * W * 4 + i) * 4, A = px[a + 3]; if (A) for (let n = 0; n < 3; n++) im.data[b + n] = G2[Math.min(255, Math.round(px[a + n] * 255 / A))]; im.data[b + 3] = A; } x.putImageData(im, 0, 0); out[k] = { img: q, n: 12, fps }; }
    r.setRenderTarget(null); r.setClearColor(old, al); r.shadowMap.enabled = sh; rt.dispose(); p.traverse(o => o.geometry && o !== p.tool && o.geometry.dispose()); return this._ka = out;
  }
  // ---------- Darstellung ----------
  quality() { const q = S.set.q; this.auto = q === 'auto'; this.pr = Math.min(devicePixelRatio || 1, q === 'low' ? 1 : 2); const n = q === 'low' ? 1024 : 2048; if (this.sun.shadow.mapSize.x !== n) { this.sun.shadow.mapSize.set(n, n); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } } this.half = q === 'low'; this.ft = []; this.size(); }
  size() { this.W = innerWidth; this.H = innerHeight; this.r.setPixelRatio(this.pr); this.r.setSize(this.W, this.H, false); this.fx.m.uniforms.h.value = this.H * this.pr * .5; }
  adapt(ms) { if (!this.auto || document.hidden) return; this.ft.push(ms); if (this.ft.length < 100) return; const a = this.ft.sort((x, y) => x - y)[60]; this.ft = []; if (a > 21 && this.pr > 1) { this.pr = Math.max(1, this.pr - .35); this.size(); } else if (a > 27 && !this.half) this.half = true; }
  light() { const y = this.c.y; this.sun.position.set(9, 18 + y, 10); this.sun.target.position.set(0, y, 0); }
  camera(dt) {
    const c = this.c, w = this.w, k = 1 - Math.exp(-dt * (this.boot2 ? 4.2 : 2.2)), T1 = this.intro ? { d: 1.75, p: .5, yw: YAW + .55, y: this.w.y * .5 + 1.5 } : { d: w.zm, p: PIT, yw: YAW, y: w.y };
    if (this.vel && !this.dragging) { w.x += this.vel[0] * dt; w.z += this.vel[1] * dt; const q = Math.exp(-dt * 5); this.vel[0] *= q; this.vel[1] *= q; } w.x = Math.max(-5, Math.min(5.5, w.x)); w.z = Math.max(-8, Math.min(9, w.z)); w.zm = Math.max(.55, Math.min(1.35, w.zm));
    const kx = this.dragging ? 1 : k; c.x += (w.x - c.x) * kx; c.z += (w.z - c.z) * kx; for (const q of ['d', 'p', 'yw', 'y']) c[q] += (T1[q] - c[q]) * k; if (!this.intro && Math.abs(c.d - w.zm) < .05) this.boot2 = 1;
    const a = this.W / this.H, tn = Math.tan(FOV * Math.PI / 360), D = Math.max(13.3 / (2 * tn * a), 20.5 / (2 * tn)) * c.d, C = this.cam; this.D = D; C.aspect = a; C.position.set(c.x + D * Math.sin(c.yw) * Math.cos(c.p), c.y + D * Math.sin(c.p), c.z + D * Math.cos(c.yw) * Math.cos(c.p)); C.lookAt(c.x, c.y + .5, c.z); C.near = Math.max(2, D - 45); C.far = D + 130; C.updateProjectionMatrix(); C.updateMatrixWorld(); this.s.fog.near = D + 8; this.s.fog.far = D + 78; this.light();
  }
  project(p) { const v = (this._v ||= new T.Vector3()).set(p[0], p[1], p[2]).project(this.cam); return [(v.x + 1) / 2 * this.W - this.ox, (1 - v.y) / 2 * this.H, v.z < 1]; }
  get ox() { return this._ox ||= 0; }
  // ---------- Eingabe ----------
  input() {
    const P = new Map(); let st = null, pinch = 0; const nd = e => [e.clientX / this.W * 2 - 1, 1 - e.clientY / this.H * 2];
    cv.addEventListener('pointerdown', e => { unlock(); cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (this.mode === 'stage') { this.sx = e.clientX; if (this.game) this.game.down(...nd(e)); return; } if (P.size === 1) { st = { x: e.clientX, y: e.clientY, t: performance.now(), m: 0 }; this.vel = null; } else { const [a, b] = [...P.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); st = null; } });
    cv.addEventListener('pointermove', e => {
      const o = P.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; P.set(e.pointerId, [e.clientX, e.clientY]); if (this.mode === 'stage') { if (this.game) this.game.move(...nd(e)); else { this.stage.rot += dx * .011; this.stage.vr = dx * .5; } return; } if (this.mode !== 'world') return;
      if (P.size > 1) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.w.zm *= pinch / d; pinch = d; return; } if (st) { st.m += Math.abs(dx) + Math.abs(dy); if (st.m < 9) return; } this.dragging = true; const u = 2 * this.D * Math.tan(FOV * Math.PI / 360) / this.H, sx = -dx * u, sy = -dy * u / Math.sin(PIT), cy = Math.cos(YAW), sn = Math.sin(YAW), vx = sx * cy + sy * sn, vz = -sx * sn + sy * cy; this.w.x += vx; this.w.z += vz; const n = performance.now(), dt = Math.max(8, n - (this.lm || 0)) / 1000; this.lm = n; this.vel = [vx / dt * .6, vz / dt * .6];
    });
    const up = e => { P.delete(e.pointerId); if (this.mode === 'stage') { this.game && this.game.up(); return; } if (this.dragging) { this.dragging = false; if (performance.now() - this.lm > 70) this.vel = null; return; } if (st && st.m < 9 && performance.now() - st.t < 450 && e.type === 'pointerup' && this.mode === 'world') this.tap(...nd(e)); st = null; };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('wheel', e => { e.preventDefault(); this.w.zm *= 1 + e.deltaY * .0008; }, { passive: false }); cv.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); save(); setTimeout(() => location.reload(), 400); });
  }
  tap(x, y) {
    const R = this.ray ||= new T.Raycaster(); R.setFromCamera(new T.Vector2(x, y), this.cam); const oy = this.floor * FH, hit = new T.Vector3(), P = new T.Vector3(); for (const c of [...this.sim.cars, ...this.sim.amb]) if (c.state !== 'bay') { P.copy(c.o.position).y += .5; if (R.ray.distanceToPoint(P) < .85) { this.sim.greet(c); return; } }
    for (const m of this.sim.mech) { P.copy(m.o.position).y += oy + .5; if (R.ray.distanceToPoint(P) < .42 && !m.s && !m.h) { m.cheer = 1.2; snd('hire'); return; } }
    R.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -(oy + .6)), hit); if (hit && Math.abs(hit.x) < 2.6) { const i = ROWS.findIndex(z => Math.abs(hit.z - z) < 1.45); if (i >= 0) { if (S.floors[this.floor].st[i]) { snd('tap'); this.ui.station(i); this.focus(i); } return; } } if (this.ui.sel != null || this.ui.sheetE.classList.contains('on')) this.ui.shut();
  }
  // ---------- Schleife ----------
  logic(dt) { for (let f = 0; f < S.floors.length; f++) if (f !== this.floor) this.earn(rate(f) * (boostOn() ? 2 : 1) * dt); this.sim.step(dt); }
  frame(dt) {
    time.value += dt; this.logic(dt); if (this.drop) { const g = this.b.fl[this.drop.f]; this.drop.v += 42 * dt; g.position.y -= this.drop.v * dt; const y = this.drop.f * FH; if (g.position.y <= y) { g.position.y = y; if (this.drop.v > 5) { for (const z of ROWS) this.sim.poof(0, z, 1); snd('build'); } this.drop = null; } this.sim.in.visible = !this.drop; }
    this.b.update(dt); this.n = (this.n || 0) + 1;
    if (this.mode === 'world') { this.fx.update(dt); this.camera(dt); this.r.shadowMap.autoUpdate = !this.half; if (this.half && this.n % 2) this.r.shadowMap.needsUpdate = true; if (this.ui.pKind && this.n % 3) { } else this.r.render(this.s, this.cam); this.ui.place(p => this.project(p), this.W, this.H); }
    else if (this.mode === 'stage') { this.r.shadowMap.autoUpdate = true; if (this.game) { this.game.update(dt); this.game.frame(this.W, this.H); } else { this.stage.update(dt); this.stage.frame(this.W, this.H); } this.stage.render(); }
    else { this.r.shadowMap.autoUpdate = true; const m = this.mp ||= new MapScene(this.r, this.env); m.update(dt); m.frame(this.W, this.H); m.render(); const v = new T.Vector3(); this.ui.mapPlace(i => { const g = m.isl[i].position; v.set(g.x, -.3, g.z + 1.6).project(m.cam); return [(v.x + 1) / 2 * this.W, (1 - v.y) / 2 * this.H]; }); }
    if (this.ui.tu) this.ui.tu.update(dt);
    this.ut = (this.ut || 0) + dt; if (this.ut > .1) { this.ut = 0; this.ui.refresh(); }
  }
  loop() { const n = performance.now(), ms = n - this.last; this.last = n; const dt = Math.min(.1, ms / 1000); this.adapt(ms); this.frame(dt * this.speed); }
}
const G = new Game(); G.init().catch(e => { console.error(e); });
if (location.hash === '#dev') { window.GE = G; window.GES = S; }
if ('serviceWorker' in navigator && location.hash !== '#dev') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
