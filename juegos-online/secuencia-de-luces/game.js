// Secuencia de Luces — repite la secuencia de colores y sonidos. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,700);
var COL=['#3dff8b','#ff3d6e','#ffd23f','#22e4ff'],FR=[392,330,262,523],seq,idx,lit=[0,0,0,0],state='menu',phase='show',t=0,timer=0,showI=0,speed=0.55;
function reset(){ seq=[K.ri(0,3)]; idx=0; state='play'; startShow(); }
function startShow(){ phase='show'; showI=-1; timer=0.7; speed=Math.max(0.22,0.55-seq.length*0.02); }
function light(i,d){ lit[i]=d||0.35; K.tone(FR[i],(d||0.35)*0.9,'triangle',0.16); }
function press(i){ if(state!=='play'||phase!=='input') return; light(i,0.25); if(seq[idx]!==i){ return fail(); } idx++; if(idx===seq.length){ phase='wait'; setTimeout(function(){ if(state!=='play') return; seq.push(K.ri(0,3)); idx=0; startShow(); },700); } }
function fail(){ state='over'; K.sfx('lose'); K.shake(10,0.4); var sc=seq.length-1,b=K.best('sl',sc); setTimeout(function(){ K.menu({big:'🔆',title:'¡Fallaste!',text:'Secuencia más larga: <b>'+sc+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },800); }
function quad(p){ var dx=p.x-300,dy=p.y-360,d=Math.hypot(dx,dy); if(d<90||d>270) return -1; return dy<0?(dx<0?0:1):(dx<0?2:3); }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var q=quad(K.pos(e)); if(q>=0) press(q); });
[['KeyQ',0],['KeyW',1],['KeyA',2],['KeyS',3],['ArrowUp',0],['ArrowRight',1],['ArrowLeft',2],['ArrowDown',3],['Digit1',0],['Digit2',1],['Digit3',2],['Digit4',3]].forEach(function(a){ K.on(a[0],function(){ if(K.playing) press(a[1]); }); });
function step(dt){ if(phase==='show'){ timer-=dt; if(timer<=0){ showI++; if(showI>=seq.length){ phase='input'; idx=0; } else { light(seq[showI],speed*0.75); timer=speed; } } } }
function draw(dt){ K.base(); var g=ctx.createRadialGradient(300,360,50,300,360,500); g.addColorStop(0,'#2a1060'); g.addColorStop(1,'#07021a'); ctx.fillStyle=g; ctx.fillRect(0,0,600,700);
  ctx.save(); K.applyShake(ctx,dt); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(300,360,285,0,7); ctx.fill();
  for(var i=0;i<4;i++){ lit[i]=Math.max(0,lit[i]-dt); var a0=[Math.PI,Math.PI*1.5,Math.PI*0.5,0][i],on=lit[i]>0; ctx.beginPath(); ctx.arc(300,360,270,a0+0.04,a0+Math.PI/2-0.04); ctx.arc(300,360,95,a0+Math.PI/2-0.1,a0+0.1,true); ctx.closePath(); ctx.fillStyle=COL[i]; ctx.globalAlpha=on?1:0.32; ctx.shadowColor=COL[i]; ctx.shadowBlur=on?50:0; ctx.fill(); ctx.globalAlpha=1; ctx.shadowBlur=0; }
  ctx.fillStyle='#1d0b45'; ctx.beginPath(); ctx.arc(300,360,85,0,7); ctx.fill(); ctx.strokeStyle='#b24bff'; ctx.lineWidth=4; ctx.stroke(); K.text(ctx,seq?String(seq.length):'0',300,350,48,'#fff'); K.text(ctx,phase==='input'&&state==='play'?'¡Tu turno!':state==='play'?'Mira…':'',300,392,15,'#ffd23f','center','Nunito,sans-serif');
  ctx.restore(); K.text(ctx,'Secuencia de Luces',300,44,34,'#fff'); K.text(ctx,'Récord: '+(+K.load('best-sl')||0),300,672,18,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
state='menu';
K.menu({big:'🔆',title:'Secuencia de Luces',text:'Observa la secuencia de luces y sonidos y repítela. Cada ronda añade un paso más y va más rápido. ¿Hasta dónde llega tu memoria?',onPlay:reset,hint:'Toca los colores · teclas Q W A S, flechas o 1-4'});
window.__g={get state(){return state;},press:press,get seq(){return seq;},get phase(){return phase;}};
})();
