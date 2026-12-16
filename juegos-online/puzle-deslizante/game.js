// Puzle Deslizante — ordena las fichas numeradas. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,760);
var N=4,T,moves,time,state='menu',t=0,anim={},PAL=[['#ff3d6e','#ff9a2e'],['#22e4ff','#3d6bff'],['#3dff8b','#00a3a3'],['#b24bff','#ff3d9a']];
function solved(){ for(var i=0;i<N*N-1;i++) if(T[i]!==i+1) return false; return true; }
function reset(){ T=[]; for(var i=1;i<N*N;i++) T.push(i); T.push(0); var e=N*N-1,last=-1; for(var k=0;k<N*N*40;k++){ var nb=nbrs(e).filter(function(x){ return x!==last; }),n=nb[Math.floor(Math.random()*nb.length)]; T[e]=T[n]; T[n]=0; last=e; e=n; } if(solved()) return reset(); moves=0; time=0; anim={}; state='play'; }
function nbrs(i){ var r=Math.floor(i/N),c=i%N,o=[]; if(r>0) o.push(i-N); if(r<N-1) o.push(i+N); if(c>0) o.push(i-1); if(c<N-1) o.push(i+1); return o; }
function S(){ return 520/N; }
function tap(i){ if(state!=='play') return; var e=T.indexOf(0),r=Math.floor(i/N),c=i%N,er=Math.floor(e/N),ec=e%N; if(r!==er&&c!==ec) return;
  var step=r===er?(c<ec?-1:1):(r<er?-N:N); var moved=false; while(e!==i){ var n=e+step; anim[T[n]]={from:n,t:0}; T[e]=T[n]; T[n]=0; e=n; moved=true; } if(moved){ moves++; K.tone(420+Math.random()*80,0.04,'triangle',0.08); check(); } }
function check(){ if(!solved()) return; state='over'; K.sfx('win'); K.burst(300,400,60,'#ffd23f',300,0.9,6); var key='pd'+N,b=K.best(key,moves,true); setTimeout(function(){ K.menu({big:'🧩',title:'¡Resuelto!',text:'Movimientos: <b>'+moves+'</b> · Tiempo: '+time.toFixed(1)+' s'+(b.record?'<br>🏆 ¡Nuevo récord en '+N+'×'+N+'!':'<br>Récord '+N+'×'+N+': '+b.best),btn:'↻ Otro puzle',extra:opts(),onPlay:reset}); },1000); }
function opts(){ return '<div class="modes">'+[3,4,5].map(function(n){ return '<button class="btn2'+(N===n?' on':'')+'" data-pdn="'+n+'">'+n+'×'+n+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-pdn]'); if(!b) return; N=+b.dataset.pdn; document.querySelectorAll('[data-pdn]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),c=Math.floor((p.x-40)/S()),r=Math.floor((p.y-180)/S()); if(c>=0&&c<N&&r>=0&&r<N) tap(r*N+c); });
function key(dr,dc){ if(!K.playing||state!=='play') return; var e=T.indexOf(0),r=Math.floor(e/N)-dr,c=e%N-dc; if(r>=0&&r<N&&c>=0&&c<N) tap(r*N+c); }
K.on('ArrowUp',function(){ key(-1,0); }); K.on('ArrowDown',function(){ key(1,0); }); K.on('ArrowLeft',function(){ key(0,-1); }); K.on('ArrowRight',function(){ key(0,1); });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,600,760); g.addColorStop(0,'#fff1c9'); g.addColorStop(1,'#ffc6dd'); ctx.fillStyle=g; ctx.fillRect(0,0,600,760); if(!T) return; var s=S();
  ctx.fillStyle='#3a1d7a'; K.rr(ctx,28,168,544,544,24); ctx.fill();
  T.forEach(function(v,i){ if(!v) return; var r=Math.floor(i/N),c=i%N,x=40+c*s,y=180+r*s,a=anim[v]; if(a){ a.t+=dt*10; if(a.t>=1) delete anim[v]; else { var fr=Math.floor(a.from/N),fc=a.from%N,k=1-Math.pow(1-a.t,3); x=40+(fc+(c-fc)*k)*s; y=180+(fr+(r-fr)*k)*s; } }
    var home=v-1,ok=home===i,pal=PAL[Math.floor(home/N)%4],gg=ctx.createLinearGradient(x,y,x+s,y+s); gg.addColorStop(0,pal[0]); gg.addColorStop(1,pal[1]); ctx.fillStyle='rgba(0,0,0,.25)'; K.rr(ctx,x+5,y+9,s-10,s-10,16); ctx.fill(); ctx.fillStyle=gg; K.rr(ctx,x+5,y+5,s-10,s-10,16); ctx.fill(); if(ok){ ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.stroke(); }
    ctx.fillStyle='rgba(255,255,255,.25)'; K.rr(ctx,x+12,y+10,s-24,s*0.2,10); ctx.fill(); K.text(ctx,String(v),x+s/2,y+s/2+2,s*0.38,'#fff'); });
  K.drawParts(ctx); K.text(ctx,'Puzle Deslizante '+N+'×'+N,300,56,34,'#3a1d7a'); K.text(ctx,'Movimientos: '+moves+'   ⏱ '+time.toFixed(0)+' s',300,112,22,'#7b2cbf','center','Nunito,sans-serif'); K.text(ctx,'Ordena del 1 al '+(N*N-1)+' · toca una ficha de la fila o columna del hueco',300,738,15,'#3a1d7a','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) time+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🧩',title:'Puzle Deslizante',text:'Desliza las fichas por el hueco hasta ordenarlas del 1 al final. Elige tablero de 3×3, 4×4 o 5×5.',extra:opts(),onPlay:reset,hint:'Toca una ficha · flechas o desliza el dedo'});
window.__g={get state(){return state;},tap:tap,get T(){return T;}};
})();
