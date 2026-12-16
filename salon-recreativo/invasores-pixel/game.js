// Invasores Píxel — defiende la Tierra de la flota invasora. Arte propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,720,800);
var P,al,dir,stepT,shots,bombs,shields,ufo,score,lives,wave,state='menu',t=0,frame=0,cool=0;
var SPR=[["..X.....X..","...X...X...","..XXXXXXX..",".XX.XXX.XX.","XXXXXXXXXXX","X.XXXXXXX.X","X.X.....X.X","...XX.XX..."],["....XXX....",".XXXXXXXXX.","XXXXXXXXXXX","XXX..X..XXX","XXXXXXXXXXX","...XX.XX...","..XX.X.XX..","XX.......XX"],["...XX...","..XXXX..",".XXXXXX.","XX.XX.XX","XXXXXXXX","..X..X..",".X.XX.X.","X.X..X.X"]];
var AC=['#ff3d6e','#22e4ff','#3dff8b'];
function reset(){ P={x:360}; score=0; lives=3; wave=0; shields=[]; for(var s=0;s<4;s++) for(var y=0;y<4;y++) for(var x=0;x<8;x++) if(!(y===3&&x>2&&x<5)) shields.push({x:105+s*160+x*10,y:640+y*10,hp:3}); nextWave(); state='play'; }
function nextWave(){ wave++; al=[]; for(var r=0;r<5;r++) for(var c=0;c<11;c++) al.push({x:80+c*50,y:110+r*44+Math.min(4,wave-1)*14,k:r===0?2:r<3?1:0,alive:true}); dir=1; stepT=0; shots=[]; bombs=[]; ufo=null; }
function fire(){ if(state!=='play'||cool>0||shots.length>=2) return; shots.push({x:P.x,y:720}); cool=0.35; K.sfx('shoot'); }
K.on('Space',function(){ if(K.playing) fire(); }); K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'🔥',k:'Space',pos:'r'}]);
var tx=null; cv.addEventListener('pointerdown',function(e){ tx=K.pos(e).x; if(K.playing) fire(); }); cv.addEventListener('pointermove',function(e){ if(e.buttons||e.pointerType==='touch') tx=K.pos(e).x; }); window.addEventListener('pointerup',function(){ tx=null; });
function step(dt){ cool-=dt; if(K.down('ArrowLeft','KeyA')) P.x-=360*dt; if(K.down('ArrowRight','KeyD')) P.x+=360*dt; if(K.down('Space')) fire(); if(tx!=null) P.x+=K.clamp(tx-P.x,-360*dt,360*dt); P.x=K.clamp(P.x,30,690);
  var live=al.filter(function(a){return a.alive;}); stepT-=dt; if(stepT<=0){ stepT=Math.max(0.05,0.03+live.length/55*0.7)/(1+wave*0.1); frame^=1; K.tone(frame?90:70,0.08,'square',0.08);
    var edge=live.some(function(a){ return (dir>0&&a.x>680)||(dir<0&&a.x<40); }); if(edge){ dir=-dir; live.forEach(function(a){ a.y+=20; }); } else live.forEach(function(a){ a.x+=dir*12; }); }
  if(Math.random()<dt*(0.8+wave*0.3)&&live.length){ var cols={}; live.forEach(function(a){ var k=Math.round(a.x); if(!cols[k]||cols[k].y<a.y) cols[k]=a; }); var arr=Object.keys(cols).map(function(k){return cols[k];}),s=arr[Math.floor(Math.random()*arr.length)]; bombs.push({x:s.x,y:s.y+16}); }
  if(!ufo&&Math.random()<dt*0.06) ufo={x:-40,v:120}; if(ufo){ ufo.x+=ufo.v*dt; if(ufo.x>760) ufo=null; }
  shots.forEach(function(s){ s.y-=700*dt; al.forEach(function(a){ if(a.alive&&!s.dead&&Math.abs(a.x-s.x)<20&&Math.abs(a.y-s.y)<16){ a.alive=false; s.dead=true; score+=[10,20,30][a.k]; K.burst(a.x,a.y,14,AC[a.k],220,0.4,5); K.noise(0.1,0.15,1200,null,'bandpass'); } });
    if(ufo&&!s.dead&&Math.abs(ufo.x-s.x)<30&&Math.abs(70-s.y)<16){ s.dead=true; var pts=[50,100,150,300][K.ri(0,3)]; score+=pts; K.sfx('coin'); K.burst(ufo.x,70,30,'#ff9ad6',300,0.6,6); ufo=null; }
    shields.forEach(function(b){ if(b.hp>0&&!s.dead&&Math.abs(b.x+5-s.x)<6&&Math.abs(b.y+5-s.y)<8){ b.hp--; s.dead=true; } }); if(s.y<40) s.dead=true; }); shots=shots.filter(function(s){ return !s.dead; });
  bombs.forEach(function(b){ b.y+=(260+wave*20)*dt; shields.forEach(function(sh){ if(sh.hp>0&&!b.dead&&Math.abs(sh.x+5-b.x)<7&&Math.abs(sh.y+5-b.y)<8){ sh.hp--; b.dead=true; } }); if(!b.dead&&Math.abs(b.x-P.x)<24&&b.y>718&&b.y<746){ b.dead=true; hurt(); } if(b.y>800) b.dead=true; }); bombs=bombs.filter(function(b){ return !b.dead; });
  live.forEach(function(a){ shields.forEach(function(sh){ if(Math.abs(sh.x+5-a.x)<22&&Math.abs(sh.y+5-a.y)<16) sh.hp=0; }); if(a.y>700) over(); });
  if(!live.length){ K.sfx('win'); nextWave(); } }
