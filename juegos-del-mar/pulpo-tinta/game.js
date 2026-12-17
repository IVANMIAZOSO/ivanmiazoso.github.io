// Pulpo Tinta — el pulpo dispara tinta a los peces gruñones que bajan por el mar. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,px,shots,fish,score,lives,sp,cd;
function reset(){px=300;shots=[];fish=[];score=0;lives=3;sp=0;cd=0;state='play';}
cv.addEventListener('pointerdown',e=>{px=K.clamp(K.pos(e).x,40,560);fire();});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')px=K.clamp(K.pos(e).x,40,560);});K.on('Space',()=>fire());
function fire(){if(state!=='play'||!K.playing||cd>0)return;cd=.22;shots.push({x:px,y:720});K.noise(.05,.05,400);}
function update(dt){if(K.down('ArrowLeft','KeyA'))px=Math.max(40,px-380*dt);if(K.down('ArrowRight','KeyD'))px=Math.min(560,px+380*dt);cd-=dt;if(K.down('Space'))fire();
  sp-=dt;if(sp<=0){sp=Math.max(.4,1.2-score*.02);fish.push({x:K.ri(50,550),y:-30,v:60+score*2,w:K.rnd(0,6),c:['#ff5d8f','#ffd23f','#f77f00','#4cc9f0'][K.ri(0,3)],hp:Math.random()<.2?2:1});}
  shots.forEach(s=>s.y-=520*dt);fish.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(t*2+f.w)*40*dt;});
  shots=shots.filter(s=>{for(const f of fish){if(f.hp>0&&Math.hypot(f.x-s.x,f.y-s.y)<34){f.hp--;if(f.hp<=0){score++;K.sfx('coin');K.burst(f.x,f.y,14,['#2b2d42','#6c5ce7'],180,.5,6);}else K.tone(300,.05,'square',.08);return false;}}return s.y>-20;});
  fish=fish.filter(f=>{if(f.hp<=0)return false;if(f.y>700){lives--;K.sfx('bad');K.shake(6,.2);if(lives<=0)over();return false;}return true;});}
function over(){if(state!=='play')return;state='over';const r=K.best('pulpo-tinta',score);setTimeout(()=>K.menu({big:'🐙',title:score+' peces',text:'Que no llegue ningún pez a la cueva del pulpo. Los gordos necesitan dos chorros. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#48cae4');g.addColorStop(1,'#023e8a');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);for(let i=0;i<8;i++){ctx.fillStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.arc((i*97+t*20)%640,(860-(t*40+i*120)%900),6+i%3*3,0,7);ctx.fill();}ctx.fillStyle='#ffb4a2';ctx.fillRect(-20,780,640,100);if(!fish)return;
  shots.forEach(s=>{ctx.fillStyle='#2b2d42';ctx.beginPath();ctx.arc(s.x,s.y,10,0,7);ctx.fill();});
  fish.forEach(f=>{const r=f.hp>1?34:26;ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(f.x,f.y,r*.75,r,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(f.x,f.y-r+4);ctx.lineTo(f.x-14,f.y-r-16);ctx.lineTo(f.x+14,f.y-r-16);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(f.x-8,f.y+8,6,0,7);ctx.arc(f.x+8,f.y+8,6,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(f.x-8,f.y+10,3,0,7);ctx.arc(f.x+8,f.y+10,3,0,7);ctx.fill();});
  ctx.fillStyle='#9d4edd';for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(px-35+i*14,780+Math.sin(t*6+i)*6,7,26,0,0,7);ctx.fill();}ctx.beginPath();ctx.ellipse(px,730,46,50,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.beginPath();ctx.arc(px-16,710,12,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(px-14,735,9,0,7);ctx.arc(px+14,735,9,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(px-14,733,4,0,7);ctx.arc(px+14,733,4,0,7);ctx.fill();
  K.text(ctx,'🐟 '+score+'   '+'❤'.repeat(lives),300,50,30,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🐙',title:'Pulpo Tinta',text:'Los peces gruñones bajan hacia la cueva del pulpo. Toca donde quieras para mover al pulpo y lanzar un chorro de tinta (o usa flechas y espacio). Si llegan tres peces abajo, se acaba.',onPlay:reset,hint:'Toca para disparar'});
window.__g={get state(){return state;},get score(){return score;},fire};
})();
