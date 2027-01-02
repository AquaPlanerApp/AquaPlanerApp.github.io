// Golem Master – Dungeon-Räume: Böden, Wände, Hindernisse, Fallen, Schatz- und Bossräume.
import { THREE, M, glow, rockGeo } from './golem3d.js';

const TAU = Math.PI * 2;
export const RW = 7.6, RD = 15, HW = RW / 2, HD = RD / 2;
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const col = (c, k) => { const x = new THREE.Color(c); x.multiplyScalar(k); return '#' + x.getHexString(); };
const mix = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

// ---------- Raumaufbau (Logik) ----------
// Sperrzonen: Start (unten Mitte) und Türgang (oben Mitte)
function freeSpot(x, z, r, list) {
  if (Math.abs(x) > HW - r - .35 || Math.abs(z) > HD - r - .5) return false;
  if (z > HD - 3.6 && Math.abs(x) < 1.9 + r) return false;
  if (z < -HD + 2.6 && Math.abs(x) < 1.5 + r) return false;
  for (const o of list) if (Math.hypot(o.x - x, o.z - z) < o.r + r + .9) return false;
  return true;
}
const TPL = {
  pillars: () => [[-2.1, -3.4, .5], [2.1, -3.4, .5], [-2.1, 1, .5], [2.1, 1, .5]],
  center: () => [[0, -1.4, 1.05]],
  gate: () => [[-3, -.6, .45], [-2.15, -.6, .45], [2.15, -.6, .45], [3, -.6, .45], [0, -4.1, .5]],
  twin: () => [[-1.7, -2.3, .75], [1.7, -2.3, .75], [0, 2, .5]],
  ring: () => { const o = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .5; o.push([Math.cos(a) * 2.3, -1.5 + Math.sin(a) * 2.5, .36]); } return o; },
  lanes: () => [[-1.35, -4.2, .42], [1.35, -4.2, .42], [-1.35, -1.6, .42], [1.35, -1.6, .42], [-1.35, 1, .42], [1.35, 1, .42]],
  open: () => [],
};
export function roomLayout(kind, room, seed, theme) {
  const R = rng(seed * 7919 + room * 104729 + 13), obs = [], haz = [], chests = [];
  const add = (x, z, r, list = obs) => { list.push({ x, z, r }); };
  if (kind === 'boss') {
    for (const [x, z] of [[-2.6, -4.6], [2.6, -4.6], [-2.6, 2.4], [2.6, 2.4]]) add(x, z, .55);
  } else if (kind === 'mini') {
    for (const [x, z] of [[-2.4, -3], [2.4, -3]]) add(x, z, .6);
  } else if (kind === 'treasure') {
    chests.push({ x: -2, z: -2.6 }, { x: 2, z: -2.6 }, { x: 0, z: -4.8 });
  } else {
    const keys = Object.keys(TPL); let tp = keys[Math.floor(R() * keys.length)];
    if (room === 1) tp = R() < .5 ? 'open' : 'pillars';
    for (const [x, z, r] of TPL[tp]()) add(x + (R() - .5) * .3, z + (R() - .5) * .3, r);
    if (tp === 'open' || R() < .35) { let g = 0; const n = 1 + Math.floor(R() * 3); while (obs.length < 7 && g++ < 60) { const x = (R() * 2 - 1) * (HW - .8), z = -HD + 2 + R() * (RD - 5), r = .35 + R() * .3; if (freeSpot(x, z, r, obs) && obs.length < TPL[tp]().length + n) add(x, z, r); } }
    // Fallen ab Raum 2
    if (room >= 2) {
      const lava = theme === 'lava', poison = theme === 'shroom' || theme === 'sea';
      const nT = Math.min(4, Math.floor(R() * (1.5 + room * .3)));
      let g = 0; while (haz.length < nT && g++ < 80) {
        const x = (R() * 2 - 1) * (HW - 1), z = -HD + 2.2 + R() * (RD - 6), r = .62;
        if (!freeSpot(x, z, r, obs.concat(haz))) continue;
        haz.push({ type: (lava || poison) && R() < .5 ? (lava ? 'lava' : 'gift') : 'spike', x, z, r: lava || poison ? .8 : .62, off: R() * 3 });
      }
    }
  }
  return { obs, haz, chests };
}

