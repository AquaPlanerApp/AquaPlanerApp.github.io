'use strict';
// ===== Spielwelt: WebGL-Renderer, eine Landschaftstextur + ein Sprite-Atlas =====
const WU=44,WPX=3072,K=WPX/WU,EL=36*Math.PI/180,SE=Math.sin(EL),CE=Math.cos(EL),Q2=Math.SQRT2,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const proj=(x,y,h=0)=>[WPX/2+(x+y)/Q2*K,WPX/2-((y-x)/Q2*SE+h*CE)*K],unproj=(px,py)=>{const u=(px-WPX/2)/K,v=(WPX/2-py)/K/SE;return[(u-v)/Q2,(u+v)/Q2]};
const cv=document.getElementById('cv'),cam={x:1560,y:1560,z:.3,vx:0,vy:0,to:null};let VW=1,VH=1,DPR=1,minZ=.2,gl,prog_,ubo={},tex={},ready=false;
// ---- Aufbau des Ortes ----
const FAC={bread:[.6,1.9],jam:[4.9,1.9],cake:[9.2,1.9],soup:[13.3,1.9]},STN=[-10,14.9],MARKET=[-7.3,-2.4],BOARD=[-4.5,3.1],BARN=[-11.2,1.6],SIG=[-19,12.9],TY=10.55,STOP=-6,SHED=[-1.3,14.75];
const PLOT=Array.from({length:12},(_,i)=>{const c=i<9?i%3:3,r=i<9?Math.floor(i/3):i-9;return[1.65+3.27*c,-2.95-3.2*r]});
const HOUSES=[[3.4,-15.6],[8.2,-15.6],[12.3,-15.6],[19,-2.2],[19,-6.7],[19,-10],[-4.4,-15.8],[-15.5,-10.2],[-20.5,-10.8],[18.6,-15.8],[-18.5,2.2]];
const TREES=[[-14.9,2.7],[-15.7,.2],[-13.7,-1.4],[-2.5,14.2],[-.6,13.3],[-16.6,15.6],[-13.5,18.4],[-6.2,18.2],[17.3,2.2],[17.6,4],[1.1,-17.6],[5.9,-17.5],[10.3,-17.7],[.9,-14.8],[-7.2,-15.6],[-10.6,-15.2],[-11.3,-9.2],[-4,.4],[16.6,8],[21.4,-4.4],[-21.3,15.2]];
const E=[];   // alle Objekte; key = Bildschirmtiefe
function ent(n,x,y,o={}){const[px,py]=proj(x,y,o.h||0);const e={n,x,y,px,py,key:py+(o.bias||0),s:1,a:1,w:0,sway:0,bump:0,ph:Math.random()*9,...o};E.push(e);return e}
const EB={};
function buildWorld(){
 EB.station=ent('st0',...STN,{act:'bahnhof',hit:[-250,-300,290,60]});EB.shed=ent('shed',...SHED,{act:'loks',hit:[-150,-220,170,70]});EB.market=ent('market',...MARKET,{act:'markt',hit:[-210,-190,220,90]});EB.board=ent('board',...BOARD,{act:'ziele',hit:[-90,-150,130,50]});EB.barn=ent('barn',...BARN,{act:'lager',hit:[-160,-250,190,90]});EB.sig=ent('sigbox',...SIG,{act:'weichen',hit:[-130,-230,160,70]});
 for(const k of MADE)EB[k]=ent('lot',...FAC[k],{act:'f:'+k,hit:[-150,-240,160,90]});
 ent('fountain',-7,-7.6);ent('mill',-16.5,-3.2);EB.sail=ent('sail0',-16.5,-4.2,{h:2.6});EB.sail.key=proj(-16.5,-3.2)[1]+1;EB.sem=ent('sem1',-2.9,7.0);
 HOUSES.forEach(([x,y],i)=>ent('house'+(i*2+(i>4?1:0))%5,x,y));TREES.forEach(([x,y],i)=>i!==3&&i!==4&&ent(i%7===3?'con0':i%9===8?'con1':'tree'+[0,1,2,5,1,3,0,4][i%8],x,y,{s:.86+.07*(i%4),sway:5}));
 [[-9.6,4.1],[-13.4,3.9],[-2.9,3.9],[-.9,.1],[7.0,.0],[11.4,.2],[15.1,-.9],[-3.3,-9],[-10.6,-5.4],[-3.9,-5.3],[16.3,-4.6],[16.4,-8.4],[-14.5,11.9],[-4.6,16.4]].forEach(([x,y],i)=>ent('bush'+i%3,x,y,{s:.72,sway:2}));
 EB.loco=ent('0',STOP,TY,{sh:'emma'});EB.rare=ent(null,-60,8.6,{sh:'fritz',act:'foto',hit:[-120,-150,140,50]});EB.oldwag=ent(null,-13.5,8.6,{act:'wagen',hit:[-110,-110,120,50]});EB.gast=ent(null,-8.6,12.3,{h:.3,act:'gast',hit:[-26,-76,30,18]});EB.gast.key+=26;EB.wag=[0,1,2].map(c=>ent('wag'+c+'0',0,TY));EB.cg=[0,1,2].map(()=>ent(null,0,TY));
 EB.sale=ent(null,0,0);
 // Dorfbewohner
 const W=[[[-27,5],[14.7,5],[14.7,-12.1],[-2.2,-12.1],[-2.2,5]],[[-2.5,4.8],[-2.5,-12.4],[-27,-12.4]],[[-7.4,5.5],[-7.4,.9]],[[2.5,18],[2.5,5.6],[30,5.6]],[[-10,-4.4],[-10,-8.6],[-4.6,-8.6],[-4.6,-5.6],[-10,-5.6]],[[15.4,5],[15.4,-26]],[[-15,11.9],[-5.3,11.9]],[[28,-12.9],[-2,-12.9],[-2,-4]],[[.0,5.6],[-26,5.6]]];
 W.forEach((r,i)=>{for(let k=0;k<(i<2?2:1);k++){const e=ent('v000',r[0][0],r[0][1],{act:'folk',hit:[-22,-70,26,14]});let L=0;for(let j=1;j<r.length;j++)L+=Math.hypot(r[j][0]-r[j-1][0],r[j][1]-r[j-1][1]);Object.assign(e,{walk:r,len:L,d:(i*7.3+k*19)%(2*L),v:(i+k*2)%4,sp:.75+.12*(i%4)});if(i===6)e.h=.3;(EB.folk??=[]).push(e)}})}
