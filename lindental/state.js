'use strict';
// ===== Spielregeln und Spielstand (gleicher Speicherplatz seit Version 1, alte Stände werden ergänzt) =====
const now=()=>Date.now(),R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)],nf=n=>Math.round(n).toLocaleString('de-DE');
const G={wheat:{n:'Weizen',v:1,l:1,t:8},carrot:{n:'Möhren',v:2,l:2,t:13},berry:{n:'Erdbeeren',v:3,l:3,t:20},pumpkin:{n:'Kürbisse',v:5,l:5,t:32},
 bread:{n:'Brote',v:4,l:1,t:9,from:{wheat:10},w:'Bäckerei',do:'Backen'},jam:{n:'Marmeladen',v:9,l:3,t:16,from:{berry:10},w:'Marmeladenküche',do:'Einkochen'},
 cake:{n:'Möhrenkuchen',v:10,l:4,t:20,from:{wheat:10,carrot:10},w:'Konditorei',do:'Backen'},soup:{n:'Kürbissuppen',v:18,l:6,t:28,from:{pumpkin:10,carrot:10},w:'Suppenküche',do:'Kochen'}};
const CROPS=['wheat','carrot','berry','pumpkin'],MADE=['bread','jam','cake','soup'],YIELD=10,BATCH=5,MAXQ=3,MAXPLOT=12;
const need=l=>50+35*(l-1)+12*(l-1)**2,orderValue=l=>30+22*(l-1);
const BOTS=['Renate','Kalle','Ayşe','Jürgen'],FOLK=['Frau Holm','Opa Willi','Lena','Bäcker Timm','Marta','Herr Yıldız','Tante Gerda','Förster Ole','Nele','Dr. Brandt'];
const TOWNS=['Lindental','Apfelbach','Moosbrück','Sonnau','Kirschwerder'];
const TASKS=[{k:'wheat',i:'g_wheat',n:x=>`Ernte ${x} Weizen`,t:[100,250,500,1000,2500,5000,10000]},{k:'bread',i:'g_bread',n:x=>`Backe ${x} Brote`,t:[10,25,50,100,250,500,1000]},{k:'orders',i:'n_market',n:x=>`Erfülle ${x} Aufträge`,t:[3,10,25,50,100,250]},{k:'given',i:'n_barn',n:x=>`Lade ${x} Waren in Züge`,t:[50,150,400,1000,2500,6000]},{k:'helped',i:'heart',n:x=>`Hilf ${x} Nachbarn`,t:[1,5,15,40,100]},{k:'trains',i:'n_train',n:x=>`Beende ${x} Expeditionen`,t:[2,5,12,25,50]},{k:'weichen',i:'n_switch',n:x=>`Schaffe ${x} Weichen-Level`,t:[2,5,10,20,40]},{k:'mini',i:'n_play',n:x=>`Gewinne ${x} Minispiele`,t:[2,6,15,30,60]},{k:'events',i:'camera',n:x=>`Erlebe ${x} Ereignisse`,t:[2,6,15,30,60]}];
const ADN={double:'Auftrag verdoppeln',speed:'Sofort fertig',gift:'Geschenk',rescue:'Weiterfahren'};
const KEY='lindental1';let S,dirty=1;
const unlocked=()=>Object.keys(G).filter(k=>G[k].l<=S.lvl);
// ---- Eisenbahnnetz ----
const MAT={wood:'Märchenholz',stone:'Bergstein',copper:'Kupfer',gear:'Zahnräder',ice:'Eiskristalle',glass:'Sonnenglas',pearl:'Perlen'};
const REG=[{k:'home',n:'Lindental'},
 {k:'wald',n:'Flüsterwald',m:'wood',who:15,npc:'Mira',amb:'a_wald',b:['Pilzhaus','Sägemühle','Baumhaus'],d:'Ein geheimnisvoller Wald, in dem nachts die Pilze leuchten.',hi:'Ein Zug! Ich habe seit Jahren keinen mehr gehört. Willkommen im Flüsterwald!',ok:['Das Pilzhaus ist wieder bewohnt! Riechst du die Suppe?','Die Säge singt wieder. Jetzt haben wir Holz für alle!','Schau, das Baumhaus leuchtet! Der Wald flüstert dir ein Danke zu.']},
 {k:'berg',n:'Steinbrunn',m:'stone',who:16,npc:'Alois',amb:'a_wind',b:['Berghütte','Käserei','Bergkapelle'],d:'Ein verlassenes Bergdorf, hoch über den Wolken.',hi:'Ja mei, eine Lok bei uns heroben! Hilfst du uns, das Dorf herzurichten?',ok:['Endlich wieder ein warmer Ofen in der Hütte!','Der erste Käse reift schon. Der wird dir schmecken!','Hörst du die Glocke? Ganz Steinbrunn feiert dich!']},
 {k:'mine',n:'Kupferschacht',m:'copper',who:17,npc:'Hilde',amb:'a_wind',b:['Grubenhaus','Förderturm','Stollen'],d:'Eine alte Mine, in der noch Kupfer glitzert.',hi:'Glück auf! Ich bin Hilde. Hier unten glitzert mehr, als du denkst.',ok:['Ein Dach über dem Kopf, danke dir!','Der Förderturm dreht sich wieder, hör mal!','Der Stollen ist frei. Glück auf, mein Freund!']},
 {k:'industrie',n:'Rostingen',m:'gear',who:18,npc:'Bruno',amb:'a_wiese',b:['Zahnradwerkstatt','Fabrik','Wasserturm'],d:'Ein vergessenes Industriegebiet, das wieder grün werden will.',hi:'Alles eingerostet hier. Mit dir kriegen wir das wieder zum Laufen!',ok:['Hör, wie die Zahnräder schnurren!','Die Fabrik läuft wieder, diesmal ganz sauber.','Frisches Wasser für alle! Sogar die Bäume freuen sich.']},
 {k:'frost',n:'Frostgipfel',m:'ice',who:19,npc:'Ida',amb:'a_wind',b:['Schneegasthof','Winterhaus','Sternwarte'],d:'Ein verschneites Gebirge mit glitzernden Kristallen.',hi:'Brrr, komm schnell ans Feuer! Ach so, das brennt ja gar nicht mehr.',ok:['Heißer Kakao für alle im Gasthof!','Im Winterhaus brennt wieder Licht.','Von hier siehst du jeden Stern. Einer davon gehört dir!']},
 {k:'oase',n:'Oase Safira',m:'glass',who:20,npc:'Farid',amb:'a_wind',b:['Basar','Wüstenpalast','Oasentor'],d:'Eine Wüstenstadt unter türkisen Kuppeln.',hi:'Willkommen, Reisender! Der Sand hat unsere Stadt fast verschluckt.',ok:['Der Basar duftet wieder nach Gewürzen!','Der Palast strahlt heller als die Sonne.','Das Tor steht offen, für dich immer!']},
 {k:'insel',n:'Korallenbucht',m:'pearl',who:21,npc:'Lani',amb:'a_meer',b:['Pfahlhaus','Strandhaus','Leuchtturm'],d:'Eine tropische Insel am Ende der Schienen.',hi:'Aloha! Ein Zug, der übers Meer kommt? Das glaubt mir keiner!',ok:['Das Pfahlhaus steht wieder fest über den Wellen.','Im Strandhaus wird schon getanzt!','Der Leuchtturm zeigt jetzt allen den Weg zu uns.']}];
