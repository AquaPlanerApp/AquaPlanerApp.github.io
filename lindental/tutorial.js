'use strict';
// ===== Sprechblasen, Zeigehand und das Tutorial =====
let TCB=null,GUIDE=null;
function talk(who,name,text,cb,btn='Weiter'){const e=$('talk');TCB=cb||null;e.className=cb?'on':'on hint';e.innerHTML=`${ic('p'+who,cb?150:96)}<div class="tb"><b>${name}</b><p>${text}</p>${cb?`<button class="b" data-a="talk">${btn}</button>`:''}</div>`;e.hidden=false;if(cb)snd('pop',.7)}
const hush=()=>{$('talk').hidden=true;TCB=null};
function talkNext(){const f=TCB;hush();snd('click');f?.()}
// Hinweis nach Tippen auf das Hauptziel: zeigt kurz auf das Feld
function guide(o){GUIDE={...o,end:now()+6000}}
function handTick(t){const h=$('hand'),a=$('arro'),r=$('ring'),p=GUIDE,off=()=>{h.style.opacity=a.style.opacity=r.style.opacity=0};if(!p||$('dlg').open||p.end&&now()>p.end||TCB){if(p?.end&&now()>p.end)GUIDE=null;return off()}
 let x,y,R_=46;const b=CALM?0:Math.sin(t*5);
 if(p.sw){if(mode==='field')return off();const o=[0,1,2,5,4,3],q=CALM?.3:(t*.34)%1.25,u=Math.min(.999,q)*5,i=Math.floor(u),P=j=>toScreen(...proj(...PLOT[o[j]])),A_=P(i),B_=P(Math.min(5,i+1)),f=u-i;x=A_[0]+(B_[0]-A_[0])*f;y=A_[1]+(B_[1]-A_[1])*f;h.style.transform=`translate(${x-26}px,${y-4}px) rotate(-8deg)`;h.style.opacity=q>1?Math.max(0,1-(q-1)*9):Math.min(1,q*9);a.style.opacity=r.style.opacity=0;return}
 if(p.w){[x,y]=toScreen(...proj(...p.w));R_=p.R||58}else if(p.r){if(!RG)return off();[x,y]=RS(...p.r);R_=72}else if(p.s){const e=document.querySelector(p.s);if(!e||!e.getClientRects().length)return off();let c=e.getBoundingClientRect();const B=$('body').getBoundingClientRect();if($('body').contains(e)&&(c.top<B.top||c.bottom>B.bottom+4)){e.scrollIntoView({block:'center'});c=e.getBoundingClientRect()}x=c.left+c.width/2;y=c.top+c.height/2;R_=Math.min(64,Math.max(c.width,c.height)/2+6)}
 if(p.s){h.style.transform=`translate(${x-20}px,${y-4+b*6}px) rotate(-8deg)`;h.style.opacity=1;a.style.opacity=0}else{a.style.transform=`translate(${x-31}px,${Math.max(4,y-R_-66-Math.abs(b)*13)}px)`;a.style.opacity=1;h.style.opacity=0}
 r.style.transform=`translate(${x-R_}px,${y-R_}px) scale(${1+.06*b})`;r.style.width=r.style.height=2*R_+'px';r.style.opacity=1}
