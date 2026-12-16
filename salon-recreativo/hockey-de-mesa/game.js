// Hockey de Mesa — disco de aire contra la IA o 2 jugadores en la misma pantalla. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
var W=540,H=860,GOAL=170,pk,ps,sc,state='menu',mode=1,diff=1,t=0,serve=0,flash=0;
function reset(){ sc=[0,0]; ps=[{x:270,y:720,px:270,py:720,vx:0,vy:0,tx:270,ty:720},{x:270,y:140,px:270,py:140,vx:0,vy:0,tx:270,ty:140}]; place(1); state='play'; }
function place(toward){ pk={x:270,y:toward?560:300,vx:0,vy:0}; serve=0.6; }
var pts={}; function setT(id,p){ var i=mode===2&&p.y<H/2?1:0; pts[id]=i; ps[i].tx=p.x; ps[i].ty=p.y; }
cv.addEventListener('pointerdown',function(e){ if(K.playing) setT(e.pointerId,K.pos(e)); }); cv.addEventListener('pointermove',function(e){ if(K.playing&&(pts[e.pointerId]!=null||e.pointerType==='mouse')) setT(e.pointerId,K.pos(e)); }); window.addEventListener('pointerup',function(e){ delete pts[e.pointerId]; });
function step(dt){ var me=ps[0]; if(K.down('ArrowLeft','KeyA')) me.tx-=500*dt; if(K.down('ArrowRight','KeyD')) me.tx+=500*dt; if(K.down('ArrowUp','KeyW')) me.ty-=500*dt; if(K.down('ArrowDown','KeyS')) me.ty+=500*dt;
  if(mode===1){ var ai=ps[1],sp=[260,420,600][diff],tx,ty; if(pk.y<H/2&&pk.vy<200){ tx=pk.x; ty=pk.y-25; } else { tx=270+(pk.x-270)*0.5; ty=110; } ai.tx+=K.clamp(tx-ai.tx,-sp*dt,sp*dt); ai.ty+=K.clamp(ty-ai.ty,-sp*dt,sp*dt); }
  ps.forEach(function(p,i){ p.tx=K.clamp(p.tx,40,500); p.ty=i===0?K.clamp(p.ty,H/2+40,H-40):K.clamp(p.ty,40,H/2-40); p.px=p.x; p.py=p.y; p.x+=(p.tx-p.x)*Math.min(1,dt*25); p.y+=(p.ty-p.y)*Math.min(1,dt*25); p.vx=(p.x-p.px)/dt; p.vy=(p.y-p.py)/dt; });
  if(serve>0){ serve-=dt; return; } var n=4; for(var s=0;s<n;s++){ var h=dt/n; pk.x+=pk.vx*h; pk.y+=pk.vy*h; pk.vx*=Math.pow(0.6,h); pk.vy*=Math.pow(0.6,h);
    if(pk.x<22){ pk.x=22; pk.vx=Math.abs(pk.vx); K.tone(300,0.03,'square',0.05); } if(pk.x>518){ pk.x=518; pk.vx=-Math.abs(pk.vx); K.tone(300,0.03,'square',0.05); }
    var inGoal=Math.abs(pk.x-270)<GOAL/2-10; if(pk.y<22&&!inGoal){ pk.y=22; pk.vy=Math.abs(pk.vy); } if(pk.y>H-22&&!inGoal){ pk.y=H-22; pk.vy=-Math.abs(pk.vy); }
    if(pk.y<-10) return goal(0); if(pk.y>H+10) return goal(1);
    ps.forEach(function(p){ var dx=pk.x-p.x,dy=pk.y-p.y,d=Math.hypot(dx,dy); if(d<58&&d>0){ var nx=dx/d,ny=dy/d; pk.x=p.x+nx*58; pk.y=p.y+ny*58; var rv=(pk.vx-p.vx)*nx+(pk.vy-p.vy)*ny; if(rv<0){ pk.vx-=1.9*rv*nx; pk.vy-=1.9*rv*ny; K.tone(180+Math.min(400,-rv/4),0.05,'triangle',0.12); } var v=Math.hypot(pk.vx,pk.vy); if(v>1800){ pk.vx*=1800/v; pk.vy*=1800/v; } } }); } }
