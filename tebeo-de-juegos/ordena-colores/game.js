// Ordena Colores — trasvasa bolas entre tubos hasta que cada tubo tenga un solo color. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,820);
var T,sel=-1,lvl,moves,hist,state='menu',t=0,CAP=4,COLS=['#ff3d6e','#ffd23f','#3dff8b','#22a6ff','#b45cff','#ff8a1f','#ff6ad5','#2ee6d6','#a0ff3d','#ffffff'];
function gen(){ var nc=Math.min(3+Math.floor(lvl/2),10),balls=[]; for(var c=0;c<nc;c++) for(var i=0;i<CAP;i++) balls.push(c);
  do { for(i=balls.length-1;i>0;i--){ var j=K.ri(0,i),x=balls[i]; balls[i]=balls[j]; balls[j]=x; } T=[]; for(c=0;c<nc;c++) T.push(balls.slice(c*CAP,c*CAP+CAP)); } while(T.some(function(tb){ return tb.every(function(b){ return b===tb[0]; }); }));
  T.push([]); T.push([]); sel=-1; moves=0; hist=[]; state='play'; }
function reset(){ lvl=K.load('oc-lvl',1); gen(); }
function canPour(a,b){ if(a===b||!T[a].length||T[b].length>=CAP) return false; var top=T[a][T[a].length-1]; return !T[b].length||T[b][T[b].length-1]===top; }
function pour(a,b){ var top=T[a][T[a].length-1],n=0; hist.push(JSON.stringify(T)); while(T[a].length&&T[a][T[a].length-1]===top&&T[b].length<CAP){ T[b].push(T[a].pop()); n++; } moves++; K.tone(500+T[b].length*80,0.08,'sine',0.15); }
function solved(){ return T.every(function(tb){ return !tb.length||(tb.length===CAP&&tb.every(function(b){ return b===tb[0]; })); }); }
function tap(i){ if(state!=='play'||!K.playing) return; if(sel<0){ if(T[i].length){ sel=i; K.sfx('click'); } return; } if(canPour(sel,i)){ pour(sel,i); sel=-1; if(solved()){ state='win'; K.sfx('win'); K.burst(320,400,90,COLS,340,1.1,6); lvl++; K.save('oc-lvl',lvl); setTimeout(function(){ K.menu({big:'🧪',title:'¡Nivel completado!',text:'Resuelto en '+moves+' movimientos.',btn:'▶ Nivel '+lvl,onPlay:gen}); },900); } } else { if(T[i].length&&i!==sel){ sel=i; K.sfx('click'); } else { sel=-1; K.tone(160,0.1,'sawtooth',0.08); } } }
function undo(){ if(hist.length&&state==='play'){ T=JSON.parse(hist.pop()); sel=-1; K.sfx('click'); } }
function extra(){ if(state==='play'&&T.length<14){ T.push([]); K.sfx('power'); } }
function layout(){ var n=T.length,perRow=n>7?Math.ceil(n/2):n,rows=n>7?2:1,w=Math.min(80,600/perRow); return {n:n,perRow:perRow,rows:rows,w:w}; }
function tubePos(i){ var L=layout(),r=Math.floor(i/L.perRow),c=i%L.perRow,cnt=Math.min(L.perRow,L.n-r*L.perRow),x0=320-cnt*L.w/2; return {x:x0+c*L.w+L.w/2,y:L.rows===1?260:120+r*330,w:L.w}; }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e); if(p.y>730){ if(p.x<320) undo(); else extra(); return; } for(var i=0;i<T.length;i++){ var tp=tubePos(i); if(Math.abs(p.x-tp.x)<tp.w/2&&p.y>tp.y-40&&p.y<tp.y+300) { tap(i); return; } } });
K.on('KeyZ',undo); K.on('KeyR',function(){ if(K.playing) gen(); });
function draw(){ K.base(); var g=ctx.createLinearGradient(0,0,0,820); g.addColorStop(0,'#1d1440'); g.addColorStop(1,'#0b2a3a'); ctx.fillStyle=g; ctx.fillRect(0,0,640,820); if(!T) return;
  K.text(ctx,'Nivel '+lvl,30,40,30,'#ffd23f','left'); K.text(ctx,'Movimientos: '+moves,610,40,22,'#fff','right');
  for(var i=0;i<T.length;i++){ var p=tubePos(i),bw=Math.min(52,p.w-16),lift=sel===i?-30:0; ctx.fillStyle='rgba(255,255,255,.08)'; ctx.strokeStyle='rgba(255,255,255,.6)'; ctx.lineWidth=3; K.rr(ctx,p.x-bw/2-6,p.y+lift,bw+12,CAP*(bw+6)+18,bw/2); ctx.fill(); ctx.stroke();
    T[i].forEach(function(b,k){ var y=p.y+lift+CAP*(bw+6)+8-(k+1)*(bw+6)+bw/2; if(sel===i&&k===T[i].length-1) y-=20; ctx.fillStyle=COLS[b]; ctx.shadowColor=COLS[b]; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(p.x,y,bw/2,0,7); ctx.fill(); ctx.shadowBlur=0; ctx.fillStyle='rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(p.x-bw/7,y-bw/7,bw/7,0,7); ctx.fill(); }); }
  ctx.fillStyle='#5b2bd1'; K.rr(ctx,40,745,260,56,20); ctx.fill(); K.text(ctx,'↶ Deshacer (Z)',170,773,22,'#fff'); ctx.fillStyle='#16a596'; K.rr(ctx,340,745,260,56,20); ctx.fill(); K.text(ctx,'+ Tubo extra',470,773,22,'#fff'); K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(); });
lvl=K.load('oc-lvl',1); gen(); state='menu';
K.menu({big:'🧪',title:'Ordena Colores',text:'Toca un tubo y luego otro para pasar las bolas de arriba. Solo puedes ponerlas sobre una bola del mismo color o en un tubo vacío. Deja cada tubo con un solo color. Si te atascas, deshaz o añade un tubo extra.',onPlay:function(){ state='play'; },hint:'Toca tubo origen y destino · Z deshacer · R reiniciar nivel'});
window.__g={get state(){return state;},get tubes(){return T;},tap:tap,solved:solved};
})();
