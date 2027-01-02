// Felgen-Baukasten: jede Felge ist ein einziges Mesh (Reifen + Felge, Vertexfarben). Achse = z, Außenseite = +z.
import * as T from '../three.js';
import { Batch, rbox, box, rcyl, cyl, tor, sph } from './geo.js';

const cache = new Map();
const S = 0xb9c1cb, D = 0x2a2f38, B = 0x11141a, G = 0xe0b04a, W = 0xf3f3f0;
export const RIMS = ['steel', 'cap', 'five', 'ten', 'mesh', 'dish', 'twin', 'turbine', 'star', 'hyper', 'classic', 'offroad', 'white'];
export const SPORT = ['five', 'ten', 'mesh', 'dish', 'twin', 'turbine', 'star', 'hyper'];
export const rimBase = (s, r) => wheelGeo(s, r, .17);

export function wheelGeo(style, R, tw) {
  const key = `${style}|${R}|${tw}`; if (cache.has(key)) return cache.get(key);
  const b = new Batch(), sport = SPORT.includes(style), ri = R * (style === 'offroad' ? .56 : sport ? .74 : .64), zf = tw * .5, H = Math.PI / 2;
  const v = (r, z) => new T.Vector2(r, z), prof = [v(ri * .96, -tw * .46), v(R * .93, -tw * .5), v(R * .985, -tw * .4), v(R, -tw * .25), v(R, tw * .25), v(R * .985, tw * .4), v(R * .93, tw * .5), v(ri, tw * .46)].reverse();
  b.add(new T.LatheGeometry(prof, 22), 0x1e2128, 0, 0, 0, H, 0, 0, [1, -1, 1]);
  if (style === 'offroad') for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; b.add(box(R * .16, R * .1, tw * 1.02), 0x181b21, Math.cos(a) * R, Math.sin(a) * R, 0, 0, 0, a + H); }
  b.add(rcyl(ri, .02, .005, 22), B, 0, 0, tw * .05, H);
  const lip = (c, w = .016) => b.add(tor(ri - w * .4, w, 4, 22), c, 0, 0, zf * .9);
  const spokes = (n, w, c, z = zf * .72, off = 0, len = 1, thick = .03) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28319 + off; b.add(box(ri * .9 * len, w, thick), c, Math.cos(a) * ri * (.5 * len + .04), Math.sin(a) * ri * (.5 * len + .04), z, 0, 0, a); } };
  const hub = (r, c, z = zf * .8) => b.add(rcyl(ri * r, .04, .01, 14), c, 0, 0, z, H);
  switch (style) {
    case 'steel': b.add(rcyl(ri * .93, .03, .01, 22), 0x8d97a3, 0, 0, zf * .55, H); for (let i = 0; i < 8; i++) { const a = i * .7854; b.add(rcyl(ri * .13, .02, .004, 8), B, Math.cos(a) * ri * .66, Math.sin(a) * ri * .66, zf * .66, H); } hub(.34, 0xb8c0ca, zf * .7); lip(0x9aa4b0); break;
    case 'cap': b.add(rcyl(ri * .95, .04, .015, 22), 0xc6ced7, 0, 0, zf * .6, H); for (let i = 0; i < 6; i++) { const a = i * 1.0472; b.add(rbox(ri * .42, ri * .16, .02, .006), D, Math.cos(a) * ri * .62, Math.sin(a) * ri * .62, zf * .82, 0, 0, a); } hub(.24, S, zf * .85); lip(S); break;
    case 'five': lip(S); spokes(5, ri * .3, S); hub(.27, S); break;
    case 'ten': lip(S); spokes(10, ri * .12, S); hub(.25, D); break;
    case 'mesh': lip(G); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28319; for (const k of [-.3, .3]) b.add(box(ri * .95, ri * .07, .024), G, Math.cos(a) * ri * .5, Math.sin(a) * ri * .5, zf * .7, 0, 0, a + k); } hub(.26, G); break;
    case 'dish': lip(S, .026); spokes(5, ri * .26, D, zf * .35); hub(.3, D, zf * .42); b.add(tor(ri * .82, .012, 5, 22), S, 0, 0, zf * .5); break;
    case 'twin': lip(S); for (let i = 0; i < 5; i++) for (const k of [-.13, .13]) { const a = i / 5 * 6.28319 + k; b.add(box(ri * .9, ri * .1, .03), S, Math.cos(a) * ri * .52, Math.sin(a) * ri * .52, zf * .72, 0, 0, a + k * .5); } hub(.24, D); break;
    case 'turbine': lip(S); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28319; b.add(box(ri * .72, ri * .09, .03), i % 2 ? S : 0xaab3bd, Math.cos(a) * ri * .56, Math.sin(a) * ri * .56, zf * .7, .5, 0, a + .35); } hub(.3, D); break;
    case 'star': lip(D); spokes(6, ri * .24, D); spokes(6, ri * .07, S, zf * .9); hub(.24, S); break;
    case 'hyper': lip(0x22e0d2, .01); lip(D, .016); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28319; b.add(rbox(ri * .55, ri * .13, .03, .006), D, Math.cos(a) * ri * .3, Math.sin(a) * ri * .3, zf * .7, 0, 0, a); for (const k of [-.35, .35]) b.add(box(ri * .5, ri * .07, .03), S, Math.cos(a + k * .32) * ri * .74, Math.sin(a + k * .32) * ri * .74, zf * .78, 0, 0, a + k); } hub(.2, 0x22e0d2, zf * .9); break;
    case 'classic': b.add(tor(R * .84, R * .055, 5, 26), W, 0, 0, zf * .9); b.add(rcyl(ri * .9, .03, .012, 22), 0xc9d0d8, 0, 0, zf * .6, H); b.add(sph(ri * .5, 14, 8), 0xdfe4ea, 0, 0, zf * .55, 0, 0, 0, [1, 1, .6]); lip(S); break;
    case 'offroad': b.add(rcyl(ri * .95, .03, .01, 20), D, 0, 0, zf * .5, H); spokes(6, ri * .26, 0x59616c, zf * .7); hub(.34, 0x59616c); lip(0x59616c, .02); break;
    case 'white': lip(W); spokes(6, ri * .2, W); hub(.28, W); break;
  }
  const g = b.build({ ao: 0 }); cache.set(key, g); return g;
}
