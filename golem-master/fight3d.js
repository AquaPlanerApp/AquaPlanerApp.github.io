// Golem Master – 3D-Kampfszene. Die Kampflogik bleibt in game.js, hier wird nur gezeichnet.
import { THREE, makeBloom, perfFrame, buildGolem, buildPet, fitTo, fxRing, fxBurst, fxTick, Trail, weaponEnds, rockGeo, M, mesh, glow, envMap, glowTex } from './golem3d.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a);
// Abbildung SVG (400×240) -> Welt (Ebene z=0)
const FOV = 35, DIST = 12, H = 2 * DIST * Math.tan(FOV / 2 * Math.PI / 180), W = H * 400 / 240, YC = H * 109 / 240;
const wx = sx => (sx - 200) / 400 * W, wy = sy => YC - (sy - 120) / 240 * H, PX = 400 / W;

function normalize(g, height) {
  const b = new THREE.Box3().setFromObject(g), h = b.max.y - b.min.y || 1, s = height / h;
  const inner = new THREE.Group(); while (g.children.length) inner.add(g.children[0]);
  inner.scale.setScalar(s); inner.position.y = -b.min.y * s; inner.position.x = -(b.min.x + b.max.x) / 2 * s; inner.position.z = -(b.min.z + b.max.z) / 2 * s;
  g.add(inner); return inner;
}
const col = (c, f) => { const k = new THREE.Color(c); if (f > 0) k.lerp(new THREE.Color('#ffffff'), f); else k.lerp(new THREE.Color('#000000'), -f); return k; };
function eyesPair(g, x, y, z, r, iris = '#111', white = '#ffffff', glowC) {
  for (const s of [-1, 1]) {
    mesh(new THREE.SphereGeometry(r, 12, 10), glowC ? M.emis(glowC, 2.5) : new THREE.MeshStandardMaterial({ color: white, roughness: .3 }), x + s * r * 1.25, y, z, g);
    if (!glowC) mesh(new THREE.SphereGeometry(r * .5, 10, 8), new THREE.MeshStandardMaterial({ color: iris, roughness: .2 }), x + s * r * 1.25, y, z + r * .65, g);
  }
}

