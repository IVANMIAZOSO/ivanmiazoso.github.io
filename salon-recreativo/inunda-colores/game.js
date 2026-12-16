// Inunda Colores — conquista el tablero desde la esquina eligiendo colores. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,820);
var N=14,G,own,moves,maxM,state='menu',t=0,size=14,COLS=['#ff3d6e','#ffd23f','#3dff8b','#22a6ff','#b45cff','#ff8a1f'],wave=[];
function reset(){ N=size; maxM=Math.round(N*1.8)+(N>14?-3:0); G=[]; for(var i=0;i<N*N;i++) G.push(K.ri(0,5)); moves=0; wave=new Array(N*N).fill(0); flood(G[0],true); state='play'; }
function flood(c,init){ var old=G[0]; if(c===old&&!init) return false; var seen=new Uint8Array(N*N),st=[0]; own=[]; while(st.length){ var k=st.pop(); if(seen[k]) continue; if(G[k]!==old) continue; seen[k]=1; own.push(k); var x=k%N,y=(k/N)|0; if(x>0) st.push(k-1); if(x<N-1) st.push(k+1); if(y>0) st.push(k-N); if(y<N-1) st.push(k+N); }
  own.forEach(function(k){ G[k]=c; wave[k]=1; }); seen=new Uint8Array(N*N); st=[0]; own=[]; while(st.length){ k=st.pop(); if(seen[k]||G[k]!==c) continue; seen[k]=1; own.push(k); x=k%N; y=(k/N)|0; if(x>0) st.push(k-1); if(x<N-1) st.push(k+1); if(y>0) st.push(k-N); if(y<N-1) st.push(k+N); } return true; }
function pick(c){ if(state!=='play'||!K.playing) return; if(!flood(c)) return; moves++; K.tone(300+c*80,0.08,'triangle',0.15); if(own.length===N*N){ state='over'; K.sfx('win'); K.burst(300,330,80,COLS,320,1,6); var b=K.best('ic'+N,moves,true); setTimeout(function(){ K.menu({big:'🌊',title:'¡Tablero inundado!',text:'Lo lograste en <b>'+moves+'</b> de '+maxM+' movimientos.'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otro tablero',extra:opts(),onPlay:reset}); },700); } else if(moves>=maxM){ state='over'; K.sfx('lose'); setTimeout(function(){ K.menu({big:'🌊',title:'Sin movimientos',text:'Conquistaste '+Math.round(own.length*100/(N*N))+'% del tablero.',btn:'↻ Reintentar',extra:opts(),onPlay:reset}); },500); } }
function opts(){ return '<div class="modes">'+[[10,'Pequeño'],[14,'Mediano'],[18,'Grande']].map(function(s){ return '<button class="btn2'+(size===s[0]?' on':'')+'" data-ics="'+s[0]+'">'+s[1]+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-ics]'); if(!b) return; size=+b.dataset.ics; document.querySelectorAll('[data-ics]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
var BS=80,BY=700; cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); if(p.y>BY&&p.y<BY+BS){ var i=Math.floor((p.x-30)/(BS+12)); if(i>=0&&i<6) pick(i); } else if(p.y>80&&p.y<640&&G){ var s=540/N,c=Math.floor((p.x-30)/s),r=Math.floor((p.y-90)/s); if(c>=0&&c<N&&r>=0&&r<N) pick(G[r*N+c]); } });
'123456'.split('').forEach(function(d,i){ K.on('Digit'+d,function(){ pick(i); }); });
function draw(dt){ K.base(); ctx.fillStyle='#120a26'; ctx.fillRect(0,0,600,820); if(!G) return; K.text(ctx,'Movimientos: '+moves+' / '+maxM,30,45,26,'#fff','left'); K.text(ctx,Math.round(own.length*100/(N*N))+'%',570,45,26,'#ffd23f','right');
  var s=540/N; for(var k=0;k<N*N;k++){ var x=30+(k%N)*s,y=90+((k/N)|0)*s; wave[k]=Math.max(0,wave[k]-dt*3); ctx.fillStyle=COLS[G[k]]; ctx.fillRect(x,y-wave[k]*4,s+0.5,s+0.5); }
  ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.strokeRect(30,90,540,540);
  for(var i=0;i<6;i++){ var bx=30+i*(BS+12); ctx.fillStyle=COLS[i]; ctx.shadowColor=COLS[i]; ctx.shadowBlur=G[0]===i?0:14; K.rr(ctx,bx,BY,BS,BS,20); ctx.fill(); ctx.shadowBlur=0; if(G[0]===i){ ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.stroke(); } K.text(ctx,String(i+1),bx+BS/2,BY+BS/2,24,'rgba(0,0,0,.35)'); }
  K.text(ctx,'Tu zona empieza arriba a la izquierda',300,665,16,'rgba(255,255,255,.6)','center','Nunito,sans-serif'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🌊',title:'Inunda Colores',text:'Tu zona empieza en la esquina superior izquierda. Cada vez que eliges un color, tu zona cambia a ese color y absorbe las casillas vecinas iguales. Llena todo el tablero antes de agotar los movimientos.',extra:opts(),onPlay:reset,hint:'Toca un color (o una casilla del tablero) · teclas 1–6'});
window.__g={get state(){return state;},pick:pick,get grid(){return G;},get own(){return own;},get N(){return N;}};
})();
