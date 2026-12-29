// Bloques Encaje — coloca piezas en el tablero 8×8 y completa filas o columnas. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
var N=8,CS=56,X0=46,Y0=150,B,hand,score,combo,state='menu',t=0,drag=null,flash=[],selI=0,kc=[0,0];
var SH=[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[0,1],[0,2],[0,3]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]],[[0,0],[0,1],[1,1]],[[0,0],[1,0],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[2,1]],[[1,0],[1,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[3,0],[4,0]],[[0,0],[0,1],[0,2],[0,3],[0,4]],[[0,0],[1,1]],[[1,0],[0,1]]];
var COL=['#ff3d6e','#ff9a2e','#ffd23f','#3dff8b','#22e4ff','#7b5cff','#ff5fd2'];
function piece(){ return {s:SH[K.ri(0,SH.length-1)],c:K.ri(0,COL.length-1),used:false}; }
function deal(){ hand=[piece(),piece(),piece()]; }
function reset(){ B=[]; for(var r=0;r<N;r++) B.push(new Array(N).fill(-1)); score=0; combo=0; deal(); state='play'; selI=0; }
function fits(p,r,c){ return p.s.every(function(q){ var rr=r+q[1],cc=c+q[0]; return rr>=0&&rr<N&&cc>=0&&cc<N&&B[rr][cc]<0; }); }
function anyFit(p){ for(var r=0;r<N;r++) for(var c=0;c<N;c++) if(fits(p,r,c)) return true; return false; }
function place(i,r,c){ var p=hand[i]; if(!p||p.used||!fits(p,r,c)) return false; p.s.forEach(function(q){ B[r+q[1]][c+q[0]]=p.c; }); p.used=true; score+=p.s.length; K.tone(400+p.s.length*30,0.06,'triangle',0.1);
  var rows=[],cols=[]; for(var k=0;k<N;k++){ if(B[k].every(function(x){ return x>=0; })) rows.push(k); var full=true; for(var j=0;j<N;j++) if(B[j][k]<0) full=false; if(full) cols.push(k); }
  var lines=rows.length+cols.length; if(lines){ combo++; var pts=lines*10*lines*(1+Math.min(combo-1,5)*0.5); score+=Math.round(pts); K.sfx('coin'); if(lines>1) K.sfx('power'); rows.forEach(function(rr){ for(var j=0;j<N;j++){ flash.push({r:rr,c:j,col:B[rr][j],t:0.4}); B[rr][j]=-1; } }); cols.forEach(function(cc){ for(var j=0;j<N;j++){ if(B[j][cc]>=0) flash.push({r:j,c:cc,col:B[j][cc],t:0.4}); B[j][cc]=-1; } }); flash.forEach(function(f){ K.burst(X0+f.c*CS+CS/2,Y0+f.r*CS+CS/2,4,COL[f.col],180,0.5,5); }); }
  else combo=0;
  if(hand.every(function(h){ return h.used; })) deal();
  if(!hand.some(function(h){ return !h.used&&anyFit(h); })){ state='over'; K.sfx('lose'); var b=K.best('be',score); setTimeout(function(){ K.menu({big:'🟪',title:'¡No caben más piezas!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}); },900); }
  return true; }
function slot(i){ return {x:90+i*180,y:700}; }
function cellFromDrag(p){ var pc=hand[drag.i],w=Math.max.apply(null,pc.s.map(function(q){return q[0];}))+1,h=Math.max.apply(null,pc.s.map(function(q){return q[1];}))+1,x=p.x-w*CS/2,y=p.y-h*CS/2-(K.isTouch?90:0); return [Math.round((y-Y0)/CS),Math.round((x-X0)/CS)]; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing||state!=='play') return; var p=K.pos(e); for(var i=0;i<3;i++){ var s=slot(i); if(!hand[i].used&&Math.abs(p.x-s.x)<85&&Math.abs(p.y-s.y)<85){ drag={i:i,p:p}; selI=i; return; } } });
cv.addEventListener('pointermove',function(e){ if(drag) drag.p=K.pos(e); });
window.addEventListener('pointerup',function(){ if(!drag) return; var rc=cellFromDrag(drag.p); place(drag.i,rc[0],rc[1]); drag=null; });
function kbSel(){ for(var k=0;k<3;k++){ var i=(selI+k)%3; if(!hand[i].used){ selI=i; return; } } }
K.on('Tab',function(){ selI=(selI+1)%3; kbSel(); }); K.on('KeyQ',function(){ selI=(selI+1)%3; kbSel(); }); [['ArrowUp',-1,0],['ArrowDown',1,0],['ArrowLeft',0,-1],['ArrowRight',0,1]].forEach(function(a){ K.on(a[0],function(){ kc=[K.clamp(kc[0]+a[1],0,7),K.clamp(kc[1]+a[2],0,7)]; }); });
K.on('Space',function(){ if(K.playing&&state==='play'){ kbSel(); if(place(selI,kc[0],kc[1])) kbSel(); } }); K.on('Enter',function(){ if(K.playing&&state==='play'){ kbSel(); if(place(selI,kc[0],kc[1])) kbSel(); } });
function cell(x,y,s,c,a){ ctx.globalAlpha=a==null?1:a; ctx.fillStyle=COL[c]; K.rr(ctx,x+2,y+2,s-4,s-4,s*0.18); ctx.fill(); ctx.fillStyle='rgba(255,255,255,.35)'; K.rr(ctx,x+6,y+5,s-12,s*0.25,s*0.1); ctx.fill(); ctx.fillStyle='rgba(0,0,0,.18)'; ctx.fillRect(x+4,y+s-9,s-8,5); ctx.globalAlpha=1; }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,860); g.addColorStop(0,'#2d1b69'); g.addColorStop(1,'#11998e'); ctx.fillStyle=g; ctx.fillRect(0,0,540,860); if(!B) return;
  ctx.fillStyle='rgba(0,0,0,.3)'; K.rr(ctx,X0-8,Y0-8,N*CS+16,N*CS+16,16); ctx.fill(); for(var r=0;r<N;r++) for(var c=0;c<N;c++){ if(B[r][c]>=0) cell(X0+c*CS,Y0+r*CS,CS,B[r][c]); else { ctx.fillStyle='rgba(255,255,255,.07)'; K.rr(ctx,X0+c*CS+2,Y0+r*CS+2,CS-4,CS-4,8); ctx.fill(); } }
  var ghost=null; if(drag){ var rc=cellFromDrag(drag.p); if(fits(hand[drag.i],rc[0],rc[1])) ghost={p:hand[drag.i],r:rc[0],c:rc[1]}; } else if(!K.isTouch&&state==='play'&&hand[selI]&&!hand[selI].used){ ghost={p:hand[selI],r:kc[0],c:kc[1],kb:true}; }
  if(ghost){ var ok=fits(ghost.p,ghost.r,ghost.c); ghost.p.s.forEach(function(q){ var rr=ghost.r+q[1],cc=ghost.c+q[0]; if(rr<N&&cc<N) cell(X0+cc*CS,Y0+rr*CS,CS,ok?ghost.p.c:0,ok?0.45:0.2); }); }
  flash.forEach(function(f){ f.t-=dt; var k=f.t/0.4; ctx.globalAlpha=Math.max(0,k); ctx.fillStyle='#fff'; K.rr(ctx,X0+f.c*CS+CS*(1-k)/2,Y0+f.r*CS+CS*(1-k)/2,CS*k,CS*k,8); ctx.fill(); ctx.globalAlpha=1; }); flash=flash.filter(function(f){ return f.t>0; });
  hand.forEach(function(p,i){ if(p.used) return; var s=slot(i),w=Math.max.apply(null,p.s.map(function(q){return q[0];}))+1,h=Math.max.apply(null,p.s.map(function(q){return q[1];}))+1,cs=drag&&drag.i===i?CS:30,x,y; if(drag&&drag.i===i){ x=drag.p.x-w*cs/2; y=drag.p.y-h*cs/2-(K.isTouch?90:0); } else { x=s.x-w*cs/2; y=s.y-h*cs/2; }
    var can=anyFit(p); p.s.forEach(function(q){ cell(x+q[0]*cs,y+q[1]*cs,cs,p.c,can?1:0.35); }); if(!K.isTouch&&i===selI&&!drag){ ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.setLineDash([5,5]); ctx.strokeRect(s.x-80,s.y-80,160,160); ctx.setLineDash([]); } });
  K.drawParts(ctx); K.text(ctx,String(score),270,60,52,'#fff'); K.text(ctx,'Récord '+(+K.load('best-be')||0)+(combo>1?'   🔥 combo x'+combo:''),270,108,18,'#ffd23f','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🟪',title:'Bloques Encaje',text:'Arrastra las piezas al tablero de 8×8. Completa filas o columnas para borrarlas y sumar puntos; varias a la vez y seguidas dan combos. Se acaba cuando ninguna pieza cabe.',onPlay:reset,hint:'Arrastra las piezas · teclado: Q/Tab elegir pieza, flechas mover, Espacio colocar'});
window.__g={get state(){return state;},place:place,get hand(){return hand;},get score(){return score;}};
})();
