// Gemas Mágicas — combina 3 o más gemas. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,760);
var N=8,CS=68,OX=28,OY=150,G,score,moves,target,lvl,sel=null,busy=0,anim=[],t=0,combo=0,state='menu',drag=null,hintT=0,ai=false,pops=[];
var COL=['#ff3d6e','#ff9a2e','#ffd23f','#3dff8b','#22e4ff','#b24bff'],SH=['heart','drop','star','leaf','diamond','moon'];
function rndG(){ return {c:K.ri(0,5),sp:null,y:0,dy:0,s:1,kill:0}; }
function reset(l){ lvl=l||1; score=0; moves=20+Math.min(10,lvl*2); target=1500+lvl*1200; G=[]; for(var y=0;y<N;y++){ G.push([]); for(var x=0;x<N;x++){ var g; do{ g=rndG(); } while((x>1&&G[y][x-1].c===g.c&&G[y][x-2].c===g.c)||(y>1&&G[y-1][x].c===g.c&&G[y-2][x].c===g.c)); g.dy=-(N-y)*CS-200; G[y].push(g); } } sel=null; state='play'; combo=0; }
function find(){ var m=[],x,y; for(y=0;y<N;y++){ var run=1; for(x=1;x<=N;x++){ if(x<N&&G[y][x]&&G[y][x-1]&&G[y][x].c===G[y][x-1].c&&G[y][x].c>=0) run++; else { if(run>=3) m.push({cells:range(x-run,x,function(i){return [i,y];}),len:run,dir:'h'}); run=1; } } }
  for(x=0;x<N;x++){ var r2=1; for(y=1;y<=N;y++){ if(y<N&&G[y][x]&&G[y-1][x]&&G[y][x].c===G[y-1][x].c&&G[y][x].c>=0) r2++; else { if(r2>=3) m.push({cells:range(y-r2,y,function(i){return [x,i];}),len:r2,dir:'v'}); r2=1; } } } return m; }
function range(a,b,f){ var r=[]; for(var i=a;i<b;i++) r.push(f(i)); return r; }
function swap(a,b){ var tt=G[a[1]][a[0]]; G[a[1]][a[0]]=G[b[1]][b[0]]; G[b[1]][b[0]]=tt; }
function tryMove(a,b){ if(busy||state!=='play') return; if(Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])!==1) return; swap(a,b); anim.push({a:a,b:b,t:0}); var m=find();
  if(!m.length&&!(G[a[1]][a[0]].sp==='bomba'||G[b[1]][b[0]].sp==='bomba')){ busy=0.4; setTimeout(function(){ swap(a,b); anim.push({a:a,b:b,t:0}); K.tone(200,0.12,'square',0.08); },200); return; }
  moves--; combo=0; K.sfx('click'); busy=0.25; if(G[a[1]][a[0]].sp==='bomba'||G[b[1]][b[0]].sp==='bomba'){ var bp=G[a[1]][a[0]].sp==='bomba'?a:b, other=bp===a?b:a, col=G[other[1]][other[0]].c; setTimeout(function(){ colorBomb(bp,col); },200); } else setTimeout(function(){ resolve(a); },200); }
function colorBomb(p,col){ var kill=[[p[0],p[1]]]; for(var y=0;y<N;y++) for(var x=0;x<N;x++) if(G[y][x].c===col) kill.push([x,y]); K.sfx('power'); K.shake(10,0.4); clear(kill,null,[]); }
function resolve(pivot){ var m=find(); if(!m.length){ combo=0; busy=0; if(!hasMove()){ shuffle(); } checkEnd(); return; } combo++; var kill=[],spawn=[];
  m.forEach(function(g){ g.cells.forEach(function(c){ kill.push(c); }); if(g.len>=4){ var pc=g.cells.find(function(c){ return pivot&&c[0]===pivot[0]&&c[1]===pivot[1]; })||g.cells[1]; spawn.push({p:pc,c:G[pc[1]][pc[0]].c,sp:g.len>=5?'bomba':(g.dir==='h'?'fila':'col')}); } });
  clear(kill,pivot,spawn); }