/* ---------------- Monster ---------------- */
const MON3 = {
  mimic(c) {
    const g = new THREE.Group(), wood = M.leather(c), band = M.metal('#c8a040', .4);
    mesh(new THREE.BoxGeometry(2.2, 1.1, 1.4), wood, 0, .55, 0, g); mesh(new THREE.BoxGeometry(2.26, .14, 1.46), band, 0, .9, 0, g);
    mesh(new THREE.BoxGeometry(.3, .36, .08), M.metal('#ffd23a', .3), 0, .75, .72, g);
    const lid = new THREE.Group(); lid.position.set(0, 1.1, -.7); g.add(lid); mesh(new THREE.BoxGeometry(2.2, .55, 1.4), wood, 0, .27, .7, lid); mesh(new THREE.BoxGeometry(2.26, .12, 1.46), band, 0, .45, .7, lid);
    const tm = new THREE.MeshStandardMaterial({ color: '#fffaf0', roughness: .4 });
    for (let i = 0; i < 7; i++) { const x = -.9 + i * .3; const t1 = mesh(new THREE.ConeGeometry(.09, .28, 5), tm, x, 1.22, .62, g); const t2 = mesh(new THREE.ConeGeometry(.09, .28, 5), tm, x + .15, -.02, 1.32, lid); t2.rotation.x = Math.PI; }
    const tongue = mesh(new THREE.SphereGeometry(.35, 10, 8), M.stone('#ff4a6a'), 0, 1.15, .2, g); tongue.scale.set(1.3, .35, 1.4);
    eyesPair(lid, 0, .35, 1.42, .14, '#111', '#ffe14a');
    return { g, anim: (t, s) => { lid.rotation.x = -(s.wind ? .9 * s.wk + .2 : s.strike ? .1 : .35 + Math.sin(t * 4) * .15); tongue.position.z = .2 + Math.sin(t * 6) * .1; } };
  },
  imp(c) {
    const g = new THREE.Group(), sk = M.stone(c), dk = M.stone(col(c, -.4));
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.1, .09, .7, 8), dk, s * .2, .35, 0, g);
    const body = mesh(new THREE.SphereGeometry(.55, 14, 12), sk, 0, 1.05, 0, g); body.scale.set(1, 1.1, .9);
    const head = new THREE.Group(); head.position.y = 1.8; g.add(head); mesh(new THREE.SphereGeometry(.45, 14, 12), sk, 0, 0, 0, head);
    for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(.1, .45, 6), M.stone('#2a1a10'), s * .25, .42, 0, head); h.rotation.z = -s * .35; }
    eyesPair(head, 0, .05, .4, .1, '#111', '#ffe14a', '#ffb020');
    const wm = new THREE.MeshStandardMaterial({ color: col(c, -.5), side: THREE.DoubleSide, flatShading: true }); const wings = [];
    for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(1, .5); sh.lineTo(.8, -.1); sh.lineTo(.5, .1); sh.lineTo(0, -.3); const p = new THREE.Group(); p.position.set(s * .3, 1.3, -.3); p.scale.x = s; p.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), wm)); g.add(p); wings.push(p); }
    const fl = glow('#ffb020', 1.2, .9); fl.position.set(.55, 1.2, .3); g.add(fl);
    return { g, anim: (t, s) => { const f = Math.sin(t * 10) * .6; wings[0].rotation.y = f; wings[1].rotation.y = -f; g.position.y = Math.abs(Math.sin(t * 3)) * .12; fl.scale.setScalar(1 + Math.sin(t * 12) * .2 + (s.wind ? s.wk : 0)); } };
  },
  crab(c) {
    const g = new THREE.Group(), sh = M.stone(c), dk = M.stone(col(c, -.35));
    const body = mesh(new THREE.SphereGeometry(1, 18, 12), sh, 0, .75, 0, g); body.scale.set(1.3, .55, 1);
    const legs = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const l = new THREE.Group(); l.position.set(s * .9, .7, -.4 + i * .4); g.add(l); const m = mesh(new THREE.CylinderGeometry(.07, .05, .9, 6), dk, s * .35, -.3, 0, l); m.rotation.z = s * .9; legs.push(l); }
    const claws = []; for (const s of [-1, 1]) { const a = new THREE.Group(); a.position.set(s * 1.1, .9, .6); g.add(a); mesh(new THREE.CylinderGeometry(.1, .1, .7, 8), dk, 0, .3, 0, a).rotation.z = -s * .5; const cl = mesh(new THREE.SphereGeometry(.32, 12, 10), sh, s * .25, .75, .1, a); cl.scale.set(1, .7, 1.4); claws.push(a); }
    for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(.04, .04, .4, 6), dk, s * .3, 1.35, .6, g); mesh(new THREE.SphereGeometry(.13, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff', roughness: .3 }), s * .3, 1.58, .6, g); mesh(new THREE.SphereGeometry(.065, 8, 6), new THREE.MeshStandardMaterial({ color: '#111' }), s * .3, 1.6, .7, g); }
    return { g, anim: (t, s) => { legs.forEach((l, i) => l.rotation.x = Math.sin(t * 8 + i) * .15); claws.forEach((a, i) => { a.rotation.x = s.wind ? -1.1 * s.wk : s.strike ? .6 : Math.sin(t * 3 + i) * .15; }); } };
  },
  kraken(c) {
    const g = new THREE.Group(), mat = M.stone(c), dk = M.stone(col(c, -.35));
    const hd = mesh(new THREE.SphereGeometry(1.1, 18, 14), mat, 0, 2.2, 0, g); hd.scale.set(1, 1.2, .95);
    for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(.24, 12, 10), M.emis('#ffe14a', 1.6), s * .42, 2.0, .9, g); mesh(new THREE.SphereGeometry(.11, 8, 6), M.stone('#111'), s * .42, 2.0, 1.1, g); }
    const crown = new THREE.Group(); crown.position.y = 3.45; g.add(crown); const gold = M.metal('#ffd23a', .2);
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; mesh(new THREE.ConeGeometry(.1, .45, 4), gold, Math.cos(a) * .5, 0, Math.sin(a) * .5, crown); }
    const tens = [];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, tg = new THREE.Group(); tg.position.set(Math.cos(a) * .7, 1.2, Math.sin(a) * .7); g.add(tg); for (let k = 0; k < 6; k++) mesh(new THREE.SphereGeometry(.24 - k * .03, 10, 8), k % 2 ? dk : mat, Math.cos(a) * k * .22, -k * .17, Math.sin(a) * k * .22, tg); tens.push(tg); }
    return { g, anim: (t, s) => { tens.forEach((tg, i) => { tg.rotation.z = Math.sin(t * 2.4 + i) * .25 + (s.wind ? -.4 * s.wk : 0); tg.rotation.x = Math.cos(t * 2 + i) * .2; }); crown.rotation.y = t * .4; } };
  },
  schleim(c) {
    const g = new THREE.Group(), mat = new THREE.MeshPhysicalMaterial({ color: c, roughness: .12, metalness: 0, clearcoat: 1, transparent: true, opacity: .9 });
    const b = mesh(new THREE.SphereGeometry(1, 24, 18), mat, 0, 1, 0, g); b.scale.set(1.25, 1, 1.1);
    mesh(new THREE.SphereGeometry(.45, 12, 10), new THREE.MeshStandardMaterial({ color: col(c, .4), roughness: .2, transparent: true, opacity: .6 }), -.3, 1.45, .4, g);
    eyesPair(g, 0, 1.25, .92, .2);
    const m = mesh(new THREE.TorusGeometry(.22, .045, 6, 16, Math.PI), M.stone('#1a1a1a'), 0, .85, 1.0, g); m.rotation.z = Math.PI;
    return { g, anim: (t, s) => { const k = 1 + Math.sin(t * 5) * .05; b.scale.set(1.25 * (2 - k), k, 1.1 * (2 - k)); } };
  },
  goblin(c) {
    const g = new THREE.Group(), skin = M.stone(c), cloth = M.leather('#6b4a2b');
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.14, .12, .8, 8), M.stone(col(c, -.3)), s * .25, .4, 0, g);
    mesh(new THREE.CylinderGeometry(.55, .62, 1.0, 10), cloth, 0, 1.25, 0, g);
    const head = new THREE.Group(); head.position.y = 2.15; g.add(head);
    mesh(new THREE.SphereGeometry(.5, 16, 12), skin, 0, 0, 0, head);
    for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(.16, .8, 6), skin, s * .62, .15, 0, head); e.rotation.z = -s * 1.2; }
    eyesPair(head, 0, .08, .42, .11, '#111', '#ffe14a');
    mesh(new THREE.BoxGeometry(.4, .07, .05), M.stone('#2a1a10'), 0, -.2, .46, head);
    const arm = new THREE.Group(); arm.position.set(.65, 1.6, 0); g.add(arm);
    mesh(new THREE.CylinderGeometry(.12, .12, .7, 8), skin, 0, -.35, 0, arm);
    const club = mesh(new THREE.CylinderGeometry(.18, .08, 1.2, 8), M.leather('#7a5230'), 0, -.2, .35, arm); club.rotation.x = Math.PI / 2 - .5;
    return { g, arm, anim: (t, s) => { head.rotation.z = Math.sin(t * 2) * .06; arm.rotation.x = s.wind ? -1.6 * s.wk : s.strike ? .8 : Math.sin(t * 3) * .1; } };
  },
  bat(c) {
    const g = new THREE.Group(), mat = M.stone(c), wm = new THREE.MeshStandardMaterial({ color: col(c, -.45), roughness: .7, side: THREE.DoubleSide, flatShading: true });
    mesh(new THREE.SphereGeometry(.55, 14, 12), mat, 0, 1.6, 0, g);
    for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(.14, .4, 5), mat, s * .25, 2.2, 0, g); }
    eyesPair(g, 0, 1.7, .45, .1, '#111', '#fff', '#ff3b3b');
    const wings = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(1.6, .6); sh.lineTo(1.4, -.1); sh.lineTo(1.0, .15); sh.lineTo(.8, -.3); sh.lineTo(.4, -.05); sh.lineTo(0, -.3);
      const w = new THREE.Mesh(new THREE.ShapeGeometry(sh), wm); w.castShadow = true; const p = new THREE.Group(); p.position.set(s * .4, 1.7, 0); p.scale.x = s; p.add(w); g.add(p); wings.push(p);
    }
    return { g, fly: true, anim: (t, s) => { const f = Math.sin(t * 14) * .9; wings[0].rotation.y = f; wings[1].rotation.y = -f; } };
  },
  skel(c) {
    const g = new THREE.Group(), bone = M.stone(c);
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.08, .08, 1.1, 6), bone, s * .22, .55, 0, g);
    mesh(new THREE.CylinderGeometry(.07, .07, 1.0, 6), bone, 0, 1.6, 0, g);
    for (let i = 0; i < 4; i++) { const r = mesh(new THREE.TorusGeometry(.38 - i * .03, .045, 5, 14, Math.PI * 1.4), bone, 0, 1.4 + i * .18, 0, g); r.rotation.x = Math.PI / 2; r.rotation.z = -Math.PI * .2; }
    mesh(new THREE.TorusGeometry(.3, .07, 5, 12), bone, 0, 1.15, 0, g).rotation.x = Math.PI / 2;
    const head = new THREE.Group(); head.position.y = 2.45; g.add(head);
    mesh(new THREE.SphereGeometry(.42, 14, 12), bone, 0, 0, 0, head); mesh(new THREE.BoxGeometry(.4, .22, .3), bone, 0, -.3, .1, head);
    for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(.12, 8, 6), M.stone('#0a0a0a'), s * .16, .02, .33, head); mesh(new THREE.SphereGeometry(.05, 6, 6), M.emis('#6fd0ff', 3), s * .16, .02, .4, head); }
    const arm = new THREE.Group(); arm.position.set(.45, 2.0, 0); g.add(arm);
    mesh(new THREE.CylinderGeometry(.06, .06, .9, 6), bone, 0, -.45, 0, arm);
    const sw = mesh(new THREE.BoxGeometry(.1, 1.4, .04), M.metal('#9aa7b4'), 0, -.9, .6, arm); sw.rotation.x = Math.PI / 2 - .3;
    return { g, arm, anim: (t, s) => { head.rotation.y = Math.sin(t * 1.5) * .2; arm.rotation.x = s.wind ? -1.8 * s.wk : s.strike ? .9 : 0; } };
  },
  troll(c) {
    const g = new THREE.Group(), skin = M.stone(c);
    for (const s of [-1, 1]) mesh(rockGeo(.55, 1, .55, .1, 2, s), M.stone(col(c, -.3)), s * .45, .5, 0, g);
    const body = mesh(new THREE.SphereGeometry(1.05, 14, 12), skin, 0, 1.75, 0, g); body.scale.set(1.15, 1, .95);
    mesh(new THREE.SphereGeometry(.65, 12, 10), M.stone(col(c, .3)), 0, 1.6, .55, g).scale.z = .5;
    const head = new THREE.Group(); head.position.set(0, 2.85, .3); g.add(head);
    mesh(new THREE.SphereGeometry(.48, 12, 10), skin, 0, 0, 0, head);
    eyesPair(head, 0, .1, .38, .09, '#111', '#fff', '#ff3b2b');
    for (const s of [-1, 1]) { const tusk = mesh(new THREE.ConeGeometry(.06, .25, 6), M.stone('#f5efe0'), s * .2, -.2, .38, head); }
    const arm = new THREE.Group(); arm.position.set(1.1, 2.2, 0); g.add(arm);
    mesh(new THREE.CylinderGeometry(.25, .2, 1.1, 8), skin, 0, -.55, 0, arm);
    const club = mesh(new THREE.CylinderGeometry(.35, .14, 2.0, 8), M.leather('#6b4a2b'), 0, -.6, .9, arm); club.rotation.x = Math.PI / 2 - .4;
    for (let i = 0; i < 5; i++) mesh(new THREE.ConeGeometry(.06, .2, 4), M.stone('#cccccc'), Math.cos(i) * .32, -.6 + Math.sin(i) * .3, 1.6, arm);
    return { g, arm, anim: (t, s) => { body.scale.y = 1 + Math.sin(t * 2) * .03; arm.rotation.x = s.wind ? -2.2 * s.wk : s.strike ? 1.0 : Math.sin(t * 2) * .1; } };
  },
  spider(c) {
    const g = new THREE.Group(), mat = M.stone(c), dk = M.stone(col(c, -.4));
    const ab = mesh(new THREE.SphereGeometry(1.1, 16, 12), mat, -.6, 1.4, 0, g); ab.scale.set(1.2, .95, 1);
    for (let i = 0; i < 3; i++) mesh(new THREE.TorusGeometry(.7 - i * .15, .06, 6, 16), M.emis('#ffb070', .6), -.6 + i * .3, 1.4, 0, g).rotation.y = Math.PI / 2;
    const hd = mesh(new THREE.SphereGeometry(.55, 14, 10), dk, .85, 1.1, 0, g);
    for (let i = 0; i < 6; i++) mesh(new THREE.SphereGeometry(.07, 6, 6), M.emis('#ffdf4a', 3), 1.3, 1.25 + (i % 2) * .12, -.25 + Math.floor(i / 2) * .25, g);
    const legs = [];
    for (let i = 0; i < 8; i++) {
      const s = i < 4 ? 1 : -1, k = i % 4, lg = new THREE.Group(); lg.position.set(.4 - k * .45, 1.1, s * .5); g.add(lg);
      const a = mesh(new THREE.CylinderGeometry(.07, .06, 1.1, 6), dk, 0, .4, s * .35, lg); a.rotation.x = s * .9;
      const b = mesh(new THREE.CylinderGeometry(.06, .03, 1.3, 6), dk, 0, -.3, s * 1.0, lg); b.rotation.x = -s * .35;
      legs.push(lg);
    }
    return { g, anim: (t, s) => legs.forEach((l, i) => { l.rotation.z = Math.sin(t * (s.walk ? 12 : 4) + i * 1.3) * .15; }) };
  },
  colossus(c) {
    const g = new THREE.Group();
    const r = buildGolem({ skinId: 'frost', skin: { b: c, d: col(c, -.4).getStyle(), l: col(c, .5).getStyle(), core: '#4fd2ff', crack: '#bff4ff', moss: null }, lv: 0, eq: {} });
    g.add(r.root);
    for (const [x, y, z] of [[-.9, 3.4, 0], [.9, 3.4, 0], [0, 4.0, -.2]]) { const sp = mesh(new THREE.ConeGeometry(.22, .9, 5), new THREE.MeshStandardMaterial({ color: '#cdefff', emissive: '#6fd0ff', emissiveIntensity: .4, roughness: .1, transparent: true, opacity: .85, flatShading: true }), x, y, z, g); }
    return { g, rig: r.R, anim: (t, s) => { const [L, Ra] = r.R.arms; const k = s.wind ? s.wk : 0; L.sh.rotation.x = Ra.sh.rotation.x = -k * 2.6 + (s.strike ? -1 : 0); } };
  },
  dragon(c) {
    const g = new THREE.Group(), mat = M.stone(c), dk = M.stone(col(c, -.4)), lt = M.stone(col(c, .45));
    const body = mesh(new THREE.SphereGeometry(1.1, 16, 12), mat, .4, 1.6, 0, g); body.scale.set(1.3, .95, .9);
    mesh(new THREE.SphereGeometry(.8, 12, 10), lt, .1, 1.4, .45, g).scale.z = .4;
    for (const [x, z] of [[-.2, .5], [-.2, -.5], [1.0, .5], [1.0, -.5]]) mesh(new THREE.CylinderGeometry(.18, .15, 1.0, 8), dk, x, .5, z, g);
    const tail = new THREE.Group(); tail.position.set(1.7, 1.4, 0); g.add(tail);
    for (let i = 0; i < 5; i++) mesh(new THREE.SphereGeometry(.35 - i * .06, 8, 6), mat, i * .4, -i * .12, 0, tail);
    const neck = new THREE.Group(); neck.position.set(-.6, 2.1, 0); g.add(neck);
    for (let i = 0; i < 4; i++) mesh(new THREE.SphereGeometry(.38 - i * .03, 10, 8), mat, -i * .25, i * .28, 0, neck);
    const head = new THREE.Group(); head.position.set(-1.1, 1.25, 0); neck.add(head);
    mesh(rockGeo(.9, .5, .6, .08, 2, 3), mat, -.2, 0, 0, head);
    const jaw = mesh(rockGeo(.8, .18, .5, .05, 1, 4), dk, -.25, -.3, 0, head);
    for (const z of [-.18, .18]) { mesh(new THREE.ConeGeometry(.08, .5, 6), lt, .2, .45, z, head).rotation.z = .6; mesh(new THREE.SphereGeometry(.07, 6, 6), M.emis('#fff36a', 3), -.25, .12, z + (z > 0 ? .12 : -.12), head); }
    const fireL = new THREE.PointLight('#ff6a1a', 0, 6, 2); fireL.position.set(-.8, 0, 0); head.add(fireL);
    const wings = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-.4, 2.2); sh.lineTo(.6, 1.4); sh.lineTo(1.2, 1.9); sh.lineTo(1.4, .8); sh.lineTo(2.0, 1.0); sh.lineTo(1.4, 0);
      const w = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: col(c, -.3), side: THREE.DoubleSide, roughness: .7, flatShading: true })); w.castShadow = true;
      const p = new THREE.Group(); p.position.set(.3, 2.2, s * .3); p.rotation.x = s * .5; p.add(w); g.add(p); wings.push(p);
    }
    return { g, anim: (t, s) => { const f = Math.sin(t * 3) * .25; wings[0].rotation.x = -.5 - f; wings[1].rotation.x = .5 + f; tail.rotation.y = Math.sin(t * 2) * .3; jaw.rotation.z = s.breath ? -.6 : s.wind ? -.3 * s.wk : 0; neck.rotation.z = s.wind ? .3 * s.wk : Math.sin(t * 1.5) * .05; fireL.intensity = s.breath ? 30 : 0; } };
  },
  pilz(c) {
    const g = new THREE.Group();
    mesh(new THREE.CylinderGeometry(.42, .5, 1.4, 12), M.stone('#f1e4c8'), 0, .7, 0, g);
    const cap = mesh(new THREE.SphereGeometry(1.0, 18, 10, 0, TAU, 0, Math.PI / 2), M.stone(c), 0, 1.35, 0, g); cap.scale.y = .75;
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; mesh(new THREE.SphereGeometry(.12, 8, 6), M.stone('#ffffff'), Math.cos(a) * .7, 1.7, Math.sin(a) * .7, g); }
    eyesPair(g, 0, .95, .42, .09);
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.08, .08, .6, 6), M.stone('#e8d8b8'), s * .55, .8, 0, g).rotation.z = s * .7;
    return { g, anim: (t) => { cap.rotation.z = Math.sin(t * 2.5) * .06; } };
  },
  geist(c) {
    const g = new THREE.Group(), pts = [];
    for (let i = 0; i <= 10; i++) { const y = i / 10 * 2.4; pts.push(new THREE.Vector2(Math.sin(i / 10 * Math.PI * .9 + .15) * .9 + (i === 0 ? .15 : 0), y)); }
    const mat = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, transparent: true, opacity: .78, roughness: .4, side: THREE.DoubleSide });
    const body = mesh(new THREE.LatheGeometry(pts, 20), mat, 0, 0, 0, g);
    eyesPair(g, 0, 1.85, .62, .13, '#2a1a4a', '#e8dcff');
    mesh(new THREE.SphereGeometry(.14, 10, 8), M.stone('#1a1030'), 0, 1.45, .72, g).scale.y = 1.3;
    const gl = glow(c, 3.5, .45); gl.position.y = 1.4; g.add(gl);
    return { g, fly: true, anim: (t) => { body.scale.x = body.scale.z = 1 + Math.sin(t * 3) * .04; } };
  },
  mycel(c) {
    const g = new THREE.Group();
    mesh(new THREE.CylinderGeometry(.75, .9, 1.8, 14), M.stone('#efe0c4'), 0, .9, 0, g);
    const cap = mesh(new THREE.SphereGeometry(1.7, 20, 12, 0, TAU, 0, Math.PI / 2), M.stone(c), 0, 1.75, 0, g); cap.scale.y = .7;
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; mesh(new THREE.SphereGeometry(.18, 8, 6), M.stone('#ffffff'), Math.cos(a) * 1.25, 2.3, Math.sin(a) * 1.25, g); }
    const crown = new THREE.Group(); crown.position.y = 3.0; g.add(crown); const gold = M.metal('#ffd23a', .2);
    mesh(new THREE.CylinderGeometry(.45, .5, .3, 10, 1, true), gold, 0, 0, 0, crown).material.side = THREE.DoubleSide;
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; mesh(new THREE.ConeGeometry(.08, .35, 4), gold, Math.cos(a) * .47, .3, Math.sin(a) * .47, crown); }
    eyesPair(g, 0, 1.25, .78, .13, '#111', '#fff', '#ff3b2b');
    return { g, anim: (t) => { cap.rotation.z = Math.sin(t * 1.8) * .04; crown.rotation.y = t * .5; } };
  },
  shadow(c) {
    const g = new THREE.Group(), robe = new THREE.MeshStandardMaterial({ color: c, roughness: .9, flatShading: true });
    mesh(new THREE.ConeGeometry(1.0, 2.6, 10, 1, true), robe, 0, 1.3, 0, g).material.side = THREE.DoubleSide;
    const hood = mesh(new THREE.SphereGeometry(.55, 12, 10), M.stone('#0a0712'), 0, 2.75, 0, g);
    eyesPair(g, 0, 2.75, .42, .08, '#111', '#fff', '#c8a8ff');
    for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(.14, .7, 5), M.stone('#2a2040'), s * .3, 3.25, 0, g); h.rotation.z = -s * .4; }
    const arm = new THREE.Group(); arm.position.set(.7, 2.1, 0); g.add(arm);
    const pole = mesh(new THREE.CylinderGeometry(.05, .05, 3.2, 6), M.stone('#2a2040'), 0, 0, .4, arm);
    const bl = mesh(new THREE.TorusGeometry(.8, .08, 4, 14, Math.PI * .7), M.emis('#b48cff', .8), -.6, 1.4, .4, arm); bl.scale.z = .3;
    const gl = glow('#7a5cff', 4, .35); gl.position.y = 1.6; g.add(gl);
    return { g, arm, anim: (t, s) => { arm.rotation.x = s.wind ? -1.5 * s.wk : s.strike ? .9 : Math.sin(t * 1.5) * .1; } };
  },
};

