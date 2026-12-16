// Teclas de Piano — toca solo las teclas oscuras al ritmo. Código y melodías propias.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,480,800);
var rows,sp,score,state='menu',t=0,started,noteI,fail=null;
var MEL=[64,62,60,62,64,64,64,62,62,62,64,67,67,64,62,60,62,64,64,64,64,62,62,64,62,60,57,59,60,62,64,65,67,69,67,65,64,62,60];
function reset(){ rows=[]; for(var i=0;i<6;i++) rows.push(mk(i)); sp=300; score=0; started=false; noteI=0; fail=null; state='play'; }
function mk(i){ return {y:800-200-i*200,lane:K.ri(0,3),hit:false,start:i===0}; }
function note(){ var n=MEL[noteI%MEL.length]+(Math.floor(noteI/MEL.length)%2?12:0); noteI++; var f=440*Math.pow(2,(n-69)/12); K.tone(f,0.5,'triangle',0.18); K.tone(f*2,0.25,'sine',0.05); }
function tapLane(l,y){ if(state!=='play') return; var low=rows.filter(function(r){ return !r.hit; }).sort(function(a,b){ return b.y-a.y; })[0]; if(!low) return;
  if(low.lane===l&&y>low.y-20&&y<low.y+220){ low.hit=true; score++; started=true; note(); if(score%25===0) K.sfx('power'); } else { fail={l:l,y:y}; end('¡Tecla equivocada!'); } }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); if(!K.playing) return; var p=K.pos(e); tapLane(Math.floor(p.x/120),p.y); });
['KeyD','KeyF','KeyJ','KeyK'].forEach(function(k,i){ K.on(k,function(){ if(K.playing){ var low=rows.filter(function(r){return !r.hit;}).sort(function(a,b){return b.y-a.y;})[0]; tapLane(i,low?low.y+100:0); } }); });
['Digit1','Digit2','Digit3','Digit4'].forEach(function(k,i){ K.on(k,function(){ if(K.playing){ var low=rows.filter(function(r){return !r.hit;}).sort(function(a,b){return b.y-a.y;})[0]; tapLane(i,low?low.y+100:0); } }); });
function end(msg){ state='over'; K.sfx('hit'); K.shake(8,0.3); var b=K.best('tp2',score); setTimeout(function(){ K.menu({big:'🎹',title:msg,text:'Teclas: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },700); }
function step(dt){ if(!started) return; sp=Math.min(1100,300+score*6); rows.forEach(function(r){ r.y+=sp*dt; }); var miss=rows.find(function(r){ return !r.hit&&r.y>800; }); if(miss){ fail={l:miss.lane,y:700}; return end('¡Se te escapó una!'); }
  rows=rows.filter(function(r){ return r.y<820; }); while(rows.length<6){ var top=Math.min.apply(null,rows.map(function(r){return r.y;})); rows.push({y:top-200,lane:K.ri(0,3),hit:false}); } }
function draw(dt){ K.base(); ctx.fillStyle='#fdf6ff'; ctx.fillRect(0,0,480,800); for(var i=1;i<4;i++){ ctx.fillStyle='#e0d0f0'; ctx.fillRect(i*120-1,0,2,800); }
  ctx.save(); K.applyShake(ctx,dt); if(rows) rows.forEach(function(r){ var g=ctx.createLinearGradient(0,r.y,0,r.y+200); if(r.hit){ g.addColorStop(0,'rgba(178,75,255,.25)'); g.addColorStop(1,'rgba(34,228,255,.25)'); } else { g.addColorStop(0,'#2a0b55'); g.addColorStop(1,'#7b2ff7'); } ctx.fillStyle=g; K.rr(ctx,r.lane*120+3,r.y+3,114,194,10); ctx.fill(); if(r.start&&!started) K.text(ctx,'EMPIEZA',r.lane*120+60,r.y+100,22,'#fff'); });
  if(fail){ ctx.fillStyle='rgba(255,61,110,'+(0.5+0.5*Math.sin(t*20))+')'; ctx.fillRect(fail.l*120,Math.max(0,fail.y-100),120,200); } ctx.restore();
  K.text(ctx,String(score||0),240,60,56,'#ff3d6e'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
reset(); state='menu';
K.menu({big:'🎹',title:'Teclas de Piano',text:'Toca solo las teclas moradas, de abajo arriba, sin dejar escapar ninguna ni tocar el blanco. Cada tecla toca una nota de la melodía y la velocidad no para de subir.',onPlay:reset,hint:'Toca las teclas · en el teclado: D F J K o 1 2 3 4'});
window.__g={get score(){return score;},get state(){return state;},tapLane:tapLane,get rows(){return rows;}};
})();