function clear(kill,pivot,spawn){ var set={},extra=[]; kill.forEach(function(c){ set[c[0]+','+c[1]]=c; });
  var changed=true; while(changed){ changed=false; Object.keys(set).forEach(function(k){ var c=set[k],g=G[c[1]][c[0]]; if(!g||g.done) return; g.done=true; if(g.sp==='fila'){ for(var x=0;x<N;x++) if(!set[x+','+c[1]]){ set[x+','+c[1]]=[x,c[1]]; changed=true; } beams.push({y:c[1],l:0.35}); } if(g.sp==='col'){ for(var y=0;y<N;y++) if(!set[c[0]+','+y]){ set[c[0]+','+y]=[c[0],y]; changed=true; } beams.push({x:c[0],l:0.35}); } }); }
  var n=Object.keys(set).length,pts=n*20*combo; score+=pts; pops.push({txt:'+'+pts+(combo>1?' ¡x'+combo+'!':''),l:1}); K.tone(400+combo*90,0.12,'triangle',0.12); K.tone(600+combo*90,0.12,'sine',0.08,null,K.audio()?K.audio().currentTime+0.06:0);
  Object.keys(set).forEach(function(k){ var c=set[k],g=G[c[1]][c[0]]; K.burst(OX+c[0]*CS+CS/2,OY+c[1]*CS+CS/2,8,COL[g.c]||'#fff',220,0.5,6); G[c[1]][c[0]]=null; });
  spawn.forEach(function(s){ G[s.p[1]][s.p[0]]={c:s.sp==='bomba'?-1:s.c,sp:s.sp,y:0,dy:0,s:1.4}; });
  setTimeout(function(){ for(var x=0;x<N;x++){ var w=N-1; for(var y=N-1;y>=0;y--){ if(G[y][x]){ if(w!==y){ G[w][x]=G[y][x]; G[w][x].dy=(y-w)*CS; G[y][x]=null; } w--; } } for(var y2=w;y2>=0;y2--){ var g=rndG(); g.dy=-(w+1)*CS-40; G[y2][x]=g; } }
    for(var yy=0;yy<N;yy++) for(var xx=0;xx<N;xx++) if(G[yy][xx]) G[yy][xx].done=false; setTimeout(function(){ resolve(null); },260); },180); }
var beams=[];
function hasMove(){ for(var y=0;y<N;y++) for(var x=0;x<N;x++){ if(G[y][x].sp==='bomba') return true; var d=[[1,0],[0,1]]; for(var k=0;k<2;k++){ var nx=x+d[k][0],ny=y+d[k][1]; if(nx>=N||ny>=N) continue; swap([x,y],[nx,ny]); var ok=find().length>0; swap([x,y],[nx,ny]); if(ok) return [[x,y],[nx,ny]]; } } return false; }
function shuffle(){ var all=[]; G.forEach(function(r){ r.forEach(function(g){ all.push(g); }); }); do{ all.sort(function(){ return Math.random()-0.5; }); for(var i=0;i<all.length;i++){ G[Math.floor(i/N)][i%N]=all[i]; all[i].dy=-30; } } while(find().length||!hasMove()); pops.push({txt:'Mezclando…',l:1}); }
function checkEnd(){ if(score>=target){ state='win'; K.sfx('win'); K.burst(300,450,80,'#ffd23f',500,1.2,8); var b=K.best('gm-lvl',lvl); setTimeout(function(){ K.menu({big:'💎',title:'¡Nivel '+lvl+' superado!',text:'Puntos: <b>'+score+'</b> con '+moves+' movimientos de sobra.',btn:'▶ Nivel '+(lvl+1),onPlay:function(){ reset(lvl+1); }}); },700); }
  else if(moves<=0){ state='lose'; K.sfx('lose'); setTimeout(function(){ K.menu({big:'🔮',title:'Sin movimientos',text:'Puntos: '+score+' de '+target+'. ¡Casi!',btn:'↻ Reintentar nivel '+lvl,onPlay:function(){ reset(lvl); }}); },600); } }
