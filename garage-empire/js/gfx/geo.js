// Geometrie-Helfer: abgerundete Grundkörper und ein Sammler, der viele Teile
// zu einem einzigen Mesh mit Vertexfarben verschmilzt (wenig Draw-Calls).
import * as T from '../three.js';

const cache = new Map();
const memo = (k, f) => { let g = cache.get(k); if (!g) cache.set(k, g = f()); return g; };

export function rbox(w, h, d, r = .04, seg = 1) {
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
  return memo(`rb${w}|${h}|${d}|${r}|${seg}`, () => {
    const s = seg * 2 + 1, half = .5 / s, g = new T.BoxGeometry(1, 1, 1, s, s, s);
    const p = g.attributes.position, n = g.attributes.normal;
    const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, v = new T.Vector3(), m = new T.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); m.copy(v);
      m.x -= Math.sign(m.x) * half; m.y -= Math.sign(m.y) * half; m.z -= Math.sign(m.z) * half;
      m.normalize();
      p.setXYZ(i, bx * Math.sign(v.x) + m.x * r, by * Math.sign(v.y) + m.y * r, bz * Math.sign(v.z) + m.z * r);
      n.setXYZ(i, m.x, m.y, m.z);
    }
    return g;
  });
}
export const box = (w, h, d) => memo(`b${w}|${h}|${d}`, () => new T.BoxGeometry(w, h, d));
export const cyl = (rt, rb, h, n = 14, open = false) => memo(`c${rt}|${rb}|${h}|${n}|${open}`, () => new T.CylinderGeometry(rt, rb, h, n, 1, open));
export const sph = (r, n = 12, m = 9) => memo(`s${r}|${n}|${m}`, () => new T.SphereGeometry(r, n, m));
export const ico = (r, d = 1) => memo(`i${r}|${d}`, () => new T.IcosahedronGeometry(r, d));
export const caps = (r, l, n = 10) => memo(`k${r}|${l}|${n}`, () => new T.CapsuleGeometry(r, l, 4, n));
export const tor = (R, r, a = 8, b = 20, arc = Math.PI * 2) => memo(`t${R}|${r}|${a}|${b}|${arc}`, () => new T.TorusGeometry(R, r, a, b, arc));
export const plane = (w, h) => memo(`p${w}|${h}`, () => new T.PlaneGeometry(w, h).rotateX(-Math.PI / 2));
export const wall = (w, h) => memo(`w${w}|${h}`, () => new T.PlaneGeometry(w, h));
// Zylinder mit abgerundeten Kanten (Lathe)
export const rcyl = (r, h, b = .03, n = 18) => memo(`rc${r}|${h}|${b}|${n}`, () => {
  const pts = [[0, -h / 2], [r - b, -h / 2], [r - b * .3, -h / 2 + b * .3], [r, -h / 2 + b], [r, h / 2 - b], [r - b * .3, h / 2 - b * .3], [r - b, h / 2], [0, h / 2]];
  return new T.LatheGeometry(pts.map(p => new T.Vector2(Math.max(p[0], 1e-4), p[1])), n);
});
// Rohr entlang von Punkten
export const tube = (pts, r, seg = 20, rad = 7) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), seg, r, rad);

const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _c = new T.Color();
export function mat(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z);
  Array.isArray(s) ? _s.set(...s) : _s.setScalar(s);
  return new T.Matrix4().compose(_p, _q, _s);
}

export class Batch {
  constructor() { this.items = []; }
  add(geo, color, x, y, z, rx, ry, rz, s) { this.items.push({ geo, color, m: mat(x, y, z, rx, ry, rz, s) }); return this; }
  merge(b, x, y, z, rx, ry, rz, s) {
    const m = mat(x, y, z, rx, ry, rz, s);
    for (const i of b.items) this.items.push({ geo: i.geo, color: i.color, m: m.clone().multiply(i.m) });
    return this;
  }
  get empty() { return !this.items.length; }
  // ao: weiche Abdunklung in Bodennähe und auf Unterseiten (eingebackene Umgebungsverdeckung)
  build({ ao = .35, aoH = .5, y0 = 0 } = {}) {
    let nv = 0, ni = 0;
    for (const { geo } of this.items) { nv += geo.attributes.position.count; ni += geo.index ? geo.index.count : geo.attributes.position.count; }
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let v = 0, k = 0; const n3 = new T.Matrix3(), a = new T.Vector3(), b = new T.Vector3();
    for (const { geo, color, m } of this.items) {
      const p = geo.attributes.position, n = geo.attributes.normal, base = v;
      n3.getNormalMatrix(m); _c.set(color);
      const flip = m.determinant() < 0;
      for (let i = 0; i < p.count; i++, v++) {
        a.fromBufferAttribute(p, i).applyMatrix4(m); b.fromBufferAttribute(n, i).applyMatrix3(n3).normalize();
        P[v * 3] = a.x; P[v * 3 + 1] = a.y; P[v * 3 + 2] = a.z; N[v * 3] = b.x; N[v * 3 + 1] = b.y; N[v * 3 + 2] = b.z;
        let f = 1;
        if (ao) { const t = Math.min(1, Math.max(0, (a.y - y0) / aoH)); f = (1 - ao * (1 - t) * (1 - t)) * (b.y < 0 ? 1 + b.y * .3 : 1); }
        C[v * 3] = _c.r * f; C[v * 3 + 1] = _c.g * f; C[v * 3 + 2] = _c.b * f;
      }
      if (geo.index) { const ix = geo.index; for (let i = 0; i < ix.count; i += 3) { I[k++] = base + ix.getX(i); I[k++] = base + ix.getX(flip ? i + 2 : i + 1); I[k++] = base + ix.getX(flip ? i + 1 : i + 2); } }
      else for (let i = 0; i < p.count; i++) I[k++] = base + i;
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3));
    g.setIndex(new T.BufferAttribute(I, 1)); g.computeBoundingSphere();
    return g;
  }
}
// Kleiner deterministischer Zufall für Dekoration
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
