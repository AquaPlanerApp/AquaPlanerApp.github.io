// Golem Master – Mine als lebendiger Querschnitt: Lagerhaus, Förderturm mit Aufzug, Stollen mit Arbeitern, Loren und Kristallen.
// Jeder Ausbau ist sichtbar: Stollen-Level (Stützen, Lampen, Kristalle), Aufzug-Level (Korb, Tempo), Lager-Level (Gebäude, Kisten).
import { THREE, M, glow, glowTex, rockGeo, makeBloom, perfFrame, envMap } from './golem3d.js';

const TAU = Math.PI * 2;
const TOP = 5.6, TH_ = 1.6, SL = .5;                 // Oberfläche, Stollenhöhe, Gesteinsschicht
const tunY = i => TOP - SL - (i + 1) * TH_ - i * SL;  // Boden des Stollens i
const XL = -5.3, XR = 3.55, SX = 4.35;              // Stollen links/rechts, Schachtmitte
const h1 = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const tier = lv => lv >= 60 ? 3 : lv >= 30 ? 2 : lv >= 12 ? 1 : 0;

function rockTex(base, seed) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) { const r = 4 + h1(seed + i) * 22, px = h1(seed + i * 3) * 256, py = h1(seed + i * 7) * 256, l = h1(seed + i * 11) < .5; x.fillStyle = l ? 'rgba(255,240,220,.06)' : 'rgba(0,0,0,.13)'; x.beginPath(); x.ellipse(px, py, r, r * .6, h1(i) * 3, 0, TAU); x.fill(); }
  x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 1.5; for (let i = 0; i < 14; i++) { x.beginPath(); let px = h1(seed + i * 5) * 256, py = h1(seed + i * 9) * 256; x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (h1(i * 13 + k) - .5) * 40; py += (h1(i * 17 + k) - .5) * 30; x.lineTo(px, py); } x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function skyTex(top, bot) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}


// Statische Teile je Material zu einem Mesh verschmelzen (weniger Zeichenaufrufe auf dem Handy)
function matKey(m) { return [m.type, m.color && m.color.getHex(), m.emissive && m.emissive.getHex(), m.emissiveIntensity, m.roughness, m.metalness, m.map && m.map.uuid, m.flatShading, m.transparent, m.opacity, m.side].join('|'); }
function bake(root) {
  root.updateMatrixWorld(true);
  const groups = new Map(), kill = [];
  const walk = (o) => { for (const c of o.children) { if (c.userData.dyn) continue; if (c.isMesh && !c.isInstancedMesh && c.geometry && c.geometry.attributes.position) { const k = matKey(c.material); if (!groups.has(k)) groups.set(k, { mat: c.material, list: [] }); groups.get(k).list.push(c); } walk(c); } };
  walk(root);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m4 = new THREE.Matrix4(), nm = new THREE.Matrix3();
  for (const { mat, list } of groups.values()) {
    if (list.length < 2) continue;
    let n = 0; const parts = list.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; n += g.attributes.position.count; return [o, g]; });
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let off = 0;
    const v = new THREE.Vector3();
    for (const [o, g] of parts) {
      m4.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m4);
      const p = g.attributes.position, nr = g.attributes.normal, uv = g.attributes.uv;
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m4); P.set([v.x, v.y, v.z], (off + i) * 3); if (nr) { v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], (off + i) * 3); } if (uv) { U[(off + i) * 2] = uv.getX(i); U[(off + i) * 2 + 1] = uv.getY(i); } }
      off += p.count; if (g !== o.geometry) g.dispose(); kill.push(o);
    }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    bg.computeBoundingSphere(); const mm = new THREE.Mesh(bg, mat); root.add(mm);
  }
  for (const o of kill) o.parent && o.parent.remove(o);
}

// Figuren: Teile eines Knotens zu einem Mesh mit Vertex-Farben verschmelzen (Leuchtteile bleiben eigenständig)
const VCM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: .08, flatShading: true });
function mergeList(list, node, colorize) {
  let n = 0; const parts = list.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; n += g.attributes.position.count; return [o, g]; });
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = colorize ? new Float32Array(n * 3) : null; let off = 0; const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const [o, g] of parts) { o.updateMatrix(); nm.getNormalMatrix(o.matrix); const p = g.attributes.position, nr = g.attributes.normal, col = o.material.color;
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrix); P.set([v.x, v.y, v.z], (off + i) * 3); v.fromBufferAttribute(nr, i).applyMatrix3(nm).normalize(); N.set([v.x, v.y, v.z], (off + i) * 3); if (C) C.set([col.r, col.g, col.b], (off + i) * 3); }
    off += p.count; if (g !== o.geometry) g.dispose(); node.remove(o); }
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); if (C) bg.setAttribute('color', new THREE.BufferAttribute(C, 3)); bg.computeBoundingSphere();
  const m = new THREE.Mesh(bg, colorize ? VCM : list[0].material); node.add(m); return m;
}
function bakeVC(node) {
  const plain = [], emis = new Map();
  for (const c of [...node.children]) { if (!c.isMesh) { if (c.children && c.children.length) bakeVC(c); continue; } if (c.userData.keep) continue; const e = c.material.emissive && c.material.emissiveIntensity > 0 && c.material.emissive.getHex() !== 0; if (e) { const k = matKey(c.material); if (!emis.has(k)) emis.set(k, []); emis.get(k).push(c); } else plain.push(c); }
  if (plain.length > 1) mergeList(plain, node, true);
  for (const l of emis.values()) if (l.length > 1) mergeList(l, node, false);
  return node;
}