/* ---------------- Arena ---------------- */
const WTH = [
  { fog: '#2b2420', fl: '#3a2f24', wall: '#2e251e', light: '#ffb35a', amb: '#d8c8a8', prop: 'rocks' },
  { fog: '#3a0f08', fl: '#3a140c', wall: '#2a0c06', light: '#ff6a2b', amb: '#ffb04a', prop: 'lava' },
  { fog: '#16304a', fl: '#2a4a62', wall: '#1d3b50', light: '#9fe3ff', amb: '#ffffff', prop: 'ice' },
  { fog: '#1e0f38', fl: '#24143e', wall: '#1a0e30', light: '#c77dff', amb: '#e6c2ff', prop: 'crystal' },
  { fog: '#0f2412', fl: '#1a3018', wall: '#102010', light: '#9be36a', amb: '#c8ff8a', prop: 'shroom' },
  { fog: '#0c0914', fl: '#141020', wall: '#0c0814', light: '#8a6aff', amb: '#b48cff', prop: 'shadow' },
  { fog: '#7aa8d8', fl: '#c8d4e2', wall: '#b8c8dc', light: '#ffffff', amb: '#ffffff', prop: 'sky' },
  { fog: '#04202c', fl: '#0e3440', wall: '#08242e', light: '#3affd8', amb: '#9ffff0', prop: 'sea' },
  { fog: '#2a0600', fl: '#2a0a04', wall: '#1a0502', light: '#ffb020', amb: '#ffb04a', prop: 'lava' },
  { fog: '#000006', fl: '#0a0614', wall: '#05030c', light: '#c8d8ff', amb: '#ffffff', prop: 'void' },
  { fog: '#241a08', fl: '#3a2c14', wall: '#2a200c', light: '#e8b84a', amb: '#ffe0a0', prop: 'rocks' },
  { fog: '#0e1a08', fl: '#1e2e10', wall: '#14200a', light: '#aaff3a', amb: '#d8ff9a', prop: 'shroom' },
  { fog: '#141210', fl: '#2a2620', wall: '#1a1814', light: '#f0e8d0', amb: '#e8e0c8', prop: 'shadow' },
  { fog: '#5a3a18', fl: '#8a6a3a', wall: '#7a5a2e', light: '#ffd890', amb: '#fff0c8', prop: 'rocks' },
  { fog: '#2a0600', fl: '#3a1206', wall: '#240802', light: '#ffd23a', amb: '#ffc84a', prop: 'lava' }];
