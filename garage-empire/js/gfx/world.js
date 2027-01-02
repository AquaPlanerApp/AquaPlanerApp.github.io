// Umgebung: Straßen, Häuser, Bäume, Laternen – statisch verschmolzen, Bäume wiegen sich im Shader.
import * as T from '../three.js';
import { Batch, rbox, box, cyl, rcyl, sph, ico, tor, caps, rng, plane } from './geo.js';
import { solid, glow, time, metal } from './materials.js';
import { ROAD_L, ROAD_R, ROAD_F, ROAD_F2 } from '../data/layout.js';

const tri = (() => { let g; return () => g ||= (() => { const s = new T.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); s.closePath(); return new T.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); })(); })();
const WIN = 0x8fd3ee, WHITE = 0xfbf7ec;

function house(o) { // Front zeigt nach +z
  const b = new Batch(), { w = 5, d = 4.4, h = 2.5, col = 0xffe2b0, roof = 0xd9583b, trim = WHITE, v = 0 } = o;
  b.add(rbox(w + .3, .3, d + .3, .06), 0xb9b2a6, 0, .12, 0).add(rbox(w, h, d, .08), col, 0, h / 2 + .2, 0);
  const win = (x, y, z, ry = 0, ww = .9, hh = .95) => { const c = Math.cos(ry), s = Math.sin(ry), at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c]; let p = at(0, 0); b.add(box(ww + .2, hh + .2, .12), trim, p[0], y, p[1], 0, ry); p = at(0, .05); b.add(box(ww, hh, .06), WIN, p[0], y, p[1], 0, ry); p = at(0, .085); b.add(box(.05, hh, .03), trim, p[0], y, p[1], 0, ry).add(box(ww, .05, .03), trim, p[0], y, p[1], 0, ry); p = at(0, .13); b.add(box(ww + .25, .16, .22), 0x8a5a3a, p[0], y - hh / 2 - .15, p[1], 0, ry); for (let i = -1; i < 2; i++) { const q = at(i * ww * .32, .14); b.add(ico(.14, 0), [0xff6f91, 0xffc93c, 0xff8a5c][(i + 1 + v) % 3], q[0], y - hh / 2 - .02, q[1]); } };
  if (v % 3 === 2) { // Flachdach-Haus
    b.add(rbox(w + .5, .28, d + .5, .08), roof, 0, h + .3, 0).add(rbox(w * .5, 1.3, d * .7, .07), trim, -w * .2, h + 1, 0).add(rbox(w * .5 + .35, .2, d * .7 + .35, .07), roof, -w * .2, h + 1.7, 0); win(-w * .2, h + 1.02, d * .35, 0, 1.3, .6);
  } else {
    const rh = v % 3 ? 2.1 : 1.6; b.add(tri(), col, 0, h + .2, 0, 0, v % 2 ? Math.PI / 2 : 0, 0, v % 2 ? [d, rh, w - .02] : [w, rh, d - .02]);
    const span = v % 2 ? d : w, len = (v % 2 ? w : d) + .7, sl = Math.hypot(span / 2 + .35, rh * (1 + .7 / span)), an = Math.atan2(rh, span / 2);
    for (const s of [1, -1]) { const ox = s * (span / 4 + .1), oy = h + .2 + rh / 2; b.add(rbox(sl, .18, len, .06), roof, v % 2 ? 0 : ox, oy, v % 2 ? ox : 0, 0, v % 2 ? -Math.PI / 2 : 0, -s * an); }
    b.add(rbox(.55, 1.5, .55, .05), 0xb5654a, w * .26, h + 1.5, -d * .18).add(rbox(.68, .16, .68, .04), 0x7d4534, w * .26, h + 2.25, -d * .18);
  }
  b.add(box(1.0, 1.75, .14), trim, 0, 1.1, d / 2).add(box(.8, 1.6, .1), [0x2f9e8f, 0xe2574c, 0x3b6fc4][v % 3], 0, 1.05, d / 2 + .05).add(sph(.05, 8, 6), 0xffd76a, .28, 1.05, d / 2 + .13).add(box(1.5, .14, .8), 0xd8d1c2, 0, .2, d / 2 + .45).add(rbox(1.5, .1, .9, .04), roof, 0, 2.15, d / 2 + .4, .2);
  win(-w * .33, 1.5, d / 2); win(w * .33, 1.5, d / 2); win(w / 2, 1.5, 0, Math.PI / 2); win(-w / 2, 1.5, 0, -Math.PI / 2);
  return b;
}
const lamp = () => new Batch().add(rcyl(.14, .16, .03, 10), 0x2f3a4c, 0, .08, 0).add(cyl(.045, .06, 3, 8), 0x2f3a4c, 0, 1.6, 0).add(rbox(.9, .07, .07, .03), 0x2f3a4c, .38, 3.08, 0).add(rbox(.46, .1, .24, .04), 0x3b485d, .78, 3.05, 0);

