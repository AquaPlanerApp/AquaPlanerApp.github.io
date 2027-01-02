// Lebendige Simulation der sichtbaren Etage: Autos fahren vor, Mechaniker arbeiten, Kunden zahlen und fahren weg.
import * as T from '../three.js';
import { S } from '../core/state.js';
import { snd } from '../core/audio.js';
import { ROWS, FH, LX, RX, ROAD_L, ROAD_R, ROAD_F, ROAD_F2 } from '../data/layout.js';
import { FLOORS } from '../data/stations.js';
import { RARITY, RORDER, VEHICLES } from '../data/vehicles.js';
import { Rig } from '../gfx/rigs.js';
import { Person } from '../gfx/people.js';
import { takeCar, giveCar } from '../gfx/car.js';
import { tierOf, workTime, mechSpeed, pickCar } from './economy.js';

// Linienzug mit abgerundeten Ecken → gleichmäßig abtastbarer Weg
export function makePath(pts, r = 1.9) {
  const out = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, la * .49, lc * .49), p = [b[0] + (a[0] - b[0]) / la * q, b[1] + (a[1] - b[1]) / la * q], s = [b[0] + (c[0] - b[0]) / lc * q, b[1] + (c[1] - b[1]) / lc * q]; for (let k = 0; k <= 8; k++) { const t = k / 8, u = 1 - t; out.push([u * u * p[0] + 2 * u * t * b[0] + t * t * s[0], u * u * p[1] + 2 * u * t * b[1] + t * t * s[1]]); } }
  out.push(pts.at(-1)); const d = [0]; for (let i = 1; i < out.length; i++) d.push(d[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1])); return { p: out, d, len: d.at(-1) };
}
function at(P, s) { s = Math.max(0, Math.min(P.len, s)); let a = 0, b = P.d.length - 1; while (b - a > 1) { const m = (a + b) >> 1; P.d[m] <= s ? a = m : b = m; } const k = (s - P.d[a]) / (P.d[b] - P.d[a] || 1); return [P.p[a][0] + (P.p[b][0] - P.p[a][0]) * k, P.p[a][1] + (P.p[b][1] - P.p[a][1]) * k]; }

let auraG, beamG; const auraMats = new Map();
function aura(hex) { // Lichtkranz und Strahl für seltene Ankünfte
  if (!auraG) { auraG = new T.RingGeometry(1.05, 2.0, 40, 1).rotateX(-Math.PI / 2); beamG = new T.CylinderGeometry(1.5, 1.7, 6, 28, 1, true).translate(0, 3, 0); }
  if (!auraMats.has(hex)) { const mk = f => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { c: { value: new T.Color(hex) }, a: { value: 1 } }, vertexShader: 'varying vec3 p;varying vec2 u;void main(){p=position;u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: f }); auraMats.set(hex, [mk('varying vec3 p;uniform vec3 c;uniform float a;void main(){float d=length(p.xz);float k=smoothstep(2.,1.2,d)*smoothstep(1.,1.15,d);float s=.65+.35*sin(atan(p.z,p.x)*10.);gl_FragColor=vec4(c,k*a*s);}'), mk('varying vec2 u;uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,pow(1.-u.y,2.2)*.34*a);}')]); }
  const [m1, m2] = auraMats.get(hex), g = new T.Group(); g.ring = new T.Mesh(auraG, m1); g.ring.position.y = .05; g.ring.scale.set(1.15, 1, .95); g.beam = new T.Mesh(beamG, m2); g.beam.renderOrder = 6; g.add(g.ring, g.beam); return g;
}