const OT=[14,'Schaffner Otto'];
const TUT={seeds:0,allow:null,sub:'',may(k){return this.allow===k},
 start(){document.body.classList.add('tut');$('skip').hidden=false;if(S.tut===8&&!S.exp)S.tut=S.reg[1]?10:6;this.go(S.tut)},
 go(i){S.tut=i;this.sub='';this.allow=null;GUIDE=null;hush();save();dirty=1;const F=this.in[i];F?.call(this)},
 hint(k,t){if(this.sub===k)return;this.sub=k;talk(...OT,t)},
 in:{0(){focus(STN[0]+1,STN[1]-1,Math.max(minZ,Math.min(.6,VH/(10*K),VW/(13*K))),.42,1.2);setTimeout(()=>S.tut===0&&talk(...OT,'Oh, Besuch! Willkommen in Lindental. Ich bin Otto, der letzte Schaffner.',()=>this.go(1)),1100)},
  1(){talk(...OT,'Früher fuhren von hier Züge in sieben Länder. Bringen wir sie zusammen wieder auf die Schiene?',()=>this.go(2),'Na klar!')},
  2(){const[x,y]=PLOT[4];focus(x-.6,y+.8,Math.max(minZ,Math.min(.62,VW/(14*K),VH/(10.5*K))),.42,0);this.hint('a','Für die Reise brauchen wir Weizen. Wische mit dem Finger über das goldene Feld!');GUIDE={sw:1}},
  3(){hamStart();this.hint('a','Prima! Aber das Dach ist undicht. Tippe dreimal auf den Bahnhof und hämmere mit!')},
  4(){focus(...FAC.bread,Math.max(minZ,Math.min(.7,VH/(8*K),VW/(9*K))),.5,1.2);this.allow='f:bread'},
  5(){closeP();focus(...FAC.bread,Math.max(minZ,Math.min(.7,VH/(8*K),VW/(9*K))),.55,1.2)},
  6(){focus(-9,TY,Math.max(minZ,Math.min(.55,VH/(9.5*K),VW/(13*K))),.5,1);this.allow='zug'},
  7(){this.allow='zug';this.hint('a','Alles an Bord! Tippe auf Abfahrt.');GUIDE={s:'#dep'}},
  8(){if(S.exp&&!SCR&&TR.mode==='away')mapOpen()},9(){},
  10(){this.seeds=1;S.seed='wheat';dirty=1;setTimeout(()=>{if(S.tut!==10)return;const[x,y]=PLOT[4];focus(x-.6,y+.8,Math.max(minZ,Math.min(.62,VW/(14*K),VH/(10.5*K))),.42,0);this.hint('a','Der Zug kommt zurück. Säe solange neuen Weizen: Wische über die leeren Felder!');GUIDE={sw:1}},2600)},
  11(){document.body.classList.add('tutm');navi();GUIDE={s:'#mis'};talk(...OT,'Hier oben steht immer dein nächstes Ziel. Tippe darauf, wenn du nicht weiterweißt. Gute Fahrt!',()=>this.end(),'Los geht’s!')}},
 tick(){const i=S.tut;if(i>=99||$('dlg').open)return;
  if(i===2&&!S.plots.some(p=>p.c&&stage(p)===3))this.go(have('wheat')>=10?(S.built?4:3):2);
  if(i===3&&S.built>0&&!this.w){this.w=1;talk(...OT,'Hörst du? Kein Tropfen mehr. Das Dach ist dicht!');GUIDE=null;setTimeout(()=>{this.w=0;this.go(4)},2600)}
  if(i===4){if(S.ws.bread?.q.length||S.ws.bread?.done||have('bread')>=5)return this.go(5);if(cur){this.hint('b','Aus zehn Weizen werden fünf Brote. Tippe auf Backen!');GUIDE={s:'[data-a=make]'}}else{this.hint('a','Jetzt backen wir Proviant. Tippe auf die Bäckerei!');GUIDE={w:[FAC.bread[0],FAC.bread[1]-.4,2.2]}}}
  if(i===5){if(have('bread')>=5)return this.go(6);if(S.ws.bread?.done){this.hint('b','Fertig! Tippe auf das Brot.');GUIDE={s:'.bub [data-a=take]'}}else{this.hint('a','Mmh, riechst du das? Gleich ist das Brot fertig.');GUIDE=null}}
  if(i===6){if(S.exp)return this.go(8);if(full())return this.go(7);if(cur){this.hint('b','Lade Weizen und Brot in die Waggons.');GUIDE={s:'#body [data-a=give]:not([disabled])'}}else{this.hint('a','Das ist Emma, unsere alte Lok. Tippe auf den Zug!');GUIDE={w:[TR.x-1.5,TY,1.6]}}}
  if(i===7){if(S.exp){this.go(8);talk(...OT,'Gute Fahrt, Emma!');setTimeout(hush,2600)}else if(!cur&&TR.mode==='stand')openP('zug')}
  if(i===8&&!S.exp&&SCR===regDraw)S.tut=9;if(i===8&&S.exp&&!SCR&&arrived())arrive()},
 reg(){if(S.tut>=99)return;GUIDE={s:'#rcard .b'};this.back=1},
 home(){if(S.tut===9||S.tut===8&&!S.exp)this.go(10)},
 sown(){if(S.tut===10&&S.plots.filter(p=>p.c).length>=5)this.go(11)},
 end(){S.tut=99;GUIDE=null;hush();this.seeds=0;$('skip').hidden=true;document.body.classList.remove('tut','tutm');S.act=6;save();dirty=1;const[x,y]=wide()?[2.05,-.35]:[-1.3,1.6];focus(x,y,Math.max(minZ,Math.min(.62,VW/(18.5*K),VH/(17*K))),.5,0)},
 skip(){HAM=null;snd('click');this.end()}};
setInterval(()=>{if(typeof S!=='undefined'&&S&&ready&&S.tut<99){TUT.tick();if(!SCR)TUT.home();TUT.sown()}},220);
