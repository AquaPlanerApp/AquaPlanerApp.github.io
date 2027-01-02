// Kleine, rundliche Werkstatt-Figuren: Mechaniker und Passanten.
import * as T from '../three.js';
import { Batch, rbox, cyl, rcyl, sph, tor, caps, box } from './geo.js';
import { solid, metal } from './materials.js';

const SKIN = [0xf6c9a0, 0xe0a878, 0xb9794d, 0x8a5636, 0xffdcc0], HAIR = [0x3a2418, 0x1b1a1f, 0xc98a3c, 0xa8452c, 0xd9d4cc];
export const OUTFITS = {
  classic: { de: 'Blaumann', en: 'Classic', gems: 0, body: 0x2f7fe0, shirt: 0xffd23e, hat: 'cap', hatC: 0xff5a3c },
  racing: { de: 'Rennteam', en: 'Race crew', gems: 40, body: 0xe23b3b, shirt: 0xffffff, hat: 'helmet', hatC: 0xe23b3b },
  cowboy: { de: 'Cowboy', en: 'Cowboy', gems: 60, body: 0x8b5a34, shirt: 0xe9d3a4, hat: 'cowboy', hatC: 0x9a6636 },
  space: { de: 'Astronaut', en: 'Astronaut', gems: 90, body: 0xeef2f6, shirt: 0xff8a2a, hat: 'space', hatC: 0xeef2f6 },
  royal: { de: 'Boss', en: 'Boss', gems: 140, body: 0x3a2d5c, shirt: 0xffc83a, hat: 'crown', hatC: 0xffc83a }
};
export const TOOLS = {
  wrench: b => b.add(rbox(.035, .2, .03, .01), 0xc9d0d8, 0, -.1, 0).add(tor(.04, .016, 5, 10, 4.6), 0xc9d0d8, 0, -.22, 0, 0, 0, -.7),
  gun: b => b.add(rbox(.06, .07, .17, .02), 0xff8a1f, 0, -.05, .07).add(cyl(.016, .016, .08, 8), 0x9aa4b0, 0, -.05, .19, Math.PI / 2).add(rbox(.04, .09, .04, .012), 0x22262e, 0, -.0, .02),
  sponge: b => b.add(rbox(.13, .07, .09, .025), 0xffd23e, 0, -.05, .02),
  polisher: b => b.add(cyl(.085, .085, .03, 14), 0xffffff, 0, -.12, .04).add(rbox(.07, .07, .16, .025), 0x2fbf71, 0, -.06, .02),
  torch: b => b.add(cyl(.018, .018, .2, 8), 0xe8b04a, 0, -.06, .08, 1.1).add(cyl(.012, .02, .05, 8), 0x6fd6ff, 0, -.11, .18, 1.1),
  tablet: b => b.add(rbox(.16, .2, .02, .01), 0x22262e, 0, -.04, .05, -.5).add(box(.13, .16, .004), 0x49e0ff, 0, -.035, .062, -.5),
  hose: b => b.add(cyl(.03, .05, .2, 10), 0x22262e, 0, -.06, .1, 1.2),
  spray: b => b.add(rbox(.05, .07, .12, .015), 0xc9d0d8, 0, -.05, .05).add(cyl(.04, .03, .08, 10), 0xe5383b, 0, .03, .03)
};
const toolGeo = {}; for (const k in TOOLS) { const b = new Batch(); TOOLS[k](b); toolGeo[k] = b.build({ ao: 0 }); }

