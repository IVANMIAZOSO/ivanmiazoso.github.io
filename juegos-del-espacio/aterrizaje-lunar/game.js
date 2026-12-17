// Aterrizaje Lunar — posa la nave suavemente en las plataformas. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var ter,pads,S,score,lvl,state='menu',t=0,stars=[],msg='';
for(var i=0;i<90;i++) stars.push([Math.random()*960,Math.random()*400,Math.random()]);
function gen(){ ter=[]; pads=[]; var y=450,n=48; for(var i=0;i<=n;i++){ y=K.clamp(y+K.rnd(-60,60),300,560); ter.push([i*20,y]); }
  var used={}; for(var p=0;p<3;p++){ var k; do k=K.ri(2,n-4); while(used[k]||used[k+1]||used[k-1]||used[k+2]); used[k]=used[k+1]=used[k+2]=1; var py=ter[k][1]; ter[k+1][1]=py; ter[k+2][1]=py; pads.push({x1:ter[k][0],x2:ter[k+2][0],y:py,m:[2,3,5][p]}); } }
function reset(){ score=0; lvl=1; start(); }
function start(){ gen(); S={x:K.rnd(150,810),y:60,vx:K.rnd(-40,40),vy:0,a:0,fuel:Math.max(300,1000-lvl*80),dead:false,landed:false}; state='play'; msg=''; }
K.pad([{l:'↺',k:'ArrowLeft'},{l:'↻',k:'ArrowRight'},{l:'🔥',k:'ArrowUp',pos:'r'}]);
var touch=null; cv.addEventListener('pointerdown',function(e){ if(e.pointerType==='touch') touch=K.pos(e); }); cv.addEventListener('pointermove',function(e){ if(touch) touch=K.pos(e); }); window.addEventListener('pointerup',function(){ touch=null; });
function groundY(x){ for(var i=0;i<ter.length-1;i++) if(x>=ter[i][0]&&x<=ter[i+1][0]){ var k=(x-ter[i][0])/20; return ter[i][1]+(ter[i+1][1]-ter[i][1])*k; } return 600; }
var thr=false;
function step(dt){ if(S.dead||S.landed) return; var r=0; if(K.down('ArrowLeft','KeyA')) r=-1; if(K.down('ArrowRight','KeyD')) r=1; thr=(K.down('ArrowUp','KeyW','Space')||!!touch)&&S.fuel>0;
  if(touch){ r=touch.x<S.x-30?-1:touch.x>S.x+30?1:0; } S.a=K.clamp(S.a+r*2.2*dt,-1.5,1.5); if(touch&&r===0) S.a*=Math.pow(0.1,dt);
  S.vy+=55*dt; if(thr){ S.vx+=Math.sin(S.a)*130*dt; S.vy-=Math.cos(S.a)*130*dt; S.fuel-=60*dt; if(Math.random()<0.7) K.burst(S.x-Math.sin(S.a)*16,S.y+Math.cos(S.a)*16,1,Math.random()<0.5?'#ffd23f':'#ff7a00',80,0.3,4); if(Math.random()<dt*20) K.noise(0.05,0.03,300,null,'lowpass'); }
  S.x+=S.vx*dt; S.y+=S.vy*dt; if(S.x<0) S.x+=960; if(S.x>960) S.x-=960; if(S.y<-200) S.y=-200;
  var gy=groundY(S.x); if(S.y+14>=gy){ var pad=pads.find(function(p){ return S.x-10>=p.x1&&S.x+10<=p.x2; }),soft=Math.abs(S.vy)<40&&Math.abs(S.vx)<25&&Math.abs(S.a)<0.25;
    if(pad&&soft){ S.landed=true; S.y=pad.y-14; var pts=Math.round((50+S.fuel/10)*pad.m); score+=pts; msg='¡Aterrizaje perfecto! +'+pts+' (×'+pad.m+')'; K.sfx('win'); setTimeout(function(){ if(state==='play'){ lvl++; start(); } },1800); }
    else { S.dead=true; K.sfx('boom'); K.shake(14,0.5); K.burst(S.x,S.y,60,'#ff9a2e',300,1,6); msg=pad?'Demasiado rápido…':'¡Fuera de la plataforma!'; state='over'; var b=K.best('al',score); setTimeout(function(){ K.menu({big:'🚀',title:'¡Nave destruida!',text:msg+'<br>Puntos: <b>'+score+'</b> · Aterrizajes: '+(lvl-1)+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Nueva misión',onPlay:reset}); },1200); } } }
function draw(dt){ K.base(); ctx.fillStyle='#02010a'; ctx.fillRect(0,0,960,600); stars.forEach(function(s){ ctx.fillStyle='rgba(255,255,255,'+(0.3+0.5*Math.abs(Math.sin(t+s[2]*9)))+')'; ctx.fillRect(s[0],s[1],1.5,1.5); });
  ctx.fillStyle='#3b6bff'; ctx.beginPath(); ctx.arc(820,110,46,0,7); ctx.fill(); ctx.fillStyle='#3dff8b'; ctx.beginPath(); ctx.arc(806,98,16,0,7); ctx.arc(838,124,12,0,7); ctx.fill();
  if(!ter) return; ctx.save(); K.applyShake(ctx,dt); ctx.beginPath(); ctx.moveTo(0,600); ter.forEach(function(p){ ctx.lineTo(p[0],p[1]); }); ctx.lineTo(960,600); var g=ctx.createLinearGradient(0,300,0,600); g.addColorStop(0,'#9a9ab0'); g.addColorStop(1,'#3a3a4e'); ctx.fillStyle=g; ctx.fill(); ctx.strokeStyle='#e0e0ff'; ctx.lineWidth=2; ctx.stroke();
  for(var c=0;c<14;c++){ var cx=(c*71)%960,cy=groundY(cx)+20+(c%3)*20; ctx.fillStyle='rgba(0,0,0,.15)'; ctx.beginPath(); ctx.ellipse(cx,cy,12,5,0,0,7); ctx.fill(); }
  pads.forEach(function(p){ ctx.fillStyle=Math.floor(t*3)%2?'#3dff8b':'#22e4ff'; ctx.fillRect(p.x1,p.y-3,p.x2-p.x1,6); K.text(ctx,'×'+p.m,(p.x1+p.x2)/2,p.y+16,16,'#3dff8b'); });
  if(!S.dead){ ctx.save(); ctx.translate(S.x,S.y); ctx.rotate(S.a); if(thr){ ctx.fillStyle='#ffb000'; ctx.beginPath(); ctx.moveTo(-6,12); ctx.lineTo(0,24+Math.random()*12); ctx.lineTo(6,12); ctx.fill(); }
    ctx.strokeStyle='#ccc'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.moveTo(-8,6); ctx.lineTo(-15,15); ctx.moveTo(8,6); ctx.lineTo(15,15); ctx.stroke(); ctx.fillStyle='#e8e8f0'; ctx.fillRect(-10,0,20,10); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.arc(0,-4,10,Math.PI,0); ctx.fill(); ctx.fillStyle='#22e4ff'; ctx.beginPath(); ctx.arc(0,-5,4,0,7); ctx.fill(); ctx.restore(); }
  K.drawParts(ctx); ctx.restore();
  var vok=Math.abs(S.vy)<40,hok=Math.abs(S.vx)<25,aok=Math.abs(S.a)<0.25; K.text(ctx,'Combustible',20,24,15,'#fff','left','Nunito,sans-serif'); ctx.fillStyle='#333'; ctx.fillRect(110,16,160,14); ctx.fillStyle=S.fuel>200?'#3dff8b':'#ff3d3d'; ctx.fillRect(110,16,160*Math.max(0,S.fuel)/1000,14);
  K.text(ctx,'Vel. vertical '+Math.round(S.vy),20,50,15,vok?'#3dff8b':'#ff3d6e','left','Nunito,sans-serif'); K.text(ctx,'Vel. horizontal '+Math.round(S.vx),20,72,15,hok?'#3dff8b':'#ff3d6e','left','Nunito,sans-serif'); K.text(ctx,'Inclinación '+Math.round(S.a*57)+'°',20,94,15,aok?'#3dff8b':'#ff3d6e','left','Nunito,sans-serif');
  K.text(ctx,'Misión '+lvl+'  ·  '+score+' pts',940,24,18,'#ffd23f','right'); if(msg) K.text(ctx,msg,480,200,28,'#fff'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,40); draw(dt); });
reset(); state='menu';
K.menu({big:'🚀',title:'Aterrizaje Lunar',text:'Posa tu módulo en una plataforma verde con poca velocidad y casi recto. Las plataformas pequeñas multiplican más puntos. El combustible es limitado y cada misión da menos.',onPlay:reset,hint:'← → girar · ↑/Espacio propulsor · en el móvil mantén el dedo (a un lado para girar)'});
window.__g={get state(){return state;},get ship(){return S;},get score(){return score;}};
})();
