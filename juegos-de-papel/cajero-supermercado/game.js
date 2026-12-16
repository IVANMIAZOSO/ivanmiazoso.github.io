// Cajero del Súper — cobra y devuelve el cambio exacto con monedas y billetes en euros. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const MON=[50,20,10,5,2,1,0.5,0.2,0.1,0.05,0.02,0.01];const PROD=['🍎','🥖','🧀','🥛','🍫','🥚','🍌','🧃','🍝','🥫','🍪','🧻','🍅','🥕','🍗','🧈'];
let cust,given,state='menu',t=0,score,time,served,streak,msg='',msgT=0,btns=[];
const r2=v=>Math.round(v*100)/100,eur=v=>v.toFixed(2).replace('.',',')+' €';
function newCust(){const n=K.ri(1,4);const items=[];let tot=0;for(let i=0;i<n;i++){const p=r2(K.ri(20,Math.min(1200,300+served*60))/100);items.push({e:PROD[K.ri(0,PROD.length-1)],p});tot+=p;}tot=r2(tot);
  const opts=[5,10,20,50].filter(v=>v>tot);let pay=opts.length?opts[K.ri(0,Math.min(1,opts.length-1))]:Math.ceil(tot);if(Math.random()<0.3&&tot%1)pay=Math.ceil(tot)+(Math.random()<.5?0:0.5);if(pay<=tot)pay=Math.ceil(tot+0.01);cust={items,tot,pay:r2(pay),face:['🧑','👩','👴','👵','🧔','👧','👨‍🦰'][K.ri(0,6)],x:-100};given=[];}
function reset(){score=0;time=90;served=0;streak=0;newCust();state='play';}
const change=()=>r2(cust.pay-cust.tot),sumG=()=>r2(given.reduce((a,b)=>a+b,0));
function layout(){btns=[];MON.forEach((v,i)=>{const c=i%4,r=Math.floor(i/4);btns.push({v,x:30+c*138,y:560+r*82,w:126,h:72});});btns.push({k:'undo',x:30,y:810,w:170,h:44},{k:'ok',x:400,y:810,w:170,h:44});}layout();
function deliver(){const c=change(),g=sumG();if(Math.abs(c-g)<0.001){served++;streak++;const pts=10+Math.max(0,8-given.length)+streak*2;score+=pts;time+=4;msg='¡Perfecto! +'+pts;K.sfx('coin');K.burst(300,300,20,['#ffd166','#06d6a0'],220,.6,5);newCust();}else{streak=0;time-=5;msg=g<c?'Falta cambio ('+eur(r2(c-g))+')':'¡Te has pasado! ('+eur(r2(g-c))+' de más)';K.sfx('hit');}msgT=1.4;}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const b of btns){if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){if(b.k==='undo'){given.pop();K.sfx('click');}else if(b.k==='ok')deliver();else{given.push(b.v);K.tone(b.v>=5?300:900+b.v*100,0.05,b.v>=5?'triangle':'square',0.06);}return;}}});
K.on('Enter',()=>deliver());K.on('Backspace',()=>given.pop());
function update(dt){time-=dt;if(msgT>0)msgT-=dt;cust.x+=(300-cust.x)*Math.min(1,dt*6);if(time<=0){state='over';const rb=K.best('cajero',score);K.sfx('lose');K.menu({big:'🛒',title:score+' puntos',text:'Has atendido a '+served+' clientes. '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otro turno',onPlay:reset});}}
function money(b){const v=b.v;if(v>=5){const c={50:'#ff9f1c',20:'#4ea8de',10:'#ef476f',5:'#9aa5b1'}[v];ctx.fillStyle=c;K.rr(ctx,b.x,b.y+8,b.w,b.h-16,8);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.strokeRect(b.x+6,b.y+14,b.w-12,b.h-28);K.text(ctx,v+' €',b.x+b.w/2,b.y+b.h/2,24,'#fff');}
  else{const big=v>=1,cop=v<0.1;ctx.fillStyle=big?'#e9c46a':cop?'#c97b4a':'#f4d35e';ctx.beginPath();ctx.arc(b.x+b.w/2,b.y+b.h/2,26+(v>=1?6:v>=0.1?2:0),0,7);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();if(v===2||v===1){ctx.fillStyle=v===2?'#cfd8dc':'#e9c46a';ctx.beginPath();ctx.arc(b.x+b.w/2,b.y+b.h/2,18,0,7);ctx.fill();if(v===1){ctx.fillStyle='#cfd8dc';ctx.beginPath();ctx.arc(b.x+b.w/2,b.y+b.h/2,24,0,7);ctx.arc(b.x+b.w/2,b.y+b.h/2,18,0,7,true);ctx.fill('evenodd');}}K.text(ctx,v>=1?v+' €':Math.round(v*100)+' c',b.x+b.w/2,b.y+b.h/2,18,'#3d3d3d');}}
function draw(){K.base();ctx.fillStyle='#fdf0d5';ctx.fillRect(0,0,600,860);ctx.fillStyle='#c1121f';for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#fff':'#c1121f';ctx.beginPath();ctx.moveTo(i*50,0);ctx.lineTo(i*50+50,0);ctx.lineTo(i*50+50,30);ctx.arc(i*50+25,30,25,0,Math.PI);ctx.fill();}
  if(!cust)return;K.text(ctx,'⏱ '+Math.max(0,Math.ceil(time))+' s',90,85,24,'#3d3d3d');K.text(ctx,'⭐ '+score,510,85,24,'#3d3d3d');
  K.text(ctx,cust.face,cust.x,175,80,'#000');ctx.fillStyle='#fff';ctx.strokeStyle='#3d3d3d';ctx.lineWidth=3;K.rr(ctx,40,240,520,150,16);ctx.fill();ctx.stroke();
  cust.items.forEach((it,i)=>{K.text(ctx,it.e,80+i*120,280,36,'#000');K.text(ctx,eur(it.p),80+i*120,320,18,'#3d3d3d');});K.text(ctx,'Total: '+eur(cust.tot)+'   ·   Paga con: '+eur(cust.pay),300,362,22,'#c1121f');
  ctx.fillStyle='#d8f3dc';K.rr(ctx,40,405,520,130,16);ctx.fill();ctx.stroke();K.text(ctx,'Cambio que das: '+eur(sumG()),300,430,22,'#1b4332');
  given.slice(-12).forEach((v,i)=>{money({v,x:60+(i%6)*82,y:445+Math.floor(i/6)*42,w:70,h:40});});
  btns.forEach(b=>{if(b.k){ctx.fillStyle=b.k==='ok'?'#06d6a0':'#adb5bd';K.rr(ctx,b.x,b.y,b.w,b.h,12);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();K.text(ctx,b.k==='ok'?'✔ Entregar':'↩ Quitar',b.x+b.w/2,b.y+b.h/2,20,'#fff');}else money(b);});
  if(msgT>0){ctx.fillStyle='rgba(255,255,255,.95)';K.rr(ctx,100,190,400,46,23);ctx.fill();K.text(ctx,msg,300,213,20,msg.startsWith('¡P')?'#06a77d':'#c1121f');}K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🛒',title:'Cajero del Súper',text:'Cada cliente paga con un billete o monedas. Toca las monedas y billetes para darle el cambio exacto y pulsa «Entregar». Cuantas menos piezas uses, más puntos. ¡Tienes 90 segundos!',onPlay:reset,hint:'Toca monedas y billetes · Enter entrega · Retroceso quita'});
window.__g={get state(){return state;},get cust(){return cust;},get given(){return given;},deliver,change};
})();