function walkers(dt){for(const e of EB.folk){if(e.stop>0){e.stop-=dt;e.n=`v${e.v}30`}else{e.d=(e.d+dt*e.sp)%(2*e.len);let d=e.d,b=0;if(d>e.len){d=2*e.len-d;b=1}let i=1,r=e.walk;for(;i<r.length-1;i++){const l=Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]);if(d<=l)break;d-=l}const[a,c]=[r[i-1],r[i]],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,t=Math.min(1,d/l);e.x=a[0]+(c[0]-a[0])*t;e.y=a[1]+(c[1]-a[1])*t;let dx=c[0]-a[0],dy=c[1]-a[1];if(b){dx=-dx;dy=-dy}const q=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):dy>0?1:3;e.n=`v${e.v}${q}${Math.floor(e.d*3.4*1.7)%6}`}
  const[px,py]=proj(e.x,e.y,e.h||0);e.px=px;e.py=py;e.key=py+(e.h?26:0)}}
// ---- Zug ----
const TR={x:STOP,v:0,mode:'stand',dist:0,cb:null,q:0},RV={x:-60,v:0,mode:'off',dist:0,w:0};
function trainGo(cb){TR.mode='out';TR.cb=cb;EB.sem.n='sem1'}
function trainIn(cb){TR.x=-34;TR.v=11;TR.mode='in';TR.cb=cb||null}
const seenX=x=>{const[a]=toScreen(...proj(x,TY));return Math.max(0,1-Math.max(0,Math.abs(a-VW/2)-VW*.5)/(VW*.5))};
function chuffs(o,x,n){const q=Math.floor(o.dist/.66);if(q!==o.q){o.q=q;const g=seenX(x)*Math.min(1,.45+o.v*.07);if(g>.05)snd('chuff'+q%4,g*n*(o.v>9?.55:1),.96+Math.min(.14,o.v*.012))}}
function trainStep(dt){if(TR.mode==='out'){TR.v=Math.min(13,TR.v+dt*(TR.v<2?1.6:4));if(TR.x>34){TR.mode='away';TR.v=0;const f=TR.cb;TR.cb=null;f?.()}}
 else if(TR.mode==='in'){const d=STOP-TR.x;TR.v=Math.max(.25,Math.min(11,Math.sqrt(Math.max(0,d)*6)));if(d<6&&!TR.h){TR.h=1;snd('hiss',.7*seenX(STOP))}if(d<.04){TR.x=STOP;TR.v=0;TR.mode='stand';TR.h=0;const f=TR.cb;TR.cb=null;f?.()}}
 TR.x+=TR.v*dt;TR.dist+=TR.v*dt;const st=LOC[S.loco].steam,away=TR.mode==='away';if(TR.v>.1&&st)chuffs(TR,TR.x,.9);roll(TR.v>.1?Math.min(.9,.25+TR.v*.06)*seenX(TR.x):0);
 const ph=((TR.dist/2.64)%1+1)%1,put=(e,x)=>{const[px,py]=proj(x,TY);e.px=px;e.py=py;e.key=py;e.x=x};put(EB.loco,TR.x);EB.loco.sh=S.loco;EB.loco.n=away||!loadLoco(S.loco)?null:String(Math.floor(ph*6)%6);
 const T=S.train,ks=Object.keys(T.need);[0,1,2].forEach(i=>{const x=TR.x-3.35-i*2.72,k=ks[i],w=EB.wag[i],c=EB.cg[i];put(w,x);put(c,x);c.key+=.5;w.n=away?null:`wag${i}${Math.floor(TR.dist/1.57*3*2)%3}`;const p=k?T.got[k]/T.need[k]:0,l=p<=0?0:Math.ceil(p*3-.001);if(c.lv!==undefined&&l>c.lv)c.bump=w.bump=1;c.lv=l;c.n=l&&!away&&!TR.empty?`cg_${k}${l}`:null});
 EB.sem.n=TR.mode==='stand'||away?'sem0':'sem1';
 smokeT-=dt;if(smokeT<0){smokeT=TR.v>.3?.09:.42;if(st&&!away){const[px,py]=proj(TR.x+1.2,TY,2.35);puff(px,py,TR.v>.3?1:.62,-TR.v*6)}if(RV.mode!=='off'&&LOC[EB.rare.sh].steam){const[px,py]=proj(RV.x+1.2,8.6,2.35);puff(px,py,.8,-RV.v*6)}}
 // seltene Lok auf dem vorderen Gleis
 if(RV.mode!=='off'){if(RV.mode==='in'){const d=-3-RV.x;RV.v=Math.max(.3,Math.min(9,Math.sqrt(Math.max(0,d)*6)));if(d<.05){RV.mode='wait';RV.v=0;RV.w=70}}else if(RV.mode==='wait'){RV.w-=dt;if(RV.w<0)RV.mode='out'}else{RV.v=Math.min(10,RV.v+dt*3);if(RV.x>38){RV.mode='off';evGone()}}
  RV.x+=RV.v*dt;RV.dist+=RV.v*dt;const[px,py]=proj(RV.x,8.6);Object.assign(EB.rare,{px,py,key:py,n:RV.mode!=='off'&&loadLoco(EB.rare.sh)?String(Math.floor((((RV.dist/2.64)%1+1)%1)*6)%6):null})}}
