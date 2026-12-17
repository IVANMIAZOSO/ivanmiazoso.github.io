// Galaxia Láser — matamarcianos vertical. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,760);
var P,bul,eb,en,pw,stars=[],wave,score,lives,state='menu',t=0,waveT,boss,ai=false,fireT=0,inv=0,bombs,flash=0,msg=null;
for(var i=0;i<90;i++) stars.push({x:Math.random()*540,y:Math.random()*760,z:Math.random()*3+0.5});
function reset(){ P={x:270,y:660,lv:1,shield:0}; bul=[]; eb=[]; en=[]; pw=[]; wave=0; score=0; lives=3; bombs=2; boss=null; state='play'; nextWave(); }
function nextWave(){ wave++; waveT=0; msg={txt:wave%5===0?'⚠ JEFE ⚠':'Oleada '+wave,l:2};
  if(wave%5===0){ boss={x:270,y:-120,hp:120+wave*40,max:120+wave*40,t:0,ph:0}; K.sfx('power'); return; }
  var n=8+Math.min(wave*2,16),kind; for(var i=0;i<n;i++){ kind=i%5===4&&wave>1?'bomber':(i%7===6&&wave>2?'diver':'drone');
    en.push({k:kind,hp:kind==='bomber'?4+wave:1+Math.floor(wave/3),x:0,y:0,t:-i*0.28,path:i%2,col:i%3,row:Math.floor(i/6),slot:i,fx:60+(i%6)*84,fy:90+Math.floor(i/6)*60,dive:0,cool:K.rnd(1,4)}); } }
var tx=null,ty=null; function pp(e){ var p=K.pos(e); tx=p.x; ty=p.y-60; ai=false; }
cv.addEventListener('pointerdown',pp); cv.addEventListener('pointermove',function(e){ if(e.buttons||e.pointerType==='touch') pp(e); else { var p=K.pos(e); tx=p.x; ty=p.y; ai=false; } });
K.on('KeyB',function(){ bomb(); }); K.pad([{l:'💣',k:'KeyB',pos:'r'}]);
function bomb(){ if(state!=='play'||bombs<=0) return; bombs--; flash=1; K.sfx('boom'); K.shake(16,0.5); eb=[]; en.forEach(function(e){ e.hp-=6; }); if(boss) boss.hp-=40; }
function fire(){ var l=P.lv; K.tone(1200,0.04,'square',0.025,700); var sp=-900; bul.push({x:P.x,y:P.y-26,vx:0,vy:sp});
  if(l>=2){ bul.push({x:P.x-14,y:P.y-14,vx:0,vy:sp},{x:P.x+14,y:P.y-14,vx:0,vy:sp}); } if(l>=3){ bul.push({x:P.x-18,y:P.y-10,vx:-160,vy:sp},{x:P.x+18,y:P.y-10,vx:160,vy:sp}); } if(l>=4){ bul.push({x:P.x-24,y:P.y,vx:-320,vy:sp*0.9},{x:P.x+24,y:P.y,vx:320,vy:sp*0.9}); } }
