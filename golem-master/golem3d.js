// Golem Master – 3D-Golem (three.js). Wird aus game.js dynamisch geladen.
import * as THREE from './lib/three.module.min.js';

const TAU = Math.PI * 2;
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };

// Felsiger Block: Box mit verschobenen Ecken (gleiche Position = gleiche Verschiebung, keine Risse)
function rockGeo(w, h, d, jit = 0.12, seg = 2, seed = 0) {
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = (a) => (hash(x * 3.1 + seed, y * 2.7 + a, z * 1.9 - seed) - 0.5) * jit;
    p.setXYZ(i, x + k(1) * w, y + k(2) * h, z + k(3) * d);
  }
  g.computeVertexNormals();
  return g;
}
function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let GLOW = null;
function glow(color, size, op = 0.9) {
  GLOW = GLOW || glowTex();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.set(size, size, 1); return s;
}
const M = {
  stone: (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.92, metalness: 0.02, flatShading: true }),
  metal: (c, r = 0.28) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.88, flatShading: true }),
  emis: (c, i = 2.2) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4 }),
  leather: (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, metalness: 0, flatShading: true }),
};
function mesh(geo, mat, x = 0, y = 0, z = 0, parent) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  if (parent) parent.add(m); return m;
}

/* ---------- Waffen ---------- */
function blade(g, len, w, mat, gemMat, curve = 0) {
  const b = mesh(new THREE.BoxGeometry(w, len, 0.07), mat, 0, 0.28 + len / 2, 0, g);
  b.rotation.z = curve;
  const tip = mesh(new THREE.ConeGeometry(w * 0.72, w * 1.3, 4), mat, 0, 0.28 + len + w * 0.6, 0, g);
  tip.rotation.y = Math.PI / 4; tip.scale.z = 0.12;
  if (curve) { tip.position.x = -Math.sin(curve) * len; }
  mesh(new THREE.BoxGeometry(w * 3, 0.1, 0.16), mat, 0, 0.26, 0, g);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 8), M.leather('#3a2414'), 0, 0, 0, g);
  mesh(new THREE.SphereGeometry(0.09, 10, 8), gemMat, 0, -0.27, 0, g);
  mesh(new THREE.OctahedronGeometry(0.08), gemMat, 0, 0.26, 0.09, g);
}
function axeHead(g, y, s, mat, flip = 1) {
  const sh = new THREE.Shape();
  sh.moveTo(0, -0.12); sh.quadraticCurveTo(0.35 * s, -0.4 * s, 0.55 * s, -0.5 * s); sh.quadraticCurveTo(0.72 * s, 0, 0.55 * s, 0.5 * s);
  sh.quadraticCurveTo(0.35 * s, 0.4 * s, 0, 0.12); sh.lineTo(0, -0.12);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
  geo.translate(0, 0, -0.04);
  const m = mesh(geo, mat, 0, y, 0, g); m.scale.x = flip; return m;
}
const AL3 = { sturmklinge: 'runenklinge', tiefseedreizack: 'dreizack', magmahammer: 'hammer', sternenschild: 'drachenschild', leerenkrone: 'drachenhelm' };
function buildWeapon(w) {
  const g = new THREE.Group(), mat = M.metal(w.c), gem = M.emis(w.gem, 1.6), wood = M.leather('#6b4426'), id = AL3[w.bp] || w.bp;
  const pole = (len) => mesh(new THREE.CylinderGeometry(0.055, 0.06, len, 8), wood, 0, len / 2 - 0.35, 0, g);
  if (['kurzschwert', 'langschwert', 'runenklinge', 'katana', 'saebel'].includes(id) || !id) {
    const len = { kurzschwert: 1.0, langschwert: 1.55, runenklinge: 1.6, katana: 1.5, saebel: 1.25 }[id] || 1.1;
    blade(g, len, id === 'katana' ? 0.1 : id === 'runenklinge' ? 0.2 : 0.16, mat, gem, id === 'saebel' ? 0.12 : id === 'katana' ? 0.05 : 0);
    if (id === 'runenklinge') for (let i = 0; i < 4; i++) mesh(new THREE.BoxGeometry(0.06, 0.12, 0.09), gem, 0, 0.55 + i * 0.3, 0, g);
  } else if (id === 'dolche' || id === 'schattendolch') {
    blade(g, 0.6, 0.12, mat, gem, id === 'schattendolch' ? 0.18 : 0);
  } else if (id === 'axt' || id === 'doppelaxt') {
    pole(1.55); axeHead(g, 0.98, 0.9, mat); if (id === 'doppelaxt') axeHead(g, 0.98, 0.9, mat, -1);
    mesh(new THREE.SphereGeometry(0.08, 8, 6), gem, 0, 0.95, 0.07, g);
  } else if (['hammer', 'kolben', 'morgenstern'].includes(id)) {
    pole(1.45);
    if (id === 'hammer') { mesh(rockGeo(0.75, 0.42, 0.42, 0.05), mat, 0, 1.02, 0, g); mesh(new THREE.SphereGeometry(0.08, 8, 6), gem, 0, 1.02, 0.23, g); }
    else if (id === 'kolben') { for (let i = 0; i < 6; i++) { const f = mesh(new THREE.BoxGeometry(0.05, 0.42, 0.24), mat, 0, 1.0, 0, g); f.rotation.y = i * Math.PI / 6; } mesh(new THREE.SphereGeometry(0.1, 8, 6), gem, 0, 1.25, 0, g); }
    else { mesh(new THREE.IcosahedronGeometry(0.28, 0), mat, 0, 1.05, 0, g); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, b = (i % 2 ? 0.5 : -0.5); const c = mesh(new THREE.ConeGeometry(0.06, 0.24, 5), mat, Math.cos(a) * 0.3, 1.05 + b * 0.3, Math.sin(a) * 0.3, g); c.lookAt(0, 1.05, 0); c.rotateX(-Math.PI / 2); } }
  } else if (id === 'flegel') {
    pole(0.9);
    for (let i = 0; i < 4; i++) { const t = mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 10), mat, 0.05 * i, 0.6 + i * 0.11, 0, g); t.rotation.y = i % 2 ? Math.PI / 2 : 0; }
    const ball = mesh(new THREE.IcosahedronGeometry(0.22, 0), mat, 0.25, 1.1, 0, g); ball.name = 'flail';
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const c = mesh(new THREE.ConeGeometry(0.05, 0.2, 5), mat, 0.25 + Math.cos(a) * 0.22, 1.1 + Math.sin(a) * 0.22, 0, g); c.rotation.z = a - Math.PI / 2; }
  } else if (['speer', 'hellebarde', 'dreizack'].includes(id)) {
    pole(2.3);
    if (id === 'dreizack') { for (const x of [-0.18, 0, 0.18]) { const c = mesh(new THREE.ConeGeometry(0.06, 0.45, 4), mat, x, 2.15 + (x ? -0.05 : 0.08), 0, g); } mesh(new THREE.BoxGeometry(0.46, 0.08, 0.08), mat, 0, 1.9, 0, g); }
    else { const c = mesh(new THREE.ConeGeometry(0.1, 0.5, 4), mat, 0, 2.15, 0, g); c.scale.z = 0.35; }
    if (id === 'hellebarde') axeHead(g, 1.75, 0.72, mat);
    mesh(new THREE.SphereGeometry(0.08, 8, 6), gem, 0, 1.85, 0.07, g);
  } else if (id === 'sense') {
    pole(2.1);
    const arc = mesh(new THREE.TorusGeometry(0.7, 0.07, 4, 16, Math.PI * 0.75), mat, -0.7, 1.7, 0, g); arc.scale.z = 0.4;
    mesh(new THREE.SphereGeometry(0.1, 8, 6), gem, 0, 1.75, 0, g);
  } else blade(g, 1.1, 0.16, mat, gem);
  const bb = new THREE.Box3().setFromObject(g); g.userData.tip = new THREE.Vector3(0, bb.max.y * .97, 0); g.userData.mid = new THREE.Vector3(0, bb.max.y * .45, 0);
  return g;
}
/* ---------- Schild, Helm, Rüstung, Beine, Amulett ---------- */
function buildShield(s) {
  s = { ...s, bp: AL3[s.bp] || s.bp }; const g = new THREE.Group(), mat = M.metal(s.c, 0.35), gem = M.emis(s.gem, 1.5);
  if (s.bp === 'turmschild') {
    mesh(rockGeo(0.14, 1.6, 1.0, 0.04), mat, 0, 0, 0, g);
    mesh(new THREE.BoxGeometry(0.06, 1.3, 0.12), M.metal(s.d), -0.08, 0, 0, g); mesh(new THREE.BoxGeometry(0.06, 0.12, 0.8), M.metal(s.d), -0.08, 0.15, 0, g);
    mesh(new THREE.SphereGeometry(0.1, 10, 8), gem, -0.1, 0.15, 0, g);
  } else {
    const seg = s.bp === 'drachenschild' ? 8 : 24, r = s.bp === 'drachenschild' ? 0.78 : 0.68;
    const d = mesh(new THREE.CylinderGeometry(r, r, 0.12, seg), mat, 0, 0, 0, g); d.rotation.z = Math.PI / 2;
    const rim = mesh(new THREE.TorusGeometry(r, 0.05, 6, seg), M.metal(s.d), -0.04, 0, 0, g); rim.rotation.y = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.17, 12, 8, 0, TAU, 0, Math.PI / 2), mat, -0.06, 0, 0, g).rotation.z = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.09, 10, 8), gem, -0.2, 0, 0, g);
    if (s.bp === 'drachenschild') for (const z of [-0.5, 0.5]) { const h = mesh(new THREE.ConeGeometry(0.08, 0.45, 6), M.stone('#efe6cf'), -0.05, 0.62, z, g); h.rotation.x = z * 0.9; }
  }
  return g;
}
function buildHelm(h) {
  h = { ...h, bp: AL3[h.bp] || h.bp }; const g = new THREE.Group(), mat = M.metal(h.c, 0.3), gem = M.emis(h.gem, 1.5);
  const cap = mesh(new THREE.SphereGeometry(0.58, 14, 8, 0, TAU, 0, Math.PI / 2), mat, 0, 0.12, 0, g); cap.scale.set(1, 0.85, 1);
  mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.12, 14, 1, true), mat, 0, 0.12, 0, g).material.side = THREE.DoubleSide;
  mesh(new THREE.BoxGeometry(0.09, 0.42, 0.08), mat, 0, -0.08, 0.57, g);
  mesh(new THREE.OctahedronGeometry(0.09), gem, 0, 0.38, 0.45, g);
  if (h.bp === 'hoerner') for (const s of [-1, 1]) { const hn = mesh(new THREE.ConeGeometry(0.11, 0.7, 7), M.stone('#efe6cf'), s * 0.6, 0.45, 0, g); hn.rotation.z = -s * 0.9; }
  if (h.bp === 'drachenhelm') for (let i = 0; i < 5; i++) { const sp = mesh(new THREE.ConeGeometry(0.07, 0.35, 5), M.emis(h.gem, 0.6), 0, 0.62 - i * 0.02, 0.3 - i * 0.17, g); sp.rotation.x = -0.3 - i * 0.15; }
  return g;
}
function buildCrown() {
  const g = new THREE.Group(), gold = M.metal('#ffd23a', 0.2);
  mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.2, 10, 1, true), gold, 0, 0, 0, g).material.side = THREE.DoubleSide;
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; mesh(new THREE.ConeGeometry(0.07, 0.24, 4), gold, Math.cos(a) * 0.43, 0.2, Math.sin(a) * 0.43, g); }
  mesh(new THREE.OctahedronGeometry(0.08), M.emis('#ff3a4a', 1.8), 0, 0.05, 0.46, g);
  return g;
}

