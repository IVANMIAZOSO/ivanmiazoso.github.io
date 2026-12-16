// Suma Diez — selecciona números que sumen 10 antes de que se llene el tablero. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,560,800);
var C=7,R=9,S=72,X0=28,Y0=130,G,sel=[],score,state='menu',t=0,addT,rate,TARGET=10;
var COLS=['','#ff3d6e','#ff7a3d','#ffb23d','#ffe03d','#9dff3d','#3dffb0','#3dd2ff','#5c7cff','#b45cff'];
function reset(){ G=[]; for(var r=0;r<R;r++){ G.push(new Array(C).fill(0)); } for(r=R-3;r<R;r++) for(var c=0;c<C;c++) G[r][c]=K.ri(1,9); sel=[]; score=0; addT=0; rate=9; state='play'; }
function sum(){ return sel.reduce(function(a,s){ return a+G[s[0]][s[1]]; },0); }
function gravity(){ for(var c=0;c<C;c++){ var col=[]; for(var r=R-1;r>=0;r--) if(G[r][c]) col.push(G[r][c]); for(r=R-1;r>=0;r--) G[r][c]=col[R-1-r]||0; } }
function addRow(){ for(var c=0;c<C;c++) if(G[0][c]){ over(); return; } G.shift(); var row=[]; for(c=0;c<C;c++) row.push(K.ri(1,9)); G.push(row); sel=[]; K.tone(120,0.12,'square',0.1); }
function over(){ state='over'; K.sfx('lose'); var b=K.best('s10',score); K.menu({big:'🔟',title:'¡Tablero lleno!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); }
function tap(r,c){ if(!G[r][c]) return; var i=sel.findIndex(function(s){ return s[0]===r&&s[1]===c; }); if(i>=0){ sel.splice(i,1); K.tone(300,0.04,'sine',0.1); return; } sel.push([r,c]); var s=sum(); K.tone(300+s*40,0.05,'sine',0.12);
  if(s===TARGET){ var n=sel.length; score+=n*n*10; sel.forEach(function(q){ K.burst(X0+q[1]*S+S/2,Y0+q[0]*S+S/2,14,COLS[G[q[0]][q[1]]],200,0.6,5); G[q[0]][q[1]]=0; }); sel=[]; gravity(); K.sfx('coin'); rate=Math.max(4,rate-0.15); if(G.every(function(row){ return row.every(function(x){return !x;}); })){ score+=500; K.sfx('win'); } }
  else if(s>TARGET){ sel=[]; K.tone(140,0.15,'sawtooth',0.1); } }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||state!=='play') return; var p=K.pos(e),c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S); if(c>=0&&c<C&&r>=0&&r<R) tap(r,c); });
K.on('Space',function(){ if(K.playing&&state==='play'){ addRow(); score+=5; } });
function step(dt){ addT+=dt; if(addT>=rate){ addT=0; addRow(); } }
function draw(){ K.base(); var g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,'#10213f'); g.addColorStop(1,'#2b0f3f'); ctx.fillStyle=g; ctx.fillRect(0,0,560,800); if(!G) return;
  K.text(ctx,score+' pts',30,40,30,'#ffd23f','left'); var s=sum(); K.text(ctx,'Suma: '+s+' / 10',530,40,26,s?'#22e4ff':'#fff','right');
  ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(30,80,500,12); ctx.fillStyle=addT/rate>0.75?'#ff3d6e':'#3dff8b'; ctx.fillRect(30,80,500*addT/rate,12); K.text(ctx,'nueva fila (Espacio: adelantarla)',280,110,14,'rgba(255,255,255,.6)','center','Nunito,sans-serif');
  for(var r=0;r<R;r++) for(var c=0;c<C;c++){ var v=G[r][c],x=X0+c*S,y=Y0+r*S; ctx.fillStyle='rgba(255,255,255,.04)'; K.rr(ctx,x+3,y+3,S-6,S-6,12); ctx.fill(); if(!v) continue; var on=sel.some(function(q){ return q[0]===r&&q[1]===c; }); ctx.fillStyle=COLS[v]; if(on){ ctx.shadowColor='#fff'; ctx.shadowBlur=20; } K.rr(ctx,x+5,y+5+(on?-4:0),S-10,S-10,14); ctx.fill(); ctx.shadowBlur=0; if(on){ ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.stroke(); } K.text(ctx,String(v),x+S/2,y+S/2+(on?-4:0),34,'#fff'); }
  ctx.strokeStyle='rgba(255,61,110,.6)'; ctx.setLineDash([8,8]); ctx.beginPath(); ctx.moveTo(X0,Y0); ctx.lineTo(X0+C*S,Y0); ctx.stroke(); ctx.setLineDash([]); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(dt); K.stepParts(dt,300); draw(); });
reset(); state='menu';
K.menu({big:'🔟',title:'Suma Diez',text:'Toca números (de cualquier sitio) que sumen exactamente 10 para eliminarlos. Cuantos más números uses a la vez, más puntos. Cada pocos segundos sube una fila nueva: si llega arriba, pierdes.',onPlay:reset,hint:'Toca para seleccionar/deseleccionar · Espacio adelanta una fila (+5)'});
window.__g={get state(){return state;},get grid(){return G;},tap:tap,get score(){return score;}};
})();
