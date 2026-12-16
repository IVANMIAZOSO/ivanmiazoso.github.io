// Cascada de Bloques — puzle de piezas que caen. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
var W=10,H=20,S=34,BX=20,BY=40;
var SH={I:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],O:[[1,1],[1,1]],T:[[0,1,0],[1,1,1],[0,0,0]],S:[[0,1,1],[1,1,0],[0,0,0]],Z:[[1,1,0],[0,1,1],[0,0,0]],J:[[1,0,0],[1,1,1],[0,0,0]],L:[[0,0,1],[1,1,1],[0,0,0]]};
var COL={I:'#22e4ff',O:'#ffd23f',T:'#b24bff',S:'#3dff8b',Z:'#ff3d6e',J:'#3a7bff',L:'#ff9a2e'};
var board,cur,bag,next,hold,canHold,score,lines,level,dropT,lockT,lockN,clearing,clearT,over=true,ai=false,aiT=0,aiPlan=null,combo,t=0,pops=[];
function rot(m){ var n=m.length,r=[]; for(var y=0;y<n;y++){ r.push([]); for(var x=0;x<n;x++) r[y].push(m[n-1-x][y]); } return r; }
function newBag(){ var b=Object.keys(SH); for(var i=b.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tt=b[i]; b[i]=b[j]; b[j]=tt; } return b; }
function take(){ while(next.length<4){ if(!bag.length) bag=newBag(); next.push(bag.pop()); } return next.shift(); }
function piece(k){ var m=SH[k]; return {k:k,m:m,x:Math.floor((W-m.length)/2),y:k==='I'?-1:0}; }
function fits(m,px,py){ for(var y=0;y<m.length;y++) for(var x=0;x<m.length;x++) if(m[y][x]){ var bx=px+x,by=py+y; if(bx<0||bx>=W||by>=H) return false; if(by>=0&&board[by][bx]) return false; } return true; }
function spawn(k){ cur=piece(k||take()); lockT=0; lockN=0; if(!fits(cur.m,cur.x,cur.y)) gameOver(); aiPlan=null; }
function reset(){ board=[]; for(var y=0;y<H;y++) board.push(new Array(W).fill(0)); bag=[]; next=[]; hold=null; canHold=true; score=0; lines=0; level=1; dropT=0; combo=-1; clearing=null; over=false; spawn(); }
function grav(){ return Math.max(0.04,0.85*Math.pow(0.82,level-1)); }
function move(dx){ if(over||clearing) return; if(fits(cur.m,cur.x+dx,cur.y)){ cur.x+=dx; touchLock(); K.tone(420,0.03,'triangle',0.06); } }
function touchLock(){ if(!fits(cur.m,cur.x,cur.y+1)&&lockN<15){ lockT=0; lockN++; } }
function rotate(dir){ if(over||clearing||cur.k==='O') return; var m=cur.m; m=dir>0?rot(m):rot(rot(rot(m))); var kicks=[[0,0],[-1,0],[1,0],[0,-1],[-2,0],[2,0],[-1,-1],[1,-1]];
  for(var i=0;i<kicks.length;i++) if(fits(m,cur.x+kicks[i][0],cur.y+kicks[i][1])){ cur.m=m; cur.x+=kicks[i][0]; cur.y+=kicks[i][1]; touchLock(); K.tone(620,0.04,'square',0.05); return; } }
function soft(){ if(over||clearing) return; if(fits(cur.m,cur.x,cur.y+1)){ cur.y++; score+=1; dropT=0; } }
function ghostY(){ var y=cur.y; while(fits(cur.m,cur.x,y+1)) y++; return y; }
function hard(){ if(over||clearing) return; var gy=ghostY(); score+=2*(gy-cur.y); cur.y=gy; K.shake(5,0.15); lock(); }
function doHold(){ if(over||clearing||!canHold) return; var k=cur.k; if(hold){ var h=hold; hold=k; spawn(h); } else { hold=k; spawn(); } canHold=false; K.sfx('click'); }
function lock(){ var m=cur.m; for(var y=0;y<m.length;y++) for(var x=0;x<m.length;x++) if(m[y][x]){ var by=cur.y+y; if(by<0){ gameOver(); return; } board[by][cur.x+x]=cur.k; }
  K.tone(160,0.08,'square',0.1); var full=[]; for(var yy=0;yy<H;yy++) if(board[yy].every(function(c){return c;})) full.push(yy);
  canHold=true; if(full.length){ clearing=full; clearT=0.28; combo++; var pts=[0,100,300,500,800][full.length]*level+(combo>0?50*combo*level:0); score+=pts; lines+=full.length;
    full.forEach(function(r){ for(var x=0;x<W;x++) K.burst(BX+x*S+17,BY+r*S+17,4,COL[board[r][x]],260,0.6,6); });
    pops.push({txt:(full.length===4?'¡CASCADA! ':full.length===3?'¡Triple! ':full.length===2?'¡Doble! ':'')+'+'+pts,y:BY+full[0]*S,l:1.2}); if(full.length>=3) K.sfx('win'); else K.sfx('coin');
    var nl=Math.floor(lines/10)+1; if(nl>level){ level=nl; K.sfx('power'); pops.push({txt:'Nivel '+level+' ⚡',y:300,l:1.5}); } }
  else { combo=-1; spawn(); } }