function goal(who){ sc[who]++; flash=1; K.sfx(mode===1&&who===1?'lose':'coin'); K.burst(270,who===0?20:H-20,40,who===0?'#22e4ff':'#ff3d6e',300,0.8,6); if(sc[who]>=7){ state='over'; var msg=mode===1?(who===0?'¡Has ganado!':'Gana la máquina'):(who===0?'¡Gana Azul!':'¡Gana Rosa!'); if(mode===1&&who===0) K.save('hm-w',(+K.load('hm-w')||0)+1); setTimeout(function(){ K.menu({big:'🏒',title:msg,text:'Resultado: <b>'+sc[0]+' – '+sc[1]+'</b>',btn:'↻ Revancha',extra:opts(),onPlay:reset}); },700); } else place(who===0?1:0); }
function opts(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-hmm="1">vs máquina</button><button class="btn2'+(mode===2?' on':'')+'" data-hmm="2">2 jugadores</button></div><div class="modes">'+['Fácil','Normal','Difícil'].map(function(n,i){ return '<button class="btn2'+(diff===i?' on':'')+'" data-hmd="'+i+'">'+n+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-hmm],[data-hmd]'); if(!b) return; if(b.dataset.hmm){ mode=+b.dataset.hmm; document.querySelectorAll('[data-hmm]').forEach(function(x){ x.classList.toggle('on',x===b); }); } else { diff=+b.dataset.hmd; document.querySelectorAll('[data-hmd]').forEach(function(x){ x.classList.toggle('on',x===b); }); } });
function mallet(p,c){ ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(p.x+4,p.y+6,36,0,7); ctx.fill(); ctx.fillStyle=c; ctx.beginPath(); ctx.arc(p.x,p.y,36,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(p.x,p.y,24,0,7); ctx.fill(); ctx.fillStyle=c; ctx.beginPath(); ctx.arc(p.x,p.y,15,0,7); ctx.fill(); }
function draw(dt){ K.base(); ctx.fillStyle='#0e1a3a'; ctx.fillRect(0,0,W,H); ctx.fillStyle='#eaf6ff'; K.rr(ctx,10,10,W-20,H-20,40); ctx.fill(); ctx.fillStyle='rgba(120,180,255,.15)'; for(var y=30;y<H;y+=30) for(var x=30;x<W;x+=30){ ctx.beginPath(); ctx.arc(x,y,1.5,0,7); ctx.fill(); }
  ctx.strokeStyle='#ff3d6e'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(10,H/2); ctx.lineTo(W-10,H/2); ctx.stroke(); ctx.strokeStyle='#22a6ff'; ctx.beginPath(); ctx.arc(270,H/2,70,0,7); ctx.stroke(); ctx.beginPath(); ctx.arc(270,10,GOAL/2,0,Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(270,H-10,GOAL/2,Math.PI,0); ctx.stroke();
  ctx.fillStyle='#14052b'; ctx.fillRect(270-GOAL/2,0,GOAL,12); ctx.fillRect(270-GOAL/2,H-12,GOAL,12);
  if(!pk) return; if(flash>0){ flash-=dt; ctx.fillStyle='rgba(255,210,63,'+flash*0.4+')'; ctx.fillRect(0,0,W,H); }
  K.text(ctx,String(sc[1]),500,H/2-40,48,'rgba(255,61,110,.5)'); K.text(ctx,String(sc[0]),500,H/2+44,48,'rgba(34,166,255,.5)');
  ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(pk.x+3,pk.y+5,22,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(pk.x,pk.y,22,0,7); ctx.fill(); ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(pk.x,pk.y,14,0,7); ctx.stroke();
  mallet(ps[1],'#ff3d6e'); mallet(ps[0],'#22a6ff'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🏒',title:'Hockey de Mesa',text:'Golpea el disco con tu mazo y mételo en la portería rival. Gana quien llegue a 7. Contra la máquina (3 niveles) o con un amigo en la misma pantalla: cada uno usa su mitad.',extra:opts(),onPlay:reset,hint:'Arrastra el mazo con el ratón o el dedo · teclado: flechas/WASD'});
window.__g={get state(){return state;},get score(){return sc;},get puck(){return pk;}};
})();