function cellAt(p){ var x=Math.floor((p.x-OX)/CS),y=Math.floor((p.y-OY)/CS); return x>=0&&y>=0&&x<N&&y<N?[x,y]:null; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; ai=false; var c=cellAt(K.pos(e)); if(!c) return; hintT=0; if(sel&&Math.abs(sel[0]-c[0])+Math.abs(sel[1]-c[1])===1){ tryMove(sel,c); sel=null; return; } sel=c; drag={c:c,p:K.pos(e)}; K.tone(700,0.03,'sine',0.06); });
cv.addEventListener('pointermove',function(e){ if(!drag) return; var p=K.pos(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y; if(Math.max(Math.abs(dx),Math.abs(dy))>CS*0.4){ var c=drag.c,b=Math.abs(dx)>Math.abs(dy)?[c[0]+Math.sign(dx),c[1]]:[c[0],c[1]+Math.sign(dy)]; if(b[0]>=0&&b[1]>=0&&b[0]<N&&b[1]<N) tryMove(c,b); drag=null; sel=null; } });
window.addEventListener('pointerup',function(){ drag=null; });
function gem(x,y,g,s){ var c=g.c<0?'#fff':COL[g.c],r=CS*0.36*s; ctx.save(); ctx.translate(x,y); ctx.shadowColor=c; ctx.shadowBlur=12; var gr=ctx.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r*1.2); gr.addColorStop(0,'#fff'); gr.addColorStop(0.35,c); gr.addColorStop(1,shade(c)); ctx.fillStyle=gr; ctx.beginPath();
  if(g.c<0){ for(var i=0;i<12;i++){ var a=i/12*Math.PI*2+t*2; ctx.lineTo(Math.cos(a)*r*(i%2?0.6:1.05),Math.sin(a)*r*(i%2?0.6:1.05)); } ctx.closePath(); ctx.fill(); var rb=ctx.createConicGradient?ctx.createConicGradient(t,0,0):null; if(rb){ COL.forEach(function(cc,i){ rb.addColorStop(i/6,cc); }); rb.addColorStop(1,COL[0]); ctx.fillStyle=rb; ctx.beginPath(); ctx.arc(0,0,r*0.5,0,7); ctx.fill(); } ctx.restore(); return; }
  var sh=SH[g.c]; if(sh==='heart'){ ctx.moveTo(0,r*0.9); ctx.bezierCurveTo(-r*1.4,-r*0.1,-r*0.6,-r*1.1,0,-r*0.4); ctx.bezierCurveTo(r*0.6,-r*1.1,r*1.4,-r*0.1,0,r*0.9); }
  else if(sh==='drop'){ ctx.moveTo(0,-r); ctx.bezierCurveTo(r*0.9,0,r*0.9,r,0,r); ctx.bezierCurveTo(-r*0.9,r,-r*0.9,0,0,-r); }
  else if(sh==='star'){ for(var k=0;k<10;k++){ var a2=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.48:r; ctx.lineTo(Math.cos(a2)*rr,Math.sin(a2)*rr); } }
  else if(sh==='leaf'){ for(var q=0;q<6;q++){ var a3=q/6*Math.PI*2; ctx.lineTo(Math.cos(a3)*r,Math.sin(a3)*r); } }
  else if(sh==='diamond'){ ctx.moveTo(0,-r); ctx.lineTo(r*0.85,-r*0.25); ctx.lineTo(0,r); ctx.lineTo(-r*0.85,-r*0.25); }
  else { ctx.arc(0,0,r,0,7); } ctx.closePath(); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-r*0.3,-r*0.4,r*0.22,r*0.12,-0.6,0,7); ctx.fill();
  if(g.sp==='fila'||g.sp==='col'){ ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.beginPath(); if(g.sp==='fila'){ ctx.moveTo(-r,0); ctx.lineTo(r,0); } else { ctx.moveTo(0,-r); ctx.lineTo(0,r); } ctx.stroke(); }
  ctx.restore(); }
