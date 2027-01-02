// Freiwillige Kurz-Minispiele (5–15 s). Die Werkstatt läuft währenddessen weiter.
import * as T from '../three.js';
import { S } from '../core/state.js';
import { t, fmt, nm } from '../core/i18n.js';
import { snd } from '../core/audio.js';
import { RARITY, VEHICLES, VBY, RORDER } from '../data/vehicles.js';
import { Batch, rbox, box, cyl, rcyl, tor } from '../gfx/geo.js';
import { solid, wheelMat, metal } from '../gfx/materials.js';
import { wheelGeo } from '../gfx/wheels.js';
import { totalRate, pool } from '../game/economy.js';

export const MINIS = { wash: { ic: 'wash', cd: 180 }, timing: { ic: 'rim', cd: 240 }, lucky: { ic: 'truck', cd: 600 } };
export const miniReady = k => (S.mini[k] || 0) <= Date.now();
export const miniWait = k => Math.max(0, Math.ceil(((S.mini[k] || 0) - Date.now()) / 1000));
const cash = (sec, min) => Math.max(min, totalRate() * sec) * 1;

export function startMini(kind, G, ui) { const g = new ({ wash: Wash, timing: Timing, lucky: Lucky })[kind](G, ui); S.mini[kind] = Date.now() + MINIS[kind].cd * 1000; return g; }

