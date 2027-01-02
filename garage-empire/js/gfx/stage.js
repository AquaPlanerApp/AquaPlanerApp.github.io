// Showroom-Bühne: 3D-Vorschau im Album, Miniaturbilder und Bühne für die Minispiele.
import * as T from '../three.js';
import { Batch, rbox, rcyl, tor, cyl, box } from './geo.js';
import { solid, glow } from './materials.js';
import { takeCar, giveCar, Car } from './car.js';
import { RARITY, VBY } from '../data/vehicles.js';
import { FX } from './fx.js';

export class Stage {
  constructor(renderer, env) {
    this.r = renderer; const s = this.s = new T.Scene(); s.environment = env; s.environmentIntensity = .7; this.cam = new T.PerspectiveCamera(24, .5, .5, 80);
    const k = new T.DirectionalLight(0xfff2dc, 2.1); k.position.set(4, 7, 5); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); Object.assign(k.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 20 }); k.shadow.normalBias = .02; s.add(k, new T.HemisphereLight(0xdfeaff, 0x6a6078, .8));
    this.rim = new T.PointLight(0xffffff, 18, 12); this.rim.position.set(-3, 2.4, -3); s.add(this.rim);
    this.bg = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { c: { value: new T.Color(0x2f8cff) }, t: { value: 0 }, a: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=vec4(position.xy,1.,1.);}', fragmentShader: 'varying vec2 u;uniform vec3 c;uniform float t,a;void main(){vec2 p=vec2(u.x*a,u.y-.12);float r=length(p),q=atan(p.y,p.x);float ray=smoothstep(-.1,.1,sin(q*14.+t*.25));vec3 k=mix(c*.95+.06,c*.36+vec3(.015,.02,.05),smoothstep(.0,1.15,r));k+=c*ray*.16*smoothstep(1.2,.1,r);gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}' })); this.bg.frustumCulled = false; this.bg.renderOrder = -9; s.add(this.bg);
    const b = new Batch().add(rcyl(2.15, .22, .05, 56), 0x26344f, 0, -.12, 0).add(rcyl(2.02, .06, .02, 56), 0xdde5ee, 0, .0 - .02, 0).add(rcyl(1.7, .06, .01, 56), 0xc3cedb, 0, -.012, 0); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; b.add(box(.3, .012, .05), 0x9fb0c4, Math.cos(a) * 1.85, .012, Math.sin(a) * 1.85, 0, -a); }
    this.turn = new T.Group(); s.add(this.turn); const m = new T.Mesh(b.build({ ao: 0 }), solid); m.receiveShadow = true; this.turn.add(m); this.ringM = new T.MeshBasicMaterial({ color: 0x2f8cff, toneMapped: false }); this.ring = new T.Mesh(tor(2.1, .035, 8, 64), this.ringM); this.ring.rotation.x = Math.PI / 2; this.ring.position.y = -.02; s.add(this.ring);
    this.fx = new FX(s); this.rot = -.7; this.vr = .35; this.base = null; this.thumbs = new Map(); this.off = 0; this.zoom = 1;
  }
  tint(hex) { this.ringM.color.set(hex); this.bg.material.uniforms.c.value.set(hex); this.rim.color.set(hex); }
  setCar(id, color = 0, own = false) { this.clear(); const c = this.car = own ? new Car(id) : takeCar(id, color); c.reset(color); c.own = own; c.position.set(0, .02, 0); c.rotation.set(0, 0, 0); this.turn.add(c); this.tint(RARITY[VBY[id].rarity].color); return c; }
  clear() { if (this.car) { this.turn.remove(this.car); this.car.own || giveCar(this.car); this.car = null; } if (this.extra) { this.s.remove(this.extra); this.turn.remove(this.extra); this.extra = null; } this.fx.clear(); this.turn.visible = this.ring.visible = true; this.spin = true; }
  frame(w, h, o = {}) { const a = w / h; this.cam.aspect = a; this.cam.fov = 24; const wide = (o.w || 3.9) / this.zoom, D = Math.max(wide / (2 * Math.tan(12 * Math.PI / 180) * a), 7 / this.zoom), p = o.pitch ?? .36; this.cam.position.set(0, .45 + Math.sin(p) * D, Math.cos(p) * D); this.cam.lookAt(0, .45, 0); this.cam.setViewOffset(w, h, 0, h * this.off, w, h); this.cam.updateProjectionMatrix(); this.bg.material.uniforms.a.value = a; this.fx.m.uniforms.h.value = h * this.r.getPixelRatio() * .5; }
  update(dt) { if (this.spin) { this.rot += this.vr * dt; this.vr += (.35 - this.vr) * Math.min(1, dt * 1.2); } this.turn.rotation.y = this.rot; this.bg.material.uniforms.t.value += dt; this.fx.update(dt); }
  render() { this.r.render(this.s, this.cam); }
  // Miniatur fürs Album: einmal rendern, dann als Bild behalten
  thumb(id) {
    if (this.thumbs.has(id)) return this.thumbs.get(id); const r = this.r, old = new T.Vector2(), pr = r.getPixelRatio(); r.getSize(old); const keep = this.car, kx = this.extra, of = this.off, z = this.zoom, rot = this.turn.rotation.y; if (keep) keep.visible = false; if (kx) kx.visible = false;
    const c = takeCar(id, 0); this.turn.add(c); c.position.set(0, .02, 0); c.rotation.set(0, 0, 0); this.turn.rotation.y = -.62; this.bg.visible = this.ring.visible = this.turn.children[0].visible = false; c.blob.visible = false; this.off = 0; this.zoom = 1;
    const W = 264, H = 180; const t = new T.WebGLRenderTarget(W * 2, H * 2, { colorSpace: T.SRGBColorSpace, samples: 4 }); this.frame(W, H, { w: 3.25, pitch: .42 }); this.cam.clearViewOffset(); const D = c.model.H > 1.2 ? 1.18 : 1; this.cam.position.multiplyScalar(.86 * D); this.cam.lookAt(0, c.model.H * .46, 0); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
    const ca = new T.Color(); r.getClearColor(ca); const al = r.getClearAlpha(); r.setClearColor(0, 0); r.setRenderTarget(t); r.clear(); r.render(this.s, this.cam); const px = new Uint8Array(W * H * 16); r.readRenderTargetPixels(t, 0, 0, W * 2, H * 2, px); r.setRenderTarget(null); r.setClearColor(ca, al); t.dispose();
    // Alpha herausrechnen und spiegeln
    const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const x = cv.getContext('2d'), im = x.createImageData(W * 2, H * 2); for (let y = 0; y < H * 2; y++) for (let q = 0; q < W * 2; q++) { const a = ((H * 2 - 1 - y) * W * 2 + q) * 4, b = (y * W * 2 + q) * 4, al = px[a + 3]; for (let k = 0; k < 3; k++) im.data[b + k] = al ? Math.min(255, px[a + k] * 255 / al) : 0; im.data[b + 3] = al; } x.putImageData(im, 0, 0);
    c.blob.visible = true; giveCar(c); this.bg.visible = this.ring.visible = this.turn.children[0].visible = true; if (keep) keep.visible = true; if (kx) kx.visible = true; this.off = of; this.zoom = z; this.turn.rotation.y = rot; const u = cv.toDataURL('image/webp', .9); this.thumbs.set(id, u); return u;
  }
}