// ---------- Texturen ----------
const TEXC = {};
function floorTex(T, kind, seed) {
  const key = T.fl + kind + T.prop; if (TEXC[key]) return TEXC[key];
  const W = 512, H = 896, R = rng(seed * 31 + 7);
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const cc = mk(), bc = mk(), ec = mk(); const x = cc.getContext('2d'), b = bc.getContext('2d'), e = ec.getContext('2d');
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  const base = T.prop === 'sky' ? '#b8c4d2' : T.fl;
  const grout = col(base, .45);
  x.fillStyle = grout; x.fillRect(0, 0, W, H); b.fillStyle = '#202020'; b.fillRect(0, 0, W, H);
  // Pflastersteine in Reihen
  let y = 0;
  while (y < H) {
    const rh = 56 + R() * 34; let xx = -R() * 60;
    while (xx < W) {
      const w = 70 + R() * 70, j = 4;
      const k = .82 + R() * .34, tint = R() < .08 ? mix(base, T.light, .05) : base;
      const fc = col(tint, k * (T.prop === 'sky' ? 1.05 : 1.18));
      const pts = [[xx + j + R() * 4, y + j + R() * 4], [xx + w - j - R() * 4, y + j + R() * 4], [xx + w - j - R() * 4, y + rh - j - R() * 4], [xx + j + R() * 4, y + rh - j - R() * 4]];
      const poly = (g) => { g.beginPath(); g.moveTo(pts[0][0] + 5, pts[0][1]); for (let i = 0; i < 4; i++) { const p = pts[i], n = pts[(i + 1) % 4]; g.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) / 2, (p[1] + n[1]) / 2); } g.closePath(); };
      poly(x); x.fillStyle = fc; x.fill();
      // Licht von oben links, Schatten unten rechts
      const gr = x.createLinearGradient(xx, y, xx + w * .6, y + rh);
      gr.addColorStop(0, 'rgba(255,240,220,.16)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.22)');
      poly(x); x.fillStyle = gr; x.fill();
      poly(b); const bh = 150 + R() * 70 | 0; b.fillStyle = `rgb(${bh},${bh},${bh})`; b.fill();
      // Körnung
      for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,255,255'},${.05 + R() * .07})`; const sx = xx + 8 + R() * (w - 16), sy = y + 8 + R() * (rh - 16); x.fillRect(sx, sy, 2 + R() * 4, 2 + R() * 3); }
      // Risse
      if (R() < .28) { x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 1.4; x.beginPath(); let cx = xx + 10 + R() * (w - 20), cy = y + 8; x.moveTo(cx, cy); for (let i = 0; i < 4; i++) { cx += (R() - .5) * 22; cy += rh / 5; x.lineTo(cx, cy); } x.stroke(); }
      xx += w;
    }
    y += rh;
  }
  // Themen-Details
  const spots = (n, c, a, r0, r1, g = x) => { for (let i = 0; i < n; i++) { const px = R() * W, py = R() * H, r = r0 + R() * (r1 - r0); const rg = g.createRadialGradient(px, py, 0, px, py, r); rg.addColorStop(0, c.replace('A', a)); rg.addColorStop(1, c.replace('A', 0)); g.fillStyle = rg; g.fillRect(px - r, py - r, r * 2, r * 2); } };
  if (T.prop === 'shroom' || T.prop === 'sea') spots(16, 'rgba(70,140,50,A)', .35, 20, 60);
  if (T.prop === 'rocks') spots(12, 'rgba(40,25,10,A)', .35, 30, 80);
  if (T.prop === 'ice') { spots(14, 'rgba(220,245,255,A)', .35, 30, 90); }
  if (T.prop === 'sky') { x.strokeStyle = 'rgba(120,130,150,.25)'; x.lineWidth = 1.2; for (let i = 0; i < 12; i++) { x.beginPath(); let px = R() * W, py = R() * H; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (R() - .4) * 50; py += (R() - .5) * 40; x.lineTo(px, py); } x.stroke(); } }
  if (T.prop === 'lava') { e.strokeStyle = '#ff6a1a'; e.lineWidth = 3; e.shadowColor = '#ff6a1a'; e.shadowBlur = 10; for (let i = 0; i < 9; i++) { e.beginPath(); let px = R() * W, py = R() * H; e.moveTo(px, py); for (let k = 0; k < 7; k++) { px += (R() - .5) * 60; py += (R() - .5) * 60; e.lineTo(px, py); } e.stroke(); } e.shadowBlur = 0; }
  if (T.prop === 'void' || T.prop === 'shadow' || T.prop === 'crystal') for (let i = 0; i < 70; i++) { e.fillStyle = T.light; e.globalAlpha = .3 + R() * .5; e.fillRect(R() * W, R() * H, 2, 2); e.globalAlpha = 1; }
  // Bossarena: Runenkreis
  if (kind === 'boss' || kind === 'treasure') {
    const cx = W / 2, cy = H * .44, rr = W * .36, c = kind === 'boss' ? '#ff3a2a' : '#ffc23a';
    for (const g of [e, x]) {
      g.save(); g.strokeStyle = g === e ? c : 'rgba(0,0,0,.35)'; g.lineWidth = g === e ? 5 : 9; if (g === e) { g.shadowColor = c; g.shadowBlur = 16; }
      g.beginPath(); g.arc(cx, cy, rr, 0, TAU); g.stroke(); g.beginPath(); g.arc(cx, cy, rr * .78, 0, TAU); g.stroke();
      g.lineWidth = g === e ? 3 : 6; g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rr * .76, cy + Math.sin(a) * rr * .76); } g.closePath(); g.stroke();
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.save(); g.translate(cx + Math.cos(a) * rr * .89, cy + Math.sin(a) * rr * .89); g.rotate(a + Math.PI / 2); g.strokeRect(-6, -7, 12, 14); g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.moveTo(0, -5); g.lineTo(0, 5); g.stroke(); g.restore(); }
      g.restore();
    }
  }
  // Randabdunklung (Ambient Occlusion an den Wänden)
  const ao = (x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); };
  ao(0, 0, 70, 0); ao(W, 0, W - 70, 0); ao(0, 0, 0, 80); ao(0, H, 0, H - 50);
  const mkT = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  return (TEXC[key] = { map: mkT(cc, 1), bump: mkT(bc), emis: mkT(ec, 1) });
}

