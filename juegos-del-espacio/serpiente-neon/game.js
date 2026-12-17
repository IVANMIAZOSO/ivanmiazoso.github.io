// Serpiente Neón — código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var C=30,GW=32,GH=20,snake,dir,qd,food,gold,obst,score,speed,acc,alive=false,mode=K.load('sn-mode','classic'),lvl,eaten,t=0,pulse=0,run=false,ai=K.demo;
var MODES={classic:['🧱 Clásico','Chocar con el borde acaba la partida'],libre:['🌀 Sin paredes','Atraviesa los bordes y sal por el otro lado'],laberinto:['🏰 Laberinto','Muros de cristal en mitad del mapa']};
function key(x,y){return x+','+y;}
function free(x,y){ if(obst.has(key(x,y)))return false; for(var i=0;i<snake.length;i++) if(snake[i].x===x&&snake[i].y===y) return false; return true; }
function spawn(){ var x,y,n=0; do{ x=K.ri(1,GW-2); y=K.ri(1,GH-2); n++; } while((!free(x,y)||(food&&food.x===x&&food.y===y))&&n<2000); return {x:x,y:y,t:0}; }
function maze(){ for(var x=6;x<26;x++) if(x<13||x>18){ obst.add(key(x,5)); obst.add(key(x,14)); } for(var y=8;y<12;y++){ obst.add(key(3,y)); obst.add(key(28,y)); } }
function reset(){ snake=[{x:8,y:10},{x:7,y:10},{x:6,y:10},{x:5,y:10}]; dir={x:1,y:0}; qd=[]; obst=new Set(); if(mode==='laberinto') maze(); food=null; food=spawn(); gold=null; score=0; speed=7.5; acc=0; alive=true; lvl=1; eaten=0; run=true; }
function turn(dx,dy){ var last=qd.length?qd[qd.length-1]:dir; if(last.x===-dx&&last.y===-dy) return; if(last.x===dx&&last.y===dy) return; if(qd.length<3) qd.push({x:dx,y:dy}); }
[['ArrowUp',0,-1],['KeyW',0,-1],['ArrowDown',0,1],['KeyS',0,1],['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0]].forEach(function(a){ K.on(a[0],function(){ if(run){ ai=false; turn(a[1],a[2]); } }); });
K.swipe(document.getElementById('stage'),function(d){ if(!run) return; ai=false; if(d==='up')turn(0,-1); if(d==='down')turn(0,1); if(d==='left')turn(-1,0); if(d==='right')turn(1,0); });
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▲',k:'ArrowUp'},{l:'▼',k:'ArrowDown'},{l:'▶',k:'ArrowRight',pos:'r'}]);
function wrapP(p){ if(mode==='libre'){ p.x=(p.x+GW)%GW; p.y=(p.y+GH)%GH; } return p; }
function safe(nx,ny){ if(mode!=='libre'&&(nx<0||ny<0||nx>=GW||ny>=GH)) return false; var p=wrapP({x:nx,y:ny}); if(obst.has(key(p.x,p.y))) return false; for(var i=0;i<snake.length-1;i++) if(snake[i].x===p.x&&snake[i].y===p.y) return false; return true; }
function think(){ var h=snake[0],best=null,bs=-1e9,tg=gold||food; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ if(d[0]===-dir.x&&d[1]===-dir.y) return; var nx=h.x+d[0],ny=h.y+d[1]; if(!safe(nx,ny)) return;
  var room=0; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(e){ if(safe(nx+e[0],ny+e[1])) room++; }); var s=-Math.abs(nx-tg.x)-Math.abs(ny-tg.y)+room*2; if(s>bs){bs=s;best=d;} }); if(best) qd=[{x:best[0],y:best[1]}]; }
function step(){ if(ai) think(); if(qd.length) dir=qd.shift(); var h=snake[0],n=wrapP({x:h.x+dir.x,y:h.y+dir.y});
  if(n.x<0||n.y<0||n.x>=GW||n.y>=GH||obst.has(key(n.x,n.y))) return die();
  var grow=false; if(n.x===food.x&&n.y===food.y){ grow=true; score+=lvl; eaten++; K.sfx('coin'); K.burst(n.x*C+15,n.y*C+15,16,'#ff4d6d',220,0.5,6); food=spawn(); if(!gold&&Math.random()<0.22){ gold=spawn(); gold.life=7; } if(eaten%5===0){ lvl++; speed=Math.min(18,speed+1.1); K.sfx('power'); } pulse=1; }
  if(gold&&n.x===gold.x&&n.y===gold.y){ grow=true; score+=5*lvl; K.sfx('win'); K.burst(n.x*C+15,n.y*C+15,30,'#ffd23f',300,0.7,7); gold=null; pulse=1; }
  for(var i=0;i<snake.length-(grow?0:1);i++) if(snake[i].x===n.x&&snake[i].y===n.y) return die();
  snake.unshift(n); if(!grow) snake.pop(); }
function die(){ alive=false; run=false; K.sfx('boom'); K.shake(14,0.4); snake.forEach(function(s,i){ if(i%2===0) K.burst(s.x*C+15,s.y*C+15,5,'hsl('+(160+i*6)+',100%,60%)',180,0.8,6); });
  var b=K.best('sn-'+mode,score); setTimeout(function(){ menu('💥','¡Fin de la partida!','Puntos: <b>'+score+'</b> · Longitud: '+snake.length+(b.record?' · 🏆 ¡Nuevo récord!':' · Récord: '+b.best),'↻ Otra vez'); },700); }