function rareGo(k){EB.rare.sh=k;loadLoco(k);RV.x=-40;RV.v=9;RV.mode='in'}
// Lok-Bilder werden erst geladen, wenn man sie braucht
const LI={};function loadLoco(k){const L=LI[k];if(L)return L.ok?L:null;const o=LI[k]={ok:0};const im=new Image();im.src=`loco_${k}.webp`;im.decode().then(()=>{o.im=im;o.t=mkTex(im);o.ok=1;dirty=1}).catch(()=>{delete LI[k]});return null}
let smokeT=0,chim=0;
// ---- Partikel (fester Vorrat, kein Nachladen) ----
const PT=Array.from({length:260},()=>({l:0}));let pi=0;
function part(o){const p=PT[pi=(pi+1)%PT.length];Object.assign(p,{n:'puff',x:0,y:0,vx:0,vy:0,g:0,l:1,t:1,s0:.3,s1:1,a:1,r:0,vr:0},o);p.t=p.l}
const puff=(x,y,s=1,vx=0)=>part({x,y,vx:vx+8+R(10),vy:-34-R(14),l:2+Math.random(),s0:.22*s,s1:1.05*s,a:.85,key:1});
function burst(x,y,n,k,o={}){if(CALM)k=Math.ceil(k/3);for(let i=0;i<k;i++){const a=Math.random()*6.28,v=40+Math.random()*130;part({n,x,y,vx:Math.cos(a)*v,vy:-Math.abs(Math.sin(a)*v)-90,g:420,l:.7+Math.random()*.4,s0:.9,s1:.5,r:a,vr:5-10*Math.random(),...o})}}
// ---- WebGL ----
const VS=`attribute vec4 p;attribute vec2 q;uniform vec4 c;varying vec2 uv;varying vec2 k;void main(){uv=p.zw;k=q;gl_Position=vec4((p.xy-c.xy)*c.zw,0.,1.);}`;
const FS=`precision mediump float;varying vec2 uv;varying vec2 k;uniform sampler2D t;uniform float w;uniform highp float tm;void main(){vec4 c=texture2D(t,uv);
 if(w>.5){float b=smoothstep(.10,.28,c.b-c.r)*smoothstep(.42,.62,c.b)*step(c.g,c.b+.02);if(b>0.){vec2 o=vec2(sin(uv.y*620.+tm*1.7)+sin(uv.x*410.+tm*1.1),cos(uv.x*530.+tm*1.4))*.0007;vec4 d=texture2D(t,uv+o);float g=smoothstep(.9,1.,sin(uv.x*210.+3.*sin(uv.y*150.+tm*.5)+tm*.3)*sin(uv.y*560.+2.5*sin(uv.x*190.-tm*.4)));c=mix(c,d+vec4(g*.42),b);}}
 gl_FragColor=vec4(c.rgb*k.x+c.a*k.y*k.x,c.a*k.x);}`;
