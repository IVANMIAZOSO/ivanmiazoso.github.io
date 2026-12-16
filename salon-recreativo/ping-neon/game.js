// Ping Neón — tenis de mesa arcade contra la máquina. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var L,R,ball,sL,sR,state='menu',t=0,serveT,diff=K.load('pg-d',1),rally=0,trail=[],ai=false,TO=7,hits=[];
var DIFFS=[['🙂 Fácil',260,0.16],['😎 Normal',380,0.09],['🔥 Difícil',520,0.04]];
function reset(){ L={y:300,h:110,vy:0}; R={y:300,h:110}; sL=0; sR=0; serve(1); state='play'; }
function serve(dir){ ball={x:480,y:300,vx:0,vy:0,sp:420,dir:dir,spin:0}; serveT=1.1; rally=0; trail=[]; }
var ty=null; cv.addEventListener('pointermove',function(e){ ty=K.pos(e).y; ai=false; }); cv.addEventListener('pointerdown',function(e){ ty=K.pos(e).y; ai=false; });
function step(dt){ var prev=L.y; if(K.down('ArrowUp','KeyW')){ L.y-=560*dt; ty=null; ai=false; } if(K.down('ArrowDown','KeyS')){ L.y+=560*dt; ty=null; ai=false; }
  if(ai) ty=ball.y+Math.sin(t)*20; if(ty!=null) L.y+=(ty-L.y)*Math.min(1,dt*16); L.y=K.clamp(L.y,L.h/2+10,590-L.h/2); L.vy=(L.y-prev)/dt;
  var D=DIFFS[diff],pred=ball.vx>0?ball.y+ball.vy*((900-ball.x)/Math.max(1,ball.vx))*D[2]*3:300; if(ball.vx>0){ var yy=ball.y,vy=ball.vy,x=ball.x; while(x<900){ x+=ball.vx/60; yy+=vy/60; if(yy<18||yy>582) vy=-vy; } pred=yy+Math.sin(t*3)*R.h*D[2]*3; }
  var dy=pred-R.y; R.y+=K.clamp(dy,-D[1]*dt,D[1]*dt); R.y=K.clamp(R.y,R.h/2+10,590-R.h/2);
  if(serveT>0){ serveT-=dt; if(serveT<=0){ var a=K.rnd(-0.5,0.5); ball.vx=Math.cos(a)*ball.sp*ball.dir; ball.vy=Math.sin(a)*ball.sp; K.sfx('click'); } return; }
  ball.vy+=ball.spin*dt*60; ball.spin*=Math.pow(0.4,dt); ball.x+=ball.vx*dt; ball.y+=ball.vy*dt; trail.push([ball.x,ball.y]); if(trail.length>14) trail.shift();
  if(ball.y<18){ ball.y=18; ball.vy=Math.abs(ball.vy); K.tone(300,0.04,'square',0.06); } if(ball.y>582){ ball.y=582; ball.vy=-Math.abs(ball.vy); K.tone(300,0.04,'square',0.06); }
  if(ball.vx<0&&ball.x<62&&ball.x>36&&Math.abs(ball.y-L.y)<L.h/2+10) hit(L,1); if(ball.vx>0&&ball.x>898&&ball.x<924&&Math.abs(ball.y-R.y)<R.h/2+10) hit(R,-1);
  if(ball.x<-20){ sR++; point(false); } if(ball.x>980){ sL++; point(true); } }
function hit(p,dir){ var off=(ball.y-p.y)/(p.h/2),sp=Math.min(1100,Math.hypot(ball.vx,ball.vy)*1.06),a=off*0.85; ball.vx=Math.cos(a)*sp*dir; ball.vy=Math.sin(a)*sp; if(p===L) ball.spin=K.clamp(L.vy/400,-3,3); rally++; ball.x=dir>0?62:898;
  K.tone(dir>0?520:440,0.06,'square',0.12); K.burst(ball.x,ball.y,10,dir>0?'#22e4ff':'#ff3d6e',220,0.4,5); hits.push({x:ball.x,y:ball.y,l:0.3}); if(rally%5===0) K.shake(6,0.2); }
