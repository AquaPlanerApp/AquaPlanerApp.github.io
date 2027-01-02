// Golem Master – Dungeon-Arena (Action, ein Finger). Logik + 3D-Darstellung.
// Das Spiel (game.js) liefert Werte & Belohnungen über cfg/api, hier läuft nur der Raum.
import { THREE, makeBloom, perfFrame, PERF, buildGolem, buildPet, fitTo, M, mesh, glow, envMap } from './golem3d.js';
import { MON3, normalize, WTH } from './fight3d.js';
import { buildEnv, roomLayout, buildChest, buildRune, RUNES } from './arenaroom.js';
export { RUNES };

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RW = 7.6, RD = 15, HW = RW / 2, HD = RD / 2;
let EID = 0;

// Verhalten je Monsterart
const BEH = {
  schleim: 'hop', bat: 'fly', goblin: 'chase', skel: 'shoot', troll: 'slam', spider: 'spread', pilz: 'spore', geist: 'blink', mycel: 'charge', shadow: 'charge',
  imp: 'shoot', crab: 'charge', mimic: 'lunge', kraken: 'spore', colossus: 'slam', dragon: 'spread'
};
const HSC = { schleim: 1, bat: .9, goblin: 1.1, skel: 1.25, troll: 1.4, spider: 1, pilz: 1.1, geist: 1.2, mycel: 1.3, shadow: 1.3, imp: 1.05, crab: .95, mimic: 1, kraken: 1.3, colossus: 1.5, dragon: 1.4 };

// Fähigkeiten im Lauf
export const SK = {
  multi: ['🪨', 'Doppelwurf', '+1 Felsbrocken pro Wurf', 1, 3], tempo: ['⚡', 'Schnellwurf', '+22 % Wurftempo', 1, 5], pierce: ['🗡', 'Durchschlag', 'Steine fliegen durch Gegner', 2, 1],
  bounce: ['🔀', 'Abpraller', 'Steine springen zum nächsten Gegner', 2, 2], wall: ['🧱', 'Wandabpraller', 'Steine prallen von Wänden ab', 1, 2], fire: ['🔥', 'Feuerkreis', 'Feuerbälle kreisen um dich', 2, 3],
  bolt: ['🌩', 'Blitzschlag', 'Alle 2,5 Sek. trifft ein Blitz', 2, 3], wut: ['💢', 'Wut', '+25 % Schaden', 1, 6], krit: ['🎯', 'Präzision', '+15 % kritische Treffer', 1, 4],
  hp: ['🪨', 'Felshaut', '+25 % Leben', 1, 5], heal: ['💚', 'Erholung', '45 % Leben zurück', 1, 99], leech: ['🩸', 'Lebensraub', 'Treffer heilen dich', 2, 3],
  speed: ['👟', 'Flinke Füße', '+15 % Laufgeschwindigkeit', 1, 3], shield: ['🛡', 'Steinschild', 'Blockt alle 7 Sek. einen Treffer', 2, 2], dorn: ['🌵', 'Dornen', 'Wer dich berührt, nimmt Schaden', 1, 3],
  frost: ['❄️', 'Froststeine', 'Getroffene Gegner werden langsamer', 2, 1], gier: ['💰', 'Gier', '+50 % Münzen am Ende', 1, 3], titan: ['🗿', 'Titanenschlag', '+60 % Schaden, −15 % Leben', 3, 2],
  wave: ['🌊', 'Schockwelle', 'Spezial lädt doppelt so schnell', 3, 1]
};
export const SKR = ['', 'Normal', 'Episch', 'Legendär'], SKC = ['', '#9fc8e8', '#c77dff', '#ffb43a'];
export function skillOffer(have, hurt) {
  const pool = [];
  for (const k in SK) { const [, , , r, mx] = SK[k]; if ((have[k] || 0) >= mx) continue; if (k === 'heal' && !hurt) continue; for (let i = 0; i < (r === 1 ? 6 : r === 2 ? 3 : 1); i++) pool.push(k); }
  const out = []; let g = 0; while (out.length < 3 && g++ < 200) { const k = pool[Math.floor(Math.random() * pool.length)]; if (!out.includes(k)) out.push(k); }
  return out;
}