export class Person extends T.Group {
  constructor(o = {}) {
    super(); this.o = o; this.t = Math.random() * 9; this.rig = new T.Group(); this.add(this.rig);
    const mk = (pivot) => { const g = new T.Group(); g.position.set(...pivot); const m = new T.Mesh(undefined, solid); m.castShadow = true; g.add(m); g.m = m; return g; };
    this.torso = mk([0, .25, 0]); this.rig.add(this.torso);
    this.armL = mk([0, .28, .17]); this.armR = mk([0, .28, -.17]); this.torso.add(this.armL, this.armR);
    this.legL = mk([0, .25, .075]); this.legR = mk([0, .25, -.075]); this.rig.add(this.legL, this.legR);
    this.tool = new T.Mesh(undefined, metal); this.tool.position.set(.02, -.2, 0); this.tool.rotation.y = Math.PI / 2; this.tool.visible = false; this.armR.add(this.tool);
    this.pose = 'idle'; this.dress(o);
  }
  dress(o) {
    Object.assign(this.o, o); o = this.o; const s = o.seed || 0, skin = SKIN[s % 5], hair = HAIR[(s * 3 + 1) % 5], f = OUTFITS[o.outfit] || { body: o.body, shirt: o.shirt, hat: o.hat, hatC: o.hatC };
    const b = new Batch(), H = .6, glove = o.ped ? skin : 0xf7f3e8;
    // Körper: birnenförmiger Overall mit Latz und Trägern
    b.add(sph(.17, 14, 10), f.body, 0, .1, 0, 0, 0, 0, [.95, .95, 1.08]).add(sph(.145, 14, 10), f.shirt, 0, .23, 0, 0, 0, 0, [.95, 1, 1.08]);
    if (!o.ped) { b.add(rbox(.05, .16, .17, .025), f.body, .118, .2, 0, 0, 0, .12); for (const z of [-.085, .085]) b.add(rbox(.2, .025, .035, .01), f.body, .02, .335, z, 0, 0, -.15).add(sph(.014, 6, 5), 0xffd76a, .145, .27, z); b.add(rbox(.02, .05, .08, .008), 0xffffff, .15, .2, 0, 0, 0, .12); }
    // Kopf mit Gesicht (schaut nach +x)
    b.add(sph(.215, 18, 14), skin, 0, H, 0, 0, 0, 0, [.98, .95, 1.02]);
    for (const z of [-.075, .075]) { b.add(sph(.032, 10, 8), 0x20222b, .192, H + .02, z, 0, 0, 0, [.5, 1.25, 1]).add(sph(.011, 6, 5), 0xffffff, .208, H + .038, z + .01).add(sph(.035, 8, 6), 0xf58f7f, .172, H - .055, z * 1.65, 0, 0, 0, [.4, .7, 1]); b.add(rbox(.02, .014, .06, .006), hair, .195, H + .085, z, z > 0 ? .15 : -.15); }
    b.add(sph(.032, 8, 7), skin, .215, H - .02, 0).add(sph(.045, 8, 6), skin, 0, H, .215).add(sph(.045, 8, 6), skin, 0, H, -.215);
    const face = o.face ?? s % 5;
    if (face === 1) b.add(caps(.024, .07, 8), hair, .205, H - .062, 0, Math.PI / 2); // Schnurrbart
    else b.add(tor(.045, .01, 5, 10, 2.4), 0x8a3b35, .19, H - .05, 0, 0, Math.PI / 2, Math.PI + .37);
    if (face === 2 || o.specs) { for (const z of [-.075, .075]) b.add(tor(.048, .01, 5, 14), 0x22262e, .208, H + .02, z, 0, Math.PI / 2, 0); b.add(box(.01, .012, .05), 0x22262e, .215, H + .03, 0); }
    if (face === 3) b.add(sph(.16, 12, 9), hair, .05, H - .1, 0, 0, 0, 0, [.95, .7, 1.1]);
    // Haare und Kopfbedeckung
    b.add(sph(.222, 16, 12), hair, -.03, H + .035, 0, 0, 0, 0, [.95, .93, 1.0]);
    if (face === 4 || o.long) b.add(sph(.1, 10, 8), hair, -.24, H - .03, 0, 0, 0, 0, [.7, 1.3, .8]).add(sph(.035, 8, 6), 0xff5d8f, -.2, H + .06, 0);
    const c = f.hatC;
    if (f.hat === 'cap') b.add(sph(.232, 18, 10), c, -.005, H + .07, 0, 0, 0, .06, [1, .78, 1.02]).add(rcyl(.15, .025, .01, 18), c, .2, H + .1, 0, 0, 0, -.12, [1.1, 1, 1.1]).add(sph(.03, 8, 6), 0xffffff, 0, H + .25, 0).add(rcyl(.055, .02, .008, 12), 0xffffff, .2, H + .165, 0, 0, 0, -1.1);
    if (f.hat === 'helmet') b.add(sph(.26, 18, 13), c, -.02, H + .045, 0, 0, 0, 0, [1, .95, 1]).add(rbox(.5, .03, .07, .012), 0xffffff, -.02, H + .285, 0).add(sph(.215, 18, 14), skin, .055, H - .01, 0, 0, 0, 0, [.98, .8, .9]).add(rbox(.05, .07, .36, .02), 0x2b3a4f, .2, H + .165, 0, 0, 0, -.3);
    if (f.hat === 'cowboy') b.add(rcyl(.34, .025, .01, 22), c, 0, H + .12, 0, 0, 0, 0, [1.05, 1, .85]).add(rcyl(.19, .17, .06, 16), c, 0, H + .21, 0, 0, 0, 0, [1, 1, .9]).add(rcyl(.197, .035, .01, 16), 0x3a2418, 0, H + .15, 0, 0, 0, 0, [1, 1, .9]);
    if (f.hat === 'space') b.add(tor(.2, .04, 8, 20), c, 0, H - .16, 0, Math.PI / 2).add(rbox(.1, .26, .26, .04), 0xcfd6de, -.2, .2, 0).add(sph(.25, 18, 13), c, -.05, H + .03, 0).add(sph(.215, 18, 14), skin, .05, H - .01, 0, 0, 0, 0, [.95, .85, .92]).add(cyl(.01, .01, .12, 6), 0x9aa4b0, -.05, H + .3, .1).add(sph(.025, 8, 6), 0xff5a3c, -.05, H + .36, .1);
    if (f.hat === 'crown') { b.add(rcyl(.17, .07, .015, 18), c, 0, H + .2, 0); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; b.add(cyl(.0, .035, .1, 6), c, Math.cos(a) * .15, H + .27, Math.sin(a) * .15).add(sph(.018, 6, 5), 0xe5383b, Math.cos(a) * .15, H + .33, Math.sin(a) * .15); } }
    if (f.hat === 'beanie') b.add(sph(.232, 16, 10), c, -.02, H + .075, 0, 0, 0, 0, [1, .85, 1.02]).add(sph(.055, 8, 7), 0xffffff, -.02, H + .29, 0);
    this.torso.m.geometry = b.build({ ao: .2, aoH: .3, y0: -.1 });
    const arm = new Batch().add(caps(.05, .1, 9), f.shirt, 0, -.06, 0).add(sph(.062, 10, 8), glove, 0, -.18, 0); this.armL.m.geometry = this.armR.m.geometry = arm.build({ ao: 0 });
    const leg = new Batch().add(caps(.062, .08, 9), o.ped ? (o.legs || 0x3b4a66) : f.body, 0, -.08, 0).add(sph(.075, 12, 8), 0x2a2f38, .03, -.205, 0, 0, 0, 0, [1.35, .7, .95]); this.legL.m.geometry = this.legR.m.geometry = leg.build({ ao: 0 });
  }
  hold(k) { if (k === this._tool) return; this._tool = k; this.tool.visible = !!k; if (k) this.tool.geometry = toolGeo[k]; }
  update(dt, sp = 1) {
    this.t += dt * sp; const t = this.t, A = this.armL, B = this.armR, l = this.legL, r = this.legR, R = this.rig; let ax = 0, bx = 0, lx = 0, y = 0, lean = 0, tw = 0, oz = .14;
    switch (this.pose) {
      case 'walk': { const s = Math.sin(t * 11); ax = s * .9; bx = -s * .9; lx = -s * .85; y = Math.abs(Math.cos(t * 11)) * .035; lean = -.1; tw = s * .08; break; }
      case 'work': { const s = Math.sin(t * 13); ax = 1.15 + s * .25; bx = 1.3 - s * .5; lean = -.16 + Math.sin(t * 3) * .05; y = Math.abs(Math.sin(t * 6.5)) * .012; tw = Math.sin(t * 2.2) * .14; break; }
      case 'high': { const s = Math.sin(t * 12); ax = 2.5 + s * .15; bx = 2.6 - s * .35; lean = .08; tw = Math.sin(t * 2) * .12; break; }
      case 'rub': { ax = 1.3 + Math.sin(t * 9) * .4; bx = 1.3 + Math.cos(t * 9) * .4; tw = Math.sin(t * 9) * .16; lean = -.18; break; }
      case 'cheer': { const s = Math.abs(Math.sin(t * 8)); ax = bx = 2.9 - s * .3; oz = .5; y = s * .16; break; }
      case 'talk': { const s = Math.sin(t * 6), c = Math.cos(t * 6); ax = .75 + s * .35; bx = .55 - c * .3; oz = .32 + c * .08; y = Math.abs(s) * .012; lean = s * .035; tw = c * .09; break; } // gestikulieren beim Erklären
      case 'wave': { bx = 2.7; oz = .25 + Math.sin(t * 12) * .25; break; }
      default: { const s = Math.sin(t * 2.2); ax = s * .06; bx = -s * .06; y = s * .006; tw = Math.sin(t * .7) * .22; }
    }
    const k = Math.min(1, dt * 14); const L = (o, p, v) => { o[p] += (v - o[p]) * k; };
    L(A.rotation, 'z', ax); L(B.rotation, 'z', bx); A.rotation.x = -oz; B.rotation.x = oz; L(l.rotation, 'z', lx); L(r.rotation, 'z', -lx); R.position.y = y; L(this.torso.rotation, 'z', lean); this.torso.rotation.y = tw;
  }
}
