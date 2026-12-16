// Corta Frutas — corta la fruta con el dedo, evita las bombas. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var F=[{e:'🍉',c:'#ff3d6e',r:42},{e:'🍊',c:'#ff9a2e',r:32},{e:'🍋',c:'#ffd23f',r:30},{e:'🍎',c:'#ff3d3d',r:30},{e:'🍐',c:'#b8e04a',r:30},{e:'🥝',c:'#7bd36a',r:26},{e:'🍍',c:'#ffd23f',r:38},{e:'🍓',c:'#ff3d6e',r:24}];
var items,halves,trail=[],score,lives,combo,comboT,state='menu',t=0,waveT,splats=[],down=false;
function reset(){ items=[]; halves=[]; splats=[]; score=0; lives=3; combo=0; waveT=0.8; state='play'; }
function launch(){ var n=K.ri(1,Math.min(5,1+Math.floor(score/40))); for(var i=0;i<n;i++){ var bomb=Math.random()<Math.min(0.2,0.05+score/1500),f=F[K.ri(0,F.length-1)],x=K.rnd(150,810);
    items.push({x:x,y:640,vx:(480-x)*K.rnd(0.3,0.7),vy:-K.rnd(650,820),r:bomb?30:f.r,f:bomb?null:f,bomb:bomb,rot:0,vr:K.rnd(-3,3),cut:false}); } K.noise(0.15,0.06,400,null,'lowpass'); }
function cut(a,b){ items.forEach(function(it){ if(it.cut) return; var dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy||1,u=K.clamp(((it.x-a.x)*dx+(it.y-a.y)*dy)/l,0,1),px=a.x+dx*u,py=a.y+dy*u; if(Math.hypot(it.x-px,it.y-py)<it.r){ it.cut=true;
      if(it.bomb){ K.sfx('boom'); K.shake(20,0.6); lives=0; flash=1; end(); return; } score++; combo++; comboT=0.3; var ang=Math.atan2(dy,dx); K.tone(700+Math.random()*300,0.06,'sawtooth',0.06,300);
      [-1,1].forEach(function(s){ halves.push({x:it.x,y:it.y,vx:it.vx*0.5+Math.cos(ang+s*Math.PI/2)*120,vy:it.vy*0.3+Math.sin(ang+s*Math.PI/2)*120,f:it.f,side:s,ang:ang,rot:0,vr:s*4}); }); splats.push({x:it.x,y:it.y,c:it.f.c,l:2.5,r:it.r*1.4}); K.burst(it.x,it.y,14,it.f.c,260,0.5,6); } }); }
var flash=0;
function end(){ if(state!=='play') return; state='over'; var b=K.best('cf',score); setTimeout(function(){ K.menu({big:'🍉',title:lives<=0&&flash>0?'¡Bomba!':'¡Fin!',text:'Frutas cortadas: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Cortar otra vez',onPlay:reset}); },900); }
var last=null; cv.addEventListener('pointerdown',function(e){ down=true; last=K.pos(e); trail=[last]; }); window.addEventListener('pointerup',function(){ down=false; last=null; });
cv.addEventListener('pointermove',function(e){ var p=K.pos(e); if(!K.isTouch&&!down){ down=false; } if((down||e.pointerType==='mouse'&&e.buttons)&&last){ if(state==='play'&&K.playing) cut(last,p); trail.push(p); if(trail.length>10) trail.shift(); last=p; } });
function step(dt){ waveT-=dt; if(waveT<=0){ launch(); waveT=K.rnd(1,1.8)-Math.min(0.6,score/200); }
  items.forEach(function(it){ it.vy+=700*dt; it.x+=it.vx*dt; it.y+=it.vy*dt; it.rot+=it.vr*dt; if(!it.cut&&it.vy>0&&it.y>660){ it.cut=true; if(!it.bomb){ lives--; combo=0; K.tone(150,0.2,'square',0.1); if(lives<=0) end(); } } }); items=items.filter(function(it){ return !it.cut||false; });
  if(comboT>0){ comboT-=dt; if(comboT<=0){ if(combo>=3){ score+=combo; pop='¡Combo x'+combo+'! +'+combo; popT=1.2; K.sfx('coin'); } combo=0; } } }
var pop='',popT=0;
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,600); g.addColorStop(0,'#6a3a1a'); g.addColorStop(1,'#3a1f0a'); ctx.fillStyle=g; ctx.fillRect(0,0,960,600); ctx.strokeStyle='rgba(0,0,0,.25)'; ctx.lineWidth=3; for(var x=0;x<960;x+=120){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+(x%240?10:-10),600); ctx.stroke(); }
  splats.forEach(function(s){ ctx.globalAlpha=Math.min(0.6,s.l/2); ctx.fillStyle=s.c; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7); ctx.fill(); s.l-=dt; }); ctx.globalAlpha=1; splats=splats.filter(function(s){ return s.l>0; });
  ctx.save(); K.applyShake(ctx,dt); if(items) items.forEach(function(it){ ctx.save(); ctx.translate(it.x,it.y); ctx.rotate(it.rot); if(it.bomb){ ctx.fillStyle='#1a1a2a'; ctx.beginPath(); ctx.arc(0,0,30,0,7); ctx.fill(); ctx.strokeStyle='#ff3d3d'; ctx.lineWidth=3; ctx.stroke(); K.text(ctx,'💣',0,2,40,'#fff','center','system-ui'); } else K.text(ctx,it.f.e,0,2,it.r*2,'#fff','center','system-ui'); ctx.restore(); });
  if(halves){ halves.forEach(function(h){ h.vy+=700*dt; h.x+=h.vx*dt; h.y+=h.vy*dt; h.rot+=h.vr*dt; ctx.save(); ctx.translate(h.x,h.y); ctx.rotate(h.rot); ctx.beginPath(); ctx.rect(h.side>0?0:-60,-60,60,120); ctx.clip(); K.text(ctx,h.f.e,0,2,h.f.r*2,'#fff','center','system-ui'); ctx.restore(); }); halves=halves.filter(function(h){ return h.y<700; }); }
  K.drawParts(ctx); ctx.restore();
  if(trail.length>1){ ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineCap='round'; for(var i=1;i<trail.length;i++){ ctx.lineWidth=i*1.4; ctx.beginPath(); ctx.moveTo(trail[i-1].x,trail[i-1].y); ctx.lineTo(trail[i].x,trail[i].y); ctx.stroke(); } if(!down) trail.shift(); }
  if(flash>0){ ctx.fillStyle='rgba(255,255,255,'+flash+')'; ctx.fillRect(0,0,960,600); flash-=dt; }
  K.text(ctx,'🍉 '+(score||0),24,36,32,'#ffd23f','left'); K.text(ctx,'✖'.repeat(3-Math.max(0,lives||0))+'·'.repeat(Math.max(0,lives||0)),936,36,30,'#ff3d6e','right'); if(popT>0){ ctx.globalAlpha=Math.min(1,popT); K.text(ctx,pop,480,200,40,'#ffd23f'); ctx.globalAlpha=1; popT-=dt; } }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,500); draw(dt); });
lives=3;score=0;
K.menu({big:'🍉',title:'Corta Frutas',text:'Desliza el dedo o arrastra el ratón para cortar la fruta que salta. No dejes caer 3 frutas y no toques las bombas. Corta 3 o más de un tajo para hacer combo.',onPlay:reset,hint:'Desliza / arrastra con el botón pulsado'});
window.__g={get score(){return score;},get state(){return state;},cut:cut,get items(){return items;}};
})();