/* ---------- Golem ---------- */
function buildGolem(cfg) {
  const k = cfg.skin, root = new THREE.Group(), R = {};
  const stone = M.stone(k.b), dark = M.stone(k.d), light = M.stone(k.l), core = M.emis(k.core, 2.6), crack = k.crack ? M.emis(k.crack, 1.8) : null;
  // Beine
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.45, 1.3, 0); root.add(leg);
    mesh(rockGeo(0.62, 0.95, 0.62, 0.14, 2, s), stone, 0, -0.5, 0, leg);
    mesh(rockGeo(0.78, 0.32, 0.95, 0.1, 2, s + 3), dark, 0, -1.14, 0.1, leg);
    legs.push(leg);
  }
  R.legs = legs;
  // Rumpf
  const torso = new THREE.Group(); torso.position.y = 1.32; root.add(torso); R.torso = torso;
  mesh(rockGeo(1.2, 0.55, 0.85, 0.12, 2, 7), dark, 0, 0.1, 0, torso);
  const chest = mesh(rockGeo(1.85, 1.35, 1.1, 0.13, 3, 11), stone, 0, 0.92, 0, torso); R.chest = chest;
  mesh(rockGeo(1.5, 0.3, 0.9, 0.1, 2, 13), light, 0, 1.55, -0.05, torso);
  // Kern
  const coreM = mesh(new THREE.IcosahedronGeometry(0.22, 1), core, 0, 0.92, 0.55, torso); R.core = coreM;
  mesh(new THREE.TorusGeometry(0.29, 0.07, 6, 12), dark, 0, 0.92, 0.5, torso);
  const cg = glow(k.core, 1.4, 0.8); cg.position.set(0, 0.92, 0.7); torso.add(cg); R.coreGlow = cg;
  const cl = new THREE.PointLight(k.core, 3, 4, 2); cl.position.set(0, 0.95, 1.0); torso.add(cl); R.coreLight = cl;
  if (crack) { for (const [x, y, r] of [[-0.55, 1.2, 0.6], [0.5, 0.6, -0.5], [-0.3, 0.4, 1.1], [0.62, 1.25, -1.0]]) { const c = mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), crack, x, y, 0.56, torso); c.rotation.z = r; } }
  if (k.moss) for (const [x, y, z] of [[-0.75, 1.55, 0.2], [0.6, 1.6, -0.2], [0.2, 0.3, 0.45]]) { const m = mesh(new THREE.DodecahedronGeometry(0.22, 0), M.stone(k.moss), x, y, z, torso); m.scale.y = 0.45; }
  if (cfg.skinId === 'kristall') for (const [x, z, r] of [[-0.4, -0.45, 0.3], [0.3, -0.5, -0.3], [0, -0.55, 0]]) { const c = mesh(new THREE.ConeGeometry(0.14, 0.7, 5), new THREE.MeshStandardMaterial({ color: k.l, emissive: k.l, emissiveIntensity: 0.6, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.85, flatShading: true }), x, 1.75, z, torso); c.rotation.z = r; c.rotation.x = -0.4; }
  // Kopf
  const head = new THREE.Group(); head.position.y = 1.72; torso.add(head); R.head = head;
  mesh(rockGeo(0.95, 0.78, 0.85, 0.12, 2, 21), stone, 0, 0.4, 0, head);
  mesh(rockGeo(0.98, 0.16, 0.3, 0.08, 1, 22), dark, 0, 0.62, 0.36, head);
  const eyes = new THREE.Group(); head.add(eyes); R.eyes = eyes;
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.2, 0.12, 0.06), core, s * 0.2, 0.45, 0.43, eyes); const eg = glow(k.core, 0.45, 0.9); eg.position.set(s * 0.2, 0.45, 0.5); eyes.add(eg); }
  mesh(new THREE.BoxGeometry(0.4, 0.06, 0.05), dark, 0, 0.18, 0.43, head);
  if (cfg.skinId === 'pilz' && !cfg.eq.helm) { const cap = mesh(new THREE.SphereGeometry(0.75, 14, 8, 0, TAU, 0, Math.PI / 2), M.stone(k.moss), 0, 0.72, 0, head); cap.scale.y = 0.6; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; mesh(new THREE.SphereGeometry(0.08, 6, 4), M.stone('#ffffff'), Math.cos(a) * 0.5, 0.95, Math.sin(a) * 0.5, head); } }
  // Arme
  const arms = [];
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 1.12, 1.35, 0); torso.add(sh);
    mesh(rockGeo(0.7, 0.62, 0.7, 0.15, 2, s * 5), light, 0, 0.05, 0, sh);
    const up = mesh(rockGeo(0.45, 0.75, 0.45, 0.12, 2, s * 6), stone, s * 0.06, -0.5, 0, sh);
    const fore = new THREE.Group(); fore.position.set(s * 0.06, -0.92, 0); sh.add(fore);
    mesh(rockGeo(0.5, 0.7, 0.5, 0.12, 2, s * 7), stone, 0, -0.32, 0, fore);
    const fist = new THREE.Group(); fist.position.set(0, -0.82, 0.02); fore.add(fist);
    mesh(rockGeo(0.62, 0.52, 0.6, 0.12, 2, s * 8), dark, 0, 0, 0, fist);
    if (crack) { const c = mesh(new THREE.BoxGeometry(0.04, 0.4, 0.04), crack, s * 0.18, -0.3, 0.26, fore); c.rotation.z = 0.4 * s; }
    arms.push({ sh, fore, fist, s });
  }
  R.arms = arms;
  const [L, Rr] = arms;
  // ---- Golem-Typen: Körperbau
  const body = cfg.body || 'granit', mScale = (g, x, y, z) => { for (const c of g.children) if (c.isMesh) c.scale.set(x, y, z); };
  if (body === 'schatten') { // Ninja: schlank, Maske, Schal
    for (const leg of legs) { leg.position.x *= 0.78; mScale(leg, 0.72, 1.08, 0.75); }
    chest.scale.set(0.7, 1.0, 0.75); torso.children.forEach(c => { if (c.isMesh && c !== chest && c !== coreM) c.scale.set(0.72, 1, 0.78) });
    for (const a of arms) { a.sh.position.x = a.s * 0.8; mScale(a.sh, 0.7, 1, 0.7); mScale(a.fore, 0.72, 1.05, 0.72); mScale(a.fist, 0.75, 0.8, 0.75); }
    head.scale.setScalar(0.85); head.position.y = 1.62;
    const cloth = M.leather('#c0203a'), band = M.stone('#141018');
    mesh(new THREE.BoxGeometry(1.02, 0.2, 0.92), band, 0, 0.47, 0.02, head);
    for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.18, 0.08, 0.06), core, s * 0.2, 0.47, 0.49, head); }
    const scarf = new THREE.Group(); scarf.position.set(0, 1.62, -0.3); torso.add(scarf); mesh(new THREE.TorusGeometry(0.42, 0.11, 6, 14), cloth, 0, 0, 0.25, scarf).rotation.x = Math.PI / 2;
    const tail = mesh(new THREE.BoxGeometry(0.22, 1.1, 0.05), cloth, 0.25, -0.55, -0.2, scarf); tail.rotation.set(0.5, 0, -0.25); R.scarf = tail;
    root.scale.setScalar(0.96);
  } else if (body === 'bollwerk') { // Tank: breit, Schulterfelsen
    for (const leg of legs) { leg.position.x *= 1.25; mScale(leg, 1.3, 0.92, 1.25); }
    chest.scale.set(1.28, 1.05, 1.3);
    for (const a of arms) { a.sh.position.x = a.s * 1.45; mScale(a.sh, 1.25, 1.1, 1.25); mScale(a.fore, 1.2, 1, 1.2); mScale(a.fist, 1.25, 1.15, 1.25);
      const b = mesh(rockGeo(0.95, 0.6, 0.95, 0.18, 2, a.s * 31), light, a.s * 0.1, 0.4, 0, a.sh); b.rotation.z = a.s * 0.35; }
    head.scale.setScalar(0.82); head.position.y = 1.55;
    mesh(rockGeo(1.7, 0.5, 0.8, 0.15, 2, 33), dark, 0, 1.75, -0.45, torso);
    root.scale.setScalar(1.06);
  } else if (body === 'runen') { // Magier: Kapuze, Robe, schwebende Runensteine
    const robe = new THREE.MeshStandardMaterial({ color: k.d, roughness: 0.9 });
    mesh(new THREE.CylinderGeometry(0.75, 1.05, 1.05, 12, 1, true), robe, 0, -0.35, 0, torso).material.side = THREE.DoubleSide;
    const hood = mesh(new THREE.ConeGeometry(0.62, 0.85, 10), robe, 0, 0.95, -0.05, head); hood.rotation.x = -0.15;
    chest.scale.set(0.9, 1, 0.9);
    const orb = new THREE.Group(); orb.name = 'runenOrb'; orb.position.y = 1.0; torso.add(orb);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU, r = mesh(new THREE.OctahedronGeometry(0.16), M.emis(k.core, 2.2), Math.cos(a) * 1.55, Math.sin(a * 2) * 0.25, Math.sin(a) * 1.0, orb); r.userData.i = i; }
    const og = glow(k.core, 3, 0.25); og.position.set(0, 0, 0); orb.add(og);
  } else if (body === 'kristall') { // Spiegel: Kristallzacken, gläserne Brust
    const cr = new THREE.MeshPhysicalMaterial({ color: '#bff4ff', roughness: .05, metalness: 0, transmission: .6, thickness: .5, transparent: true, opacity: .85, emissive: '#3ad8ff', emissiveIntensity: .35 });
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const c = mesh(new THREE.OctahedronGeometry(.22 - i * .04), cr, s * (1.0 + i * .18), 1.7 + i * .18, -.1, torso); c.scale.y = 2.2; c.rotation.z = -s * (.4 + i * .2); }
    for (let i = 0; i < 4; i++) { const c = mesh(new THREE.OctahedronGeometry(.2), cr, -.45 + i * .3, 1.1 + (i % 2) * .3, -.6, torso); c.scale.y = 2.6; c.rotation.x = -.6; }
    const mir = mesh(new THREE.CircleGeometry(.42, 6), new THREE.MeshStandardMaterial({ color: '#e8fbff', metalness: 1, roughness: .02, envMapIntensity: 2 }), 0, .95, .64, torso);
    const mg = glow('#7ae8ff', 2.2, .35); mg.position.set(0, .95, .7); torso.add(mg);
  } else if (body === 'titan') { // Berserker: riesige Fäuste, Lavarisse, Stacheln
    const lava = M.emis('#ff5a1a', 2.4);
    for (const a of arms) { mScale(a.fore, 1.25, 1.1, 1.25); mScale(a.fist, 1.55, 1.35, 1.55); a.sh.position.x = a.s * 1.25; }
    chest.scale.set(1.12, 1.12, 1.1);
    for (const [x, y, r] of [[-0.5, 1.15, 0.5], [0.45, 0.55, -0.6], [0.1, 1.3, 1.2], [-0.2, 0.5, -1]]) { const c = mesh(new THREE.BoxGeometry(0.07, 0.5, 0.06), lava, x, y, 0.62, torso); c.rotation.z = r; }
    for (let i = 0; i < 5; i++) { const sp = mesh(new THREE.ConeGeometry(0.15, 0.6, 5), dark, -0.6 + i * 0.3, 1.5 + Math.sin(i) * 0.1, -0.55, torso); sp.rotation.x = -0.8; }
    const lg = new THREE.PointLight('#ff5a1a', 2.5, 3, 2); lg.position.set(0, 0.9, 1); torso.add(lg);
    root.scale.setScalar(1.1);
  }
  // Ausrüstung
  const eq = cfg.eq;
  if (eq.ruestung) {
    const a = eq.ruestung, mat = M.metal(a.c, 0.32);
    const bp_ = mesh(new THREE.CylinderGeometry(1.02, 0.86, 1.15, 16, 1, true, -1.05, 2.1), mat, 0, 0.98, -0.42, torso); bp_.material = mat.clone(); bp_.material.side = THREE.DoubleSide;
    const ed = mesh(new THREE.TorusGeometry(1.0, 0.045, 6, 18, 2.1), M.metal(a.l, 0.2), 0, 1.54, -0.42, torso); ed.rotation.set(Math.PI / 2, 0, Math.PI / 2 - 1.05 + 0); ed.rotation.z = -Math.PI / 2 - 1.05 + Math.PI;
    mesh(new THREE.TorusGeometry(0.31, 0.06, 6, 14), M.metal(a.d), 0, 0.92, 0.6, torso);
    if (a.bp !== 'brust') for (const s of [-1, 1]) { const p = mesh(new THREE.SphereGeometry(0.48, 12, 8, 0, TAU, 0, Math.PI / 2), mat, s * 1.12, 1.48, 0, torso); p.scale.set(1, 0.65, 1); }
    if (a.bp === 'schuppen') for (let i = 0; i < 12; i++) mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.04, 6), M.metal(a.l), -0.6 + (i % 4) * 0.4, 0.6 + Math.floor(i / 4) * 0.3, 0.6, torso).rotation.x = Math.PI / 2;
  }
  if (eq.beine) {
    const b = eq.beine, mat = b.bp === 'lederbeine' ? M.leather('#7a4a24') : M.metal(b.c, 0.35);
    for (const leg of legs) { mesh(new THREE.CylinderGeometry(0.38, 0.34, 0.72, 10), mat, 0, -0.55, 0, leg); mesh(new THREE.SphereGeometry(0.2, 10, 6), M.metal(b.c, 0.25), 0, -0.45, 0.33, leg); }
  }
  if (eq.helm) { const h = buildHelm(eq.helm); h.position.y = 0.42; head.add(h); }
  else if (cfg.lv >= 15 && cfg.skinId !== 'pilz') { const c = buildCrown(); c.position.y = 0.88; head.add(c); }
  if (eq.amulett) {
    const a = eq.amulett;
    const ch = mesh(new THREE.TorusGeometry(0.42, 0.03, 6, 20), M.metal(a.c, 0.2), 0, 1.6, 0.18, torso); ch.rotation.x = Math.PI / 2 - 0.5;
    mesh(new THREE.OctahedronGeometry(0.13), M.emis(a.gem, 2), 0, 1.33, 0.6, torso);
    const ag = glow(a.gem, 0.6, 0.8); ag.position.set(0, 1.33, 0.7); torso.add(ag);
  }
  if (eq.schild) { const sh = buildShield(eq.schild); sh.position.set(-0.36, -0.3, 0.05); L.fore.add(sh); R.shield = sh; }
  R.weapon = null; R.elem = null;
  if (eq.waffe) {
    const w = buildWeapon(eq.waffe); w.scale.setScalar(cfg.wS || 1.3); w.rotation.set(1.05, 0, -0.35); w.position.set(0.05, -0.05, 0.1); Rr.fist.add(w); R.weapon = w;
    if (eq.waffe.bp === 'dolche') { const w2 = buildWeapon(eq.waffe); w2.scale.setScalar(cfg.wS || 1.3); w2.rotation.set(1.05, 0, 0.35); w2.position.set(-0.05, -0.05, 0.1); L.fist.add(w2); }
    if (eq.waffe.el) {
      const ec = eq.waffe.el.c, wl = new THREE.PointLight(ec, 4, 3.5, 2); wl.position.set(0, 1.0, 0); w.add(wl);
      const n = 60, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), seed = new Float32Array(n);
      for (let i = 0; i < n; i++) { seed[i] = Math.random(); }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: ec, size: 0.09, map: (GLOW = GLOW || glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      pts.frustumCulled = false; root.add(pts); R.elem = { pts, seed, n, kind: eq.waffe.el.k };
      w.traverse(o => { if (o.isMesh && o.material.metalness > 0.5) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(ec); o.material.emissiveIntensity = 0.25; } });
    }
  }
  // Seltenheit sichtbar machen: Episch leuchtet, Glorreich glüht, Astral strahlt
  const rq = it => !it ? 0 : it.rar >= 12 ? 3 : it.rar >= 8 ? 2 : it.rar >= 3 ? 1 : 0;
  if (R.weapon && rq(eq.waffe)) { const q = rq(eq.waffe), c = eq.waffe.rc, w = R.weapon; const mid = w.userData.mid ? w.userData.mid.clone() : new THREE.Vector3(0, 1, 0);
    const gw = glow(c, .9 + q * .45, .55 + q * .12); gw.position.copy(mid); w.add(gw); R.wGlow = gw;
    if (q >= 2) w.traverse(o => { if (o.isMesh && o.material && o.material.metalness > .5) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(c); o.material.emissiveIntensity = .35 * q; } });
    if (q >= 3) { const wl = new THREE.PointLight(c, 3, 3, 2); wl.position.copy(mid); w.add(wl); } }
  if (eq.ruestung && rq(eq.ruestung)) { const q = rq(eq.ruestung), c = eq.ruestung.rc;
    const tr = mesh(new THREE.TorusGeometry(1.0, .03, 6, 24, 2.1), M.emis(c, .8 + q * .6), 0, 1.5, -.42, torso); tr.rotation.set(Math.PI / 2, 0, -Math.PI / 2 - 1.05 + Math.PI);
    const rg = glow(c, 1.6 + q * .5, .2 + q * .1); rg.position.set(0, .95, .75); torso.add(rg); }
  if (eq.helm && rq(eq.helm)) { const q = rq(eq.helm), c = eq.helm.rc; const gm = mesh(new THREE.OctahedronGeometry(.09 + q * .02), M.emis(c, 1.6 + q * .6), 0, .72, .46, head); const hg = glow(c, .5 + q * .25, .7); hg.position.set(0, .72, .52); head.add(hg); }
  if (eq.schild && rq(eq.schild) && R.shield) { const q = rq(eq.schild), c = eq.schild.rc; const sg = glow(c, 1.3 + q * .4, .3 + q * .1); sg.position.set(0, 0, .2); R.shield.add(sg); }
  if (eq.beine && rq(eq.beine)) { const q = rq(eq.beine), c = eq.beine.rc; for (const leg of legs) mesh(new THREE.TorusGeometry(.37, .025, 6, 16), M.emis(c, 1 + q * .5), 0, -.2, 0, leg).rotation.x = Math.PI / 2; }
  { const its = ['waffe', 'ruestung', 'helm', 'schild', 'beine', 'amulett'].map(k => eq[k]).filter(Boolean), tot = its.reduce((a, it) => a + rq(it), 0);
    if (tot >= 6) { const best = its.reduce((a, b) => (b.rar > a.rar ? b : a)); const au = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.95, 48), new THREE.MeshBasicMaterial({ color: best.rc, transparent: true, opacity: .45, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })); au.rotation.x = -Math.PI / 2; au.position.y = .05; au.name = 'rarAura'; root.add(au); } }
  // Level-Effekte
  if (cfg.lv >= 5) { const r = new THREE.Mesh(new THREE.RingGeometry(1.25, 1.55, 40), new THREE.MeshBasicMaterial({ color: k.core, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.y = 0.02; root.add(r); R.ring = r; }
  const ev = cfg.evo || 0, spm = M.emis(k.crack || k.core, 1.4);
  if (ev >= 1) {
    if (body === 'granit') {
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const c = mesh(new THREE.ConeGeometry(.1, .55 - i * .1, 5), spm, s * (1.05 + i * .12), 1.75 - i * .05, -.15 - i * .12, torso); c.rotation.z = -s * (.5 + i * .2); }
      for (let i = 0; i < 4; i++) { const c = mesh(new THREE.ConeGeometry(.12, .5, 5), M.stone(k.d), 0, .6 + i * .35, -.62, torso); c.rotation.x = -1.1; }
    } else if (body === 'schatten') { // gekreuzte Klingen auf dem Rücken
      const bl = M.metal('#d8e4f0', .15), hd = M.leather('#1a1418');
      for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(0, 1.1, -.5); g.rotation.z = s * .7; torso.add(g); mesh(new THREE.BoxGeometry(.09, 1.5, .03), bl, 0, .35, 0, g); mesh(new THREE.BoxGeometry(.11, .45, .11), hd, 0, -.55, 0, g); mesh(new THREE.BoxGeometry(.3, .06, .12), M.metal('#c0203a', .3), 0, -.32, 0, g); }
    } else if (body === 'bollwerk') { // Turmschild auf dem Rücken
      const sh = mesh(rockGeo(1.6, 1.9, .3, .08, 2, 77), M.metal(k.d, .5), 0, 1.0, -.85, torso);
      for (const [x, y] of [[-.55, 1.6], [.55, 1.6], [-.55, .4], [.55, .4], [0, 1.0]]) mesh(new THREE.SphereGeometry(.09, 8, 6), M.metal('#ffd23a', .2), x, y, -.68, torso);
    } else if (body === 'runen') { // zweiter Runenring
      const orb2 = new THREE.Group(); orb2.name = 'runenOrb2'; orb2.position.y = 1.8; torso.add(orb2);
      for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .4; mesh(new THREE.OctahedronGeometry(.12), M.emis(k.crack || k.core, 2.4), Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1, orb2); }
    } else if (body === 'kristall') { // Kristallkrone
      for (let i = 0; i < 5; i++) { const c = mesh(new THREE.OctahedronGeometry(.11), M.emis('#7ae8ff', 2), -.36 + i * .18, .62 + (i === 2 ? .12 : 0), 0, head); c.scale.y = 2.4; }
    } else if (body === 'titan') { // Hörner + Schulterflammen
      for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(.16, 1.0, 6), M.stone('#2a1a14'), s * .55, .85, -.05, head); h.rotation.z = -s * .9; h.rotation.x = -.3;
        const fl = mesh(new THREE.ConeGeometry(.22, .7, 7), M.emis('#ff7a1a', 2.6), s * 1.25, 1.95, 0, torso); fl.name = 'flame'; }
    }
    root.scale.multiplyScalar(1.06);
  }
  if (ev >= 2) {
    if (body === 'granit') for (const s of [-1, 1]) { const h = mesh(new THREE.ConeGeometry(.12, .8, 6), M.emis(k.core, 1.2), s * .45, .95, 0, head); h.rotation.z = -s * .6; }
    if (body === 'schatten') { mesh(new THREE.BoxGeometry(.9, .07, .05), M.emis('#ff2a4a', 3), 0, .47, .5, head); const sa = glow('#8a3aff', 5, .3); sa.position.y = 1.6; root.add(sa); }
    if (body === 'bollwerk') for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const c = mesh(new THREE.OctahedronGeometry(.18 - i * .03), M.emis(k.core, 1.6), s * (1.55 + i * .05), 2.15 + i * .18, -.1 + i * .08, torso); c.rotation.y = i; }
    if (body === 'runen') { const halo = mesh(new THREE.TorusGeometry(.55, .05, 8, 32), M.emis(k.core, 3), 0, 1.25, 0, head); halo.rotation.x = Math.PI / 2; }
    if (body === 'titan') { for (let i = 0; i < 5; i++) { const a = -0.8 + i * .4, c = mesh(new THREE.ConeGeometry(.08, .45, 5), M.emis('#ffb21a', 2.6), Math.sin(a) * .45, .95, Math.cos(a) * .2 - .05, head); c.rotation.z = -a * .6; } }
    const orb = new THREE.Group(); orb.name = 'evoOrb'; root.add(orb);
    for (let i = 0; i < 5; i++) { const c = mesh(new THREE.OctahedronGeometry(.16), M.emis(k.core, 2.2), 0, 0, 0, orb); c.userData.i = i; }
    const aura = glow(body === 'titan' ? '#ff6a1a' : body === 'schatten' ? '#8a3aff' : k.core, 6, .25); aura.position.y = 2; root.add(aura);
    root.scale.multiplyScalar(1.06);
  }
  if (cfg.lv >= 10) { const rg = new THREE.Group(); for (let i = 0; i < 3; i++) { const t = mesh(new THREE.OctahedronGeometry(0.1), core, 0, 0, 0, rg); t.userData.i = i; } root.add(rg); R.runes = rg; }
  return { root, R };
}