// ---------- Materialien (je Welt gecacht) ----------
const MATC = {};
function mats(T) {
  const k = T.fl + T.wall + T.prop; if (MATC[k]) return MATC[k];
  const sky = T.prop === 'sky';
  const o = {
    wall: new THREE.MeshStandardMaterial({ color: '#fff', roughness: .95, flatShading: true, vertexColors: false }),
    trim: M.stone(col(T.wall, sky ? 1.1 : 1.7)),
    pil: M.stone(col(sky ? '#e8ecf2' : T.wall, sky ? 1 : 1.9)),
    dark: M.stone(col(T.wall, .6)),
    wood: M.leather('#5a3a20'), iron: M.metal('#3a3632', .5), gold: M.metal('#ffc23a', .3),
    glowC: M.emis(T.light, 2.2), fire: M.emis('#ff8a2a', 3.2),
    cloth: new THREE.MeshStandardMaterial({ color: mix(T.light, '#5a1010', .55), roughness: .9, side: THREE.DoubleSide }),
    crystal: new THREE.MeshStandardMaterial({ color: T.light, emissive: T.light, emissiveIntensity: .9, roughness: .15, metalness: .1, flatShading: true }),
    ice: new THREE.MeshStandardMaterial({ color: '#bfe8ff', emissive: '#4ab0ff', emissiveIntensity: .25, roughness: .12, metalness: .05, flatShading: true, transparent: true, opacity: .92 }),
    lava: new THREE.MeshStandardMaterial({ color: '#ff5a10', emissive: '#ff4a0a', emissiveIntensity: 2.4, roughness: .6 }),
    gift: new THREE.MeshStandardMaterial({ color: '#6aff3a', emissive: '#3ad81a', emissiveIntensity: 1.3, roughness: .4, transparent: true, opacity: .85 }),
    basalt: M.stone('#2a1a14'), shroomS: M.stone('#e8dcc8'), shroomC: new THREE.MeshStandardMaterial({ color: T.light, emissive: T.light, emissiveIntensity: .55, roughness: .6, flatShading: true }),
    coral: M.stone('#ff7a8a'), marble: new THREE.MeshStandardMaterial({ color: '#f2f4f8', roughness: .35, metalness: .02 }),
    obsid: new THREE.MeshStandardMaterial({ color: '#150f22', roughness: .2, metalness: .4, flatShading: true }),
    spike: M.metal('#9aa4ae', .35), plate: M.metal('#4a4640', .6), warn: new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: 0, depthWrite: false }),
  };
  return (MATC[k] = o);
}
const rockG = [0, 1, 2, 3].map(i => rockGeo(1, 1, 1, .34, 2, i * 3.7));

