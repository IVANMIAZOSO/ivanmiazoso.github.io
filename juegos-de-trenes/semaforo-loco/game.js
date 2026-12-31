// Semáforo Loco — toca solo en verde; en rojo, quieto. Prueba de reflejos con trampas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,light,timer,score,lives,win,fake,react;
function next(){const r=Math.random();light=r<.55?'g':r<.85?'r':'y';timer=K.rnd(.6,1.4);win=Math.max(.45,1.1-score*.025);fake=light==='y';react=0;}
function reset(){score=0;lives=3;light='off';timer=1;state='play';}
function tap(){if(state!=='play'||!K.playing)return;if(light==='g'){score++;K.sfx('coin');K.burst(300,300,14,['#7bd389'],180,.4,5);light='off';timer=K.rnd(.4,1);}else if(light==='r'||light==='y'){lives--;K.sfx('bad');K.shake(8,.3);light='off';timer=.8;if(lives<=0)over();}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();tap();});K.on('Space',tap);
function update(dt){timer-=dt;if(light==='g'){react+=dt;if(react>win){lives--;K.sfx('bad');light='off';timer=.8;if(lives<=0)over();}}else if(timer<=0){if(light==='off')next();else{light='off';timer=K.rnd(.3,.9);}}}
function over(){state='over';const r=K.best('semaforo-loco',score);setTimeout(()=>K.menu({big:'🚦',title:score+' verdes',text:'Toca solo cuando se enciende el verde. El rojo y el ámbar son trampas, y si tardas en verde también fallas. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#f1faee';ctx.fillRect(-20,-20,640,900);if(!light)return;ctx.fillStyle='#3a2e39';K.rr(ctx,290,560,20,260,8);ctx.fill();ctx.fillStyle='#2b2d42';K.rr(ctx,180,120,240,460,60);ctx.fill();ctx.fillStyle='rgba(255,255,255,.12)';K.rr(ctx,195,135,40,420,20);ctx.fill();
  [['r','#ef233c',200],['y','#ffb703',350],['g','#38b000',500]].forEach(([k,c,y])=>{const on=light===k;ctx.fillStyle=on?c:'#555';ctx.beginPath();ctx.arc(300,y,62,0,7);ctx.fill();if(on){ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(280,y-22,18,0,7);ctx.fill();ctx.strokeStyle=c;ctx.globalAlpha=.4;ctx.lineWidth=12;ctx.beginPath();ctx.arc(300,y,80+Math.sin(t*10)*4,0,7);ctx.stroke();ctx.globalAlpha=1;}});
  if(light==='g'){ctx.fillStyle='#38b000';ctx.fillRect(100,600,400*(1-react/win),14);}
  K.text(ctx,'✔ '+score+'   '+'❤'.repeat(lives),300,60,32,'#3a2e39');K.text(ctx,'¡Toca solo en VERDE!',300,840,22,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🚦',title:'Semáforo Loco',text:'Toca la pantalla (o pulsa espacio) en cuanto se encienda la luz verde. Si tocas en rojo o en ámbar pierdes una vida, y si tardas demasiado en verde, también. Cada vez va más rápido.',onPlay:reset,hint:'Toca en verde'});
window.__g={get state(){return state;},get light(){return light;},tap};
})();