/* ---------- Effekte ---------- */
const FX = [];
function fxRing(parent, x, y, z, color, r1 = 2.2, dur = .6) {
  const m = new THREE.Mesh(new THREE.RingGeometry(.85, 1, 40), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); parent.add(m); let t = 0;
  FX.push(dt => { t += dt; const k = t / dur; m.scale.setScalar(.2 + k * r1); m.material.opacity = .9 * (1 - k); if (k >= 1) { parent.remove(m); m.geometry.dispose(); return false; } return true; });
}
function fxBurst(parent, x, y, z, color, n = 30, spd = 3, dur = .8, size = .12) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), vel = [];
  for (let i = 0; i < n; i++) { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; const a = Math.random() * TAU, e = Math.random() * 1.2 - .2, v = spd * (.4 + Math.random() * .8); vel.push([Math.cos(a) * Math.cos(e) * v, Math.sin(e) * v + spd * .4, Math.sin(a) * Math.cos(e) * v]); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: (GLOW = GLOW || glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); pts.frustumCulled = false; parent.add(pts); let t = 0;
  FX.push(dt => { t += dt; for (let i = 0; i < n; i++) { const v = vel[i]; v[1] -= 6 * dt; pos[i * 3] += v[0] * dt; pos[i * 3 + 1] += v[1] * dt; pos[i * 3 + 2] += v[2] * dt; } geo.attributes.position.needsUpdate = true; pts.material.opacity = Math.max(0, 1 - t / dur); if (t >= dur) { parent.remove(pts); geo.dispose(); return false; } return true; });
}
function fxTick(dt) { for (let i = FX.length - 1; i >= 0; i--) if (!FX[i](dt)) FX.splice(i, 1); }
// Waffen-Spur (Band zwischen Klingenmitte und Spitze)
class Trail {
  constructor(parent, color, n = 14) {
    this.n = n; this.pts = []; this.geo = new THREE.BufferGeometry(); this.pos = new Float32Array(n * 2 * 3); this.col = new Float32Array(n * 2 * 3);
    const idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.geo.setIndex(idx); this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.c = new THREE.Color(color); this.mesh = new THREE.Mesh(this.geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }));
    this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  push(a, b, strength) {
    this.pts.unshift([a.clone(), b.clone()]); if (this.pts.length > this.n) this.pts.pop();
    for (let i = 0; i < this.n; i++) {
      const p = this.pts[Math.min(i, this.pts.length - 1)], f = (1 - i / this.n) * strength;
      this.pos.set([p[0].x, p[0].y, p[0].z], i * 6); this.pos.set([p[1].x, p[1].y, p[1].z], i * 6 + 3);
      this.col.set([this.c.r * f * .3, this.c.g * f * .3, this.c.b * f * .3], i * 6); this.col.set([this.c.r * f, this.c.g * f, this.c.b * f], i * 6 + 3);
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.color.needsUpdate = true;
  }
}
const _va = new THREE.Vector3(), _vb = new THREE.Vector3();
function weaponEnds(w, local) { w.updateWorldMatrix(true, false); _va.copy(w.userData.mid).applyMatrix4(w.matrixWorld); _vb.copy(w.userData.tip).applyMatrix4(w.matrixWorld); if (local) { local.worldToLocal(_va); local.worldToLocal(_vb); } return [_va, _vb]; }