function shade(c){ var n=parseInt(c.slice(1),16); return 'rgb('+((n>>16)*0.4|0)+','+(((n>>8)&255)*0.4|0)+','+((n&255)*0.4|0)+')'; }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,760); g.addColorStop(0,'#3a0b6b'); g.addColorStop(1,'#0b1a4a'); ctx.fillStyle=g; ctx.fillRect(0,0,600,760);
  for(var i=0;i<20;i++){ ctx.fillStyle='rgba(255,255,255,'+(0.2+0.2*Math.sin(t*2+i))+')'; ctx.fillRect((i*131)%600,(i*71)%140,3,3); }
  K.text(ctx,'Nivel '+(lvl||1),300,30,26,'#ffd23f'); ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,28,52,544,80,16); ctx.fill(); K.text(ctx,String(score||0),120,84,34,'#fff'); K.text(ctx,'puntos',120,112,14,'rgba(255,255,255,.6)','center','Nunito,sans-serif');
  K.text(ctx,String(moves||0),480,84,34,'#22e4ff'); K.text(ctx,'movimientos',480,112,14,'rgba(255,255,255,.6)','center','Nunito,sans-serif');
  ctx.fillStyle='rgba(0,0,0,.4)'; K.rr(ctx,210,70,180,20,10); ctx.fill(); var pr=Math.min(1,(score||0)/(target||1)); var pg=ctx.createLinearGradient(210,0,390,0); pg.addColorStop(0,'#ff3d6e'); pg.addColorStop(1,'#ffd23f'); ctx.fillStyle=pg; K.rr(ctx,210,70,Math.max(20,180*pr),20,10); ctx.fill(); K.text(ctx,'Meta '+(target||0),300,108,14,'#fff','center','Nunito,sans-serif');
  ctx.save(); K.applyShake(ctx,dt); ctx.fillStyle='rgba(0,0,0,.35)'; K.rr(ctx,OX-8,OY-8,N*CS+16,N*CS+16,20); ctx.fill();
  for(var y=0;y<N;y++) for(var x=0;x<N;x++){ ctx.fillStyle=(x+y)%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.03)'; ctx.fillRect(OX+x*CS,OY+y*CS,CS,CS); }
  if(sel){ ctx.strokeStyle='#ffd23f'; ctx.lineWidth=4; K.rr(ctx,OX+sel[0]*CS+3,OY+sel[1]*CS+3,CS-6,CS-6,12); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(OX,OY,N*CS,N*CS); ctx.clip(); if(G) for(var yy=0;yy<N;yy++) for(var xx=0;xx<N;xx++){ var gg=G[yy][xx]; if(!gg) continue; gg.dy*=Math.pow(0.0005,dt); if(Math.abs(gg.dy)<0.5) gg.dy=0; gg.s+=(1-gg.s)*dt*8; var bob=hintT>5&&hintMv&&((hintMv[0][0]===xx&&hintMv[0][1]===yy)||(hintMv[1][0]===xx&&hintMv[1][1]===yy))?Math.sin(t*10)*4:0; gem(OX+xx*CS+CS/2,OY+yy*CS+CS/2+gg.dy+bob,gg,gg.s); } ctx.restore();
  beams.forEach(function(b){ ctx.fillStyle='rgba(255,255,255,'+b.l*2+')'; if(b.y!=null) ctx.fillRect(OX,OY+b.y*CS+CS*0.35,N*CS,CS*0.3); else ctx.fillRect(OX+b.x*CS+CS*0.35,OY,CS*0.3,N*CS); b.l-=dt; }); beams=beams.filter(function(b){ return b.l>0; });
  K.drawParts(ctx); ctx.restore(); for(var p=pops.length-1;p>=0;p--){ var o=pops[p]; ctx.globalAlpha=Math.min(1,o.l*2); K.text(ctx,o.txt,300,OY+N*CS/2-(1-o.l)*80,40,'#ffd23f'); ctx.globalAlpha=1; o.l-=dt; if(o.l<=0) pops.splice(p,1); }
  K.text(ctx,'4 en línea = gema rayo · 5 = estrella arcoíris',300,OY+N*CS+30,15,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); }
var hintMv=null;
K.loop(function(dt){ t+=dt; if(busy>0) busy-=dt; if(state==='play'&&!busy){ hintT+=dt; if(hintT>5&&!hintMv) hintMv=hasMove(); } if(hintT<5) hintMv=null;
  if(ai&&state==='play'&&busy<=0&&Math.random()<dt*1.5){ var mv=hasMove(); if(mv) tryMove(mv[0],mv[1]); }
  K.stepParts(dt,300); draw(dt); });
reset(1); state='menu';
K.menu({big:'💎',title:'Gemas Mágicas',text:'Intercambia gemas vecinas para alinear 3 o más del mismo color. Alcanza la meta de puntos antes de quedarte sin movimientos. ¡Encadena combos!',onPlay:function(){ reset(Math.max(1,(K.load('best-gm-lvl',0)||0)+1)); },hint:'Arrastra una gema o toca dos gemas vecinas'});
if(K.demo) setTimeout(function(){ ai=true; reset(1); },80);
window.__g={get score(){return score;},get moves(){return moves;},hasMove:hasMove,tryMove:tryMove,get state(){return state;}};
})();