const MAXQ_=2600,vb=new Float32Array(MAXQ_*24);let nq=0,buf,ib;
function initGL(){gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'})||cv.getContext('webgl',{alpha:false,antialias:false});if(!gl){c2=cv.getContext('2d',{alpha:false});return}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o));return o};prog_=gl.createProgram();gl.attachShader(prog_,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog_,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog_);gl.useProgram(prog_);
 for(const u of['c','t','w','tm'])ubo[u]=gl.getUniformLocation(prog_,u);buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,vb.byteLength,gl.DYNAMIC_DRAW);
 const ix=new Uint16Array(MAXQ_*6);for(let i=0;i<MAXQ_;i++)ix.set([0,1,2,2,1,3].map(v=>v+i*4),i*6);ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
 const a=gl.getAttribLocation(prog_,'p'),b=gl.getAttribLocation(prog_,'q');gl.enableVertexAttribArray(a);gl.enableVertexAttribArray(b);gl.vertexAttribPointer(a,4,gl.FLOAT,false,24,0);gl.vertexAttribPointer(b,2,gl.FLOAT,false,24,16);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
// Ersatz ohne WebGL: dieselben Vierecke mit Canvas 2D (ohne Wasserglitzern und Aufleuchten)
let c2=null;function flush2(img){const z=cam.z*DPR,W=cv.width/2-cam.x*z,H=cv.height/2-cam.y*z,iw=img.naturalWidth,ih=img.naturalHeight,f=vb;c2.imageSmoothingQuality='medium';for(let q=0;q<nq;q++){const i=q*24,sx=f[i+2]*iw,sy=f[i+3]*ih,sw=f[i+20]*iw-sx,sh=f[i+21]*ih-sy;if(sw<.5||sh<.5)continue;c2.globalAlpha=Math.max(0,Math.min(1,f[i+4]));c2.setTransform(z*(f[i+6]-f[i])/sw,z*(f[i+7]-f[i+1])/sw,z*(f[i+12]-f[i])/sh,z*(f[i+13]-f[i+1])/sh,f[i]*z+W,f[i+1]*z+H);c2.drawImage(img,sx,sy,sw,sh,0,0,sw,sh)}nq=0}
function mkTex(img){if(c2)return img;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE);let src=img;const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;if(Math.max(w,h)>mx){const c=document.createElement('canvas'),f=mx/Math.max(w,h);c.width=w*f;c.height=h*f;c.getContext('2d').drawImage(img,0,0,c.width,c.height);src=c}
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);const g2=typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext;if(g2)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,g2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function quad(x0,y0,x1,y1,u0,v0,u1,v1,a,w,sk){if(nq>=MAXQ_)return;let i=nq++*24;const f=vb;f[i]=x0+sk;f[i+1]=y0;f[i+2]=u0;f[i+3]=v0;f[i+4]=a;f[i+5]=w;f[i+6]=x1+sk;f[i+7]=y0;f[i+8]=u1;f[i+9]=v0;f[i+10]=a;f[i+11]=w;f[i+12]=x0;f[i+13]=y1;f[i+14]=u0;f[i+15]=v1;f[i+16]=a;f[i+17]=w;f[i+18]=x1;f[i+19]=y1;f[i+20]=u1;f[i+21]=v1;f[i+22]=a;f[i+23]=w}
let cx0,cy0,cx1,cy1;
function spr(n,px,py,s=1,a=1,w=0,sk=0,sy=1,A=ATLAS){const f=A.f[n];if(!f)return;const k=s*K/f[6],x0=px-f[4]*k,y0=py-f[5]*k*sy,x1=x0+f[2]*k,y1=y0+f[3]*k*sy;if(x1<cx0||x0>cx1||y1<cy0||y0>cy1)return;quad(x0,y0,x1,y1,f[0]/A.w,f[1]/A.h,(f[0]+f[2])/A.w,(f[1]+f[3])/A.h,a,w,sk)}
function rot(p,s,a){const f=ATLAS.f[p.n];if(!f||nq>=MAXQ_)return;const k=s*K/f[6],c=Math.cos(p.r)*k,d=Math.sin(p.r)*k,w=f[2]/2,h=f[3]/2,U=[f[0]/ATLAS.w,(f[0]+f[2])/ATLAS.w],V=[f[1]/ATLAS.h,(f[1]+f[3])/ATLAS.h];let i=nq++*24;for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){vb[i]=p.x+sx*w*c-sy*h*d;vb[i+1]=p.y+sx*w*d+sy*h*c;vb[i+2]=U[sx>0?1:0];vb[i+3]=V[sy>0?1:0];vb[i+4]=a;vb[i+5]=0;i+=6}}
function flush(t,w){if(!nq)return;if(c2)return flush2(t);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1f(ubo.w,w);gl.bufferSubData(gl.ARRAY_BUFFER,0,vb.subarray(0,nq*24));gl.drawElements(gl.TRIANGLES,nq*6,gl.UNSIGNED_SHORT,0);nq=0}
// Pflanzplätze je Sorte
const GRID={};for(const[k,nx,ny]of[['wheat',6,5],['carrot',5,5],['berry',5,4],['pumpkin',3,3]]){const g=[];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const q=k==='pumpkin'?[-.9+.9*i,-.9+.9*j]:[-1.15+2.3*i/(nx-1),-1.11+2.22*j/(ny-1)];g.push([q[0]+((i*7+j*3)%5-2)*.03,q[1]+((i*3+j*5)%5-2)*.025])}g.sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]));GRID[k]=g}
const PL=Array.from({length:12},()=>({flash:0,grow:1}));
function drawPlots(t,layer){for(let i=0;i<12;i++){const[x,y]=PLOT[i],[px,py]=proj(x,y);if(layer===0){if(i<S.plots.length)spr('soil',px,py,1,1,PL[i].flash*.35);else spr('wild',px,py);continue}
  const p=S.plots[i];if(!p?.c)continue;const q=prog(p),s=q<.18?0:q<.45?1:q<1?2:3,lo=[0,.18,.45,1][s],hi=[.18,.45,1,1.0001][s],g=s===3?1:.82+.3*(q-lo)/(hi-lo);let m=0;for(const[dx,dy]of GRID[p.c]){const[a,b]=proj(x+dx,y+dy),sw=s>0?Math.sin(t*1.9+a*.021+b*.013)*(s===3?4.5:2.5):0;const bob=s===3?1+.02*Math.sin(t*3+m):1;spr(p.c+s,a,b,g*(s===1?1.15:1),1,PL[i].flash*.5,CALM?0:sw,bob);m++}}}
