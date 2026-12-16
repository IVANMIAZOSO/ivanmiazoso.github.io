// Carrera del Desierto — runner de saltar y agacharse. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,400);
var P,obs,sp,dist,state='menu',t=0,spawnT,clouds=[],night=0;
for(var i=0;i<5;i++) clouds.push({x:Math.random()*960,y:40+Math.random()*90});
function reset(){ P={y:0,vy:0,duck:false}; obs=[]; sp=380; dist=0; spawnT=1; state='play'; }
function jump(){ if(state==='play'&&P.y===0){ P.vy=760; K.sfx('jump'); } }
K.on('Space',jump); K.on('ArrowUp',jump); K.on('KeyW',jump);
cv.addEventListener('pointerdown',function(e){ if(K.pos(e).y>260) P&&(P.duckT=0.5); else jump(); });
K.pad([{l:'⬇',k:'ArrowDown'},{l:'⬆',k:'ArrowUp',pos:'r'}]);
function step(dt){ dist+=sp*dt; sp=Math.min(900,380+dist/60); P.duck=K.down('ArrowDown','KeyS')||(P.duckT>0); if(P.duckT>0) P.duckT-=dt;
  P.vy-=(K.down('Space','ArrowUp','KeyW')&&P.vy>0?1900:2900)*dt; P.y=Math.max(0,P.y+P.vy*dt); if(P.y===0) P.vy=0;
  spawnT-=dt; if(spawnT<=0){ var r=Math.random(); if(r<0.65||dist<1500){ var n=K.ri(1,3),big=Math.random()<0.4; obs.push({x:1000,k:'cac',w:n*22,h:big?70:48}); } else obs.push({x:1000,k:'bird',w:46,h:30,y:Math.random()<0.5?52:100}); spawnT=K.rnd(0.7,1.5)*420/sp+0.35; }
  var px=120,pw=P.duck?60:44,ph=P.duck?30:62; obs.forEach(function(o){ o.x-=sp*dt; var oy=o.k==='bird'?o.y:0; if(px+pw-6>o.x&&px+6<o.x+o.w&&P.y+4<oy+o.h&&P.y+ph-4>oy) die(); });
  obs=obs.filter(function(o){ return o.x>-80; }); if(Math.floor(dist/10)%1000===0&&dist>100) {} night=(Math.floor(dist/7000)%2); }
function die(){ if(state!=='play') return; state='over'; K.sfx('hit'); K.shake(10,0.3); var sc=Math.floor(dist/10),b=K.best('cd',sc); setTimeout(function(){ K.menu({big:'🌵',title:'¡Choque!',text:'Distancia: <b>'+sc+' m</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' m'),btn:'↻ Correr otra vez',onPlay:reset}); },500); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,400); if(night){ g.addColorStop(0,'#0b0b3a'); g.addColorStop(1,'#4a2a6a'); } else { g.addColorStop(0,'#ffb35c'); g.addColorStop(1,'#ffe8b0'); } ctx.fillStyle=g; ctx.fillRect(0,0,960,400);
  ctx.fillStyle=night?'#f4f0d0':'#fff3a0'; ctx.beginPath(); ctx.arc(800,80,36,0,7); ctx.fill();
  clouds.forEach(function(c){ c.x-=(state==='play'?sp*0.1:20)*dt; if(c.x<-100) c.x=1000; ctx.fillStyle='rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(c.x,c.y,18,0,7); ctx.arc(c.x+22,c.y-8,22,0,7); ctx.arc(c.x+46,c.y,16,0,7); ctx.fill(); });
  var off=(dist*0.3)%480; ctx.fillStyle=night?'#2a1a4a':'#e8955a'; for(var m=-1;m<3;m++){ ctx.beginPath(); ctx.moveTo(m*480-off,320); ctx.lineTo(m*480-off+160,200); ctx.lineTo(m*480-off+320,320); ctx.fill(); }
  ctx.save(); K.applyShake(ctx,dt); ctx.fillStyle=night?'#3a2a5a':'#d9a55a'; ctx.fillRect(0,320,960,80); ctx.fillStyle='rgba(0,0,0,.12)'; for(var i=0;i<30;i++) ctx.fillRect((i*67-dist)%960+960*(((i*67-dist)%960)<0),334+(i%4)*14,8,3);
  if(obs) obs.forEach(function(o){ if(o.k==='cac'){ for(var k=0;k<o.w/22;k++){ var x=o.x+k*22; ctx.fillStyle='#2f9e44'; K.rr(ctx,x+6,320-o.h,12,o.h,6); ctx.fill(); K.rr(ctx,x,320-o.h*0.7,6,o.h*0.3,3); ctx.fill(); K.rr(ctx,x+18,320-o.h*0.8,6,o.h*0.35,3); ctx.fill(); ctx.fillStyle='#ff6bd6'; ctx.beginPath(); ctx.arc(x+12,320-o.h,4,0,7); ctx.fill(); } }
    else { var y=320-o.y-o.h; ctx.fillStyle='#7b2ff7'; ctx.beginPath(); ctx.ellipse(o.x+23,y+15,16,10,0,0,7); ctx.fill(); var w=Math.sin(t*14)*12; ctx.beginPath(); ctx.moveTo(o.x+18,y+12); ctx.lineTo(o.x+28,y-6+w); ctx.lineTo(o.x+32,y+12); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.moveTo(o.x+7,y+13); ctx.lineTo(o.x-4,y+16); ctx.lineTo(o.x+7,y+19); ctx.fill(); } });
  if(P){ var x=120,y=320-P.y; ctx.fillStyle='#16a596'; if(P.duck){ K.rr(ctx,x,y-30,60,30,12); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+50,y-20,5,0,7); ctx.fill(); }
    else { K.rr(ctx,x,y-48,38,40,12); ctx.fill(); K.rr(ctx,x+16,y-64,30,24,10); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(x+36,y-55,5,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(x+38,y-55,2.5,0,7); ctx.fill(); ctx.fillStyle='#16a596'; var lg=P.y>0?0:Math.sin(t*20)*6; ctx.fillRect(x+6+lg,y-10,8,10); ctx.fillRect(x+24-lg,y-10,8,10); ctx.beginPath(); ctx.moveTo(x,y-40); ctx.lineTo(x-16,y-30); ctx.lineTo(x,y-22); ctx.fill(); } }
  ctx.restore(); K.text(ctx,String(Math.floor((dist||0)/10)).padStart(5,'0')+' m',940,28,24,night?'#fff':'#5a2a0a','right'); K.text(ctx,'Récord '+(K.load('best-cd',0)||0),940,58,16,night?'#ccc':'#8a4a1a','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
K.menu({big:'🦖',title:'Carrera del Desierto',text:'Tu dinosaurio corre por el desierto: salta los cactus y agáchate ante los pájaros. Cada vez más rápido.',onPlay:reset,hint:'Espacio/↑ saltar · ↓ agacharse · en el móvil toca arriba para saltar o abajo para agacharte'});
window.__g={get dist(){return dist;},get state(){return state;}};
})();
