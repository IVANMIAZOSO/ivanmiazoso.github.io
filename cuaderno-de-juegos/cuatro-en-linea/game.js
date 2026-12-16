// Cuatro en Línea — contra la IA (minimax) o 2 jugadores. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,700,700);
var C=7,R=6,B,turn,state='menu',mode=1,diff=4,hover=3,anim=null,win=null,score=[0,0],t=0,thinking=false;
var X0=70,Y0=150,S=80,COL=['#ff3d6e','#ffd23f'];
function reset(){ B=[]; for(var r=0;r<R;r++) B.push(new Array(C).fill(0)); turn=1; win=null; anim=null; state='play'; }
function drop(b,c,p){ for(var r=R-1;r>=0;r--) if(!b[r][c]){ b[r][c]=p; return r; } return -1; }
function check(b){ for(var r=0;r<R;r++) for(var c=0;c<C;c++){ var p=b[r][c]; if(!p) continue; var dd=[[0,1],[1,0],[1,1],[1,-1]]; for(var i=0;i<4;i++){ var d=dd[i],cells=[[r,c]]; for(var k=1;k<4;k++){ var rr=r+d[0]*k,cc=c+d[1]*k; if(rr<0||rr>=R||cc<0||cc>=C||b[rr][cc]!==p) break; cells.push([rr,cc]); } if(cells.length===4) return {p:p,cells:cells}; } } return null; }
function full(b){ return b[0].every(function(x){ return x; }); }
function evalW(w,p){ var me=0,op=0,em=0; w.forEach(function(x){ if(x===p) me++; else if(x) op++; else em++; }); if(me===4) return 1000; if(me===3&&em===1) return 6; if(me===2&&em===2) return 2; if(op===3&&em===1) return -5; return 0; }
function heur(b,p){ var s=0; for(var r=0;r<R;r++) if(b[r][3]===p) s+=3; for(r=0;r<R;r++) for(var c=0;c<C;c++){ [[0,1],[1,0],[1,1],[1,-1]].forEach(function(d){ var w=[]; for(var k=0;k<4;k++){ var rr=r+d[0]*k,cc=c+d[1]*k; if(rr<0||rr>=R||cc<0||cc>=C) return; w.push(b[rr][cc]); } s+=evalW(w,p); }); } return s; }
var ORDER=[3,2,4,1,5,0,6];
function mm(b,depth,a,be,maxi,p){ var w=check(b); if(w) return w.p===p?100000+depth:-100000-depth; if(full(b)||depth===0) return heur(b,p);
  if(maxi){ var v=-1e9; for(var i=0;i<7;i++){ var c=ORDER[i]; if(b[0][c]) continue; var r=drop(b,c,p); v=Math.max(v,mm(b,depth-1,a,be,false,p)); b[r][c]=0; a=Math.max(a,v); if(a>=be) break; } return v; }
  else { var v2=1e9; for(var j=0;j<7;j++){ var c2=ORDER[j]; if(b[0][c2]) continue; var r2=drop(b,c2,3-p); v2=Math.min(v2,mm(b,depth-1,a,be,true,p)); b[r2][c2]=0; be=Math.min(be,v2); if(a>=be) break; } return v2; } }
function ai(){ var best=-1e10,bc=3; ORDER.forEach(function(c){ if(B[0][c]) return; var r=drop(B,c,2),v=mm(B,diff,-1e9,1e9,false,2)+Math.random(); B[r][c]=0; if(v>best){ best=v; bc=c; } }); if(diff<=1&&Math.random()<0.3){ var ok=ORDER.filter(function(c){ return !B[0][c]; }); bc=ok[Math.floor(Math.random()*ok.length)]; } return bc; }
function play(c){ if(state!=='play'||anim||B[0][c]) return; var r=drop(B,c,turn); B[r][c]=0; anim={c:c,r:r,y:Y0-S,p:turn,v:0}; K.tone(400,0.05,'triangle',0.08); }
function land(){ B[anim.r][anim.c]=anim.p; K.tone(200,0.08,'square',0.1); anim=null; win=check(B);
  if(win){ state='over'; score[win.p-1]++; K.sfx(mode===1&&win.p===2?'lose':'win'); win.cells.forEach(function(q){ K.burst(X0+q[1]*S+S/2,Y0+q[0]*S+S/2,16,COL[win.p-1],250,0.6,6); }); end(mode===1?(win.p===1?'¡Has ganado!':'Gana la IA'):(win.p===1?'¡Gana Rojo!':'¡Gana Amarillo!')); return; }
  if(full(B)){ state='over'; end('¡Empate!'); return; } turn=3-turn; if(mode===1&&turn===2){ thinking=true; setTimeout(function(){ thinking=false; if(state==='play') play(ai()); },350); } }
