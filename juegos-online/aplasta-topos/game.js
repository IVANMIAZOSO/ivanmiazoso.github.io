// Aplasta Topos — golpea a los topos antes de que se escondan. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,720,640);
var holes=[],score,time,combo,state='menu',t=0,spawnT,hammer={x:-100,y:-100,hit:0},pops=[];
for(var r=0;r<3;r++) for(var c=0;c<3;c++) holes.push({x:150+c*210,y:220+r*150,up:0,st:0,k:'',life:0,hit:0});
function reset(){ score=0; time=45; combo=0; spawnT=0.5; holes.forEach(function(h){ h.st=0; h.up=0; }); state='play'; }
function spawn(){ var free=holes.filter(function(h){ return h.st===0; }); if(!free.length) return; var h=free[Math.floor(Math.random()*free.length)],r=Math.random(); h.k=r<0.12?'bomba':r<0.22?'oro':'topo'; h.st=1; h.life=Math.max(0.55,1.3-(45-time)*0.015); h.hit=0; }
function whack(p){ hammer.x=p.x; hammer.y=p.y; hammer.hit=0.15; if(state!=='play') return; var got=false; holes.forEach(function(h){ if(h.st===1&&h.up>0.5&&Math.abs(p.x-h.x)<70&&p.y>h.y-110&&p.y<h.y+30){ got=true; h.st=2; h.hit=0.4;
      if(h.k==='bomba'){ score=Math.max(0,score-30); time=Math.max(0,time-3); combo=0; K.sfx('boom'); K.shake(14,0.4); pops.push({x:h.x,y:h.y-80,t:'-30 ⏱-3',c:'#ff3d6e',l:1}); }
      else { combo++; var pt=(h.k==='oro'?50:10)*(1+Math.floor(combo/5)); score+=pt; if(h.k==='oro'){ time+=2; K.sfx('coin'); } else K.tone(300,0.08,'square',0.12,120); K.burst(h.x,h.y-50,12,h.k==='oro'?'#ffd23f':'#a0642f',220,0.4,6); pops.push({x:h.x,y:h.y-80,t:'+'+pt,c:'#fff',l:1}); } } });
  if(!got){ combo=0; K.tone(120,0.05,'triangle',0.08); } }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); if(K.playing) whack(K.pos(e)); }); cv.addEventListener('pointermove',function(e){ var p=K.pos(e); hammer.x=p.x; hammer.y=p.y; });
['Numpad7','Numpad8','Numpad9','Numpad4','Numpad5','Numpad6','Numpad1','Numpad2','Numpad3'].forEach(function(k,i){ K.on(k,function(){ if(K.playing) whack({x:holes[i].x,y:holes[i].y-50}); }); });
['KeyQ','KeyW','KeyE','KeyA','KeyS','KeyD','KeyZ','KeyX','KeyC'].forEach(function(k,i){ K.on(k,function(){ if(K.playing) whack({x:holes[i].x,y:holes[i].y-50}); }); });
function step(dt){ time-=dt; if(time<=0){ time=0; state='over'; K.sfx('win'); var b=K.best('at',score); K.menu({big:'🔨',title:'¡Tiempo!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra ronda',onPlay:reset}); return; }
  spawnT-=dt; if(spawnT<=0){ spawn(); if(time<25&&Math.random()<0.4) spawn(); spawnT=Math.max(0.35,0.9-(45-time)*0.012); }
  holes.forEach(function(h){ if(h.st===1){ h.up=Math.min(1,h.up+dt*7); h.life-=dt; if(h.life<=0) h.st=3; if(h.life<=0&&h.k!=='bomba') combo=0; } else if(h.st>=2){ if(h.hit>0) h.hit-=dt; else { h.up=Math.max(0,h.up-dt*6); if(h.up===0) h.st=0; } } }); }
