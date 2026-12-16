// Fusión de Números — puzle de deslizar y fusionar fichas. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,720);
var N=4,BS=540,BX=30,BY=150,G=14,CS=(BS-G*(N+1))/N;
var tiles,grid,score,best,won,keep,over,anim=0,hist=[],undos,t=0,pops=[],id=0,size=K.load('fn-size',4);
var PAL={2:['#fff3c4','#7a4a00'],4:['#ffe08a','#6b3d00'],8:['#ffb35c','#fff'],16:['#ff8a4d','#fff'],32:['#ff5e62','#fff'],64:['#ff2e63','#fff'],128:['#f107a3','#fff'],256:['#b24bff','#fff'],512:['#7b2ff7','#fff'],1024:['#3a7bff','#fff'],2048:['#00d4ff','#06233f'],4096:['#3dff8b','#063a1f']};
function setSize(n){ N=n; CS=(BS-G*(N+1))/N; }
function empty(){ var e=[]; for(var y=0;y<N;y++) for(var x=0;x<N;x++) if(!grid[y][x]) e.push([x,y]); return e; }
function add(){ var e=empty(); if(!e.length) return; var p=e[Math.floor(Math.random()*e.length)]; var tl={id:++id,v:Math.random()<0.9?2:4,x:p[0],y:p[1],px:p[0],py:p[1],born:0}; grid[p[1]][p[0]]=tl; tiles.push(tl); }
function reset(){ setSize(size); tiles=[]; grid=[]; for(var y=0;y<N;y++) grid.push(new Array(N).fill(null)); score=0; won=false; keep=false; over=false; hist=[]; undos=3; add(); add(); }
function snap(){ return {s:score,t:tiles.map(function(a){return [a.v,a.x,a.y];})}; }
function restore(h){ tiles=[]; grid=[]; for(var y=0;y<N;y++) grid.push(new Array(N).fill(null)); h.t.forEach(function(a){ var tl={id:++id,v:a[0],x:a[1],y:a[2],px:a[1],py:a[2],born:1}; tiles.push(tl); grid[a[2]][a[1]]=tl; }); score=h.s; over=false; }
function slide(dx,dy){ if(over||(won&&!keep)) return false; var before=snap(),moved=false,gain=0; tiles.forEach(function(a){ a.px=a.x; a.py=a.y; a.merged=false; });
  var xs=[],ys=[]; for(var i=0;i<N;i++){ xs.push(i); ys.push(i); } if(dx>0) xs.reverse(); if(dy>0) ys.reverse(); var dead=[];
  ys.forEach(function(y){ xs.forEach(function(x){ var tl=grid[y][x]; if(!tl) return; var cx=x,cy=y; while(true){ var nx=cx+dx,ny=cy+dy; if(nx<0||ny<0||nx>=N||ny>=N) break; var o=grid[ny][nx];
      if(!o){ grid[cy][cx]=null; grid[ny][nx]=tl; cx=nx; cy=ny; moved=true; continue; }
      if(o.v===tl.v&&!o.merged&&!tl.merged){ grid[cy][cx]=null; o.v*=2; o.merged=true; o.pop=1; gain+=o.v; tl.x=nx; tl.y=ny; dead.push(tl); moved=true; if(o.v===2048&&!won){ won=true; } cx=-1; break; } break; }
    if(cx>=0){ tl.x=cx; tl.y=cy; } }); });
  if(!moved) return false; hist.push(before); if(hist.length>20) hist.shift(); tiles=tiles.filter(function(a){ return dead.indexOf(a)<0; }); dead.forEach(function(d){ d.ghost=1; ghosts.push(d); });
  score+=gain; anim=1; if(gain){ K.tone(300+Math.log2(gain)*60,0.1,'triangle',0.15); pops.push({txt:'+'+gain,l:1}); } else K.tone(240,0.04,'sine',0.08);
  setTimeout(function(){ add(); if(!canMove()) end(); },90);
  if(won&&!keep) setTimeout(function(){ K.sfx('win'); K.burst(300,400,80,'#00d4ff',500,1.2,9); K.menu({big:'🏆',title:'¡Has llegado a 2048!',text:'Puntos: <b>'+score+'</b>. ¿Sigues hasta 4096?',btn:'▶ Seguir jugando',extra:'<button type="button" class="btn2" id="nw">↻ Nueva</button>',onPlay:function(){ keep=true; },bind:function(){ document.getElementById('nw').onclick=function(){ K.hideMenu(); reset(); }; }}); },400);
  return true; }