function end(msg){ if(mode===1&&win&&win.p===1) K.best('c4w',(+K.load('c4wins')||0)+1); if(mode===1&&win&&win.p===1) K.save('c4wins',(+K.load('c4wins')||0)+1); setTimeout(function(){ K.menu({big:'🔴',title:msg,text:'Marcador: <b>'+score[0]+' – '+score[1]+'</b>',btn:'↻ Otra partida',extra:opts(),onPlay:reset}); },1300); }
function opts(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-c4m="1">vs IA</button><button class="btn2'+(mode===2?' on':'')+'" data-c4m="2">2 jugadores</button></div><div class="modes"><button class="btn2'+(diff===1?' on':'')+'" data-c4d="1">Fácil</button><button class="btn2'+(diff===4?' on':'')+'" data-c4d="4">Normal</button><button class="btn2'+(diff===5?' on':'')+'" data-c4d="5">Difícil</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-c4m],[data-c4d]'); if(!b) return; if(b.dataset.c4m){ mode=+b.dataset.c4m; score=[0,0]; document.querySelectorAll('[data-c4m]').forEach(function(x){ x.classList.toggle('on',x===b); }); } else { diff=+b.dataset.c4d; document.querySelectorAll('[data-c4d]').forEach(function(x){ x.classList.toggle('on',x===b); }); } });
function colAt(p){ return Math.floor((p.x-X0)/S); }
cv.addEventListener('pointermove',function(e){ var c=colAt(K.pos(e)); if(c>=0&&c<C) hover=c; });
cv.addEventListener('pointerdown',function(e){ if(!K.playing||thinking||(mode===1&&turn===2)) return; var c=colAt(K.pos(e)); if(c>=0&&c<C){ hover=c; play(c); } });
K.on('ArrowLeft',function(){ hover=Math.max(0,hover-1); }); K.on('ArrowRight',function(){ hover=Math.min(6,hover+1); }); K.on('Space',function(){ if(K.playing&&!thinking&&!(mode===1&&turn===2)) play(hover); }); K.on('Enter',function(){ if(K.playing&&!thinking&&!(mode===1&&turn===2)) play(hover); });
for(var i=1;i<=7;i++)(function(i){ K.on('Digit'+i,function(){ if(K.playing&&!thinking&&!(mode===1&&turn===2)){ hover=i-1; play(i-1); } }); })(i);
function disc(x,y,p,s){ var g=ctx.createRadialGradient(x-10,y-10,4,x,y,34*(s||1)); g.addColorStop(0,'#fff'); g.addColorStop(0.25,COL[p-1]); g.addColorStop(1,p===1?'#8a0f33':'#a77a00'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,33*(s||1),0,7); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(x,y,22*(s||1),0,7); ctx.stroke(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,700); g.addColorStop(0,'#5b2bd9'); g.addColorStop(1,'#1a0b52'); ctx.fillStyle=g; ctx.fillRect(0,0,700,700);
  if(!B) return; if(anim){ anim.v+=2600*dt; anim.y+=anim.v*dt; var ty=Y0+anim.r*S+S/2; if(anim.y>=ty){ anim.y=ty; land(); } }
  if(state==='play'&&!anim&&!(mode===1&&turn===2)) disc(X0+hover*S+S/2,Y0-50+Math.sin(t*5)*4,turn,0.9);
  for(var r=0;r<R;r++) for(var c=0;c<C;c++) if(B[r][c]) disc(X0+c*S+S/2,Y0+r*S+S/2,B[r][c]); if(anim) disc(X0+anim.c*S+S/2,anim.y,anim.p);
  ctx.save(); ctx.beginPath(); K.rr(ctx,X0-14,Y0-14,C*S+28,R*S+28,24); for(r=0;r<R;r++) for(c=0;c<C;c++){ ctx.moveTo(X0+c*S+S/2+34,Y0+r*S+S/2); ctx.arc(X0+c*S+S/2,Y0+r*S+S/2,34,0,7,true); } ctx.fillStyle='#2f6bff'; ctx.fill('evenodd'); ctx.restore();
  ctx.strokeStyle='#7fb0ff'; ctx.lineWidth=4; K.rr(ctx,X0-14,Y0-14,C*S+28,R*S+28,24); ctx.stroke();
  if(win){ ctx.strokeStyle='#fff'; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(X0+win.cells[0][1]*S+S/2,Y0+win.cells[0][0]*S+S/2); ctx.lineTo(X0+win.cells[3][1]*S+S/2,Y0+win.cells[3][0]*S+S/2); ctx.stroke(); }
  K.drawParts(ctx); var who=mode===1?(turn===1?'Tu turno':'La IA piensa…'):(turn===1?'Turno de Rojo':'Turno de Amarillo'); K.text(ctx,state==='play'?who:'',350,40,28,COL[turn-1]); K.text(ctx,score[0]+' – '+score[1],350,676,22,'#fff'); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🔴',title:'Cuatro en Línea',text:'Deja caer fichas por las columnas. Gana quien alinee 4 en horizontal, vertical o diagonal. Juega contra una IA con 3 niveles o con un amigo en el mismo dispositivo.',extra:opts(),onPlay:reset,hint:'Toca/clic en una columna · ← → y Espacio · teclas 1-7'});
window.__g={get state(){return state;},play:play,get turn(){return turn;},get board(){return B;}};
})();