/* ---------- Begleiter ---------- */
function eyes2(g, x, y, z, r, sp = 1.25) { for (const s of [-1, 1]) { mesh(new THREE.SphereGeometry(r, 12, 10), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .3 }), x + s * r * sp, y, z, g); mesh(new THREE.SphereGeometry(r * .55, 10, 8), new THREE.MeshStandardMaterial({ color: '#111', roughness: .2 }), x + s * r * sp, y, z + r * .6, g); mesh(new THREE.SphereGeometry(r * .18, 6, 6), M.emis('#ffffff', 2), x + s * r * sp + r * .15, y + r * .2, z + r * .95, g); } }
function buildPet(id, ev = 0) {
  const g = new THREE.Group(); let anim = () => { };
  if (id === 'funki') {
    const m = M.stone('#ff7a3a'), bel = M.stone('#ffd06a');
    const body = mesh(new THREE.SphereGeometry(.5, 16, 12), m, 0, .55, 0, g); body.scale.set(.85, .7, 1.45);
    mesh(new THREE.SphereGeometry(.4, 14, 10), bel, 0, .42, .05, g).scale.set(.75, .45, 1.2);
    const head = new THREE.Group(); head.position.set(0, .75, .85); g.add(head);
    mesh(new THREE.SphereGeometry(.42, 16, 12), m, 0, 0, 0, head).scale.set(1, .85, 1.05);
    eyes2(head, 0, .12, .3, .12, 1.4);
    mesh(new THREE.TorusGeometry(.12, .025, 6, 12, Math.PI), M.stone('#7a1a0a'), 0, -.12, .38, head).rotation.z = Math.PI;
    for (const s of [-1, 1]) for (const z of [-.4, .45]) { const l = mesh(new THREE.CylinderGeometry(.09, .1, .35, 8), m, s * .38, .2, z, g); l.rotation.z = s * .5; }
    for (const [x, z] of [[.15, .1], [-.18, -.3], [.1, -.6], [-.12, .4]]) mesh(new THREE.SphereGeometry(.08, 8, 6), M.stone('#ffe14a'), x, .9, z, g);
    const tail = new THREE.Group(); tail.position.set(0, .5, -.7); g.add(tail); const segs = [];
    for (let i = 0; i < 5; i++) { const sg = mesh(new THREE.SphereGeometry(.26 - i * .045, 10, 8), m, 0, i * .05, -i * .24, tail); segs.push(sg); }
    const fl = glow('#ffb03a', .9, 1); fl.position.set(0, .35, -1.15); tail.add(fl); mesh(new THREE.SphereGeometry(.1, 8, 6), M.emis('#ffb03a', 3), 0, .25, -1.12, tail);
    anim = t => { tail.rotation.y = Math.sin(t * 3) * .4; head.rotation.y = Math.sin(t * .9) * .25; head.position.y = .75 + Math.sin(t * 2.2) * .03; fl.scale.setScalar(.8 + Math.sin(t * 14) * .15); };
  } else if (id === 'glitzer') {
    const body = new THREE.Group(); g.add(body);
    mesh(new THREE.ConeGeometry(.32, .7, 14), M.stone('#ff9ad5'), 0, .55, 0, body);
    mesh(new THREE.SphereGeometry(.3, 16, 12), M.stone('#ffe0c8'), 0, 1.12, 0, body);
    const hair = mesh(new THREE.SphereGeometry(.33, 16, 10, 0, TAU, 0, Math.PI / 1.8), M.stone('#ffd23a'), 0, 1.16, -.03, body); mesh(new THREE.SphereGeometry(.13, 10, 8), M.stone('#ffd23a'), 0, 1.45, -.12, body);
    eyes2(body, 0, 1.12, .24, .065, 1.6);
    const wm = new THREE.MeshStandardMaterial({ color: '#bfe8ff', emissive: '#6fc8ff', emissiveIntensity: .4, transparent: true, opacity: .55, side: THREE.DoubleSide, roughness: .1, metalness: .3 });
    const wings = []; for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(s * .12, .85, -.15); body.add(w); const a = new THREE.Mesh(new THREE.CircleGeometry(.4, 16), wm); a.scale.set(1, .6, 1); a.position.set(s * .38, .18, 0); w.add(a); const b = new THREE.Mesh(new THREE.CircleGeometry(.26, 14), wm); b.scale.set(1, .7, 1); b.position.set(s * .3, -.18, 0); w.add(b); wings.push(w); }
    const wand = new THREE.Group(); wand.position.set(.3, .75, .15); body.add(wand); mesh(new THREE.CylinderGeometry(.02, .02, .5, 6), M.metal('#ffffff', .2), 0, .2, 0, wand); mesh(new THREE.OctahedronGeometry(.08), M.emis('#fff6a0', 3), 0, .48, 0, wand); const st = glow('#fff6a0', .6, 1); st.position.y = .48; wand.add(st);
    const gl = glow('#ffb0e8', 2.2, .4); gl.position.y = .9; g.add(gl);
    anim = t => { body.position.y = .25 + Math.sin(t * 2.4) * .12; const f = Math.sin(t * 22) * .7; wings[0].rotation.y = f; wings[1].rotation.y = -f; wand.rotation.z = Math.sin(t * 1.7) * .3; st.material.opacity = .7 + Math.sin(t * 9) * .3; };
  } else if (id === 'wolki') {
    const mat = new THREE.MeshStandardMaterial({ color: '#f4f8ff', emissive: '#bcd8ff', emissiveIntensity: .25, roughness: .9 }), body = new THREE.Group(); g.add(body);
    for (const [x, y, z, r] of [[0, .9, 0, .5], [-.45, .8, 0, .38], [.45, .82, 0, .4], [-.2, 1.2, 0, .36], [.25, 1.18, 0, .34], [0, .75, .25, .35]]) mesh(new THREE.SphereGeometry(r, 14, 10), mat, x, y, z, body);
    eyes2(body, 0, .95, .52, .08, 1.8); mesh(new THREE.TorusGeometry(.08, .02, 6, 10, Math.PI), M.stone('#5a6a8a'), 0, .82, .55, body).rotation.z = Math.PI;
    for (let i = 0; i < 3; i++) { const dr = mesh(new THREE.SphereGeometry(.05, 6, 6), M.emis('#9fe3ff', 1), -.3 + i * .3, .3, 0, body); dr.userData.d = 1; }
    anim = t => { body.position.y = .15 + Math.sin(t * 2) * .1; body.children.forEach((c, i) => { if (c.userData.d) c.position.y = .45 - ((t * .8 + i * .33) % 1) * .4; }); };
  } else if (id === 'blubb') {
    const m = M.stone('#a06ad8'), body = new THREE.Group(); g.add(body);
    const hd = mesh(new THREE.SphereGeometry(.5, 16, 12), m, 0, .95, 0, body); hd.scale.y = 1.15; eyes2(body, 0, .9, .44, .1, 1.5);
    const ten = []; for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, tg = new THREE.Group(); tg.position.set(Math.cos(a) * .3, .5, Math.sin(a) * .3); body.add(tg); for (let k = 0; k < 4; k++) mesh(new THREE.SphereGeometry(.1 - k * .018, 8, 6), m, 0, -k * .13, 0, tg); ten.push(tg); }
    anim = t => { body.position.y = .2 + Math.sin(t * 2.5) * .06; ten.forEach((tg, i) => { tg.rotation.x = Math.sin(t * 3 + i) * .4; tg.rotation.z = Math.cos(t * 3 + i) * .4; }); };
  } else if (id === 'sternchen') {
    const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .28 : .62, a = i / 10 * TAU + Math.PI / 2; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const st = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .25, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 2 }), M.emis('#ffd23a', .5)); st.material.metalness = .3; st.position.set(0, .9, -.12); st.castShadow = true; g.add(st);
    eyes2(g, 0, .95, .26, .07, 1.6); const gl = glow('#fff6a0', 2, .5); gl.position.y = .9; g.add(gl);
    anim = t => { st.rotation.z = Math.sin(t * 1.5) * .2; g.children[0].position.y = .9 + Math.sin(t * 2.2) * .08; gl.material.opacity = .35 + Math.sin(t * 4) * .15; };
  } else if (id === 'drachi') {
    const m = M.stone('#e05a2a'), bel = M.stone('#ffd06a');
    const body = mesh(new THREE.SphereGeometry(.5, 16, 12), m, 0, .6, 0, g); body.scale.set(.9, .85, 1.2); mesh(new THREE.SphereGeometry(.36, 12, 10), bel, 0, .5, .28, g).scale.set(.8, .8, .6);
    const head = new THREE.Group(); head.position.set(0, 1.1, .55); g.add(head); mesh(new THREE.SphereGeometry(.36, 14, 10), m, 0, 0, 0, head); mesh(new THREE.BoxGeometry(.3, .18, .3), m, 0, -.08, .3, head); eyes2(head, 0, .1, .26, .09, 1.5);
    for (const s of [-1, 1]) { mesh(new THREE.ConeGeometry(.06, .3, 6), M.stone('#ffe6b0'), s * .17, .32, -.05, head).rotation.z = -s * .3; }
    const wings = []; for (const s of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(.8, .5); sh.lineTo(.7, -.1); sh.lineTo(.4, .05); sh.lineTo(0, -.2); const w = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: '#ff8a4a', side: THREE.DoubleSide, roughness: .7 })); const p = new THREE.Group(); p.position.set(s * .3, .9, -.1); p.scale.x = s; p.add(w); g.add(p); wings.push(p); }
    const tail = mesh(new THREE.ConeGeometry(.15, .8, 8), m, 0, .45, -.75, g); tail.rotation.x = -1.2;
    anim = t => { const f = Math.sin(t * 6) * .5; wings[0].rotation.y = f; wings[1].rotation.y = -f; head.rotation.y = Math.sin(t * .9) * .3; tail.rotation.y = Math.sin(t * 2.5) * .4; };
  } else if (id === 'pieks') {
    const m = M.stone('#8a6a4a'), fc = M.stone('#e8c8a0');
    const body = mesh(new THREE.SphereGeometry(.55, 16, 12), m, 0, .5, 0, g); body.scale.set(1, .8, 1.15);
    const sp = M.stone('#4a3424'); for (let i = 0; i < 26; i++) { const a = (i * 2.4) % TAU, e = .25 + (i % 5) * .22; const c = mesh(new THREE.ConeGeometry(.07, .38, 5), sp, Math.cos(a) * Math.cos(e) * .5, .55 + Math.sin(e) * .42, Math.sin(a) * Math.cos(e) * .55 - .1, g); c.lookAt(c.position.x * 3, c.position.y * 2.2 - .5, c.position.z * 3 - .2); c.rotateX(Math.PI / 2); }
    const head = new THREE.Group(); head.position.set(0, .42, .55); g.add(head); mesh(new THREE.SphereGeometry(.3, 14, 10), fc, 0, 0, 0, head).scale.set(1, .85, 1.2);
    mesh(new THREE.SphereGeometry(.07, 10, 8), M.stone('#1a1010'), 0, .02, .36, head); eyes2(head, 0, .12, .22, .06, 1.6);
    anim = t => { head.rotation.y = Math.sin(t * 1.3) * .3; body.scale.y = .8 + Math.sin(t * 3) * .02; };
  } else if (id === 'uhu') {
    const m = M.stone('#7a5a3a'), bel = M.stone('#e8d0a8');
    const body = mesh(new THREE.SphereGeometry(.5, 16, 12), m, 0, .65, 0, g); body.scale.set(.9, 1.15, .85); mesh(new THREE.SphereGeometry(.36, 12, 10), bel, 0, .55, .22, g).scale.set(.85, 1.1, .6);
    const head = new THREE.Group(); head.position.set(0, 1.25, 0); g.add(head); mesh(new THREE.SphereGeometry(.38, 14, 10), m, 0, 0, 0, head).scale.set(1.1, .9, 1);
    for (const s of [-1, 1]) { mesh(new THREE.ConeGeometry(.08, .28, 5), m, s * .24, .32, 0, head).rotation.z = -s * .3; mesh(new THREE.CylinderGeometry(.15, .15, .04, 16), M.stone('#f4e8c8'), s * .15, .02, .32, head).rotation.x = Math.PI / 2; mesh(new THREE.SphereGeometry(.07, 10, 8), M.emis('#ffb020', 1.2), s * .15, .02, .35, head); }
    mesh(new THREE.ConeGeometry(.06, .14, 6), M.stone('#e0a020'), 0, -.1, .38, head).rotation.x = Math.PI / 2 + .4;
    const wings = []; for (const s of [-1, 1]) { const w = mesh(new THREE.SphereGeometry(.3, 10, 8), M.stone('#5a3e24'), s * .45, .7, -.05, g); w.scale.set(.35, 1, .8); wings.push(w); }
    anim = t => { head.rotation.y = Math.sin(t * .6) * .9; wings[0].rotation.z = Math.sin(t * 4) * .15; wings[1].rotation.z = -Math.sin(t * 4) * .15; };
  } else if (id === 'hops') {
    const m = M.stone('#dfe8ff'), cr = M.emis('#7ad8ff', .6);
    const body = mesh(new THREE.SphereGeometry(.48, 16, 12), m, 0, .5, 0, g); body.scale.set(.95, .9, 1.1);
    const head = new THREE.Group(); head.position.set(0, .95, .32); g.add(head); mesh(new THREE.SphereGeometry(.32, 14, 10), m, 0, 0, 0, head);
    const ears = []; for (const s of [-1, 1]) { const e = mesh(new THREE.CylinderGeometry(.07, .1, .6, 6), m, s * .14, .45, -.05, head); e.rotation.z = -s * .15; ears.push(e); mesh(new THREE.OctahedronGeometry(.08), cr, s * .16, .78, -.05, head); }
    eyes2(head, 0, .06, .26, .06, 1.7); mesh(new THREE.SphereGeometry(.05, 8, 6), M.stone('#ff9ab8'), 0, -.06, .31, head);
    for (let i = 0; i < 4; i++) { const c = mesh(new THREE.OctahedronGeometry(.1), cr, Math.cos(i * 1.6) * .3, .65 + (i % 2) * .15, -.35 + Math.sin(i * 1.6) * .1, g); c.rotation.set(i, i * .7, 0); }
    mesh(new THREE.SphereGeometry(.16, 10, 8), m, 0, .55, -.5, g);
    anim = t => { const h = Math.max(0, Math.sin(t * 4)); g.children[0].position.y = .5 + h * .08; head.position.y = .95 + h * .08; ears[0].rotation.x = Math.sin(t * 3) * .15; ears[1].rotation.x = Math.sin(t * 3 + 1) * .15; };
  } else if (id === 'kiesel') {
    const r = buildGolem({ skinId: 'granit', skin: { b: '#8a8478', d: '#3a362e', l: '#9a948a', core: '#6fd0ff', crack: null, moss: null }, lv: 0, eq: {} }); g.add(r.root);
    anim = t => { r.R.torso.position.y = 1.32 + Math.sin(t * 2.6) * .04; r.R.head.rotation.y = Math.sin(t * .8) * .4; r.R.eyes.scale.y = (t % 3.4) < .12 ? .15 : 1; };
  } else {
    const m = M.stone('#6a5a6a'), lt = M.stone('#a898a8');
    const body = mesh(new THREE.SphereGeometry(.6, 18, 14), m, 0, .6, 0, g); body.scale.set(1, .95, 1.05);
    mesh(new THREE.SphereGeometry(.42, 14, 10), lt, 0, .5, .32, g).scale.set(1, .9, .6);
    const nose = mesh(new THREE.SphereGeometry(.13, 12, 10), M.stone('#ff8aa8'), 0, .62, .62, g);
    eyes2(g, 0, .85, .5, .07, 2.2);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const c = mesh(new THREE.ConeGeometry(.04, .2, 6), M.stone('#ffd8c8'), s * (.45 + k * .06), .22, .45 - k * .05, g); c.rotation.x = Math.PI / 2 + .3; }
    const hat = mesh(new THREE.SphereGeometry(.42, 16, 10, 0, TAU, 0, Math.PI / 2), M.stone('#ffc24a'), 0, 1.02, 0, g); hat.scale.y = .7;
    mesh(new THREE.CylinderGeometry(.1, .1, .08, 12), M.emis('#fff6a0', 3), 0, 1.15, .36, g).rotation.x = Math.PI / 2; const lamp = glow('#fff6a0', .9, .9); lamp.position.set(0, 1.15, .45); g.add(lamp);
    anim = t => { nose.scale.setScalar(1 + Math.max(0, Math.sin(t * 9)) * .15 * (Math.sin(t * .7) > 0 ? 1 : 0)); body.position.y = .6 + Math.sin(t * 2) * .02; lamp.material.opacity = .7 + Math.sin(t * 5) * .2; };
  }
  if (ev) { const c = { funki: '#ffb03a', glitzer: '#ffb0e8', kiesel: '#6fd0ff', schnuffel: '#fff6a0', wolki: '#bfe8ff', blubb: '#c8a8ff', sternchen: '#ffd23a', drachi: '#ff6a1a', pieks: '#ffb06a', uhu: '#ffb020', hops: '#7ad8ff' }[id] || '#ffffff'; const a = glow(c, 2.4 + ev, .3 + ev * .1); a.position.y = .8; g.add(a); const orb = new THREE.Group(); orb.position.y = .7; g.add(orb); const om = M.emis(c, 3); for (let i = 0; i < ev * 3; i++) { const q = i / (ev * 3) * TAU; mesh(new THREE.SphereGeometry(.05 + ev * .01, 8, 6), om, Math.cos(q) * .85, Math.sin(i * 1.7) * .25, Math.sin(q) * .85, orb); } const ring = mesh(new THREE.TorusGeometry(.75, .03, 6, 32), M.emis(c, 1.5 + ev), 0, .03, 0, g); ring.rotation.x = Math.PI / 2; const an0 = anim; anim = t => { an0(t); orb.rotation.y = t * (1 + ev * .5); ring.material.emissiveIntensity = 1.5 + ev + Math.sin(t * 3) * .8; }; if (ev >= 2) { const cr = new THREE.Group(); const gold = M.metal('#ffd23a', .2); for (let i = 0; i < 5; i++) { const q = i / 5 * TAU; mesh(new THREE.ConeGeometry(.05, .16, 4), gold, Math.cos(q) * .16, 0, Math.sin(q) * .16, cr); } const b = new THREE.Box3().setFromObject(g); cr.position.y = b.max.y + .02; g.add(cr); } g.scale.setScalar(1 + ev * .15); }
  return { g, anim };
}
function fitTo(g, height) {
  const b = new THREE.Box3().setFromObject(g), h = b.max.y - b.min.y || 1, s = height / h, inner = new THREE.Group();
  while (g.children.length) inner.add(g.children[0]); inner.scale.setScalar(s); inner.position.set(-(b.min.x + b.max.x) / 2 * s, -b.min.y * s, -(b.min.z + b.max.z) / 2 * s); g.add(inner); return inner;
}
/* ---------- 3D-Vorschaubilder ---------- */
let SNAP = null;
export function snapshot(kind, arg, size = 192) {
  if (!SNAP) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
    const sc = new THREE.Scene(); sc.environment = envMap(r); sc.add(new THREE.HemisphereLight('#ffe6cc', '#2a1a10', .9)); const k = new THREE.DirectionalLight('#fff2e0', 2.2); k.position.set(3, 5, 6); sc.add(k);
    const rim = new THREE.PointLight('#ff8a3a', 20, 12, 2); rim.position.set(-3, 3, -3); sc.add(rim);
    SNAP = { r, sc, cam: new THREE.PerspectiveCamera(28, 1, .1, 50) };
  }
  const { r, sc, cam } = SNAP; r.setSize(size, size, false);
  const g = new THREE.Group();
  if (kind === 'pet') { const [pid, pev] = String(arg).split(':'); const p = buildPet(pid, +pev || 0); p.anim(0.5); g.add(p.g); }
  else { const gg = buildGolem(arg); gg.root.rotation.y = -.4; g.add(gg.root); }
  g.rotation.y = kind === 'pet' ? -.6 : 0; sc.add(g); g.updateMatrixWorld(true);
  const bx = new THREE.Box3().setFromObject(g), sz = bx.getSize(new THREE.Vector3()), ctr = bx.getCenter(new THREE.Vector3()), half = Math.max(sz.x, sz.y) / 2 * 1.08, d = half / Math.tan(cam.fov / 2 * Math.PI / 180) + sz.z / 2;
  cam.position.set(ctr.x, ctr.y + half * .2, ctr.z + d); cam.lookAt(ctr); r.render(sc, cam);
  const url = r.domElement.toDataURL('image/png'); sc.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  return url;
}

/* ---------- Szene ---------- */
function envMap(renderer) {
  const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(10, 16, 8), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true }));
  const pos = sky.geometry.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 10; const c = new THREE.Color().lerpColors(new THREE.Color('#1a0f08'), new THREE.Color('#ffcf9a'), Math.max(0, y) ** 0.7); col.push(c.r, c.g, c.b); }
  sky.geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); s.add(sky);
  for (const [x, y, z, c] of [[5, 3, 4, '#ffffff'], [-6, 2, -2, '#ff8a3a'], [0, 6, -5, '#8ab0ff']]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); s.add(p); }
  const t = pm.fromScene(s, 0.04).texture; pm.dispose(); return t;
}
export function supported() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }

