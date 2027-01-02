// Prozedurale Fahrzeuge: Aus Kurven (Dachlinie, Grundriss, Radhäuser …) entsteht pro Modell
// eine eigene, gerundete Karosserie. Scheinwerfer, Grill, Fugen usw. werden auf die
// berechnete Oberfläche projiziert und sitzen dadurch immer passgenau.
// Fahrzeug zeigt nach +x, Boden ist y = 0.
import * as T from '../three.js';
import { Batch, rbox, box, cyl, rcyl, sph, tor, tube, caps } from './geo.js';
import { wheelGeo, rimBase } from './wheels.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// Monotone kubische Interpolation – keine Überschwinger in der Karosserielinie
function curve(pts) {
  const n = pts.length, x = pts.map(p => p[0]), y = pts.map(p => p[1]), d = [], m = [];
  if (n === 1) return () => y[0];
  for (let i = 0; i < n - 1; i++) d[i] = (y[i + 1] - y[i]) / (x[i + 1] - x[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  return t => {
    if (t <= x[0]) return y[0]; if (t >= x[n - 1]) return y[n - 1];
    let i = 0; while (t > x[i + 1]) i++;
    const h = x[i + 1] - x[i], s = (t - x[i]) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * y[i] + (s3 - 2 * s2 + s) * h * m[i] + (-2 * s3 + 3 * s2) * y[i + 1] + (s3 - s2) * h * m[i + 1];
  };
}

// Sammelt Dreiecke und erzeugt eine kompakte Geometrie mit weichen Normalen
class Surf {
  constructor() { this.p = []; this.i = []; }
  v(x, y, z) { this.p.push(x, y, z); return this.p.length / 3 - 1; }
  grid(rows, pick = () => true, flip = false) {
    const ids = rows.map(r => r.map(q => this.v(...q)));
    for (let a = 0; a < rows.length - 1; a++) for (let b = 0; b < rows[a].length - 1; b++) if (pick(a, b)) {
      const q = [ids[a][b], ids[a + 1][b], ids[a + 1][b + 1], ids[a][b + 1]]; if (flip) q.reverse();
      this.i.push(q[0], q[1], q[2], q[0], q[2], q[3]);
    }
    return this;
  }
  geo() {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setIndex(this.i); g.computeVertexNormals(); return g;
  }
}
// Teilmenge eines Gitters, aber mit den Normalen des ganzen Gitters (nahtlose Übergänge Lack/Glas)
function splitGrid(rows, cls) {
  const s = new Surf().grid(rows), full = s.geo(), nR = rows[0].length, out = {};
  const P = full.attributes.position, N = full.attributes.normal;
  for (let a = 0; a < rows.length - 1; a++) for (let b = 0; b < nR - 1; b++) {
    const c = cls(a, b); if (!c) continue; const o = out[c] ||= { p: [], n: [], i: [], m: new Map() };
    const id = (r, k) => { const g = r * nR + k; if (!o.m.has(g)) { o.m.set(g, o.p.length / 3); o.p.push(P.getX(g), P.getY(g), P.getZ(g)); o.n.push(N.getX(g), N.getY(g), N.getZ(g)); } return o.m.get(g); };
    const q = [id(a, b), id(a + 1, b), id(a + 1, b + 1), id(a, b + 1)]; o.i.push(q[0], q[1], q[2], q[0], q[2], q[3]);
  }
  for (const k in out) { const o = out[k], g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(o.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(o.n, 3)); g.setIndex(o.i); out[k] = g; }
  return out;
}

const DARK = 0x1b1f27, CHROME = 0xd9dee4;

export function buildCar(d) {
  const L = d.L, HW = d.W / 2, g = d.g, R = d.R, Rr = d.Rr || d.R, xe = L / 2;
  const X = t => (t - .5) * L, TT = x => x / L + .5;
  const xf = X(d.wf), xr = X(d.wr), Ra = R * 1.13, Rb = Rr * 1.13;
  const topC = curve(d.top), plan = curve(d.plan || [[0, .88], [.1, .97], [.3, 1], [.72, 1], [.9, .95], [1, .82]]);
  const crown = d.crown ?? .035, rc = d.rc ?? .07, tuck = d.tuck ?? .07, fl = d.flare ?? .025;
  const rEf = d.rEf ?? .13, rEr = d.rEr ?? .1, rI = d.rI ?? .1;
  const ends = x => { let e = 0; if (x > xe - rEf) { const s = clamp((x - xe + rEf) / rEf); e = 1 - Math.sqrt(1 - s * s); } else if (x < -xe + rEr) { const s = clamp((-xe + rEr - x) / rEr); e = 1 - Math.sqrt(1 - s * s); } return e; };
  const W = x => HW * plan(TT(x)) - ends(x) * rI;
  const top = x => topC(TT(x)) - ends(x) * rI * .55;
  const bot = x => g + ends(x) * rI * .5;
  const ysh = x => top(x) - crown - rc;
  const yn = (x, y) => clamp((y - bot(x)) / Math.max(.02, ysh(x) - bot(x)));
  const prof = n => n < .55 ? lerp(1 - tuck, 1, ss(0, .55, n)) : 1 - (d.shIn ?? .05) * ((n - .55) / .45) ** 2;
  const arch = x => { const a = Math.abs(x - xf), b = Math.abs(x - xr); if (a <= Ra) return R + Math.sqrt(Ra * Ra - a * a); if (b <= Rb) return Rr + Math.sqrt(Rb * Rb - b * b); return 0; };
  const flare = (x, y) => {
    const n = yn(x, y), k = clamp(1 - Math.abs(n - .62) / .62);
    return k * (fl * ss(1.9, .8, Math.abs(x - xf) / Ra) + (d.flareR ?? fl) * ss(1.9, .8, Math.abs(x - xr) / Rb) - (d.waist ?? 0) * ss(.5, 0, Math.abs(TT(x) - (d.wf + d.wr) / 2) / .5));
  };
  const hw = (x, y) => W(x) * prof(yn(x, y)) + flare(x, y);
  const WT = x => hw(x, ysh(x));
  const topY = (x, z) => { const w = WT(x), a = Math.abs(z), c = w - rc; return a <= c ? top(x) - crown * (a / c) ** 2 : ysh(x) + Math.sqrt(Math.max(0, rc * rc - (a - c) ** 2)); };
  const lean = (x, y) => -(d.leanF ?? .05) * ss(.8, 1, TT(x)) * yn(x, y) ** 1.5 + (d.leanR ?? .03) * ss(.15, 0, TT(x)) * yn(x, y) ** 1.5;
  const out = (x, y) => x + lean(x, y);

  // ---------- Karosserie ----------
  let xs = []; for (let i = 0; i <= 26; i++) xs.push(-xe + L * i / 26);
  for (const [xw, r] of [[xf, Ra], [xr, Rb]]) { xs = xs.filter(x => Math.abs(x - xw) > r * 1.06); for (const k of [-1.003, -1, -.96, -.86, -.7, -.48, -.24, 0, .24, .48, .7, .86, .96, 1, 1.003]) xs.push(xw + r * k); }
  for (let k = 0; k <= 5; k++) { const s = Math.sin(k / 5 * Math.PI / 2); xs.push(xe - rEf + rEf * s, -xe + rEr - rEr * s); }
  xs = [...new Set(xs.map(x => +clamp(x, -xe, xe).toFixed(5)))].sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > 5e-4);
  const SN = [0, .12, .28, .45, .6, .75, .88, 1];
  const section = x => {
    const lo = arch(x), yb = bot(x), ys = ysh(x), w = WT(x), h = [];
    const e = Math.max(yb, lo); h.push([out(x, e), e, hw(x, e) - .09]);
    for (const n of SN) { const y = Math.max(lerp(yb, ys, n), Math.min(lo, ys)); h.push([out(x, y), y, hw(x, y)]); }
    for (const a of [30, 60, 90]) { const A = a * Math.PI / 180, z = w - rc + rc * Math.cos(A); h.push([out(x, topY(x, z)), topY(x, z), z]); }
    for (const k of [.66, .33, 0]) { const z = (w - rc) * k; h.push([out(x, topY(x, z)), topY(x, z), z]); }
    return h;
  };
  const secs = xs.map(section);
  const full = secs.map(h => [...h, ...h.slice(0, -1).reverse().map(p => [p[0], p[1], -p[2]])]);
  const paint = new Batch(), det = new Batch(), lit = new Batch(), glassB = [];
  const body = new Surf().grid(full); paint.add(body.geo(), 0xffffff);
  for (const [h, f] of [[secs.at(-1), 1], [secs[0], -1]]) { // Abschlussflächen vorn/hinten
    const s = new Surf(), r = h.slice(1); s.grid(r.map(p => [[p[0], p[1], p[2]], [p[0], p[1], 0], [p[0], p[1], -p[2]]]), () => true, f > 0); paint.add(s.geo(), 0xffffff);
  }

  // ---------- Dachaufbau ----------
  const c = d.cab, x0 = X(c.r0), x1 = X(c.r1), x2 = X(c.f1), x3 = X(c.f0), hr = c.hr ?? c.h;
  const pr = c.cr ?? .9, pf = c.cf ?? .92;
  const cabTop = x => {
    if (x < x1) { const s = clamp((x - x0) / (x1 - x0)); return lerp(top(x0) - .03, hr, s ** pr); }
    if (x > x2) { const s = clamp((x3 - x) / (x3 - x2)); return lerp(top(x3) - .03, c.h, s ** pf); }
    const s = (x - x1) / (x2 - x1); return lerp(hr, c.h, s) + Math.sin(s * Math.PI) * (c.bow ?? .025);
  };
  const base = c.base ?? .9, taper = c.taper ?? .2, H = Math.max(hr, c.h);
  const belt = x => Math.min(topY(x, WT(x) * base), cabTop(x));
  const cw = (x, y) => WT(x) * base * (1 - taper * clamp((y - belt(x)) / (H - belt(x) + .001), 0, 1.1));
  const rr = x => Math.min(c.rr ?? .07, Math.max(.004, (cabTop(x) - belt(x)) * .3)), cc = x => Math.min(.025, (cabTop(x) - belt(x)) * .1);
  let cx = [x0]; const push = (a, b, n) => { for (let i = 1; i <= n; i++) cx.push(lerp(a, b, i / n)); };
  const e = .018; cx.push(x0 + e * 1.6); push(x0 + e * 1.6, x1 - e, 5); push(x1 - e, x1 + e, 1); push(x1 + e, x2 - e, 7); push(x2 - e, x2 + e, 1); push(x2 + e, x3 - e * 1.6, 5); cx.push(x3);
  const pil = (c.b || [.5]).map(X), sol = (c.solid || []).map(([a, b]) => [X(a), X(b)]), cp = X(c.cp ?? c.r1);
  for (const p of pil) cx.push(p - .022, p + .022); for (const q of sol) cx.push(...q); cx.push(cp);
  cx = [...new Set(cx.map(x => +x.toFixed(5)))].sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > 2e-3);
  const csec = x => {
    const yt = cabTop(x), b = belt(x), r = rr(x), ys = Math.max(b - .02, yt - cc(x) - r), h = [];
    const wb = Math.min(b + (c.sill ?? .03), ys), wt = Math.max(wb, ys - .012);
    for (const y of [b - .09, wb, lerp(wb, wt, .5), wt, ys]) h.push([x, y, cw(x, y)]);
    const w = cw(x, ys); for (const a of [35, 65, 90]) { const A = a * Math.PI / 180; h.push([x, ys + r * Math.sin(A), w - r + r * Math.cos(A)]); }
    for (const k of [.6, 0]) h.push([x, ys + r + cc(x) * (1 - k * k), (w - r) * k]);
    return h;
  };
  const cr = cx.map(csec).map(h => [...h, ...h.slice(0, -1).reverse().map(p => [p[0], p[1], -p[2]])]);
  const nC = cr[0].length, mid = (nC - 1) / 2, roofKind = c.roof === 'black' ? 'black' : c.roof === 'glass' ? 'glass' : 'paint';
  const cells = splitGrid(cr, (a, b) => {
    const k = b < mid ? b : nC - 2 - b, xm = (cx[a] + cx[a + 1]) / 2; // k: 0 Sockel, 1–2 Fenster, 3 Rahmen, 4–6 Ecke, 7–8 Dach
    if (k === 1 || k === 2) {
      if (sol.some(s => xm > s[0] && xm < s[1]) || xm < cp || xm > x3 - .03) return 'paint';
      if (pil.some(p => Math.abs(xm - p) < .022)) return 'black';
      return 'glass';
    }
    if (k >= 7) { if (xm > x2 + e * .5 && xm < x3 - e) return 'glass'; if (xm < x1 - e * .5 && xm > x0 + e && !c.noRear) return 'glass'; if (xm > x1 && xm < x2) return roofKind; }
    if (k >= 4 && roofKind === 'black' && xm > x1 && xm < x2) return 'black';
    return 'paint';
  });
  if (cells.paint) paint.add(cells.paint, 0xffffff); if (cells.glass) glassB.push(cells.glass); if (cells.black) det.add(cells.black, 0x14171d);

  // ---------- Projektion auf die Oberfläche ----------
  const inside = (x, y, z) => y > bot(x) && y < topY(x, z) && Math.abs(z) < hw(x, y);
  const endX = (y, z, f) => { // erster Treffer von vorn (f=1) bzw. hinten (f=-1)
    let a = 0; if (inside(f * xe, y, z)) return out(f * xe, y);
    while (a < .9 && !inside(f * (xe - a), y, z)) a += .012;
    let lo = Math.max(0, a - .012), hi = a; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; inside(f * (xe - m), y, z) ? hi = m : lo = m; }
    return out(f * (xe - hi), y);
  };
  const put = (bt, rows, col, flip) => bt.add(new Surf().grid(rows, () => true, flip).geo(), col);
  // Viereck auf Front/Heck: zi/zo innen/außen, y-Werte innen unten/oben, außen unten/oben
  const quad = (bt, f, col, zi, zo, yib, yit, yob, yot, lay = 1, both = true) => {
    for (const s of both ? [1, -1] : [1]) {
      const rows = []; for (let a = 0; a <= 7; a++) { const u = a / 7, r = []; for (let b = 0; b <= 3; b++) { const v = b / 3, z = lerp(zi, zo, u), y = lerp(lerp(yib, yob, u), lerp(yit, yot, u), v); r.push([endX(y, z, f) + f * .006 * lay, y, z * s]); } rows.push(r); }
      put(bt, rows, col, (s > 0) === (f > 0));
    }
  };
  const disc = (bt, f, col, zc, yc, rad, lay = 1, both = true, ry = rad) => {
    for (const s of both ? [1, -1] : [1]) {
      const rows = []; for (let a = 0; a <= 16; a++) { const A = a / 16 * 6.28319, r = []; for (const q of [0, .55, 1]) { const z = zc + Math.cos(A) * rad * q, y = yc + Math.sin(A) * ry * q; r.push([endX(y, z, f) + f * (.006 * lay + (1 - q * q) * .012), y, z * s]); } rows.push(r); }
      put(bt, rows, col, (s > 0) !== (f > 0));
    }
  };
  // Band auf der Seite (in x/y), Band auf der Oberseite (in x/z)
  const side = (bt, col, xa, ya, xb, yb, xc, yc, xd, yd, lay = 1) => { // a unten-hinten, b unten-vorn, c oben-vorn, d oben-hinten
    for (const s of [1, -1]) { const rows = []; for (let a = 0; a <= 8; a++) { const u = a / 8, r = []; for (let b = 0; b <= 3; b++) { const v = b / 3, x = lerp(lerp(xa, xb, u), lerp(xd, xc, u), v), y = lerp(lerp(ya, yb, u), lerp(yd, yc, u), v); r.push([x, y, (hw(x, y) + .005 * lay) * s]); } rows.push(r); } put(bt, rows, col, s < 0); }
  };
  const deck = (bt, col, xa, xb, z0, z1, lay = 1, sym = true, n = 14) => {
    for (const s of sym ? [1, -1] : [1]) { const rows = []; for (let a = 0; a <= n; a++) { const x = lerp(xa, xb, a / n), r = []; for (let b = 0; b <= 3; b++) { const z = lerp(z0, z1, b / 3); r.push([out(x, top(x)), topY(x, z) + .005 * lay, z * s]); } rows.push(r); } put(bt, rows, col, s > 0); }
  };
  const roofStrip = (bt, col, xa, xb, z0, z1, lay = 1) => { for (const s of [1, -1]) { const rows = []; for (let a = 0; a <= 12; a++) { const x = lerp(xa, xb, a / 12), r = []; for (const z of [z0, z1]) r.push([x, cabTop(x) + .006 * lay - .004, z * s]); rows.push(r); } put(bt, rows, col, s > 0); } };

  // ---------- Innenleben, Unterboden, Fugen ----------
  const bxa = xr - Rr * .95, bxb = xf + R * .95, iw = Math.min(WT(bxa), WT(bxb), WT((xf + xr) / 2)) - .1, ih = Math.min(ysh(bxa), ysh(bxb), ysh(0), ysh(xf)) - .03;
  det.add(box(bxb - bxa, ih - g, iw * 2), 0x0d1015, (bxa + bxb) / 2, (ih + g) / 2, 0);
  det.add(box(L - .34, .05, Math.min(W(xe - .17), W(-xe + .17)) * 1.7), 0x0d1015, 0, g + .05, 0);
  const seamY = x => ysh(x) - .005, seam = x => side(det, 0x20242c, x - .006, Math.max(g + .05, arch(x) + .01), x + .006, Math.max(g + .05, arch(x) + .01), x + .006, seamY(x), x - .006, seamY(x));
  for (const t of d.doors || []) seam(X(t));
  for (const t of d.handles || []) side(det, d.chrome ? CHROME : 0x20242c, X(t) - .06, ysh(X(t)) - .06, X(t) + .03, ysh(X(t)) - .06, X(t) + .03, ysh(X(t)) - .035, X(t) - .06, ysh(X(t)) - .035, 2);
  if (d.sill !== 0) side(det, d.sill || DARK, xr + Rb * 1.05, g - .005, xf - Ra * 1.05, g - .005, xf - Ra * 1.05, g + .045, xr + Rb * 1.05, g + .045, 1.5);
  // Spiegel
  if (d.mirror !== 0) { const mx = x3 - (d.mx ?? .2), my = belt(mx) + .075; for (const s of [1, -1]) { paint.add(rbox(.075, .075, .1, .028), 0xffffff, mx, my, s * (cw(mx, my) + .085)); det.add(box(.04, .02, .08), DARK, mx, my - .03, s * (cw(mx, my) + .03)); } }
  // Kennzeichen
  const plate = (f, y) => quad(det, f, 0xf4f4ee, 0, .13, y - .03, y + .03, y - .03, y + .03, 3); if (d.plateF) plate(1, d.plateF); plate(-1, d.plateR || g + .16);

  // ---------- Motorhaube (klappbar) ----------
  const hxa = x3 + .015; let hxb = X(d.hoodEnd ?? .92);
  while (hxb > hxa + .25 && (top(hxb - .06) - top(hxb)) / .06 > .62) hxb -= .015; // nicht in die steile Nase hinein
  const hwz = WT((hxa + hxb) / 2) * (d.hoodW ?? .74);
  const hGrid = (o, k) => { const rows = []; for (let a = 0; a <= 12; a++) { const x = lerp(hxa, hxb, a / 12), r = [], w = hwz * (1 - .12 * (a / 12) ** 3) * k; for (let b = 0; b <= 10; b++) { const z = lerp(-w, w, b / 10); r.push([out(x, top(x)) + (a === 12 ? (k - 1) * .5 : 0), topY(x, z) + o, z]); } rows.push(r); } return new Surf().grid(rows, () => true, true).geo(); };
  const hinge = [hxa, top(hxa), 0], hoodG = hxb - hxa > .2 ? hGrid(.017, 1) : null;
  if (hoodG) det.add(hGrid(.009, 1.022), 0x14181f);

  // ---------- modellspezifische Teile ----------
  const ctx = { T, d, L, xe, X, W, WT, top, topY, hw, belt, cabTop, cw, endX, x0, x1, x2, x3, xf, xr, g, R, Rr, H, quad, disc, side, deck, roofStrip, paint, det, lit, lerp, rbox, box, cyl, rcyl, sph, tor, tube, caps, DARK, CHROME, out };
  d.build(ctx);

  const wf = wheelGeo(d.rim, R, d.tw ?? .17), wr = wheelGeo(d.rim, Rr, d.twr ?? d.tw ?? .17);
  const zf = hw(xf, R + Ra) - (d.tw ?? .17) / 2 + (d.stance ?? .01), zr = hw(xr, Rr + Rb) - (d.twr ?? d.tw ?? .17) / 2 + (d.stance ?? .01);
  for (const [x, z, r] of [[xf, zf, R], [xr, zr, Rr]]) for (const s of [1, -1]) { det.add(rcyl(r * .52, .03, .01, 16), 0x9aa3ad, x, r, s * (z - .03), Math.PI / 2, 0, 0); det.add(box(r * .3, r * .5, .06), 0xd6332c, x + r * .36, r + .01, s * (z - .03)); }
  const fin = (b, o) => b.empty ? null : b.build(o);
  const paintG = fin(paint, { ao: 0 }); paintG.deleteAttribute('color');
  const dirt = (gg) => { gg.setAttribute('aDirt', new T.BufferAttribute(new Float32Array(gg.attributes.position.count).fill(1), 1)); return gg; };
  dirt(paintG); if (hoodG) dirt(hoodG);
  const glb = new Batch(); glassB.forEach(q => glb.add(q, 0xffffff));
  return {
    paint: paintG, hood: hoodG, hinge, glass: fin(glb, { ao: 0 }), detail: fin(det, { ao: .25, aoH: .35 }), lights: fin(lit, { ao: 0 }),
    wheels: [[xf, R, zf, 0, R, d.tw ?? .17], [xf, R, -zf, 1, R, d.tw ?? .17], [xr, Rr, zr, 0, Rr, d.twr ?? d.tw ?? .17], [xr, Rr, -zr, 1, Rr, d.twr ?? d.tw ?? .17]], wf, wr, L, W: d.W, H, hoodX: (hxa + hxb) / 2, hoodY: top((hxa + hxb) / 2), noseX: xe
  };
}
