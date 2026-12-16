// Salto al Cielo — salta de plataforma en plataforma hacia arriba. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,480,800);
var P,pl,mons,cam,maxH,state='menu',t=0,tx=null;
function reset(){ P={x:240,y:700,vx:0,vy:-900,face:1}; pl=[]; mons=[]; cam=0; maxH=0; for(var y=760;y>-400;y-=70) addP(y); pl[0].x=200; pl[0].k='n'; state='play'; }
function addP(y){ var h=-y,r=Math.random(),k=h>1500&&r<0.18?'move':h>3000&&r<0.3?'break':'n'; var p={x:K.rnd(10,400),y:y,w:70,k:k,v:K.rnd(60,120)*(Math.random()<0.5?-1:1),spring:Math.random()<0.08,gone:false}; pl.push(p); if(h>2500&&Math.random()<0.05) mons.push({x:K.rnd(40,440),y:y-60,ph:Math.random()*6}); }
cv.addEventListener('pointerdown',function(e){ tx=K.pos(e).x; }); cv.addEventListener('pointermove',function(e){ if(e.buttons||e.pointerType==='touch') tx=K.pos(e).x; }); window.addEventListener('pointerup',function(){ tx=null; });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function step(dt){ var ax=(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0); if(tx!=null) ax=K.clamp((tx-P.x)/60,-1,1); P.vx+=(ax*520-P.vx)*Math.min(1,dt*8); if(ax) P.face=ax>0?1:-1;
  P.x+=P.vx*dt; if(P.x<-20) P.x=500; if(P.x>500) P.x=-20; P.vy+=1500*dt; var oy=P.y; P.y+=P.vy*dt;
  if(P.vy>0) pl.forEach(function(p){ if(p.gone) return; if(P.x+16>p.x&&P.x-16<p.x+p.w&&oy<=p.y&&P.y>=p.y){ if(p.k==='break'){ p.gone=true; K.noise(0.1,0.15,800,null,'lowpass'); return; } P.y=p.y; P.vy=p.spring&&Math.abs(P.x-(p.x+p.w/2))<20?-1500:-860; K.tone(p.spring?300:440,0.1,'triangle',0.1,p.spring?1000:660); } });
  pl.forEach(function(p){ if(p.k==='move'){ p.x+=p.v*dt; if(p.x<0||p.x>480-p.w) p.v=-p.v; } });
  mons.forEach(function(m){ m.x+=Math.sin(t*2+m.ph)*60*dt; if(Math.abs(m.x-P.x)<30&&Math.abs(m.y-P.y+20)<30){ if(P.vy>0&&P.y<m.y){ m.dead=true; P.vy=-900; K.sfx('pop'); } else die(); } }); mons=mons.filter(function(m){ return !m.dead&&m.y<cam+900; });
  if(P.y-cam<350) cam=P.y-350; maxH=Math.max(maxH,Math.floor((700-P.y)/10)); pl=pl.filter(function(p){ return p.y<cam+850; }); var top=Math.min.apply(null,pl.map(function(p){return p.y;})); while(top>cam-200){ top-=K.rnd(60,70+Math.min(60,maxH/40)); addP(top); }
  if(P.y>cam+850) die(); }
function die(){ if(state!=='play') return; state='over'; K.sfx('lose'); var b=K.best('sc',maxH); setTimeout(function(){ K.menu({big:'☁️',title:'¡Has caído!',text:'Altura: <b>'+maxH+' m</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' m'),btn:'↻ Saltar otra vez',onPlay:reset}); },400); }
function draw(dt){ K.base(); var h=Math.min(1,maxH/3000||0),g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,h>0.5?'#1b0a4a':'#5fc8ff'); g.addColorStop(1,h>0.5?'#5a2a8a':'#d8f4ff'); ctx.fillStyle=g; ctx.fillRect(0,0,480,800);
  ctx.strokeStyle='rgba(0,80,160,.08)'; for(var y=(-cam)%30;y<800;y+=30){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(480,y); ctx.stroke(); }
  if(!pl) return; pl.forEach(function(p){ if(p.gone) return; var y=p.y-cam; ctx.fillStyle=p.k==='move'?'#22a4ff':p.k==='break'?'#c98a4a':'#3dbb5a'; K.rr(ctx,p.x,y,p.w,14,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.4)'; ctx.fillRect(p.x+6,y+2,p.w-12,3); if(p.k==='break'){ ctx.strokeStyle='#6a3a1a'; ctx.beginPath(); ctx.moveTo(p.x+30,y); ctx.lineTo(p.x+36,y+14); ctx.stroke(); }
    if(p.spring){ ctx.fillStyle='#ff3d6e'; ctx.fillRect(p.x+p.w/2-10,y-10,20,10); } });
  mons.forEach(function(m){ var y=m.y-cam; ctx.fillStyle='#b24bff'; ctx.beginPath(); ctx.arc(m.x,y,22,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(m.x-8,y-4,6,0,7); ctx.arc(m.x+8,y-4,6,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(m.x-8,y-3,3,0,7); ctx.arc(m.x+8,y-3,3,0,7); ctx.fill(); });
  if(P){ var x=P.x,y=P.y-cam; ctx.save(); ctx.translate(x,y); ctx.scale(P.face,1); ctx.fillStyle='#ffd23f'; K.rr(ctx,-16,-40,32,36,12); ctx.fill(); ctx.fillStyle='#3dbb5a'; ctx.fillRect(-16,-14,32,8); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(6,-28,6,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(8,-28,3,0,7); ctx.fill(); ctx.fillStyle='#ff9a2e'; ctx.fillRect(14,-24,12,6); ctx.fillStyle='#14052b'; ctx.fillRect(-12,-4,8,6); ctx.fillRect(4,-4,8,6); ctx.restore(); }
  K.text(ctx,(maxH||0)+' m',20,34,28,'#fff','left'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); draw(dt); });
K.menu({big:'🦘',title:'Salto al Cielo',text:'Rebota de plataforma en plataforma y sube todo lo que puedas. Las azules se mueven, las marrones se rompen, los muelles rojos te lanzan. Salta sobre los monstruos.',onPlay:reset,hint:'← → o arrastra el dedo · sales por un lado y entras por el otro'});
window.__g={get h(){return maxH;},get state(){return state;}};
})();
