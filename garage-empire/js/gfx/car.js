// Fahrzeug-Instanz in der Szene: Modellgeometrie wird pro Typ einmal gebaut, Instanzen werden gepoolt.
import * as T from '../three.js';
import { buildCar } from './carFactory.js';
import { wheelGeo } from './wheels.js';
import { VBY } from '../data/vehicles.js';
import { paintMaterial, glass, wheelMat, metal, glow } from './materials.js';

const models = new Map();
export const getModel = id => { let m = models.get(id); if (!m) models.set(id, m = buildCar(VBY[id])); return m; };

let blobTex;
export function blobMaterial() {
  if (!blobTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 6, 32, 32, 32);
    g.addColorStop(0, 'rgba(8,12,24,.75)'); g.addColorStop(.55, 'rgba(8,12,24,.42)'); g.addColorStop(1, 'rgba(8,12,24,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    blobTex = new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  }
  return blobTex;
}
const blobGeo = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

export class Car extends T.Group {
  constructor(id) {
    super(); this.vid = id; const d = this.def = VBY[id], m = this.model = getModel(id);
    this.body = new T.Group(); this.add(this.body);
    this.mat = paintMaterial(d.colors[0], !!d.secret); this.u = this.mat.userData.u;
    const mk = (g, mt, sh) => { const q = new T.Mesh(g, mt); q.castShadow = sh; q.receiveShadow = false; this.body.add(q); return q; };
    this.paint = mk(m.paint, this.mat, true); mk(m.glass, glass, true); mk(m.detail, metal, false); mk(m.lights, glow, false);
    if (m.hood) { const h = mk(m.hood, this.mat, false); this.hood = new T.Group(); this.hood.position.set(...m.hinge); h.position.set(-m.hinge[0], -m.hinge[1], 0); this.hood.add(h); this.body.add(this.hood); }
    this.wheels = m.wheels.map(([x, y, z, flip, r, tw], i) => {
      const p = new T.Group(); p.position.set(x, y, z); if (flip) p.rotation.y = Math.PI; const w = new T.Mesh(i < 2 ? m.wf : m.wr, wheelMat); p.add(w); this.body.add(p);
      return Object.assign(p, { spin: w, flip, r, tw, home: z, front: i < 2 });
    });
    this.blob = new T.Mesh(blobGeo, blobMaterial()); this.blob.scale.set(m.L * 1.22, 1, m.W * 1.42); this.blob.position.y = .02; this.add(this.blob);
    this.reset();
  }
  reset(colorIdx = 0) {
    this.mat.color.set(this.def.colors[colorIdx % this.def.colors.length]); this.u.uDirt.value = 0; this.u.uFoam.value = 0; this.u.uFlash.value = 0;
    this.gloss(1); this.hoodAngle(0); this.rims(this.def.rim); this.body.position.set(0, 0, 0); this.body.rotation.set(0, 0, 0); this.body.scale.setScalar(1); this.scale.setScalar(1); this.visible = true;
    for (const w of this.wheels) { w.position.z = w.home; w.visible = true; w.spin.rotation.set(0, 0, 0); w.rotation.y = w.flip ? Math.PI : 0; }
    return this;
  }
  rims(style) { this.rim = style; this.wheels.forEach(w => { w.spin.geometry = wheelGeo(style, w.r, w.tw); }); return this; }
  gloss(k) { this.mat.roughness = .85 - .65 * k; this.mat.envMapIntensity = .35 + .85 * k; return this; }
  hoodAngle(a) { if (this.hood) this.hood.rotation.z = a; }
  roll(dist) { for (const w of this.wheels) w.spin.rotation.z += (w.flip ? 1 : -1) * dist / w.r; }
  steer(a) { for (const w of this.wheels) if (w.front) w.rotation.y = (w.flip ? Math.PI : 0) + a; }
}
// Objekt-Pool
const pool = new Map();
export function takeCar(id, color = 0) { const p = pool.get(id); const c = p && p.length ? p.pop() : new Car(id); return c.reset(color); }
export function giveCar(c) { c.parent && c.parent.remove(c); let p = pool.get(c.vid); if (!p) pool.set(c.vid, p = []); if (p.length < 5) p.push(c); else c.mat.dispose(); }