const byKey=(a,b)=>a.key-b.key;
function drawWorld(t,dt){
 const z=cam.z*DPR,w=cv.width,h=cv.height;cx0=cam.x-w/2/z;cx1=cam.x+w/2/z;cy0=cam.y-h/2/z;cy1=cam.y+h/2/z;if(gl){gl.viewport(0,0,w,h);gl.uniform4f(ubo.c,cam.x,cam.y,2*z/w,-2*z/h);gl.uniform1f(ubo.tm,CALM?0:t%1000)}
 quad(0,0,WPX,WPX,0,0,1,1,1,0,0);flush(tex.world,1);
 drawPlots(t,0);E.sort(byKey);
 // Felder liegen vor den Betrieben und hinter dem unteren Weg
 const fk=proj(13,-1.2)[1]-60;let done=0;
 for(const e of E){if(!done&&e.key>1900&&e.key>fk){drawPlots(t,1);done=1}if(!e.n)continue;if(e.bump>0)e.bump=Math.max(0,e.bump-dt*2.6);const b=e.bump?Math.sin(e.bump*9)*e.bump*.07:0;if(e.sh){flush(tex.atlas,0);spr(e.n,e.px,e.py,e.s*(1-b*.5),e.a,e.w,0,1+b*1.6,LOCOM[e.sh]);flush(LI[e.sh].t,0);continue}spr(e.n,e.px,e.py,e.s*(1-b*.5),e.a,e.w+(e.bump>.8?.12:0),e.sway&&!CALM?Math.sin(t*1.1+e.ph)*e.sway:0,1+b*1.6)}
 if(!done)drawPlots(t,1);
 for(const p of PT){if(p.l<=0)continue;p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;const q=1-p.l/p.t;rot(p,p.s0+(p.s1-p.s0)*q,p.a*Math.min(1,(1-q)*2.2)*Math.min(1,q*8+.2))}
 for(let i=0;i<5;i++){const q=CALM?0:t,x=((q*(9+i*3)+i*980)%4600)-700,y=300+i*610;spr('cshadow',x,y,2.6+i*.4,.42)}
 for(let i=0;i<7;i++){const q=CALM?0:t,x=((q*(13+i*2)+i*640)%4300)-600;spr('cloud',x,[70,2990,190,3040,20,2900,130][i],1.5+.25*(i%3),.9)}
 flush(tex.atlas,0)}
