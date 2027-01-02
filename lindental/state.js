'use strict';
// ===== Spielregeln und Spielstand (unverändert aus Version 1, gleicher Speicherplatz) =====
const now=()=>Date.now(),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],nf=n=>Math.round(n).toLocaleString('de-DE');
const G={wheat:{n:'Weizen',v:1,l:1,t:8},carrot:{n:'Möhren',v:2,l:2,t:13},berry:{n:'Erdbeeren',v:3,l:3,t:20},pumpkin:{n:'Kürbisse',v:5,l:5,t:32},
 bread:{n:'Brote',v:4,l:1,t:9,from:{wheat:10},w:'Bäckerei',do:'Backen'},jam:{n:'Marmeladen',v:9,l:3,t:16,from:{berry:10},w:'Marmeladenküche',do:'Einkochen'},
 cake:{n:'Möhrenkuchen',v:10,l:4,t:20,from:{wheat:10,carrot:10},w:'Konditorei',do:'Backen'},soup:{n:'Kürbissuppen',v:18,l:6,t:28,from:{pumpkin:10,carrot:10},w:'Suppenküche',do:'Kochen'}};
const CROPS=['wheat','carrot','berry','pumpkin'],MADE=['bread','jam','cake','soup'],YIELD=10,BATCH=5,MAXQ=3,MAXPLOT=12;
const need=l=>50+35*(l-1)+12*(l-1)**2,orderValue=l=>30+22*(l-1);
const BOTS=['Renate','Kalle','Ayşe','Jürgen'],FOLK=['Frau Holm','Opa Willi','Lena','Bäcker Timm','Marta','Herr Yıldız','Tante Gerda','Förster Ole','Nele','Dr. Brandt'];
const TOWNS=['Lindental','Apfelbach','Moosbrück','Sonnau','Kirschwerder'];
const TASKS=[{k:'wheat',i:'g_wheat',n:x=>`Ernte ${x} Weizen`,t:[100,250,500,1000,2500,5000,10000]},{k:'bread',i:'g_bread',n:x=>`Backe ${x} Brote`,t:[10,25,50,100,250,500,1000]},{k:'orders',i:'n_market',n:x=>`Erfülle ${x} Aufträge`,t:[3,10,25,50,100,250]},{k:'given',i:'n_barn',n:x=>`Gib dem Verein ${x} Waren`,t:[50,150,400,1000,2500,6000]},{k:'helped',i:'heart',n:x=>`Hilf ${x} Nachbarn`,t:[1,5,15,40,100]},{k:'trains',i:'n_train',n:x=>x!=='1'?`Schickt ${x} Züge los`:'Schickt den ersten Zug los',t:[1,3,8,20,50]},{k:'weichen',i:'n_switch',n:x=>`Schaffe ${x} Weichen-Level`,t:[2,5,10,20,40]}];
const ADN={double:'Auftrag verdoppeln',speed:'Sofort fertig',gift:'Geschenk',rescue:'Weiterfahren'};
const KEY='lindental1';let S,dirty=1;
const unlocked=()=>Object.keys(G).filter(k=>G[k].l<=S.lvl);
function newTrain(n){const o=unlocked().filter(k=>!['wheat','bread'].includes(k)),nd={wheat:200+100*n,bread:40+20*n};if(n>1&&o.length){const k=pick(o.slice(-2));nd[k]=CROPS.includes(k)?60+30*n:15+10*n}
 const z=()=>Object.fromEntries(Object.keys(nd).map(k=>[k,0]));return{n,need:nd,got:z(),mine:z()}}
function newOrder(){const L=S.lvl,kmax=L<3?1:L<6?2:3,k=1+R(kmax),u=unlocked().sort(()=>Math.random()-.5).slice(0,k),val=orderValue(L)*(.8+Math.random()*.5),busy=S.orders.map(o=>o.who);let sum=0,who=R(FOLK.length);while(busy.includes(who))who=R(FOLK.length);
 const it=u.map(g=>{let q=Math.max(1,Math.round(val/u.length/G[g].v));if(q>8)q=Math.round(q/5)*5;sum+=q*G[g].v;return[g,q]});return{who,it,c:Math.round(sum*1.4),x:Math.round(sum*.5)}}
