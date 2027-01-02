'use strict';
// ===== Klang: Musik mit echten Instrumenten, eigene Geräusche, Umgebung. Drei getrennte Regler. =====
const AU={c:null,g:{},b:{},loops:{},q:{},music:null,want:'home',i:0};
async function bytes(u){const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()}
function auInit(){if(AU.c)return AU.c.state==='suspended'&&AU.c.resume();const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=AU.c=new C();for(const k of['s','a']){const g=AU.g[k]=c.createGain();g.gain.value=S.vol[k]**1.6;g.connect(c.destination)}
 bytes('audio/sfx.mp3').then(b=>c.decodeAudioData(b)).then(b=>{AU.b.sfx=b}).catch(()=>{});amb(AU.amb||'a_wiese');auMusic()}
addEventListener('pointerdown',()=>{if(typeof S!=='undefined'&&S)auInit()},true);
// Geräusch: Name, Lautstärke, Tonhöhe, Verzögerung
function snd(n,v=1,rate=1,at=0){const c=AU.c,m=SND.sfx[n];if(!c||!AU.b.sfx||!m||!S.vol.s||document.hidden)return;const t=c.currentTime;if(AU.q[n]&&t-AU.q[n]<.035)return;AU.q[n]=t;const s=c.createBufferSource(),g=c.createGain();s.buffer=AU.b.sfx;s.playbackRate.value=rate;g.gain.value=v;s.connect(g).connect(AU.g.s);s.start(t+at,m[0],m[1])}
const sndR=(n,k,v)=>snd(n+(1+R(k)),v,.94+Math.random()*.12);
async function loop(n,bus='a'){if(AU.loops[n])return AU.loops[n];const o=AU.loops[n]={g:null,v:0};try{const b=await AU.c.decodeAudioData(await bytes(`audio/${n}.mp3`)),s=AU.c.createBufferSource();o.g=AU.c.createGain();o.g.gain.value=0;s.buffer=b;s.loop=true;s.loopStart=.1;s.loopEnd=.1+SND.loop[n];s.connect(o.g).connect(AU.g[bus]);s.start(0,.1);o.s=s;fade(o,o.v)}catch{delete AU.loops[n]}return o}
function fade(o,v,t=1.2){o.v=v;if(o.g)o.g.gain.setTargetAtTime(v,AU.c.currentTime,t/3)}
function amb(n){AU.amb=n;if(!AU.c)return;for(const k in AU.loops)if(k!==n&&k!=='a_rollen'){const o=AU.loops[k];fade(o,0);setTimeout(()=>{if(o.v===0&&AU.amb!==k){try{o.s?.stop()}catch{}delete AU.loops[k]}},2500)}loop(n).then(o=>fade(o,AU.amb===n?1:0))}
let rollV=0;function roll(v){if(!AU.c||Math.abs(v-rollV)<.04&&!(v===0&&rollV))return;rollV=v;loop('a_rollen','s').then(o=>fade(o,v,.3))}
// Musik: kleine Liste je Stimmung, dazwischen Ruhe
const PLAY={home:['morgen','bahnsteig'],trip:['fahrt']},MB={};
async function auMusic(){const C=AU;if(!C.c||C.busy)return;C.busy=1;const mood=C.want,n=PLAY[mood][C.i++%PLAY[mood].length];try{MB[n]??=URL.createObjectURL(new Blob([await bytes(`audio/m_${n}.mp3`)],{type:'audio/mpeg'}));if(C.want!==mood){C.busy=0;return auMusic()}const a=C.music??=new Audio();a.src=MB[n];a.volume=0;a.onended=()=>{clearTimeout(C.nt);C.nt=setTimeout(auMusic,C.want==='home'?6000:1500)};if(S.vol.m)await a.play();musicVol(1.5)}catch{}C.busy=0}
let mvT;function musicVol(sec=.4){const a=AU.music;if(!a)return;clearInterval(mvT);const z=S.vol.m**1.6*(AU.duck?.3:1),d=(z-a.volume)/Math.max(1,sec*20);mvT=setInterval(()=>{const v=a.volume+d;if((d>=0&&v>=z)||(d<0&&v<=z)){a.volume=z;clearInterval(mvT)}else a.volume=Math.max(0,Math.min(1,v))},50);if(z>0&&a.paused&&a.src&&!a.ended)a.play().catch(()=>{})}
function mood(m){if(AU.want===m)return;AU.want=m;if(!AU.c)return;clearTimeout(AU.nt);const a=AU.music;if(a&&!a.paused){const v=a.volume;let i=0;clearInterval(mvT);const t=setInterval(()=>{a.volume=Math.max(0,v*(1-++i/16));if(i>=16){clearInterval(t);a.pause();auMusic()}},50)}else auMusic()}
function setVol(k,v){S.vol[k]=v;S.snd=S.vol.m||S.vol.s||S.vol.a?1:0;if(!AU.c)return;if(k==='m'){if(!AU.music)auMusic();else musicVol(.1)}else AU.g[k].gain.setTargetAtTime(v**1.6,AU.c.currentTime,.05)}
document.addEventListener('visibilitychange',()=>{if(!AU.c)return;if(document.hidden){AU.music?.pause();AU.c.suspend()}else{AU.c.resume();musicVol(1)}});
const buzz=(p=12)=>{if(S.hap&&!CALM)try{navigator.vibrate?.(p)}catch{}};