// Hindernis-Modell je Welt
function obstacle(T, m, o, R) {
  const g = new THREE.Group(), r = o.r, h = 1.1 + r * .9, p = T.prop;
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) => { const k = new THREE.Mesh(geo, mat); k.position.set(x, y, z); k.scale.set(sx, sy, sz); k.rotation.y = ry; g.add(k); return k; };
  if (p === 'crystal' || p === 'void') {
    const oc = new THREE.OctahedronGeometry(1, 0);
    add(oc, m.crystal, 0, h * .55, 0, r * .55, h * .62, r * .55, R());
    for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + R(); const k = add(oc, m.crystal, Math.cos(a) * r * .55, h * .3, Math.sin(a) * r * .55, r * .3, h * .36, r * .3); k.rotation.z = Math.cos(a) * .4; k.rotation.x = Math.sin(a) * .4; }
    add(rockG[0], m.dark, 0, .12, 0, r * 1.7, .3, r * 1.7);
    const gl = glow(T.light, r * 4, .5); gl.position.y = h * .6; g.add(gl);
  } else if (p === 'ice') {
    const cn = new THREE.ConeGeometry(1, 1, 6);
    add(cn, m.ice, 0, h * .55, 0, r * .6, h * 1.1, r * .6);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + R(); const k = add(cn, m.ice, Math.cos(a) * r * .6, h * .28, Math.sin(a) * r * .6, r * .32, h * .6, r * .32); k.rotation.z = Math.cos(a) * .35; k.rotation.x = -Math.sin(a) * .35; }
    add(rockG[1], m.trim, 0, .1, 0, r * 1.7, .25, r * 1.7);
  } else if (p === 'lava') {
    const cy = new THREE.CylinderGeometry(1, 1.1, 1, 6);
    add(cy, m.basalt, 0, h * .5, 0, r * .85, h, r * .85);
    for (let i = 1; i < 3; i++) add(new THREE.CylinderGeometry(1.01, 1.01, .06, 6), m.lava, 0, h * i / 3, 0, r * .86, 1, r * .86);
    add(cy, m.basalt, 0, h + .05, 0, r, .14, r);
  } else if (p === 'shroom') {
    add(new THREE.CylinderGeometry(.2, .3, 1, 8), m.shroomS, 0, h * .45, 0, r * 1.1, h * .9, r * 1.1);
    add(new THREE.SphereGeometry(1, 14, 8, 0, TAU, 0, Math.PI / 2), m.shroomC, 0, h * .85, 0, r * 1.3, r * .9, r * 1.3);
    for (let i = 0; i < 5; i++) { const a = R() * TAU; add(new THREE.SphereGeometry(.07, 6, 4), M.emis('#fff', .6), Math.cos(a) * r * .8, h * .85 + r * .55, Math.sin(a) * r * .8); }
    const gl = glow(T.light, r * 3.5, .35); gl.position.y = h * .9; g.add(gl);
  } else if (p === 'shadow') {
    add(new THREE.BoxGeometry(1, 1, 1), m.obsid, 0, h * .6, 0, r * .9, h * 1.2, r * .9, R());
    add(new THREE.BoxGeometry(1, 1, 1), m.glowC, 0, h * .6, 0, r * .92, h * .05, r * .92);
    add(new THREE.ConeGeometry(1, 1, 4), m.obsid, 0, h * 1.35, 0, r * .64, r * .6, r * .64, Math.PI / 4);
  } else if (p === 'sky') {
    const cy = new THREE.CylinderGeometry(1, 1, 1, 12);
    add(cy, m.marble, 0, h * .55, 0, r * .6, h * 1.1, r * .6);
    add(new THREE.BoxGeometry(1, 1, 1), m.marble, 0, .08, 0, r * 1.5, .16, r * 1.5); add(new THREE.BoxGeometry(1, 1, 1), m.marble, 0, h * 1.12, 0, r * 1.4, .18, r * 1.4);
  } else if (p === 'sea') {
    add(rockG[2], m.dark, 0, .35, 0, r * 1.6, .8, r * 1.5, R());
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + R(); const k = add(new THREE.CylinderGeometry(.05, .09, 1, 5), m.coral, Math.cos(a) * r * .5, .9, Math.sin(a) * r * .5, 1, .6 + R() * .5, 1); k.rotation.z = Math.cos(a) * .5; k.rotation.x = Math.sin(a) * .5; }
  } else {
    // Felsen: 2–3 Brocken, oben Moos/Staub
    const sm = M.stone(col(T.wall, 1.9 + R() * .4));
    add(rockG[Math.floor(R() * 4)], sm, 0, h * .4, 0, r * 1.7, h * .85, r * 1.6, R() * TAU);
    add(rockG[Math.floor(R() * 4)], sm, r * .45, h * .85, -r * .2, r * .95, h * .45, r * .95, R() * TAU);
    if (R() < .6) add(rockG[3], sm, -r * .7, .2, r * .5, r * .6, .4, r * .6, R());
  }
  // Kontaktschatten
  const sh = new THREE.Mesh(new THREE.CircleGeometry(r * 1.35, 20), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .38, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = .015; g.add(sh);
  g.position.set(o.x, 0, o.z);
  return g;
}