export function mount(el, cfg, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const cv = renderer.domElement; cv.className = 'g3dc'; el.appendChild(cv);
  cv.addEventListener('webglcontextlost', ev => { ev.preventDefault(); if (!alive) return; destroy(); if (window.__g3lost) setTimeout(() => window.__g3lost('g', el), 400); });
  const bloom = makeBloom(renderer, { alpha: true, strength: .35, threshold: 1.25 });
  const scene = new THREE.Scene(); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(opts.fov || 32, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight('#ffe6cc', '#2a1a10', 0.7));
  const key = new THREE.DirectionalLight("#fff2e0", 2.0); key.position.set(3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 5, bottom: -1, near: 1, far: 20 }); key.shadow.bias = -0.0015; scene.add(key);
  const rim = new THREE.PointLight('#ff7a2a', 30, 12, 2); rim.position.set(-3, 3.5, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight('#6a8aff', 0.6); fill.position.set(-4, 2, 3); scene.add(fill);
  // Sockel
  const base = new THREE.Group(); scene.add(base);
  const plat = mesh(new THREE.CylinderGeometry(2.1, 2.35, 0.36, 10), M.stone('#3a2e26'), 0, -0.18, 0, base); plat.castShadow = false;
  const top = mesh(new THREE.CylinderGeometry(2.05, 2.1, 0.04, 10), M.stone('#4a3c31'), 0, 0.01, 0, base); top.castShadow = false;
  const rimL = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.035, 6, 40), M.emis('#ff8a2a', 2)); rimL.rotation.x = Math.PI / 2; rimL.position.y = -0.02; base.add(rimL);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; mesh(rockGeo(0.35, 0.3 + (i % 3) * 0.12, 0.3, 0.25, 1, i), M.stone('#2e241d'), Math.cos(a) * 2.25, 0.02, Math.sin(a) * 2.25, base); }
  const runeR = new THREE.Group(); runeR.position.y = 0.035; base.add(runeR); const rMat = M.emis('#ffb347', 1.1);
  const rr = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.5, 48), rMat); rr.rotation.x = -Math.PI / 2; runeR.add(rr);
  const rr2 = new THREE.Mesh(new THREE.RingGeometry(1.78, 1.81, 48), rMat); rr2.rotation.x = -Math.PI / 2; runeR.add(rr2);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, gl = new THREE.Mesh(new THREE.BoxGeometry(.16, .012, i % 2 ? .06 : .16), rMat); gl.position.set(Math.cos(a) * 1.64, 0, Math.sin(a) * 1.64); gl.rotation.y = -a + (i % 2 ? 0 : Math.PI / 4); runeR.add(gl); }
  runeR.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  // Funken
  const fn = 40, fgeo = new THREE.BufferGeometry(), fpos = new Float32Array(fn * 3), fsd = [];
  for (let i = 0; i < fn; i++) { fsd.push([Math.random() * TAU, 1.6 + Math.random() * 2, Math.random()]); }
  fgeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3));
  const sparks = new THREE.Points(fgeo, new THREE.PointsMaterial({ color: '#ffb35a', size: 0.07, map: (GLOW = GLOW || glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  sparks.frustumCulled = false; scene.add(sparks);

  const pivot = new THREE.Group(); scene.add(pivot);
  let G = null, key_ = '', t0 = performance.now(), last = t0, rotY = opts.rotY ?? -0.45, vel = 0, drag = null, act = null, actT = 0, hop = 0, shake = 0;
  let look = 0, lookT = 0, lookTo = 0, blinkT = 2, flourishT = 6 + Math.random() * 4, alive = true, visible = true;
  let PET = null, trail = null, fitR = 2, fitTop = 4, fitN = 0, fitZ = 11, czS = 0;
  function build(c) {
    if (G) { pivot.remove(G.root); G.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    if (PET) { pivot.remove(PET.g); PET = null; }
    if (trail) { scene.remove(trail.mesh); trail = null; }
    G = buildGolem(c); pivot.add(G.root);
    const b = new THREE.Box3().setFromObject(G.root); G.root.position.x = -(b.min.x + b.max.x) / 2 * .6; G.root.position.z = -(b.min.z + b.max.z) / 2 * .5;
    if (c.pet) { const p = buildPet(c.pet, c.petEvo || 0); const holder = new THREE.Group(); holder.add(p.g); fitTo(holder, (c.pet === 'kiesel' ? 1.2 : .9) * (1 + (c.petEvo || 0) * .15)); holder.position.set(.75, 0, 2.0); holder.rotation.y = .1; pivot.add(holder); PET = { g: holder, anim: p.anim }; }
    if (G.R.weapon) trail = new Trail(scene, c.eq.waffe && c.eq.waffe.el ? c.eq.waffe.el.c : '#fff2c0');
    const ry = pivot.rotation.y; pivot.rotation.y = 0; pivot.updateMatrixWorld(true); const fb = new THREE.Box3().setFromObject(pivot); pivot.rotation.y = ry;
    fitR = 0; for (const x of [fb.min.x, fb.max.x]) for (const z of [fb.min.z, fb.max.z]) fitR = Math.max(fitR, Math.hypot(x, z)); fitTop = fb.max.y;
  }
  function update(c) { const k = JSON.stringify(c); if (k === key_) return; const first = !key_; key_ = k; build(c); if (!first) { hop = 1; play('flex'); fxBurst(scene, 0, 1.8, 0, c.skin.core, 40, 3.5); } }
  function play(a) { act = a; actT = 0; if (a === 'roar') { shake = 1; fxRing(scene, 0, .06, 0, G ? '#' + G.R.core.material.color.getHexString() : '#ffb347', 2.6, .8); fxBurst(scene, 0, 2.2, .6, '#ffd27a', 40, 4); } if (a === 'flex') fxBurst(scene, 0, 2.4, .5, '#ffffff', 24, 2.5, .7, .08); }
  function size() { const w = el.clientWidth || 300, h = el.clientHeight || 300; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  update(cfg); size();
  const ro = new ResizeObserver(size); ro.observe(el);
  const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; }); io.observe(el);
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, r: rotY, t: performance.now(), moved: false }; vel = 0; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; const nr = drag.r + dx * 0.012; vel = nr - rotY; rotY = nr; });
  const up = () => { if (!drag) return; if (!drag.moved && performance.now() - drag.t < 350) { const a = ['roar', 'swing', 'flex', 'swing'][Math.floor(Math.random() * 4)]; play(a); opts.onTap && opts.onTap(a); } drag = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  const pst = { max: 2 };
  function frame(now) {
    if (!alive) return;
    if (!el.isConnected) { destroy(); return; }
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    perfFrame(now - last, renderer, pst);
    const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    if (!drag) { rotY += vel; vel *= 0.92; if (Math.abs(vel) < 0.0005) rotY += ((opts.rotY ?? -0.45) + (opts.spin ? Math.sin(t * 0.35) * 0.6 : 0) - rotY) * 0.01; }
    pivot.rotation.y = rotY;
    const R = G.R;
    // Atmen + Blick
    const br = Math.sin(t * 2.1);
    const hp0 = hop; R.torso.position.y = 1.32 + br * 0.025 + Math.sin(Math.min(1, hop) * Math.PI) * 0.35; hop = Math.max(0, hop - dt * 2.2); if (hp0 > 0 && hop === 0) { fxRing(scene, 0, .06, 0, '#c8b8a0', 2, .5); fxBurst(scene, 0, .2, 0, '#c8b8a0', 20, 2, .6, .14); }
    R.chest.scale.set(1 + br * 0.012, 1 + br * 0.02, 1 + br * 0.012);
    lookT -= dt; if (lookT <= 0) { lookT = 2 + Math.random() * 3; lookTo = (Math.random() - 0.5) * 0.9; }
    look += (lookTo - look) * 0.05; R.head.rotation.y = look; R.head.rotation.x = Math.sin(t * 0.7) * 0.04;
    blinkT -= dt; R.eyes.scale.y = blinkT < 0.12 ? 0.15 : 1; if (blinkT < 0) blinkT = 2.5 + Math.random() * 3;
    const pulse = 0.85 + Math.sin(t * 3) * 0.15;
    R.core.material.emissiveIntensity = 2.2 * pulse + (act === 'roar' ? 3 * Math.max(0, 1 - actT) : 0); R.coreGlow.material.opacity = 0.55 + 0.3 * pulse; R.coreLight.intensity = 2.5 * pulse + (act === 'roar' ? 8 * Math.max(0, 1 - actT) : 0);
    // Arme: Grundhaltung
    const [L, Ar] = R.arms;
    let lz = 0.12 + Math.sin(t * 1.3) * 0.04, rz = -0.12 - Math.sin(t * 1.3 + 1) * 0.04, rx = -0.35, lx = -0.15, rfx = -0.5, lfx = -0.4;
    flourishT -= dt; if (flourishT < 0 && !act) { play('swing'); flourishT = 7 + Math.random() * 6; }
    if (act) {
      actT += dt; const p = actT;
      if (act === 'swing') { const k = p < 0.35 ? p / 0.35 : p < 0.55 ? 1 - (p - 0.35) / 0.2 * 1.6 : -0.6 + (p - 0.55) / 0.45 * 0.6; rx = -0.35 - k * 1.9; rfx = -0.5 - Math.max(0, k) * 0.6; if (p > 1) act = null; }
      else if (act === 'roar') { const k = Math.sin(Math.min(1, p / 1.2) * Math.PI); lz += k * 1.9; rz -= k * 1.9; lx = rx = -0.3 - k * 0.6; R.head.rotation.x = -k * 0.45; if (p > 1.2) act = null; }
      else if (act === 'flex') { const k = Math.sin(Math.min(1, p / 1) * Math.PI); lz += k * 1.4; rz -= k * 1.4; lfx = rfx = -0.5 - k * 1.6; if (p > 1) act = null; }
    }
    L.sh.rotation.set(lx, 0, lz); Ar.sh.rotation.set(rx, 0, rz); L.fore.rotation.x = lfx; Ar.fore.rotation.x = rfx;
    for (const [i, leg] of R.legs.entries()) leg.rotation.x = Math.sin(t * 2.1 + i) * 0.015;
    if (R.ring) { R.ring.material.opacity = 0.35 + Math.sin(t * 2.4) * 0.2; R.ring.rotation.z = t * 0.3; }
    { const ro = G.root.getObjectByName('runenOrb'); if (ro) { ro.rotation.y = t * .8; ro.position.y = 1.0 + Math.sin(t * 1.6) * .08; } }
    { const r2 = G.root.getObjectByName('runenOrb2'); if (r2) r2.rotation.y = -t * 1.3; G.root.traverse(o => { if (o.name === 'flame') o.scale.set(1, .85 + Math.sin(t * 14 + o.position.x) * .18, 1); }); }
    { const ob = G.root.getObjectByName('evoOrb'); if (ob) ob.children.forEach((m, i) => { const a = t * .9 + i * TAU / 5; m.position.set(Math.cos(a) * 1.9, 3.4 + Math.sin(t * 1.7 + i) * .25, Math.sin(a) * 1.9); m.rotation.set(t, t * 2, 0); }); }
    if (R.runes) R.runes.children.forEach((m, i) => { const a = t * 1.2 + i * TAU / 3; m.position.set(Math.cos(a) * 1.5, 1.8 + Math.sin(t * 2 + i) * 0.4, Math.sin(a) * 1.5); m.rotation.y = t * 3; });
    { const ra = G.root.getObjectByName('rarAura'); if (ra) { ra.rotation.z = t * .4; ra.material.opacity = .3 + Math.sin(t * 2) * .15; } if (R.wGlow) R.wGlow.material.opacity = .5 + Math.sin(t * 3.3) * .2; }
    if (R.weapon) { const f = R.weapon.getObjectByName('flail'); if (f) f.position.x = 0.25 + Math.sin(t * 3) * 0.08; }
    // Element-Partikel um die Waffe
    if (R.elem) {
      const e = R.elem, p = e.pts.geometry.attributes.position, wp = new THREE.Vector3(); R.weapon.getWorldPosition(wp); pivot.worldToLocal(wp);
      for (let i = 0; i < e.n; i++) {
        const s = e.seed[i], ph = (t * (0.5 + s * 0.6) + s) % 1, a = s * TAU * 3 + t * (e.kind === 'luft' ? 4 : 1.2);
        const rr = e.kind === 'luft' ? 0.35 + ph * 0.4 : 0.15 + s * 0.35, yy = e.kind === 'wasser' ? -ph * 0.8 : e.kind === 'erde' ? ph * 0.3 : ph * 1.6;
        const jit = e.kind === 'blitz' ? (Math.random() - 0.5) * 0.3 : 0;
        p.setXYZ(i, wp.x + Math.cos(a) * rr + jit, wp.y + 0.6 + yy + jit, wp.z + Math.sin(a) * rr);
      }
      p.needsUpdate = true; e.pts.material.opacity = e.kind === 'blitz' ? 0.5 + Math.random() * 0.5 : 0.9;
    }
    if (PET) PET.anim(t);
    if (trail && R.weapon) { const [a, b] = weaponEnds(R.weapon); trail.push(a, b, act === 'swing' ? 1 : .0); }
    fxTick(dt);
    // Funken vom Sockel
    for (let i = 0; i < fn; i++) { const s = fsd[i], ph = (t * 0.25 + s[2]) % 1; fpos[i * 3] = Math.cos(s[0] + t * 0.2) * s[1]; fpos[i * 3 + 1] = ph * 4; fpos[i * 3 + 2] = Math.sin(s[0] + t * 0.2) * s[1]; }
    fgeo.attributes.position.needsUpdate = true; sparks.material.opacity = 0.8;
    rimL.material.emissiveIntensity = 1.6 + Math.sin(t * 2) * 0.5; runeR.rotation.y = t * .15; rMat.emissiveIntensity = .8 + Math.sin(t * 1.3) * .3; if (G && G.R.core) rMat.emissive.copy(G.R.core.material.color);
    // Kamera
    shake = Math.max(0, shake - dt * 1.5);
    const asp = cam.aspect || 1, tn = Math.tan(cam.fov / 2 * Math.PI / 180), ff = typeof opts.fitFrac === 'function' ? opts.fitFrac() : (opts.fitFrac || .92);
    if (!(fitN++ % 6)) { const bx = new THREE.Box3().setFromObject(pivot), ly = opts.lookY || 1.85, kx = tn * asp * Math.max(.3, ff) * .94, ky = tn * .92; let need = 0;
      for (const x of [bx.min.x, bx.max.x]) for (const y of [bx.min.y, bx.max.y]) for (const z of [bx.min.z, bx.max.z]) need = Math.max(need, Math.abs(x) / kx + z, Math.abs(y - ly) / ky + z);
      fitZ = Math.max(opts.camZ ? opts.camZ * .8 : 7, need); if (!czS) czS = fitZ; }
    czS += (fitZ - czS) * Math.min(1, dt * 3); const cz = czS, cy = opts.camY || 2.6;
    cam.position.set((Math.random() - 0.5) * shake * 0.08, cy + (Math.random() - 0.5) * shake * 0.08, cz); cam.lookAt(0, opts.lookY || 1.85, 0);
    bloom.render(scene, cam);
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); io.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return { update, play, destroy, el };
}

export { THREE, buildPet, fitTo, fxRing, fxBurst, fxTick, Trail, weaponEnds, buildGolem, buildWeapon, buildShield, buildHelm, rockGeo, M, mesh, glow, envMap, glowTex };

/* ---------- Einzelnes Teil in 3D (Schmiede-Aufdecken, Item-Ansicht) ---------- */
function buildItemModel(it) {
  const g = new THREE.Group();
  if (it.slot === 'waffe') { const w = buildWeapon(it); w.position.y = -0.8; g.add(w); if (it.bp === 'dolche') { const w2 = buildWeapon(it); w2.position.set(0.35, -0.8, 0); w2.rotation.z = -0.3; g.add(w2); } }
  else if (it.slot === 'schild') { const s = buildShield(it); s.rotation.y = -Math.PI / 2; g.add(s); }
  else if (it.slot === 'helm') { const h = buildHelm(it); h.position.y = -0.3; g.add(h); }
  else if (it.slot === 'ruestung') {
    const mat = M.metal(it.c, 0.3); const p = mesh(new THREE.CylinderGeometry(0.7, 0.6, 1.0, 16, 1, true, -1.2, 2.4), mat, 0, 0, -0.25, g); p.material = mat.clone(); p.material.side = THREE.DoubleSide;
    for (const s of [-1, 1]) { const pd = mesh(new THREE.SphereGeometry(0.36, 12, 8, 0, TAU, 0, Math.PI / 2), mat, s * 0.65, 0.42, -0.2, g); pd.scale.set(1, 0.6, 1); }
    mesh(new THREE.OctahedronGeometry(0.12), M.emis(it.gem, 2), 0, 0.05, 0.47, g);
  } else if (it.slot === 'beine') {
    const mat = it.bp === 'lederbeine' ? M.leather('#7a4a24') : M.metal(it.c, 0.32);
    mesh(new THREE.BoxGeometry(1.0, 0.18, 0.5), M.metal(it.d || it.c, 0.4), 0, 0.55, 0, g);
    for (const s of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.24, 0.2, 1.0, 10), mat, s * 0.26, -0.05, 0, g); mesh(new THREE.SphereGeometry(0.13, 10, 6), M.metal(it.c, 0.25), s * 0.26, 0.05, 0.2, g); }
    mesh(new THREE.OctahedronGeometry(0.08), M.emis(it.gem, 2), 0, 0.55, 0.27, g);
  } else {
    const ch = mesh(new THREE.TorusGeometry(0.55, 0.035, 6, 24), M.metal(it.c, 0.2), 0, 0.25, 0, g); ch.rotation.x = 0.5;
    mesh(new THREE.OctahedronGeometry(0.24), M.emis(it.gem, 2.4), 0, -0.4, 0.2, g);
    mesh(new THREE.TorusGeometry(0.26, 0.05, 6, 16), M.metal(it.c, 0.25), 0, -0.4, 0.2, g);
  }
  return g;
}
export function mountItem(el, it, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const cv = renderer.domElement; cv.className = 'i3dc'; el.appendChild(cv);
  const scene = new THREE.Scene(); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 30); cam.position.set(0, 0.3, 5.2); cam.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight('#fff2e0', '#201410', 0.8));
  const k = new THREE.DirectionalLight('#ffffff', 2.2); k.position.set(2, 3, 4); scene.add(k);
  const rl = new THREE.PointLight(it.gem, 25, 8, 2); rl.position.set(-2, 1, -1.5); scene.add(rl);
  const rl2 = new THREE.PointLight(it.gem, 12, 8, 2); rl2.position.set(2, -1, 2); scene.add(rl2);
  const m = buildItemModel(it); const b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3()), s = 2.2 / Math.max(sz.x, sz.y, sz.z);
  const piv = new THREE.Group(); scene.add(piv); m.scale.setScalar(s); const c = b.getCenter(new THREE.Vector3()); m.position.set(-c.x * s, -c.y * s, -c.z * s); piv.add(m);
  const halo = glow(it.gem, 3.4, 0.35); halo.position.z = -1; scene.add(halo);
  const n = 50, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), sd = []; for (let i = 0; i < n; i++) sd.push([Math.random() * TAU, 0.9 + Math.random() * 0.8, Math.random()]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: it.el ? it.el.c : it.gem, size: 0.08, map: (GLOW = GLOW || glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(pts);
  let alive = true, rot = 0, vel = 0.012, drag = null; const t0 = performance.now();
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, r: rot }; cv.setPointerCapture(e.pointerId); e.stopPropagation(); });
  cv.addEventListener('pointermove', e => { if (drag) { const nr = drag.r + (e.clientX - drag.x) * 0.015; vel = nr - rot; rot = nr; } });
  cv.addEventListener('pointerup', () => { drag = null; });
  function size() { const w = el.clientWidth || 200, h = el.clientHeight || 200; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  let bloomP = null;
  function frame(now) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; } requestAnimationFrame(frame);
    const t = (now - t0) / 1000; if (!drag) { rot += vel; vel += (0.012 - vel) * 0.02; }
    const intro = Math.min(1, t / 0.6); piv.scale.setScalar(0.3 + 0.7 * (1 - Math.pow(1 - intro, 3))); piv.rotation.set(Math.sin(t * 0.9) * 0.15, rot + (1 - intro) * 4, 0); piv.position.y = Math.sin(t * 1.6) * 0.06;
    for (let i = 0; i < n; i++) { const p = sd[i], ph = (t * 0.3 + p[2]) % 1; pos[i * 3] = Math.cos(p[0] + t * 0.6) * p[1]; pos[i * 3 + 1] = -1.2 + ph * 2.6; pos[i * 3 + 2] = Math.sin(p[0] + t * 0.6) * p[1]; }
    geo.attributes.position.needsUpdate = true; halo.material.opacity = 0.28 + Math.sin(t * 2) * 0.1;
    (bloomP || (bloomP = makeBloom(renderer, { alpha: true, strength: .4, threshold: 1.2 }))).render(scene, cam);
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return { destroy };
}