function menu(big,title,text,btn){ var ex='<div class="modes">'+Object.keys(MODES).map(function(m){ return '<button type="button" class="btn2 md'+(m===mode?' on':'')+'" data-m="'+m+'">'+MODES[m][0]+'</button>'; }).join('')+'</div>';
  K.menu({big:big,title:title,text:text,btn:btn,extra:ex,hint:'Flechas/WASD o desliza el dedo · come manzanas 🍎 y estrellas ⭐',onPlay:function(){ ai=false; reset(); },bind:function(ov){ ov.querySelectorAll('.md').forEach(function(b){ b.onclick=function(){ mode=b.dataset.m; K.save('sn-mode',mode); ov.querySelectorAll('.md').forEach(function(x){x.classList.toggle('on',x===b);}); K.sfx('click'); }; }); }}); }
function drawApple(x,y,s){ ctx.fillStyle='#ff3355'; ctx.beginPath(); ctx.arc(x-4*s,y+2,9*s,0,7); ctx.arc(x+4*s,y+2,9*s,0,7); ctx.fill(); ctx.fillStyle='#7a3b10'; ctx.fillRect(x-1.5,y-12*s,3,7*s); ctx.fillStyle='#3dff8b'; ctx.beginPath(); ctx.ellipse(x+5*s,y-9*s,6*s,3*s,-0.5,0,7); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x-6*s,y-2,3*s,0,7); ctx.fill(); }
function star(x,y,r,rot){ ctx.beginPath(); for(var i=0;i<10;i++){ var a=rot+i*Math.PI/5, rr=i%2?r*0.45:r; ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } ctx.closePath(); ctx.fill(); }
function draw(dt){ K.base(); ctx.save(); K.applyShake(ctx,dt);
  var g=ctx.createLinearGradient(0,0,960,600); g.addColorStop(0,'#0b1a3a'); g.addColorStop(1,'#1f0b3a'); ctx.fillStyle=g; ctx.fillRect(-20,-20,1000,640);
  for(var x=0;x<GW;x++) for(var y=0;y<GH;y++) if((x+y)%2===0){ ctx.fillStyle='rgba(120,160,255,.05)'; ctx.fillRect(x*C,y*C,C,C); }
  ctx.strokeStyle=mode==='libre'?'rgba(0,212,255,.35)':'#00d4ff'; ctx.lineWidth=mode==='libre'?2:5; ctx.setLineDash(mode==='libre'?[10,10]:[]); ctx.strokeRect(2.5,2.5,955,595); ctx.setLineDash([]);
  if(obst) obst.forEach(function(k){ var p=k.split(','),ox=p[0]*C,oy=p[1]*C; var gg=ctx.createLinearGradient(ox,oy,ox+C,oy+C); gg.addColorStop(0,'#8fd3ff'); gg.addColorStop(1,'#5a4bff'); ctx.fillStyle=gg; K.rr(ctx,ox+2,oy+2,C-4,C-4,6); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.4)'; ctx.fillRect(ox+6,oy+6,8,4); });
  if(food){ var s=1+Math.sin(t*6)*0.08; ctx.shadowColor='#ff3355'; ctx.shadowBlur=18; drawApple(food.x*C+15,food.y*C+16,s); ctx.shadowBlur=0; }
  if(gold){ ctx.fillStyle=gold.life<2&&Math.floor(t*8)%2?'#fff':'#ffd23f'; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=24; star(gold.x*C+15,gold.y*C+15,14+Math.sin(t*8)*2,t*2); ctx.shadowBlur=0; }
  if(snake&&(alive||!run)&&alive){ for(var i=snake.length-1;i>=0;i--){ var sg=snake[i],hue=(150+i*7+t*40)%360,r=i===0?14:12-Math.min(5,i*0.15); ctx.fillStyle='hsl('+hue+',95%,58%)'; ctx.shadowColor=ctx.fillStyle; ctx.shadowBlur=i===0?20:8;
      K.rr(ctx,sg.x*C+15-r,sg.y*C+15-r,r*2,r*2,r*0.7); ctx.fill(); }
    ctx.shadowBlur=0; var h=snake[0],hx=h.x*C+15,hy=h.y*C+15,px=-dir.y,py=dir.x; [1,-1].forEach(function(sd){ var ex=hx+dir.x*5+px*6*sd,ey=hy+dir.y*5+py*6*sd; ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(ex,ey,5,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(ex+dir.x*2,ey+dir.y*2,2.6,0,7); ctx.fill(); });
    if(Math.floor(t*3)%3===0){ ctx.strokeStyle='#ff3d7f'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(hx+dir.x*14,hy+dir.y*14); ctx.lineTo(hx+dir.x*22,hy+dir.y*22); ctx.stroke(); } }
  K.drawParts(ctx); ctx.restore();
  if(pulse>0){ ctx.fillStyle='rgba(255,255,255,'+pulse*0.08+')'; ctx.fillRect(0,0,960,600); } }
K.loop(function(dt){ t+=dt; pulse=Math.max(0,pulse-dt*3); if(run&&alive){ acc+=dt; var iv=1/speed; while(acc>=iv&&alive){ acc-=iv; step(); } if(gold){ gold.life-=dt; if(gold.life<=0) gold=null; } }
  K.stepParts(dt,200); draw(dt); if(snake) K.hud('<span>🍎 '+score+'</span><span>📏 '+snake.length+'</span><span>⚡ Nivel '+lvl+'</span><span>🏆 '+(K.load('best-sn-'+mode,0)||0)+'</span>'); });
reset(); run=false; ai=true; if(K.demo){ run=true; } menu('🐍','Serpiente Neón','Come, crece y no te muerdas la cola. Cada 5 manzanas la serpiente acelera.','▶ Jugar');
if(K.demo){ setTimeout(function(){ ai=true; },60); }
window.__g={get score(){return score;},get len(){return snake.length;},get alive(){return alive;}};
})();
