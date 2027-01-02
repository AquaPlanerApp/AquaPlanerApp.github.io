// Werkstattgebäude: pro Etage ein Puppenhaus-Innenraum (vorne/rechts offen), dazu
// geschlossene Fassade für Etagen unterhalb der Ansicht und ein abnehmbares Dach.
import * as T from '../three.js';
import { Batch, rbox, box, cyl, rcyl, sph, ico, tor, rng } from './geo.js';
import { solid, glow, metal, windowGlass } from './materials.js';
import { ROWS, FH, HX, Z0, Z1, LX, RX } from '../data/layout.js';

export const THEMES = [
  { wall: 0xffedcb, low: 0x2e9c93, acc: 0xff8a2b, cap: 0x8a5a3c, f1: '#c9bfae', f2: '#beb4a2', lane: '#aea491', mark: '#ffcf3f', out: 0xf7b25b, sign: 'GARAGE' },
  { wall: 0xdfe8f3, low: 0xd63b3f, acc: 0xffffff, cap: 0x3b4658, f1: '#d9dde4', f2: '#a9b0bc', lane: '#8f98a6', mark: '#ff4f4f', out: 0xdd5148, sign: 'TIRES' },
  { wall: 0xe4f7f4, low: 0x2a8fd6, acc: 0x7ff0e0, cap: 0x2a5f86, f1: '#bfe6ee', f2: '#aadbe6', lane: '#8fc7d8', mark: '#ffffff', out: 0x3aa6d8, sign: 'DETAIL' }
];
const css = h => '#' + h.toString(16).padStart(6, '0');