/* ---------- 3D-Kiste ---------- */
export function mountChest(el, c) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true;
  const cv = renderer.domElement; cv.className = 'c3dc'; el.appendChild(cv);
  const scene = new THREE.Scene(); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 40); cam.position.set(0, 2.4, 6.4); cam.lookAt(0, .7, 0);
  scene.add(new THREE.HemisphereLight('#fff0dc', '#1a120c', .8)); const k = new THREE.DirectionalLight('#ffffff', 2); k.position.set(2, 5, 4); k.castShadow = true; scene.add(k);
  const inL = new THREE.PointLight(c.glow, 0, 6, 2); inL.position.set(0, 1.2, 0); scene.add(inL);
  const root = new THREE.Group(); scene.add(root);
  const wood = M.stone(c.b), dark = M.stone(c.d), band = M.metal(c.band, .25), lt = M.stone(c.l);
  const base = new THREE.Group(); root.add(base);
  mesh(new THREE.BoxGeometry(2.2, 1.1, 1.4), wood, 0, .55, 0, base);
  for (let i = 0; i < 3; i++) mesh(new THREE.BoxGeometry(2.24, .05, 1.44), dark, 0, .2 + i * .35, 0, base);
  for (const x of [-1.05, 1.05]) mesh(new THREE.BoxGeometry(.14, 1.14, 1.46), band, x, .55, 0, base);
  for (const x of [-.55, .55]) mesh(new THREE.BoxGeometry(.12, 1.14, 1.46), band, x, .55, 0, base);
  const inner = mesh(new THREE.BoxGeometry(2, .1, 1.2), M.emis(c.glow, 0), 0, 1.06, 0, base);
  const lidP = new THREE.Group(); lidP.position.set(0, 1.1, -.7); root.add(lidP);
  const lid = new THREE.Group(); lid.position.set(0, 0, .7); lidP.add(lid);
  const lc = mesh(new THREE.CylinderGeometry(.7, .7, 2.2, 18, 1, false, 0, Math.PI), wood, 0, 0, 0, lid); lc.rotation.z = Math.PI / 2; lc.scale.x = .55;
  mesh(new THREE.BoxGeometry(2.2, .06, 1.4), dark, 0, .01, 0, lid);
  for (const x of [-1.05, -.55, .55, 1.05]) { const b = mesh(new THREE.TorusGeometry(.7, .06, 6, 18, Math.PI), band, x, 0, 0, lid); b.rotation.y = Math.PI / 2; b.scale.y = .55; }
  const lock = mesh(new THREE.BoxGeometry(.36, .42, .14), M.metal('#ffd23a', .2), 0, .02, .75, lid); mesh(new THREE.SphereGeometry(.07, 8, 6), M.emis(c.glow, 2), 0, .05, .83, lid);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(.9, .2, 5, 20, 1, true), new THREE.MeshBasicMaterial({ color: c.glow, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })); beam.position.y = 3.3; scene.add(beam);
  const halo = glow(c.glow, 5, 0); halo.position.set(0, 1.2, -.5); scene.add(halo);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .4, depthWrite: false })); sh.rotation.x = -Math.PI / 2; scene.add(sh);
  let alive = true, taps = 0, shake = 0, openT = -1, last = performance.now(); const t0 = last;
  function size() { const w = el.clientWidth || 260, h = el.clientHeight || 220; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  function frame(now) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; } requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    shake = Math.max(0, shake - dt * 3);
    root.position.set((Math.random() - .5) * shake * .25, Math.abs(Math.sin(t * 2)) * .04 * (openT < 0 ? 1 : 0), 0);
    root.rotation.set(0, -.35 + Math.sin(t * .8) * .08 + (Math.random() - .5) * shake * .15, (Math.random() - .5) * shake * .12);
    const crack = Math.min(.12, taps * .035);
    if (openT >= 0) { const p = Math.min(1, (t - openT) / .55); lidP.rotation.x = -crack - (1.9 - crack) * (1 - Math.pow(1 - p, 3)); inL.intensity = 30 * p + Math.sin(t * 8) * 3; inner.material.emissiveIntensity = 3 * p; beam.material.opacity = .35 * p * (.8 + Math.sin(t * 5) * .2); halo.material.opacity = .6 * p; beam.rotation.y = t; }
    else { lidP.rotation.x = -crack * (1 + Math.sin(t * 30) * .3 * (shake > 0 ? 1 : 0)); inL.intensity = taps * 6; inner.material.emissiveIntensity = taps * .6; }
    fxTick(dt); renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return {
    hit(n) { taps = n; shake = .6 + n * .25; fxBurst(scene, 0, 1.1, .6, '#ffd27a', 10 + n * 6, 2.5, .5, .1); },
    open() { openT = (performance.now() - t0) / 1000; shake = 1.2; setTimeout(() => { fxBurst(scene, 0, 1.3, 0, c.glow, 70, 5, 1.2, .16); fxRing(scene, 0, .05, 0, c.glow, 4, .8); }, 120); },
    destroy
  };
}

/* ---------- Bloom (Leuchten) ---------- */

// Automatische Grafik-Anpassung
export const PERF = { lvl: (() => { try { return Math.min(2, +(localStorage.getItem('gm-perf') || 0)); } catch (e) { return 0; } })(), v: 0, n: 0, acc: 0, slow: 0 };
export function perfFrame(ms, renderer, st) {
  if (ms > 0 && ms < 400 && !document.hidden) { PERF.acc += ms; PERF.n++; if (PERF.acc > 2500) { const fps = PERF.n * 1000 / PERF.acc; PERF.acc = 0; PERF.n = 0; if (fps < 42 && PERF.lvl < 2) { if (++PERF.slow >= 2) { PERF.slow = 0; PERF.lvl++; PERF.v++; try { localStorage.setItem('gm-perf', PERF.lvl); } catch (e) { } } } else PERF.slow = 0; } }
  if (st.v !== PERF.v) { st.v = PERF.v; const dpr = window.devicePixelRatio || 1; renderer.setPixelRatio(Math.min(dpr, [st.max || 2, 1.3, 1][PERF.lvl])); if (st.onLvl) st.onLvl(PERF.lvl); }
}
export function makeBloom(renderer, opt = {}) {
  const vs = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), qs = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; qs.add(quad);
  const bright = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, th: { value: opt.threshold ?? .9 } }, vertexShader: vs, toneMapped: false, depthTest: false,
    fragmentShader: 'uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec4 c=texture2D(t,vUv);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c.rgb*smoothstep(th,th+.5,l),1.);}' });
  const blur = new THREE.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: vs, toneMapped: false, depthTest: false,
    fragmentShader: 'uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.384).rgb+texture2D(t,vUv-d*1.384).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}' });
  const comp = new THREE.ShaderMaterial({ uniforms: { s: { value: null }, b: { value: null }, b2: { value: null }, k: { value: opt.strength ?? .75 }, vg: { value: opt.vignette ?? 0 }, sat: { value: opt.sat ?? 1.08 } }, vertexShader: vs, depthTest: false, transparent: !!opt.alpha,
    fragmentShader: 'uniform sampler2D s,b,b2;uniform float k,vg,sat;varying vec2 vUv;void main(){vec4 c=texture2D(s,vUv);float L=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(L),c.rgb,sat);c.rgb*=mix(1.,smoothstep(.85,.3,length(vUv-.5)),vg);vec3 bl=(texture2D(b,vUv).rgb+texture2D(b2,vUv).rgb*.8)*k;float a=clamp(c.a+max(bl.r,max(bl.g,bl.b))*.6,0.,1.);gl_FragColor=vec4(c.rgb+bl,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' });
  if (opt.alpha) comp.blending = THREE.NoBlending;
  let W = 0, H = 0, rtS, rA, rB, qA, qB; const v2 = new THREE.Vector2();
  const mk = (w, h, ms) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: ms || 0 });
  function ensure() { renderer.getDrawingBufferSize(v2); const w = Math.max(2, v2.x | 0), h = Math.max(2, v2.y | 0); if (w === W && h === H) return; W = w; H = h; [rtS, rA, rB, qA, qB].forEach(r => r && r.dispose());
    rtS = mk(w, h, 2); rA = mk(w >> 1, h >> 1); rB = mk(w >> 1, h >> 1); qA = mk(w >> 2, h >> 2); qB = mk(w >> 2, h >> 2); }
  function pass(mat, out) { quad.material = mat; renderer.setRenderTarget(out); renderer.render(qs, ortho); }
  function blurTo(src, a, b, w, h) { blur.uniforms.t.value = src.texture; blur.uniforms.d.value.set(1 / w, 0); pass(blur, b); blur.uniforms.t.value = b.texture; blur.uniforms.d.value.set(0, 1 / h); pass(blur, a); }
  return {
    render(scene, cam) {
      if (PERF.lvl >= 1) { renderer.setRenderTarget(null); renderer.render(scene, cam); return; }
      ensure(); const ac = renderer.autoClear; renderer.autoClear = true;
      renderer.setRenderTarget(rtS); renderer.clear(); renderer.render(scene, cam);
      bright.uniforms.t.value = rtS.texture; pass(bright, rA); blurTo(rA, rA, rB, W >> 1, H >> 1);
      blur.uniforms.t.value = rA.texture; blur.uniforms.d.value.set(0, 0); pass(blur, qA); blurTo(qA, qA, qB, W >> 2, H >> 2); blurTo(qA, qA, qB, W >> 2, H >> 2);
      comp.uniforms.s.value = rtS.texture; comp.uniforms.b.value = rA.texture; comp.uniforms.b2.value = qA.texture; renderer.setRenderTarget(null); if (opt.alpha) renderer.clear(); pass(comp, null); renderer.autoClear = ac;
    },
    set strength(v) { comp.uniforms.k.value = v; }
  };
}