function gameOver(){ if(over) return; over=true; K.sfx('lose'); K.shake(12,0.5); var b=K.best('cb',score); setTimeout(function(){ K.menu({big:'🧱',title:'Fin de la partida',text:'Puntos: <b>'+score+'</b> · Líneas: '+lines+' · Nivel '+level+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Jugar otra vez',onPlay:start}); },600); }
function start(){ ai=false; reset(); }
// IA sencilla para la demo: prueba todas las posiciones y elige la mejor
function evalBoard(bd){ var hs=[],holes=0,agg=0,bump=0; for(var x=0;x<W;x++){ var h=0; for(var y=0;y<H;y++) if(bd[y][x]){ h=H-y; break; } hs.push(h); agg+=h; var seen=false; for(var y2=0;y2<H;y2++){ if(bd[y2][x]) seen=true; else if(seen) holes++; } }
  for(var i=0;i<W-1;i++) bump+=Math.abs(hs[i]-hs[i+1]); return -0.51*agg-0.36*holes*2-0.18*bump; }
function plan(){ var best=null,bs=-1e9,m=cur.m; for(var r=0;r<4;r++){ for(var x=-2;x<W;x++){ if(!fits(m,x,cur.y)) continue; var y=cur.y; while(fits(m,x,y+1)) y++; var bd=board.map(function(row){return row.slice();}); var ok=true;
      for(var yy=0;yy<m.length;yy++) for(var xx=0;xx<m.length;xx++) if(m[yy][xx]){ if(y+yy<0) ok=false; else bd[y+yy][x+xx]=1; } if(!ok) continue; var cl=0; for(var q=0;q<H;q++) if(bd[q].every(function(c){return c;})){ cl++; bd.splice(q,1); bd.unshift(new Array(W).fill(0)); }
      var s=evalBoard(bd)+cl*0.76*2; if(s>bs){ bs=s; best={m:m,x:x}; } } m=rot(m); } return best; }
[['ArrowLeft',function(){move(-1);}],['KeyA',function(){move(-1);}],['ArrowRight',function(){move(1);}],['KeyD',function(){move(1);}],['ArrowUp',function(){rotate(1);}],['KeyX',function(){rotate(1);}],['KeyW',function(){rotate(1);}],['KeyZ',function(){rotate(-1);}],
 ['ArrowDown',function(){soft();}],['KeyS',function(){soft();}],['Space',function(){hard();}],['KeyC',function(){doHold();}],['ShiftLeft',function(){doHold();}]].forEach(function(a){ K.on(a[0],function(){ if(K.playing){ ai=false; a[1](); } }); });
var das={};
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'⟳',k:'ArrowUp'},{l:'▼',k:'ArrowDown',pos:'r'},{l:'⤓',k:'Space'}]);
cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(p.x>390&&p.y>250&&p.y<400) doHold(); });
function blk(x,y,c,a){ ctx.globalAlpha=a==null?1:a; var g=ctx.createLinearGradient(x,y,x+S,y+S); g.addColorStop(0,'#fff'); g.addColorStop(0.18,c); g.addColorStop(1,shade(c)); ctx.fillStyle=g; K.rr(ctx,x+1.5,y+1.5,S-3,S-3,6); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.35)'; K.rr(ctx,x+6,y+5,S-12,6,3); ctx.fill(); ctx.globalAlpha=1; }
function shade(c){ var n=parseInt(c.slice(1),16),r=(n>>16)*0.55,g=((n>>8)&255)*0.55,b=(n&255)*0.55; return 'rgb('+(r|0)+','+(g|0)+','+(b|0)+')'; }
function mini(k,x,y,s){ var m=SH[k],n=m.length; for(var yy=0;yy<n;yy++) for(var xx=0;xx<n;xx++) if(m[yy][xx]){ ctx.fillStyle=COL[k]; K.rr(ctx,x+xx*s-n*s/2,y+yy*s-n*s/2+(k==='I'?s/2:0),s-2,s-2,4); ctx.fill(); } }
function panel(x,y,w,h,title){ ctx.fillStyle='rgba(255,255,255,.07)'; K.rr(ctx,x,y,w,h,16); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.18)'; ctx.lineWidth=2; ctx.stroke(); K.text(ctx,title,x+w/2,y+20,18,'#ffd23f'); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,860); g.addColorStop(0,'#1a0b3d'); g.addColorStop(1,'#06233f'); ctx.fillStyle=g; ctx.fillRect(0,0,600,860);
  for(var i=0;i<14;i++){ var yy=(i*97+t*30)%900-40, xx=(i*173)%600; ctx.fillStyle='hsla('+(i*40)+',90%,60%,.08)'; ctx.fillRect(xx,yy,26,26); }
  ctx.save(); K.applyShake(ctx,dt); ctx.fillStyle='rgba(0,0,0,.45)'; K.rr(ctx,BX-6,BY-6,W*S+12,H*S+12,14); ctx.fill(); ctx.strokeStyle='#b24bff'; ctx.lineWidth=3; ctx.shadowColor='#b24bff'; ctx.shadowBlur=18; ctx.stroke(); ctx.shadowBlur=0;
  ctx.strokeStyle='rgba(255,255,255,.04)'; ctx.lineWidth=1; for(var x=1;x<W;x++){ ctx.beginPath(); ctx.moveTo(BX+x*S,BY); ctx.lineTo(BX+x*S,BY+H*S); ctx.stroke(); }
  if(board) for(var y=0;y<H;y++) for(var x2=0;x2<W;x2++) if(board[y][x2]){ var fl=clearing&&clearing.indexOf(y)>=0; blk(BX+x2*S,BY+y*S,fl?'#ffffff':COL[board[y][x2]],fl?0.5+0.5*Math.sin(t*40):1); }
  if(cur&&!over&&!clearing){ var gy=ghostY(),m=cur.m; for(var yy2=0;yy2<m.length;yy2++) for(var xx2=0;xx2<m.length;xx2++) if(m[yy2][xx2]){ if(gy+yy2>=0){ ctx.strokeStyle=COL[cur.k]; ctx.globalAlpha=0.5; ctx.lineWidth=2; K.rr(ctx,BX+(cur.x+xx2)*S+3,BY+(gy+yy2)*S+3,S-6,S-6,6); ctx.stroke(); ctx.globalAlpha=1; }
      if(cur.y+yy2>=0) blk(BX+(cur.x+xx2)*S,BY+(cur.y+yy2)*S,COL[cur.k]); } }
  K.drawParts(ctx); ctx.restore();
  panel(380,30,200,210,'SIGUIENTE'); if(next) for(var n=0;n<3;n++) mini(next[n],480,85+n*58,n?18:24);
  panel(380,255,200,130,'GUARDAR (C)'); if(hold) mini(hold,480,325,24); else K.text(ctx,'toca aquí',480,325,16,'rgba(255,255,255,.4)');
  panel(380,400,200,320,'MARCADOR'); K.text(ctx,String(score||0),480,470,40,'#fff'); K.text(ctx,'puntos',480,500,15,'rgba(255,255,255,.6)');
  K.text(ctx,'Líneas '+(lines||0),480,550,24,'#22e4ff'); K.text(ctx,'Nivel '+(level||1),480,595,24,'#3dff8b'); K.text(ctx,'Récord '+(K.load('best-cb',0)||0),480,640,20,'#ffd23f');
  if(combo>0) K.text(ctx,'Combo x'+combo,480,685,20,'#ff3d6e');
  for(var p=pops.length-1;p>=0;p--){ var o=pops[p]; ctx.globalAlpha=Math.min(1,o.l); K.text(ctx,o.txt,BX+W*S/2,o.y-(1.2-o.l)*60,32,'#ffd23f'); ctx.globalAlpha=1; }
  if(!K.isTouch){ K.text(ctx,'← → mover · ↑ girar · ↓ bajar · Espacio soltar · C guardar',300,800,16,'rgba(255,255,255,.55)','center','Nunito,sans-serif'); } }