function fresh(){S={lvl:1,xp:0,coins:60,tix:3,inv:{wheat:20,bread:5},plots:Array.from({length:6},()=>({c:'wheat',t:1})),seed:'wheat',ws:{},orders:[],feed:[],built:0,stats:{},claim:{},gift:0,wl:1,ads:{},snd:1,start:now()};
 S.orders=[{who:1,it:[['wheat',20]],c:30,x:14},{who:0,it:[['bread',10]],c:56,x:20}];S.orders.push(newOrder());S.train=newTrain(1);S.train.got.wheat=60;S.train.got.bread=10;say(0,'Willkommen im Bahnverein! Zusammen kriegen wir den Zug voll.')}
function load(d){try{S=d||JSON.parse(localStorage.getItem(KEY))}catch{}if(!S?.plots)fresh()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const have=k=>S.inv[k]||0,add=(k,n)=>S.inv[k]=have(k)+n,stat=(k,n=1)=>S.stats[k]=(S.stats[k]||0)+n,st=k=>S.stats[k]||0;
function say(b,t){S.feed.unshift([b,t]);S.feed.length=Math.min(S.feed.length,5)}
const WS=k=>S.ws[k]??={lv:0,q:[],done:0},dur=k=>G[k].t*1000*.85**WS(k).lv,upc=k=>Math.round(G[k].v*30*2**WS(k).lv/10)*10,plotCost=()=>80*2**(S.plots.length-6);
const can=it=>it.every(([k,n])=>have(k)>=n);
const ripeAt=p=>p.t+G[p.c].t*1000,prog=p=>Math.min(1,(now()-p.t)/(G[p.c].t*1000)),stage=p=>!p.c?0:now()>=ripeAt(p)?3:now()-p.t>G[p.c].t*450?2:1;
const goal=(t,c)=>t.t[c]??t.t.at(-1)*2**(c-t.t.length+1),rew=c=>[40+60*c*(c+1)/2,1+Math.floor(c/2)],giftC=()=>50+S.lvl*25;
const claimable=()=>TASKS.filter(t=>st(t.k)>=goal(t,S.claim[t.k]||0)).length;
// Weichenspiel
const KIND=['wheat','berry','bread','carrot','pumpkin'],conf=l=>({n:l<3?2:l<6?3:l<10?4:5,goal:5+Math.min(l,15),v:52+Math.min(l,20)*4,gap:Math.max(1.6,4.300-l*.17)});
function build(n){const xs=Array.from({length:n},(_,i)=>40+i*280/(n-1)),N=[];(function f(a,b,d){const id=N.length,nd={id,x:(xs[a]+xs[b])/2,y:d?60+d*92:70,s:0};N.push(nd);if(a===b){nd.leaf=a;nd.y=372;return id}const m=Math.floor((a+b)/2);nd.c=[f(a,m,d+1),f(m+1,b,d+1)];nd.s=R(2);return id})(0,n-1,0);return N}
const bez=(a,b,t)=>{const m=(a.y+b.y)/2,u=1-t;return[u**3*a.x+3*u*u*t*a.x+3*u*t*t*b.x+t**3*b.x,u**3*a.y+3*u*u*t*m+3*u*t*t*m+t**3*b.y]};
// Töne
let ac;function beep(...f){if(!S.snd)return;try{ac??=new AudioContext();f.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.085;o.type='triangle';o.frequency.value=q;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.19)})}catch{}}
function whistle(){if(!S.snd)return;try{ac??=new AudioContext();const t=ac.currentTime;for(const q of[622,740,932]){const o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(q*.97,t);o.frequency.linearRampToValueAtTime(q,t+.1);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.022,t+.06);g.gain.setValueAtTime(.022,t+.55);g.gain.linearRampToValueAtTime(0,t+.8);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.85)}}catch{}}