const RAR=['Gewöhnlich','Ungewöhnlich','Selten','Episch','Legendär'];
// sp Tempo, cap Laderaum, rng Reichweite, steam 1 = Dampf
const LOC={emma:{n:'Emma',r:0,sp:2,cap:1,rng:2,steam:1,m:1,d:'Lindentals treue alte Dampflok. Sie hat auf dich gewartet.',how:'Von Anfang an dabei'},
 fritz:{n:'Fritz',r:0,sp:3,cap:1,rng:3,steam:1,m:1,d:'Klein, blau und immer ein bisschen zu schnell.',how:'Baue das Pilzhaus im Flüsterwald auf'},
 hummel:{n:'Hummel',r:1,sp:4,cap:1,rng:4,steam:0,m:1,d:'Brummt wie eine Biene und trägt sogar Flügel.',how:'Fotografiere 3 seltene Loks'},
 steinbock:{n:'Steinbock',r:1,sp:2,cap:3,rng:4,steam:1,m:2,d:'Klettert mit seinem Zahnrad jeden Berg hinauf.',how:'Baue Steinbrunn ganz auf'},
 fuchs:{n:'Grubenfuchs',r:2,sp:4,cap:2,rng:5,steam:0,m:3,d:'Findet mit seinen Leuchtaugen jeden Weg unter Tage.',how:'Baue den Kupferschacht ganz auf'},
 stahlross:{n:'Stahlross',r:2,sp:2,cap:5,rng:5,steam:1,m:4,d:'Stark wie zwanzig Pferde und glänzend poliert.',how:'Baue Rostingen ganz auf'},
 schnee:{n:'Schneekönigin',r:3,sp:3,cap:4,rng:6,steam:1,m:5,d:'Ihr Schneepflug macht jede Strecke frei.',how:'Baue Frostgipfel ganz auf'},
 wueste:{n:'Wüstenwind',r:3,sp:5,cap:3,rng:7,steam:1,m:6,d:'Gleitet mit goldener Kuppel über die Dünen.',how:'Baue die Oase Safira ganz auf'},
 koralle:{n:'Korallenexpress',r:3,sp:5,cap:4,rng:7,steam:0,m:7,d:'Schnittig wie ein Fisch, mit Surfbrett auf dem Dach.',how:'Baue die Korallenbucht ganz auf'},
 stern:{n:'Sternenlicht',r:4,sp:5,cap:6,rng:8,steam:1,m:5,d:'Man sagt, sie fährt auf dem Licht der Sterne.',how:'Stelle den Bahnhof und alle Regionen fertig'}};