// ---- Kamera ----
function resize(){VW=innerWidth;VH=innerHeight;DPR=Math.min(devicePixelRatio||1,2.25)*qual;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR);minZ=Math.max(VW,VH)/WPX*1.005;cam.z=Math.max(minZ,Math.min(maxZ(),cam.z));clampCam()}
const maxZ=()=>Math.max(minZ*1.4,1.15);let qual=1;
function clampCam(){const a=VW/2/cam.z,b=VH/2/cam.z;cam.x=Math.max(a,Math.min(WPX-a,cam.x));cam.y=Math.max(b,Math.min(WPX-b,cam.y))}
const toWorld=(sx,sy)=>[cam.x+(sx-VW/2)/cam.z,cam.y+(sy-VH/2)/cam.z],toScreen=(px,py)=>[(px-cam.x)*cam.z+VW/2,(py-cam.y)*cam.z+VH/2];
function zoomAt(f,sx,sy){const[a,b]=toWorld(sx,sy);cam.z=Math.max(minZ,Math.min(maxZ(),cam.z*f));cam.x=a-(sx-VW/2)/cam.z;cam.y=b-(sy-VH/2)/cam.z;clampCam()}
function focus(x,y,z=cam.z,fy=.5,h=1,fx=.5){const[px,py]=proj(x,y,h);cam.to={x:px+(.5-fx)*VW/z,y:py+(.5-fy)*VH/z,z:Math.max(minZ,Math.min(maxZ(),z)),t:0,x0:cam.x,y0:cam.y,z0:cam.z}}
function camStep(dt){if(cam.to){const c=cam.to;c.t=Math.min(1,c.t+dt*(CALM?9:2.2));const e=1-(1-c.t)**3;cam.z=c.z0+(c.z-c.z0)*e;cam.x=c.x0+(c.x-c.x0)*e;cam.y=c.y0+(c.y-c.y0)*e;if(c.t>=1)cam.to=null;clampCam()}
 else if(!ptr.size&&(Math.abs(cam.vx)+Math.abs(cam.vy)>2)){cam.x-=cam.vx*dt/cam.z;cam.y-=cam.vy*dt/cam.z;const f=Math.exp(-dt*4.5);cam.vx*=f;cam.vy*=f;clampCam()}}