export function startArena(el, cfg) {
  // ---------- Zustand ----------
  const P = { x: 0, z: HD - 1.6, vx: 0, vz: 0, r: .55, hp: cfg.hp, max: cfg.max, inv: 0, face: Math.PI, atk: 0, throwT: -9, shT: 0, hurtT: -9, sp: 0, spMax: 100, slowT: 0 };
  const S = { room: cfg.room || 1, rooms: cfg.rooms, en: [], rocks: [], bul: [], tel: [], fx: [], orbA: 0, boltT: 0, clear: false, door: false, paused: false, over: false, t: 0, kills: 0, dmgDone: 0, hitTaken: 0, dodges: 0, auto: !!cfg.auto, spawnQ: [], boss: null, pick: [], obs: [], haz: [], chests: [], runes: [], buf: {}, hs: 0, dying: [], metT: 0, runesGot: 0 };
  const sk = cfg.skills || {};
  const st = () => {
    const n = k => sk[k] || 0, b = cfg.base;
    return {
      dmg: b.dmg * (1 + .25 * n('wut')) * (1 + .6 * n('titan')), cd: Math.max(240, b.cd * Math.pow(.82, n('tempo'))), crit: Math.min(.8, (b.crit || 0) + .15 * n('krit')), critM: b.critM || 1.8,
      spd: 4.3 * (1 + .15 * n('speed')), multi: 1 + n('multi'), pierce: n('pierce') > 0, bounce: n('bounce'), wall: n('wall'), fire: n('fire'), bolt: n('bolt'), leech: (b.leech || 0) + .03 * n('leech'),
      shield: n('shield'), dorn: (b.thorns || 0) + .6 * n('dorn'), frost: n('frost') > 0, rgn: b.rgn || 0, spGain: 1 + n('wave')
    };
  };
  let ST = st();

  // ---------- 3D ----------
  const use3d = cfg.use3d !== false;
  let renderer = null, scene, cam, bloom, pst = { max: 1.75 }, golR, pl, petG = null, petA = null, kolG = null;
  const wrap = document.createElement('div'); wrap.className = 'arw'; el.appendChild(wrap);
  const T = WTH[cfg.world % WTH.length];
  const objs = new Map(); let doorM = null, doorGlow = null;
  let env = null, plight = null, kind = 'fight'; const seed = cfg.seed || 1;
  if (use3d) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
    bloom = makeBloom(renderer, { strength: .55, threshold: 1, vignette: .4, sat: 1.1 });
    const cv = renderer.domElement; cv.className = 'arc'; wrap.appendChild(cv);
    cv.addEventListener('webglcontextlost', ev => { ev.preventDefault(); if (!alive) return; if (cfg.onLost) cfg.onLost(); });
    scene = new THREE.Scene(); scene.background = new THREE.Color(T.fog); scene.fog = new THREE.Fog(T.fog, 24, 46); scene.environment = envMap(renderer);
    cam = new THREE.PerspectiveCamera(48, 1, .1, 80);
    scene.add(new THREE.HemisphereLight('#fff4e4', T.fog, 1.7));
    const key = new THREE.DirectionalLight('#fff0dc', 2.1); key.position.set(-3, 12, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(T.light, 1.2); rim.position.set(4, 6, -8); scene.add(rim);
    buildRoom();
    // Golem
    pl = new THREE.Group(); scene.add(pl);
    const G = buildGolem(cfg.golem); G.root.scale.setScalar(1.85 / 3.6); pl.add(G.root); golR = G.R;
    pl.add(blob(.75)); kolG = glow('#ffd23a', 3.4, 0); kolG.position.y = 1; pl.add(kolG);
    if (cfg.pet) { try { const pp = buildPet(cfg.pet, cfg.petEvo || 0); petG = new THREE.Group(); petG.add(pp.g); fitTo(petG, .8); scene.add(petG); petA = pp.anim; } catch (e) { petG = null; } }
  }
  function blob(r) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 20), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .32, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .02; return m; }
  function buildRoom() {
    // Tür (die Räume selbst baut arenaroom.js je Raum neu)
    doorM = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.4, .3), M.leather('#5a3a20')); doorM.position.set(0, 1.2, -HD - .35); scene.add(doorM);
    const dm2 = M.metal('#3a3632', .5); for (const y of [.5, 1.6]) { const b = new THREE.Mesh(new THREE.BoxGeometry(2.32, .12, .34), dm2); b.position.y = y - 1.2; doorM.add(b); }
    doorGlow = glow('#ffd27a', 3.6, 0); doorGlow.position.set(0, 1.2, -HD); scene.add(doorGlow);
    plight = new THREE.PointLight('#ffd8a8', 1.6, 5, 1.6); scene.add(plight);
  }
  function setupRoom() {
    kind = cfg.roomKind ? cfg.roomKind(S.room) : (S.room >= S.rooms ? 'boss' : 'fight');
    const lay = roomLayout(kind, S.room, seed, T.prop);
    for (const c of S.chests) if (c.m && !env) scene.remove(c.m.g);
    for (const r of S.runes) if (r.m) scene.remove(r.m.g);
    S.runes.length = 0;
    if (use3d) { if (env) env.dispose(); env = buildEnv(scene, T, { kind, seed: seed + S.room * 31, layout: lay }); S.haz = env.haz; }
    else S.haz = lay.haz.map(h => ({ ...h }));
    S.chests = lay.chests.map((c, i) => { const o = { ...c, r: .5, open: false, gold: i === 2, openT: 0 }; if (use3d) { o.m = buildChest(o.gold); o.m.g.position.set(c.x, 0, c.z); o.m.g.rotation.y = Math.atan2(0 - c.x, HD - c.z) * .4; env.root.add(o.m.g); } return o; });
    S.obs = lay.obs.concat(S.chests);
  }
  function enModel(e) {
    const g = new THREE.Group();
    try { const b = (MON3[e.type] || MON3.schleim)(e.c); if (e.type === 'spider') b.g.rotation.y = -Math.PI / 2; if (e.type === 'dragon') b.g.rotation.y = Math.PI / 2; normalize(b.g, e.h); g.add(b.g); }
    catch (x) { const m = new THREE.Mesh(new THREE.SphereGeometry(e.h * .45, 12, 10), M.stone(e.c)); m.position.y = e.h * .45; g.add(m); }
    const mats = []; g.traverse(o => { if (o.isMesh && o.material && 'emissive' in o.material) { o.material = o.material.clone(); mats.push([o.material, o.material.emissive.clone(), o.material.emissiveIntensity]); } });
    g.add(blob(e.r * 1.1));
    if (e.gold) { const gl = glow('#ffd23a', e.h * 2, .8); gl.position.y = e.h * .5; g.add(gl); }
    if (e.elite || e.boss) { const ring = new THREE.Mesh(new THREE.RingGeometry(e.r * 1.15, e.r * 1.35, 28), new THREE.MeshBasicMaterial({ color: e.boss ? '#ff3a3a' : '#c77dff', transparent: true, opacity: .7, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; g.add(ring); }
    scene.add(g); return { g, mats };
  }
  const rockGeo_ = use3d ? new THREE.DodecahedronGeometry(.18) : null, rockMat = use3d ? M.stone('#9a8a78') : null;
  const bulGeo = use3d ? new THREE.SphereGeometry(.17, 10, 8) : null;
  const bulMat = {}; const bm = c => bulMat[c] || (bulMat[c] = M.emis(c, 2.6));
  const fireMat = use3d ? M.emis('#ff7a1a', 3) : null;
  const telMat = c => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .35, depthWrite: false, side: THREE.DoubleSide });
  const orbs = [];

  // ---------- HUD ----------
  const hud = document.createElement('div'); hud.className = 'arh';
  hud.innerHTML = `<div class="arTop"><div class="arRoom" id="arRoom"></div><div class="arHp"><i id="arHpB"></i><span id="arHpT"></span></div><button class="arPause" id="arPause" aria-label="Pause">⏸</button></div>
   <div class="arSk" id="arSk"></div><div class="arBuf" id="arBuf"></div><div class="arFx" id="arFx"></div><div class="arBoss" id="arBoss" hidden><b id="arBossN"></b><div><i id="arBossB"></i></div></div>
   <div class="arMsg" id="arMsg"></div><div class="arJoy" id="arJoy"><i></i></div><div class="arNums" id="arNums"></div>
   <button class="arSp" id="arSp" aria-label="Spezialangriff"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="bg"/><circle cx="22" cy="22" r="19" class="fg" id="arSpR"/></svg><span>💥</span></button>
   <button class="arPot" id="arPot" aria-label="Trank"><span>🧪</span><b id="arPotN"></b></button>
   <div class="arHint${cfg.noHint ? ' gone' : ''}" id="arHint">Zieh irgendwo mit dem Finger, um zu laufen.<br><b>Lass los</b> – dann wirft dein Golem automatisch!</div>`;
  wrap.appendChild(hud);
  const $ = id => hud.querySelector('#' + id);
  let c2d = null, cx2 = null;
  if (!use3d) { c2d = document.createElement('canvas'); c2d.className = 'arc'; wrap.insertBefore(c2d, hud); cx2 = c2d.getContext('2d'); }
  const imgs = {}; const img = (k, svg) => { if (!svg) return null; if (!imgs[k]) { const i = new Image(); let v = String(svg); if (!/xmlns=/.test(v)) v = v.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(v); imgs[k] = i; } const i = imgs[k]; return i.complete && i.naturalWidth > 0 ? i : null; };

  // ---------- Steuerung ----------
  const J = { on: false, sx: 0, sy: 0, dx: 0, dy: 0, id: null };
  const joy = $('arJoy');
  function pd(e) { if (S.paused || S.over || e.target.closest('button')) return; J.on = true; J.id = e.pointerId; J.sx = e.clientX; J.sy = e.clientY; J.dx = J.dy = 0; const r = wrap.getBoundingClientRect(); joy.style.left = (e.clientX - r.left) + 'px'; joy.style.top = (e.clientY - r.top) + 'px'; joy.classList.add('on'); $('arHint').classList.add('gone'); try { wrap.setPointerCapture(e.pointerId); } catch (x) { } }
  function pm(e) { if (!J.on || e.pointerId !== J.id) return; let dx = e.clientX - J.sx, dy = e.clientY - J.sy; const l = Math.hypot(dx, dy), mx = 46; if (l > mx) { dx *= mx / l; dy *= mx / l; } J.dx = dx / mx; J.dy = dy / mx; joy.firstChild.style.transform = `translate(${dx}px,${dy}px)`; }
  function pu(e) { if (e.pointerId !== J.id) return; J.on = false; J.dx = J.dy = 0; joy.classList.remove('on'); joy.firstChild.style.transform = ''; }
  wrap.addEventListener('pointerdown', pd); wrap.addEventListener('pointermove', pm); wrap.addEventListener('pointerup', pu); wrap.addEventListener('pointercancel', pu);
  const keys = {}; const kd = e => { keys[e.key.toLowerCase()] = 1; if (e.key === ' ') special(); }, ku = e => { keys[e.key.toLowerCase()] = 0; };
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
  $('arPause').onclick = () => { if (S.over) return; setPause(true); cfg.onPause && cfg.onPause(() => setPause(false), () => { finish(false, true); }); };
  $('arSp').onclick = () => special();
  $('arPot').onclick = () => potion();
  function setPause(v) { S.paused = v; last = performance.now(); }

  // ---------- Raum aufbauen ----------
  function spawnRoom() {
    S.clear = false; S.door = false; S.rocks.length = 0; S.bul.length = 0; clearTel(); S.boss = null;
    P.x = 0; P.z = HD - 1.6; P.inv = 1.2;
    setupRoom();
    if (kind === 'treasure') { S.spawnQ = []; S.wave = 0; S.waves = 1; mkRuneAt(0, -.6); if (doorM) { doorM.position.y = 1.2; doorGlow.material.opacity = 0; } setTimeout2(.6, () => roomClear(true)); msg('Schatzkammer!', '#ffd23a'); updHud(); return; }
    const plan = cfg.roomPlan(S.room); // [{...foe, kind}]
    S.spawnQ = plan.map((f, i) => ({ f, t: S.t + .5 + (f.wave || 0) * 0 + i * .12, wave: f.wave || 0 }));
    S.wave = 0; S.waves = Math.max(...plan.map(f => f.wave || 0)) + 1;
    msg(plan.some(f => f.boss) ? '👑 BOSS!' : plan.some(f => f.mini) ? '💀 Zwischenboss!' : `Raum ${S.room}`, plan.some(f => f.boss || f.mini) ? '#ff5a4a' : '#ffd27a');
    if (doorM) { doorM.position.y = 1.2; doorGlow.material.opacity = 0; }
    updHud();
  }
  function spawnEn(f) {
    let x, z, g = 0; do { x = rnd(-HW + 1, HW - 1); z = rnd(-HD + 1.2, 1.5); g++; } while (g < 30 && (Math.hypot(x - P.x, z - P.z) < 4 || S.obs.some(o => Math.hypot(o.x - x, o.z - z) < o.r + .7)));
    if (f.boss || f.mini) { x = 0; z = -HD + 3; }
    const beh = f.boss || f.mini ? 'boss' : (BEH[f.type] || 'chase'), big = f.boss ? 2.2 : f.mini ? 1.7 : (f.elite ? 1.25 : 1);
    const e = { ...f, id: ++EID, x, z, vx: 0, vz: 0, beh, r: .45 * big * (f.type === 'bat' ? .8 : 1), h: 1.05 * big * (HSC[f.type] || 1), max: f.hp, st: 'idle', t: S.t + rnd(.6, 1.4), flash: 0, slow: 0, ph: 1, kb: 0, face: 0, spawnT: S.t, pat: 0 };
    if (beh === 'boss') { S.boss = e; e.t = S.t + 1.6; }
    if (use3d) { const o = enModel(e); e.o = o; o.g.position.set(x, 0, z); o.g.scale.setScalar(.01); }
    S.en.push(e); poof(x, z, e.c, 10);
  }

  // ---------- Hindernisse, Fallen, Schätze, Runen ----------
  function pushOut(o, r, ent) {
    let hit = null;
    for (const b of S.obs) {
      const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz) || .001, m = b.r + r;
      if (d < m) { const nx = dx / d, nz = dz / d; o.x = b.x + nx * m; o.z = b.z + nz * m; hit = b;
        if (ent) { const tx = -nz, tz = nx, sp = Math.hypot(o.vx, o.vz), sd = (P.x - o.x) * tx + (P.z - o.z) * tz >= 0 ? 1 : -1; o.x += tx * sd * sp * ent; o.z += tz * sd * sp * ent; } }
    }
    return hit;
  }
  function inObs(x, z, r) { for (const b of S.obs) if (Math.hypot(x - b.x, z - b.z) < b.r + r) return b; return null; }
  function hazStep(dt) {
    for (const h of S.haz) {
      if (h.type === 'spike') {
        const c = (S.t + h.off) % 3, warn = c > 1.55 && c < 2.2, up = c >= 2.2; h.up = up; h.warn = warn;
        if (h.sp) { const ty = up ? 0 : -.42; h.sp.position.y += (ty - h.sp.position.y) * Math.min(1, dt * (up ? 32 : 6)); h.wr.material.opacity = warn ? .22 + .32 * Math.abs(Math.sin(S.t * 16)) : 0; }
        if (up && !h._up) { if (Math.hypot(P.x - h.x, P.z - h.z) < 5) cfg.sfx && cfg.sfx('spike'); poof(h.x, h.z, '#a0a8b0', 3); }
        h._up = up;
        if (up) {
          if (Math.abs(P.x - h.x) < .62 + P.r * .35 && Math.abs(P.z - h.z) < .62 + P.r * .35) hurtP(Math.round(P.max * .09), null);
          for (const e of S.en) if (!e.dead && !e.boss && e.beh !== 'fly' && Math.abs(e.x - h.x) < .7 && Math.abs(e.z - h.z) < .7 && (e.hzT || 0) < S.t) { e.hzT = S.t + .8; hitEn(e, ST.dmg * .6, 'haz'); }
        }
      } else if (Math.hypot(P.x - h.x, P.z - h.z) < h.r + P.r * .3) { P.slowT = .2; if ((h.tk || 0) < S.t) { h.tk = S.t + .55; hurtP(Math.round(P.max * .06), null); } }
    }
  }
  const RK = Object.keys(RUNES), buf = k => S.buf[k] > S.t;
  function mkRuneAt(x, z, k) { k = k || RK[Math.floor(Math.random() * RK.length)]; const r = { k, x: clamp(x, -HW + .6, HW - .6), z: clamp(z, -HD + .8, HD - .8), t: S.t }; if (inObs(r.x, r.z, .4)) r.z += 1.2; if (use3d) { r.m = buildRune(k); r.m.g.position.set(r.x, 0, r.z); scene.add(r.m.g); } S.runes.push(r); return r; }
  function takeRune(r) { const R = RUNES[r.k]; S.buf[r.k] = S.t + R[3]; S.runesGot++; msg(R[0] + '!', R[2]); cfg.sfx && cfg.sfx('rune'); cfg.onRune && cfg.onRune(r.k); flash(R[2]); sparkle(P.x, P.z, R[2], 2.6, .9); bufHud(true); }
  function chestStep(dt) {
    for (const c of S.chests) {
      if (c.open) { if (c.m) { c.openT = Math.min(1, c.openT + dt * 3); const k = 1 - Math.pow(1 - c.openT, 3); c.m.lid.rotation.x = -1.95 * k; c.m.gl.material.opacity = .95 * Math.sin(Math.min(1, c.openT * 1.2) * Math.PI) + .25; } continue; }
      if (Math.hypot(P.x - c.x, P.z - c.z) < c.r + P.r + .3) {
        c.open = true; shake = .22; S.hs = .06; cfg.sfx && cfg.sfx('chest');
        const n = c.gold ? 9 : 5; for (let i = 0; i < n; i++) S.pick.push(mkPick('coin', c.x + rnd(-.8, .8), c.z + .7 + rnd(0, .8)));
        S.pick.push(mkPick('heart', c.x, c.z + .9)); if (c.gold) mkRuneAt(c.x, c.z + 1.4);
        poof(c.x, c.z, '#ffd23a', 16); sparkle(c.x, c.z, '#ffd23a', 2.2, .7);
      }
    }
  }
  const SPK = [];
  function sparkle(x, z, c, s = .9, y = .7) { if (!use3d) return; let sp = SPK.find(o => !o.on); if (!sp) { if (SPK.length > 32) return; sp = { m: glow('#fff', 1, 0), on: false }; scene.add(sp.m); SPK.push(sp); } sp.on = true; sp.t = 0; sp.s = s; sp.m.material.color.set(c); sp.m.position.set(x, y, z); }
  function flash(c) { const f = $('arFx'); f.style.setProperty('--c', c); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
  let bufKey = '';
  function bufHud(force) {
    const act = RK.filter(buf), k = act.join(','); const el2 = $('arBuf');
    if (force || k !== bufKey) { bufKey = k; el2.innerHTML = act.map(x => `<span style="--c:${RUNES[x][2]}"><i class="ic">${(window.GMI && window.GMI.icon(RUNES[x][4])) || ''}</i><em>${RUNES[x][0]}</em><b></b></span>`).join(''); }
    act.forEach((x, i) => { const b = el2.children[i] && el2.children[i].querySelector('b'); if (b) b.style.width = Math.max(0, (S.buf[x] - S.t) / RUNES[x][3] * 100) + '%'; });
  }
  function meteorFx(x, z, d) { if (!use3d) return; const m = new THREE.Mesh(rockGeo_, M.emis('#ff6a1a', 2.2)); m.scale.setScalar(3); m.position.set(x + 1.5, 7, z - 1); m.add(glow('#ff8a2a', .8, .9)); scene.add(m); S.fx.push({ m, fall: 1, ttl: d, t0: d, x, z }); }
  const wrl = [];
  // ---------- Effekte ----------
  function poof(x, z, c, n = 8) { if (!use3d) return; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(rockGeo_, M.emis(c, 1.6)); m.position.set(x, .4, z); scene.add(m); const a = rnd(0, TAU), s = rnd(1.5, 4); S.fx.push({ m, vx: Math.cos(a) * s, vy: rnd(2, 5), vz: Math.sin(a) * s, ttl: rnd(.35, .6) }); } }
  const nums = $('arNums'); let numN = 0;
  function num(x, z, txt, cls) {
    if (numN > 14) return; const d = document.createElement('div'); d.className = 'arN ' + (cls || ''); d.textContent = txt; nums.appendChild(d); numN++;
    const p = proj(x, 1.4, z); d.style.left = p.x + 'px'; d.style.top = p.y + 'px'; setTimeout(() => { d.remove(); numN--; }, 750);
  }
  const _v = use3d ? new THREE.Vector3() : null;
  function proj(x, y, z) { const r = wrap.getBoundingClientRect(); if (use3d) { _v.set(x, y, z).project(cam); return { x: (_v.x + 1) / 2 * r.width, y: (1 - _v.y) / 2 * r.height }; } const s = sc2(); return { x: r.width / 2 + x * s, y: r.height / 2 + z * s - y * s * .6 }; }
  let shake = 0;
  const msgEl = $('arMsg'); let msgT = 0;
  function msg(t, c) { msgEl.textContent = t; msgEl.style.color = c || '#ffd27a'; msgEl.classList.remove('on'); void msgEl.offsetWidth; msgEl.classList.add('on'); msgT = S.t; }
  function clearTel() { for (const t of S.tel) if (t.m) scene.remove(t.m); S.tel.length = 0; }
  function addTel(kind, o, dur, cb, c = '#ff3a3a') {
    const t = { kind, ...o, t0: S.t, dur, cb, c };
    if (use3d) {
      let m;
      if (kind === 'circle') { m = new THREE.Mesh(new THREE.CircleGeometry(o.r, 28), telMat(c)); m.rotation.x = -Math.PI / 2; m.position.set(o.x, .04, o.z); }
      else { m = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.len), telMat(c)); m.rotation.x = -Math.PI / 2; m.rotation.z = -o.a + Math.PI / 2; m.position.set(o.x + Math.cos(o.a) * o.len / 2, .04, o.z + Math.sin(o.a) * o.len / 2); }
      scene.add(m); t.m = m;
    }
    S.tel.push(t); return t;
  }

  // ---------- Kampfaktionen ----------
  function blocked(x0, z0, x1, z1) { const dx = x1 - x0, dz = z1 - z0, L2 = dx * dx + dz * dz || 1; for (const o of S.obs) { const t = clamp(((o.x - x0) * dx + (o.z - z0) * dz) / L2, 0, 1); if (Math.hypot(x0 + dx * t - o.x, z0 + dz * t - o.z) < o.r + .12) return true; } return false; }
  function nearest(x, z, skip) { let b = null, bd = 1e9; for (const e of S.en) { if (e.dead || e === skip || S.t < e.spawnT + .5) continue; const d = Math.hypot(e.x - x, e.z - z) + (S.obs.length && blocked(x, z, e.x, e.z) ? 30 : 0); if (d < bd) { bd = d; b = e; } } return b; }
  function throwRocks() {
    const tg = nearest(P.x, P.z); if (!tg) return;
    const a0 = Math.atan2(tg.z - P.z, tg.x - P.x), n = ST.multi + (buf('sturm') ? 2 : 0), spread = .17;
    for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * spread; addRock(P.x, P.z, a); }
    P.face = a0; P.throwT = S.t; cfg.sfx && cfg.sfx('throw');
  }
  function addRock(x, z, a, o = {}) {
    const sp = 12, r = { x: x + Math.cos(a) * .5, z: z + Math.sin(a) * .5, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, ttl: 1.3, hit: new Set(), bnc: ST.bounce, wb: ST.wall, ...o };
    if (use3d) { r.m = new THREE.Mesh(rockGeo_, rockMat); r.m.position.set(r.x, .7, r.z); scene.add(r.m); }
    S.rocks.push(r);
  }
  function hitEn(e, dmg, src) {
    if (e.dead) return; let crit = Math.random() < ST.crit, d = Math.round(dmg * (crit ? ST.critM : 1) * rnd(.9, 1.1));
    if (e.arm > 0 && src !== 'sp') { d = Math.round(d * .5); }
    e.hp -= d; e.flash = .12; e.sq = .16; S.dmgDone += d; sparkle(e.x + rnd(-.15, .15), e.z + .2, crit ? '#ffd23a' : '#ffffff', crit ? 1.5 : .75, e.h * .55); if (crit) S.hs = Math.max(S.hs, .035); P.sp = Math.min(P.spMax, P.sp + 2.2 * ST.spGain);
    if (ST.leech > 0) P.hp = Math.min(P.max, P.hp + d * ST.leech * .5);
    if (ST.frost && src === 'rock') e.slow = 1.5;
    num(e.x, e.z, (crit ? '💥' : '') + fmtN(d), crit ? 'cr' : '');
    if (e.hp <= 0) kill(e);
    else if (e.boss && e.ph === 1 && e.hp < e.max * .5) { e.ph = 2; msg('😡 WÜTEND!', '#ff3a3a'); shake = .5; cfg.sfx && cfg.sfx('rage'); e.t = S.t + .6; }
  }
  function kill(e) {
    e.dead = true; S.kills++; poof(e.x, e.z, e.c, e.boss ? 30 : 12); shake = Math.max(shake, e.boss ? .6 : .15);
    if (e.o) { S.dying.push({ g: e.o.g, t: 0 }); sparkle(e.x, e.z, e.c, e.boss ? 5 : 2.2, e.h * .5); }
    S.hs = Math.max(S.hs, e.boss ? .3 : e.elite || e.mini ? .09 : .04);
    if (!e.boss && Math.random() < (e.gold || e.mini ? 1 : e.elite ? .4 : .05)) mkRuneAt(e.x, e.z);
    cfg.onKill && cfg.onKill(e);
    if (Math.random() < (e.boss ? 1 : e.elite ? .5 : .12)) S.pick.push(mkPick('heart', e.x, e.z));
    if (e.gold) { for (let i = 0; i < 5; i++) S.pick.push(mkPick('coin', e.x + rnd(-.6, .6), e.z + rnd(-.6, .6))); }
    if (e === S.boss) { document.getElementById && ($('arBoss').hidden = true); }
  }
  function mkPick(k, x, z) { const p = { k, x, z, t: S.t }; if (use3d) { p.m = new THREE.Mesh(k === 'heart' ? new THREE.SphereGeometry(.2, 10, 8) : new THREE.CylinderGeometry(.18, .18, .05, 14), M.emis(k === 'heart' ? '#ff4a6a' : '#ffd23a', 2)); p.m.position.set(x, .35, z); scene.add(p.m); } return p; }
  function hurtP(d, src) {
    if (P.inv > 0 || S.over || buf('koloss')) return;
    if (ST.shield && S.t - P.shT > 7) { P.shT = S.t; P.inv = .5; msg('🛡 Geblockt!', '#9fd8ff'); return; }
    d = Math.round(d * rnd(.9, 1.1)); P.hp -= d; P.inv = .85; P.hurtT = S.t; S.hitTaken++; shake = Math.max(shake, .3); flash('#ff2a1a'); S.hs = Math.max(S.hs, .05); num(P.x, P.z, '-' + fmtN(d), 'pl'); cfg.sfx && cfg.sfx('hurt');
    if (src && ST.dorn > 0) hitEn(src, Math.round(ST.dmg * ST.dorn), 'dorn');
    if (P.hp <= 0) { P.hp = 0; die(); }
  }
  function special() {
    if (S.over || S.paused || P.sp < P.spMax) return; P.sp = 0; shake = .6; cfg.sfx && cfg.sfx('special');
    msg('💥 ERDBEBEN!', '#ffb43a');
    for (const e of S.en) { if (e.dead) continue; const d = Math.hypot(e.x - P.x, e.z - P.z); if (d < 5) { hitEn(e, ST.dmg * 3.2, 'sp'); const a = Math.atan2(e.z - P.z, e.x - P.x); e.kb = .25; e.vx = Math.cos(a) * 9; e.vz = Math.sin(a) * 9; } }
    S.bul.forEach(b => { if (Math.hypot(b.x - P.x, b.z - P.z) < 5) b.ttl = 0; });
    if (use3d) { const m = new THREE.Mesh(new THREE.RingGeometry(.3, .6, 32), new THREE.MeshBasicMaterial({ color: '#ffb43a', transparent: true, opacity: .8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(P.x, .06, P.z); scene.add(m); S.fx.push({ m, ring: 1, ttl: .45, t0: .45 }); }
    cfg.onSpecial && cfg.onSpecial();
  }
  function potion() { if (S.over || S.paused || !cfg.potions || cfg.potions() <= 0 || P.hp >= P.max) return; cfg.usePotion(); P.hp = Math.min(P.max, P.hp + P.max * .4); msg('🧪 +40 % Leben', '#7ad36a'); updHud(); }
  function shoot(e, a, sp = 6, c = '#ff5a3a', dmgF = .6, r = .17) { const b = { x: e.x + Math.cos(a) * e.r, z: e.z + Math.sin(a) * e.r, vx: Math.cos(a) * sp, vz: Math.sin(a) * sp, ttl: 3.2, dmg: e.dmg * dmgF, r, src: e, near: false }; if (use3d) { b.m = new THREE.Mesh(bulGeo, bm(c)); b.m.scale.setScalar(r / .17); b.m.position.set(b.x, .6, b.z); scene.add(b.m); } S.bul.push(b); }
  function ring(e, n, sp, c, off = 0) { for (let i = 0; i < n; i++) shoot(e, off + i / n * TAU, sp, c); }

  // ---------- Gegner-KI ----------
  function think(e, dt) {
    const dx = P.x - e.x, dz = P.z - e.z, dist = Math.hypot(dx, dz) || 1, a = Math.atan2(dz, dx), slowF = e.slow > 0 ? .55 : 1, sp = (e.spd || 1) * slowF;
    e.face = a;
    if (e.kb > 0) { e.kb -= dt; e.vx *= .9; e.vz *= .9; return; }
    const move = (v) => { e.vx = Math.cos(a) * v * sp; e.vz = Math.sin(a) * v * sp; };
    switch (e.beh) {
      case 'chase': move(2.2); break;
      case 'fly': { const w = Math.sin(S.t * 3 + e.spawnT * 7) * 1.2; e.vx = (Math.cos(a) * 2.9 + Math.cos(a + Math.PI / 2) * w * 2) * sp; e.vz = (Math.sin(a) * 2.9 + Math.sin(a + Math.PI / 2) * w * 2) * sp; break; }
      case 'hop': if (e.st === 'idle') { e.vx *= .85; e.vz *= .85; if (S.t > e.t) { e.st = 'hop'; e.t = S.t + .45; const v = Math.min(5.5, dist * 1.6); e.vx = Math.cos(a) * v * sp; e.vz = Math.sin(a) * v * sp; } } else if (S.t > e.t) { e.st = 'idle'; e.t = S.t + rnd(.6, 1.1) / sp; } break;
      case 'shoot': { const want = 4.6; e.vx = (dist > want + .6 ? Math.cos(a) : dist < want - .6 ? -Math.cos(a) : Math.cos(a + Math.PI / 2) * .5) * 1.6 * sp; e.vz = (dist > want + .6 ? Math.sin(a) : dist < want - .6 ? -Math.sin(a) : Math.sin(a + Math.PI / 2) * .5) * 1.6 * sp; if (S.t > e.t) { e.t = S.t + rnd(1.6, 2.4) / sp; tellShot(e, () => shoot(e, Math.atan2(P.z - e.z, P.x - e.x), 6.5, e.type === 'imp' ? '#ff7a1a' : '#e8e0ff')); } break; }
      case 'spread': { e.vx = Math.cos(a + Math.PI / 2) * 1.2 * sp; e.vz = Math.sin(a + Math.PI / 2) * 1.2 * sp; if (dist > 6) move(1.6); if (S.t > e.t) { e.t = S.t + rnd(2, 2.8) / sp; tellShot(e, () => { const b = Math.atan2(P.z - e.z, P.x - e.x); for (const o of [-.32, 0, .32]) shoot(e, b + o, 5.5, '#b8ff6a'); }); } break; }
      case 'spore': { e.vx *= .9; e.vz *= .9; if (dist > 5) move(.9); if (S.t > e.t) { e.t = S.t + rnd(2.4, 3.2) / sp; tellShot(e, () => ring(e, 8, 4.2, '#c8ff6a', S.t)); } break; }
      case 'slam': { if (e.st === 'wind') { e.vx = e.vz = 0; break; } move(1.5); if (dist < 2.4 && S.t > e.t) { e.st = 'wind'; e.t = S.t + 2.6; addTel('circle', { x: e.x, z: e.z, r: 2.1 }, .85 / sp, t => { shake = .3; if (Math.hypot(P.x - t.x, P.z - t.z) < t.r + P.r) hurtP(e.dmg * 1.2, e); else dodge(); e.st = 'idle'; poof(t.x, t.z, '#a08a70', 10); }); } break; }
      case 'charge': case 'lunge': {
        if (e.st === 'wind') { e.vx = e.vz = 0; break; }
        if (e.st === 'dash') { if (S.t > e.t) { e.st = 'idle'; e.t = S.t + rnd(1.4, 2.2); } break; }
        move(e.beh === 'lunge' ? 1.6 : 1.1);
        if (S.t > e.t && dist < 7) { e.st = 'wind'; const ang = a, len = Math.min(7, dist + 2); e.t = S.t + 9; addTel('line', { x: e.x, z: e.z, a: ang, len, w: e.r * 2.2 }, .7 / sp, () => { e.st = 'dash'; e.t = S.t + len / 11; e.vx = Math.cos(ang) * 11; e.vz = Math.sin(ang) * 11; }); }
        break;
      }
      case 'blink': {
        if (e.st === 'gone') { if (S.t > e.t) { const ang = rnd(0, TAU); e.x = clamp(P.x + Math.cos(ang) * 3, -HW + .8, HW - .8); e.z = clamp(P.z + Math.sin(ang) * 3, -HD + .8, HD - .8); e.st = 'idle'; e.t = S.t + 1.2; poof(e.x, e.z, e.c, 8); tellShot(e, () => shoot(e, Math.atan2(P.z - e.z, P.x - e.x), 6, '#c8b8ff')); } break; }
        move(1.3); if (S.t > e.t) { e.st = 'gone'; e.t = S.t + .7; poof(e.x, e.z, e.c, 8); } break;
      }
      case 'boss': bossThink(e, dist, a, dt, sp); break;
      default: move(2);
    }
    // Kontaktschaden
    if (e.st !== 'gone' && dist < e.r + P.r + (buf('koloss') ? .3 : 0) && S.t > e.spawnT + .6 && buf('koloss')) { if ((e.kT || 0) < S.t) { e.kT = S.t + .4; hitEn(e, ST.dmg * 1.1, 'kol'); const b = Math.atan2(e.z - P.z, e.x - P.x); e.kb = .2; e.vx = Math.cos(b) * 8; e.vz = Math.sin(b) * 8; } }
    else if (e.st !== 'gone' && dist < e.r + P.r && S.t > e.spawnT + .6) { hurtP(e.dmg * (e.st === 'dash' ? 1.1 : .8), e); const b = Math.atan2(e.z - P.z, e.x - P.x); e.kb = .15; e.vx = Math.cos(b) * 5; e.vz = Math.sin(b) * 5; }
  }
  function tellShot(e, fn) { e.tell = S.t + .45; setTimeout2(.45, () => { if (!e.dead) fn(); }); }
  const timers = []; function setTimeout2(d, fn) { timers.push({ t: S.t + d, fn }); }
  function dodge() { S.dodges++; cfg.onDodge && cfg.onDodge(); }
  function bossThink(e, dist, a, dt, sp) {
    const p2 = e.ph === 2, rate = p2 ? .72 : 1;
    if (e.st === 'dash') { if (S.t > e.t2) { e.st = 'idle'; } return; }
    if (e.st === 'wind') { e.vx = e.vz = 0; return; }
    e.vx = Math.cos(a) * (dist > 4 ? 1.3 : .4) * sp; e.vz = Math.sin(a) * (dist > 4 ? 1.3 : .4) * sp;
    if (S.t < e.t) return;
    const pats = e.mini ? ['ring', 'charge', 'aim'] : ['ring', 'charge', 'slam', 'aim', 'spiral', 'summon'];
    const pat = pats[e.pat++ % pats.length]; e.t = S.t + 9;
    const done = (w) => { e.st = 'idle'; e.t = S.t + w * rate; };
    if (pat === 'ring') { e.st = 'wind'; tellShot(e, () => { ring(e, p2 ? 16 : 12, 4.6, '#ff5a3a', S.t); if (p2) setTimeout2(.35, () => !e.dead && ring(e, 12, 4, '#ffb43a', S.t + .26)); done(1.6); }); }
    else if (pat === 'aim') { let n = 0; const fire = () => { if (e.dead) return; const b = Math.atan2(P.z - e.z, P.x - e.x); for (const o of (p2 ? [-.25, 0, .25] : [-.15, .15])) shoot(e, b + o, 7, '#ff8a3a'); if (++n < (p2 ? 4 : 3)) setTimeout2(.38, fire); else done(1.3); }; e.st = 'wind'; tellShot(e, fire); }
    else if (pat === 'charge') { e.st = 'wind'; const ang = a, len = 9; addTel('line', { x: e.x, z: e.z, a: ang, len, w: e.r * 2 }, .85 * rate, () => { e.st = 'dash'; e.t2 = S.t + len / 12; e.vx = Math.cos(ang) * 12; e.vz = Math.sin(ang) * 12; e.t = S.t + 1.2 * rate + len / 12; }); }
    else if (pat === 'slam') { e.st = 'wind'; const n = p2 ? 5 : 3; for (let i = 0; i < n; i++) { const x = clamp(P.x + rnd(-1.6, 1.6) * (i ? 1 : 0), -HW + 1, HW - 1), z = clamp(P.z + rnd(-1.6, 1.6) * (i ? 1 : 0), -HD + 1, HD - 1); addTel('circle', { x, z, r: 1.3 }, 1 * rate + i * .12, t => { shake = .25; poof(t.x, t.z, '#a08a70', 8); if (Math.hypot(P.x - t.x, P.z - t.z) < t.r + P.r) hurtP(e.dmg * 1.1, null); else if (i === 0) dodge(); }); } setTimeout2(1.2 * rate, () => done(1.2)); }
    else if (pat === 'spiral') { e.st = 'wind'; let n = 0; const f = () => { if (e.dead) return; shoot(e, n * .42, 4.2, '#c77dff'); shoot(e, n * .42 + Math.PI, 4.2, '#c77dff'); if (++n < (p2 ? 26 : 18)) setTimeout2(.07, f); else done(1.4); }; tellShot(e, f); }
    else if (pat === 'summon') { if (cfg.minion) { const k = p2 ? 3 : 2; for (let i = 0; i < k; i++) setTimeout2(.3 + i * .25, () => { if (!e.dead && S.en.filter(x => !x.dead).length < 7) spawnEn({ ...cfg.minion(S.room), x: 0 }); }); } msg('Verstärkung!', '#ff9a3a'); done(1.6); }
  }

  // ---------- Spiel-Schleife ----------
  let last = performance.now(), alive = true, acc = 0;
  function step(dt) {
    S.t += dt;
    for (let i = timers.length - 1; i >= 0; i--) if (S.t >= timers[i].t) { const f = timers[i].fn; timers.splice(i, 1); f(); }
    // Spawns
    for (let i = S.spawnQ.length - 1; i >= 0; i--) { const q = S.spawnQ[i]; if (q.wave > S.wave) continue; if (S.t >= q.t) { spawnEn(q.f); S.spawnQ.splice(i, 1); } }
    // Spieler
    let mx = J.dx, mz = J.dy; if (keys['a'] || keys['arrowleft']) mx = -1; if (keys['d'] || keys['arrowright']) mx = 1; if (keys['w'] || keys['arrowup']) mz = -1; if (keys['s'] || keys['arrowdown']) mz = 1;
    if (S.auto) { const a = autoMove(); mx = a[0]; mz = a[1]; }
    const ml = Math.hypot(mx, mz), moving = ml > .18;
    if (moving) { const k = Math.min(1, ml); const sl = P.slowT > 0 ? .62 : 1; P.vx = mx / ml * ST.spd * k * sl; P.vz = mz / ml * ST.spd * k * sl; P.face = Math.atan2(P.vz, P.vx); } else { P.vx = P.vz = 0; }
    P.x = clamp(P.x + P.vx * dt, -HW + P.r, HW - P.r); P.z = clamp(P.z + P.vz * dt, -HD + P.r - (S.door && Math.abs(P.x) < 1 ? 1 : 0), HD - P.r);
    pushOut(P, P.r); if (P.slowT > 0) P.slowT -= dt;
    if (P.inv > 0) P.inv -= dt;
    if (ST.rgn > 0) P.hp = Math.min(P.max, P.hp + P.max * ST.rgn * dt * 2);
    const anyE = S.en.some(e => !e.dead);
    if (!moving && anyE) { P.atk -= dt * 1000; if (P.atk <= 0) { throwRocks(); P.atk = ST.cd * (buf('raserei') ? .5 : 1); } } else if (moving) P.atk = Math.min(P.atk, 160);
    // Feuerkreis
    if (ST.fire) { S.orbA += dt * 3.2; const n = ST.fire; while (orbs.length < n) { const o = { m: use3d ? new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), fireMat) : null, hitT: {} }; if (o.m) { o.m.add(glow('#ff7a1a', 1, .9)); scene.add(o.m); } orbs.push(o); }
      orbs.forEach((o, i) => { const a = S.orbA + i / n * TAU; o.x = P.x + Math.cos(a) * 1.5; o.z = P.z + Math.sin(a) * 1.5; if (o.m) o.m.position.set(o.x, .7, o.z); for (const e of S.en) { if (e.dead) continue; if (Math.hypot(e.x - o.x, e.z - o.z) < e.r + .25 && S.t - (o.hitT[e.id] || 0) > .5) { o.hitT[e.id] = S.t; hitEn(e, ST.dmg * .55, 'fire'); } } }); }
    // Blitz
    if (ST.bolt && anyE) { S.boltT -= dt; if (S.boltT <= 0) { S.boltT = 2.5 / ST.bolt * 1.2; const alive_ = S.en.filter(e => !e.dead); const e = alive_[Math.floor(Math.random() * alive_.length)]; if (e) { hitEn(e, ST.dmg * 1.4, 'bolt'); boltFx(e.x, e.z); } } }
    // Steine
    for (let i = S.rocks.length - 1; i >= 0; i--) {
      const r = S.rocks[i]; r.x += r.vx * dt; r.z += r.vz * dt; r.ttl -= dt; let gone = r.ttl <= 0;
      if (Math.abs(r.x) > HW - .1 || Math.abs(r.z) > HD - .1) { if (r.wb > 0) { r.wb--; if (Math.abs(r.x) > HW - .1) r.vx = -r.vx; else r.vz = -r.vz; r.x = clamp(r.x, -HW + .12, HW - .12); r.z = clamp(r.z, -HD + .12, HD - .12); } else gone = true; }
      if (!gone) { const ob = inObs(r.x, r.z, .14); if (ob) { if (r.wb > 0) { r.wb--; const nx = r.x - ob.x, nz = r.z - ob.z, d = Math.hypot(nx, nz) || 1, vn = (r.vx * nx + r.vz * nz) / d; r.vx -= 2 * vn * nx / d; r.vz -= 2 * vn * nz / d; r.x = ob.x + nx / d * (ob.r + .15); r.z = ob.z + nz / d * (ob.r + .15); } else { gone = true; poof(r.x, r.z, '#a08a70', 4); } } }
      if (!gone) for (const e of S.en) {
        if (e.dead || r.hit.has(e) || e.st === 'gone' || S.t < e.spawnT + .4) continue;
        if (Math.hypot(e.x - r.x, e.z - r.z) < e.r + .2) {
          r.hit.add(e); hitEn(e, ST.dmg, 'rock'); e.kb = .08; e.vx = r.vx * .25; e.vz = r.vz * .25;
          if (r.bnc > 0) { r.bnc--; const n = nearest(r.x, r.z, e); if (n && !r.hit.has(n)) { const a = Math.atan2(n.z - r.z, n.x - r.x), s = Math.hypot(r.vx, r.vz); r.vx = Math.cos(a) * s; r.vz = Math.sin(a) * s; r.ttl = 1; continue; } }
          if (!ST.pierce) { gone = true; break; }
        }
      }
      if (gone) { if (r.m) scene.remove(r.m); S.rocks.splice(i, 1); } else if (r.m) { r.m.position.set(r.x, .7, r.z); r.m.rotation.x += dt * 14; r.m.rotation.y += dt * 9; }
    }
    // Gegner
    const tf = buf('zeit') ? .5 : 1;
    for (const e of S.en) {
      if (e.dead) continue; if (e.flash > 0) e.flash -= dt; if (e.slow > 0) e.slow -= dt;
      if (S.t > e.spawnT + .55) think(e, dt);
      e.x = clamp(e.x + e.vx * dt * tf, -HW + e.r, HW - e.r); e.z = clamp(e.z + e.vz * dt * tf, -HD + e.r, HD - e.r);
      if (e.beh !== 'fly' && pushOut(e, e.r, dt * .9 * tf) && e.st === 'dash') { e.st = 'idle'; e.t = S.t + 1.2; shake = .22; poof(e.x, e.z, '#a08a70', 8); }
      if (e.st === 'dash' && (Math.abs(e.x) >= HW - e.r - .01 || Math.abs(e.z) >= HD - e.r - .01)) { e.st = 'idle'; e.t = S.t + 1.2; shake = .2; }
    }
    // Abstand zwischen Gegnern
    for (let i = 0; i < S.en.length; i++) for (let j = i + 1; j < S.en.length; j++) { const a = S.en[i], b = S.en[j]; if (a.dead || b.dead) continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), m = a.r + b.r; if (d < m && d > .001) { const k = (m - d) / 2 / d; a.x -= dx * k; a.z -= dz * k; b.x += dx * k; b.z += dz * k; } }
    // Gegner-Geschosse
    for (let i = S.bul.length - 1; i >= 0; i--) {
      const b = S.bul[i]; b.x += b.vx * dt * tf; b.z += b.vz * dt * tf; b.ttl -= dt * tf; let gone = b.ttl <= 0 || Math.abs(b.x) > HW || Math.abs(b.z) > HD; if (!gone && S.obs.length && inObs(b.x, b.z, b.r * .5)) { gone = true; poof(b.x, b.z, '#c8b8a8', 3); }
      const d = Math.hypot(P.x - b.x, P.z - b.z);
      if (!gone && d < P.r + b.r) { hurtP(b.dmg, null); gone = true; }
      else if (d < 1.1) b.near = true;
      if (gone) { if (b.near && d >= P.r + b.r && Math.random() < .25) dodge(); if (b.m) scene.remove(b.m); S.bul.splice(i, 1); } else if (b.m) b.m.position.set(b.x, .6, b.z);
    }
    hazStep(dt); chestStep(dt);
    for (let i = S.runes.length - 1; i >= 0; i--) { const r = S.runes[i]; if (Math.hypot(P.x - r.x, P.z - r.z) < .8) { takeRune(r); if (r.m) scene.remove(r.m.g); S.runes.splice(i, 1); } }
    if (buf('meteor') && anyE) { S.metT -= dt; if (S.metT <= 0) { S.metT = .62; const al = S.en.filter(e => !e.dead); const e = al[Math.floor(Math.random() * al.length)]; if (e) { const t = addTel('circle', { x: e.x, z: e.z, r: 1 }, .45, t => { shake = Math.max(shake, .22); poof(t.x, t.z, '#ff6a2a', 12); sparkle(t.x, t.z, '#ff8a2a', 2.4, .3); for (const k of S.en) if (!k.dead && Math.hypot(k.x - t.x, k.z - t.z) < t.r + k.r) hitEn(k, ST.dmg * 2.2, 'met'); }, '#ff8a2a'); t.fr = 1; meteorFx(e.x, e.z, .45); } } }
    if (buf('wirbel')) {
      S.wA = (S.wA || 0) + dt * 6;
      while (wrl.length < 3) { const m = use3d ? new THREE.Mesh(rockGeo_, rockMat) : null; if (m) { m.scale.setScalar(2.4); scene.add(m); } wrl.push({ m, hitT: {} }); }
      wrl.forEach((o, i) => { const a = S.wA + i / 3 * TAU; o.x = P.x + Math.cos(a) * 1.9; o.z = P.z + Math.sin(a) * 1.9; if (o.m) { o.m.position.set(o.x, .6, o.z); o.m.rotation.x += dt * 9; }
        for (const e of S.en) { if (e.dead) continue; if (Math.hypot(e.x - o.x, e.z - o.z) < e.r + .42 && S.t - (o.hitT[e.id] || 0) > .35) { o.hitT[e.id] = S.t; hitEn(e, ST.dmg * .7, 'wir'); e.kb = .1; const ka = Math.atan2(e.z - P.z, e.x - P.x); e.vx = Math.cos(ka) * 6; e.vz = Math.sin(ka) * 6; } }
        for (const b of S.bul) if (Math.hypot(b.x - o.x, b.z - o.z) < .55) b.ttl = 0; });
    } else if (wrl.length) { wrl.forEach(o => o.m && scene.remove(o.m)); wrl.length = 0; }
    // Warnzeichen
    for (let i = S.tel.length - 1; i >= 0; i--) { const t = S.tel[i], p = (S.t - t.t0) / t.dur; if (t.m) t.m.material.opacity = .18 + .45 * Math.min(1, p) * (.75 + .25 * Math.sin(S.t * 30)); if (p >= 1) { if (t.m) scene.remove(t.m); S.tel.splice(i, 1); t.cb && t.cb(t); } }
    // Sammelsachen
    for (let i = S.pick.length - 1; i >= 0; i--) { const p = S.pick[i]; const d = Math.hypot(P.x - p.x, P.z - p.z); if (S.clear || d < 2) { p.x += (P.x - p.x) * Math.min(1, dt * 8); p.z += (P.z - p.z) * Math.min(1, dt * 8); } if (d < .6) { if (p.k === 'heart') { P.hp = Math.min(P.max, P.hp + P.max * .12); num(P.x, P.z, '+❤', 'hl'); } else { cfg.onCoin && cfg.onCoin(); num(P.x, P.z, '+💰', 'co'); } if (p.m) scene.remove(p.m); S.pick.splice(i, 1); } else if (p.m) { p.m.position.set(p.x, .35 + Math.sin(S.t * 5 + i) * .08, p.z); p.m.rotation.y += dt * 3; } }
    // Welle / Raum fertig
    if (!S.clear && !S.spawnQ.some(q => q.wave === S.wave) && !S.en.some(e => !e.dead)) {
      if (S.wave + 1 < S.waves) { S.wave++; S.spawnQ.forEach(q => { if (q.wave === S.wave) q.t = S.t + .8 + Math.random() * .5; }); msg('Nächste Welle!', '#ffb43a'); }
      else if (!S.spawnQ.length) roomClear();
    }
    if (S.door && P.z < -HD + 1 && Math.abs(P.x) < 1.2) nextRoom();
    // Effekte
    for (let i = S.fx.length - 1; i >= 0; i--) { const f = S.fx[i]; f.ttl -= dt; if (f.fall) { const k = Math.max(0, f.ttl / f.t0); f.m.position.set(f.x + 1.5 * k, .3 + 6.7 * k, f.z - 1 * k); f.m.rotation.x += dt * 8; } else if (f.ring) { const k = 1 - f.ttl / f.t0; f.m.scale.setScalar(1 + k * 16); f.m.material.opacity = .8 * (1 - k); } else if (f.bolt) { f.m.material.opacity = Math.max(0, f.ttl * 4); } else { f.vy -= 14 * dt; f.m.position.x += f.vx * dt; f.m.position.y = Math.max(.05, f.m.position.y + f.vy * dt); f.m.position.z += f.vz * dt; f.m.scale.setScalar(Math.max(.1, f.ttl * 2)); } if (f.ttl <= 0) { scene.remove(f.m); S.fx.splice(i, 1); } }
  }
  function boltFx(x, z) { shake = Math.max(shake, .12); if (!use3d) return; const m = new THREE.Mesh(new THREE.CylinderGeometry(.06, .12, 6, 6), new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 1 })); m.position.set(x, 3, z); scene.add(m); S.fx.push({ m, bolt: 1, ttl: .22 }); poof(x, z, '#9fd8ff', 6); }
  function roomClear(tr) {
    S.clear = true; S.bul.forEach(b => b.m && scene.remove(b.m)); S.bul.length = 0; clearTel();
    cfg.onRoomClear && cfg.onRoomClear(S.room, S.room >= S.rooms);
    if (S.room >= S.rooms) { setTimeout2(1.1, () => finish(true)); msg('🏆 GESCHAFFT!', '#ffd23a'); return; }
    S.door = true; if (!tr) msg('Tür offen! ⬆', '#7ad36a');
    if (doorM) { doorGlow.material.opacity = .9; }
  }
  function nextRoom() {
    if (!S.door || S.over) return; S.door = false; setPause(true);
    const go = () => { S.room++; ST = st(); P.max = Math.round(cfg.base.hp * (1 + .25 * (sk.hp || 0)) * Math.pow(.85, sk.titan || 0)); P.hp = Math.min(P.hp, P.max); for (const e of S.en) if (e.o) scene.remove(e.o.g); S.en.length = 0; S.pick.forEach(p => p.m && scene.remove(p.m)); S.pick.length = 0; spawnRoom(); setPause(false); };
    cfg.onDoor ? cfg.onDoor(S.room, { hp: P.hp, max: P.max }, (heal) => { if (heal) P.hp = Math.min(P.max * (1 + .25), P.hp + heal); ST = st(); go(); }) : go();
  }
  function die() {
    if (S.over) return; S.over = true; msg('💥 Besiegt!', '#ff5a4a'); shake = .5;
    setTimeout(() => { if (!alive) return; cfg.onDeath ? cfg.onDeath(() => { S.over = false; P.hp = Math.round(P.max * .5); P.inv = 2.5; S.bul.forEach(b => b.m && scene.remove(b.m)); S.bul.length = 0; clearTel(); setPause(false); msg('❤️ Weiter geht’s!', '#7ad36a'); }, () => finish(false)) : finish(false); }, 900);
  }
  function finish(win, quit) { if (!alive) return; S.over = true; const r = { win, quit, hp: Math.max(0, P.hp), max: P.max, room: S.room, kills: S.kills, hits: S.hitTaken, dmg: S.dmgDone }; cfg.onEnd && cfg.onEnd(r); }
  // KI für Auto-Kampf: Geschossen und Warnzeichen ausweichen, sonst stehen und werfen
  let aiMv = 0, aiRest = 0;
  function autoMove() {
    let fx = 0, fz = 0, danger = 0;
    for (const b of S.bul) { const dx = P.x - b.x, dz = P.z - b.z, d = Math.hypot(dx, dz); if (d > 2.2) continue; const ap = -(dx * b.vx + dz * b.vz) / (d * Math.hypot(b.vx, b.vz) || 1); if (ap < .3) continue; const sx = -b.vz, sz = b.vx, sd = Math.sign(dx * sx + dz * sz) || 1, w = (2.2 - d) / 2.2; fx += sx / Math.hypot(sx, sz) * sd * w * 2.5; fz += sz / Math.hypot(sx, sz) * sd * w * 2.5; danger = Math.max(danger, w); }
    for (const t of S.tel) { if (t.fr) continue; const left = t.dur - (S.t - t.t0); if (t.kind === 'circle') { const dx = P.x - t.x, dz = P.z - t.z, d = Math.hypot(dx, dz) || .1; if (d < t.r + .9) { fx += dx / d * 2.4; fz += dz / d * 2.4; danger = 1; } } else { const nx = -Math.sin(t.a), nz = Math.cos(t.a), along = (P.x - t.x) * Math.cos(t.a) + (P.z - t.z) * Math.sin(t.a), side = (P.x - t.x) * nx + (P.z - t.z) * nz; if (along > -1 && along < t.len + 1 && Math.abs(side) < t.w + .8) { fx += nx * Math.sign(side || 1) * 2.4; fz += nz * Math.sign(side || 1) * 2.4; danger = 1; } } }
    for (const e of S.en) { if (e.dead) continue; const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz) || .1; if (d < e.r + 1.1) { fx += dx / d * 1.6; fz += dz / d * 1.6; danger = Math.max(danger, .7); } }
    for (const h of S.haz) { const act = h.type !== 'spike' || h.warn || h.up; if (!act) continue; const dx = P.x - h.x, dz = P.z - h.z, d = Math.hypot(dx, dz) || .1; if (d < h.r + 1) { fx += dx / d * 2.2; fz += dz / d * 2.2; danger = 1; } }
    const todo = S.chests.find(c => !c.open) || S.runes[0];
    if (todo && (S.clear || !S.en.some(e => !e.dead))) { fx = todo.x - P.x; fz = (todo.z + (todo.open === false ? .9 : 0)) - P.z; danger = 1; }
    else if (S.door) { fx = -P.x; fz = -3; danger = 1; }
    else if (!S.en.some(e => !e.dead) && S.pick.length) { const p = S.pick[0]; fx = p.x - P.x; fz = p.z - P.z; danger = 1; }
    if (P.x < -HW + .9) fx += .9; if (P.x > HW - .9) fx -= .9; if (P.z < -HD + 1.4) fz += .9; if (P.z > HD - .9) fz -= .9;
    if (P.sp >= P.spMax && S.en.some(e => !e.dead && Math.hypot(e.x - P.x, e.z - P.z) < 4)) special();
    if (P.hp < P.max * .3 && cfg.potions && cfg.potions() > 0) potion();
    const l = Math.hypot(fx, fz);
    if (l < .35 || danger < .25) { aiMv = 0; return [0, 0]; }
    aiMv += 1 / 60; if (aiMv > 1.1 && danger < .9) { aiRest = .45; aiMv = 0; } if (aiRest > 0) { aiRest -= 1 / 60; return [0, 0]; }
    return [fx / Math.max(1, l), fz / Math.max(1, l)];
  }

  // ---------- Zeichnen ----------
  function size() {
    const w = wrap.clientWidth || 360, h = wrap.clientHeight || 600;
    if (use3d) { renderer.setSize(w, h, false); cam.aspect = w / h; camD = (RW + 1.4) / 2 / Math.tan(cam.fov / 2 * Math.PI / 180) / cam.aspect * 1.02; cam.updateProjectionMatrix(); placeCam(1); }
    else { c2d.width = w * Math.min(2, devicePixelRatio || 1); c2d.height = h * Math.min(2, devicePixelRatio || 1); c2d.style.width = w + 'px'; c2d.style.height = h + 'px'; }
  }
  let camD = 14, camZ = 0;
  function placeCam(k) { const tz = clamp(P.z * .62, -HD + 5.2, HD - 4.1); camZ += (tz - camZ) * k; cam.position.set(Math.sin(S.t * 70) * (shake > 0 ? shake * .3 : 0), camD * .76, camZ + camD * .66); cam.lookAt(cam.position.x * .5, 0, camZ - .9); }
  function sc2() { const w = wrap.clientWidth || 360, h = wrap.clientHeight || 600; return Math.min(w / (RW + 1), h / (RD + 1.5)); }
  const ro = new ResizeObserver(size); ro.observe(wrap); size();
  function draw(dt) {
    const sh = shake > 0 ? shake * .35 : 0; shake = Math.max(0, shake - dt * 1.6);
    if (use3d) {
      // Golem
      pl.position.set(P.x, 0, P.z); const tgtR = -P.face + Math.PI / 2; let dr = tgtR - pl.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); pl.rotation.y += dr * Math.min(1, dt * 14);
      const mv = Math.hypot(P.vx, P.vz) > .1, wt = S.t * 9;
      if (golR) {
        const [L, Ar] = golR.arms, th = S.t - P.throwT, thk = th < .3 ? Math.sin(th / .3 * Math.PI) : 0;
        golR.legs && golR.legs.forEach((l, i) => l.rotation.x = mv ? Math.sin(wt + i * Math.PI) * .6 : 0);
        L.sh.rotation.set(mv ? Math.sin(wt + Math.PI) * .5 : -.15, 0, .15); Ar.sh.rotation.set(mv ? Math.sin(wt) * .5 - thk * 2.4 : -.3 - thk * 2.6, 0, -.15); Ar.fore.rotation.x = -.4 - thk * .8;
        pl.position.y = mv ? Math.abs(Math.sin(wt)) * .08 : 0;
        if (golR.core) golR.core.material.emissiveIntensity = 2 + (P.sp >= P.spMax ? Math.sin(S.t * 8) * 1.5 + 1.5 : 0);
      }
      pl.visible = !(P.inv > 0 && S.t - P.hurtT < .85 && Math.floor(S.t * 18) % 2 === 0);
      if (petG) { const a = S.t * 1.3; petG.position.set(P.x + Math.cos(a) * 1.1 - .4, .3 + Math.sin(S.t * 3) * .1, P.z + .8); if (petA) petA(S.t); }
      // Gegner
      for (const e of S.en) {
        if (e.dead || !e.o) continue; const g = e.o.g, age = S.t - e.spawnT;
        g.position.set(e.x, e.st === 'hop' ? Math.sin(Math.min(1, (e.t - S.t) / .45) * Math.PI) * .6 : (e.beh === 'fly' ? .6 + Math.sin(S.t * 6) * .15 : 0), e.z);
        g.rotation.y = -e.face + Math.PI / 2;
        const tell = e.tell && S.t < e.tell, wind = e.st === 'wind';
        const sc = Math.min(1, age / .4) * (tell || wind ? 1 + Math.sin(S.t * 40) * .06 : 1) * (e.st === 'hop' ? 1.05 : 1);
        const q = e.sq > 0 ? (e.sq -= dt, Math.max(0, e.sq) / .16) : 0;
        g.scale.set(sc * (1 + q * .22), sc * (e.beh === 'hop' && e.st !== 'hop' ? .9 + Math.sin(S.t * 6) * .05 : 1) * (1 - q * .2), sc * (1 + q * .22));
        g.visible = e.st !== 'gone';
        const fl = e.flash > 0 ? 1 : 0, rg = tell || wind ? .6 + Math.sin(S.t * 30) * .4 : 0;
        if (e._fl !== fl + rg) { e._fl = fl + rg; for (const [m, b, i] of e.o.mats) { if (fl) { m.emissive.set('#ffffff'); m.emissiveIntensity = 1.2; } else if (rg) { m.emissive.set('#ff2a1a'); m.emissiveIntensity = rg; } else { m.emissive.copy(b); m.emissiveIntensity = i; } } }
      }
      if (doorGlow && S.door) { doorGlow.material.opacity = .6 + Math.sin(S.t * 5) * .3; doorM.position.y = Math.min(3.6, doorM.position.y + dt * 3); }
      if (env) env.update(S.t, dt);
      if (plight) { plight.position.set(P.x, 2.6, P.z + .9); plight.color.set(buf('koloss') ? '#ffd23a' : '#ffd8a8'); }
      if (kolG) { const on = buf('koloss'); kolG.material.opacity += ((on ? .8 : 0) - kolG.material.opacity) * Math.min(1, dt * 8); const k = on ? 1.15 : 1; pl.scale.setScalar(pl.scale.x + (k - pl.scale.x) * Math.min(1, dt * 8)); }
      for (const sp of SPK) { if (!sp.on) continue; sp.t += dt; const k = sp.t / .17; if (k >= 1) { sp.on = false; sp.m.material.opacity = 0; continue; } sp.m.scale.setScalar(sp.s * (.45 + k)); sp.m.material.opacity = 1 - k; }
      for (let i = S.dying.length - 1; i >= 0; i--) { const d = S.dying[i]; d.t += dt; const k = d.t / .28; if (k >= 1) { scene.remove(d.g); S.dying.splice(i, 1); continue; } d.g.scale.set(1 + k * .5, Math.max(.05, 1 - k), 1 + k * .5); d.g.rotation.y += dt * 12; d.g.position.y += dt * 1.5; }
      for (const r of S.runes) if (r.m) { r.m.gem.rotation.y += dt * 2.5; r.m.gem.position.y = .8 + Math.sin(S.t * 3 + r.x) * .12; r.m.ring.rotation.z += dt; }
      placeCam(Math.min(1, dt * 4));
      bloom.render(scene, cam);
    } else draw2d(sh);
  }
  function draw2d(sh) {
    const W = c2d.width, H = c2d.height, k = (c2d.width / (wrap.clientWidth || 1)), s = sc2() * k, ox = W / 2 + Math.sin(S.t * 70) * sh * 20, oz = H / 2;
    const X = x => ox + x * s, Z = z => oz + z * s; const g = cx2;
    g.fillStyle = T.fog; g.fillRect(0, 0, W, H); g.fillStyle = T.fl; g.fillRect(X(-HW), Z(-HD), RW * s, RD * s); g.strokeStyle = T.wall; g.lineWidth = s * .4; g.strokeRect(X(-HW), Z(-HD), RW * s, RD * s);
    g.fillStyle = S.door ? '#ffd27a' : '#5a3a20'; g.fillRect(X(-1.1), Z(-HD) - s * .4, 2.2 * s, s * .4);
    for (const t of S.tel) { g.fillStyle = 'rgba(255,58,58,.3)'; if (t.kind === 'circle') { g.beginPath(); g.arc(X(t.x), Z(t.z), t.r * s, 0, TAU); g.fill(); } else { g.save(); g.translate(X(t.x), Z(t.z)); g.rotate(t.a); g.fillRect(0, -t.w * s / 2, t.len * s, t.w * s); g.restore(); } }
    for (const h of S.haz) { g.fillStyle = h.type === 'spike' ? (h.up ? '#c8d0d8' : h.warn ? 'rgba(255,60,40,.6)' : '#4a4640') : h.type === 'lava' ? '#ff5a10' : '#6aff3a'; if (h.type === 'spike') g.fillRect(X(h.x - .6), Z(h.z - .6), 1.2 * s, 1.2 * s); else { g.beginPath(); g.arc(X(h.x), Z(h.z), h.r * s, 0, TAU); g.fill(); } }
    for (const o of S.obs) { g.fillStyle = o.open !== undefined ? (o.open ? '#6a4a2a' : '#c8872a') : T.wall; g.beginPath(); g.arc(X(o.x), Z(o.z), o.r * s, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 2; g.stroke(); }
    for (const r of S.runes) { g.fillStyle = RUNES[r.k][2]; g.beginPath(); g.arc(X(r.x), Z(r.z), .3 * s, 0, TAU); g.fill(); }
    for (const p of S.pick) { g.fillStyle = p.k === 'heart' ? '#ff4a6a' : '#ffd23a'; g.beginPath(); g.arc(X(p.x), Z(p.z), .2 * s, 0, TAU); g.fill(); }
    for (const e of S.en) { if (e.dead || e.st === 'gone') continue; const im = img('m' + e.type + e.c, cfg.monSVG && cfg.monSVG(e)), r = e.h * s * .75; if (im) g.drawImage(im, X(e.x) - r, Z(e.z) - r * 1.4, r * 2, r * 2 * .72 * 1.4); else { g.fillStyle = e.c; g.beginPath(); g.arc(X(e.x), Z(e.z), e.r * s, 0, TAU); g.fill(); } if (e.flash > 0) { g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(X(e.x), Z(e.z), e.r * s, 0, TAU); g.fill(); } }
    for (const r of S.rocks) { g.fillStyle = '#9a8a78'; g.beginPath(); g.arc(X(r.x), Z(r.z), .18 * s, 0, TAU); g.fill(); }
    for (const b of S.bul) { g.fillStyle = '#ff6a3a'; g.beginPath(); g.arc(X(b.x), Z(b.z), b.r * s, 0, TAU); g.fill(); }
    for (const o of orbs) { g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(X(o.x || 0), Z(o.z || 0), .2 * s, 0, TAU); g.fill(); }
    const gi = img('golem', cfg.golemSVG && cfg.golemSVG()); const gr = .9 * s; if (gi) g.drawImage(gi, X(P.x) - gr, Z(P.z) - gr * 1.5, gr * 2, gr * 2); else { g.fillStyle = '#8a7a6a'; g.beginPath(); g.arc(X(P.x), Z(P.z), P.r * s, 0, TAU); g.fill(); }
  }
  function updHud() {
    const hp = Math.max(0, P.hp); $('arHpB').style.width = (hp / P.max * 100) + '%'; $('arHpT').textContent = fmtN(Math.ceil(hp)) + ' / ' + fmtN(P.max);
    $('arRoom').innerHTML = `Raum <b>${S.room}</b>/${S.rooms}`;
    const r = 119.4, f = P.sp / P.spMax; $('arSpR').style.strokeDashoffset = r * (1 - f); $('arSp').classList.toggle('rdy', f >= 1);
    const pn = cfg.potions ? cfg.potions() : 0; $('arPotN').textContent = pn; $('arPot').classList.toggle('off', pn <= 0);
    if (S.boss && !S.boss.dead) { $('arBoss').hidden = false; $('arBossN').textContent = S.boss.n; $('arBossB').style.width = Math.max(0, S.boss.hp / S.boss.max * 100) + '%'; } else $('arBoss').hidden = true;
  }
  function skBar() { $('arSk').innerHTML = Object.keys(sk).filter(k => SK[k] && k !== 'heal').map(k => `<span>${SK[k][0]}${sk[k] > 1 ? `<sub>${sk[k]}</sub>` : ''}</span>`).join(''); }
  function frame(now) {
    if (!alive) return; if (!el.isConnected) { destroy(); return; }
    requestAnimationFrame(frame);
    const ms = now - last; last = now; if (use3d) perfFrame(ms, renderer, pst);
    if (document.hidden) return;
    let dt = Math.min(.05, ms / 1000);
    if (S.hs > 0 && !S.paused) { S.hs -= dt; } else if (!S.paused) { acc += dt * (cfg.speed || 1); let n = 0; while (acc >= 1 / 60 && n < 8) { step(1 / 60); acc -= 1 / 60; n++; } }
    draw(dt); updHud(); bufHud();
  }
  function destroy() {
    if (!alive) return; alive = false; ro.disconnect(); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku);
    if (renderer) { scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { } }
    wrap.remove();
  }
  const fmtN = cfg.fmt || (n => String(n));
  skBar(); spawnRoom(); requestAnimationFrame(frame);
  return {
    destroy, pause: () => setPause(true), resume: () => setPause(false), state: S, P, special, potion,
    setSkills(s) { Object.assign(sk, s); ST = st(); skBar(); },
    get alive() { return alive; }
  };
}