class Base {
  constructor(G, ui) { this.G = G; this.ui = ui; this.st = G.stage; this.time = 0; this.done = false; this.st.clear(); this.st.zoom = 1; this.st.off = 0; }
  finish(r) { if (this.done) return; this.done = true; S.mini.n++; if (r.cash) this.G.earn(r.cash); if (r.gems) S.gems += r.gems; if (r.boost) S.boost = Math.max(Date.now(), S.boost) + r.boost * 1000; snd('fanfare'); this.st.fx.burst(3, 60, 0, 1.6, .6, { c: [0xff5a4a, 0xffc933, 0x35c46a, 0x2f8cff, 0xff7ad1], s: .11, r: 1, v: 5, vy: 3, g: 6, l: 2, vr: 14, d: 1 }); this.ui.miniResult(r); this.G.saveSoon(); }
  down() { } move() { } up() { } frame(w, h) { this.st.frame(w, h); } update(dt) { this.time += dt; this.st.update(dt); } end() { this.st.clear(); }
}
class Wash extends Base {
  constructor(G, ui) {
    super(G, ui); const ids = VEHICLES.filter(v => S.cars[v.id]); const d = ids[Math.floor(Math.random() * ids.length)] || VEHICLES[0]; const c = this.c = this.st.setCar(d.id, Math.floor(Math.random() * d.colors.length), true); this.st.tint(0x35b8e8); this.st.spin = false; c.u.uDirt.value = 1.15; c.gloss(.2);
    // eigene Schmutzmaske pro Eckpunkt; Geometrie wird sonst geteilt
    this.parts = [c.paint, c.hood && c.hood.children[0]].filter(Boolean).map(m => { const g = new T.BufferGeometry(), s = m.geometry; for (const k of ['position', 'normal']) g.setAttribute(k, s.attributes[k]); g.setIndex(s.index); g.boundingSphere = s.boundingSphere; const a = new T.BufferAttribute(new Float32Array(s.attributes.position.count).fill(1), 1); a.setUsage(T.DynamicDrawUsage); g.setAttribute('aDirt', a); m.geometry = g; return { p: s.attributes.position.array, a }; });
    this.ray = new T.Raycaster(); this.n = new T.Vector2(); this.pct = 0; this.sponge = new T.Mesh(new Batch().add(rbox(.42, .2, .3, .07, 2), 0xffd23e).add(rbox(.43, .07, .31, .03), 0x35c46a, 0, -.09, 0).build({ ao: 0 }), solid); this.sponge.visible = false; this.st.s.add(this.sponge); this.a = 0; ui.miniHud('wash', t('washD')); ui.miniBar(0);
  }
  down(x, y) { this.on = true; this.hit(x, y); } move(x, y) { if (this.on) this.hit(x, y); } up() { this.on = false; this.sponge.visible = false; }
  hit(x, y) {
    if (this.done) return; this.ray.setFromCamera(this.n.set(x, y), this.st.cam); const h = this.ray.intersectObjects([this.c.body], true).find(q => q.object.visible); if (!h) { this.sponge.visible = false; return; } this.sponge.visible = true; this.sponge.position.copy(h.point).addScaledVector(h.face.normal.clone().transformDirection(h.object.matrixWorld), .1); this.sponge.rotation.set(.4, this.time * 3, .2);
    const q = this.c.body.worldToLocal(h.point.clone()), R = .36; let sum = 0, n = 0; for (const { p, a } of this.parts) { for (let i = 0; i < a.count; i++) { const dx = p[i * 3] - q.x, dy = (p[i * 3 + 1] - q.y) * .8, dz = Math.abs(p[i * 3 + 2]) - Math.abs(q.z), d = dx * dx + dy * dy + dz * dz; if (d < R * R) a.array[i] *= d < R * R * .3 ? .12 : .5; if (p[i * 3 + 1] > .3) { sum += a.array[i]; n++; } } a.needsUpdate = true; }
    this.pct = 1 - sum / n; this.ui.miniBar(Math.min(1, this.pct / .92)); if (Math.random() < .7) { this.st.fx.burst(1, 3, h.point.x, h.point.y, h.point.z, { s: .16, r: .16, l: .9, vy: .8, v: .7, c: 0xf4fbff }); this.st.fx.emit(0, h.point.x, h.point.y, h.point.z, { c: 0x8fdcff, s: .06, l: .5, v: 1.6, g: 5 }); } snd('squeak'); snd('water');
    if (this.pct > .92) { this.c.u.uDirt.value = 0; this.c.gloss(1); this.c.u.uFlash.value = 1; this.sponge.visible = false; this.st.fx.burst(2, 24, 0, .7, .4, { c: 0xfffbe0, s: .3, r: 1, l: .9, v: 1.5 }); this.finish({ title: t('clean'), cash: cash(this.time < 9 ? 90 : 60, 60), gems: this.time < 9 ? 3 : 2 }); }
  }
  update(dt) { super.update(dt); if (!this.done) { this.a += dt; this.st.rot = -.15 + Math.sin(this.a * .75) * .75; } else this.st.spin = true; }
  end() { this.st.s.remove(this.sponge); this.sponge.geometry.dispose(); const c = this.c; super.end(); c.mat.dispose(); this.parts.length = 0; }
}
class Timing extends Base {
  constructor(G, ui) {
    super(G, ui); const V = VEHICLES.filter(v => S.cars[v.id]), d = V[Math.floor(Math.random() * V.length)] || VEHICLES[0]; this.st.tint(0xff8a2b); this.st.turn.visible = this.st.ring.visible = false; const g = this.st.extra = new T.Group(); this.w = new T.Mesh(wheelGeo(d.rim2, .25, .2), wheelMat); this.w.castShadow = true; const hub = new T.Mesh(new Batch().add(rcyl(.17, .05, .01, 26), 0x9aa3ad, 0, 0, -.16, Math.PI / 2).add(box(.1, .17, .09), 0xd6332c, .13, .02, -.16).build({ ao: 0 }), metal); g.add(this.w, hub); this.nuts = []; for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, n = new T.Mesh(cyl(.016, .016, .05, 6), new T.MeshStandardMaterial({ color: 0xffc229, metalness: .5, roughness: .3, emissive: 0x6a4000 })); n.rotation.x = Math.PI / 2; n.position.set(Math.cos(a) * .052, Math.sin(a) * .052, .7); n.a = a; g.add(n); this.nuts.push(n); } g.scale.setScalar(3.6); g.position.set(0, .45, 0); this.st.s.add(g); this.i = 0; this.hits = 0; this.an = 0; this.v = 2.7; this.wz = .5; ui.miniHud('timing', t('timingD')); ui.dial(true); this.zone(); this.sh = [];
  }
  zone() { this.z = 1 + Math.random() * 4.4; this.zw = .78 - this.i * .1; this.ui.dialZone(this.z, this.zw); }
  down() { if (this.done || this.lock > 0) return; const d = Math.atan2(Math.sin(this.an - this.z), Math.cos(this.an - this.z)), ok = Math.abs(d) < this.zw / 2 + .05, n = this.nuts[this.i]; snd('gun'); if (ok) { this.hits++; n.go = 1; snd('tier'); this.st.fx.burst(2, 14, 0, .45, .7, { c: [0xffe08a, 0xffffff], s: .3, r: .3, v: 3, l: .6 }); this.ui.flash(t(Math.abs(d) < this.zw * .25 ? 'perfect' : 'good'), 1); } else { n.go = .5; snd('no'); this.ui.flash(t('miss'), 0); } this.lock = .55; this.i++; this.ui.miniBar(this.i / 3); if (this.i < 3) { this.v = -(Math.abs(this.v) + .65) * Math.sign(this.v); setTimeout(() => !this.done && this.zone(), 300); } else setTimeout(() => this.finish(this.hits === 3 ? { title: t('perfect'), cash: cash(60, 50), gems: 2, boost: 90 } : { title: t('good'), cash: cash(20 + this.hits * 15, 30), gems: this.hits ? 1 : 0, boost: this.hits === 2 ? 30 : 0 }), 650); }
  update(dt) { super.update(dt); if (this.lock > 0) this.lock -= dt; if (this.i < 3) this.an = (this.an + this.v * dt + 6.2832) % 6.2832; this.ui.dialNeedle(this.an); this.wz += (0 - this.wz) * Math.min(1, dt * 4); this.w.position.z = this.wz; this.w.rotation.z += dt * (this.i >= 3 ? 9 : .25); this.nuts.forEach((n, k) => { const z = n.go ? .09 + (n.go < 1 ? .05 : 0) : k === this.i ? .24 + Math.sin(this.time * 5) * .02 : .4 + k * .1; n.position.z += (z - n.position.z) * Math.min(1, dt * 14); if (n.go && n.position.z > .12) n.rotation.y += dt * 30; n.visible = k <= this.i || !!n.go; }); }
  frame(w, h) { this.st.frame(w, h, { w: 3.5, pitch: .12 }); }
  end() { this.ui.dial(false); super.end(); }
}
class Lucky extends Base {
  constructor(G, ui) {
    super(G, ui); const f = S.floors.length - 1, P = pool(f).filter(v => !S.cars[v.id] && RORDER.indexOf(v.rarity) < 5); const src = P.length ? P : pool(f); let s = 0; const W = src.map(v => s += RARITY[v.rarity].w ** .6), r = Math.random() * s; this.d = src[W.findIndex(q => q >= r)] || src[0]; this.nw = !S.cars[this.d.id];
    const c = this.c = this.st.setCar(this.d.id, 0); this.st.tint(0xa04bff); this.st.spin = false; this.st.rot = -.55; c.visible = false; this.st.turn.children[0].visible = true;
    const b = new Batch(), C = new Batch(); b.add(rbox(3.15, .14, 1.62, .04), 0x39475c, 0, -.0, 0).add(rbox(.95, 1.25, 1.5, .16, 2), 0xffc933, 2.15, .68, 0).add(rbox(.06, .5, 1.24, .02), 0x22364a, 2.62, .95, 0).add(rbox(.5, .42, 1.53, .04), 0x22364a, 2.25, .98, 0).add(rbox(.1, .16, 1.3, .04), 0xdfe6ef, 2.64, .2, 0); for (const z of [-.5, .5]) b.add(rcyl(.1, .06, .02, 14), 0xfff3c4, 2.63, .45, z, 0, 0, Math.PI / 2); for (const x of [-1.15, -.65, 1.0, 2.1]) for (const z of [-.72, .72]) b.add(tor(.17, .09, 8, 18), 0x1e2128, x, -.06, z).add(rcyl(.14, .16, .02, 14), 0xb9c1cb, x, -.06, z, Math.PI / 2);
    C.add(rbox(3.0, 1.62, 1.56, .07), 0xa04bff, 0, .9, 0); for (let i = 0; i < 9; i++) for (const z of [-.79, .79]) C.add(rbox(.07, 1.4, .03, .01), 0x8a38e6, -1.3 + i * .325, .9, z); for (const z of [-.81, .81]) { C.add(rcyl(.46, .03, .01, 28), 0xffc933, 0, .92, z, Math.PI / 2); C.add(tor(.17, .05, 7, 16, 4.2), 0xffffff, 0, 1.02, z + Math.sign(z) * .03, 0, z < 0 ? Math.PI : 0, -.9).add(rbox(.09, .14, .05, .02), 0xffffff, 0, .8, z + Math.sign(z) * .03).add(rcyl(.055, .05, .01, 10), 0xffffff, 0, .67, z + Math.sign(z) * .03, Math.PI / 2); }
    const g = this.st.extra = new T.Group(); const bm = new T.Mesh(b.build({ ao: .2 }), solid); this.box = new T.Mesh(C.build({ ao: .15 }), solid); bm.castShadow = this.box.castShadow = true; g.add(bm, this.box); g.position.y = .2; this.st.turn.add(g); g.position.x = -.45; this.taps = 0; this.sh = 0; ui.miniHud('lucky', t('tapTruck')); ui.miniBar(0); snd('rev');
  }
  down() { if (this.open || this.done) return; this.taps++; this.sh = .5; snd('pop'); snd('door'); this.ui.miniBar(this.taps / 4); this.st.fx.burst(2, 8, 0, 1.2, .8, { c: 0xffe08a, s: .25, r: .8, v: 2.4, l: .5 }); if (this.taps >= 4) { this.open = .001; const R = RARITY[this.d.rarity]; this.st.tint(R.color); this.c.visible = true; this.c.scale.setScalar(.01); snd('rare'); this.st.fx.burst(0, 24, 0, .7, 0, { c: 0xffffff, s: .5, s1: 1.2, r: .9, v: 3, l: .7, a: .8 }); this.st.fx.burst(2, 40, 0, .9, 0, { c: [R.color, 0xffffff], s: .34, r: 1, v: 4.5, l: 1.1 }); setTimeout(() => { snd('honk'); const nw = this.nw; if (nw) this.G.discover(this.d, true); this.finish({ car: this.d, nw, title: nw ? t('isNew') : nm(RARITY[this.d.rarity]), cash: nw ? 0 : cash(150, 200), gems: nw ? 3 + RORDER.indexOf(this.d.rarity) * 3 : 3 }); }, 1500); } }
  update(dt) { super.update(dt); this.sh = Math.max(0, this.sh - dt * 1.4); const g = this.st.extra; if (!g) return; g.rotation.z = Math.sin(this.time * 46) * this.sh * .07; g.scale.set(1 + this.sh * .08, 1 - this.sh * .08, 1 + this.sh * .08); if (this.open) { this.open += dt; const o = this.open; this.box.position.y = o * o * 9; this.box.rotation.z = o * .6; this.box.visible = o < 1; g.position.x = -.45 - Math.max(0, o - .35) ** 2 * 9; g.visible = o < 1.5; const k = Math.min(1, o * 2.2), e = 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; this.c.scale.setScalar(Math.max(.01, e)); this.c.position.y = .02 + Math.max(0, 1 - o) * .3; if (o > 1.2) this.st.spin = true; } else this.st.rot = -.55 + Math.sin(this.time * .6) * .12; }
  frame(w, h) { this.st.frame(w, h, { w: this.open ? 3.9 : 5.2, pitch: .34 }); }
}