var ghosts=[];
function canMove(){ if(empty().length) return true; for(var y=0;y<N;y++) for(var x=0;x<N;x++){ var v=grid[y][x]&&grid[y][x].v; if(x<N-1&&grid[y][x+1]&&grid[y][x+1].v===v) return true; if(y<N-1&&grid[y+1][x]&&grid[y+1][x].v===v) return true; } return false; }
function end(){ over=true; K.sfx('lose'); var b=K.best('fn'+N,score); var mx=Math.max.apply(null,tiles.map(function(a){return a.v;}));
  setTimeout(function(){ K.menu({big:'🧩',title:'¡Sin movimientos!',text:'Puntos: <b>'+score+'</b> · Ficha mayor: '+mx+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Nueva partida',onPlay:reset,extra:undos>0?'<button type="button" class="btn2" id="un">↶ Deshacer</button>':'',bind:function(){ var u=document.getElementById('un'); if(u) u.onclick=function(){ K.hideMenu(); undo(); }; }}); },700); }
function undo(){ if(!hist.length||undos<=0) return; restore(hist.pop()); undos--; K.sfx('click'); }
[['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0],['ArrowUp',0,-1],['KeyW',0,-1],['ArrowDown',0,1],['KeyS',0,1]].forEach(function(a){ K.on(a[0],function(){ if(K.playing) slide(a[1],a[2]); }); });
K.on('KeyU',function(){ if(K.playing) undo(); });
K.swipe(document.getElementById('stage'),function(d){ if(!K.playing) return; if(d==='left')slide(-1,0); if(d==='right')slide(1,0); if(d==='up')slide(0,-1); if(d==='down')slide(0,1); });
cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(p.y>40&&p.y<120){ if(p.x>330&&p.x<450) undo(); else if(p.x>=460) { reset(); K.sfx('click'); } } });
function col(v){ return PAL[v]||['#14052b','#ffd23f']; }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,600,720); g.addColorStop(0,'#ff9a8b'); g.addColorStop(0.5,'#ff6a88'); g.addColorStop(1,'#7b2ff7'); ctx.fillStyle=g; ctx.fillRect(0,0,600,720);
  for(var i=0;i<10;i++){ ctx.fillStyle='rgba(255,255,255,.08)'; ctx.beginPath(); ctx.arc((i*137+t*12)%700-50,(i*91)%720,30+i*6,0,7); ctx.fill(); }
  K.text(ctx,'FUSIÓN',110,62,46,'#fff'); K.text(ctx,'de números',110,102,20,'#fff3c4');
  [['PUNTOS',score,230],['RÉCORD',Math.max(score,K.load('best-fn'+N,0)||0),340]].forEach(function(b){ ctx.fillStyle='rgba(20,5,43,.35)'; K.rr(ctx,b[2]-50,44,100,70,14); ctx.fill(); K.text(ctx,b[0],b[2],62,14,'#fff3c4','center','Nunito,sans-serif'); K.text(ctx,String(b[1]),b[2],92,26,'#fff'); });
  ctx.fillStyle='rgba(20,5,43,.5)'; K.rr(ctx,410,44,80,70,14); ctx.fill(); K.text(ctx,'↶',450,74,30,'#fff'); K.text(ctx,undos+' deshacer',450,102,11,'#fff3c4','center','Nunito,sans-serif');
  ctx.fillStyle='rgba(20,5,43,.5)'; K.rr(ctx,500,44,80,70,14); ctx.fill(); K.text(ctx,'↻',540,74,30,'#fff'); K.text(ctx,'nueva',540,102,11,'#fff3c4','center','Nunito,sans-serif');
  for(var p=pops.length-1;p>=0;p--){ var o=pops[p]; ctx.globalAlpha=o.l; K.text(ctx,o.txt,230,40-(1-o.l)*30,22,'#fff'); ctx.globalAlpha=1; }
  ctx.save(); K.applyShake(ctx,dt); ctx.fillStyle='rgba(20,5,43,.45)'; K.rr(ctx,BX,BY,BS,BS,22); ctx.fill();
  for(var y=0;y<N;y++) for(var x=0;x<N;x++){ ctx.fillStyle='rgba(255,255,255,.14)'; K.rr(ctx,BX+G+x*(CS+G),BY+G+y*(CS+G),CS,CS,14); ctx.fill(); }
  var e=1-Math.pow(1-Math.min(1,1-anim),3); function tile(a,alpha){ var fx=a.px+(a.x-a.px)*e,fy=a.py+(a.y-a.py)*e,sc=a.born<1?a.born:1; if(a.pop) sc=1+Math.sin(a.pop*Math.PI)*0.15;
      var cx=BX+G+fx*(CS+G)+CS/2,cy=BY+G+fy*(CS+G)+CS/2,s=CS*sc,c=col(a.v); ctx.globalAlpha=alpha; ctx.shadowColor=a.v>=128?c[0]:'rgba(0,0,0,.25)'; ctx.shadowBlur=a.v>=128?24:8;
      ctx.fillStyle=c[0]; K.rr(ctx,cx-s/2,cy-s/2,s,s,14); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.25)'; K.rr(ctx,cx-s/2+6,cy-s/2+6,s-12,s*0.22,8); ctx.fill();
      var ds=String(a.v).length; K.text(ctx,String(a.v),cx,cy+2,s*(ds<3?0.46:ds<4?0.38:0.3),c[1]); ctx.globalAlpha=1; }
  ghosts.forEach(function(a){ tile(a,1); }); if(tiles) tiles.forEach(function(a){ tile(a,1); }); K.drawParts(ctx); ctx.restore(); }
K.loop(function(dt){ t+=dt; anim=Math.max(0,anim-dt*8); if(anim===0) ghosts=[]; if(tiles) tiles.forEach(function(a){ if(a.born<1) a.born=Math.min(1,a.born+dt*7); if(a.pop){ a.pop-=dt*5; if(a.pop<0) a.pop=0; } });
  for(var p=pops.length-1;p>=0;p--){ pops[p].l-=dt; if(pops[p].l<=0) pops.splice(p,1); } K.stepParts(dt,300); draw(dt); });
reset();
K.menu({big:'🔢',title:'Fusión de Números',text:'Desliza las fichas: dos iguales se fusionan y suman. ¿Llegarás a 2048?',extra:'<div class="modes"><button type="button" class="btn2 md" data-n="3">3×3</button><button type="button" class="btn2 md" data-n="4">4×4</button><button type="button" class="btn2 md" data-n="5">5×5</button></div>',
  hint:'Flechas/WASD o desliza · U deshacer (3 por partida)',onPlay:reset,bind:function(ov){ ov.querySelectorAll('.md').forEach(function(b){ b.classList.toggle('on',+b.dataset.n===size); b.onclick=function(){ size=+b.dataset.n; K.save('fn-size',size); reset(); ov.querySelectorAll('.md').forEach(function(x){ x.classList.toggle('on',x===b); }); K.sfx('click'); }; }); }});
if(K.demo){ var dd=[[-1,0],[0,1],[1,0],[0,1]],di=0; setInterval(function(){ if(!over){ if(!slide(dd[di%4][0],dd[di%4][1])) slide(0,-1); di++; } },220); }
window.__g={get score(){return score;},slide:slide,get tiles(){return tiles.length;}};
})();
