// Siete y Medio — pide cartas de la baraja española y acércate a 7,5 sin pasarte. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,860);
const PALOS=['oros','copas','espadas','bastos'],PC=['#e9a800','#d62828','#3a86ff','#2d6a4f'],PS=['🪙','🏆','🗡️','🪵'],NOM={1:'1',2:'2',3:'3',4:'4',5:'5',6:'6',7:'7',10:'S',11:'C',12:'R'};
let deck,me,bank,phase,chips,bet,state='menu',t=0,msg='',bankT=0,round;
const val=c=>c.n>=10?0.5:c.n,sum=h=>h.reduce((a,c)=>a+val(c),0),fmt=v=>(v%1?v.toFixed(1):v+'').replace('.',',');
function shuffle(){deck=[];for(let p=0;p<4;p++)for(const n of[1,2,3,4,5,6,7,10,11,12])deck.push({p,n});for(let i=deck.length-1;i>0;i--){const j=K.ri(0,i);[deck[i],deck[j]]=[deck[j],deck[i]];}}
function reset(){chips=100;round=0;newRound();state='play';}
function newRound(){if(!deck||deck.length<12)shuffle();round++;bet=10;me=[deck.pop()];bank=[];phase='me';msg='¿Pides carta o te plantas?';K.sfx('click');}
function pedir(){if(phase!=='me')return;me.push(deck.pop());K.tone(700,0.05,'triangle',0.08);if(sum(me)>7.5){msg='¡Te has pasado! ('+fmt(sum(me))+')';end(-1);}else if(sum(me)===7.5){msg='¡Siete y medio!';plantarse();}}
function plantarse(){if(phase!=='me')return;phase='bank';bankT=0.7;msg='Juega la banca…';}
function end(r){phase='end';const pay=r>0?(sum(me)===7.5&&me.length===2?bet*2:bet):r<0?-bet:0;chips+=pay;if(r>0){K.sfx('coin');K.burst(320,640,24,['#ffd166','#fff'],220,.6,5);}else if(r<0)K.sfx('hit');msg+=r>0?'  +'+pay+' fichas':r<0?'  −'+bet+' fichas':'  Empate';
  setTimeout(()=>{if(state!=='play')return;if(chips<=0||round>=10){state='over';const rb=K.best('sieteymedio',chips);K.sfx(chips>100?'win':'lose');K.menu({big:'🂡',title:chips+' fichas',text:(chips<=0?'¡Te has quedado sin fichas! ':'Tras 10 manos. ')+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otra partida',onPlay:reset});}else newRound();},1900);}
function bankStep(){const b=sum(bank),m=sum(me);if(b>7.5){msg='La banca se pasa ('+fmt(b)+')';end(1);return;}if(b>=m||b>=6){if(b>m){msg='Gana la banca: '+fmt(b)+' a '+fmt(m);end(-1);}else if(b===m){msg='Empate a '+fmt(b)+' (gana la banca)';end(-1);}else{msg='¡Ganas! '+fmt(m)+' a '+fmt(b);end(1);}return;}bank.push(deck.pop());K.tone(500,0.05,'triangle',0.08);bankT=0.8;}
const btn={p:{x:70,y:760,w:230,h:70},s:{x:340,y:760,w:230,h:70},u:{x:250,y:690,w:140,h:50}};
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const q=K.pos(e);const hit=b=>q.x>b.x&&q.x<b.x+b.w&&q.y>b.y&&q.y<b.y+b.h;if(hit(btn.p))pedir();else if(hit(btn.s))plantarse();else if(hit(btn.u)&&phase==='me'&&me.length===1&&chips>=bet+10){bet+=10;K.sfx('coin');}});
K.on('KeyP',pedir);K.on('Space',pedir);K.on('Enter',plantarse);K.on('KeyS',plantarse);
function card(c,x,y,i){ctx.save();ctx.translate(x,y);ctx.rotate((i%2?1:-1)*0.04);ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,4,5,96,140,10);ctx.fill();ctx.fillStyle='#fffaf0';K.rr(ctx,0,0,96,140,10);ctx.fill();ctx.strokeStyle=PC[c.p];ctx.lineWidth=4;ctx.stroke();
  K.text(ctx,NOM[c.n],16,18,22,PC[c.p]);K.text(ctx,NOM[c.n],80,122,22,PC[c.p]);const n=c.n>=10?1:c.n;for(let k=0;k<n;k++){const cx=48+((k%2)*2-1)*(n>1?16:0),cy=n>1?32+Math.floor(k/2)*26:70;K.text(ctx,PS[c.p],cx,cy,n>4?18:24,'#000');}if(c.n>=10)K.text(ctx,c.n===10?'🧑':c.n===11?'🐴':'👑',48,100,28,'#000');ctx.restore();}
function button(b,txt,col,on){ctx.globalAlpha=on?1:.4;ctx.fillStyle='rgba(0,0,0,.2)';K.rr(ctx,b.x+4,b.y+5,b.w,b.h,18);ctx.fill();ctx.fillStyle=col;K.rr(ctx,b.x,b.y,b.w,b.h,18);ctx.fill();K.text(ctx,txt,b.x+b.w/2,b.y+b.h/2,b.h>60?26:18,'#fff');ctx.globalAlpha=1;}
function draw(){K.base();ctx.fillStyle='#2d6a4f';ctx.fillRect(0,0,640,860);ctx.fillStyle='#40916c';ctx.beginPath();ctx.ellipse(320,430,300,380,0,0,7);ctx.fill();if(!me)return;
  K.text(ctx,'BANCA'+(bank.length?' · '+fmt(sum(bank)):''),320,60,24,'#d8f3dc');bank.forEach((c,i)=>card(c,320-((bank.length-1)*60)/2-48+i*60,90,i));if(!bank.length){ctx.fillStyle='#bc4749';K.rr(ctx,272,90,96,140,10);ctx.fill();K.text(ctx,'?',320,160,40,'#fff');}
  K.text(ctx,msg,320,300,22,'#fff');K.text(ctx,'Fichas: '+chips+'  ·  Apuesta: '+bet+'  ·  Mano '+round+'/10',320,340,20,'#ffd166');
  K.text(ctx,'TÚ · '+fmt(sum(me)),320,400,30,'#fff');me.forEach((c,i)=>card(c,320-((me.length-1)*60)/2-48+i*60,430,i));
  button(btn.p,'🂠 Pedir carta','#ff7a59',phase==='me');button(btn.s,'✋ Plantarse','#118ab2',phase==='me');if(phase==='me'&&me.length===1)button(btn.u,'+10 apuesta','#e9a800',chips>=bet+10);K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&phase==='bank'){bankT-=dt;if(bankT<=0)bankStep();}K.stepParts(dt,300);draw();});
K.menu({big:'🂡',title:'Siete y Medio',text:'Con la baraja española de 40 cartas: del 1 al 7 valen su número y sota, caballo y rey, medio punto. Pide cartas para acercarte a 7 y medio sin pasarte y gana a la banca. 10 manos, empiezas con 100 fichas.',onPlay:reset,hint:'Botones · P o Espacio pide · Enter se planta'});
window.__g={get state(){return state;},get me(){return me;},get bank(){return bank;},get phase(){return phase;},get chips(){return chips;},pedir,plantarse};
})();