const REW=[null,null,'steinbock','fuchs','stahlross','schnee','wueste','koralle'];
const lo=k=>{const L=LOC[k],v=S.locos[k]?.lv||0;return{...L,sp:Math.min(6,L.sp+v),cap:L.cap+v}};
const story=()=>{for(let i=1;i<8;i++)if(S.reg[i]<4)return i;return 0},hmat=k=>S.mat[k]||0,home=()=>Math.min(4,S.built);
const ST=[{t:'Dach',d:'Ein neues Dach für den Bahnhof',c:0,m:{}},{t:'Bahnhofsuhr',d:'Die große Uhr soll wieder laufen',c:150,m:{wood:4}},{t:'Blumen und Laternen',d:'Der Bahnsteig soll wieder blühen',c:350,m:{stone:5}},{t:'Turm',d:'Der Turm macht den Bahnhof komplett',c:700,m:{copper:5,gear:4}}];
const canPay=x=>S.coins>=x.c&&Object.entries(x.m).every(([k,n])=>hmat(k)>=n);
function newTrain(r){const s=S.reg[r],i=(r-1)*4+Math.min(3,s),z=nd=>Object.fromEntries(Object.keys(nd).map(k=>[k,0]));let nd,m={};
 if(r===1&&s===0)nd={wheat:20,bread:5};else if(r===1&&s===1)nd={wheat:30,bread:10};
 else{const u=unlocked(),mk=u.filter(k=>MADE.includes(k)),cr=u.filter(k=>CROPS.includes(k)),g=[...new Set([cr.at(-1-(i%Math.min(2,cr.length))),mk.at(-1-(i%Math.min(2,mk.length))),i%2?'wheat':'bread'])].slice(0,i<3?2:3),V=45+36*i;nd={};for(const k of g){const q=V/g.length/G[k].v*1.1;nd[k]=Math.max(MADE.includes(k)?5:10,Math.round(q/5)*5)}}
 if(s>0&&s<4&&r>1)m={[REG[r-1].m]:s};return{r,s,need:nd,got:z(nd),mine:z(nd),m}}
const full=()=>Object.keys(S.train.need).every(k=>S.train.got[k]>=S.train.need[k])&&Object.entries(S.train.m).every(([k,n])=>hmat(k)>=n);
function setDest(r){for(const[k,n]of Object.entries(S.train.mine))add(k,n);S.train=newTrain(r)}
const tripCoins=(r,s)=>70+35*((r-1)*4+Math.min(4,s)),tripMat=()=>2+lo(S.loco).cap;
function newOrder(){const L=S.lvl,kmax=L<3?1:L<6?2:3,k=1+R(kmax),u=unlocked().sort(()=>Math.random()-.5).slice(0,k),val=orderValue(L)*(.8+Math.random()*.5),busy=S.orders.map(o=>o.who);let sum=0,who=R(FOLK.length);while(busy.includes(who))who=R(FOLK.length);
 const it=u.map(g=>{let q=Math.max(1,Math.round(val/u.length/G[g].v));if(q>8)q=Math.round(q/5)*5;sum+=q*G[g].v;return[g,q]});return{who,it,c:Math.round(sum*1.4),x:Math.round(sum*.5)}}