// ---- Berührung: wischen, ziehen, zoomen, tippen ----
const ptr=new Map();let mode=null,moved=0,pinch=0,lastM=0;
const plotAt=(sx,sy)=>{const[gx,gy]=unproj(...toWorld(sx,sy));for(let i=0;i<12;i++)if(Math.abs(gx-PLOT[i][0])<1.55&&Math.abs(gy-PLOT[i][1])<1.5)return i;return-1};
function hitAt(sx,sy){const[x,y]=toWorld(sx,sy);let b=null;for(const e of E)if(e.hit&&e.n&&x>e.px+e.hit[0]&&x<e.px+e.hit[2]&&y>e.py+e.hit[1]&&y<e.py+e.hit[3]&&(!b||e.key>b.key))b=e;if(!b||b.act==='folk'||b.act==='bahnhof')for(const e of[EB.loco,...EB.wag])if(e.n&&Math.abs(x-e.px)<100&&y<e.py+40&&y>e.py-118)return{act:'zug'};return b}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture?.(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);cam.to=null;cam.vx=cam.vy=0;if(ptr.size===2){mode='pinch';const[a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);return}
 moved=0;lastM=performance.now();const i=plotAt(e.clientX,e.clientY);mode=i>=0&&i<S.plots.length&&plotTouch(i,1)?'field':'pan'});
