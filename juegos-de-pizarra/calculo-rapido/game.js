// Cálculo Rápido — responde operaciones contra el reloj. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,800);
var q,opts4,score,streak,time,state='menu',t=0,lvl,fb=0,fbOk=true,BT=[];
function mk(){ var ops=lvl<3?['+','−']:lvl<6?['+','−','×']:['+','−','×','÷'],op=ops[K.ri(0,ops.length-1)],m=Math.min(10+lvl*6,99),a,b,r;
  if(op==='+'){ a=K.ri(1,m); b=K.ri(1,m); r=a+b; } else if(op==='−'){ a=K.ri(1,m); b=K.ri(1,a); r=a-b; } else if(op==='×'){ a=K.ri(2,Math.min(12,3+lvl)); b=K.ri(2,Math.min(12,4+lvl)); r=a*b; } else { b=K.ri(2,10); r=K.ri(2,10); a=b*r; }
  q=a+' '+op+' '+b; var s={}; s[r]=1; opts4=[r]; while(opts4.length<4){ var w=r+K.ri(-10,10)||r+11; if(w<0||s[w]) continue; s[w]=1; opts4.push(w); } opts4.sort(function(){ return Math.random()-0.5; }); q={txt:q,r:r}; }
function reset(){ score=0; streak=0; time=60; lvl=1; mk(); state='play'; }
function answer(i){ if(state!=='play') return; if(opts4[i]===q.r){ streak++; score+=10+Math.min(streak,10)*2; time=Math.min(60,time+1.5); fbOk=true; K.sfx('coin'); K.burst(BT[i][0]+120,BT[i][1]+55,16,'#3dff8b',220,0.5,5); if(score>=lvl*80) lvl++; } else { streak=0; time-=4; fbOk=false; K.tone(150,0.2,'sawtooth',0.12); K.shake(8,0.3); } fb=0.4; mk(); }
for(var i=0;i<4;i++) BT.push([40+(i%2)*280,420+Math.floor(i/2)*150]);
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e); BT.forEach(function(b,i){ if(p.x>b[0]&&p.x<b[0]+240&&p.y>b[1]&&p.y<b[1]+120) answer(i); }); });
['Digit1','Digit2','Digit3','Digit4'].forEach(function(k,i){ K.on(k,function(){ if(K.playing) answer(i); }); });
function step(dt){ time-=dt; if(time<=0){ time=0; state='over'; K.sfx('lose'); var b=K.best('cr',score); K.menu({big:'🧮',title:'¡Tiempo!',text:'Puntos: <b>'+score+'</b> · Nivel '+lvl+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); } }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,600,800); g.addColorStop(0,'#0b2a4a'); g.addColorStop(1,'#3a0b4a'); ctx.fillStyle=g; ctx.fillRect(0,0,600,800); if(!q) return; ctx.save(); K.applyShake(ctx,dt);
  if(fb>0){ fb-=dt; ctx.fillStyle=(fbOk?'rgba(61,255,139,':'rgba(255,61,110,')+fb*0.5+')'; ctx.fillRect(0,0,600,800); }
  K.text(ctx,score+' pts',30,44,30,'#ffd23f','left'); K.text(ctx,'Nivel '+lvl,570,44,26,'#fff','right'); K.text(ctx,'Racha ×'+streak,300,44,22,'#ff6ad5');
  ctx.fillStyle='rgba(255,255,255,.15)'; K.rr(ctx,40,90,520,20,10); ctx.fill(); ctx.fillStyle=time<10?'#ff3d6e':'#22e4ff'; K.rr(ctx,40,90,520*time/60,20,10); ctx.fill(); K.text(ctx,Math.ceil(time)+' s',300,135,18,'#fff');
  ctx.fillStyle='rgba(255,255,255,.08)'; K.rr(ctx,40,180,520,190,30); ctx.fill(); K.text(ctx,q.txt+' = ?',300,275,64,'#fff');
  var C=['#ff3d6e','#22e4ff','#ffd23f','#3dff8b']; BT.forEach(function(b,i){ ctx.fillStyle=C[i]; K.rr(ctx,b[0],b[1],240,120,24); ctx.fill(); ctx.fillStyle='rgba(0,0,0,.2)'; K.rr(ctx,b[0],b[1]+100,240,20,10); ctx.fill(); K.text(ctx,String(opts4[i]),b[0]+120,b[1]+58,48,'#fff'); K.text(ctx,String(i+1),b[0]+20,b[1]+20,14,'rgba(0,0,0,.4)'); });
  K.drawParts(ctx); ctx.restore(); K.text(ctx,'Acierto +1,5 s · Fallo −4 s',300,760,16,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,200); draw(dt); });
reset(); state='menu';
K.menu({big:'🧮',title:'Cálculo Rápido',text:'Resuelve todas las operaciones que puedas en 60 segundos. Cada acierto suma tiempo y la racha multiplica los puntos; cada fallo resta 4 s. Las operaciones se complican al subir de nivel.',onPlay:reset,hint:'Toca la respuesta · teclas 1–4'});
window.__g={get state(){return state;},get q(){return q;},get opts(){return opts4;},answer:answer,get score(){return score;}};
})();
