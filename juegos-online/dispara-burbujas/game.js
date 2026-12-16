// Dispara Burbujas — junta 3 burbujas del mismo color. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,800);
var R=27,COLS=10,COL=['#ff3d6e','#ffd23f','#22e4ff','#3dff8b','#b24bff','#ff9a2e'],grid,shot,next,cur,aim=-Math.PI/2,score,shots,state='menu',t=0,drop=0,falling=[],nCol;
function pos(r,c){ return {x:R+c*R*2+(r%2?R:0)+(540-COLS*R*2-R)/2,y:R+r*R*1.74+60+drop}; }
function reset(){ grid=[]; nCol=4; for(var r=0;r<14;r++){ grid.push([]); for(var c=0;c<COLS;c++) grid[r].push(r<6&&!(r%2&&c===COLS-1)?K.ri(0,nCol-1):-1); } drop=0; score=0; shots=0; cur=pick(); next=pick(); shot=null; state='play'; }
function pick(){ var s={}; grid.forEach(function(r){ r.forEach(function(c){ if(c>=0) s[c]=1; }); }); var k=Object.keys(s); return k.length?+k[Math.floor(Math.random()*k.length)]:K.ri(0,nCol-1); }
function nb(r,c){ var o=r%2?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]]; return o.map(function(d){ return [r+d[0],c+d[1]]; }).filter(function(p){ return p[0]>=0&&p[0]<grid.length&&p[1]>=0&&p[1]<COLS; }); }
function fire(){ if(state!=='play'||shot) return; shot={x:270,y:740,vx:Math.cos(aim)*1100,vy:Math.sin(aim)*1100,c:cur}; cur=next; next=pick(); shots++; K.tone(500,0.05,'square',0.06,900); }
function setAim(p){ var a=Math.atan2(p.y-740,p.x-270); aim=K.clamp(a,-Math.PI+0.15,-0.15); }
cv.addEventListener('pointermove',function(e){ setAim(K.pos(e)); }); cv.addEventListener('pointerdown',function(e){ setAim(K.pos(e)); }); cv.addEventListener('pointerup',function(e){ if(K.playing){ setAim(K.pos(e)); fire(); } });
K.on('Space',function(){ if(K.playing) fire(); }); K.on('KeyX',function(){ var c=cur; cur=next; next=c; });
function snap(){ var best=null,bd=1e9; for(var r=0;r<grid.length;r++) for(var c=0;c<COLS;c++){ if(grid[r][c]>=0||(r%2&&c===COLS-1)) continue; var p=pos(r,c),d=Math.hypot(p.x-shot.x,p.y-shot.y); if(d<bd&&(r===0||nb(r,c).some(function(q){ return grid[q[0]][q[1]]>=0; }))){ bd=d; best=[r,c]; } }
  if(!best) return; grid[best[0]][best[1]]=shot.c; var col=shot.c,seen={},st=[best],grp=[]; while(st.length){ var q=st.pop(),k=q[0]+','+q[1]; if(seen[k]) continue; seen[k]=1; if(grid[q[0]][q[1]]!==col) continue; grp.push(q); nb(q[0],q[1]).forEach(function(n){ st.push(n); }); }
  if(grp.length>=3){ grp.forEach(function(q){ var p=pos(q[0],q[1]); K.burst(p.x,p.y,8,COL[grid[q[0]][q[1]]],200,0.4,5); grid[q[0]][q[1]]=-1; }); score+=grp.length*10; K.tone(600+grp.length*40,0.12,'triangle',0.12);
    var keep={},st2=[]; for(var c2=0;c2<COLS;c2++) if(grid[0][c2]>=0) st2.push([0,c2]); while(st2.length){ var z=st2.pop(),kk=z[0]+','+z[1]; if(keep[kk]||grid[z[0]][z[1]]<0) continue; keep[kk]=1; nb(z[0],z[1]).forEach(function(n){ st2.push(n); }); }
    var fell=0; for(var r2=0;r2<grid.length;r2++) for(var c3=0;c3<COLS;c3++) if(grid[r2][c3]>=0&&!keep[r2+','+c3]){ var pp=pos(r2,c3); falling.push({x:pp.x,y:pp.y,vy:0,c:grid[r2][c3]}); grid[r2][c3]=-1; fell++; } if(fell){ score+=fell*20; K.sfx('coin'); } }
  else K.tone(220,0.06,'square',0.08);
  if(shots%7===0){ drop+=R*1.74; K.shake(6,0.2); K.tone(120,0.2,'sawtooth',0.1); }
  if(score>600) nCol=5; if(score>1500) nCol=6;
  if(grid.every(function(r){ return r.every(function(c){ return c<0; }); })){ state='over'; K.sfx('win'); var b=K.best('db',score); K.menu({big:'🫧',title:'¡Tablero limpio!',text:'Puntos: <b>'+score+'</b>',btn:'↻ Jugar otra vez',onPlay:reset}); return; }
  for(var r4=0;r4<grid.length;r4++) for(var c4=0;c4<COLS;c4++) if(grid[r4][c4]>=0&&pos(r4,c4).y>690){ state='over'; K.sfx('lose'); var bb=K.best('db',score); K.menu({big:'🫧',title:'¡Las burbujas te alcanzaron!',text:'Puntos: <b>'+score+'</b>'+(bb.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+bb.best),btn:'↻ Otra vez',onPlay:reset}); return; } }
