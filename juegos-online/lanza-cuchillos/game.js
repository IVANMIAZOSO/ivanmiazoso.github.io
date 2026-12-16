// Lanza Cuchillos — clava cuchillos en el tronco giratorio. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,800);
var log,knives,fly,left,stage,score,apples,state='menu',t=0,hitT=0,brk=[];
function setup(){ var boss=stage%5===0; log={a:0,v:1.6+stage*0.15,boss:boss,ph:Math.random()*6,stuck:[],apples:[]}; left=boss?10:6+Math.min(4,Math.floor(stage/2));
  var pre=Math.min(4,Math.floor(stage/2)); for(var i=0;i<pre;i++) log.stuck.push(Math.random()*Math.PI*2); if(Math.random()<0.7) log.apples.push(Math.random()*Math.PI*2); fly=null; }
function reset(){ stage=1; score=0; apples=K.load('lc-apples',0); setup(); state='play'; }
function throwK(){ if(state!=='play'||fly||left<=0) return; fly={y:700}; K.tone(700,0.05,'square',0.06,1200); }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); if(K.playing) throwK(); }); K.on('Space',function(){ if(K.playing) throwK(); });
var CX=270,CY=280,R=110;
function step(dt){ var L=log; L.ph+=dt; var v=L.v*(L.boss?(1+Math.sin(L.ph*1.3)*1.2):(stage>3?1+Math.sin(L.ph*0.8)*0.6:1)); L.a+=v*dt;
  if(fly){ fly.y-=2600*dt; if(fly.y<=CY+R){ var ang=(Math.PI/2-L.a)%(Math.PI*2); if(ang<0) ang+=Math.PI*2; var hit=L.stuck.some(function(s){ var d=Math.abs(((s-ang+Math.PI*3)%(Math.PI*2))-Math.PI); return d<0.16; });
      if(hit){ state='over'; K.sfx('hit'); K.shake(12,0.4); fly.bounce={vx:K.rnd(-200,200),vy:400,r:0}; setTimeout(function(){ var b=K.best('lc',score); K.menu({big:'🔪',title:'¡Choque de cuchillos!',text:'Puntos: <b>'+score+'</b> · Fase '+stage+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },800); return; }
      L.stuck.push(ang); score++; left--; hitT=0.1; K.tone(180,0.06,'square',0.15); K.burst(CX,CY+R,6,'#c98a4a',150,0.3,4);
      L.apples=L.apples.filter(function(a){ var d=Math.abs(((a-ang+Math.PI*3)%(Math.PI*2))-Math.PI); if(d<0.25){ apples++; K.save('lc-apples',apples); K.sfx('coin'); K.burst(CX,CY+R,14,'#ff3d6e',200,0.5,5); return false; } return true; });
      fly=null; if(left<=0){ K.sfx(L.boss?'win':'power'); for(var i=0;i<8;i++) brk.push({x:CX,y:CY,vx:K.rnd(-300,300),vy:K.rnd(-500,-100),r:0,vr:K.rnd(-6,6)}); stage++; setTimeout(setup,700); } } } }
function knife(x,y,rot,s){ ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(s||1,s||1); ctx.fillStyle='#dfe6ff'; ctx.beginPath(); ctx.moveTo(0,-60); ctx.lineTo(8,-18); ctx.lineTo(-8,-18); ctx.closePath(); ctx.fill(); ctx.fillRect(-8,-18,16,6); ctx.fillStyle='#ff3d6e'; K.rr(ctx,-6,-12,12,36,5); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.fillRect(-6,-2,12,3); ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createRadialGradient(270,280,40,270,400,700); g.addColorStop(0,'#3a1a5a'); g.addColorStop(1,'#0b0520'); ctx.fillStyle=g; ctx.fillRect(0,0,540,800);
  ctx.save(); K.applyShake(ctx,dt); if(log&&left>0||log&&state==='over'){ var L=log; ctx.save(); ctx.translate(CX,CY-(hitT>0?6:0)); if(hitT>0) hitT-=dt; ctx.rotate(L.a);
    L.stuck.forEach(function(s){ knife(Math.cos(s)*(R+30),Math.sin(s)*(R+30),s+Math.PI/2*-1+Math.PI,1); });
    L.apples.forEach(function(a){ ctx.save(); ctx.rotate(a); ctx.translate(R+18,0); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.arc(0,0,16,0,7); ctx.fill(); ctx.fillStyle='#3dff8b'; ctx.fillRect(-2,-22,4,8); ctx.restore(); });
    var lg=ctx.createRadialGradient(0,0,10,0,0,R); lg.addColorStop(0,L.boss?'#ffd23f':'#e0a060'); lg.addColorStop(1,L.boss?'#ff6b2e':'#8a5a2a'); ctx.fillStyle=lg; ctx.beginPath(); ctx.arc(0,0,R,0,7); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.2)'; ctx.lineWidth=3; for(var r=25;r<R;r+=25){ ctx.beginPath(); ctx.arc(0,0,r,0,7); ctx.stroke(); }
    if(L.boss) K.text(ctx,'👑',0,0,50,'#fff','center','system-ui'); ctx.restore(); }
  brk.forEach(function(b){ b.vy+=1200*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.r+=b.vr*dt; ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.r); ctx.fillStyle='#a06a3a'; ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,60,0,0.8); ctx.fill(); ctx.restore(); }); brk=brk.filter(function(b){ return b.y<900; });
  if(fly){ if(fly.bounce){ var bb=fly.bounce; bb.vy+=1500*dt; fly.y+=bb.vy*dt; fly.x=(fly.x||CX)+bb.vx*dt; bb.r+=10*dt; knife(fly.x,fly.y,bb.r); } else knife(CX,fly.y,0); } else if(state==='play'&&left>0) knife(CX,700,0);
  K.drawParts(ctx); ctx.restore();
  if(log){ for(var i=0;i<left;i++){ ctx.fillStyle='#ff3d6e'; ctx.fillRect(30,760-i*26,8,20); } K.text(ctx,String(score||0),270,60,48,'#fff'); K.text(ctx,(log.boss?'👑 JEFE · ':'')+'Fase '+stage,270,105,22,log.boss?'#ffd23f':'#cbb8ff'); K.text(ctx,'🍎 '+apples,500,30,20,'#fff','right','system-ui'); } }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing&&log) step(dt); K.stepParts(dt,300); draw(dt); });
stage=1; apples=K.load('lc-apples',0); setup();
K.menu({big:'🔪',title:'Lanza Cuchillos',text:'Toca para lanzar cuchillos al tronco que gira. Clava todos sin tocar los que ya están. Atrapa manzanas y vence al jefe cada 5 fases.',onPlay:reset,hint:'Toca, clic o Espacio'});
window.__g={get score(){return score;},throwK:throwK,get state(){return state;}};
})();
