// Partikel (ein einziger Draw-Call), 3D-Münzen (Instancing) – alles gepoolt.
import * as T from '../three.js';
import { rcyl } from './geo.js';

const N = 420, M = 70;
function atlas() { // 4 Formen: weicher Kreis, Seifenblase, Stern, Konfetti
  const c = document.createElement('canvas'); c.width = 256; c.height = 64; const x = c.getContext('2d');
  let g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, '#fff'); g.addColorStop(.5, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.translate(64, 0); g = x.createRadialGradient(32, 32, 10, 32, 32, 28); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.8, 'rgba(255,255,255,.75)'); g.addColorStop(.95, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(32, 32, 29, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(22, 21, 6, 0, 7); x.fill();
  x.translate(64, 0); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 7 : 30; x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill();
  x.translate(64, 0); x.beginPath(); x.roundRect(14, 20, 36, 24, 6); x.fill();
  return new T.CanvasTexture(c);
}
export class FX {
  constructor(scene) {
    this.p = []; this.i = 0; for (let i = 0; i < N; i++) this.p.push({ l: 0 });
    const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('c', new T.BufferAttribute(new Float32Array(N * 4), 4)); g.setAttribute('s', new T.BufferAttribute(new Float32Array(N * 3), 3)); g.boundingSphere = new T.Sphere(new T.Vector3(), 1e5);
    this.m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: atlas() }, h: { value: 800 } },
      vertexShader: 'attribute vec4 c;attribute vec3 s;uniform float h;varying vec4 vc;varying vec2 vs;void main(){vc=c;vs=s.yz;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=s.x*h*projectionMatrix[1][1]/gl_Position.w;}',
      fragmentShader: 'uniform sampler2D t;varying vec4 vc;varying vec2 vs;void main(){vec2 p=gl_PointCoord-.5;float a=vs.y,cs=cos(a),sn=sin(a);p=mat2(cs,-sn,sn,cs)*p*1.15;if(abs(p.x)>.49||abs(p.y)>.49)discard;vec4 q=texture2D(t,vec2((p.x+.5+vs.x)*.25,.5-p.y));gl_FragColor=vec4(vc.rgb*mix(vec3(.85),vec3(1.),q.r),vc.a*q.a);if(gl_FragColor.a<.01)discard;\n#include <colorspace_fragment>\n}' });
    this.pts = new T.Points(g, this.m); this.pts.frustumCulled = false; this.pts.renderOrder = 5; scene.add(this.pts);
    this.coins = []; for (let i = 0; i < M; i++) this.coins.push({ l: 0 }); this.ci = 0;
    const cg = rcyl(.11, .035, .012, 14); this.cm = new T.InstancedMesh(cg, new T.MeshStandardMaterial({ color: 0xffc229, metalness: .55, roughness: .25, emissive: 0x7a4a00, emissiveIntensity: .5 }), M); this.cm.frustumCulled = false; this.cm.castShadow = false; scene.add(this.cm);
    this._m = new T.Matrix4(); this._q = new T.Quaternion(); this._e = new T.Euler(); this._v = new T.Vector3(); this._s = new T.Vector3(); this._c = new T.Color();
    const z = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < M; i++) this.cm.setMatrixAt(i, z); this.cm.count = 0;
  }
  // k: 0 Rauch/Punkt, 1 Blase, 2 Stern, 3 Konfetti
  emit(k, x, y, z, o = {}) {
    const p = this.p[this.i = (this.i + 1) % N], r = o.r ?? .1; this._c.set(o.c ?? 0xffffff);
    Object.assign(p, { k, x: x + (Math.random() - .5) * r * 2, y: y + (Math.random() - .5) * r * 2, z: z + (Math.random() - .5) * r * 2, vx: (o.vx || 0) + (Math.random() - .5) * (o.v ?? .6), vy: (o.vy ?? .6) + (Math.random() - .5) * (o.v ?? .6), vz: (o.vz || 0) + (Math.random() - .5) * (o.v ?? .6), g: o.g ?? 0, l: o.l ?? .8, L: o.l ?? .8, s0: o.s ?? .14, s1: o.s1 ?? (o.s ?? .14), cr: this._c.r, cg: this._c.g, cb: this._c.b, a: o.a ?? 1, ro: Math.random() * 6, vr: (Math.random() - .5) * (o.vr ?? 4), d: o.d ?? 1.5 });
  }
  burst(k, n, x, y, z, o = {}) { const c = Array.isArray(o.c) ? o.c : null; for (let i = 0; i < n; i++) this.emit(k, x, y, z, c ? { ...o, c: c[i % c.length] } : o); }
  coinBurst(n, x, y, z) { for (let i = 0; i < n; i++) { const c = this.coins[this.ci = (this.ci + 1) % M], a = Math.random() * 6.28, s = .8 + Math.random() * 1.3; Object.assign(c, { l: 1.15, x, y, z, vx: Math.cos(a) * s, vy: 3.6 + Math.random() * 2, vz: Math.sin(a) * s, r: Math.random() * 6, w: 6 + Math.random() * 8, f: y - .55 }); } }
  update(dt) {
    const P = this.g.attributes.position, C = this.g.attributes.c, S = this.g.attributes.s;
    for (let i = 0; i < N; i++) { const p = this.p[i]; if (p.l <= 0) { S.array[i * 3] = 0; C.array[i * 4 + 3] = 0; continue; }
      p.l -= dt; const q = Math.exp(-p.d * dt); p.vx *= q; p.vz *= q; p.vy = p.vy * q - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.ro += p.vr * dt; const u = Math.max(0, p.l / p.L);
      P.setXYZ(i, p.x, p.y, p.z); C.setXYZW(i, p.cr, p.cg, p.cb, p.a * Math.min(1, u * 2.2) * Math.min(1, (1 - u) * 9 + .2)); S.setXYZ(i, p.s1 + (p.s0 - p.s1) * u, p.k, p.ro); }
    P.needsUpdate = C.needsUpdate = S.needsUpdate = true;
    let any = 0; for (let i = 0; i < M; i++) { const c = this.coins[i]; let s = 0; if (c.l > 0) { any = 1; c.l -= dt; c.vy -= 11 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; if (c.y < c.f && c.vy < 0) { c.y = c.f; c.vy *= -.45; c.vx *= .6; c.vz *= .6; } c.r += c.w * dt; s = Math.min(1, c.l * 4); }
      this._e.set(Math.PI / 2, c.r || 0, c.r || 0); this._m.compose(this._v.set(c.x || 0, c.y || 0, c.z || 0), this._q.setFromEuler(this._e), this._s.setScalar(s)); this.cm.setMatrixAt(i, this._m); }
    this.cm.count = any ? M : 0; this.cm.instanceMatrix.needsUpdate = true;
  }
  clear() { this.p.forEach(p => p.l = 0); this.coins.forEach(c => c.l = 0); }
}