export class World {
  constructor(scene) {
    const g = this.g = new T.Group(); scene.add(g); const r = rng(7), B = new Batch(), G = new Batch(), F = new Batch();
    // Boden
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#86cf5d'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) { x.fillStyle = ['#7cc653', '#92d869', '#80ca57', '#9bdd70'][i % 4]; x.globalAlpha = .5; x.beginPath(); x.ellipse(r() * 512, r() * 512, 12 + r() * 46, 8 + r() * 26, r() * 3, 0, 7); x.fill(); } x.globalAlpha = 1;
    for (let i = 0; i < 500; i++) { x.fillStyle = i % 9 ? '#6fb948' : ['#fff', '#ffe066', '#ff9fb8'][i % 3]; const a = r() * 512, c = r() * 512; x.fillRect(a, c, i % 9 ? 2 : 3, i % 9 ? 6 : 3); }
    const gt = new T.CanvasTexture(cv); gt.colorSpace = T.SRGBColorSpace; gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set(12, 12); gt.anisotropy = 4;
    const gr = new T.Mesh(new T.PlaneGeometry(170, 170).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: gt, roughness: 1 })); gr.receiveShadow = true; gr.position.y = -.06; g.add(gr);
    // Straßen
    const AS = 0x59616f, LN = 0xf6f1e0, road = (cx, cz, w, d, y = 0) => F.add(box(w, .08, d), AS, cx, y - .04 + .01, cz);
    road(ROAD_L - .55, -20, 3.6, 62); road(ROAD_R + .55, -20, 3.6, 62); road(0, (ROAD_F + ROAD_F2) / 2, 120, 3.8, .004);
    for (let i = -58; i < 60; i += 2.4) if (Math.abs(i - ROAD_L + .5) > 2.2 && Math.abs(i - ROAD_R - .5) > 2.2) F.add(box(1.1, .01, .1), LN, i, .02, (ROAD_F + ROAD_F2) / 2);
    for (let z = -50; z < 9; z += 2.6) for (const q of [ROAD_L - .55, ROAD_R + .55]) F.add(box(.09, .01, 1.1), LN, q, .016, z);
    for (const q of [ROAD_L - .55, ROAD_R + .55]) for (let i = 0; i < 6; i++) F.add(box(.34, .01, 1), LN, q - 1.4 + i * .56, .017, 8.7);
    for (const q of [ROAD_L + .1, ROAD_R + .5]) F.add(box(.1, .01, .9), LN, q, .018, -12).add(tri(), LN, q, .018, -12.9, -Math.PI / 2, 0, 0, [.5, .5, .01]);
    // Gehwege, Vorplatz, Bordsteine
    const SW = 0xd9d3c6, KB = 0xf2ede0, pave = (cx, cz, w, d) => { F.add(rbox(w, .14, d, .04), SW, cx, .01, cz); };
    pave(-35.4, 9.0, 49, 1.3); pave(35.5, 9.0, 49, 1.3); pave(0, 9.0, 13.6, 1.3); pave(0, 15.3, 120, 1.3); pave(ROAD_L - 3.05, -22, 1.2, 60); pave(ROAD_R + 3.05, -22, 1.2, 60);
    for (let i = -58; i < 58; i += 1.6) { F.add(box(.03, .012, 1.25), 0xc2bbac, i, .08, 15.3); if (Math.abs(i) < 6.6 || Math.abs(i) > 11.6) F.add(box(.03, .012, 1.25), 0xc2bbac, i, .08, 9.0); }
    F.add(rbox(14.2, .1, 17.8, .03), 0xb8b6ae, 0, -.075, -.35); F.add(rbox(3.0, .02, 19, .008), 0xa9a79f, LX0, .02, -.5).add(rbox(2.9, .02, 19, .008), 0xa9a79f, -LX0, .02, -.5);
    // Häuserzeilen
    const P = [[0xffe0ab, 0xd9583b], [0xbfe3f0, 0x3f6fa8], [0xffc7b8, 0x8c4a5a], [0xfaf3e0, 0x4f9a78], [0xe2d2f5, 0x6b57a5], [0xfff0a8, 0xe08a35], [0xcdeac0, 0xb5544a]];
    const put = (x, z, ry, i, o = {}) => { const p = P[i % P.length]; B.merge(house({ col: p[0], roof: p[1], v: i, ...o }), x, 0, z, 0, ry, 0, 1); };
    put(-4.3, -14.5, 0, 0, { w: 5.4 }); put(3.6, -14.2, 0, 1, { w: 5.2 }); put(-16.2, -6.5, Math.PI / 2, 2); put(-16.4, 1.4, Math.PI / 2, 5); put(-16.2, -14.8, Math.PI / 2, 3); put(16.6, -14.5, -Math.PI / 2, 6); put(16.8, -6.2, -Math.PI / 2, 4); put(-6, -24, 0, 6); put(4, -24.5, 0, 4); put(-17, -24, Math.PI / 2, 0); put(17, -25, -Math.PI / 2, 2); put(-22, 21.5, Math.PI, 1); put(24, 21.5, Math.PI, 3); put(0, -35, 0, 5); put(-17, 8.9 - 2, Math.PI / 2, 4, { w: 4 });
    // Tankstelle rechts
    B.add(rbox(7.5, .12, 7, .04), 0xc9c4b8, 16.4, 0, 3.6).add(rbox(6.2, .42, 5.2, .1), 0xff5b45, 16.2, 3.3, 3.6).add(rbox(6.3, .14, 5.3, .05), 0xffffff, 16.2, 3.16, 3.6); for (const q of [[14, 1.8], [18.4, 1.8], [14, 5.4], [18.4, 5.4]]) B.add(rcyl(.13, 3.2, .03, 10), 0xffffff, q[0], 1.6, q[1]);
    for (const z of [2.6, 4.7]) { B.add(rbox(2.4, .18, .7, .06), 0xffd54a, 16.2, .12, z); for (const x of [15.6, 16.8]) B.add(rbox(.5, 1.25, .42, .09), 0xff5b45, x, .8, z).add(rbox(.36, .3, .44, .03), 0x223044, x, 1.12, z).add(rbox(.36, .12, .44, .03), 0xffffff, x, .8, z); }
    // Park unten
    F.add(rcyl(3.1, .06, .02, 30), 0xe6d9b2, -4, .0, 20.5).add(rcyl(2.6, .08, .02, 30), 0x59c3e6, -4, .01, 20.5);
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; B.add(ico(.22 + r() * .16, 1), 0xb9b4a8, -4 + Math.cos(a) * 2.85, .08, 20.5 + Math.sin(a) * 2.85, r() * 3, r() * 3); }
    const bench = new Batch().add(rbox(1.5, .08, .4, .03), 0xb9733f, 0, .42, 0).add(rbox(1.5, .3, .07, .03), 0xb9733f, 0, .74, -.2, -.15); for (const s of [-.55, .55]) bench.add(rbox(.08, .42, .36, .02), 0x39475c, s, .2, 0); B.merge(bench, 4.6, .06, 16.6, 0, Math.PI).merge(bench, -9.5, .06, 16.6, 0, Math.PI).merge(bench, 1.2, .1, 8.75, 0, 0);
    // Laternen, Hydrant, Briefkasten, Zäune, Hecken
    const LP = [[-11.2, 9.1, 0], [-3.4, 9.2, -Math.PI / 2], [3.9, 9.2, -Math.PI / 2], [12.0, 9.1, Math.PI], [-11.6, -4, 0], [-11.6, -13, 0], [11.7, -4, Math.PI], [11.7, -13, Math.PI], [-16, 15.3, Math.PI / 2], [-5, 15.3, Math.PI / 2], [8, 15.3, Math.PI / 2], [19, 15.3, Math.PI / 2]];
    for (const [x, z, a] of LP) { B.merge(lamp(), x, .05, z, 0, a); G.add(rbox(.34, .05, .18, .02), 0xfff3c4, x + Math.cos(a) * .78, 3.04, z - Math.sin(a) * .78); }
    B.add(rcyl(.12, .5, .04, 10), 0xe5383b, 6.4, .3, 9.2).add(sph(.13, 10, 7), 0xe5383b, 6.4, .56, 9.2).add(rcyl(.06, .36, .02, 8), 0xffd54a, 6.4, .36, 9.2, Math.PI / 2); B.add(rbox(.34, .44, .5, .09), 0x2f6fd0, -6.3, .75, 9.2).add(cyl(.04, .04, .6, 8), 0x39475c, -6.3, .3, 9.2);
    const hedge = (x, z, w, d) => { const n = Math.round(Math.max(w, d) / .55); for (let i = 0; i < n; i++) { const u = (i + .5) / n - .5; B.add(ico(.42, 1), [0x4fa34a, 0x5cb352, 0x479645][i % 3], x + (w > d ? u * w : 0), .32, z + (d > w ? u * d : 0), r() * 3, r() * 3, 0, [1, .95 + r() * .2, 1]); } };
    hedge(0, -9.35, 11, .6); hedge(-13.1, -1, .6, 9); hedge(-13.1, -11, .6, 5); hedge(13.1, -9, .6, 9); hedge(14, 16.7, 9, .6); hedge(-15, 16.7, 7, .6);
    const fence = (x, z, n, ry) => { for (let i = 0; i < n; i++) { const c = Math.cos(ry), s = Math.sin(ry), u = i * .42; B.add(box(.24, .75, .06), 0xffffff, x + u * c, .36, z - u * s, 0, ry); } const L = (n - 1) * .42; B.add(box(L, .07, .05), 0xe7e2d5, x + L / 2 * Math.cos(ry), .5, z - L / 2 * Math.sin(ry), 0, ry); }; fence(-7, -11.2, 34, 0); fence(13, -18.4, 20, Math.PI / 2 + Math.PI);
    // Werbetafel
    B.add(cyl(.1, .1, 3, 8), 0x39475c, -19, 1.5, 12).add(cyl(.1, .1, 3, 8), 0x39475c, -22, 1.5, 12);
    const add = (b, m, o) => { const q = new T.Mesh(b.build(o), m); g.add(q); return q; };
    const f = add(F, solid, { ao: 0 }); f.receiveShadow = true; this.stat = add(B, solid, { ao: .32, aoH: .9 }); this.stat.castShadow = this.stat.receiveShadow = true; add(G, glow, { ao: 0 });
    this.trees(r);
  }
  trees(r) {
    const sway = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 }); sway.onBeforeCompile = s => { s.uniforms.uT = time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3].x+instanceMatrix[3].z;float sw=max(0.,transformed.y-.6)*.035;transformed.x+=sin(uT*1.4+ph)*sw;transformed.z+=cos(uT*1.1+ph)*sw*.7;\n#endif'); };
    const t1 = new Batch().add(cyl(.09, .15, 1.1, 8), 0x8a5a3a, 0, .5, 0).add(ico(.78, 2), 0x57b04b, 0, 1.65, 0, .3, .2).add(ico(.56, 2), 0x68c257, .45, 1.35, .2).add(ico(.52, 2), 0x4ca344, -.42, 1.4, -.2).add(ico(.5, 2), 0x74cd60, .05, 2.2, .1);
    const t2 = new Batch().add(cyl(.09, .13, .7, 8), 0x7d5135, 0, .3, 0); [[.85, 1.1, .95], [.68, .95, 1.55], [.48, .85, 2.15]].forEach(([R, h, y], i) => t2.add(new T.ConeGeometry(R, h, 12), [0x2f8a5b, 0x379a66, 0x42ab73][i], 0, y, 0));
    const t3 = new Batch().add(cyl(.07, .11, 1.2, 8), 0x9a6a48, 0, .55, 0).add(ico(.62, 2), 0xffb7cd, 0, 1.6, 0).add(ico(.45, 2), 0xffcbdb, .36, 1.45, .2).add(ico(.42, 2), 0xf9a3bf, -.34, 1.4, -.14);
    const spots = [[[-13.2, 4.4], [-13.4, -16], [13.4, -2.2], [-9.2, 17.6], [2.2, 18.2], [9.6, 18.4], [-20, 18.2], [20, 18.6], [-12.8, 8], [0, -11], [-8.8 - 4, -20], [13.2, -21], [7.6, -19], [-1, -20], [-25, 2], [25, -2], [-26, -12], [26, -12], [6, 24], [-14, 25], [14, 25], [-30, 20], [30, 18], [-24, -22], [24, -20], [-9, -30], [9, -30], [-20, -34], [20, -33]],
      [[-7, -12.6], [7.2, -12.4], [-13.6, -19.4], [-21, -3], [22, 3], [-22, 6], [-3, -28], [12, -32], [-12, -38], [5, -40], [22, -28], [-27, -30], [-34, -6], [34, -8], [33, -26], [-34, 10], [36, 8], [0, -45], [-20, -46], [18, -46]], [[-5.8, 17.4], [13.2, 9.0 - 1.6], [-1.6, 23.6], [18, 10 - 1], [-13, 12 + 5.5], [4, -18.2], [22, 15.3 + 3]]];
    [t1, t2, t3].forEach((b, i) => { const g = b.build({ ao: .42, aoH: 1.6, y0: .3 }), m = new T.InstancedMesh(g, sway, spots[i].length), M = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(); spots[i].forEach((s, k) => { const z = .95 + r() * .5; M.compose(new T.Vector3(s[0], 0, s[1]), q.setFromEuler(e.set(0, r() * 6, 0)), new T.Vector3(z, z * (.92 + r() * .25), z)); m.setMatrixAt(k, M); }); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; this.g.add(m); });
  }
}
const LX0 = -6.05;