function point(me){ K.sfx(me?'coin':'hit'); K.shake(me?6:12,0.35); K.burst(me?960:0,ball.y,30,me?'#22e4ff':'#ff3d6e',350,0.7,6);
  if(sL>=TO||sR>=TO){ state='end'; var w=sL>sR,b=w?K.best('pg-w'+diff,1+(K.load('best-pg-w'+diff,0)||0)):{}; K.sfx(w?'win':'lose'); setTimeout(function(){ K.menu({big:w?'🏆':'🤖',title:w?'¡Has ganado!':'Gana la máquina',text:'Resultado: <b>'+sL+' – '+sR+'</b> ('+DIFFS[diff][0]+')'+(w?'<br>Victorias en este nivel: '+K.load('best-pg-w'+diff,0):''),btn:'↻ Revancha',onPlay:reset,extra:diffBtns(),bind:bindDiff}); },700); return; }
  serve(me?-1:1); }
function diffBtns(){ return '<div class="modes">'+DIFFS.map(function(d,i){ return '<button type="button" class="btn2 df'+(i===diff?' on':'')+'" data-i="'+i+'">'+d[0]+'</button>'; }).join('')+'</div>'; }
function bindDiff(ov){ ov.querySelectorAll('.df').forEach(function(b){ b.onclick=function(){ diff=+b.dataset.i; K.save('pg-d',diff); ov.querySelectorAll('.df').forEach(function(x){ x.classList.toggle('on',x===b); }); K.sfx('click'); }; }); }
function paddle(x,p,c){ ctx.fillStyle=c; ctx.shadowColor=c; ctx.shadowBlur=24; K.rr(ctx,x-9,p.y-p.h/2,18,p.h,9); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.6)'; K.rr(ctx,x-4,p.y-p.h/2+8,5,p.h-16,3); ctx.fill(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,960,600); g.addColorStop(0,'#071a3a'); g.addColorStop(0.5,'#160a3a'); g.addColorStop(1,'#3a0a3a'); ctx.fillStyle=g; ctx.fillRect(0,0,960,600);
  ctx.save(); K.applyShake(ctx,dt); ctx.strokeStyle='rgba(255,255,255,.12)'; ctx.lineWidth=4; ctx.strokeRect(10,10,940,580); ctx.setLineDash([16,16]); ctx.beginPath(); ctx.moveTo(480,10); ctx.lineTo(480,590); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(480,300,80,0,7); ctx.stroke();
  K.text(ctx,String(sL||0),380,80,80,'rgba(34,228,255,.85)'); K.text(ctx,String(sR||0),580,80,80,'rgba(255,61,110,.85)'); K.text(ctx,'TÚ',380,135,18,'rgba(255,255,255,.5)'); K.text(ctx,'MÁQUINA',580,135,18,'rgba(255,255,255,.5)');
  if(L){ paddle(48,L,'#22e4ff'); paddle(912,R,'#ff3d6e'); }
  if(ball){ trail.forEach(function(p,i){ ctx.fillStyle='rgba(255,210,63,'+(i/28)+')'; ctx.beginPath(); ctx.arc(p[0],p[1],10*i/14,0,7); ctx.fill(); }); ctx.fillStyle='#fff'; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=26; ctx.beginPath(); ctx.arc(ball.x,ball.y,11,0,7); ctx.fill(); ctx.shadowBlur=0; }
  hits.forEach(function(h){ ctx.strokeStyle='rgba(255,255,255,'+h.l*3+')'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(h.x,h.y,(0.3-h.l)*200,0,7); ctx.stroke(); h.l-=dt; }); hits=hits.filter(function(h){ return h.l>0; });
  K.drawParts(ctx); ctx.restore(); if(rally>=3) K.text(ctx,'Peloteo x'+rally,480,560,22,'#ffd23f'); if(serveT>0&&state==='play') K.text(ctx,'¡Saque!',480,220,40,'#fff'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)) step(dt); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🏓',title:'Ping Neón',text:'Partido a '+TO+' puntos contra la máquina. Golpea con el borde de la pala para dar ángulo; si mueves la pala al golpear, la bola lleva efecto.',extra:diffBtns(),bind:bindDiff,onPlay:reset,hint:'Ratón/dedo o ↑ ↓ / W S'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get score(){return [sL,sR];},get state(){return state;}};
})();
