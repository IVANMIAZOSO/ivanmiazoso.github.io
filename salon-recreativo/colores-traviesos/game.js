// Colores Traviesos — ¿coincide el color de la tinta con la palabra? (efecto Stroop). Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,800);
var CL=[['ROJO','#ff3d3d'],['AZUL','#3d7cff'],['VERDE','#2fd16a'],['AMARILLO','#ffd23f'],['ROSA','#ff6ad5'],['NARANJA','#ff8a1f']];
var w,ink,match,score,streak,time,state='menu',t=0,fb=0,fbOk=true,pop=0;
function mk(){ var a=K.ri(0,5); match=Math.random()<0.5; var b=match?a:(a+K.ri(1,5))%6; w=CL[a][0]; ink=CL[b][1]; pop=0; }
function reset(){ score=0; streak=0; time=45; mk(); state='play'; }
function ans(yes){ if(state!=='play'||!K.playing) return; if(yes===match){ streak++; score+=10+Math.min(streak,15); time=Math.min(45,time+0.7); fbOk=true; K.tone(600+Math.min(streak,12)*40,0.06,'square',0.08); } else { streak=0; time-=3; fbOk=false; K.tone(140,0.2,'sawtooth',0.12); K.shake(10,0.3); } fb=0.3; mk(); }
K.on('ArrowLeft',function(){ ans(false); }); K.on('ArrowRight',function(){ ans(true); }); K.on('KeyN',function(){ ans(false); }); K.on('KeyS',function(){ ans(true); });
cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(p.y>560&&p.y<720){ if(p.x<290) ans(false); else if(p.x>310) ans(true); } });
function step(dt){ time-=dt; if(time<=0){ state='over'; K.sfx('lose'); var b=K.best('ct',score); K.menu({big:'🎨',title:'¡Tiempo!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); } }
function draw(dt){ K.base(); ctx.fillStyle='#f6f1ff'; ctx.fillRect(0,0,600,800); for(var i=0;i<12;i++){ ctx.fillStyle=CL[i%6][1]+'22'; ctx.beginPath(); ctx.arc((i*137+t*20)%700-50,(i*97)%800,40+i*4,0,7); ctx.fill(); } if(!w) return; ctx.save(); K.applyShake(ctx,dt);
  if(fb>0){ fb-=dt; ctx.fillStyle=(fbOk?'rgba(47,209,106,':'rgba(255,61,61,')+fb+')'; ctx.fillRect(0,0,600,800); }
  K.text(ctx,score+' pts',30,44,30,'#5b2bd1','left'); K.text(ctx,'Racha '+streak,570,44,24,'#ff6ad5','right'); ctx.fillStyle='#ddd'; K.rr(ctx,40,84,520,18,9); ctx.fill(); ctx.fillStyle=time<10?'#ff3d3d':'#5b2bd1'; K.rr(ctx,40,84,520*time/45,18,9); ctx.fill();
  K.text(ctx,'¿El COLOR de la tinta coincide con la PALABRA?',300,160,20,'#333','center','Nunito,sans-serif'); pop=Math.min(1,pop+dt*8); ctx.save(); ctx.translate(300,340); ctx.scale(pop,pop); ctx.font='76px "Lilita One",sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillStyle=ink; ctx.fillText(w,0,0); ctx.restore();
  ctx.fillStyle='#ff3d6e'; K.rr(ctx,40,580,250,130,26); ctx.fill(); K.text(ctx,'✗ NO',165,645,44,'#fff'); ctx.fillStyle='#2fd16a'; K.rr(ctx,310,580,250,130,26); ctx.fill(); K.text(ctx,'✓ SÍ',435,645,44,'#fff');
  K.text(ctx,'← / N  ·  → / S',300,750,16,'#666','center','Nunito,sans-serif'); ctx.restore(); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
reset(); state='menu';
K.menu({big:'🎨',title:'Colores Traviesos',text:'Aparece el nombre de un color pintado con tinta de un color. Responde rápido: ¿el color de la tinta es el mismo que dice la palabra? Tu cerebro intentará engañarte.',onPlay:reset,hint:'Toca SÍ/NO · teclado ← → o N/S'});
window.__g={get state(){return state;},get match(){return match;},ans:ans,get score(){return score;}};
})();