function hurt(){ if(inv>0) return; if(P.shield>0){ P.shield=0; inv=1; K.sfx('hit'); return; } lives--; inv=2.2; P.lv=Math.max(1,P.lv-1); K.sfx('boom'); K.shake(14,0.5); K.burst(P.x,P.y,40,'#22e4ff',320,0.9,6); eb=[];
  if(lives<=0){ state='over'; var b=K.best('gl',score); setTimeout(function(){ K.menu({big:'🚀',title:'Nave destruida',text:'Puntos: <b>'+score+'</b> · Oleada '+wave+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Despegar otra vez',onPlay:reset}); },900); } }
function kill(e){ score+=e.k==='bomber'?150:e.k==='diver'?80:50; K.burst(e.x,e.y,18,e.k==='bomber'?'#ff9a2e':e.k==='diver'?'#3dff8b':'#f107a3',260,0.6,5); K.noise(0.15,0.15,1500,null,'bandpass'); if(Math.random()<(e.k==='bomber'?0.5:0.07)) pw.push({x:e.x,y:e.y,k:Math.random()<0.6?'P':Math.random()<0.5?'S':'B'}); }
function step(dt){ var sp=430*dt; if(K.down('ArrowLeft','KeyA')){P.x-=sp;tx=null;ai=false;} if(K.down('ArrowRight','KeyD')){P.x+=sp;tx=null;ai=false;} if(K.down('ArrowUp','KeyW')){P.y-=sp;ty=null;ai=false;} if(K.down('ArrowDown','KeyS')){P.y+=sp;ty=null;ai=false;}
  if(ai){ var tgt=boss||en.find(function(e){return e.t>0;}); tx=tgt?tgt.x+Math.sin(t*1.5)*30:270+Math.sin(t)*120; ty=640; var nb=eb.find(function(b){ return Math.abs(b.x-P.x)<30&&b.y<P.y&&b.y>P.y-160; }); if(nb) tx=P.x+(nb.x<P.x?60:-60); }
  if(tx!=null) P.x+=(tx-P.x)*Math.min(1,dt*12); if(ty!=null) P.y+=(ty-P.y)*Math.min(1,dt*12); P.x=K.clamp(P.x,20,520); P.y=K.clamp(P.y,300,730);
  fireT-=dt; if(fireT<=0){ fireT=0.11; fire(); } if(inv>0) inv-=dt; if(P.shield>0) P.shield-=dt;
  for(var i=bul.length-1;i>=0;i--){ var b=bul[i]; b.x+=b.vx*dt; b.y+=b.vy*dt; if(b.y<-20) { bul.splice(i,1); continue; }
    for(var j=0;j<en.length;j++){ var e=en[j]; if(e.t>0&&Math.abs(b.x-e.x)<20&&Math.abs(b.y-e.y)<18){ e.hp--; e.hit=0.08; bul.splice(i,1); break; } }
    if(boss&&bul[i]===b&&Math.abs(b.x-boss.x)<90&&Math.abs(b.y-boss.y)<50){ boss.hp--; boss.hit=0.06; bul.splice(i,1); } }
  waveT+=dt; for(var k=en.length-1;k>=0;k--){ var e=en[k]; e.t+=dt; if(e.hp<=0){ kill(e); en.splice(k,1); continue; } if(e.t<0) continue;
    if(e.t<1.6){ var u=e.t/1.6,sx=e.path?600:-60; e.x=sx+(e.fx-sx)*u+Math.sin(u*Math.PI)*(e.path?-160:160); e.y=-40+(e.fy+40)*u-Math.sin(u*Math.PI)*-120; }
    else if(e.dive){ e.dive+=dt; e.y+=280*dt; e.x+=(P.x-e.x)*dt*1.2; if(e.y>800){ e.dive=0; e.y=-40; e.t=1.6-0.001; e.t=1.61; e.y=e.fy; } }
    else { e.x=e.fx+Math.sin(t*1.3+e.row)*40; e.y=e.fy+Math.sin(t*2+e.slot)*6; e.cool-=dt; if(e.cool<=0){ e.cool=K.rnd(2.2,5)/(1+wave*0.08);
        if(e.k==='diver'&&Math.random()<0.5){ e.dive=0.01; } else if(e.k==='bomber'){ for(var a=-2;a<=2;a++) eb.push({x:e.x,y:e.y+14,vx:a*70,vy:220}); } else { var an=Math.atan2(P.y-e.y,P.x-e.x); eb.push({x:e.x,y:e.y+10,vx:Math.cos(an)*230,vy:Math.sin(an)*230}); } } }
    if(Math.abs(e.x-P.x)<24&&Math.abs(e.y-P.y)<24){ e.hp=0; hurt(); } }
  if(boss){ boss.t+=dt; if(boss.y<130) boss.y+=60*dt; else { boss.x=270+Math.sin(boss.t*0.7)*150; boss.ph+=dt; if(boss.ph>0.12){ boss.ph=0; var m=Math.floor(boss.t/4)%3; if(m===0){ var ang=boss.t*3; for(var q=0;q<3;q++){ var aa=ang+q*2.09; eb.push({x:boss.x,y:boss.y+30,vx:Math.cos(aa)*170,vy:Math.sin(aa)*170+60}); } } else if(m===1&&Math.random()<0.35){ var an2=Math.atan2(P.y-boss.y,P.x-boss.x); for(var w=-1;w<=1;w++) eb.push({x:boss.x,y:boss.y+40,vx:Math.cos(an2+w*0.2)*300,vy:Math.sin(an2+w*0.2)*300}); } else if(m===2&&Math.random()<0.3){ eb.push({x:boss.x-70,y:boss.y+30,vx:0,vy:320},{x:boss.x+70,y:boss.y+30,vx:0,vy:320}); } } }
    if(boss.hp<=0){ score+=2000+wave*200; K.sfx('win'); K.shake(20,0.8); for(var z=0;z<6;z++) K.burst(boss.x+K.rnd(-70,70),boss.y+K.rnd(-30,30),30,['#ffd23f','#ff3d6e','#22e4ff'][z%3],400,1.1,7); pw.push({x:boss.x,y:boss.y,k:'P'},{x:boss.x+40,y:boss.y,k:'B'}); boss=null; } }
  for(var m2=eb.length-1;m2>=0;m2--){ var q2=eb[m2]; q2.x+=q2.vx*dt; q2.y+=q2.vy*dt; if(q2.y>780||q2.y<-30||q2.x<-30||q2.x>570){ eb.splice(m2,1); continue; } if(Math.abs(q2.x-P.x)<9&&Math.abs(q2.y-P.y)<12){ eb.splice(m2,1); hurt(); break; } }
  for(var n=pw.length-1;n>=0;n--){ var p=pw[n]; p.y+=120*dt; if(Math.abs(p.x-P.x)<28&&Math.abs(p.y-P.y)<28){ K.sfx('power'); if(p.k==='P') P.lv=Math.min(4,P.lv+1); if(p.k==='S') P.shield=10; if(p.k==='B') bombs=Math.min(5,bombs+1); score+=100; pw.splice(n,1); } else if(p.y>780) pw.splice(n,1); }
  if(!en.length&&!boss&&waveT>1) nextWave(); }
function ship(x,y,s,c1,c2){ ctx.save(); ctx.translate(x,y); ctx.scale(s,s); var g=ctx.createLinearGradient(0,-28,0,22); g.addColorStop(0,'#fff'); g.addColorStop(0.4,c1); g.addColorStop(1,c2); ctx.fillStyle=g;
  ctx.beginPath(); ctx.moveTo(0,-28); ctx.lineTo(9,-6); ctx.lineTo(26,10); ctx.lineTo(24,18); ctx.lineTo(8,12); ctx.lineTo(0,18); ctx.lineTo(-8,12); ctx.lineTo(-24,18); ctx.lineTo(-26,10); ctx.lineTo(-9,-6); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.ellipse(0,-6,4,8,0,0,7); ctx.fill(); ctx.fillStyle='#ffd23f'; ctx.globalAlpha=0.6+Math.random()*0.4; ctx.beginPath(); ctx.moveTo(-6,16); ctx.lineTo(0,30+Math.random()*12); ctx.lineTo(6,16); ctx.fill(); ctx.restore(); }
function alien(e){ ctx.save(); ctx.translate(e.x,e.y); var c=e.hit>0?'#fff':e.k==='bomber'?'#ff9a2e':e.k==='diver'?'#3dff8b':'#f107a3'; if(e.hit>0) e.hit-=1/60; ctx.fillStyle=c; ctx.shadowColor=c; ctx.shadowBlur=12;
  if(e.k==='bomber'){ K.rr(ctx,-22,-14,44,26,10); ctx.fill(); ctx.fillRect(-28,0,10,10); ctx.fillRect(18,0,10,10); }
  else if(e.k==='diver'){ ctx.beginPath(); ctx.moveTo(0,16); ctx.lineTo(18,-12); ctx.lineTo(0,-4); ctx.lineTo(-18,-12); ctx.closePath(); ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(0,0,14,Math.PI,0); ctx.lineTo(14,8); for(var i=0;i<4;i++){ ctx.lineTo(10-i*7,(i%2?8:14)); } ctx.lineTo(-14,8); ctx.closePath(); ctx.fill(); }
  ctx.shadowBlur=0; ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(-5,-2,3,0,7); ctx.arc(5,-2,3,0,7); ctx.fill(); ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,760); g.addColorStop(0,'#05021a'); g.addColorStop(0.6,'#1b0a4a'); g.addColorStop(1,'#3a0b55'); ctx.fillStyle=g; ctx.fillRect(0,0,540,760);
  ctx.fillStyle='rgba(241,7,163,.12)'; ctx.beginPath(); ctx.arc(420,(t*8)%1100-200,120,0,7); ctx.fill(); ctx.fillStyle='rgba(34,228,255,.1)'; ctx.beginPath(); ctx.arc(90,(t*5+500)%1200-200,80,0,7); ctx.fill();
  stars.forEach(function(s){ s.y+=s.z*60*dt; if(s.y>760){ s.y=0; s.x=Math.random()*540; } ctx.fillStyle='rgba(255,255,255,'+(s.z/3.5)+')'; ctx.fillRect(s.x,s.y,s.z,s.z*2.5); });
  ctx.save(); K.applyShake(ctx,dt);
  if(en) en.forEach(function(e){ if(e.t>0) alien(e); });
  if(boss){ ctx.save(); ctx.translate(boss.x,boss.y); var bc=boss.hit>0?'#fff':'#ff3d6e'; if(boss.hit>0) boss.hit-=dt; ctx.fillStyle=bc; ctx.shadowColor='#ff3d6e'; ctx.shadowBlur=30; ctx.beginPath(); ctx.ellipse(0,0,90,40,0,0,7); ctx.fill();
    ctx.fillStyle='#7b2ff7'; ctx.beginPath(); ctx.ellipse(0,-18,45,26,0,0,7); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='#ffd23f'; for(var k=-2;k<=2;k++){ ctx.beginPath(); ctx.arc(k*32,14,6+Math.sin(t*8+k)*2,0,7); ctx.fill(); } ctx.restore();
    ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(70,48,400,12); ctx.fillStyle='#ff3d6e'; ctx.fillRect(70,48,400*Math.max(0,boss.hp/boss.max),12); }
  if(bul){ ctx.fillStyle='#7ff9ff'; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=10; bul.forEach(function(b){ ctx.fillRect(b.x-2,b.y-10,4,16); }); ctx.shadowBlur=0; }
  if(eb) eb.forEach(function(b){ ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(b.x,b.y,6,0,7); ctx.fill(); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.arc(b.x,b.y,3,0,7); ctx.fill(); });
  if(pw) pw.forEach(function(p){ var c=p.k==='P'?'#22e4ff':p.k==='S'?'#3dff8b':'#ff9a2e'; ctx.fillStyle=c; ctx.shadowColor=c; ctx.shadowBlur=16; ctx.beginPath(); ctx.arc(p.x,p.y,14,0,7); ctx.fill(); ctx.shadowBlur=0; K.text(ctx,p.k==='P'?'P':p.k==='S'?'🛡':'💣',p.x,p.y+1,15,'#14052b','center','system-ui'); });
  if(P&&state!=='over'&&(inv<=0||Math.floor(t*12)%2)){ ship(P.x,P.y,1,'#22e4ff','#3a3aff'); if(P.shield>0){ ctx.strokeStyle='rgba(61,255,139,.8)'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(P.x,P.y,34,0,7); ctx.stroke(); } }
  K.drawParts(ctx); ctx.restore();
  if(flash>0){ ctx.fillStyle='rgba(255,255,255,'+flash+')'; ctx.fillRect(0,0,540,760); flash-=dt*2; }
  if(msg&&msg.l>0){ ctx.globalAlpha=Math.min(1,msg.l); K.text(ctx,msg.txt,270,330,44,wave%5===0?'#ff3d6e':'#ffd23f'); ctx.globalAlpha=1; msg.l-=dt; }
  K.text(ctx,String(score||0),270,24,26,'#fff'); K.text(ctx,'❤'.repeat(Math.max(0,lives||0)),12,24,20,'#ff3d6e','left'); K.text(ctx,'💣'+(bombs||0),528,24,18,'#fff','right','system-ui'); K.text(ctx,'⚡'+(P?P.lv:1),528,52,16,'#22e4ff','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&(K.playing||ai)) step(dt); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'🚀',title:'Galaxia Láser',text:'Defiende la galaxia: tu nave dispara sola, tú esquivas. Atrapa mejoras ⚡, escudos 🛡 y bombas 💣. ¡Cada 5 oleadas llega un jefe!',onPlay:reset,hint:'Ratón o arrastra el dedo · flechas/WASD · B bomba'});
if(K.demo) setTimeout(function(){ ai=true; },80);
window.__g={get score(){return score;},get wave(){return wave;},get lives(){return lives;}};
})();