/* ---------- 3D-Mine ---------- */
export function mountMine(el, cfg) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const bloomM = makeBloom(renderer, { strength: .7, threshold: .95, vignette: .35 });
  const cv = renderer.domElement; cv.className = 'm3dc'; el.prepend(cv);
  cv.addEventListener('webglcontextlost', ev => { ev.preventDefault(); if (!alive) return; destroy(); if (window.__g3lost) setTimeout(() => window.__g3lost('m', el), 400); });
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#120c08'); scene.fog = new THREE.Fog('#120c08', 9, 22); scene.environment = envMap(renderer);
  const cam = new THREE.PerspectiveCamera(34, 2, .1, 50); cam.position.set(0, 2.5, 6.6); cam.lookAt(0, 1.25, -.4);
  scene.add(new THREE.HemisphereLight('#ffd8b0', '#1a0f08', .75));
  const key = new THREE.DirectionalLight('#ffe8c8', 1.3); key.position.set(-3, 8, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -9, right: 9, top: 6, bottom: -2 }); scene.add(key);
  const g = new THREE.Group(); scene.add(g); const anim = [];
  // Boden, Wände, Stützbalken
  const floor = mesh(new THREE.PlaneGeometry(40, 16), M.stone('#3a2a1e'), 0, 0, 0, g); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
  for (let i = 0; i < 26; i++) { const x = -13 + i, h = 3 + Math.random() * 3; const r = mesh(rockGeo(1.4, h, 1.3, .3, 2, i), M.stone(['#3a2a20', '#2e221a', '#44322a'][i % 3]), x, h / 2 - .2, -2.6 + Math.random() * .5, g); r.castShadow = false; }
  for (let i = 0; i < 22; i++) { const x = -12 + i * 1.15; mesh(rockGeo(1.3, .8, 3.5, .3, 2, 50 + i), M.stone('#2a1e16'), x, 5.6, -.6, g).castShadow = false; }
  for (const x of [-5.5, 0, 5.5]) { const w = M.leather('#6b4426'); mesh(new THREE.BoxGeometry(.25, 5, .25), w, x - 1.6, 2.5, -1.7, g); mesh(new THREE.BoxGeometry(.25, 5, .25), w, x + 1.6, 2.5, -1.7, g); mesh(new THREE.BoxGeometry(3.6, .3, .3), w, x, 5, -1.7, g); }
  // Erzadern in der Wand
  const veins = new THREE.Group(); g.add(veins);
  function buildVeins(cols) { while (veins.children.length) veins.remove(veins.children[0]); cols.forEach((c, i) => { for (let k = 0; k < 3; k++) { const cl = new THREE.Group(); cl.position.set(-4.6 + ((i * 3 + k) * 2.37) % 9.2, 1.1 + ((i + k * 2) % 4) * .6, -1.85); veins.add(cl); for (let q = 0; q < 3; q++) { const cr = mesh(new THREE.OctahedronGeometry(.16 + Math.random() * .1, 0), M.emis(c, .35), (Math.random() - .5) * .4, (Math.random() - .5) * .3, Math.random() * .1, cl); cr.material.metalness = .5; cr.rotation.set(Math.random() * 3, Math.random() * 3, 0); } } }); }
  // Schienen + Lore
  for (const z of [1.15, 1.75]) mesh(new THREE.BoxGeometry(30, .07, .08), M.metal('#8a7a6a', .4), 0, .1, z, g);
  for (let i = 0; i < 30; i++) mesh(new THREE.BoxGeometry(.2, .06, .9), M.leather('#4a3020'), -14.5 + i, .04, 1.45, g);
  const cart = new THREE.Group(); cart.position.set(5, .15, 1.45); g.add(cart);
  mesh(new THREE.BoxGeometry(1.3, .65, .9), M.metal('#5a4636', .6), 0, .45, 0, cart); mesh(new THREE.BoxGeometry(1.36, .08, .96), M.metal('#8a7a6a', .3), 0, .8, 0, cart);
  const wheels = []; for (const x of [-.4, .4]) for (const z of [-.42, .42]) { const wh = mesh(new THREE.CylinderGeometry(.16, .16, .08, 12), M.metal('#222', .5), x, .12, z, cart); wh.rotation.x = Math.PI / 2; wheels.push(wh); }
  const load = new THREE.Group(); load.position.y = .8; cart.add(load);
  // Laternen
  const lamps = []; for (const x of [-4.4, -.2, 4.2]) { const lp = new THREE.Group(); lp.position.set(x, 3.3, -1.2); g.add(lp); mesh(new THREE.BoxGeometry(.25, .35, .25), M.metal('#3a2a1a', .5), 0, 0, 0, lp); const gl = glow('#ffc26a', 1.6, .9); lp.add(gl); const L = new THREE.PointLight('#ffb35a', 9, 7, 2); L.position.y = -.2; lp.add(L); lamps.push([L, gl, x]); }
  const envMats = []; g.traverse(o => { if (o.isMesh && o.material && o.material.color) envMats.push([o.material, o.material.color.clone()]); });
  // Minen-Deko je nach Mine
  const acc = new THREE.Group(); g.add(acc); let accAnim = [];
  function buildAcc(th) {
    while (acc.children.length) acc.remove(acc.children[0]); accAnim = [];
    const id = th ? th.id : 'alt', R = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
    const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sc = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.setScalar(sc); acc.add(m); return m; };
    if (id === 'alt') {
      const wood = M.leather('#7a5030'), gold = M.emis('#ffc23a', .9);
      for (const [x, z, r] of [[-4.7, .2, .2], [4.75, .35, -.25]]) { const c = add(new THREE.BoxGeometry(.7, .55, .6), wood, x, .28, z, 0, r); add(new THREE.BoxGeometry(.72, .06, .62), M.metal('#6a5a4a', .4), x, .5, z, 0, r); }
      for (let k = 0; k < 6; k++) add(new THREE.DodecahedronGeometry(.09 + R(k) * .06), gold, -3.9 + R(k + 9) * 7.8, .07, .55 + R(k + 3) * .4, R(k) * 3, R(k + 1) * 3);
      add(new THREE.CylinderGeometry(.2, .16, .4, 10), M.metal('#5a6470', .5), 3.95, .2, .5);
    } else if (id === 'frost') {
      const ice = M.emis('#bfeaff', .45), snow = M.stone('#e8f4ff');
      for (let k = 0; k < 14; k++) { const h = .25 + R(k) * .5; add(new THREE.ConeGeometry(.05 + R(k + 2) * .05, h, 6), ice, -4.6 + k * .7 + R(k + 5) * .3, 3.45 - h / 2, -1.25 + R(k + 7) * .3, Math.PI); }
      for (let k = 0; k < 5; k++) { const m = add(new THREE.SphereGeometry(.5, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), snow, -4.2 + k * 2.1 + R(k) * .4, -.02, .55 + R(k + 4) * .3); m.scale.set(1.3, .18, .7); }
      for (let k = 0; k < 4; k++) add(new THREE.OctahedronGeometry(.18 + R(k) * .1), ice, (k < 2 ? -4.4 : 4.4) + R(k + 2) * .3, .2, .3 + k * .1, 0, R(k) * 3, .3).scale.y = 2;
    } else if (id === 'vulkan') {
      const lava = M.emis('#ff5a1a', 2.2), dark = M.stone('#1a0c08');
      for (let k = 0; k < 6; k++) { const l = add(new THREE.BoxGeometry(.9 + R(k) * .8, .02, .07), lava, -4 + k * 1.6 + R(k + 3) * .4, .015, .4 + R(k + 6) * .6, 0, R(k) * 1.5 - .75); }
      for (const x of [-4.5, 4.5]) { add(new THREE.ConeGeometry(.45, .7, 8), dark, x, .35, .3); add(new THREE.SphereGeometry(.13, 8, 6), lava, x, .7, .3); }
      const emb = []; for (let k = 0; k < 10; k++) { const e = add(new THREE.SphereGeometry(.03, 5, 4), lava, -4 + R(k) * 8, R(k + 1) * 3, .2 + R(k + 2)); emb.push([e, R(k + 3)]); }
      accAnim.push(t => emb.forEach(([e, p]) => { const y = ((t * .35 + p * 3) % 3); e.position.y = y; e.scale.setScalar(1 - y / 3.2); }));
    } else if (id === 'kristall') {
      const cs = [M.emis('#d78aff', 1.4), M.emis('#8ad8ff', 1.2), M.emis('#ff8ad0', 1.2)];
      for (let k = 0; k < 7; k++) { const cl = new THREE.Group(); cl.position.set(k < 4 ? -4.6 + R(k) * .6 : 3.9 + R(k) * .6, 0, .1 + R(k + 2) * .8); acc.add(cl); for (let j = 0; j < 3; j++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(.12 + R(k * 3 + j) * .12), cs[(k + j) % 3]); m.scale.y = 2.6; m.position.set((j - 1) * .12, .2, R(j + k) * .1); m.rotation.z = (j - 1) * .35; cl.add(m); } }
      for (let k = 0; k < 5; k++) add(new THREE.OctahedronGeometry(.1), cs[k % 3], -3 + k * 1.5, 2.6 + R(k) * .5, -1.7, 0, 0, .4).scale.y = 2.2;
    } else if (id === 'stern') {
      const st = M.emis('#fff4c0', 2.4), met = M.stone('#2a2440');
      const stars = []; for (let k = 0; k < 16; k++) { const e = add(new THREE.OctahedronGeometry(.035 + R(k) * .03), st, -4.6 + R(k + 1) * 9.2, .6 + R(k + 2) * 2.6, -1.4 + R(k + 3) * 2); stars.push([e, R(k + 4) * 6]); }
      accAnim.push(t => stars.forEach(([e, p]) => { e.scale.setScalar(.6 + Math.abs(Math.sin(t * 1.8 + p)) * .9); e.rotation.y = t + p; }));
      for (const x of [-4.4, 4.4]) { add(new THREE.DodecahedronGeometry(.42), met, x, .3, .35, .3, .5); add(new THREE.SphereGeometry(.08, 6, 6), M.emis('#8a9aff', 2), x + .25, .5, .6); }
    }
    acc.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  }
  anim.push(t => { for (const f of accAnim) f(t); });
  let todN = 0;
  anim.push(t => lamps.forEach(([L, gl, x]) => { const k = .85 + Math.sin(t * 13 + x) * .08 + Math.sin(t * 5.1 + x) * .07; L.intensity = 9 * k * (1 + todN * .35); gl.scale.setScalar(1.6 * k * (1 + todN * .2)); }));
  // Miner
  const miners = new THREE.Group(); g.add(miners); let mlist = [], clock_t = 0; const pstM = { max: 1.75 };
  function buildMiner(i) {
    const th = cfg.th || null, tint = th ? new THREE.Color(th.rock) : null;
    const m = new THREE.Group(); const skinC = ['#f0c9a0', '#d9a77a', '#f5d6b8', '#b98a62'][i % 4], skin = M.stone(skinC);
    const sc = new THREE.Color(['#4b6fa8', '#a84b4b', '#4ba86a', '#a88a4b', '#7a4ba8', '#3a8a8a'][i % 6]); if (tint) sc.lerp(tint, .35);
    const shirt = M.stone('#' + sc.getHexString()), pants = M.stone('#3b3b52'), boot = M.leather('#3a2414');
    const body = new THREE.Group(); m.add(body);
    mesh(new THREE.CylinderGeometry(.22, .26, .55, 12), shirt, 0, .62, 0, body);
    for (const sx of [-1, 1]) { mesh(new THREE.BoxGeometry(.05, .5, .03), M.leather('#5a3a20'), sx * .11, .66, -.22, body); }
    mesh(new THREE.TorusGeometry(.245, .035, 6, 16), M.leather('#5a3a20'), 0, .42, 0, body).rotation.x = Math.PI / 2;
    const legs = []; for (const sx of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(sx * .11, .38, 0); body.add(lg); mesh(new THREE.CylinderGeometry(.08, .08, .34, 8), pants, 0, -.15, 0, lg); mesh(new THREE.BoxGeometry(.14, .08, .2), boot, 0, -.34, -.03, lg); legs.push(lg); }
    const head = new THREE.Group(); head.position.set(0, 1.08, 0); body.add(head);
    mesh(new THREE.SphereGeometry(.2, 14, 12), skin, 0, 0, 0, head);
    for (const sx of [-1, 1]) mesh(new THREE.SphereGeometry(.028, 6, 6), M.stone('#1a1208'), sx * .07, .02, -.18, head);
    mesh(new THREE.SphereGeometry(.035, 6, 6), M.stone(skinC), 0, -.03, -.2, head);
    const hc = th && th.helm ? th.helm : '#ffcc33';
    mesh(new THREE.SphereGeometry(.22, 14, 8, 0, TAU, 0, Math.PI / 2), M.metal(hc, .35), 0, .05, 0, head);
    mesh(new THREE.CylinderGeometry(.27, .27, .025, 16), M.metal(hc, .35), 0, .05, 0, head);
    mesh(new THREE.SphereGeometry(.05, 8, 8), M.emis('#fff8b0', 3), 0, .12, -.2, head);
    const hl = glow('#fff2b0', .22, .45); hl.position.set(0, .12, -.25); head.add(hl);
    if (i % 3 !== 1) mesh(new THREE.SphereGeometry(.12, 10, 8), M.stone(['#8a5a3a', '#c8b8a0', '#3a2414'][i % 3]), 0, -.12, -.12, head).scale.set(1.2, .8, .6);
    if (i % 2) { mesh(new THREE.BoxGeometry(.3, .32, .14), M.leather('#6b4426'), 0, .68, .24, body); mesh(new THREE.SphereGeometry(.07, 8, 8), M.emis(['#ffd23a', '#7ae0ff', '#ff6a3a'][i % 3], 1.5), .1, .85, .3, body); }
    const arm = new THREE.Group(); arm.position.set(.25, .8, 0); body.add(arm); mesh(new THREE.CylinderGeometry(.06, .06, .4, 8), shirt, 0, -.15, -.1, arm); mesh(new THREE.SphereGeometry(.06, 8, 8), skin, 0, -.34, -.12, arm);
    const arm2 = new THREE.Group(); arm2.position.set(-.25, .8, 0); body.add(arm2); mesh(new THREE.CylinderGeometry(.06, .06, .4, 8), shirt, 0, -.17, 0, arm2); mesh(new THREE.SphereGeometry(.06, 8, 8), skin, 0, -.36, 0, arm2);
    const pk = new THREE.Group(); pk.position.set(0, -.3, -.15); arm.add(pk); mesh(new THREE.CylinderGeometry(.03, .03, .6, 6), M.leather('#6b4426'), 0, .2, 0, pk); const hd = mesh(new THREE.TorusGeometry(.2, .035, 5, 10, Math.PI), M.metal(cfg.pickC || '#9aa7b4', .3), 0, .48, 0, pk); hd.rotation.z = Math.PI / 2;
    m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    m.position.set(-4.1 + i * 1.12, 0, -.8); m.rotation.y = Math.PI; m.scale.setScalar(1.35); m.userData = { arm, arm2, head, body, legs, hl, ph: Math.random() * TAU, sp: .9 + Math.random() * .25, ch: -9 };
    return m;
  }
  function buildMiners(n) { while (miners.children.length) miners.remove(miners.children[0]); mlist = []; for (let i = 0; i < Math.min(8, n); i++) { const m = buildMiner(i); miners.add(m); mlist.push(m); } }
  // Staub
  const dn = 60, dgeo = new THREE.BufferGeometry(), dpos = new Float32Array(dn * 3), dsd = []; for (let i = 0; i < dn; i++) dsd.push([Math.random() * 24 - 12, Math.random() * 5, Math.random() * 3 - 1.5, Math.random()]);
  dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3)); const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ color: '#ffd8a0', size: .05, map: (GLOW = GLOW || glowTex()), transparent: true, opacity: .6, blending: THREE.AdditiveBlending, depthWrite: false })); dust.frustumCulled = false; g.add(dust);
  anim.push(t => { for (let i = 0; i < dn; i++) { const s = dsd[i]; dpos[i * 3] = s[0] + Math.sin(t * .3 + i) * .3; dpos[i * 3 + 1] = (s[1] + t * .1 * s[3]) % 5; dpos[i * 3 + 2] = s[2]; } dgeo.attributes.position.needsUpdate = true; });
  cart.traverse(o => { if (o.isMesh) o.castShadow = false; });
  renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
  const flying = [];
  let key_ = '', alive = true, last = performance.now(); const t0 = last;
  let fxK = '', spd = 1; const hemi = scene.children.find(o => o.isHemisphereLight);
  let TH = null, thK = 'x';
  function setTheme(th) { const k = JSON.stringify(th || null); if (k === thK) return; thK = k; TH = th || null; buildAcc(TH); const bg = TH ? TH.bg : '#120c08'; scene.background.set(bg); scene.fog.color.set(bg); const tc = TH ? new THREE.Color(TH.rock).multiplyScalar(.24) : null; envMats.forEach(([m, b]) => { m.color.copy(b); if (tc) m.color.lerp(tc, .62); }); lamps.forEach(([L, gl]) => { if (gl.material && gl.material.color) gl.material.color.set(TH ? TH.lamp : '#ffffff'); }); dust.material.color.set(TH ? TH.lamp : '#ffd8a0'); const f = fxK; fxK = '_'; setFx(f); if (typeof todK !== 'undefined' && todK >= 0) { const n = todK; todK = -1; setTod(n); } }
  function setFx(k) { if (k === fxK) return; fxK = k; const col = { gold: '#ffd23a', glut: '#ff6a1a' }[k]; lamps.forEach(([L, gl]) => { L.color.set(col || (TH ? TH.lamp : '#ffc26a')); }); if (hemi) hemi.color.set(col ? col : (TH ? TH.sky : '#ffd8b0')); hemi && (hemi.intensity = col ? 1.15 : .75); spd = k === 'gold' ? 2 : 1; }
  let todK = -1;
  function setTod(n) { n = Math.round((n || 0) * 20) / 20; if (n === todK) return; todK = n; todN = n; if (hemi) hemi.intensity = .75 * (1 - n * .5); const bg = new THREE.Color(TH ? TH.bg : '#120c08').lerp(new THREE.Color('#03040c'), n * .7); scene.background.copy(bg); scene.fog.color.copy(bg); }
  function update(c) { renderer.shadowMap.needsUpdate = true; setTheme(c.th); setTod(c.night); setFx(c.fx || ''); const c2 = { ...c }; delete c2.fx; const k = JSON.stringify(c2); if (k === key_) return; key_ = k; cfg = c; buildVeins(c.ores); buildMiners(c.miners); }
  update(cfg);
  function size() { const w = el.clientWidth || 360, h = el.clientHeight || 180; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  let visible = true; const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; }); io.observe(el);
  function frame(now) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; } requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    perfFrame(now - last, renderer, pstM);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000; clock_t = t;
    for (const a of anim) a(t);
    mlist.forEach((m, i) => { const u = m.userData, ce = t - u.ch; if (ce < 1.1) { const j = Math.sin(Math.min(1, ce / 1.1) * Math.PI); m.position.y = j * .45; u.arm.rotation.x = -2.8; u.arm2.rotation.x = -2.8; u.arm2.rotation.z = .3; u.head.rotation.x = -.3; u.legs.forEach((l, k) => l.rotation.x = (k ? 1 : -1) * j * .4); return; } u.arm2.rotation.z = 0; u.head.rotation.x = 0; const p = (t * 1.6 * spd * u.sp + u.ph) % 1, sw = p < .55 ? -2.2 * (p / .55) : -2.2 + 2.6 * Math.min(1, (p - .55) / .12); u.arm.rotation.x = sw; u.arm2.rotation.x = -.5 + sw * .25; u.body.rotation.x = p > .55 && p < .7 ? .12 : 0; u.head.rotation.y = Math.sin(t * .7 + u.ph) * .35; u.legs.forEach((l, k) => l.rotation.x = 0); u.hl.scale.setScalar(.22 * (1 + todN * .6)); m.position.y = Math.abs(Math.sin(t * 3 + i)) * .02; if (p > .66 && p < .7 && !m.userData.hit) { m.userData.hit = 1; fxBurst(scene, m.position.x, .9, -1.6, '#c8a07a', 5, 1.2, .4, .07); } if (p < .5) m.userData.hit = 0; });
    const cx = 2.4 + Math.sin(t * .25) * 2.6; const dx = cx - cart.position.x; cart.position.x = cx; wheels.forEach(w => { w.rotation.y += dx * 6; });
    for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i]; f.t += dt / .7; const p = Math.min(1, f.t); f.m.position.lerpVectors(f.a, cart.position.clone().add(new THREE.Vector3(0, .9, 0)), p); f.m.position.y += Math.sin(p * Math.PI) * 1.6; f.m.rotation.x += dt * 8; if (p >= 1) { scene.remove(f.m); if (load.children.length < 14) { const c = mesh(new THREE.OctahedronGeometry(.1), f.m.material, (Math.random() - .5) * .8, Math.random() * .1, (Math.random() - .5) * .5, load); } else load.remove(load.children[0]); flying.splice(i, 1); } }
    fxTick(dt);
    bloomM.render(scene, cam);
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); io.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return {
    update, destroy, get alive() { return alive; },
    pop(color) { if (!mlist.length || flying.length > 12) return; const m = mlist[Math.floor(Math.random() * mlist.length)]; if (Math.random() < .12 && clock_t - m.userData.ch > 4) m.userData.ch = clock_t; const ch = new THREE.Mesh(new THREE.OctahedronGeometry(.12), M.emis(color, .5)); ch.castShadow = true; ch.position.set(m.position.x, 1, -1.3); scene.add(ch); flying.push({ m: ch, a: ch.position.clone(), t: 0 }); }
  };
}