function step(dt){ if(shot){ var n=4; for(var i=0;i<n;i++){ shot.x+=shot.vx*dt/n; shot.y+=shot.vy*dt/n; if(shot.x<R+5){ shot.x=R+5; shot.vx=Math.abs(shot.vx); } if(shot.x>535-R){ shot.x=535-R; shot.vx=-Math.abs(shot.vx); }
    var hit=shot.y<R+60+drop; for(var r=0;r<grid.length&&!hit;r++) for(var c=0;c<COLS;c++) if(grid[r][c]>=0){ var p=pos(r,c); if(Math.hypot(p.x-shot.x,p.y-shot.y)<R*1.8){ hit=true; break; } }
    if(hit){ snap(); shot=null; break; } } } falling.forEach(function(f){ f.vy+=1500*dt; f.y+=f.vy*dt; }); falling=falling.filter(function(f){ return f.y<900; }); }
function bub(x,y,c,s){ var g=ctx.createRadialGradient(x-R*0.3,y-R*0.3,2,x,y,R); g.addColorStop(0,'#fff'); g.addColorStop(0.3,COL[c]); g.addColorStop(1,shade(COL[c])); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,(s||1)*(R-1),0,7); ctx.fill(); }
function shade(c){ var n=parseInt(c.slice(1),16); return 'rgb('+((n>>16)*0.45|0)+','+(((n>>8)&255)*0.45|0)+','+((n&255)*0.45|0)+')'; }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,'#1b0a4a'); g.addColorStop(1,'#0b3a5a'); ctx.fillStyle=g; ctx.fillRect(0,0,540,800); ctx.fillStyle='rgba(255,61,110,.3)'; ctx.fillRect(0,690,540,2); ctx.fillStyle='#3a1d7a'; ctx.fillRect(0,0,540,drop+60-R*0+0);
  ctx.save(); K.applyShake(ctx,dt); if(grid) for(var r=0;r<grid.length;r++) for(var c=0;c<COLS;c++) if(grid[r][c]>=0){ var p=pos(r,c); bub(p.x,p.y,grid[r][c]); }
  falling.forEach(function(f){ bub(f.x,f.y,f.c); }); if(shot) bub(shot.x,shot.y,shot.c);
  if(state==='play'){ ctx.setLineDash([6,10]); ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=3; ctx.beginPath(); var x=270,y=740,vx=Math.cos(aim),vy=Math.sin(aim); ctx.moveTo(x,y); for(var i=0;i<60;i++){ x+=vx*10; y+=vy*10; if(x<R||x>540-R) vx=-vx; ctx.lineTo(x,y); if(y<80) break; } ctx.stroke(); ctx.setLineDash([]); }
  if(cur!=null){ bub(270,740,cur); bub(200,770,next,0.6); } K.drawParts(ctx); ctx.restore(); K.text(ctx,String(score||0),270,28,26,'#fff'); K.text(ctx,'X: cambiar',470,775,13,'rgba(255,255,255,.5)','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🫧',title:'Dispara Burbujas',text:'Apunta y dispara burbujas para juntar 3 o más del mismo color. Las que quedan colgando caen y dan más puntos. Cada 7 disparos baja una fila nueva.',onPlay:reset,hint:'Apunta con el ratón o el dedo y suelta para disparar · rebota en las paredes'});
window.__g={get score(){return score;},fire:fire,get state(){return state;}};
})();