function mole(h){ var y=h.y-h.up*80; ctx.save(); ctx.beginPath(); ctx.rect(h.x-80,h.y-160,160,160); ctx.clip();
  if(h.k==='bomba'){ ctx.fillStyle='#2a2a3a'; ctx.beginPath(); ctx.arc(h.x,y,38,0,7); ctx.fill(); ctx.strokeStyle='#c98a4a'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(h.x+20,y-30); ctx.quadraticCurveTo(h.x+30,y-50,h.x+40,y-46); ctx.stroke(); ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(h.x+42,y-48,5+Math.random()*3,0,7); ctx.fill(); K.text(ctx,'💀',h.x,y+4,30,'#fff','center','system-ui'); }
  else { ctx.fillStyle=h.k==='oro'?'#ffd23f':'#a0642f'; K.rr(ctx,h.x-40,y-44,80,100,38); ctx.fill(); ctx.fillStyle=h.k==='oro'?'#fff3a0':'#d9a06a'; ctx.beginPath(); ctx.ellipse(h.x,y+4,26,22,0,0,7); ctx.fill(); ctx.fillStyle='#ff6b8a'; ctx.beginPath(); ctx.arc(h.x,y-6,8,0,7); ctx.fill();
    ctx.fillStyle='#14052b'; if(h.st===2){ K.text(ctx,'✖ ✖',h.x,y-24,18,'#14052b','center','system-ui'); } else { ctx.beginPath(); ctx.arc(h.x-14,y-22,5,0,7); ctx.arc(h.x+14,y-22,5,0,7); ctx.fill(); } ctx.fillStyle='#fff'; ctx.fillRect(h.x-6,y+6,5,8); ctx.fillRect(h.x+1,y+6,5,8); if(h.k==='oro') K.text(ctx,'👑',h.x,y-50,24,'#fff','center','system-ui'); }
  ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,640); g.addColorStop(0,'#8fe0ff'); g.addColorStop(0.3,'#c8f4ff'); g.addColorStop(0.31,'#7ad36a'); g.addColorStop(1,'#3a9a3a'); ctx.fillStyle=g; ctx.fillRect(0,0,720,640);
  for(var i=0;i<20;i++){ ctx.fillStyle=['#ff6bd6','#ffd23f','#fff'][i%3]; ctx.beginPath(); ctx.arc((i*137)%720,220+(i*61)%400,4,0,7); ctx.fill(); }
  ctx.save(); K.applyShake(ctx,dt); holes.forEach(function(h){ ctx.fillStyle='#3a2410'; ctx.beginPath(); ctx.ellipse(h.x,h.y,72,24,0,0,7); ctx.fill(); if(h.st) mole(h); ctx.fillStyle='#5a3a1a'; ctx.beginPath(); ctx.ellipse(h.x,h.y+6,76,16,0,0,Math.PI); ctx.fill(); });
  pops.forEach(function(p){ ctx.globalAlpha=p.l; K.text(ctx,p.t,p.x,p.y-(1-p.l)*50,30,p.c); ctx.globalAlpha=1; p.l-=dt*1.5; }); pops=pops.filter(function(p){ return p.l>0; }); K.drawParts(ctx); ctx.restore();
  ctx.save(); ctx.translate(hammer.x+20,hammer.y-10); ctx.rotate(hammer.hit>0?-0.2:-0.9); if(hammer.hit>0) hammer.hit-=dt; ctx.fillStyle='#a0642f'; ctx.fillRect(-5,0,10,70); ctx.fillStyle='#ff3d6e'; K.rr(ctx,-28,-22,56,30,8); ctx.fill(); ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,14,12,692,52,16); ctx.fill(); K.text(ctx,'⭐ '+(score||0),110,38,28,'#fff'); K.text(ctx,'⏱ '+Math.ceil(time||0),360,38,28,(time||0)<10?'#ff3d6e':'#fff'); K.text(ctx,combo>=5?'Combo x'+combo:'Récord '+(K.load('best-at',0)||0),600,38,22,'#ffd23f'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,400); draw(dt); });
time=45; score=0; combo=0;
K.menu({big:'🔨',title:'Aplasta Topos',text:'Golpea a los topos antes de que se escondan. Los dorados dan 50 puntos y +2 segundos; las bombas restan. 45 segundos, ¡a por el récord!',onPlay:reset,hint:'Toca o haz clic · teclado: Q W E / A S D / Z X C'});
window.__g={get score(){return score;},get time(){return time;},whack:whack,holes:holes};
})();