var rep={l:0,r:0,d:0};
K.loop(function(dt){ t+=dt; for(var p=pops.length-1;p>=0;p--){ pops[p].l-=dt; if(pops[p].l<=0) pops.splice(p,1); } K.stepParts(dt,300);
  if(!over&&K.playing||(!over&&ai)){
    if(clearing){ clearT-=dt; if(clearT<=0){ clearing.sort(function(a,b){return a-b;}).forEach(function(r){ board.splice(r,1); board.unshift(new Array(W).fill(0)); }); clearing=null; spawn(); } }
    else { if(ai){ aiT-=dt; if(!aiPlan) aiPlan=plan(); if(aiT<=0&&aiPlan){ cur.m=aiPlan.m; cur.x=aiPlan.x; aiT=0.32; hard(); } }
      [['l','ArrowLeft','KeyA',-1],['r','ArrowRight','KeyD',1]].forEach(function(a){ if(K.down(a[1],a[2])){ rep[a[0]]+=dt; if(rep[a[0]]>0.17){ rep[a[0]]-=0.05; move(a[3]); } } else rep[a[0]]=0; });
      if(K.down('ArrowDown','KeyS')){ rep.d+=dt; if(rep.d>0.05){ rep.d=0; soft(); } }
      dropT+=dt; if(dropT>=grav()){ dropT=0; if(fits(cur.m,cur.x,cur.y+1)) cur.y++; }
      if(!fits(cur.m,cur.x,cur.y+1)){ lockT+=dt; if(lockT>0.5) lock(); } } }
  draw(dt); });
reset(); over=true; K.menu({big:'🧱',title:'Cascada de Bloques',text:'Encaja las piezas que caen y completa líneas. Cuantas más líneas a la vez, más puntos. Cada 10 líneas sube la velocidad.',btn:'▶ Jugar',onPlay:start,hint:'Flechas · Espacio para soltar · C para guardar pieza'});
if(K.demo) setTimeout(function(){ reset(); ai=true; },80);
window.__g={get score(){return score;},get lines(){return lines;},get over(){return over;}};
})();