function buildArena(scene, w) {
  const T = WTH[w % WTH.length], g = new THREE.Group(); scene.add(g); const anim = [];
  scene.fog = new THREE.Fog(T.fog, 14, 34); scene.background = new THREE.Color(T.fog);
  // Boden mit Farbrauschen
  const fg = new THREE.PlaneGeometry(60, 30, 60, 30), c = [], base = new THREE.Color(T.fl), p = fg.attributes.position;
  for (let i = 0; i < p.count; i++) { const k = .75 + Math.random() * .4; c.push(base.r * k, base.g * k, base.b * k); p.setZ(i, (Math.random() - .5) * .08); }
  fg.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); fg.computeVertexNormals();
  const floor = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true })); floor.rotation.x = -Math.PI / 2; floor.position.z = -4; floor.receiveShadow = true; g.add(floor);
  // Steinplatten-Ring der Arena
  for (let i = 0; i < 26; i++) { const x = -12 + i, m = mesh(rockGeo(.95, .14, 1.6, .15, 1, i), M.stone(col(T.fl, .12)), x, .02, -.4, g); m.castShadow = false; }
  // Felswand hinten
  for (let i = 0; i < 34; i++) { const x = -20 + i * 1.25, h = rnd(4, 11); const r = mesh(rockGeo(rnd(1.6, 2.8), h, rnd(1.5, 2.5), .25, 2, i), M.stone(col(T.wall, rnd(-.15, .1))), x, h / 2 - .3, rnd(-11, -8), g); r.castShadow = false; }
  for (let i = 0; i < 18; i++) { const x = rnd(-18, 18), l = rnd(1, 3.2); const s = mesh(new THREE.ConeGeometry(rnd(.2, .5), l, 5), M.stone(col(T.wall, .05)), x, 10.5 - l / 2, rnd(-9, -3), g); s.rotation.x = Math.PI; s.castShadow = false; }
  // Säulen
  for (const x of [-9.2, 9.2]) { mesh(rockGeo(1.3, 9, 1.3, .06, 3, x), M.stone(col(T.wall, .25)), x, 4.2, -3.5, g); mesh(rockGeo(1.9, .5, 1.9, .05, 1, x + 1), M.stone(col(T.wall, .35)), x, .2, -3.5, g); mesh(rockGeo(1.9, .5, 1.9, .05, 1, x + 2), M.stone(col(T.wall, .35)), x, 8.6, -3.5, g); }
  // Fackeln
  for (const x of [-8.3, 8.3]) {
    const t = new THREE.Group(); t.position.set(x, 4.5, -2.6); g.add(t);
    mesh(new THREE.CylinderGeometry(.08, .1, .9, 6), M.leather('#3a2616'), 0, 0, 0, t);
    const fl = glow('#ffb35a', 1.3, 1); fl.position.y = .65; t.add(fl); const fl2 = glow('#ff6a1a', 2.6, .5); fl2.position.y = .7; t.add(fl2);
    const L = new THREE.PointLight('#ff9a3a', 22, 14, 2); L.position.y = .8; t.add(L);
    anim.push(tt => { const k = .85 + Math.sin(tt * 17 + x) * .08 + Math.sin(tt * 7.3 + x) * .07; L.intensity = 22 * k; fl.scale.setScalar(1.3 * k); });
  }
  // Welt-Deko
  const em = (cc, i = 1.5) => M.emis(cc, i);
  if (T.prop === 'lava') for (const [x, z, r] of [[-5, 2.5, 1.6], [6, 1.5, 1.2], [-2, -5, 2.4], [8, -6, 2]]) { const l = mesh(new THREE.CircleGeometry(r, 18), em('#ff5a1a', 2.2), x, .03, z, g); l.rotation.x = -Math.PI / 2; const L = new THREE.PointLight('#ff5a1a', 8, 6, 2); L.position.set(x, .6, z); g.add(L); anim.push(tt => { l.material.emissiveIntensity = 1.8 + Math.sin(tt * 2 + x) * .5; }); }
  if (T.prop === 'ice') for (let i = 0; i < 14; i++) { const x = (i % 2 ? 1 : -1) * rnd(5.5, 14), h = rnd(1, 3.5); mesh(new THREE.ConeGeometry(rnd(.3, .7), h, 5), new THREE.MeshStandardMaterial({ color: '#cdefff', emissive: '#4fa8d8', emissiveIntensity: .25, roughness: .08, metalness: .1, transparent: true, opacity: .85, flatShading: true }), x, h / 2, rnd(-7, 2), g); }
  if (T.prop === 'crystal') for (let i = 0; i < 12; i++) { const x = (i % 2 ? 1 : -1) * rnd(5, 13), z = rnd(-7, 1), cl = new THREE.Group(); cl.position.set(x, 0, z); g.add(cl); for (let k = 0; k < 4; k++) { const h = rnd(.8, 2.6), cr = mesh(new THREE.OctahedronGeometry(.4, 0), em('#c77dff', .9), rnd(-.4, .4), h / 2, rnd(-.4, .4), cl); cr.scale.y = h; cr.rotation.z = rnd(-.4, .4); } const L = new THREE.PointLight('#c77dff', 5, 5, 2); L.position.set(x, 1.2, z); g.add(L); }
  if (T.prop === 'shroom') for (let i = 0; i < 12; i++) { const x = (i % 2 ? 1 : -1) * rnd(5, 13), z = rnd(-7, 1), s = rnd(.5, 1.4); mesh(new THREE.CylinderGeometry(.12 * s, .16 * s, 1.2 * s, 8), M.stone('#e8dcc0'), x, .6 * s, z, g); const cp = mesh(new THREE.SphereGeometry(.6 * s, 12, 8, 0, TAU, 0, Math.PI / 2), em(i % 3 ? '#9be36a' : '#e05a5a', .7), x, 1.15 * s, z, g); }
  if (T.prop === 'shadow') { const moon = glow('#d8ccff', 6, .5); moon.position.set(6, 9, -12); g.add(moon); for (let i = 0; i < 8; i++) { const x = (i % 2 ? 1 : -1) * rnd(6, 14); mesh(rockGeo(.5, rnd(3, 7), .5, .1, 2, i), M.stone('#1a1428'), x, 2, rnd(-8, -2), g); } }
  if (T.prop === 'sky') { for (let i = 0; i < 14; i++) { const cl = new THREE.Group(), x = (i % 2 ? 1 : -1) * rnd(4, 15); cl.position.set(x, rnd(.2, 1.5), rnd(-9, 1)); g.add(cl); for (let k = 0; k < 4; k++) mesh(new THREE.SphereGeometry(rnd(.5, 1.1), 10, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#bcd8ff', emissiveIntensity: .2 }), rnd(-1, 1), rnd(0, .5), rnd(-.5, .5), cl); anim.push(tt => { cl.position.x = x + Math.sin(tt * .2 + i) * .5; }); } for (const x of [-7, 7]) mesh(new THREE.CylinderGeometry(.6, .7, 10, 10), M.stone('#e8eef8'), x, 5, -7, g); }
  if (T.prop === 'sea') { for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * rnd(4, 14), h = rnd(2, 6); const k = mesh(new THREE.CylinderGeometry(.06, .1, h, 6), M.stone('#2a8a5a'), x, h / 2, rnd(-8, 1), g); k.castShadow = false; anim.push(tt => { k.rotation.z = Math.sin(tt * 1.2 + i) * .15; }); } for (let i = 0; i < 6; i++) { const cr = mesh(new THREE.DodecahedronGeometry(rnd(.3, .7), 0), M.emis(['#ff6a9a', '#3affd8', '#ffb020'][i % 3], .5), (i % 2 ? 1 : -1) * rnd(5, 12), .3, rnd(-6, 2), g); } scene.fog.near = 8; scene.fog.far = 26; }
  if (T.prop === 'void') { for (let i = 0; i < 200; i++) { const st = mesh(new THREE.SphereGeometry(rnd(.02, .07), 4, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), rnd(-30, 30), rnd(2, 20), rnd(-25, -12), g); st.castShadow = false; } const pl = glow('#8a6aff', 9, .5); pl.position.set(-8, 10, -18); g.add(pl); const rg = new THREE.Mesh(new THREE.TorusGeometry(3, .2, 6, 40), M.emis('#c8a8ff', .8)); rg.position.set(-8, 10, -18.5); rg.rotation.x = 1.2; g.add(rg); anim.push(tt => { rg.rotation.z = tt * .2; }); }
  if (T.prop === 'rocks') for (let i = 0; i < 10; i++) { const x = (i % 2 ? 1 : -1) * rnd(5, 13), s = rnd(.4, 1.2); mesh(rockGeo(s * 1.4, s, s * 1.2, .3, 2, i), M.stone(col(T.fl, .15)), x, s / 2, rnd(-7, 2), g); }
  // Dungeon-Deko: Fässer, Kisten, Banner, Ketten, Spinnweben, Knochen
  if (T.prop !== 'sky' && T.prop !== 'void') {
    const wood = M.leather('#6a4628'), dark = M.leather('#3a2616'), iron = M.metal('#5a5a60', .5);
    const barrel = (x, z) => { const b = new THREE.Group(); b.position.set(x, 0, z); g.add(b); mesh(new THREE.CylinderGeometry(.42, .38, 1, 12), wood, 0, .5, 0, b); for (const y of [.2, .8]) mesh(new THREE.TorusGeometry(.42, .03, 4, 14), iron, 0, y, 0, b).rotation.x = Math.PI / 2; b.rotation.y = rnd(0, 3); };
    const crate = (x, z, s = 1) => { const c = mesh(new THREE.BoxGeometry(.9 * s, .9 * s, .9 * s), wood, x, .45 * s, z, g); c.rotation.y = rnd(-.4, .4); mesh(new THREE.BoxGeometry(.95 * s, .1, .95 * s), dark, x, .9 * s, z, g).rotation.y = c.rotation.y; };
    barrel(-10.8, -1.2); barrel(-10.1, -2.1); crate(10.6, -1.5); crate(10.6, -1.5 + .05, .6); g.children[g.children.length - 1].position.y = 1.15; crate(11.6, -2.6, .8);
    // Banner an den Säulen
    const bc = T.light || '#c83a2a';
    for (const x of [-9.2, 9.2]) { const bn = new THREE.Group(); bn.position.set(x, 6.2, -2.7); g.add(bn); mesh(new THREE.CylinderGeometry(.04, .04, 1.4, 6), iron, 0, .6, 0, bn).rotation.z = Math.PI / 2; const sh = new THREE.Shape(); sh.moveTo(-.55, 0); sh.lineTo(.55, 0); sh.lineTo(.55, -2.2); sh.lineTo(0, -1.8); sh.lineTo(-.55, -2.2); const fl = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: col(bc, -.25), side: THREE.DoubleSide, roughness: .9 })); fl.position.y = .55; bn.add(fl); const em = mesh(new THREE.CircleGeometry(.22, 12), M.emis('#ffd23a', .6), 0, -.25, .01, bn); anim.push(tt => { fl.rotation.y = Math.sin(tt * 1.3 + x) * .08; }); }
    // Ketten von der Decke
    for (const x of [-5.5, 4.8, 7.2]) { const ch = new THREE.Group(); ch.position.set(x, 9.5, -6); g.add(ch); for (let i = 0; i < 10; i++) { const r = mesh(new THREE.TorusGeometry(.12, .035, 4, 10), iron, 0, -i * .2, 0, ch); r.rotation.y = i % 2 ? Math.PI / 2 : 0; } anim.push(tt => { ch.rotation.z = Math.sin(tt * .8 + x) * .05; }); }
    // Spinnweben in den Ecken
    const webM = new THREE.MeshBasicMaterial({ color: '#e8e8f0', transparent: true, opacity: .28, side: THREE.DoubleSide });
    for (const [x, sx] of [[-8.55, 1], [8.55, -1]]) { const w = new THREE.Group(); w.position.set(x, 8.3, -3.2); w.scale.x = sx; g.add(w); for (let k = 0; k < 5; k++) { const a = k / 4 * Math.PI / 2; const ln = new THREE.Mesh(new THREE.PlaneGeometry(.03, 1.9), webM); ln.position.set(Math.cos(a) * .95, -Math.sin(a) * .95, 0); ln.rotation.z = -a + Math.PI / 2; w.add(ln); } for (let r = 1; r <= 3; r++) { const arc = new THREE.Mesh(new THREE.RingGeometry(r * .5, r * .5 + .03, 12, 1, -Math.PI / 2, Math.PI / 2), webM); w.add(arc); } }
    // Knochen & Schädel
    const bone = new THREE.MeshStandardMaterial({ color: '#e8dcc0', roughness: .8 });
    for (let i = 0; i < 5; i++) { const x = (i % 2 ? 1 : -1) * rnd(6, 11), z = rnd(-3, 2.5); const b = mesh(new THREE.CylinderGeometry(.05, .05, .6, 6), bone, x, .06, z, g); b.rotation.z = Math.PI / 2; b.rotation.y = rnd(0, 3); }
    for (const [x, z] of [[-7.4, 1.8], [8.1, 2.4]]) { const sk = mesh(new THREE.SphereGeometry(.22, 10, 8), bone, x, .2, z, g); sk.scale.set(1, .9, 1.1); for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(.055, 6, 5), M.stone('#111'), x + s * .08, .24, z + .19, g); }
  }
  // Schwebende Partikel
  const n = 70, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), sd = [];
  for (let i = 0; i < n; i++) sd.push([rnd(-16, 16), rnd(0, 9), rnd(-9, 4), rnd(.2, .7)]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: T.amb, size: .09, map: glowTex(), transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); pts.frustumCulled = false; g.add(pts);
  const up = T.prop === 'ice' ? -1 : 1;
  anim.push(tt => { for (let i = 0; i < n; i++) { const s = sd[i]; pos[i * 3] = s[0] + Math.sin(tt * s[3] + i) * .4; pos[i * 3 + 1] = ((s[1] + up * tt * s[3] * .8) % 9 + 9) % 9; pos[i * 3 + 2] = s[2]; } geo.attributes.position.needsUpdate = true; });
  return { T, anim };
}

