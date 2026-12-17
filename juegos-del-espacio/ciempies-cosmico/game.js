// Ciempiés Cósmico — dispara al ciempiés que baja entre setas. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,720,800);
var CS=24,CW=30,CH=33,P,shots,segs,shrooms,spider,score,lives,wave,state='menu',t=0,cool=0,mv=0;
function reset(){ score=0; lives=3; wave=0; shrooms={}; for(var i=0;i<45;i++) shrooms[K.ri(0,CW-1)+','+K.ri(2,CH-6)]=4; P={x:360,y:740}; newWave(); state='play'; }
function newWave(){ wave++; segs=[]; var n=10+Math.min(6,wave); for(var i=0;i<n;i++) segs.push({cx:15-i,cy:0,dir:1,head:i===0}); shots=[]; spider=null; mv=0; }
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'🔥',k:'Space',pos:'r'}]);
var tp=null; cv.addEventListener('pointerdown',function(e){ tp=K.pos(e); }); cv.addEventListener('pointermove',function(e){ if(tp||e.pointerType==='mouse') tp=K.pos(e); }); window.addEventListener('pointerup',function(e){ if(e.pointerType!=='mouse') tp=null; });
function fire(){ if(cool>0) return; shots.push({x:P.x,y:P.y-14}); cool=0.12; K.tone(900,0.03,'square',0.04,1400); }
function step(dt){ cool-=dt; var sp=320*dt; if(K.down('ArrowLeft','KeyA')) P.x-=sp; if(K.down('ArrowRight','KeyD')) P.x+=sp; if(K.down('ArrowUp','KeyW')) P.y-=sp; if(K.down('ArrowDown','KeyS')) P.y+=sp;
  if(tp){ P.x+=K.clamp(tp.x-P.x,-sp,sp); P.y+=K.clamp(tp.y-60-P.y,-sp,sp); fire(); } if(K.down('Space')) fire(); P.x=K.clamp(P.x,12,708); P.y=K.clamp(P.y,620,786);
  mv+=dt*(8+wave*1.5); while(mv>=1){ mv-=1; segs.forEach(function(s){ var nx=s.cx+s.dir; if(nx<0||nx>=CW||shrooms[nx+','+s.cy]){ s.cy++; s.dir=-s.dir; if(s.cy>=CH){ s.cy=CH-6; } } else s.cx=nx; }); }
  shots.forEach(function(b){ b.y-=900*dt; var gx=Math.floor(b.x/CS),gy=Math.floor(b.y/CS),k=gx+','+gy; if(shrooms[k]){ shrooms[k]--; if(!shrooms[k]){ delete shrooms[k]; score+=1; } b.dead=true; return; }
    for(var i=0;i<segs.length;i++){ var s=segs[i]; if(Math.abs(s.cx*CS+12-b.x)<13&&Math.abs(s.cy*CS+12-b.y)<13){ b.dead=true; score+=s.head?100:10; shrooms[s.cx+','+s.cy]=4; K.burst(s.cx*CS+12,s.cy*CS+12,12,'#3dff8b',200,0.4,5); K.noise(0.08,0.12,1500,null,'bandpass'); segs.splice(i,1); if(segs[i]) segs[i].head=true; break; } }
    if(spider&&!b.dead&&Math.hypot(spider.x-b.x,spider.y-b.y)<20){ b.dead=true; score+=300; K.sfx('coin'); K.burst(spider.x,spider.y,20,'#ff3d6e',220,0.5,5); spider=null; } if(b.y<0) b.dead=true; });
  shots=shots.filter(function(b){ return !b.dead; });
  if(!spider&&Math.random()<dt*0.25) spider={x:Math.random()<0.5?-20:740,y:K.rnd(640,760),vx:0,vy:0,t:0}; if(spider){ spider.t-=dt; if(spider.t<=0){ spider.t=K.rnd(0.3,0.8); spider.vx=(spider.x<360?1:-1)*K.rnd(60,180); spider.vy=K.rnd(-200,200); } spider.x+=spider.vx*dt; spider.y=K.clamp(spider.y+spider.vy*dt,620,780); if(spider.x<-40||spider.x>760) spider=null; else if(Math.hypot(spider.x-P.x,spider.y-P.y)<24) hurt(); }
  segs.forEach(function(s){ if(Math.abs(s.cx*CS+12-P.x)<18&&Math.abs(s.cy*CS+12-P.y)<18) hurt(); });
  if(!segs.length){ K.sfx('win'); newWave(); } }
