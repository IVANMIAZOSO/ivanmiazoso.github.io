// Escudo de Ciudades — intercepta los misiles antes de que lleguen a tus ciudades. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,600);
var cities,bases,mis,ints,exps,score,wave,toLaunch,launchT,state='menu',t=0;
function reset(){ cities=[130,210,290,510,590,670].map(function(x){ return {x:x,alive:true}; }); score=0; wave=0; nextWave(); state='play'; }
function nextWave(){ wave++; bases=[{x:50,ammo:10},{x:400,ammo:10},{x:750,ammo:10}]; mis=[]; ints=[]; exps=[]; toLaunch=8+wave*3; launchT=1; }
function target(){ var tg=cities.filter(function(c){return c.alive;}).map(function(c){return c.x;}).concat(bases.map(function(b){return b.x;})); return tg[Math.floor(Math.random()*tg.length)]; }
function shoot(x,y){ if(state!=='play'||y>520) return; var best=null,bd=1e9; bases.forEach(function(b){ if(b.ammo>0){ var d=Math.abs(b.x-x)+(b.ammo?0:1e9); if(d<bd){ bd=d; best=b; } } }); if(!best) return; best.ammo--; ints.push({x:best.x,y:540,sx:best.x,sy:540,tx:x,ty:y}); K.tone(700,0.08,'square',0.06,300); }
cv.addEventListener('pointerdown',function(e){ if(K.playing){ var p=K.pos(e); shoot(p.x,p.y); } });
var cur={x:400,y:300}; K.on('Space',function(){ if(K.playing) shoot(cur.x,cur.y); });
function step(dt){ if(K.down('ArrowLeft')) cur.x-=400*dt; if(K.down('ArrowRight')) cur.x+=400*dt; if(K.down('ArrowUp')) cur.y-=400*dt; if(K.down('ArrowDown')) cur.y+=400*dt; cur.x=K.clamp(cur.x,10,790); cur.y=K.clamp(cur.y,10,510);
  launchT-=dt; if(launchT<=0&&toLaunch>0){ toLaunch--; launchT=K.rnd(0.3,1.4)/(1+wave*0.1); var sx=K.rnd(20,780),tx=target(); mis.push({sx:sx,sy:0,x:sx,y:0,tx:tx,ty:560,sp:30+wave*6+Math.random()*20,split:Math.random()<0.15&&wave>1}); }
  ints.forEach(function(m){ var dx=m.tx-m.x,dy=m.ty-m.y,d=Math.hypot(dx,dy),s=520*dt; if(d<=s){ m.dead=true; exps.push({x:m.tx,y:m.ty,r:0,t:0}); K.noise(0.3,0.12,700,null,'lowpass'); } else { m.x+=dx/d*s; m.y+=dy/d*s; } });
  mis.forEach(function(m){ var dx=m.tx-m.sx,dy=m.ty-m.sy,d=Math.hypot(dx,dy); m.x+=dx/d*m.sp*dt; m.y+=dy/d*m.sp*dt; if(m.split&&m.y>200){ m.split=false; for(var i=0;i<2;i++){ var tx=target(); mis.push({sx:m.x,sy:m.y,x:m.x,y:m.y,tx:tx,ty:560,sp:m.sp}); } }
    exps.forEach(function(e){ if(Math.hypot(e.x-m.x,e.y-m.y)<e.r){ m.dead=true; score+=25; } }); if(m.y>=555&&!m.dead){ m.dead=true; exps.push({x:m.x,y:556,r:0,t:0,bad:true}); K.sfx('boom'); K.shake(8,0.3); cities.forEach(function(c){ if(Math.abs(c.x-m.x)<30) c.alive=false; }); bases.forEach(function(b){ if(Math.abs(b.x-m.x)<30) b.ammo=0; }); } });
  exps.forEach(function(e){ e.t+=dt; e.r=e.t<0.6?e.t/0.6*45:45*(1-(e.t-0.6)/0.6); if(e.t>1.2) e.dead=true; });
  mis=mis.filter(function(m){return !m.dead;}); ints=ints.filter(function(m){return !m.dead;}); exps=exps.filter(function(e){return !e.dead;});
  if(!cities.some(function(c){return c.alive;})){ state='over'; K.sfx('lose'); var b=K.best('edc',score); setTimeout(function(){ K.menu({big:'🏙️',title:'Ciudades destruidas',text:'Puntos: <b>'+score+'</b> · Oleada '+wave+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Defender otra vez',onPlay:reset}); },900); return; }
  if(toLaunch<=0&&!mis.length&&!exps.length){ var bonus=cities.filter(function(c){return c.alive;}).length*100+bases.reduce(function(a,b){return a+b.ammo*5;},0); score+=bonus; K.sfx('win'); nextWave(); } }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,600); g.addColorStop(0,'#05021a'); g.addColorStop(1,'#3a0b4a'); ctx.fillStyle=g; ctx.fillRect(0,0,800,600); if(!cities) return; ctx.save(); K.applyShake(ctx,dt);
  ctx.fillStyle='#ffb000'; ctx.beginPath(); ctx.moveTo(0,600); ctx.lineTo(0,560); for(var x=0;x<=800;x+=20) ctx.lineTo(x,560+(Math.abs(x-50)<30||Math.abs(x-400)<30||Math.abs(x-750)<30?-14:0)); ctx.lineTo(800,600); ctx.fill();
  cities.forEach(function(c){ if(!c.alive){ ctx.fillStyle='#552'; ctx.fillRect(c.x-20,552,40,8); return; } [[-18,14,20],[-4,10,30],[8,12,22]].forEach(function(b){ ctx.fillStyle='#22e4ff'; ctx.fillRect(c.x+b[0],560-b[2],b[1],b[2]); ctx.fillStyle='#ffd23f'; for(var w=0;w<b[2]-6;w+=8) ctx.fillRect(c.x+b[0]+3,560-b[2]+4+w,3,3); }); });
  bases.forEach(function(b){ for(var i=0;i<b.ammo;i++){ ctx.fillStyle='#fff'; ctx.fillRect(b.x-14+(i%5)*6,580+Math.floor(i/5)*7,4,5); } });
  mis.forEach(function(m){ ctx.strokeStyle='rgba(255,61,110,.7)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(m.sx,m.sy); ctx.lineTo(m.x,m.y); ctx.stroke(); ctx.fillStyle='#fff'; ctx.fillRect(m.x-2,m.y-2,4,4); });
  ints.forEach(function(m){ ctx.strokeStyle='rgba(61,255,139,.7)'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(m.sx,m.sy); ctx.lineTo(m.x,m.y); ctx.stroke(); ctx.strokeStyle='#3dff8b'; ctx.beginPath(); ctx.moveTo(m.tx-6,m.ty-6); ctx.lineTo(m.tx+6,m.ty+6); ctx.moveTo(m.tx+6,m.ty-6); ctx.lineTo(m.tx-6,m.ty+6); ctx.stroke(); });
  exps.forEach(function(e){ var gg=ctx.createRadialGradient(e.x,e.y,0,e.x,e.y,Math.max(1,e.r)); gg.addColorStop(0,'#fff'); gg.addColorStop(0.5,e.bad?'#ff3d3d':'#ffd23f'); gg.addColorStop(1,'rgba(255,61,110,0)'); ctx.fillStyle=gg; ctx.beginPath(); ctx.arc(e.x,e.y,Math.max(1,e.r),0,7); ctx.fill(); });
  if(!K.isTouch){ ctx.strokeStyle='#fff'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(cur.x,cur.y,8,0,7); ctx.stroke(); }
  ctx.restore(); K.text(ctx,'PUNTOS '+score,16,22,18,'#fff','left'); K.text(ctx,'OLEADA '+wave,784,22,18,'#ffd23f','right'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.033)); draw(dt); });
reset(); state='menu';
K.menu({big:'🏙️',title:'Escudo de Ciudades',text:'Llueven misiles sobre tus 6 ciudades. Toca el cielo para lanzar un interceptor: explota donde apuntes y destruye todo lo que toque la explosión. Anticípate: ¡los misiles se mueven!',onPlay:reset,hint:'Clic o toque en el cielo · teclado: flechas para apuntar + Espacio'});
window.__g={get state(){return state;},shoot:shoot,get score(){return score;}};
})();
