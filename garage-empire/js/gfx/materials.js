// Gemeinsame Materialien. Lack bekommt pro Fahrzeug eine eigene Instanz
// (Farbe, Schmutz, Glanz), alles andere wird geteilt.
import * as T from '../three.js';

export const time = { value: 0 };
export const solid = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .0 });
export const metal = new T.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .35 });
export const glow = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
export const wheelMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .38, metalness: .25 });
export const glass = new T.MeshStandardMaterial({ color: 0x16242f, roughness: .06, metalness: .55, envMapIntensity: 1.5 });
glass.onBeforeCompile = s => { // comichafte Glanzstreifen auf den Scheiben
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  float sw=fract((vO.x*.55+vO.z*.5-vO.y*.9)*1.15+.3);totalEmissiveRadiance+=vec3(.55,.78,.95)*(smoothstep(.0,.02,sw)*smoothstep(.2,.18,sw)*.2+smoothstep(.26,.28,sw)*smoothstep(.34,.32,sw)*.14);`);
};
export const windowGlass = new T.MeshStandardMaterial({ color: 0x9fdcf5, roughness: .08, metalness: .1, transparent: true, opacity: .34, envMapIntensity: 1.3, depthWrite: false });

const NOISE = `
float gH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float gN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(gH(i),gH(i+vec3(1,0,0)),f.x),mix(gH(i+vec3(0,1,0)),gH(i+vec3(1,1,0)),f.x),f.y),
mix(mix(gH(i+vec3(0,0,1)),gH(i+vec3(1,0,1)),f.x),mix(gH(i+vec3(0,1,1)),gH(i+vec3(1,1,1)),f.x),f.y),f.z);}`;

export function paintMaterial(color = 0xffffff, secret = false) {
  const m = new T.MeshStandardMaterial({ color, roughness: .22, metalness: .12, envMapIntensity: 1.15 });
  const u = m.userData.u = { uDirt: { value: 0 }, uFoam: { value: 0 }, uSecret: { value: secret ? 1 : 0 }, uTime: time, uFlash: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDirt;varying float vD;varying vec3 vO;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=aDirt;vO=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vD;varying vec3 vO;uniform float uDirt,uFoam,uSecret,uTime,uFlash;float gDirt,gFoam;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb*=mix(.5,1.,smoothstep(.02,.42,vO.y));
      float gn=gN(vO*5.)*.6+gN(vO*13.)*.4;
      if(uSecret>.5){float h=vO.x*1.1+vO.y*1.6+uTime*.45;vec3 rb=.5+.5*cos(6.2831*(h+vec3(0.,.33,.67)));diffuseColor.rgb=mix(diffuseColor.rgb,rb*rb,.62);}
      gDirt=clamp(vD*uDirt*smoothstep(.95,.25,gn*.75+vO.y*.28)*1.35,0.,.93);
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.095,.045),vec3(.34,.235,.13),gn),gDirt);
      gFoam=uFoam*smoothstep(1.02-uFoam*.85,1.12-uFoam*.85,gN(vO*9.+vec3(0,uTime*.2,0))*.5+.5);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1.),gFoam);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,max(gDirt,gFoam));')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance+=vec3(1.,.97,.85)*uFlash*smoothstep(.25,0.,abs(fract(vO.x*.35-vO.y*.25+.5-uTime*.9)-.5))*.9;`);
  };
  m.customProgramCacheKey = () => 'gepaint1';
  return m;
}

// Umgebungslicht: kleine Studio-Szene, daraus entsteht die Spiegelung auf Lack und Glas
export function makeEnv(renderer) {
  const s = new T.Scene(), add = (c, i, w, h, x, y, z) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  const sky = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){float y=normalize(p).y;vec3 c=mix(vec3(.95,.93,.86),vec3(.36,.62,.95),smoothstep(0.,.75,y));
    c=mix(vec3(.30,.27,.24),c,smoothstep(-.12,.04,y));gl_FragColor=vec4(c*.95,1.);}`
  }));
  s.add(sky);
  add(0xfff2d8, 7, 9, 5, 6, 11, 7); add(0xffffff, 4, 12, 2.2, -8, 9, 2); add(0xdff0ff, 3, 3, 9, 3, 8, -11); add(0xffe0b8, 2.2, 7, 3, 12, 3, 0);
  const pm = new T.PMREMGenerator(renderer), t = pm.fromScene(s, .03).texture; pm.dispose();
  return t;
}
