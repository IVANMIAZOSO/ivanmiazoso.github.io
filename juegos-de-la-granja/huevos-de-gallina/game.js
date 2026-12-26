// Huevos de Gallina — cuatro gallinas ponen huevos por las rampas: muévete para cogerlos con la cesta. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const RAMP=[{x:60,y:220,d:1},{x:540,y:220,d:-1},{x:60,y:440,d:1},{x:540,y:440,d:-1}];
let state='menu',t=0,pos,eggs,score,miss,tick,step;
function reset(){pos=0;eggs=[];score=0;miss=0;tick=0;step=.7;state='play';}
function go(i){if(state==='play')pos=i;}
K.on('KeyQ',()=>go(0));K.on('KeyP',()=>go(1));K.on('KeyA',()=>go(2));K.on('KeyL',()=>go(3));K.on('ArrowLeft',()=>go(pos&2));K.on('ArrowRight',()=>go((pos&2)|1));K.on('ArrowUp',()=>go(pos&1));K.on('ArrowDown',()=>go(2|(pos&1)));
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);go((p.y>480?2:0)|(p.x>300?1:0));});
function update(dt){tick+=dt;if(tick>=step){tick=0;eggs.forEach(e=>e.s++);eggs=eggs.filter(e=>{if(e.s===5){if(e.r===pos){score++;K.tone(500+score%5*80,.05,'triangle',.1);if(score%10===0)step=Math.max(.28,step-.05);}else{miss++;K.sfx('bad');K.burst(e.r%2?400:200,780,12,['#fff','#ffd23f'],160,.5,5);if(miss>=3)over();}return false;}return true;});
  if(Math.random()<.55+score*.005&&eggs.filter(e=>e.s===0).length===0)eggs.push({r:K.ri(0,3),s:0});K.tone(300,.02,'square',.03);}}
function over(){state='over';K.sfx('lose');const r=K.best('huevos-de-gallina',score);setTimeout(()=>K.menu({big:'🥚',title:score+' huevos',text:'Toca el cuarto de pantalla de la rampa (o Q, P, A, L) para colocar la cesta. Cada 10 huevos va más rápido. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(){K.base();ctx.fillStyle='#fefae0';ctx.fillRect(0,0,600,860);ctx.fillStyle='#ccd5ae';ctx.fillRect(0,760,600,100);if(pos==null)return;
  RAMP.forEach((r,i)=>{ctx.strokeStyle='#bc6c25';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(r.x,r.y);ctx.lineTo(r.x+r.d*200,r.y+110);ctx.stroke();K.text(ctx,'🐔',r.x-r.d*10,r.y-40,54,'#000');});
  eggs.forEach(e=>{const r=RAMP[e.r];const k=Math.min(e.s,4)/4;const x=r.x+r.d*200*k,y=r.y+110*k-14;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x,y,12,15,e.s,0,7);ctx.fill();ctx.strokeStyle='#ddd';ctx.lineWidth=2;ctx.stroke();});
  const r=RAMP[pos],cx=r.x+r.d*230,cy=r.y+140;ctx.fillStyle='#4361ee';ctx.beginPath();ctx.arc(300,640,40,0,7);ctx.fill();ctx.fillStyle='#ffd6a5';ctx.beginPath();ctx.arc(300,580,28,0,7);ctx.fill();ctx.strokeStyle='#4361ee';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(300,630);ctx.lineTo(cx,cy);ctx.stroke();ctx.fillStyle='#d4a373';K.rr(ctx,cx-40,cy-10,80,40,14);ctx.fill();ctx.strokeStyle='#9c6644';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(cx-36+i*24,cy-8);ctx.lineTo(cx-30+i*24,cy+28);ctx.stroke();}
  K.text(ctx,'🥚 '+score+'   rotos '+miss+'/3',300,60,30,'#3a2e39');K.text(ctx,'Toca la zona de la rampa',300,830,18,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'🥚',title:'Huevos de Gallina',text:'Cuatro gallinas ponen huevos que ruedan por sus rampas. Toca el cuarto de la pantalla de cada rampa (o usa Q, P, A y L, o las flechas) para colocar la cesta debajo. Tres huevos rotos y se acaba.',onPlay:reset,hint:'Toca la rampa'});
window.__g={get state(){return state;},get score(){return score;},go};
})();