function floorTexture(t, f) {
  const S = 72, W = Math.round(HX * 2 * S), H = Math.round((Z1 - Z0) * S), c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), r = rng(f + 3), X = v => (v + HX) * S, Z = v => (v - Z0) * S;
  x.fillStyle = t.f1; x.fillRect(0, 0, W, H); const q = f === 1 ? S : S / 1.0; for (let a = 0; a * q < W; a++) for (let b = 0; b * q < H; b++) { if ((a + b) % 2) { x.fillStyle = t.f2; x.fillRect(a * q, b * q, q, q); } } 
  x.strokeStyle = 'rgba(60,50,40,.10)'; x.lineWidth = 2; for (let a = 0; a < W; a += q) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, H); x.stroke(); } for (let b = 0; b < H; b += q) { x.beginPath(); x.moveTo(0, b); x.lineTo(W, b); x.stroke(); }
  for (const z of ROWS) { // Fahrspuren
    x.fillStyle = t.lane; x.beginPath(); x.roundRect(0, Z(z - 1.02), W, 2.04 * S, 0); x.fill();
    x.fillStyle = t.mark; x.fillRect(0, Z(z - 1.02) - 4, W, 8); x.fillRect(0, Z(z + 1.02) - 4, W, 8);
    x.globalAlpha = .55; for (const a of [-3.3, 2.7]) { x.save(); x.translate(X(a), Z(z)); x.beginPath(); x.moveTo(-20, -20); x.lineTo(10, -20); x.lineTo(10, -36); x.lineTo(40, 0); x.lineTo(10, 36); x.lineTo(10, 20); x.lineTo(-20, 20); x.fill(); x.restore(); } x.globalAlpha = 1;
    if (f < 2) for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(35,28,22,${.05 + r() * .09})`; x.beginPath(); x.ellipse(X(-2 + r() * 4), Z(z - .7 + r() * 1.4), 8 + r() * 26, 6 + r() * 14, r() * 3, 0, 7); x.fill(); }
  }
  // weiche Raumecken-Verdunklung (vorberechnete Umgebungsverdeckung)
  const ao = (x0, y0, x1, y1, a, rx, ry, rw, rh) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(30,24,40,${a})`); g.addColorStop(1, 'rgba(30,24,40,0)'); x.fillStyle = g; x.fillRect(rx, ry, rw, rh); };
  ao(0, 0, S * .9, 0, .42, 0, 0, S * .9, H); ao(0, 0, 0, S * 1.1, .42, 0, 0, W, S * 1.1); ao(W, 0, W - S * .35, 0, .18, W - S * .35, 0, S * .35, H); ao(0, H, 0, H - S * .5, .22, 0, H - S * .5, W, S * .5);
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; return tx;
}
export function textPlane(txt, w, h, o = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * h / w); const x = c.getContext('2d'); if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(6, 6, c.width - 12, c.height - 12, 26); x.fill(); if (o.bd) { x.strokeStyle = o.bd; x.lineWidth = 10; x.stroke(); } }
  x.font = `${Math.round(c.height * (o.k || .62))}px Lilita, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; if (o.st) { x.lineWidth = c.height * .1; x.strokeStyle = o.st; x.lineJoin = 'round'; x.strokeText(txt, c.width / 2, c.height * .53, c.width * .9); } x.fillStyle = o.c || '#fff'; x.fillText(txt, c.width / 2, c.height * .53, c.width * .9);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true, toneMapped: !o.glow }));
}

// ---------- Einrichtungsstücke ----------
export const P = {
  cart: (c = 0xe23b3b) => { const b = new Batch().add(rbox(.5, .62, .74, .05), c, 0, .48, 0).add(rbox(.56, .05, .8, .02), 0x2b303a, 0, .82, 0); for (let i = 0; i < 4; i++) b.add(rbox(.02, .1, .64, .008), 0xffffff, .255, .25 + i * .145, 0).add(rbox(.03, .02, .3, .008), 0x2b303a, .275, .27 + i * .145, 0); for (const x of [-.18, .18]) for (const z of [-.28, .28]) b.add(cyl(.07, .07, .05, 10), 0x1b1f27, x, .08, z, Math.PI / 2); return b.add(rbox(.06, .05, .34, .02), 0xc9d0d8, -.1, .87, -.1, 0, .4).add(rcyl(.05, .14, .015, 10), 0x2f9cd6, .1, .92, .2).add(rbox(.12, .1, .2, .03), 0xffb627, .08, .9, -.2); },
  drum: (c = 0x2f7fe0) => new Batch().add(rcyl(.24, .7, .03, 16), c, 0, .36, 0).add(tor(.24, .02, 5, 18), c, 0, .25, 0, Math.PI / 2).add(tor(.24, .02, 5, 18), c, 0, .48, 0, Math.PI / 2).add(cyl(.2, .2, .01, 16), 0x22262e, 0, .715, 0).add(rcyl(.04, .04, .01, 8), 0xffd54a, .1, .73, 0),
  tires: (n = 4) => { const b = new Batch(); for (let i = 0; i < n; i++) b.add(tor(.2, .09, 8, 18), 0x23272f, (i % 2) * .02, .1 + i * .17, (i % 3) * .015, Math.PI / 2); return b; },
  rack: (cols = [0x23272f]) => { const b = new Batch(); for (const z of [-.95, .95]) b.add(rbox(.44, 1.9, .07, .02), 0x49566b, 0, .95, z); for (const y of [.12, .78, 1.44]) b.add(rbox(.44, .06, 1.9, .02), 0xff8a2b, 0, y, 0); for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) { b.add(tor(.2, .075, 6, 12), 0x23272f, 0, .4 + k * .66, -.72 + i * .29); if (cols[1]) b.add(rcyl(.14, .1, .01, 12), cols[(i + k) % cols.length], 0, .4 + k * .66, -.72 + i * .29, Math.PI / 2); } return b; },
  bench: () => { const b = new Batch().add(rbox(.62, .09, 1.9, .03), 0xb9783f, 0, .78, 0).add(rbox(.5, .07, 1.7, .02), 0x8a5a3a, 0, .25, 0); for (const x of [-.24, .24]) for (const z of [-.86, .86]) b.add(rbox(.08, .76, .08, .02), 0x49566b, x, .38, z); return b.add(rbox(.2, .14, .16, .03), 0x2f7fe0, .1, .9, .6).add(rbox(.1, .08, .26, .02), 0x9aa4b0, .1, 1.0, .6).add(rbox(.34, .22, .24, .04), 0xe23b3b, -.05, .93, -.55).add(cyl(.012, .012, .2, 6), 0x22262e, -.05, 1.08, -.55, Math.PI / 2).add(rcyl(.06, .16, .02, 10), 0x3ec46d, .05, .9, 0).add(rcyl(.05, .13, .02, 10), 0xffd23e, .12, .88, -.2).add(rbox(.3, .2, .3, .04), 0xffb627, .0, .4, .3).add(rbox(.3, .16, .4, .04), 0x2e9c93, 0, .37, -.4); },
  shelf: (c = [0xff6b57, 0x3ec46d, 0x2f8cff, 0xffc93c]) => { const b = new Batch(), r = rng(4); for (const z of [-.8, .8]) b.add(rbox(.4, 1.8, .06, .02), 0x49566b, 0, .9, z); for (const y of [.1, .68, 1.24, 1.78]) b.add(rbox(.4, .05, 1.6, .015), 0x6a7890, 0, y, 0); for (const y of [.13, .71, 1.27]) for (let z = -.64; z < .7; z += .27) { const k = Math.floor(r() * 4); r() > .5 ? b.add(rcyl(.09, .32, .025, 10), c[k], .02, y + .17, z) : b.add(box(.24, .22 + r() * .12, .22), c[k], 0, y + .15, z); } return b; },
  plant: () => { const b = new Batch().add(rcyl(.2, .34, .04, 14), 0xf4f0e4, 0, .18, 0).add(rcyl(.17, .03, .01, 12), 0x6b4630, 0, .35, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, k = .3 + (i % 3) * .2; b.add(sph(.13, 8, 6), [0x3fa35a, 0x57bd6c, 0x2f8f4f][i % 3], Math.cos(a) * .17, .5 + k, Math.sin(a) * .17, 0, 0, Math.cos(a) * .5, [.5, 1.7, .5]); } return b; },
  sofa: (c = 0xff7a59) => new Batch().add(rbox(.72, .28, 1.9, .09), c, 0, .3, 0).add(rbox(.26, .62, 1.9, .1), c, -.3, .52, 0).add(rbox(.72, .46, .26, .1), c, 0, .42, .94).add(rbox(.72, .46, .26, .1), c, 0, .42, -.94).add(rbox(.5, .14, .78, .06), 0xffa183, .06, .48, .4).add(rbox(.5, .14, .78, .06), 0xffa183, .06, .48, -.4),
  desk: (c = 0xff8a2b) => new Batch().add(rbox(.66, .9, 2.0, .08), 0xfff4dd, 0, .47, 0).add(rbox(.78, .09, 2.12, .035), 0x8a5a3c, 0, .96, 0).add(rbox(.03, .5, 1.7, .01), c, .335, .5, 0).add(rbox(.26, .2, .34, .04), 0x39475c, -.05, 1.1, .5).add(rbox(.04, .2, .3, .015), 0x5fe0ff, .09, 1.14, .5, 0, 0, -.2).add(sph(.07, 10, 7), 0xffd23e, .1, 1.03, -.2, 0, 0, 0, [1, .7, 1]).add(rcyl(.05, .12, .012, 10), 0xffffff, .05, 1.07, -.6),
  vend: () => new Batch().add(rbox(.66, 1.7, .9, .08), 0xe5383b, 0, .88, 0).add(rbox(.03, 1.05, .56, .02), 0x1d2836, .33, 1.08, -.1).add(rbox(.04, .2, .14, .02), 0xffffff, .33, 1.05, .31).add(rbox(.04, .2, .5, .02), 0x1d2836, .33, .3, -.1), 
  cone: () => new Batch().add(rbox(.34, .04, .34, .015), 0xff7a1a, 0, .03, 0).add(cyl(.03, .13, .4, 12), 0xff7a1a, 0, .25, 0).add(cyl(.066, .09, .1, 12), 0xffffff, 0, .28, 0),
  tank: () => new Batch().add(rcyl(.42, 1.5, .14, 18), 0xe9f6fb, 0, .95, 0).add(rcyl(.43, .2, .03, 18), 0x2a8fd6, 0, .95, 0).add(rcyl(.43, .08, .03, 18), 0x2a8fd6, 0, 1.3, 0).add(tor(.12, .025, 6, 14), 0xff6b57, .44, .6, 0, 0, Math.PI / 2).add(cyl(.03, .03, .8, 8), 0x9aa4b0, .2, 1.9, 0),
  crate: () => { const b = new Batch().add(rbox(.72, .66, .72, .03), 0xcf9555, 0, .34, 0); for (const s of [-.3, .3]) b.add(rbox(.1, .7, .76, .015), 0xe3ad6c, s, .34, 0).add(rbox(.76, .1, .76, .015), 0xe3ad6c, 0, .34 + s * .94, 0); return b; }
};

function interior(f) {
  const t = THEMES[f], S = new Batch(), G = new Batch(), W = new Batch(), h = 2.45, th = .24, grp = new T.Group(), dw = 1.05, dh = 1.62;
  // Bodenplatte
  S.add(rbox(HX * 2 + .5, .3, Z1 - Z0 + .5, .06), t.cap, 0, -.17, 0); if (f) S.add(rbox(HX * 2 + .7, .14, Z1 - Z0 + .7, .05), 0xffffff, 0, -.3, 0);
  const fl = new T.Mesh(new T.PlaneGeometry(HX * 2, Z1 - Z0).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: floorTexture(t, f), roughness: f === 2 ? .28 : .6, metalness: .02, envMapIntensity: f === 2 ? .7 : .4 })); fl.position.y = .002; fl.receiveShadow = true; grp.add(fl);
  // linke Wand mit Toröffnungen
  const xw = -HX - th / 2, seg = (z0, z1, y0, y1) => { const c = (z0 + z1) / 2, d = z1 - z0; if (y0 < .7) S.add(box(th, Math.min(.72, y1) - y0, d), t.low, xw, (y0 + Math.min(.72, y1)) / 2, c); if (y1 > .72) S.add(box(th, y1 - Math.max(.72, y0), d), t.wall, xw, (Math.max(.72, y0) + y1) / 2, c); };
  let z = Z0; for (const r of ROWS) { seg(z, r - dw, 0, h); seg(r - dw, r + dw, dh, h); z = r + dw; for (const s of [-1, 1]) S.add(rbox(.1, dh + .06, .12, .02), 0x49566b, -HX + .04, dh / 2, r + s * (dw + .04)); S.add(rbox(.14, .2, dw * 2 + .3, .03), 0x49566b, -HX + .05, dh + .08, r); for (let i = 0; i < 6; i++) S.add(box(.008, .1, .17), i % 2 ? 0x22262e : 0xffcf3f, -HX + .125, dh + .08, r - dw + .18 + i * .35); G.add(sph(.05, 8, 6), 0x58ff9a, -HX + .12, dh + .32, r); } seg(z, Z1, 0, h);
  S.add(rbox(.05, .05, Z1 - Z0, .015), 0xffffff, -HX + .015, .74, 0);
  // Rückwand
  S.add(box(HX * 2 + th, .72, th), t.low, -th / 2, .36, Z0 - th / 2).add(box(HX * 2 + th, h - .72, th), t.wall, -th / 2, (h + .72) / 2, Z0 - th / 2).add(rbox(HX * 2, .05, .05, .015), 0xffffff, 0, .74, Z0 + .015);
  // Mauerkronen
  S.add(rbox(th + .1, .12, Z1 - Z0 + .2, .03), t.cap, xw, h + .04, -.02).add(rbox(HX * 2 + th * 2 + .1, .12, th + .1, .03), t.cap, -th / 2, h + .04, Z0 - th / 2);
  S.add(rbox(.3, h + .12, .3, .05), t.cap, xw, h / 2, Z1 - .05).add(rbox(.3, h + .12, .3, .05), t.cap, HX - .05, h / 2, Z0 - th / 2);
  // vordere Brüstung und rechte Kante
  S.add(rbox(HX * 2 + .3, .34, .2, .05), t.out, 0, .17, Z1 + .02).add(rbox(HX * 2 + .36, .07, .28, .03), t.cap, 0, .36, Z1 + .02);
  z = Z0; for (const r of [...ROWS, 99]) { const e = Math.min(r - 1.06, Z1); if (e - z > .1) { S.add(rbox(.2, .2, e - z, .04), t.out, HX + .02, .1, (z + e) / 2); } if (r < 99) for (const s of [-1, 1]) S.add(rcyl(.08, .62, .03, 10), 0xffcf3f, HX + .02, .32, r + s * 1.1).add(cyl(.084, .084, .1, 10), 0x22262e, HX + .02, .42, r + s * 1.1); z = r + 1.06; }
  // Fenster und Schild an der Rückwand
  for (const x of [-2.75, 2.75]) { S.add(rbox(1.75, 1.1, .12, .04), 0xffffff, x, 1.58, Z0 + .01); S.add(box(1.55, .9, .1), 0x9fdcf5, x, 1.58, Z0 + .03).add(box(.05, .9, .13), 0xffffff, x, 1.58, Z0 + .03).add(box(1.55, .05, .13), 0xffffff, x, 1.58, Z0 + .03); S.add(box(.5, .9, .012), 0xc9eefb, x - .35, 1.58, Z0 + .09); }
  S.add(rbox(2.5, .86, .14, .1), 0x22304a, 0, 1.66, Z0 + .04); const sg = textPlane(t.sign, 2.3, .7, { c: f === 1 ? '#ffffff' : f ? '#8ffcf0' : '#ffd54a', glow: 1 }); sg.position.set(0, 1.66, Z0 + .125); grp.add(sg);
  for (const s of [-1, 1]) G.add(rbox(.9, .05, .04, .015), 0xfff2c0, s * .7, 2.2, Z0 + .1);
  const nz = [(Z0 + ROWS[0] - 1) / 2 - .1, (ROWS[0] + ROWS[1]) / 2, (ROWS[1] + ROWS[2]) / 2, (ROWS[2] + ROWS[3]) / 2], wx = -HX + .42, put = (b, x, z, ry = 0, s = 1) => S.merge(b, x, 0, z, 0, ry, 0, s);
  if (f === 0) { put(P.bench(), wx, nz[1], 0, .72); put(P.shelf(), wx, nz[2], 0, .78); put(P.cart(), wx, nz[3] + .0, 0, .9); put(P.drum(), -2.9, Z0 + .5); put(P.drum(0xff8a2b), -2.35, Z0 + .42); put(P.tires(3), -1.7, Z0 + .5); put(P.shelf([0xffc93c, 0x2f8cff, 0xe5383b, 0xffffff]), .2, Z0 + .34, -Math.PI / 2, .8); put(P.crate(), 1.9, Z0 + .55, .2, .8); put(P.crate(), 2.6, Z0 + .5, -.1, .7); put(P.tires(4), 3.6, Z0 + .5); }
  if (f === 1) { put(P.rack([0xb9c1cb, 0xe0b04a]), wx, nz[1], 0, .8); put(P.rack(), wx, nz[2], 0, .8); put(P.cart(0x2f7fe0), wx, nz[3], 0, .9); put(P.rack([0xb9c1cb, 0xff5a4a, 0x39475c]), -1.9, Z0 + .36, -Math.PI / 2, .82); put(P.rack([0xe0b04a, 0xb9c1cb]), .2, Z0 + .36, -Math.PI / 2, .82); put(P.tires(5), 1.7, Z0 + .5); put(P.tires(3), 2.25, Z0 + .55); put(P.tires(4), 3.6, Z0 + .5); }
  if (f === 2) { put(P.tank(), wx + .05, nz[1], 0, .82); put(P.shelf([0x5fe0ff, 0xffffff, 0xff8fc0, 0xa5f07a]), wx, nz[2], 0, .78); put(P.cart(0xffffff), wx, nz[3], 0, .9); put(P.shelf([0x5fe0ff, 0xffffff, 0xff8fc0, 0xffe066]), -1.9, Z0 + .34, -Math.PI / 2, .8); put(P.tank(), .0, Z0 + .6, 0, .8); put(P.tank(), .85, Z0 + .6, 0, .7); put(P.plant(), 2.0, Z0 + .5); put(P.plant(), 3.7, Z0 + .5, 1, 1.15); }
  // Empfangsbereich vorne
  put(P.desk([0xff8a2b, 0xd63b3f, 0x2a8fd6][f]), -2.9, 6.95, -.0, .82); put(P.sofa([0xff7a59, 0x3b6fc4, 0x23b5a8][f]), 1.2, 7.35, Math.PI / 2, .78); put(P.plant(), 2.55, 7.5); put(P.vend(), 3.55, 7.3, -Math.PI / 2 + .9, .85); put(P.plant(), -3.95, 7.55, 1, .8);
  // Kübel auf der Brüstung, Kegel
  for (const r of [ROWS[1], ROWS[3]]) put(P.cone(), HX - .35, r - 1.35, 0, .8);
  const add = (b, m, o) => { const q = new T.Mesh(b.build(o), m); grp.add(q); return q; };
  const s = add(S, solid, { ao: .34, aoH: .55 }); s.castShadow = s.receiveShadow = true; add(G, glow, { ao: 0 });
  // Rolltore
  const slat = new Batch(); for (let i = 0; i < 6; i++) slat.add(box(.07, dh / 6 - .012, dw * 2), i % 2 ? 0xe9edf2 : 0xd5dce4, 0, -dh / 12 - i * dh / 6, 0); slat.add(box(.075, .16, dw * 1.5), 0x9fdcf5, 0, -dh * .42, 0); const dg = slat.build({ ao: 0 });
  grp.doors = ROWS.map(r => { const d = new T.Mesh(dg, solid); d.position.set(-HX - .1, dh, r); d.castShadow = true; d.receiveShadow = true; grp.add(d); return Object.assign(d, { open: 0, want: 0 }); });
  // Autoaufzüge für obere Etagen
  grp.lifts = [];
  if (f) {
    const H = f * FH, pole = new Batch(); for (const r of ROWS) for (const x of [LX, RX]) for (const sx of [-1.42, 1.42]) for (const sz of [-.95, .95]) pole.add(box(.12, H + .9, .12), 0xffb627, x + sx, -H + (H + .9) / 2, r + sz).add(box(.16, .1, .16), 0x39475c, x + sx, .9, r + sz); for (const r of ROWS) for (const x of [LX, RX]) for (let y = -H + 1.3; y < 0; y += 1.5) for (const sz of [-.95, .95]) pole.add(box(2.84, .07, .07), 0x39475c, x, y, r + sz);
    const pm = add(pole, solid, { ao: 0 }); pm.castShadow = true;
    const plat = new Batch().add(rbox(2.95, .1, 1.95, .03), 0x49566b, 0, -.06, 0); for (const s of [-1, 1]) { plat.add(rbox(2.95, .1, .1, .03), 0xffcf3f, 0, .02, s * .93); for (let i = 0; i < 7; i++) plat.add(box(.2, .104, .104), 0x22262e, -1.26 + i * .42, .021, s * .93); } const pg = plat.build({ ao: 0 });
    for (const side of [0, 1]) grp.lifts.push(ROWS.map(r => { const m = new T.Mesh(pg, solid); m.castShadow = m.receiveShadow = true; m.position.set(side ? RX : LX, 0, r); grp.add(m); return m; }));
  }
  return grp;
}
function facade(f) { // geschlossene Außenansicht
  const t = THEMES[f], b = new Batch(), G = new Batch(), g = new T.Group(), h = FH - .3;
  b.add(rbox(HX * 2 + .3, h, Z1 - Z0 + .3, .06), t.out, 0, h / 2, 0).add(rbox(HX * 2 + .4, .5, Z1 - Z0 + .4, .05), 0x49566b, 0, .25, 0).add(rbox(HX * 2 + .46, .16, Z1 - Z0 + .46, .05), 0xfff6e3, 0, h - .05, 0);
  const win = (x, y, z, w, hh, ry) => { const s = Math.sin(ry), c = Math.cos(ry); b.add(rbox(w + .18, hh + .18, .1, .03), 0xffffff, x, y, z, 0, ry).add(box(w, hh, .1), 0x9fdcf5, x + s * .03, y, z + c * .03, 0, ry).add(box(.05, hh, .13), 0xffffff, x + s * .03, y, z + c * .03, 0, ry).add(box(w * .3, hh, .006), 0xd2f2fc, x + s * .084 - c * w * .2, y, z + c * .084 + s * w * .2, 0, ry); };
  for (const r of ROWS) { b.add(rbox(.12, 1.8, 2.2, .03), 0xffffff, HX + .15, .9, r); for (let i = 0; i < 6; i++) b.add(rbox(.08, .25, 1.96, .02), i % 2 ? 0xdbe2ea : 0xeaeef3, HX + .2, .2 + i * .27, r); G.add(rbox(.1, .06, .8, .02), 0xfff2c0, HX + .24, 2.05, r); }
  for (const z of [-7.35, -3.95, -.45, 3.05, 6.9]) win(HX + .15, 1.5, z, .8, 1, Math.PI / 2);
  if (f === 0) { b.add(rbox(1.7, 2, .14, .05), 0xffffff, 0, 1, Z1 + .15).add(box(1.4, 1.75, .12), 0x8fd3ee, 0, .95, Z1 + .18).add(box(.06, 1.75, .14), 0xffffff, 0, .95, Z1 + .19); for (let i = 0; i < 8; i++) b.add(rbox(.27, .05, .8, .02), i % 2 ? 0xffffff : 0xff5b45, -.95 + i * .27, 2.15, Z1 + .5, .35); win(-2.7, 1.4, Z1 + .15, 1.7, 1.2, 0); win(2.7, 1.4, Z1 + .15, 1.7, 1.2, 0); } else for (const x of [-2.9, 0, 2.9]) win(x, 1.4, Z1 + .15, 1.9, 1.2, 0);
  const m = new T.Mesh(b.build({ ao: .3, aoH: .7 }), solid); m.castShadow = m.receiveShadow = true; g.add(m, new T.Mesh(G.build({ ao: 0 }), glow)); return g;
}
function roof() {
  const g = new T.Group(), b = new Batch(); b.add(rbox(HX * 2 + .9, .3, Z1 - Z0 + .9, .08), 0x3b4658, 0, .15, 0).add(rbox(HX * 2 + .3, .14, Z1 - Z0 + .3, .04), 0xd8d2c4, 0, .33, 0);
  for (const [x, z] of [[-2.4, -5], [1.8, -4.4]]) { b.add(rbox(1.4, .7, 1.4, .08), 0xe9edf2, x, .7, z); for (let i = 0; i < 4; i++) b.add(box(1.1, .05, .02), 0x8b96a5, x, .5 + i * .12, z + .71); b.add(rcyl(.5, .1, .03, 18), 0x59616f, x, 1.1, z); }
  b.add(rcyl(.16, 1, .03, 10), 0xc9d0d8, -3.2, .8, 1); for (let i = 0; i < 3; i++) b.add(rbox(1.6, .07, 1, .02), 0x2c5fa8, 2.3, .62, -.8 + i * 1.5, .35).add(rbox(1.5, .03, .03, .01), 0xa9c8f0, 2.3, .66, -.8 + i * 1.5, .35);
  // Reklame mit Zahnrad
  for (const x of [-2.6, 2.6]) b.add(cyl(.08, .08, 1.4, 8), 0x49566b, x, .9, 6.6, 0).add(cyl(.06, .06, 1.7, 8), 0x49566b, x, .9, 5.9, -.5); b.add(rbox(7.4, 2, .3, .16), 0x22304a, 0, 2.2, 6.6).add(rbox(7.1, 1.72, .32, .12), 0xff8a2b, 0, 2.2, 6.61).add(rbox(6.8, 1.46, .34, .1), 0x22304a, 0, 2.2, 6.62);
  const m = new T.Mesh(b.build({ ao: .2 }), solid); m.castShadow = m.receiveShadow = true; g.add(m); const s = textPlane('GARAGE EMPIRE', 6.5, 1.3, { c: '#ffd54a', glow: 1, k: .78 }); s.position.set(0, 2.2, 6.81); g.add(s); return g;
}

export class Building {
  constructor(scene) { this.g = new T.Group(); scene.add(this.g); this.fl = []; this.fa = []; this.roof = roof(); this.g.add(this.roof); this.view = -1; this.lift = 1; this.n = 1; }
  interior(f) { if (!this.fl[f]) { const g = this.fl[f] = interior(f); g.position.y = f * FH; this.g.add(g); } return this.fl[f]; }
  facade(f) { if (!this.fa[f]) { const g = this.fa[f] = facade(f); g.position.y = f * FH; this.g.add(g); } return this.fa[f]; }
  // Ansicht: n Etagen gebaut, Blick in Etage f. up (0..1): obere Etagen und Dach abgehoben
  show(f, n) {
    this.view = f; this.n = n; for (let i = 0; i < 3; i++) { if (i < n && i === f) this.interior(i); if (i < n) this.facade(i); if (this.fl[i]) this.fl[i].visible = i === f; if (this.fa[i]) this.fa[i].visible = i < n && i !== f; }
  }
  update(dt) {
    const k = 1 - Math.exp(-dt * 5); this.lift += ((this.open ? 1 : 0) - this.lift) * k; const up = this.lift, e = up * up * 16;
    for (let i = 0; i < this.n; i++) if (this.fa[i] && i !== this.view) { const ab = i > this.view; this.fa[i].position.y = i * FH + (ab ? e * (1 + (i - this.view) * .25) : 0); this.fa[i].visible = !ab || up < .96; }
    this.roof.position.y = this.n * FH - .3 + e * 1.5; this.roof.visible = up < .96;
    const fl = this.fl[this.view]; if (fl) for (const d of fl.doors) { d.open += (d.want - d.open) * (1 - Math.exp(-dt * 9)); d.scale.y = 1 - d.open * .9; }
  }
}