// ---------- Umgebung bauen ----------
export function buildEnv(scene, T, opt) {
  const { kind, seed, layout } = opt; const R = rng(seed * 13 + 5), m = mats(T), root = new THREE.Group(); scene.add(root);
  const anim = [], lights = [];
  // Boden
  const tx = floorTex(T, kind === 'boss' ? 'boss' : kind === 'treasure' ? 'treasure' : 'n', seed % 3);
  const flM = new THREE.MeshStandardMaterial({ map: tx.map, bumpMap: tx.bump, bumpScale: 2.2, emissiveMap: tx.emis, emissive: '#ffffff', emissiveIntensity: kind === 'boss' ? 1.4 : 1, roughness: .88, metalness: .02 });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(RW + .6, RD + .6), flM); fl.rotation.x = -Math.PI / 2; root.add(fl);
  const outer = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M.stone(col(T.wall, .5))); outer.rotation.x = -Math.PI / 2; outer.position.y = -.02; root.add(outer);
  if (kind === 'boss' || kind === 'treasure') anim.push(t => { flM.emissiveIntensity = (kind === 'boss' ? 1.1 : .8) + Math.sin(t * 2.2) * .35; });
  // Wände aus Steinblöcken (Instanzen)
  const blocks = [];
  const row = (x0, z0, x1, z1, hgt, th) => {
    const len = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(z1 - z0, x1 - x0); let y = 0, rowi = 0;
    while (y < hgt - .01) {
      const bh = Math.min(hgt - y, .42 + R() * .16); let s = rowi % 2 ? -.35 : 0;
      while (s < len) { const bw = Math.min(len - Math.max(0, s), .7 + R() * .5); if (bw > .08) { const c = Math.max(0, s) + bw / 2; blocks.push({ x: x0 + Math.cos(ang) * c, z: z0 + Math.sin(ang) * c, y: y + bh / 2, w: bw - .04, h: bh - .04, d: th * (.9 + R() * .25), a: ang, k: .78 + R() * .42 }); } s += bw; }
      y += bh; rowi++;
    }
  };
  const bw = 1.1, sideH = 1.5, backH = 2.6;
  row(-HW - bw / 2, HD + .4, -HW - bw / 2, -HD - .4, sideH, bw); row(HW + bw / 2, HD + .4, HW + bw / 2, -HD - .4, sideH, bw);
  row(-HW - bw, -HD - bw / 2, -1.25, -HD - bw / 2, backH, bw); row(1.25, -HD - bw / 2, HW + bw, -HD - bw / 2, backH, bw);
  row(-HW - bw, HD + .45, HW + bw, HD + .45, .5, .8);
  const bg = new THREE.BoxGeometry(1, 1, 1);
  const inst = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ color: '#fff', roughness: .95, flatShading: true }), blocks.length);
  const dm = new THREE.Object3D(), bc = new THREE.Color();
  blocks.forEach((b, i) => { dm.position.set(b.x, b.y, b.z); dm.rotation.set(0, -b.a, 0); dm.scale.set(b.w, b.h, b.d); dm.updateMatrix(); inst.setMatrixAt(i, dm.matrix); bc.set(T.prop === 'sky' ? '#cfd8e4' : T.wall).multiplyScalar(b.k * (T.prop === 'sky' ? 1 : 1.55)); inst.setColorAt(i, bc); });
  root.add(inst);
  // Mauerkrone
  for (const [w, d, x, z, y] of [[bw + .1, RD + 1, -HW - bw / 2, 0, sideH], [bw + .1, RD + 1, HW + bw / 2, 0, sideH], [HW - 1.25 + bw + .1, bw + .1, -(1.25 + (HW + bw)) / 2 - .0, -HD - bw / 2, backH], [HW - 1.25 + bw + .1, bw + .1, (1.25 + (HW + bw)) / 2, -HD - bw / 2, backH]]) { const k = new THREE.Mesh(bg, m.trim); k.scale.set(w, .14, d); k.position.set(x, y + .07, z); root.add(k); }
  // Torbogen über der Tür
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.32, .22, 6, 14, Math.PI), m.trim); arch.position.set(0, 1.7, -HD - .55); root.add(arch);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(bg, m.trim); p.scale.set(.42, 1.8, .6); p.position.set(s * 1.32, .9, -HD - .5); root.add(p); }
  const keyst = new THREE.Mesh(bg, m.glowC); keyst.scale.set(.26, .34, .2); keyst.position.set(0, 3.05, -HD - .32); root.add(keyst);
  // Fackeln mit flackerndem Licht
  const torch = (x, z, side, light) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    const br = new THREE.Mesh(bg, m.iron); br.scale.set(.08, .08, .34); br.position.set(0, 1.25, 0); br.rotation.y = side; g.add(br);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.12, .06, .16, 8), m.iron); cup.position.set(0, 1.38, 0); g.add(cup);
    const fl = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 6), m.fire); fl.position.set(0, 1.58, 0); g.add(fl);
    const gl = glow('#ffb04a', 1.5, .9); gl.position.set(0, 1.6, 0); g.add(gl);
    let pl = null; if (light) { pl = new THREE.PointLight('#ff9a4a', 5, 7.5, 1.6); pl.position.set(0, 1.7, 0); g.add(pl); lights.push(pl); }
    const ph = R() * 10;
    anim.push(t => { const f = .8 + Math.sin(t * 11 + ph) * .12 + Math.sin(t * 23 + ph * 2) * .08; fl.scale.set(1, f * 1.1, 1); gl.material.opacity = .6 + f * .3; if (pl) pl.intensity = 4.2 * f; });
  };
  torch(-1.85, -HD - .2, 0, true); torch(1.85, -HD - .2, 0, true);
  for (const z of [-3.5, 1.5]) { torch(-HW - .05, z, Math.PI / 2, false); torch(HW + .05, z, Math.PI / 2, false); }
  // Banner an der Rückwand
  for (const s of [-1, 1]) {
    const bn = new THREE.Mesh(new THREE.PlaneGeometry(.75, 1.5, 1, 4), m.cloth); bn.position.set(s * 2.9, 1.55, -HD - .02); root.add(bn);
    const em = new THREE.Mesh(new THREE.CircleGeometry(.18, 6), m.glowC); em.position.set(s * 2.9, 1.7, -HD - .01); root.add(em);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .9, 6), m.iron); rod.rotation.z = Math.PI / 2; rod.position.set(s * 2.9, 2.3, -HD - .01); root.add(rod);
    const pos = bn.geometry.attributes.position, y0 = [...Array(pos.count)].map((_, i) => pos.getY(i));
    anim.push(t => { for (let i = 0; i < pos.count; i++) { const k = (.75 - y0[i]) / 1.5; pos.setZ(i, Math.sin(t * 1.6 + y0[i] * 3 + s) * .05 * k); } pos.needsUpdate = true; });
  }
  // Wanddeko je Welt
  for (let i = 0; i < 8; i++) {
    const s = i % 2 ? 1 : -1, z = -HD + 1 + (i >> 1) * 3.6 + R() * .8, x = s * (HW - .05);
    if (T.prop === 'crystal' || T.prop === 'void' || T.prop === 'ice') { const k = new THREE.Mesh(new THREE.OctahedronGeometry(.22), T.prop === 'ice' ? m.ice : m.crystal); k.scale.y = 2; k.position.set(x - s * .05, .35, z); k.rotation.z = s * .4; root.add(k); }
    else if (T.prop === 'shroom') { const k = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 6, 0, TAU, 0, Math.PI / 2), m.shroomC); k.position.set(x - s * .1, .22 + R() * .4, z); k.rotation.z = s * 1.2; root.add(k); }
    else if (T.prop !== 'sky') { const k = new THREE.Mesh(rockG[i % 4], M.stone(col(T.wall, 1.5))); k.scale.set(.38, .3, .38); k.position.set(x - s * .12, .14, z); root.add(k); }
  }
  // Schwebepartikel (Staub, Glut, Schnee, Sporen)
  const NP = 70, pg = new THREE.BufferGeometry(), pp = new Float32Array(NP * 3), pv = [];
  for (let i = 0; i < NP; i++) { pp[i * 3] = (R() * 2 - 1) * HW; pp[i * 3 + 1] = R() * 3; pp[i * 3 + 2] = (R() * 2 - 1) * HD; pv.push(.1 + R() * .3); }
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pc = T.prop === 'lava' ? '#ff8a2a' : T.prop === 'ice' ? '#ffffff' : T.prop === 'shroom' ? '#c8ff6a' : kind === 'boss' ? '#ff5a3a' : kind === 'treasure' ? '#ffd23a' : T.light;
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: pc, size: T.prop === 'ice' ? .09 : .06, transparent: true, opacity: .75, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(pts);
  const fall = T.prop === 'ice';
  anim.push((t, dt) => { for (let i = 0; i < NP; i++) { let y = pp[i * 3 + 1] + (fall ? -1 : 1) * pv[i] * dt; if (y > 3) y = 0; if (y < 0) y = 3; pp[i * 3 + 1] = y; pp[i * 3] += Math.sin(t + i) * .002; } pg.attributes.position.needsUpdate = true; });
  // Bossarena: Kohlebecken an den Säulen
  if (kind === 'boss') {
    for (const o of layout.obs) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.32, .2, .22, 10), m.iron); b.position.set(o.x, 1.95, o.z); root.add(b); const f = new THREE.Mesh(new THREE.ConeGeometry(.2, .45, 7), m.fire); f.position.set(o.x, 2.25, o.z); root.add(f); const gl = glow('#ff6a2a', 2.4, .85); gl.position.set(o.x, 2.3, o.z); root.add(gl); anim.push(t => { f.scale.y = 1 + Math.sin(t * 13 + o.x) * .15; }); }
    const pl = new THREE.PointLight('#ff4a2a', 6, 11, 1.4); pl.position.set(0, 2.5, -1.5); root.add(pl); lights.push(pl); anim.push(t => pl.intensity = 5 + Math.sin(t * 3) * 1.2);
  }
  if (kind === 'treasure') { const pl = new THREE.PointLight('#ffd27a', 7, 10, 1.4); pl.position.set(0, 2.6, -3); root.add(pl); lights.push(pl); }
  // Hindernisse
  const RR = rng(seed * 3 + 1);
  for (const o of layout.obs) { const g = obstacle(T, m, o, RR); root.add(g); if (kind === 'boss' || kind === 'mini') g.scale.y = 1.6; }
  // Fallen
  const haz = layout.haz.map(h => {
    const g = new THREE.Group(); g.position.set(h.x, 0, h.z); root.add(g);
    if (h.type === 'spike') {
      const pl = new THREE.Mesh(new THREE.BoxGeometry(1.24, .06, 1.24), m.plate); pl.position.y = .03; g.add(pl);
      const wr = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), m.warn.clone()); wr.rotation.x = -Math.PI / 2; wr.position.y = .07; g.add(wr);
      const sp = new THREE.Group(); g.add(sp); const cg = new THREE.ConeGeometry(.08, .45, 5);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const c = new THREE.Mesh(cg, m.spike); c.position.set((i - 1) * .36, .22, (j - 1) * .36); sp.add(c); }
      sp.position.y = -.42; return { ...h, g, sp, wr };
    }
    const mm = h.type === 'lava' ? m.lava : m.gift;
    const pool = new THREE.Mesh(new THREE.CircleGeometry(h.r, 22), mm); pool.rotation.x = -Math.PI / 2; pool.position.y = .03; g.add(pool);
    const rim = new THREE.Mesh(new THREE.RingGeometry(h.r, h.r + .12, 22), M.stone(col(T.wall, 1.2))); rim.rotation.x = -Math.PI / 2; rim.position.y = .035; g.add(rim);
    const gl = glow(h.type === 'lava' ? '#ff6a1a' : '#6aff3a', h.r * 3, .45); gl.position.y = .3; g.add(gl);
    anim.push(t => { mm.emissiveIntensity = (h.type === 'lava' ? 2.2 : 1.1) + Math.sin(t * 3 + h.x) * .4; });
    return { ...h, g };
  });
  function update(t, dt) { for (const f of anim) f(t, dt); }
  function dispose() { scene.remove(root); root.traverse(o => { if (o.geometry && !rockG.includes(o.geometry)) o.geometry.dispose(); }); }
  return { root, haz, update, dispose, lights };
}