/* ---------- Evolutions-Sequenz: Energiesog → Lichtsäule → Blitz → neue Gestalt → Schockwelle ---------- */
export function evoCinematic(el, before, after, opt = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const bloom = makeBloom(renderer, { strength: .9, threshold: .85, vignette: .55 });
  const cv = renderer.domElement; cv.className = 'evc'; el.appendChild(cv);
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#07040a'); scene.environment = envMap(renderer);
  const core = before.skin.core;
  const cam = new THREE.PerspectiveCamera(36, 1, .1, 80);
  const hemi = new THREE.HemisphereLight('#ffe6cc', '#140a06', .5); scene.add(hemi);
  const key = new THREE.DirectionalLight('#fff2e0', 1.6); key.position.set(3, 6, 5); scene.add(key);
  const rim = new THREE.PointLight(core, 40, 14, 2); rim.position.set(-2.5, 3.5, -3); scene.add(rim);
  const top = new THREE.PointLight('#ffffff', 0, 12, 1.6); top.position.set(0, 7, 1); scene.add(top);
  // Boden: dunkle Steinscheibe mit Runenkreis
  const flo = mesh(new THREE.CylinderGeometry(4.2, 4.6, .4, 12), M.stone('#1e1612'), 0, -.2, 0, scene);
  const rMat = M.emis(core, .6), runes = new THREE.Group(); scene.add(runes);
  for (const r of [2.2, 2.9, 3.6]) { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + .05, 64), rMat); m.rotation.x = -Math.PI / 2; m.position.y = .02; runes.add(m); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, g = new THREE.Mesh(new THREE.BoxGeometry(.22, .02, .3), rMat); g.position.set(Math.cos(a) * 3.25, .03, Math.sin(a) * 3.25); g.rotation.y = -a; runes.add(g); }
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + TAU / 16; const p = mesh(rockGeo(.45, 1.2 + (i % 3) * .5, .45, .25, 2, i * 3), M.stone('#2a201a'), Math.cos(a) * 4.1, .5, Math.sin(a) * 4.1, scene); const c = mesh(new THREE.OctahedronGeometry(.16), M.emis(core, 1.2), Math.cos(a) * 4.1, 1.5 + (i % 3) * .5, Math.sin(a) * 4.1, scene); c.scale.y = 1.8; c.name = 'pc'; }
  // Golem
  const pivot = new THREE.Group(); scene.add(pivot);
  let G = buildGolem(before); pivot.add(G.root);
  // Lichtsäule
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.6, 14, 24, 1, true), new THREE.MeshBasicMaterial({ color: core, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 7; scene.add(beam);
  const beam2 = new THREE.Mesh(new THREE.CylinderGeometry(.45, .6, 14, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam2.position.y = 7; scene.add(beam2);
  // Energie-Teilchen, die in den Kern gesogen werden
  const N = 260, pg = new THREE.BufferGeometry(), pp = new Float32Array(N * 3), pd = [];
  for (let i = 0; i < N; i++) pd.push({ a: Math.random() * TAU, r: 3 + Math.random() * 4, y: Math.random() * 5, s: .6 + Math.random() * .8, o: Math.random() });
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: core, size: .13, map: (GLOW = GLOW || glowTex()), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); pts.frustumCulled = false; scene.add(pts);
  const coreG = glow(core, 2, 0); scene.add(coreG);
  const rings = [];
  function shock(c, r, d) { const m = new THREE.Mesh(new THREE.RingGeometry(.6, .9, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.y = .08; scene.add(m); rings.push({ m, t: 0, r, d }); }
  function size() { const w = el.clientWidth || 360, h = el.clientHeight || 640; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  size(); const ro = new ResizeObserver(size); ro.observe(el);
  let alive = true, swapped = false, last = performance.now(); const t0 = last, D = opt.dur || 6.2;
  const shakeAt = t => t < 1 ? 0 : t < 2.75 ? (t - 1) / 1.75 : Math.max(0, 1 - (t - 2.75) * 1.8) * 1.4;
  function frame(now) {
    if (!alive) return; requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const t = (now - t0) / 1000;
    const R = G.R, charge = Math.min(1, t / 2.7), post = t > 2.75;
    // Kamera: Anflug, dann Umkreisen
    const af = Math.max(1, .8 / (cam.aspect || 1)), orb = post ? (t - 2.75) * .55 : -.35 + t * .08, dist = (post ? 10.5 - Math.min(1.2, (t - 2.75) * .7) : 13 - charge * 3) * af, sh = shakeAt(t) * .12;
    cam.position.set(Math.sin(orb) * dist + (Math.random() - .5) * sh, 2.6 + (post ? .4 : charge * .6) + (Math.random() - .5) * sh, Math.cos(orb) * dist); cam.lookAt(0, 2.3, 0);
    // Aufladung
    pts.material.opacity = post ? Math.max(0, .9 - (t - 2.75) * 2) : Math.min(.95, t * .9);
    for (let i = 0; i < N; i++) { const d = pd[i], k = post ? 1 : ((t * d.s * .55 + d.o) % 1); const r = d.r * (1 - k) * (post ? 0 : 1), a = d.a + k * 5 + t; pp[i * 3] = Math.cos(a) * r; pp[i * 3 + 1] = 2.1 + (d.y - 2.1) * (1 - k); pp[i * 3 + 2] = Math.sin(a) * r; }
    pg.attributes.position.needsUpdate = true;
    if (!post) { pivot.position.x = (Math.random() - .5) * charge * .08; pivot.position.y = Math.sin(Math.min(1, t / 2.7) * Math.PI * .5) * .6; }
    coreG.position.set(0, 2.25 + pivot.position.y, .6); coreG.material.opacity = post ? Math.max(0, 1 - (t - 2.75)) * .9 : charge; coreG.scale.setScalar(1.5 + charge * 4 + (post ? (t - 2.75) * 8 : 0));
    if (R.core) R.core.material.emissiveIntensity = 2.5 + charge * 8;
    beam.material.opacity = t < 1.3 ? 0 : post ? Math.max(0, .55 - (t - 2.75) * .5) : (t - 1.3) / 1.45 * .55; beam2.material.opacity = beam.material.opacity * 1.2; beam.rotation.y += dt * 2;
    top.intensity = beam.material.opacity * 60;
    rMat.emissiveIntensity = .6 + charge * 3 + (post ? 2 : 0); runes.rotation.y += dt * (.3 + charge * 3);
    scene.traverse(o => { if (o.name === 'pc') o.rotation.y += dt * (1 + charge * 6); });
    // Verwandlung
    if (!swapped && t >= 2.75) {
      swapped = true; pivot.remove(G.root); G.root.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      G = buildGolem(after); pivot.add(G.root); pivot.position.set(0, 0, 0);
      shock('#ffffff', 9, .7); shock(after.skin.core, 12, 1.1); setTimeout(() => alive && shock(after.skin.core, 7, .9), 180);
      fxBurst(scene, 0, 2.2, 0, after.skin.core, 90, 7, 1.1, .16); fxBurst(scene, 0, .3, 0, '#ffffff', 50, 5, .8, .12);
      opt.onSwap && opt.onSwap();
    }
    if (post) {
      // Brüllen der neuen Gestalt
      const p = t - 2.75, k = Math.sin(Math.min(1, p / 1.3) * Math.PI), [L, Ar] = G.R.arms;
      L.sh.rotation.set(-.3 - k * .6, 0, .12 + k * 1.9); Ar.sh.rotation.set(-.3 - k * .6, 0, -.12 - k * 1.9); G.R.head.rotation.x = -k * .45;
      G.R.torso.position.y = 1.32 + Math.sin(t * 2.1) * .03; if (G.R.core) G.R.core.material.emissiveIntensity = 2.6 + k * 5;
      const ob = G.root.getObjectByName('evoOrb'); if (ob) ob.children.forEach((m, i) => { const a = t * .9 + i * TAU / 5; m.position.set(Math.cos(a) * 1.9, 3.4 + Math.sin(t * 1.7 + i) * .25, Math.sin(a) * 1.9); });
      const r2 = G.root.getObjectByName('runenOrb2'); if (r2) r2.rotation.y = -t * 1.3; const ro_ = G.root.getObjectByName('runenOrb'); if (ro_) ro_.rotation.y = t * .8;
    }
    for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.t += dt; const k = r.t / r.d; r.m.scale.setScalar(1 + k * r.r); r.m.material.opacity = .9 * (1 - k); if (k >= 1) { scene.remove(r.m); rings.splice(i, 1); } }
    fxTick(dt);
    bloom.render(scene, cam);
    if (t > D && opt.onEnd && !frame.done) { frame.done = 1; opt.onEnd(); }
  }
  requestAnimationFrame(frame);
  function destroy() { if (!alive) return; alive = false; ro.disconnect(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); cv.remove(); }
  return { destroy };
}