function hurt(){ lives--; K.sfx('boom'); K.shake(12,0.4); K.burst(P.x,P.y,30,'#22e4ff',260,0.7,6); spider=null; segs.forEach(function(s){ if(s.cy>CH-10){ s.cy=0; } }); P.x=360; P.y=740; if(lives<=0){ state='over'; var b=K.best('cco',score); setTimeout(function(){ K.menu({big:'🐛',title:'¡Te alcanzaron!',text:'Puntos: <b>'+score+'</b> · Oleada '+wave+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },600); } }
function draw(dt){ K.base(); ctx.fillStyle='#08051a'; ctx.fillRect(0,0,720,800); for(var i=0;i<60;i++){ ctx.fillStyle='rgba(255,255,255,'+(0.2+0.3*Math.abs(Math.sin(t*2+i)))+')'; ctx.fillRect((i*137)%720,(i*71)%800,2,2); }
  ctx.fillStyle='rgba(34,228,255,.06)'; ctx.fillRect(0,610,720,190); if(!segs) return; ctx.save(); K.applyShake(ctx,dt);
  for(var k in shrooms){ var a=k.split(','),x=a[0]*CS,y=a[1]*CS,h=shrooms[k]; ctx.fillStyle=['','#7a2b8a','#a23bb8','#c64bd9','#ff6be6'][h]; ctx.beginPath(); ctx.arc(x+12,y+12,10,Math.PI,0); ctx.fill(); ctx.fillStyle='#ffe0f4'; ctx.fillRect(x+8,y+12,8,9); ctx.fillStyle='#fff'; ctx.fillRect(x+7,y+6,3,3); ctx.fillRect(x+14,y+5,3,3); }
  segs.forEach(function(s){ var x=s.cx*CS+12,y=s.cy*CS+12; ctx.fillStyle=s.head?'#ffd23f':'#3dff8b'; ctx.beginPath(); ctx.arc(x,y,11,0,7); ctx.fill(); ctx.strokeStyle='#0a5'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x-8,y+10); ctx.lineTo(x-11,y+14+Math.sin(t*20+x)*2); ctx.moveTo(x+8,y+10); ctx.lineTo(x+11,y+14+Math.cos(t*20+x)*2); ctx.stroke(); if(s.head){ ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(x+s.dir*4,y-3,2.5,0,7); ctx.fill(); } });
  if(spider){ ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.arc(spider.x,spider.y,11,0,7); ctx.fill(); ctx.strokeStyle='#ff3d6e'; ctx.lineWidth=2; for(var l=0;l<4;l++){ var o=Math.sin(t*20+l)*4; ctx.beginPath(); ctx.moveTo(spider.x-8,spider.y); ctx.lineTo(spider.x-20,spider.y-10+l*7+o); ctx.moveTo(spider.x+8,spider.y); ctx.lineTo(spider.x+20,spider.y-10+l*7-o); ctx.stroke(); } }
  ctx.fillStyle='#fff'; shots.forEach(function(b){ ctx.fillRect(b.x-2,b.y-10,4,12); });
  ctx.fillStyle='#22e4ff'; ctx.beginPath(); ctx.moveTo(P.x,P.y-14); ctx.lineTo(P.x+12,P.y+10); ctx.lineTo(P.x-12,P.y+10); ctx.fill(); ctx.fillStyle='#fff'; ctx.fillRect(P.x-2,P.y-6,4,6);
  K.drawParts(ctx); ctx.restore(); K.text(ctx,'PUNTOS '+score,16,22,18,'#fff','left'); K.text(ctx,'OLEADA '+wave,360,22,18,'#ffd23f'); K.text(ctx,'♥'.repeat(Math.max(0,lives)),704,22,20,'#ff3d6e','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🐛',title:'Ciempiés Cósmico',text:'Un ciempiés baja zigzagueando entre setas. Dispárale: cada trozo que aciertas se convierte en una seta. Cuidado con la araña que salta por la zona baja.',onPlay:reset,hint:'Flechas/WASD + Espacio · ratón o dedo: mueve y dispara solo'});
window.__g={get state(){return state;},get score(){return score;},get segs(){return segs.length;}};
})();
