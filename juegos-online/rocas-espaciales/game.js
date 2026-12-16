// Rocas Espaciales — dispara y parte asteroides. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var S,rocks,shots,ufo,ushots,score,lives,level,state='menu',t=0,inv,stars=[],ai=false,cool=0,nextLife;
for(var i=0;i<120;i++) stars.push([Math.random()*960,Math.random()*600,Math.random()*1.8]);
function rock(x,y,sz){ var n=10+sz*2,pts=[]; for(var i=0;i<n;i++) pts.push(0.72+Math.random()*0.32); var a=Math.random()*7,v=K.rnd(30,70)*(4-sz)*0.7+level*6; return {x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:[0,16,32,54][sz],sz:sz,pts:pts,rot:0,vr:K.rnd(-1,1),hue:K.ri(0,359)}; }
function reset(){ score=0; lives=3; level=0; nextLife=10000; S={x:480,y:300,a:-Math.PI/2,vx:0,vy:0,th:false}; shots=[]; ushots=[]; ufo=null; inv=2; state='play'; nextLevel(); }
function nextLevel(){ level++; rocks=[]; for(var i=0;i<3+level;i++){ var x,y; do{ x=Math.random()*960; y=Math.random()*600; } while(Math.hypot(x-S.x,y-S.y)<220); rocks.push(rock(x,y,3)); } msg('Sector '+level); }
var M=null; function msg(s){ M={s:s,l:1.8}; }
function wrap(o){ if(o.x<-60) o.x+=1080; if(o.x>1020) o.x-=1080; if(o.y<-60) o.y+=720; if(o.y>660) o.y-=720; }
function fire(){ if(cool>0||state!=='play') return; cool=0.16; shots.push({x:S.x+Math.cos(S.a)*18,y:S.y+Math.sin(S.a)*18,vx:S.vx+Math.cos(S.a)*640,vy:S.vy+Math.sin(S.a)*640,l:0.9}); K.sfx('shoot'); }
function hyper(){ if(state!=='play') return; S.x=Math.random()*960; S.y=Math.random()*600; S.vx=S.vy=0; inv=1; K.sfx('power'); K.burst(S.x,S.y,24,'#b24bff',200,0.5,5); }
K.on('KeyH',hyper); K.on('ShiftLeft',hyper);
K.pad([{l:'⟲',k:'ArrowLeft'},{l:'⟳',k:'ArrowRight'},{l:'🔥',k:'ArrowUp',pos:'r'},{l:'✦',k:'Space'}]);
function split(r,i){ rocks.splice(i,1); score+=[0,100,50,20][r.sz]; K.noise(0.25,0.25,r.sz*300,null,'lowpass'); K.burst(r.x,r.y,8+r.sz*6,'hsl('+r.hue+',90%,65%)',220,0.7,4+r.sz); if(r.sz>1) for(var k=0;k<2;k++){ var n=rock(r.x,r.y,r.sz-1); n.hue=r.hue; rocks.push(n); } if(score>=nextLife){ lives++; nextLife+=10000; K.sfx('win'); msg('+1 vida'); } }
function die(){ if(inv>0) return; lives--; K.sfx('boom'); K.shake(14,0.5); K.burst(S.x,S.y,50,'#22e4ff',300,1,5); inv=2.5; S.x=480; S.y=300; S.vx=S.vy=0;
  if(lives<=0){ state='over'; var b=K.best('re',score); setTimeout(function(){ K.menu({big:'☄️',title:'Fin de la misión',text:'Puntos: <b>'+score+'</b> · Sector '+level+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Nueva misión',onPlay:reset}); },900); } }
function step(dt){ var L=K.down('ArrowLeft','KeyA'),Rt=K.down('ArrowRight','KeyD'),U=K.down('ArrowUp','KeyW'),F=K.down('Space');
  if(ai){ var tg=null,bd=1e9; rocks.forEach(function(r){ var d=Math.hypot(r.x-S.x,r.y-S.y); if(d<bd){ bd=d; tg=r; } }); if(tg){ var da=Math.atan2(tg.y-S.y,tg.x-S.x)-S.a; while(da>Math.PI) da-=2*Math.PI; while(da<-Math.PI) da+=2*Math.PI; L=da<-0.08; Rt=da>0.08; F=Math.abs(da)<0.25; U=bd>260&&Math.random()<0.3; } }
  if(L) S.a-=4.2*dt; if(Rt) S.a+=4.2*dt; S.th=U; if(U){ S.vx+=Math.cos(S.a)*360*dt; S.vy+=Math.sin(S.a)*360*dt; if(Math.random()<0.6) K.parts.push({x:S.x-Math.cos(S.a)*14,y:S.y-Math.sin(S.a)*14,vx:-Math.cos(S.a)*200+K.rnd(-40,40),vy:-Math.sin(S.a)*200+K.rnd(-40,40),l:0.35,m:0.35,c:Math.random()<0.5?'#ffd23f':'#ff6b2e',s:4}); }
  if(F) fire(); cool-=dt; S.vx*=Math.pow(0.6,dt); S.vy*=Math.pow(0.6,dt); var sp=Math.hypot(S.vx,S.vy); if(sp>420){ S.vx*=420/sp; S.vy*=420/sp; } S.x+=S.vx*dt; S.y+=S.vy*dt; wrap(S); if(inv>0) inv-=dt;
  rocks.forEach(function(r){ r.x+=r.vx*dt; r.y+=r.vy*dt; r.rot+=r.vr*dt; wrap(r); if(Math.hypot(r.x-S.x,r.y-S.y)<r.r*0.85+10) die(); });
  for(var i=shots.length-1;i>=0;i--){ var s=shots[i]; s.x+=s.vx*dt; s.y+=s.vy*dt; s.l-=dt; wrap(s); if(s.l<=0){ shots.splice(i,1); continue; } for(var j=rocks.length-1;j>=0;j--){ var r=rocks[j]; if(Math.hypot(r.x-s.x,r.y-s.y)<r.r*0.9){ split(r,j); shots.splice(i,1); break; } }
    if(ufo&&shots[i]===s&&Math.hypot(ufo.x-s.x,ufo.y-s.y)<24){ score+=ufo.big?200:1000; K.sfx('boom'); K.burst(ufo.x,ufo.y,40,'#3dff8b',300,0.8,6); ufo=null; shots.splice(i,1); } }
  if(!ufo&&Math.random()<dt*0.04*Math.min(3,level)) ufo={x:-30,y:K.rnd(80,520),vx:K.rnd(90,140),big:Math.random()<0.6,cd:1}; if(Math.random()<0.5&&ufo&&ufo.x>1000) ufo.x=-30;
  if(ufo){ ufo.x+=ufo.vx*dt; ufo.y+=Math.sin(t*2)*60*dt; ufo.cd-=dt; if(ufo.cd<=0){ ufo.cd=ufo.big?1.4:0.9; var a=ufo.big?Math.random()*7:Math.atan2(S.y-ufo.y,S.x-ufo.x)+K.rnd(-0.2,0.2); ushots.push({x:ufo.x,y:ufo.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:2}); K.tone(300,0.08,'sawtooth',0.05,150); } if(ufo.x>1000) ufo=null; }
  for(var u=ushots.length-1;u>=0;u--){ var q=ushots[u]; q.x+=q.vx*dt; q.y+=q.vy*dt; q.l-=dt; if(q.l<=0){ ushots.splice(u,1); continue; } if(Math.hypot(q.x-S.x,q.y-S.y)<14){ ushots.splice(u,1); die(); } }
  if(!rocks.length) nextLevel(); }
function draw(dt){ K.base(); var g=ctx.createRadialGradient(480,300,50,480,300,600); g.addColorStop(0,'#1b0a4a'); g.addColorStop(1,'#03010f'); ctx.fillStyle=g; ctx.fillRect(0,0,960,600);
  ctx.fillStyle='rgba(241,7,163,.1)'; ctx.beginPath(); ctx.arc(200,150,160,0,7); ctx.fill(); ctx.fillStyle='rgba(34,228,255,.07)'; ctx.beginPath(); ctx.arc(780,460,200,0,7); ctx.fill();
  stars.forEach(function(s){ ctx.fillStyle='rgba(255,255,255,'+(0.3+0.5*Math.abs(Math.sin(t+s[0])))+')'; ctx.fillRect(s[0],s[1],s[2],s[2]); });
  ctx.save(); K.applyShake(ctx,dt);
  if(rocks) rocks.forEach(function(r){ ctx.save(); ctx.translate(r.x,r.y); ctx.rotate(r.rot); ctx.beginPath(); r.pts.forEach(function(p,i){ var a=i/r.pts.length*Math.PI*2; ctx.lineTo(Math.cos(a)*r.r*p,Math.sin(a)*r.r*p); }); ctx.closePath();
    var gg=ctx.createLinearGradient(-r.r,-r.r,r.r,r.r); gg.addColorStop(0,'hsl('+r.hue+',60%,55%)'); gg.addColorStop(1,'hsl('+r.hue+',50%,22%)'); ctx.fillStyle=gg; ctx.fill(); ctx.strokeStyle='hsl('+r.hue+',95%,70%)'; ctx.lineWidth=2.5; ctx.shadowColor=ctx.strokeStyle; ctx.shadowBlur=12; ctx.stroke(); ctx.shadowBlur=0;
    ctx.fillStyle='rgba(0,0,0,.25)'; ctx.beginPath(); ctx.arc(r.r*0.25,-r.r*0.2,r.r*0.2,0,7); ctx.arc(-r.r*0.3,r.r*0.3,r.r*0.14,0,7); ctx.fill(); ctx.restore(); });
  if(shots){ ctx.fillStyle='#ffd23f'; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=10; shots.forEach(function(s){ ctx.beginPath(); ctx.arc(s.x,s.y,3,0,7); ctx.fill(); }); ctx.shadowBlur=0; }
  if(ushots){ ctx.fillStyle='#3dff8b'; ushots.forEach(function(s){ ctx.beginPath(); ctx.arc(s.x,s.y,4,0,7); ctx.fill(); }); }
  if(ufo){ ctx.save(); ctx.translate(ufo.x,ufo.y); var sc=ufo.big?1:0.65; ctx.scale(sc,sc); ctx.fillStyle='#3dff8b'; ctx.shadowColor='#3dff8b'; ctx.shadowBlur=16; ctx.beginPath(); ctx.ellipse(0,0,30,10,0,0,7); ctx.fill(); ctx.fillStyle='rgba(180,255,220,.8)'; ctx.beginPath(); ctx.ellipse(0,-7,13,10,0,Math.PI,0); ctx.fill(); ctx.shadowBlur=0; ctx.restore(); }
  if(S&&state!=='over'&&(inv<=0||Math.floor(t*10)%2)){ ctx.save(); ctx.translate(S.x,S.y); ctx.rotate(S.a); ctx.fillStyle='#22e4ff'; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=18; ctx.beginPath(); ctx.moveTo(20,0); ctx.lineTo(-14,-13); ctx.lineTo(-8,0); ctx.lineTo(-14,13); ctx.closePath(); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(4,0,5,3,0,0,7); ctx.fill(); ctx.restore(); }
  K.drawParts(ctx); ctx.restore();
  K.text(ctx,String(score||0),20,28,28,'#fff','left'); K.text(ctx,'🚀'.repeat(Math.max(0,Math.min(6,lives||0))),940,28,20,'#fff','right','system-ui'); K.text(ctx,'Sector '+(level||1),480,28,20,'#b24bff');
  if(M&&M.l>0){ ctx.globalAlpha=Math.min(1,M.l); K.text(ctx,M.s,480,230,52,'#ffd23f'); ctx.globalAlpha=1; M.l-=dt; } }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)) step(dt); K.stepParts(dt,0); draw(dt); });
level=1; S={x:480,y:300,a:-Math.PI/2,vx:0,vy:0}; rocks=[]; for(var q=0;q<6;q++) rocks.push(rock(Math.random()*960,Math.random()*600,K.ri(1,3))); shots=[]; ushots=[]; score=0; lives=3;
K.menu({big:'☄️',title:'Rocas Espaciales',text:'Pilota tu nave en el campo de asteroides: dispara para partirlos en trozos más pequeños y cuidado con los platillos verdes. +1 vida cada 10.000 puntos.',onPlay:reset,hint:'← → girar · ↑ propulsar · Espacio disparar · H hiperespacio'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get score(){return score;},get state(){return state;},get rocks(){return rocks.length;}};
})();