cv.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(mode==='pinch'&&ptr.size>1){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);cam.x-=dx/2/cam.z;cam.y-=dy/2/cam.z;zoomAt(d/(pinch||d),(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;return}
 if(mode==='field'){for(let q=0;q<=1;q+=.25){const i=plotAt(o[0]+dx*q,o[1]+dy*q);if(i>=0&&i<S.plots.length)plotTouch(i)}return}
 if(mode==='pan'){moved+=Math.abs(dx)+Math.abs(dy);if(moved>7){cam.x-=dx/cam.z;cam.y-=dy/cam.z;clampCam();const t=performance.now(),d=Math.max(8,t-lastM)/1000;lastM=t;cam.vx=cam.vx*.6+dx/d*.4;cam.vy=cam.vy*.6+dy/d*.4}}});
const up=e=>{if(!ptr.delete(e.pointerId))return;if(mode==='pan'&&moved<=7&&e.type==='pointerup')tapWorld(e.clientX,e.clientY);if(performance.now()-lastM>90)cam.vx=cam.vy=0;if(ptr.size===1&&mode==='pinch'){mode='pan';moved=99}if(!ptr.size){if(mode==='field')dirty=1;mode=null}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0014),e.clientX,e.clientY)},{passive:false});
cv.addEventListener('contextmenu',e=>e.preventDefault());cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false});cv.addEventListener('webglcontextrestored',()=>{initGL();tex={world:mkTex(IMG.world),atlas:mkTex(IMG.atlas)};for(const k in LI)if(LI[k].ok)LI[k].t=mkTex(LI[k].im);ready=true});addEventListener('resize',resize);
// ---- Bildschleife ----
let SCR=null;   // gesetzt, solange Karte, Region, Schuppen oder Minispiel das Bild füllt
let lt=0,slow=0,FPS=60;const CH={bread:[.75,.55,3.9],jam:[-.85,.75,3.4],cake:null,soup:[-.8,.35,4.0]};
function frame(ms){requestAnimationFrame(frame);const dt=Math.min(.05,(ms-lt)/1000||.016);FPS+=(1/Math.max(.004,(ms-lt)/1000)-FPS)*.04;lt=ms;if(!ready||document.hidden)return;const t=ms/1000;handTick(t);if(SCR){SCR(t,dt);return}
 if(FPS<42&&qual>.6){if(++slow>150){qual-=.15;slow=0;FPS=60;resize()}}else slow=0;
 camStep(dt);if(!CALM||TR.mode!=='stand')walkers(CALM?0:dt);trainStep(dt);for(const p of PL)p.flash=Math.max(0,p.flash-dt*3);EB.sail.n='sail'+(CALM?0:Math.floor(t*7)%6);
 chim-=dt;if(chim<0&&!CALM){chim=.55;for(const k of MADE)if(CH[k]&&S.ws[k]?.q.length){const c=CH[k],f=FAC[k];puff(...proj(f[0]+c[0],f[1]+c[1],c[2]),.8)}const h=HOUSES[R(HOUSES.length)];puff(...proj(h[0]+.5,h[1]+.45,3.05),.5)}
 drawWorld(t,dt);place()}
// Zustand -> Aussehen
function syncWorld(){EB.station.n='st'+home();for(const k of MADE)EB[k].n=G[k].l<=S.lvl?'f_'+k:'lot';const i=S.plots.length;if(i<MAXPLOT){const[x,y]=PLOT[i],[px,py]=proj(x,y);Object.assign(EB.sale,{n:'sale',px,py,key:Math.max(py,1902),act:'plot',hit:[-70,-110,70,40]})}else EB.sale.n=null}
