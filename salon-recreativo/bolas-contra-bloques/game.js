// Bolas contra Bloques — apunta, lanza una ráfaga de bolas y rompe los bloques numerados. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,560,860);
var C=7,CS=80,TOP=90,BOT=780,B,balls,nBalls,shootX,phase,aim,round,state='menu',t=0,queue,qT,firstBack,pick;
function reset(){ B=[]; nBalls=1; shootX=280; round=0; balls=[]; pick=[]; state='play'; nextRound(); }
function nextRound(){ round++; B.forEach(function(b){ b.r++; }); pick.forEach(function(p){ p.r++; }); var cols=[0,1,2,3,4,5,6].sort(function(){ return Math.random()-0.5; }),n=K.ri(2,Math.min(6,2+Math.floor(round/4))); for(var i=0;i<n;i++) B.push({c:cols[i],r:0,hp:Math.random()<0.2?round*2:round}); pick.push({c:cols[n]!=null?cols[n]:cols[0],r:0}); if(B.some(function(b){ return TOP+(b.r+1)*CS+CS>BOT; })) return over(); phase='aim'; }
function over(){ state='over'; K.sfx('lose'); var b=K.best('bcb',round); K.menu({big:'🟪',title:'¡Los bloques llegaron abajo!',text:'Has resistido <b>'+round+'</b> rondas con '+nBalls+' bolas.'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); }
function bx(b){ return {x:b.c*CS,y:TOP+(b.r+1)*CS}; }
cv.addEventListener('pointerdown',function(e){ if(phase==='aim') aim=K.pos(e); }); cv.addEventListener('pointermove',function(e){ if(phase==='aim'&&(aim||e.pointerType==='mouse')) aim=K.pos(e); });
window.addEventListener('pointerup',function(){ if(phase==='aim'&&aim&&K.playing){ var dx=aim.x-shootX,dy=aim.y-BOT; if(dy<-20){ var d=Math.hypot(dx,dy); fire(dx/d,dy/d); } } if(phase!=='aim') aim=null; });
function fire(ux,uy){ if(uy>-0.08) uy=-0.08; phase='fly'; queue=nBalls; qT=0; firstBack=null; balls=[]; this_u=[ux,uy]; K.tone(500,0.05,'square',0.08); } var this_u;
function step(dt){ if(phase!=='fly') return; qT-=dt; if(queue>0&&qT<=0){ balls.push({x:shootX,y:BOT-10,vx:this_u[0]*900,vy:this_u[1]*900,done:false}); queue--; qT=0.07; }
  var sub=4,h=dt/sub; for(var s=0;s<sub;s++) balls.forEach(function(b){ if(b.done) return; var ox=b.x,oy=b.y; b.x+=b.vx*h; b.y+=b.vy*h; if(b.x<8){ b.x=8; b.vx=Math.abs(b.vx); } if(b.x>552){ b.x=552; b.vx=-Math.abs(b.vx); } if(b.y<TOP+8){ b.y=TOP+8; b.vy=Math.abs(b.vy); }
    if(b.y>BOT){ b.done=true; if(firstBack==null) firstBack=b.x; return; }
    for(var i=0;i<B.length;i++){ var q=B[i],p=bx(q),x0=p.x+3,y0=p.y+3,x1=p.x+CS-3,y1=p.y+CS-3; if(b.x>x0-8&&b.x<x1+8&&b.y>y0-8&&b.y<y1+8){ if(ox<x0-8||ox>x1+8) b.vx=-b.vx; else b.vy=-b.vy; b.x=ox; b.y=oy; q.hp--; K.tone(300+Math.min(q.hp,40)*15,0.03,'square',0.05); if(q.hp<=0){ K.burst(p.x+CS/2,p.y+CS/2,16,'hsl('+(q.r*40)%360+',90%,60%)',200,0.5,5); B.splice(i,1); } break; } }
    for(i=pick.length-1;i>=0;i--){ var pp=bx(pick[i]); if(Math.hypot(b.x-pp.x-CS/2,b.y-pp.y-CS/2)<22){ pick.splice(i,1); nBalls++; K.sfx('coin'); } } });
  if(queue===0&&balls.every(function(b){ return b.done; })){ shootX=K.clamp(firstBack==null?shootX:firstBack,20,540); balls=[]; nextRound(); } }
K.on('Space',function(){ if(phase==='fly') balls.forEach(function(b){ b.vx*=1.6; b.vy*=1.6; }); });
function draw(){ K.base(); ctx.fillStyle='#160b2e'; ctx.fillRect(0,0,560,860); ctx.fillStyle='#1e1040'; ctx.fillRect(0,TOP,560,BOT-TOP); if(!B) return;
  B.forEach(function(q){ var p=bx(q),hue=(q.hp*13+200)%360; ctx.fillStyle='hsl('+hue+',85%,55%)'; K.rr(ctx,p.x+4,p.y+4,CS-8,CS-8,12); ctx.fill(); K.text(ctx,String(q.hp),p.x+CS/2,p.y+CS/2,28,'#fff'); });
  pick.forEach(function(q){ var p=bx(q); ctx.strokeStyle='#3dff8b'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(p.x+CS/2,p.y+CS/2,14+Math.sin(t*6)*3,0,7); ctx.stroke(); ctx.fillStyle='#3dff8b'; ctx.beginPath(); ctx.arc(p.x+CS/2,p.y+CS/2,7,0,7); ctx.fill(); });
  ctx.fillStyle='#fff'; balls.forEach(function(b){ if(!b.done){ ctx.beginPath(); ctx.arc(b.x,b.y,8,0,7); ctx.fill(); } }); if(phase==='aim'){ ctx.beginPath(); ctx.arc(shootX,BOT-10,9,0,7); ctx.fill(); if(aim&&aim.y<BOT-20){ var dx=aim.x-shootX,dy=aim.y-BOT,d=Math.hypot(dx,dy); ctx.fillStyle='rgba(255,255,255,.6)'; for(var k=1;k<18;k++){ ctx.beginPath(); ctx.arc(shootX+dx/d*k*30,BOT-10+dy/d*k*30,3,0,7); ctx.fill(); } } }
  ctx.fillStyle='#ff6ad5'; ctx.fillRect(0,BOT,560,4); K.text(ctx,'Ronda '+round,20,45,28,'#ffd23f','left'); K.text(ctx,'⚪ ×'+nBalls,540,45,26,'#fff','right'); K.text(ctx,phase==='aim'?'Apunta y suelta':'Espacio: acelerar',280,825,18,'rgba(255,255,255,.7)'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,300); draw(); });
reset(); state='menu';
K.menu({big:'🟪',title:'Bolas contra Bloques',text:'Apunta y suelta: lanzas una ráfaga con todas tus bolas, que rebotan y restan 1 al número de cada bloque que tocan. Recoge los anillos verdes para tener más bolas. Cada ronda los bloques bajan: no dejes que lleguen abajo.',onPlay:reset,hint:'Arrastra para apuntar y suelta · Espacio acelera las bolas'});
window.__g={get state(){return state;},get blocks(){return B;},fire:fire,get phase(){return phase;},get nBalls(){return nBalls;}};
})();