export class Sim {
  constructor(scene, building, fx, hooks) { this.root = new T.Group(); scene.add(this.root); this.b = building; this.fx = fx; this.h = hooks; this.cars = []; this.st = []; this.mech = []; this.peds = []; this.amb = []; this.f = 0; this.t = 0; this.street(); }
  street() {
    const looks = [{ body: 0xff7aa8, shirt: 0xffd1e0, hat: 'beanie', hatC: 0x8b5cf6, legs: 0x3b4a66, long: 1 }, { body: 0x37b37a, shirt: 0xbdf0d0, hat: '', legs: 0x6b4a2f }, { body: 0x3f7fe0, shirt: 0xcfe2ff, hat: 'cap', hatC: 0xffc93c, legs: 0x2b3a55 }, { body: 0xffb627, shirt: 0xfff0b8, hat: 'cowboy', hatC: 0xd9a86a, legs: 0x3b4a66 }];
    looks.forEach((l, i) => { const p = new Person({ ...l, ped: 1, seed: i * 2 + 1, face: i ? i + 1 : 0 }); p.pose = 'walk'; const dir = i % 2 ? 1 : -1; p.position.set(-14 + i * 8, .08, i < 2 ? 9.1 : 15.3); p.rotation.y = dir > 0 ? 0 : Math.PI; p.dir = dir; p.sp = .9 + i * .12; p.scale.setScalar(.95); this.root.add(p); this.peds.push(p); });
  }
  // Etage betreten: alles neu aufstellen, Stationen sind sofort in Betrieb
  enter(f) {
    for (const c of this.cars) { this.dropAura(c); giveCar(c.o); } this.cars = []; for (const s of this.st) { s.rig.clear(); } for (const m of this.mech) this.in.remove(m.o); if (this.in) this.root.remove(this.in);
    this.f = f; this.oy = f * FH; this.in = new T.Group(); this.in.position.y = this.oy; this.root.add(this.in); this.int = this.b.interior(f); this.int.doors.forEach(d => { d.want = d.open = 0; });
    this.st = ROWS.map((z, i) => ({ i, z, rig: new Rig(this.in, z, this.oy), bay: null, next: null, m: null, p: 0, on: false, cool: Math.random() * .6 })); this.mech = []; this.sync();
    this.st.forEach((s, k) => { if (S.floors[f].st[s.i]) { const c = this.spawn(s, true); c.s = c.P.len; s.bay = c; s.next = null; c.state = 'bay'; this.arrive(s, c, true); if (k < this.mech.length) { const m = this.mech[k], q = s.rig.spots[0]; m.o.position.set(q[0], 0, s.z + q[1]); } } });
  }
  sync() { // Ausbau und Team mit dem Spielstand abgleichen
    const F = S.floors[this.f]; this.st.forEach(s => { const l = F.st[s.i]; if (!l) { if (s.rig.tier !== -1) s.rig.setLocked(); } else { const old = s.rig.tier; s.rig.set(FLOORS[this.f].st[s.i].id, tierOf(l)); if (old > -1 && old !== s.rig.tier) this.poof(0, s.z, 1); else if (old === -1) this.poof(0, s.z, 0); } });
    F.mech.forEach((l, k) => { if (!this.mech[k]) { const o = new Person({ seed: this.f * 4 + k, outfit: S.outfit, face: [0, 1, 4, 2, 3][(this.f * 4 + k) % 5] }); o.position.set(-1.9 + k * .85, 0, 6.35); o.rotation.y = Math.PI / 2; this.in.add(o); this.mech.push({ k, o, s: null, path: null, idle: 0, sp: 0 }); } });
  }
  outfit() { this.mech.forEach(m => m.o.dress({ outfit: S.outfit })); }
  poof(x, z, big) { const y = this.oy; this.fx.burst(0, big ? 26 : 18, x, y + .5, z, { c: 0xf3ead8, s: .5, s1: 1.1, r: .9, v: 2.2, l: .8, a: .8 }); this.fx.burst(2, big ? 26 : 12, x, y + 1, z, { c: [0xffe08a, 0xffffff, 0x9ff5ff], s: .34, r: .9, v: 3, l: .8, vy: 1.5 }); if (big) this.confetti(x, y + 1, z); }
  confetti(x, y, z, n = 46) { this.fx.burst(3, n, x, y, z, { c: [0xff5a4a, 0xffc933, 0x35c46a, 0x2f8cff, 0xff7ad1, 0x19e3d0], s: .2, r: .6, v: 6, vy: 5, g: 9, l: 1.7, vr: 14, d: 1 }); }
  spawn(s, inst) {
    const def = pickCar(this.f, Math.random, this.cars.map(c => c.def.id)), o = takeCar(def.id, Math.floor(Math.random() * def.colors.length)); this.root.add(o);
    const P = inst ? makePath([[LX, s.z], [0, s.z]]) : makePath([[14 + Math.random() * 3, ROAD_F], [ROAD_L, ROAD_F], [ROAD_L, s.z], [LX, s.z]]);
    const c = { o, def, s: 0, v: inst ? 0 : 9, P, st: s, state: 'come', y: 0, blk: 0, hop: 0, vm: (this.f ? 13 : 10) + Math.random() }; s.rig.prep(o); const r = RORDER.indexOf(def.rarity); if (r >= 2) { c.au = aura(RARITY[def.rarity].color); c.au.beam.visible = r >= 3; o.add(c.au); } this.cars.push(c); s.next = c; this.place(c); return c;
  }
  dropAura(c) { if (c.au) { c.o.remove(c.au); c.au = null; } }
  place(c) { const a = at(c.P, c.s - .55), b = at(c.P, c.s + .55), p = at(c.P, c.s); let dx = b[0] - a[0], dz = b[1] - a[1]; const o = c.o; if (dx * dx + dz * dz > .01) { const y = Math.atan2(-dz, dx); let d = y - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); if (c.state !== 'bay') o.steer(Math.max(-.5, Math.min(.5, d * 4))); o.rotation.y += d; } o.position.set(p[0], c.y, p[1]); }
  drive(c, dt, lim = 99) { const rem = c.P.len - c.s; let tv = Math.min(c.vm, lim, c.end ? 99 : Math.sqrt(Math.max(0, 2 * 9 * rem)) + .12); c.v += Math.max(-26 * dt, Math.min(8 * dt, tv - c.v)); const d = Math.min(rem, Math.max(0, c.v * dt)); c.s += d; c.o.roll(d); c.o.body.rotation.z += ((Math.max(-.035, Math.min(.03, (tv - c.v) * .012))) - c.o.body.rotation.z) * Math.min(1, dt * 7); this.place(c); return c.P.len - c.s < .03; }
  gap(c) { // Abstand nach vorn halten
    const o = c.o.position, a = c.o.rotation.y, fx = Math.cos(a), fz = -Math.sin(a); let lim = 99; const L = c.o.model.L; for (const q of [...this.cars, ...this.amb]) { if (q === c || !q.o) continue; const p = q.o.position; if (Math.abs(p.y - o.y) > 1) continue; const dx = p.x - o.x, dz = p.z - o.z, f = dx * fx + dz * fz; if (f < .3 || f > 6) continue; if (Math.abs(dx * fz - dz * fx) > 1.05) continue; lim = Math.min(lim, Math.max(0, (f - (L + q.o.model.L) / 2 - .45) * 2.6)); }
    return lim;
  }
  arrive(s, c, quiet) { s.p = 0; s.on = false; c.o.rotation.y = 0; c.y = this.oy; c.o.steer(0); c.o.body.rotation.z = 0; this.place(c); const r = RORDER.indexOf(c.def.rarity), nw = this.h.seen(c.def); if (r >= 2 || nw) { const col = new T.Color(RARITY[c.def.rarity].color).getHex(); this.fx.burst(2, 14 + r * 7, 0, this.oy + .8, s.z, { c: [col, 0xffffff], s: .36, r: 1, v: 3, vy: 1.6, l: .9 }); if (r >= 3) this.confetti(0, this.oy + 1.3, s.z, 30); if (!quiet || nw) snd(r >= 2 ? 'rare' : 'tier'); } }
  hspot(s) { const q = s.rig.spots; return s.rig.type === 'engine' ? [.95, -1.02, -Math.PI / 2, 'work'] : [q[0][0] > 0 ? -1.15 : 1.15, Math.max(1.02, q[0][1]), Math.PI / 2, 'work']; }
  walk(m, x, z) { const o = m.o.position, P = [[o.x, o.z]]; if (Math.abs(z - o.z) > 1.7) { const ax = (o.x + x) / 2 > 0 ? 2.35 : -2.45; P.push([ax, o.z], [ax, z]); } P.push([x, z]); m.path = P; m.pi = 1; }
  stepMech(m, dt) {
    const o = m.o, l = S.floors[this.f].mech[m.k] || 1; if (m.path) { const q = m.path[m.pi], dx = q[0] - o.position.x, dz = q[1] - o.position.z, d = Math.hypot(dx, dz), v = 3.3 * (1 + .06 * (l - 1)) * dt; if (d <= v) { o.position.x = q[0]; o.position.z = q[1]; if (++m.pi >= m.path.length) m.path = null; } else { o.position.x += dx / d * v; o.position.z += dz / d * v; this.face(o, Math.atan2(-dz, dx), dt); } o.pose = m.path ? 'walk' : 'idle'; m.idle = 0; }
    else if (m.h && m.at) { const q = this.hspot(m.h); this.face(o, q[2], dt); o.pose = m.h.on ? q[3] : 'idle'; }
    else if (m.s && m.at) { const q = m.s.rig.spots[m.sp % m.s.rig.spots.length]; this.face(o, q[2], dt); o.pose = m.s.on ? q[3] : 'idle'; } else { m.idle += dt; o.pose = m.cheer > 0 ? 'cheer' : m.idle > 3 && Math.sin(this.t * .8 + m.k * 2) > .6 ? 'wave' : 'idle'; this.face(o, .35, dt); if (m.idle > 14 && m.o.position.z < 6) { m.idle = 1; this.walk(m, -1.9 + m.k * .85, 6.35); } }
    if (m.cheer > 0) m.cheer -= dt; o.update(dt, 1 + .03 * l);
  }
  face(o, a, dt) { let d = a - o.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); o.rotation.y += d * Math.min(1, dt * 12); }
  step(dt) {
    this.t += dt; const F = S.floors[this.f], f = this.f, lifts = this.int.lifts;
    for (const s of this.st) { const l = F.st[s.i]; if (!l) continue;
      if (!s.next && (s.cool -= dt) <= 0) { this.spawn(s); s.cool = .25; }
      const d = this.int.doors[s.i], n = s.next; d.want = n && n.state === 'enter' ? 1 : 0;
      if (n && n.state === 'wait' && (!s.bay || (s.bay.state !== 'bay' && (s.bay.state !== 'leave' || s.bay.o.position.x > 2.9)))) { if (s.bay) s.bay = null; d.want = 1; if (d.open > .55) { n.state = 'enter'; n.P = makePath([[LX, s.z], [0, s.z]]); n.s = 0; snd('door'); } }
      if (n && n.state === 'enter') { d.want = n.o.position.x < -2.4 ? 1 : 0; if (this.drive(n, dt, 6.5)) { n.state = 'bay'; s.bay = n; s.next = null; this.arrive(s, n); } }
      const c = s.bay; if (c && c.state === 'bay') {
        if (!s.m) { let b = null, bd = 1e9; for (const m of this.mech) if (!m.s) { const q = Math.abs(m.o.position.z - s.z) + (m.h ? (m.h === s ? -9 : 20) : 0); if (q < bd) { bd = q; b = m; } } if (b) { if (b.h) { b.h.m2 = null; b.h = null; } s.m = b; b.s = s; b.at = false; b.sp = 0; const q = s.rig.spots[0]; this.walk(b, q[0], s.z + q[1]); } }
        const m = s.m; if (m && !m.at && !m.path) { m.at = true; s.on = true; m.o.hold(FLOORS[f].st[s.i].tool); }
        if (s.on) { const T0 = workTime(f, s.i, l) / mechSpeed(F.mech[m.k] || 1) / (s.m2 && s.m2.at ? 1.7 : 1); s.p = Math.min(1, s.p + dt / T0); const N = s.rig.spots.length, w = Math.min(N - 1, Math.floor(s.p * N)); if (w !== m.sp && !m.path) { m.sp = w; const q = s.rig.spots[w]; m.path = [[0, 0], [q[0], s.z + q[1]]]; m.pi = 1; }
          this.noise(s, dt); if (s.p >= 1) this.done(s, c, m); } }
      s.rig.update(dt, s.bay && s.bay.state === 'bay' ? s.bay.o : null, s.p, s.on, this.fx, snd);
    }
    for (const c of this.cars) { const o = c.o;
      if (c.state === 'come') { let lim = this.gap(c); if (lim < .3) { c.blk += dt; if (c.blk > 2.2) lim = 4; if (c.blk > 3.4) c.blk = 0; } else if (c.blk < 2.2) c.blk = 0; if (this.drive(c, dt, lim)) { c.state = f ? 'up' : 'wait'; c.o.steer(0); if (f) snd('lift'); } }
      else if (c.state === 'up') { c.y = Math.min(this.oy, c.y + dt * (3.4 + f * 2.2)); this.place(c); if (c.y >= this.oy) c.state = 'wait'; }
      else if (c.state === 'leave') { if (f) { if (this.drive(c, dt, 7)) { c.state = 'down'; } } else { let lim = o.position.x > RX - 1 ? this.gap(c) : 99; if (lim < .3) { c.blk += dt; if (c.blk > 2.2) lim = 4; if (c.blk > 3.4) c.blk = 0; } if (this.drive(c, dt, lim)) c.dead = 1; } }
      else if (c.state === 'down') { c.y = Math.max(0, c.y - dt * (3.6 + f * 2.4)); this.place(c); if (c.y <= 0) { c.state = 'road'; c.P = makePath([[RX, c.st.z], [ROAD_R, c.st.z], [ROAD_R, -44]]); c.s = 0; c.end = 1; } }
      else if (c.state === 'road') { if (this.drive(c, dt, this.gap(c))) c.dead = 1; }
      if (c.hop > 0) { c.hop -= dt * 2.6; o.body.position.y = Math.abs(Math.sin(c.hop * Math.PI * 2)) * .2 * Math.max(0, c.hop); if (c.hop <= 0) o.body.position.y = 0; }
      if (c.au) { c.au.ring.rotation.y += dt * 1.5; c.au.beam.material.uniforms.a.value = .8 + Math.sin(this.t * 5) * .2; if (Math.random() < dt * 7) this.fx.emit(2, o.position.x, o.position.y + .5, o.position.z, { c: RARITY[c.def.rarity].color, s: .26, r: .8, l: .7, vy: .9 }); }
      if (c.dead) { this.dropAura(c); if (c.st.bay === c) c.st.bay = null; giveCar(o); }
    }
    this.cars = this.cars.filter(c => !c.dead);
    if (lifts.length) for (const s of this.st) { const n = s.next, L = lifts[0][s.i], R = lifts[1][s.i]; const ty = n && (n.state === 'up') ? n.y - this.oy : n && n.state === 'come' ? -this.oy : 0; L.position.y += (ty - L.position.y) * (n && n.state === 'up' ? 1 : Math.min(1, dt * 5)); const q = this.cars.find(c => c.st === s && c.state === 'down'); R.position.y += ((q ? q.y - this.oy : 0) - R.position.y) * (q ? 1 : Math.min(1, dt * 4)); }
    const spare = this.mech.length > F.st.filter(Boolean).length; for (const m of this.mech) if (!m.s && !m.h) { const s = !spare ? null : this.st.filter(s => s.on && !s.m2 && s.p < .6).sort((a, b) => a.p - b.p)[0]; if (s && !this.st.some(q => q.bay && q.bay.state === 'bay' && !q.m)) { m.h = s; s.m2 = m; m.at = false; const q = this.hspot(s); this.walk(m, q[0], s.z + q[1]); } } else if (m.h && !m.path && !m.at) { m.at = true; m.o.hold(FLOORS[f].st[m.h.i].tool); }
    for (const m of this.mech) this.stepMech(m, dt); this.traffic(dt);
  }
  noise(s, dt) { const k = { oil: ['wrench', 2], engine: ['wrench', 3], weld: ['weld', 3], scan: ['hum', 1], tire: ['', 0], brake: ['gun', .8], rims: ['', 0], align: ['hum', .8], wash: ['water', 2.4], interior: ['vac', 2], polish: ['buff', 2], paint: ['spray', 3] }[s.rig.type]; if (k[1] && Math.random() < dt * k[1]) snd(k[0]); }
  done(s, c, m) {
    s.rig.finish(c.o); s.on = false; s.p = 0; s.m = null; if (s.m2) { s.m2.h = null; s.m2.at = false; s.m2.cheer = .7; s.m2 = null; } m.s = null; m.at = false; m.idle = 0; m.cheer = .7; this.h.pay(this.f, s.i, c.def, m.k, [0, this.oy + 1.5, s.z]); this.fx.coinBurst(Math.min(16, 7 + RORDER.indexOf(c.def.rarity) * 2), 0, this.oy + 1.1, s.z);
    c.state = 'leave'; c.hop = 1; c.s = 0; c.v = .5; c.vm = 9; c.end = !this.f; c.P = this.f ? makePath([[0, s.z], [RX, s.z]]) : makePath([[0, s.z], [ROAD_R, s.z], [ROAD_R, -44]]); if (RORDER.indexOf(c.def.rarity) > 2) snd('rev'); else if (Math.random() < .5) snd('engine');
  }
  traffic(dt) {
    while (this.amb.length < 3) { const i = this.amb.length, V = VEHICLES.filter(v => S.cars[v.id] || v.rarity === 'common'), d = V[Math.floor(Math.random() * V.length)], far = true, o = takeCar(d.id, Math.floor(Math.random() * 4)); this.root.add(o); this.amb.push({ o, def: d, s: this.t < 1 ? 12 + i * 14 : 0, v: 5, vm: 4.6 + Math.random() * 1.6, y: 0, end: 1, blk: 0, hop: 0, P: far ? makePath([[-38 - i * 7, ROAD_F2], [44, ROAD_F2]]) : makePath([[46, ROAD_F], [-42, ROAD_F]]) }); }
    for (const c of this.amb) { let lim = this.gap(c); if (lim < .3) { c.blk += dt; if (c.blk > 3) lim = 4; if (c.blk > 4) c.blk = 0; } if (this.drive(c, dt, lim)) { giveCar(c.o); c.dead = 1; } if (c.hop > 0) { c.hop -= dt * 2.6; c.o.body.position.y = Math.max(0, c.hop) * Math.abs(Math.sin(c.hop * 6.28)) * .2; } } this.amb = this.amb.filter(c => !c.dead);
    for (const p of this.peds) { p.position.x += p.dir * p.sp * dt; if (Math.abs(p.position.x) > 24) { p.dir *= -1; p.rotation.y = p.dir > 0 ? 0 : Math.PI; } const cr = p.position.z < 12 && Math.abs(Math.abs(p.position.x) - 9.2) < 2.2; p.position.y = cr ? .02 : .08; p.update(dt, .62); }
  }
  greet(c) { c.hop = 1; snd('honk'); this.fx.burst(2, 8, c.o.position.x, c.o.position.y + 1.3, c.o.position.z, { c: 0xffe08a, s: .25, v: 2, vy: 1.4, l: .6 }); }
}