/* ---------------- Mount ---------------- */
export function mountFight(el, cfg) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const bloom = makeBloom(renderer, { strength: .6, threshold: 1, vignette: .45, sat: 1.12 });
  const cv = renderer.domElement; cv.className = 'f3dc'; el.prepend(cv);
  const scene = new THREE.Scene(); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(FOV, 400 / 240, .1, 80);
  const arena = buildArena(scene, cfg.world);
  scene.add(new THREE.HemisphereLight('#ffe6cc', arena.T.fog, .55));
  const key = new THREE.DirectionalLight('#fff0dc', 2.1); key.position.set(-4, 10, 8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 8, bottom: -3, near: 1, far: 30 }); key.shadow.bias = -.001; scene.add(key);
  const rim = new THREE.DirectionalLight(arena.T.light, 1.4); rim.position.set(3, 5, -8); scene.add(rim);
  // Golem
  const pl = new THREE.Group(); scene.add(pl);
  const gol = buildGolem(cfg.golem); const plS = 4.1 / 3.6; gol.root.scale.setScalar(plS); pl.add(gol.root);
  const plMats = []; gol.root.traverse(o => { if (o.isMesh && o.material && 'emissive' in o.material && !o.material.emissiveIntensity) { o.material = o.material.clone(); plMats.push(o.material); } });
  // Gegner
  let wonT = -1, dance = 0;
  const en = new THREE.Group(); scene.add(en); let enRig = null, enAnim = () => { }, fly = false;
  const HF = { mimic: .5, imp: .74, crab: .5, schleim: .55, goblin: .78, bat: .55, skel: .95, troll: .92, spider: .62, colossus: .95, dragon: .8, pilz: .78, geist: .85, mycel: 1, shadow: 1 };
  const tgtH = cfg.enemy.sc * 164 / PX * (cfg.enemy.arena ? .8 : (HF[cfg.enemy.type] || .85));
  if (cfg.enemy.arena) { const r = buildGolem(cfg.enemy.golem); r.root.scale.setScalar(tgtH / 3.6); en.add(r.root); enRig = r.R; }
  else { const b = (MON3[cfg.enemy.type] || MON3.schleim)(cfg.enemy.c); if (cfg.enemy.type === 'spider') b.g.rotation.y = -Math.PI / 2; if (cfg.enemy.type === 'dragon') b.g.rotation.y = Math.PI / 2; normalize(b.g, tgtH); { const bx = new THREE.Box3().setFromObject(b.g), wd = Math.max(bx.max.x - bx.min.x, bx.max.z - bx.min.z), lim = cfg.enemy.sc * 150 / PX; if (wd > lim) b.g.scale.multiplyScalar(lim / wd); } en.add(b.g); enAnim = b.anim || enAnim; fly = !!b.fly; if (b.rig) enRig = null; }
  const enMats = []; en.traverse(o => { if (o.isMesh && o.material && 'emissive' in o.material && !o.material.emissiveIntensity) { o.material = o.material.clone(); enMats.push(o.material); } });
  const enGlow = glow('#ffc24a', tgtH * 1.6, 0); enGlow.position.y = tgtH * .55; en.add(enGlow);
  const enLight = new THREE.PointLight('#ffc24a', 0, 8, 2); enLight.position.set(0, tgtH * .6, 1.5); en.add(enLight);
  // Begleiter
  let pet = null, petAnim = null; if (cfg.pet) { const pp = buildPet(cfg.pet, cfg.petEvo || 0); pet = new THREE.Group(); pet.add(pp.g); fitTo(pet, cfg.pet === 'kiesel' ? 1.7 : 1.35); scene.add(pet); petAnim = pp.anim; }
  const trail = gol.R.weapon ? new Trail(scene, cfg.golem.eq.waffe && cfg.golem.eq.waffe.el ? cfg.golem.eq.waffe.el.c : '#fff2c0', 12) : null;
  const hitL = new THREE.PointLight('#ffd27a', 0, 7, 2); scene.add(hitL); let lastFlash = false, lastT = performance.now(), lastWalk = 0, prevArm = 0;
  // Schatten-Kontakt (weiche Kreise)
  const shadowC = (r) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .35, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .03; scene.add(m); return m; };
  const plSh = shadowC(1.3), enSh = shadowC(tgtH * .35);
  // Element-Licht an der Waffe
  const wl = cfg.golem.eq.waffe && cfg.golem.eq.waffe.el ? new THREE.PointLight(cfg.golem.eq.waffe.el.c, 10, 6, 2) : null; if (wl) scene.add(wl);
  const t0 = performance.now(); let alive = true;
  const red = new THREE.Color('#ff2a1a'), white = new THREE.Color('#ffffff'), ice = new THREE.Color('#6fd0ff'), blk = new THREE.Color('#000');
  const pst = { max: 1.75 };
  function sync(s) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; }
    const pn = performance.now(); perfFrame(pn - (pst.l || pn), renderer, pst); pst.l = pn;
    const t = (pn - t0) / 1000;
    for (const a of arena.anim) a(t);
    // Golem
    const R = gol.R, [L, Ar] = R.arms;
    const now = performance.now(), dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    const a = s.arm, k = a > 0 ? Math.min(1, a / 95) : 0, wu = a < 0 ? Math.min(1, -a / 110) : 0;
    const walkB = s.walk ? Math.abs(Math.sin(s.wv * Math.PI / 2)) : 0;
    pl.position.set(wx(s.px), wy(s.pfeet) + walkB * .12, 0);
    pl.rotation.set(0, .95 + k * .22 - wu * .12 - s.dg * .35 - (s.hurt ? .12 : 0), s.dead ? -Math.min(1.4, s.deadK * 1.6) : s.dg * .25 + (s.hurt ? .08 : 0) + Math.sin(t * 1.1) * .015);
    if (s.won) { if (wonT < 0) { wonT = t; dance = Math.floor(Math.random() * 5); try { fxBurst(scene, pl.position.x, 3, .3, '#ffd23a', 40, 4, 1.1, .14); fxRing(scene, pl.position.x, .08, 0, '#ffd23a', 3, .8); } catch (e) { } } const wk = t - wonT; if (dance === 0 || dance === 4) { pl.position.y += Math.abs(Math.sin(Math.min(wk, 1.6) * 5.9)) * .7 * Math.max(0, 1 - wk / 1.8); pl.rotation.y = .95 + (0 - .95) * Math.min(1, wk * 1.5) + (dance === 0 && wk < 1 ? wk * Math.PI * 2 : 0); if (dance === 4) pl.rotation.x = wk < .9 ? -Math.sin(wk / .9 * Math.PI / 2) * Math.PI * 2 : 0; } else { pl.rotation.x = 0; pl.rotation.y = .95 + (0 - .95) * Math.min(1, wk * 1.5) + (dance === 2 ? Math.sin(wk * 6) * .5 : 0); if (dance === 2) pl.position.y += Math.abs(Math.sin(wk * 6)) * .25; } } else { wonT = -1; pl.rotation.x = 0; }
    plSh.position.x = pl.position.x; plSh.scale.setScalar(Math.max(.4, 1 - (pl.position.y) * .15));
    for (const [i, leg] of R.legs.entries()) leg.rotation.x = s.walk ? Math.sin(s.wv * Math.PI / 2 + i * Math.PI) * .55 : (i ? -1 : 1) * k * .25;
    const rx = a < 0 ? -.35 + a / 110 * 2.4 : -.35 - a / 95 * .9;
    Ar.sh.rotation.set(s.won ? -2.8 : rx, 0, -.15 - k * .2); Ar.fore.rotation.x = a > 40 ? -.2 : -.5 - wu * .4;
    L.sh.rotation.set(s.block ? -1.35 : s.won ? -2.6 : s.walk ? Math.sin(s.wv * Math.PI / 2) * .5 - .2 : -.2 - k * .3, 0, s.block ? .5 : .15); L.fore.rotation.x = s.block ? -1.2 : -.4;
    R.torso.rotation.set(k * .2 - wu * .14 + (s.hurt ? -.12 : 0), (s.block ? -.45 : 0) + k * .5 - wu * .4, Math.sin(t * 1.3) * .02);
    R.head.rotation.set(s.won ? -.35 : (s.hurt ? -.2 : 0), .2 - k * .3 + wu * .2, 0);
    if (s.won && wonT >= 0) { const wk = t - wonT;
      if (dance === 1) { const f = Math.sin(wk * 5); Ar.sh.rotation.set(-1.6, 0, -.9 - f * .3); L.sh.rotation.set(-1.6, 0, .9 + f * .3); Ar.fore.rotation.x = -1.8; L.fore.rotation.x = -1.8; R.torso.rotation.z = f * .06; R.head.rotation.x = -.2 + Math.abs(f) * .15; }
      else if (dance === 2) { const f = Math.sin(wk * 6); Ar.sh.rotation.set(f > 0 ? -2.6 : -.6, 0, -.2); L.sh.rotation.set(f > 0 ? -.6 : -2.6, 0, .2); R.torso.rotation.z = f * .12; for (const [i, leg] of R.legs.entries()) leg.rotation.x = (i ? 1 : -1) * Math.max(0, f * (i ? 1 : -1)) * .6; }
      else if (dance === 3) { Ar.sh.rotation.set(-2.9, 0, -.3 + Math.sin(wk * 9) * .45); Ar.fore.rotation.x = -.3; L.sh.rotation.set(-.3, 0, .9); L.fore.rotation.x = -1.6; R.head.rotation.set(-.25, Math.sin(wk * 2) * .3, Math.sin(wk * 3) * .12); } }
    const br = Math.sin(t * 2.1); R.torso.position.y = 1.32 + br * .02 - wu * .06 + walkB * .05;
    if (s.walk && walkB > .95 && t - lastWalk > .25) { lastWalk = t; fxBurst(scene, pl.position.x, .1, .2, '#b8a890', 6, 1, .5, .18); }
    const pk = s.hurt ? 1 : 0, fz = s.frozen ? .55 : 0;
    for (const m of plMats) { m.emissive.copy(pk ? red : fz ? ice : blk); m.emissiveIntensity = pk ? .9 : fz ? .35 : 0; }
    if (trail && R.weapon) { const [wa, wb] = weaponEnds(R.weapon); trail.push(wa, wb, Math.min(1, Math.abs(a - prevArm) / 12)); } prevArm = a;
    R.core.material.emissiveIntensity = 2.4 + Math.sin(t * 3) * .4 + s.charge * 4;
    if (wl && R.weapon) { R.weapon.getWorldPosition(wl.position); wl.intensity = 8 + Math.sin(t * 9) * 3 + s.charge * 20; }
    // Gegner
    const ey = wy(s.efeet) + (fly ? 0 : 0);
    const fl0 = s.eflash; if (fl0 && !lastFlash) { const hx = wx(s.ex) - .4, hy = tgtH * .55; hitL.position.set(hx, hy, 1.5); hitL.intensity = 60; fxBurst(scene, hx, hy, .8, s.elC || '#ffd27a', 26, 4.5, .5, .13); } lastFlash = fl0; hitL.intensity *= .85;
    en.position.set(wx(s.ex), Math.max(0, ey), 0); en.rotation.set(0, -.95 - (fl0 ? .22 : 0) + (s.wind ? .15 * s.wk : 0), s.erot * Math.PI / 180 * (cfg.enemy.arena ? 1 : -1) + (fl0 ? .06 : 0) + (s.strike ? -.12 : 0));
    en.scale.set(1 + s.sq * .12, (1 - s.sq * .12) * s.esy, 1 + s.sq * .12);
    if (s.edead) { en.rotation.z = -s.edeadK * 1.3; en.position.y -= s.edeadK * 1.5; }
    en.visible = s.eop > .05;
    enSh.position.x = en.position.x; enSh.material.opacity = .35 * s.eop;
    enAnim(t, { wind: s.wind, wk: s.wk, strike: s.strike, breath: s.breath, walk: s.walk });
    if (enRig) { const [eL, eR] = enRig.arms; eR.sh.rotation.x = s.wind ? -2.4 * s.wk : s.strike ? -1.1 : -.35; eL.sh.rotation.x = s.guard ? -1.3 : -.2; }
    const fl = s.eflash;
    for (const m of enMats) { m.emissive.copy(fl ? white : blk); m.emissiveIntensity = fl ? 1.2 : 0; m.transparent = s.eop < 1 || m.transparent; if (s.eop < 1) m.opacity = s.eop; }
    enGlow.material.color.set(s.glowC); enGlow.material.opacity = s.glowO * 1.2; enLight.color.set(s.glowC); enLight.intensity = s.glowO * 40;
    // Begleiter
    if (pet) { pet.position.set(wx(s.petx) + .55, Math.max(0, wy(s.pety)), 1.5); pet.rotation.y = .9; petAnim(t); }
    fxTick(dt);
    // Kamera: Zoom + Wackeln passend zur SVG-Ebene
    const z = s.zoom, zxS = s.zx, zyS = 150;
    const cx = (wx(zxS)) * (1 - 1 / z) - s.shx / PX / z, cy = YC + (wy(zyS) - YC) * (1 - 1 / z) + s.shy / PX / z;
    cam.position.set(cx, cy, DIST); cam.zoom = z; cam.updateProjectionMatrix(); cam.lookAt(cx, cy, 0);
    bloom.render(scene, cam);
  }
  function size() { const w = el.clientWidth || 360, h = el.clientHeight || Math.round(w * 240 / 400); renderer.setSize(w, h, false); const a = w / h; cam.aspect = a; cam.fov = Math.atan(Math.tan(FOV / 2 * Math.PI / 180) * (400 / 240) / a) * 360 / Math.PI; cam.updateProjectionMatrix(); }
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return { sync, destroy };
}

export { MON3, normalize, WTH };