export function mountMine(el, cfg) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const bloomM = makeBloom(renderer, { strength: .65, threshold: .95, vignette: .3 });
  const cv = renderer.domElement; cv.className = 'm3dc'; el.prepend(cv);
  let alive = true;
  cv.addEventListener('webglcontextlost', ev => { ev.preventDefault(); if (!alive) return; destroy(); if (window.__g3lost) setTimeout(() => window.__g3lost('m', el), 400); });
  const scene = new THREE.Scene(); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(30, 1.2, .1, 80);
  const hemi = new THREE.HemisphereLight('#ffe4c8', '#1a0f08', .9); scene.add(hemi);
  const key = new THREE.DirectionalLight('#ffe8c8', 1.2); key.position.set(-4, 10, 8); scene.add(key);
  const G = new THREE.Group(); scene.add(G);
  let anim = [], world = null, TH = null, todN = 0, spd = 1, t = 0, fxK = '';
  const flying = [];
  // geteilte Geometrien
  const bx = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 10), oct = new THREE.OctahedronGeometry(1, 0), sph = new THREE.SphereGeometry(1, 12, 10);
  const rk = [0, 1, 2, 3].map(i => rockGeo(1, 1, 1, .3, 2, i * 5.1));
  const box = (p, mat, x, y, z, sx, sy, sz, ry = 0) => { const m = new THREE.Mesh(bx, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.rotation.y = ry; p.add(m); return m; };
  const add = (p, geo, mat, x, y, z, s = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (typeof s === 'number') m.scale.setScalar(s); else m.scale.set(...s); p.add(m); return m; };

  // ---------- Figuren ----------
  function miner(i, th, pickC) {
    const m = new THREE.Group(); const skinC = ['#f0c9a0', '#d9a77a', '#f5d6b8', '#b98a62'][i % 4], skin = M.stone(skinC);
    const sc = new THREE.Color(['#4b6fa8', '#a84b4b', '#4ba86a', '#a88a4b', '#7a4ba8', '#3a8a8a'][i % 6]); if (th) sc.lerp(new THREE.Color(th.rock), .3);
    const shirt = M.stone('#' + sc.getHexString()), pants = M.stone('#3b3b52'), boot = M.leather('#3a2414');
    const body = new THREE.Group(); m.add(body);
    add(body, cyl, shirt, 0, .62, 0, [.22, .55, .22]);
    const legs = []; for (const sx of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(sx * .1, .38, 0); body.add(lg); add(lg, cyl, pants, 0, -.15, 0, [.08, .34, .08]); box(lg, boot, 0, -.34, .03, .14, .08, .2); legs.push(lg); }
    const head = new THREE.Group(); head.position.set(0, 1.05, 0); body.add(head);
    add(head, sph, skin, 0, 0, 0, .19);
    for (const sx of [-1, 1]) add(head, sph, M.stone('#1a1208'), sx * .07, .02, .17, .026);
    const hc = th && th.helm ? th.helm : '#ffcc33';
    add(head, new THREE.SphereGeometry(.21, 12, 6, 0, TAU, 0, Math.PI / 2), M.metal(hc, .35), 0, .05, 0);
    add(head, cyl, M.metal(hc, .35), 0, .05, 0, [.26, .025, .26]);
    add(head, sph, M.emis('#fff8b0', 3), 0, .12, .19, .045);
    if (i % 3 !== 1) add(head, sph, M.stone(['#8a5a3a', '#c8b8a0', '#3a2414'][i % 3]), 0, -.12, .12, [.14, .09, .07]);
    const arm = new THREE.Group(); arm.position.set(.24, .8, 0); body.add(arm); add(arm, cyl, shirt, 0, -.15, .08, [.06, .4, .06]); add(arm, sph, skin, 0, -.34, .1, .06);
    const arm2 = new THREE.Group(); arm2.position.set(-.24, .8, 0); body.add(arm2); add(arm2, cyl, shirt, 0, -.17, 0, [.06, .4, .06]);
    const pk = new THREE.Group(); pk.position.set(0, -.3, .12); arm.add(pk); add(pk, cyl, M.leather('#6b4426'), 0, .2, 0, [.03, .6, .03]); const hd = add(pk, new THREE.TorusGeometry(.2, .035, 5, 10, Math.PI), M.metal(pickC || '#9aa7b4', .3), 0, .48, 0); hd.rotation.z = Math.PI / 2;
    bakeVC(m);
    m.userData = { dyn: 1, arm, arm2, head, body, legs, ph: h1(i * 3.3) * TAU, sp: .9 + h1(i) * .25, hit: 0 };
    return m;
  }
  function miniGolem(rockC, coreC) {
    const g = new THREE.Group(), st = M.stone(rockC), em = M.emis(coreC, 3);
    const body = add(g, rk[0], st, 0, .55, 0, [.55, .5, .42]);
    add(g, rk[1], st, 0, .98, .02, [.34, .3, .3]);
    for (const sx of [-1, 1]) add(g, sph, M.emis('#ffd27a', 2.6), sx * .08, 1, .16, .035);
    add(g, sph, em, 0, .58, .22, .07);
    const arms = [-1, 1].map(sx => { const a = new THREE.Group(); a.position.set(sx * .33, .72, 0); g.add(a); add(a, rk[2], st, 0, -.2, 0, [.16, .38, .16]); return a; });
    const legs = [-1, 1].map(sx => { const l = new THREE.Group(); l.position.set(sx * .14, .3, 0); g.add(l); add(l, rk[3], st, 0, -.13, 0, [.18, .28, .2]); return l; });
    bakeVC(g);
    g.userData = { dyn: 1, arms, legs, body };
    return g;
  }
  function cart(oreC, t2) {
    const c = new THREE.Group(), met = M.metal(t2 >= 2 ? '#c8a040' : '#5a4636', t2 >= 2 ? .3 : .6);
    box(c, met, 0, .38, 0, 1, .5, .62); box(c, M.metal('#8a7a6a', .3), 0, .64, 0, 1.06, .06, .68);
    const wheels = []; for (const x of [-.32, .32]) for (const z of [-.3, .3]) { const w = add(c, cyl, M.metal('#222', .5), x, .13, z, [.13, .06, .13]); w.rotation.x = Math.PI / 2; wheels.push(w); }
    const load = new THREE.Group(); load.position.y = .62; c.add(load);
    const om = M.emis(oreC, .6); for (let i = 0; i < 6; i++) add(load, oct, om, (h1(i) - .5) * .7, h1(i + 5) * .1, (h1(i + 9) - .5) * .35, .12 + h1(i + 2) * .05).rotation.set(i, i * 2, 0);
    bakeVC(c);
    c.userData = { dyn: 1, wheels, load };
    return c;
  }

  // ---------- Welt aufbauen ----------
  function build(c) {
    if (world) { G.remove(world); world.traverse(o => { if (o.geometry && o.geometry !== bx && o.geometry !== cyl && o.geometry !== oct && o.geometry !== sph && !rk.includes(o.geometry)) o.geometry.dispose(); }); }
    world = new THREE.Group(); G.add(world); anim = [];
    const th = c.th || null; TH = th; const id = th ? th.id : 'alt';
    const rockC = th ? th.rock : '#7a5a40', bgC = th ? th.bg : '#120c08', lampC = th ? th.lamp : '#ffc26a', skyC = th ? th.sky : '#ffb87a';
    scene.background = new THREE.Color(bgC); scene.fog = null;
    const rockBase = '#' + new THREE.Color(rockC).multiplyScalar(.42).getHexString();
    const rTex = rockTex(rockBase, id.length * 7); rTex.repeat.set(3, 1); const rMat = new THREE.MeshStandardMaterial({ map: rTex, roughness: .95 });
    const stMat = M.stone('#' + new THREE.Color(rockC).multiplyScalar(.55).getHexString()), stMat2 = M.stone('#' + new THREE.Color(rockC).multiplyScalar(.75).getHexString());
    const sh = c.sh && c.sh.length ? c.sh : [1], nT = 3, open = Math.min(nT, sh.length);
    // Himmel + Berge über der Oberfläche
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(30, 7), new THREE.MeshBasicMaterial({ map: skyTex(new THREE.Color(bgC).lerp(new THREE.Color(skyC), .35).getStyle(), new THREE.Color(skyC).lerp(new THREE.Color('#fff'), .15).getStyle()), fog: false })); sky.position.set(0, TOP + 3.3, -4); world.add(sky);
    const mtM = M.stone('#' + new THREE.Color(bgC).lerp(new THREE.Color(rockC), .45).getHexString());
    for (let i = 0; i < 9; i++) { const m = add(world, new THREE.ConeGeometry(1, 1, 5), mtM, -8 + i * 2.1 + h1(i) * .8, TOP + .9, -3.5, [1.6 + h1(i + 3), 1.6 + h1(i + 1) * 1.8, 1]); m.position.y = TOP + m.scale.y / 2 - .2; if (id === 'frost' || id === 'alt') add(world, new THREE.ConeGeometry(1, 1, 5), M.stone('#f4f8ff'), m.position.x, m.position.y + m.scale.y * .33, -3.45, [m.scale.x * .34, m.scale.y * .34, 1]); }
    const stars = []; if (id === 'stern') for (let i = 0; i < 24; i++) { const s = add(world, oct, M.emis('#fff4c0', 2.4), -7 + h1(i) * 14, TOP + 1.5 + h1(i + 7) * 3.4, -3.9, .04 + h1(i + 3) * .03); s.userData.dyn = 1; stars.push([s, h1(i + 9) * 6]); }
    if (stars.length) anim.push(() => stars.forEach(([s, p]) => s.scale.setScalar(.03 + Math.abs(Math.sin(t * 1.6 + p)) * .05)));
    // Oberfläche (Boden mit Bewuchs)
    const topC = id === 'frost' ? '#e8f4ff' : id === 'vulkan' ? '#3a1a10' : id === 'kristall' ? '#5a3a7a' : id === 'stern' ? '#2a2a50' : '#5a7a34';
    box(world, M.stone(topC), 0, TOP - .08, -.2, 16, .16, 2.6);
    for (let i = 0; i < 18; i++) { const x = -7 + i * .8 + h1(i) * .4; if (x > 3 && x < 5.6) continue; add(world, rk[i % 4], M.stone(topC), x, TOP + .05, .4 + h1(i + 4) * .5, [.35, .15 + h1(i) * .15, .3]); }
    // Gestein: Schichten zwischen den Stollen (Frontflächen mit Relief)
    const layers = [[TOP - SL, TOP - .16]]; for (let i = 0; i < nT; i++) { const y0 = tunY(i); layers.push([y0 - SL, y0]); }
    layers.push([tunY(nT - 1) - 3, tunY(nT - 1) - SL]);
    for (const [y0, y1] of layers) { const h = y1 - y0; const k = box(world, rMat, -1, (y0 + y1) / 2, .3, 14, h, 1.2); k.material = rMat;
      for (let i = 0; i < 16; i++) add(world, rk[i % 4], i % 3 ? stMat : stMat2, -7.4 + i * .95 + h1(i + y0) * .3, y1 - .02, .8, [.6 + h1(i) * .4, .18 + h1(i + 2) * .12, .3]); }
    // Seiten links & rechts vom Stollen
    box(world, rMat, XL - 2.2, tunY(nT - 1) + 2, .3, 3.6, 10, 1.2); box(world, rMat, 7.6, tunY(nT - 1) + 2, .3, 3, 10, 1.2);
    // ---------- Stollen ----------
    const carts = [];
    let mi = 0; const perT = [0, 0, 0]; const tot = Math.max(0, c.miners || 0); for (let k = 0; k < Math.min(12, tot); k++) perT[k % open]++;
    for (let i = 0; i < nT; i++) {
      const y = tunY(i), lv = sh[i] || 0, locked = i >= sh.length, tr = tier(lv), oreC = (c.ores && c.ores[i]) || '#c8a07a';
      // Rückwand + Boden
      const back = new THREE.Mesh(new THREE.PlaneGeometry(XR - XL + 2, TH_), new THREE.MeshStandardMaterial({ map: rTex, roughness: 1, color: locked ? '#777' : '#bbb' })); back.position.set((XL + XR) / 2, y + TH_ / 2, -.9); world.add(back);
      box(world, M.stone('#' + new THREE.Color(rockC).multiplyScalar(.32).getHexString()), (XL + XR) / 2, y - .04, -.1, XR - XL, .1, 1.7);
      if (locked) {
        // zugenagelter Stollen
        const wd = M.leather('#5a3a1e'); for (let k = 0; k < 4; k++) box(world, wd, -1.9 + k * .02, y + .3 + k * .33, .45, 7.8, .2, .08, (h1(i * 9 + k) - .5) * .05);
        box(world, M.leather('#3a2614'), -1, y + .8, -.5, 8.8, 1.5, .1);
        const lk = add(world, sph, M.emis('#ffd23a', 1.2), 0, y + .8, .56, .12); const lg = glow('#ffd23a', .8, .5); lg.position.set(0, y + .8, .6); world.add(lg);
        anim.push(() => { lg.material.opacity = .35 + Math.sin(t * 2 + i) * .2; });
        continue;
      }
      // Schienen & Schwellen
      const rail = M.metal('#8a7a6a', .4); for (const z of [.05, .5]) box(world, rail, (XL + XR) / 2, y + .07, z, XR - XL, .05, .05);
      for (let k = 0; k < 14; k++) box(world, M.leather('#4a3020'), XL + .4 + k * .66, y + .03, .28, .14, .04, .7);
      // Stützbalken: Holz → beschlagen → Eisen → Runen-Gold
      const bm = [M.leather('#6b4426'), M.leather('#7a5030'), M.metal('#6a7078', .45), M.metal('#e8b84a', .3)][tr];
      for (let k = 0; k < 4; k++) { const x = XL + 1.3 + k * 2.2; box(world, bm, x - .85, y + TH_ / 2, -.55, .16, TH_, .16); box(world, bm, x + .85, y + TH_ / 2, -.55, .16, TH_, .16); box(world, bm, x, y + TH_ - .1, -.55, 1.9, .16, .18);
        if (tr >= 1) for (const sx of [-.85, .85]) box(world, M.metal('#3a3632', .4), x + sx, y + TH_ * .5, -.46, .18, .05, .02);
        if (tr >= 3) { const r = box(world, M.emis(lampC, 2), x, y + TH_ - .1, -.45, .5, .04, .02); anim.push(() => { r.material.emissiveIntensity = 1.5 + Math.sin(t * 3 + k) * .6; }); } }
      // Lampen: mehr Licht mit höherem Level
      const nl = 1 + tr; for (let k = 0; k < nl; k++) { const x = XL + 1.5 + (k + .5) * (XR - XL - 1.8) / nl; const lp = new THREE.Group(); lp.position.set(x, y + TH_ - .32, -.2); world.add(lp); add(lp, cyl, M.metal('#3a2a1a', .5), 0, .14, 0, [.01, .28, .01]); box(lp, M.metal('#3a2a1a', .5), 0, 0, 0, .16, .2, .16); add(lp, sph, M.emis(lampC, 2.6), 0, 0, 0, .06); const gl = glow(lampC, 1.2, .8); lp.add(gl); const ph = h1(i * 7 + k) * 9; anim.push(() => { const f = .85 + Math.sin(t * 12 + ph) * .08; gl.scale.setScalar(1.2 * f * (1 + todN * .3)); }); }
      const L = new THREE.PointLight(lampC, 3.2 + tr * .8, 6, 1.8); L.position.set(-1, y + TH_ - .45, .4); world.add(L);
      anim.push(() => { L.intensity = (3.2 + tr * .8) * (1 + todN * .4) * (.92 + Math.sin(t * 9 + i) * .06); });
      // Erzwand mit Kristallen (wachsen mit dem Level)
      const cs = .7 + Math.min(1.3, lv / 45), om = new THREE.MeshStandardMaterial({ color: oreC, emissive: oreC, emissiveIntensity: .55, roughness: .25, metalness: .3, flatShading: true });
      const cg = new THREE.Group(); cg.position.set(XL + .25, y, -.2); world.add(cg);
      for (let k = 0; k < 5 + tr * 2; k++) { const s = (.09 + h1(i * 11 + k) * .08) * cs; const m = add(cg, oct, om, h1(k + i) * .4 - .1, .25 + h1(k * 3 + i) * (TH_ - .5), -.5 + h1(k * 5) * 1.1, [s, s * 2.4, s]); m.rotation.set(h1(k) - .5, h1(k + 1) * 3, (h1(k + 2) - .5) * 1.2); }
      const cgl = glow(oreC, 1.4 * cs, .45); cgl.position.set(XL + .4, y + .8, .1); world.add(cgl);
      anim.push(() => { om.emissiveIntensity = .45 + Math.sin(t * 2.2 + i) * .2; });
      // Themen-Deko im Stollen
      if (id === 'frost') for (let k = 0; k < 7; k++) { const hgt = .2 + h1(k + i * 5) * .3; const m = add(world, new THREE.ConeGeometry(1, 1, 6), M.emis('#bfeaff', .4), XL + 1 + k * 1.2, y + TH_ - hgt / 2, -.6 + h1(k) * .5, [.05, hgt, .05]); m.rotation.x = Math.PI; }
      if (id === 'vulkan') { for (let k = 0; k < 3; k++) { const m = box(world, M.emis('#ff5a1a', 2.2), XL + 2 + k * 2.6, y + .015, -.6, .8, .02, .06, h1(k) - .5); } }
      if (id === 'kristall') for (let k = 0; k < 4; k++) { const m = add(world, oct, M.emis(['#d78aff', '#8ad8ff', '#ff8ad0'][k % 3], 1.3), XL + 2 + k * 1.9, y + .2, -.75, [.08, .26, .08]); m.rotation.z = (h1(k) - .5) * .8; }
      // Arbeiter (Bergleute)
      const mins = []; for (let k = 0; k < Math.min(4, perT[i]); k++) { const m = miner(mi++, th, c.pickC); m.position.set(XL + .9 + k * .62, y, -.15 + (k % 2) * .28); m.rotation.y = -Math.PI / 2 + .25; m.scale.setScalar(.72); world.add(m); mins.push(m); }
      // Lore, geschoben von einem Mini-Golem
      const ct = cart(oreC, tr); ct.position.set(-2, y + .04, .28); world.add(ct);
      const gm = miniGolem('#' + new THREE.Color(rockC).lerp(new THREE.Color('#9a8c7c'), .5).getHexString(), lampC); gm.scale.setScalar(.9); gm.position.set(-2.9, y, .32); world.add(gm);
      const C = { i, y, ct, gm, mins, ph: h1(i * 3) * 5, x: -2, last: -2 }; carts.push(C);
    }
    // ---------- Förderturm & Aufzug ----------
    const elT = tier(c.el || 1), fM = [M.leather('#6b4426'), M.leather('#7a5030'), M.metal('#5a6470', .4), M.metal('#e8b84a', .3)][elT];
    const yb = tunY(open - 1), ytop = TOP + 2.2;
    const shaftBack = new THREE.Mesh(new THREE.PlaneGeometry(1.5, TOP - yb + .2), new THREE.MeshStandardMaterial({ color: '#' + new THREE.Color(rockC).multiplyScalar(.2).getHexString(), roughness: 1 })); shaftBack.position.set(SX, (TOP + yb) / 2, -.8); world.add(shaftBack);
    for (const sx of [-.62, .62]) box(world, fM, SX + sx, (yb + ytop) / 2, .25, .12, ytop - yb, .12);
    for (let y = yb + .6; y < ytop - .3; y += 1.1) { box(world, fM, SX, y, .25, 1.24, .08, .08); if (elT >= 1) { const d = box(world, fM, SX, y + .55, .28, 1.5, .05, .05); d.rotation.z = .72; } }
    // Kopf des Förderturms mit Seilrad
    box(world, fM, SX, ytop, .25, 1.6, .16, .3); for (const sx of [-1, 1]) { const a = box(world, fM, SX + sx * .5, ytop - .9, .4, .1, 2.2, .1); a.rotation.z = sx * .35; }
    const wheel = new THREE.Group(); wheel.userData.dyn = 1; wheel.position.set(SX, ytop + .45, .35); world.add(wheel);
    add(wheel, new THREE.TorusGeometry(.42, .05, 6, 20), M.metal(elT >= 3 ? '#ffd23a' : '#4a4a52', .35), 0, 0, 0);
    for (let k = 0; k < 6; k++) { const s = box(wheel, M.metal('#3a3a42', .4), 0, 0, 0, .04, .82, .04); s.rotation.z = k / 6 * Math.PI; }
    if (elT >= 2) { const lamp = add(world, sph, M.emis('#ff3a2a', 3), SX, ytop + .95, .35, .07); lamp.userData.dyn = 1; anim.push(() => { lamp.material.emissiveIntensity = Math.sin(t * 4) > 0 ? 3 : .3; }); }
    // Korb: größer & edler je Level
    const cage = new THREE.Group(); cage.userData.dyn = 1; world.add(cage);
    const cw = .95 + elT * .08, cM = [M.leather('#8a5a30'), M.metal('#7a6a5a', .5), M.metal('#9aa4ae', .35), M.metal('#ffc23a', .25)][elT];
    box(cage, cM, 0, .02, 0, cw + .1, .06, .7); box(cage, cM, 0, .9, 0, cw + .1, .06, .7);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(cage, cM, sx * cw / 2, .45, sz * .32, .05, .9, .05);
    const cload = new THREE.Group(); cage.add(cload);
    if (elT >= 2) { const gl = glow('#fff0c0', .8, .7); gl.position.y = .85; cage.add(gl); }
    const rope = box(world, M.stone('#2a2420'), SX, 0, .3, .025, 1, .025); rope.userData.dyn = 1;
    const stopsY = [TOP]; for (let i = 0; i < open; i++) stopsY.push(tunY(i));
    const cyc = Math.max(2.6, 7.5 / (1 + (c.el || 1) * .035));
    const lift = { y: TOP, load: 0 };
    anim.push(() => {
      // Ablauf: runter bis zum tiefsten Stollen mit Halt an jedem, dann hoch und abladen
      const n = stopsY.length, seg = n * 2 - 2, ph = ((t * spd) % cyc) / cyc * seg; const k = Math.floor(ph), f = ph - k;
      const idx = k < n - 1 ? [k, k + 1] : [seg - k, seg - k - 1]; const ease = f < .35 ? 0 : Math.min(1, (f - .35) / .65);
      const s = ease * ease * (3 - 2 * ease), ny = stopsY[idx[0]] + (stopsY[idx[1]] - stopsY[idx[0]]) * s;
      wheel.rotation.z += (ny - lift.y) * 2.4; lift.y = ny;
      cage.position.set(SX, ny, .28); rope.position.y = (ytop + ny + .9) / 2; rope.scale.y = Math.max(.05, ytop - ny - .9);
      const up = k >= n - 1; cload.visible = up || k > 0;
    });
    const om0 = M.emis((c.ores && c.ores[0]) || '#c8a07a', .6); for (let i = 0; i < 5; i++) add(cload, oct, om0, (h1(i) - .5) * .4, .16 + h1(i + 3) * .08, (h1(i + 6) - .5) * .3, .1).rotation.set(i, i, 0);
    // ---------- Lagerhaus (wächst mit dem Lager-Level) ----------
    const laT = tier(c.la || 1) + ((c.la || 1) >= 6 ? .5 : 0);
    const wood = M.leather('#8a5a30'), wood2 = M.leather('#6b4426'), roofM = M.stone(laT >= 2 ? '#3a4a6a' : '#8a3a2a'), stoneM = M.stone('#a89c8a');
    const wh = new THREE.Group(); wh.position.set(-1.8, TOP, -.6); world.add(wh);
    const W = 1.9 + laT * .9, H = 1 + laT * .3;
    box(wh, laT >= 2 ? stoneM : wood, 0, H / 2, 0, W, H, 1.2);
    if (laT < 2) for (let k = 0; k < Math.floor(W / .35); k++) box(wh, wood2, -W / 2 + .17 + k * .35, H / 2, .61, .04, H, .02);
    const roof = add(wh, new THREE.CylinderGeometry(.9, .9, 1, 3), roofM, 0, H + .32, 0, [.78, W + .2, .78]); roof.rotation.z = Math.PI / 2; roof.rotation.y = 0;
    box(wh, M.leather('#3a2414'), W * .2, .42, .62, .55, .8, .04);
    box(wh, M.emis('#ffd27a', 1.4), -W * .28, H * .62, .62, .32, .26, .03);
    if (laT >= 1.5) { const silo = add(wh, cyl, M.metal('#8a9aa8', .4), W / 2 + .45, .95, 0, [.38, 1.9, .38]); add(wh, new THREE.ConeGeometry(1, 1, 10), M.metal('#6a7a88', .4), W / 2 + .45, 2.1, 0, [.42, .4, .42]); }
    if (laT >= 2.5) { for (const sx of [-1, 1]) { const tw = add(wh, cyl, stoneM, sx * (W / 2 + .1), H + .3, .1, [.24, H + .6, .24]); add(wh, new THREE.ConeGeometry(1, 1, 8), roofM, sx * (W / 2 + .1), H * 1.5 + .75, .1, [.3, .5, .3]); }
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32, 4, 1), new THREE.MeshStandardMaterial({ color: lampC, emissive: lampC, emissiveIntensity: .5, side: THREE.DoubleSide })); fl.position.set(0, H + 1.35, .1); fl.userData.dyn = 1; wh.add(fl); add(wh, cyl, M.metal('#3a3632', .4), -.27, H + 1.2, .1, [.02, .6, .02]);
      const p = fl.geometry.attributes.position; anim.push(() => { for (let q = 0; q < p.count; q++) { const x = p.getX(q); p.setZ(q, Math.sin(t * 4 + x * 8) * .04 * (x + .25)); } p.needsUpdate = true; }); }
    // Kisten- und Erzstapel nach Füllstand
    crates = new THREE.Group(); crates.userData.dyn = 1; world.add(crates); crateMax = 4 + Math.floor(laT * 4); crateN = -1; crateWood = [wood, M.leather('#a06a3a')];
    fullW = add(world, sph, M.emis('#ff5a3a', 2.4), -2.4, TOP + 1.9 + laT * .3, .5, .08); fullW.userData.dyn = 1; anim.push(() => { fullW.visible = fillV > .85 && Math.sin(t * 6) > 0; });
    setFill(fillV);
    // Golem-Träger: vom Aufzug zum Lager
    const porter = miniGolem('#9a8c7c', lampC); porter.scale.setScalar(.95); world.add(porter);
    const pc = new THREE.Group(); porter.add(pc); box(pc, wood, 0, 1.25, .25, .42, .36, .36);
    anim.push(() => {
      const p = (t * .14 * spd) % 1, there = p < .5, k = there ? p * 2 : (p - .5) * 2, x0 = 3.55, x1 = -.55, s = k * k * (3 - 2 * k);
      const x = there ? x0 + (x1 - x0) * s : x1 + (x0 - x1) * s; porter.position.set(x, TOP, .55); porter.rotation.y = there ? -Math.PI / 2 : Math.PI / 2; pc.visible = there;
      const w = t * 9 * spd; porter.userData.legs.forEach((l, q) => l.rotation.x = Math.sin(w + q * Math.PI) * .5); porter.userData.arms.forEach(a => a.rotation.x = there ? -1.3 : Math.sin(w) * .4); porter.position.y = TOP + Math.abs(Math.sin(w)) * .04;
    });
    // Staub / Glut / Schnee
    const dn = 50, dg = new THREE.BufferGeometry(), dp = new Float32Array(dn * 3), ds = []; for (let i = 0; i < dn; i++) ds.push([XL + h1(i) * (XR - XL), tunY(nT - 1) + h1(i + 3) * (TOP - tunY(nT - 1) + 2), .6 + h1(i + 5) * .4, .3 + h1(i + 7)]);
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: id === 'vulkan' ? '#ff8a3a' : id === 'frost' ? '#ffffff' : lampC, size: .06, map: glowTex(), transparent: true, opacity: .7, blending: THREE.AdditiveBlending, depthWrite: false })); dust.frustumCulled = false; world.add(dust);
    anim.push(() => { for (let i = 0; i < dn; i++) { const s = ds[i]; dp[i * 3] = s[0] + Math.sin(t * .3 + i) * .25; dp[i * 3 + 1] = s[1] + ((t * .12 * s[3]) % 2) * (id === 'frost' ? -1 : 1); dp[i * 3 + 2] = s[2]; } dg.attributes.position.needsUpdate = true; });
    // Lore-Ablauf & Arbeiter-Animation
    anim.push((dt) => {
      for (const C of carts) {
        const p = ((t * .16 * spd + C.ph) % 1), k = p < .5 ? p * 2 : (p - .5) * 2, s = k * k * (3 - 2 * k), x0 = -3.2, x1 = 2.75, go = p < .5;
        const x = go ? x0 + (x1 - x0) * s : x1 + (x0 - x1) * s, dx = x - C.last; C.last = x;
        C.ct.position.x = x; C.ct.userData.load.visible = go;
        C.gm.position.x = go ? x - .85 : x + .85; C.gm.rotation.y = go ? Math.PI / 2 : -Math.PI / 2;
        const w = t * 10 * spd; C.gm.userData.legs.forEach((l, q) => l.rotation.x = Math.abs(dx) > .0005 ? Math.sin(w + q * Math.PI) * .6 : 0); C.gm.userData.arms.forEach(a => a.rotation.x = -1.2);
        C.mins.forEach((m, q) => { const u = m.userData, pp = (t * 1.5 * spd * u.sp + u.ph) % 1, sw = pp < .55 ? -2.2 * (pp / .55) : -2.2 + 2.6 * Math.min(1, (pp - .55) / .12); u.arm.rotation.x = sw; u.arm2.rotation.x = -.5 + sw * .25; u.body.rotation.x = pp > .55 && pp < .7 ? .12 : 0; u.head.rotation.y = Math.sin(t * .7 + u.ph) * .3;
          if (pp > .66 && pp < .72 && !u.hit) { u.hit = 1; chip(m.position.x - .35, C.y + .7, m.position.z, (c.ores && c.ores[C.i]) || '#c8a07a'); } if (pp < .5) u.hit = 0; });
      }
    });
    world.userData.carts = carts;
    bake(world);
  }
  let crates = null, crateMax = 4, crateN = -1, crateWood = null, fullW = null, fillV = 0;
  function setFill(f) { fillV = Math.max(0, Math.min(1, f || 0)); if (!crates) return; const n = Math.round(fillV * crateMax); if (n === crateN) return; crateN = n; while (crates.children.length) crates.remove(crates.children[0]);
    for (let k = 0; k < n; k++) { const col = k % 4, row = Math.floor(k / 4); box(crates, crateWood[k % 3 ? 0 : 1], -3.1 + col * .44 + (row % 2) * .2, TOP + .2 + row * .4, .45, .4, .38, .4, (h1(k) - .5) * .2); } }
  // Splitter beim Hacken
  const chips = []; const chipM = {};
  function chip(x, y, z, col) { if (chips.length > 30) return; const m = new THREE.Mesh(oct, chipM[col] || (chipM[col] = M.emis(col, .8))); m.scale.setScalar(.045); m.position.set(x, y, z + .2); world.add(m); chips.push({ m, vx: .6 + Math.random() * .8, vy: 1.2 + Math.random(), tt: .5 }); }

  // ---------- Kamera, Größe, Licht je Tageszeit ----------
  function size() { const w = el.clientWidth || 360, h = el.clientHeight || 300; renderer.setSize(w, h, false); cam.aspect = w / h;
    const needW = 10.9, needH = 10.2, vfov = cam.fov * Math.PI / 180; const d = Math.max(needH / 2 / Math.tan(vfov / 2), needW / 2 / Math.tan(vfov / 2) / cam.aspect);
    cam.position.set(-.15, 3.9, d); cam.lookAt(-.15, 3.55, 0); cam.updateProjectionMatrix(); }
  let key_ = '';
  function setTod(n) { todN = n || 0; hemi.intensity = .9 * (1 - todN * .45); key.intensity = 1.2 * (1 - todN * .6); }
  function setFx(k) { if (k === fxK) return; fxK = k; spd = k === 'gold' ? 2 : 1; hemi.color.set(k === 'gold' ? '#ffe27a' : k === 'glut' ? '#ff9a5a' : '#ffe4c8'); }
  function update(c) { cfg = c; setTod(c.night); setFx(c.fx || ''); fillV = c.fill || 0; setFill(fillV); const c2 = { ...c }; delete c2.fx; delete c2.night; delete c2.fill; const k = JSON.stringify(c2); if (k === key_) return; key_ = k; build(c); size(); }
  update(cfg);
  const ro = new ResizeObserver(size); ro.observe(el);
  let visible = true; const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; }); io.observe(el);
  let last = performance.now(); const t0 = last; const pst = { max: 1.75 };
  function frame(now) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; } requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    perfFrame(now - last, renderer, pst);
    const dt = Math.min(.05, (now - last) / 1000); last = now; t = (now - t0) / 1000;
    for (const a of anim) a(dt);
    for (let i = chips.length - 1; i >= 0; i--) { const c = chips[i]; c.tt -= dt; c.vy -= 6 * dt; c.m.position.x += c.vx * dt; c.m.position.y += c.vy * dt; c.m.rotation.x += dt * 9; if (c.tt <= 0) { world.remove(c.m); chips.splice(i, 1); } }
    for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i]; f.t += dt / .75; const p = Math.min(1, f.t); f.m.position.lerpVectors(f.a, f.b.position, p); f.m.position.y += Math.sin(p * Math.PI) * .9 + .55 * p; f.m.rotation.x += dt * 8; if (p >= 1) { world.remove(f.m); flying.splice(i, 1); } }
    bloomM.render(scene, cam);
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); io.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return {
    update, destroy, get alive() { return alive; }, info: () => { let n = 0, tr = 0; scene.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints) && o.visible) { n++; const g = o.geometry; tr += g && g.index ? g.index.count / 3 : 0; } }); return { meshes: n, tris: Math.round(tr) }; },
    pop(color) {
      const cs = world && world.userData.carts; if (!cs || !cs.length || flying.length > 10) return; const C = cs[Math.floor(Math.random() * cs.length)]; if (!C.mins.length) return;
      const m = C.mins[Math.floor(Math.random() * C.mins.length)]; const ch = new THREE.Mesh(oct, M.emis(color, .6)); ch.scale.setScalar(.09); ch.position.set(m.position.x - .2, C.y + .8, m.position.z); world.add(ch);
      flying.push({ m: ch, a: ch.position.clone(), b: C.ct, t: 0 });
    }
  };
}