function fresh(){S={lvl:1,xp:0,coins:60,tix:3,inv:{wheat:20,bread:5},plots:Array.from({length:6},()=>({c:'wheat',t:1})),seed:'wheat',ws:{},orders:[],feed:[],built:0,stats:{},claim:{},gift:0,wl:1,ads:{},snd:1,start:now(),tut:0};S.inv={wheat:0,bread:0};extend();
 S.orders=[{who:1,it:[['wheat',20]],c:30,x:14},{who:0,it:[['bread',10]],c:56,x:20}];S.orders.push(newOrder());S.train=newTrain(1);say(0,'Schön, dass der Bahnhof wieder aufmacht! Wir packen alle mit an.')}
// ergänzt fehlende Felder, auch bei Spielständen aus Version 1 und 2
function extend(){const old=S.reg===undefined&&S.tut===undefined;S.reg??=[4,0,0,0,0,0,0,0];S.mat??={};S.locos??={emma:{lv:0}};S.loco??='emma';S.photos??=0;S.mg??={sort:1,link:1,find:1};S.vol??={m:S.snd?.6:0,s:S.snd?.8:0,a:S.snd?.6:0};S.hap??=1;S.rq??={};S.bag??=[];S.act??=0;S.exp??=null;S.ev??=null;S.offer??=null;S.seen??={};
 if(old&&S.lvl===1&&!S.xp&&!S.built)return fresh(); // v2 nur kurz geöffnet, nichts gespielt: Einführung zeigen
 if(old){S.tut=99;S.news=1;const m=S.train?.mine||{};S.inv??={};for(const k in m)add(k,m[k]);S.train=newTrain(1)}
 if(!S.train?.need||S.train.r===undefined)S.train=newTrain(story()||1)}
function load(d){try{S=d||JSON.parse(localStorage.getItem(KEY))}catch{}if(!S?.plots)fresh();else extend()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const have=k=>S.inv[k]||0,add=(k,n)=>S.inv[k]=have(k)+n,stat=(k,n=1)=>S.stats[k]=(S.stats[k]||0)+n,st=k=>S.stats[k]||0;
function say(b,t){S.feed.unshift([b,t]);S.feed.length=Math.min(S.feed.length,5)}
const WS=k=>S.ws[k]??={lv:0,q:[],done:0},dur=k=>S.tut<7?3500:G[k].t*1000*.85**WS(k).lv,upc=k=>Math.round(G[k].v*30*2**WS(k).lv/10)*10,plotCost=()=>80*2**(S.plots.length-6);
const can=it=>it.every(([k,n])=>have(k)>=n);
const ripeAt=p=>p.t+G[p.c].t*1000,prog=p=>Math.min(1,(now()-p.t)/(G[p.c].t*1000)),stage=p=>!p.c?0:now()>=ripeAt(p)?3:now()-p.t>G[p.c].t*450?2:1;
const goal=(t,c)=>t.t[c]??t.t.at(-1)*2**(c-t.t.length+1),rew=c=>[40+60*c*(c+1)/2,1+Math.floor(c/2)],giftC=()=>50+S.lvl*25;
const claimable=()=>TASKS.filter(t=>st(t.k)>=goal(t,S.claim[t.k]||0)).length;
// Weichenspiel
const KIND=['wheat','berry','bread','carrot','pumpkin'],conf=l=>({n:l<3?2:l<6?3:l<10?4:5,goal:5+Math.min(l,15),v:52+Math.min(l,20)*4,gap:Math.max(1.6,4.300-l*.17)});
function build(n){const xs=Array.from({length:n},(_,i)=>40+i*280/(n-1)),N=[];(function f(a,b,d){const id=N.length,nd={id,x:(xs[a]+xs[b])/2,y:d?60+d*92:70,s:0};N.push(nd);if(a===b){nd.leaf=a;nd.y=372;return id}const m=Math.floor((a+b)/2);nd.c=[f(a,m,d+1),f(m+1,b,d+1)];nd.s=R(2);return id})(0,n-1,0);return N}
const bez=(a,b,t)=>{const m=(a.y+b.y)/2,u=1-t;return[u**3*a.x+3*u*u*t*a.x+3*u*t*t*b.x+t**3*b.x,u**3*a.y+3*u*u*t*m+3*u*t*t*m+t**3*b.y]};