function hurt(){ lives--; K.sfx('boom'); K.shake(14,0.4); K.burst(P.x,730,40,'#22e4ff',300,0.8,6); bombs=[]; if(lives<=0) over(); }
function over(){ if(state!=='play') return; state='over'; var b=K.best('ip',score); setTimeout(function(){ K.menu({big:'👾',title:'¡Invasión!',text:'Puntos: <b>'+score+'</b> · Oleada '+wave+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Defender otra vez',onPlay:reset}); },700); }
function sprite(s,x,y,c,px){ var rows=s; ctx.fillStyle=c; var w=rows[0].length*px,h=rows.length*px; for(var r=0;r<rows.length;r++) for(var q=0;q<rows[r].length;q++) if(rows[r][q]==='X') ctx.fillRect(x-w/2+q*px,y-h/2+r*px,px,px); }
function draw(dt){ K.base(); ctx.fillStyle='#070318'; ctx.fillRect(0,0,720,800); for(var i=0;i<70;i++){ ctx.fillStyle='rgba(255,255,255,'+(0.2+0.4*Math.abs(Math.sin(t+i)))+')'; ctx.fillRect((i*131)%720,(i*89)%800,2,2); }
  ctx.fillStyle='rgba(34,228,255,.08)'; ctx.beginPath(); ctx.arc(600,900,320,0,7); ctx.fill();
  ctx.save(); K.applyShake(ctx,dt); if(al) al.forEach(function(a){ if(!a.alive) return; var s=SPR[a.k]; ctx.shadowColor=AC[a.k]; ctx.shadowBlur=10; sprite(frame&&a.k!==2?s.map(function(r,i){ return i>5?r.split('').reverse().join(''):r; }):s,a.x,a.y,AC[a.k],3.4); ctx.shadowBlur=0; });
  if(shields) shields.forEach(function(b){ if(b.hp>0){ ctx.fillStyle=['','#1f8a3a','#2fbf62','#3dff8b'][b.hp]; ctx.fillRect(b.x,b.y,10,10); } });
  if(ufo){ ctx.fillStyle='#ff9ad6'; ctx.beginPath(); ctx.ellipse(ufo.x,70,34,12,0,0,7); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.ellipse(ufo.x,62,14,10,0,Math.PI,0); ctx.fill(); }
  if(shots){ ctx.fillStyle='#fff'; shots.forEach(function(s){ ctx.fillRect(s.x-2,s.y-12,4,14); }); } if(bombs){ ctx.fillStyle='#ffd23f'; bombs.forEach(function(b){ ctx.fillRect(b.x-2+(Math.floor(t*20)%2)*2,b.y-8,4,12); }); }
  if(P&&state!=='over'){ ctx.fillStyle='#22e4ff'; ctx.shadowColor='#22e4ff'; ctx.shadowBlur=14; ctx.fillRect(P.x-24,728,48,14); ctx.fillRect(P.x-14,720,28,10); ctx.fillRect(P.x-4,710,8,12); ctx.shadowBlur=0; }
  ctx.fillStyle='#3dff8b'; ctx.fillRect(0,760,720,2); K.drawParts(ctx); ctx.restore();
  K.text(ctx,'PUNTOS '+(score||0),20,24,20,'#fff','left'); K.text(ctx,'OLEADA '+(wave||1),360,24,20,'#ffd23f'); K.text(ctx,'▲'.repeat(Math.max(0,lives||0)),700,24,20,'#22e4ff','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,0); draw(dt); });
reset(); state='menu';
K.menu({big:'👾',title:'Invasores Píxel',text:'La flota invasora baja poco a poco. Dispara desde tu cañón, refúgiate tras los escudos verdes y caza el platillo rosa para ganar puntos extra.',onPlay:reset,hint:'← → mover · Espacio disparar · en el móvil arrastra y toca'});
window.__g={get score(){return score;},get wave(){return wave;},get state(){return state;}};
})();