// ---------- Schatzkiste & Runen ----------
export function buildChest(gold) {
  const g = new THREE.Group(), wood = M.leather(gold ? '#8a4a1a' : '#6a3a18'), band = M.metal(gold ? '#ffc23a' : '#9aa4ae', .3);
  const body = new THREE.Mesh(new THREE.BoxGeometry(.9, .5, .6), wood); body.position.y = .25; g.add(body);
  for (const x of [-.32, .32]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.08, .52, .62), band); b.position.set(x, .25, 0); g.add(b); }
  const lid = new THREE.Group(); lid.position.set(0, .5, -.3); g.add(lid);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .9, 12, 1, false, 0, Math.PI), wood); top.rotation.z = Math.PI / 2; top.position.set(0, 0, .3); lid.add(top);
  for (const x of [-.32, .32]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.31, .31, .08, 12, 1, false, 0, Math.PI), band); b.rotation.z = Math.PI / 2; b.position.set(x, 0, .3); lid.add(b); }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(.14, .16, .06), band); lock.position.set(0, .45, .31); g.add(lock);
  const gl = glow('#ffd27a', 1.8, 0); gl.position.y = .6; g.add(gl);
  return { g, lid, gl, lock };
}
export const RUNES = {
  raserei: ['Raserei', 'Doppeltes Wurftempo', '#ff8a2a', 10, '@bolt'],
  sturm: ['Steinsturm', '+2 Steine pro Wurf', '#4ac3ff', 10, 'rock'],
  koloss: ['Koloss', 'Unverwundbar, Berührung schadet', '#ffd23a', 6, '@shield'],
  meteor: ['Meteorregen', 'Meteore treffen Gegner', '#ff4a2a', 9, 'volcano'],
  zeit: ['Zeitlupe', 'Gegner & Geschosse halb so schnell', '#6affff', 8, 'hourglass'],
  wirbel: ['Felswirbel', 'Kreisende Felsen zermalmen alles', '#c8b8a0', 9, '@wind'],
};
export function buildRune(kind) {
  const c = RUNES[kind][2], g = new THREE.Group();
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.26, 0), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.8, roughness: .2, flatShading: true })); gem.position.y = .8; g.add(gem);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.42, .56, 24), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .7, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .04; g.add(ring);
  const gl = glow(c, 1.8, .85); gl.position.y = .8; g.add(gl);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.18, .32, 2.4, 10, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 1.2; g.add(beam);
  return { g, gem, ring };
}
