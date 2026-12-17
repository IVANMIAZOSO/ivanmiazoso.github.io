// Sudoku Zen — sudokus generados al momento con solución única. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
var P,S0,G,notes,sel=-1,state='menu',t=0,time=0,errs=0,diff=40,noteMode=false;
function ok(b,i,v){ var r=Math.floor(i/9),c=i%9,br=r-r%3,bc=c-c%3; for(var k=0;k<9;k++){ if(b[r*9+k]===v||b[k*9+c]===v) return false; var rr=br+Math.floor(k/3),cc=bc+k%3; if(b[rr*9+cc]===v) return false; } return true; }
function fill(b){ var i=b.indexOf(0); if(i<0) return true; var vs=[1,2,3,4,5,6,7,8,9].sort(function(){ return Math.random()-0.5; }); for(var k=0;k<9;k++){ if(ok(b,i,vs[k])){ b[i]=vs[k]; if(fill(b)) return true; b[i]=0; } } return false; }
function count(b,lim){ var i=b.indexOf(0); if(i<0) return 1; var n=0; for(var v=1;v<=9&&n<lim;v++) if(ok(b,i,v)){ b[i]=v; n+=count(b,lim-n); b[i]=0; } return n; }
function gen(){ var b=new Array(81).fill(0); fill(b); S0=b.slice(); var order=[]; for(var i=0;i<81;i++) order.push(i); order.sort(function(){ return Math.random()-0.5; }); var removed=0;
  for(var j=0;j<81&&removed<diff;j++){ var k=order[j],v=b[k]; b[k]=0; if(count(b.slice(),2)!==1) b[k]=v; else removed++; } return b; }
function reset(){ P=gen(); G=P.slice(); notes=[]; for(var i=0;i<81;i++) notes.push(0); sel=P.indexOf(0); time=0; errs=0; state='play'; }
function put(v){ if(state!=='play'||sel<0||P[sel]) return; if(v===0){ G[sel]=0; notes[sel]=0; return; }
  if(noteMode){ notes[sel]^=1<<v; K.sfx('click'); return; } G[sel]=v; notes[sel]=0;
  if(v!==S0[sel]){ errs++; K.tone(160,0.12,'square',0.08); } else { K.tone(520+v*30,0.06,'triangle',0.1); var r=Math.floor(sel/9),c=sel%9; for(var k=0;k<81;k++){ var rr=Math.floor(k/9),cc=k%9; if((rr===r||cc===c||(Math.floor(rr/3)===Math.floor(r/3)&&Math.floor(cc/3)===Math.floor(c/3)))&&notes[k]) notes[k]&=~(1<<v); } }
  if(G.every(function(x,i){ return x===S0[i]; })){ state='over'; K.sfx('win'); K.burst(300,400,60,'#ffb3c6',300,0.9,6); var key='sz'+diff,b=K.best(key,Math.round(time),true); setTimeout(function(){ K.menu({big:'🌸',title:'¡Sudoku resuelto!',text:'Tiempo: <b>'+fmt(time)+'</b> · Errores: '+errs+(b.record?'<br>🏆 ¡Nuevo récord en esta dificultad!':'<br>Récord: '+fmt(b.best)),btn:'↻ Nuevo sudoku',extra:opts(),onPlay:reset}); },1000); } }
function fmt(s){ s=Math.round(s); return Math.floor(s/60)+':'+('0'+s%60).slice(-2); }
function opts(){ return '<div class="modes">'+[[32,'Fácil'],[42,'Medio'],[50,'Difícil']].map(function(d){ return '<button class="btn2'+(diff===d[0]?' on':'')+'" data-szd="'+d[0]+'">'+d[1]+'</button>'; }).join('')+'</div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-szd]'); if(!b) return; diff=+b.dataset.szd; document.querySelectorAll('[data-szd]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
var X0=30,Y0=110,CS=60,KY=680;
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),c=Math.floor((p.x-X0)/CS),r=Math.floor((p.y-Y0)/CS); if(c>=0&&c<9&&r>=0&&r<9){ sel=r*9+c; return; }
  if(p.y>KY&&p.y<KY+70){ var k=Math.floor((p.x-30)/60); if(k>=0&&k<9) put(k+1); } else if(p.y>KY+85&&p.y<KY+145){ if(p.x<210) put(0); else if(p.x<390){ noteMode=!noteMode; K.sfx('click'); } else hint(); } });
function hint(){ if(state!=='play') return; var empty=[]; for(var i=0;i<81;i++) if(G[i]!==S0[i]) empty.push(i); if(!empty.length) return; sel=empty.indexOf(sel)>=0?sel:empty[Math.floor(Math.random()*empty.length)]; var nm=noteMode; noteMode=false; put(S0[sel]); noteMode=nm; time+=20; }
for(var d=1;d<=9;d++)(function(d){ K.on('Digit'+d,function(){ if(K.playing) put(d); }); K.on('Numpad'+d,function(){ if(K.playing) put(d); }); })(d);
K.on('Backspace',function(){ put(0); }); K.on('Delete',function(){ put(0); }); K.on('KeyN',function(){ noteMode=!noteMode; });
[['ArrowUp',-9],['ArrowDown',9],['ArrowLeft',-1],['ArrowRight',1]].forEach(function(a){ K.on(a[0],function(){ if(sel<0) sel=0; var n=sel+a[1]; if(n>=0&&n<81&&!(a[1]===1&&n%9===0)&&!(a[1]===-1&&sel%9===0)) sel=n; }); });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,860); g.addColorStop(0,'#fff0f5'); g.addColorStop(1,'#e8f6ef'); ctx.fillStyle=g; ctx.fillRect(0,0,600,860);
  for(var i=0;i<10;i++){ var px=(i*97+t*12)%640-20,py=(i*131+t*25)%880-20; ctx.fillStyle='rgba(255,150,190,.35)'; ctx.beginPath(); ctx.ellipse(px,py,7,4,t+i,0,7); ctx.fill(); }
  if(!G) return; var sv=sel>=0?G[sel]:0; ctx.fillStyle='#fff'; K.rr(ctx,X0-6,Y0-6,CS*9+12,CS*9+12,14); ctx.fill();
  for(i=0;i<81;i++){ var r=Math.floor(i/9),c=i%9,x=X0+c*CS,y=Y0+r*CS; if(sel>=0){ var sr=Math.floor(sel/9),sc=sel%9; if(r===sr||c===sc||(Math.floor(r/3)===Math.floor(sr/3)&&Math.floor(c/3)===Math.floor(sc/3))){ ctx.fillStyle='#fde8ef'; ctx.fillRect(x,y,CS,CS); } if(sv&&G[i]===sv){ ctx.fillStyle='#ffd0de'; ctx.fillRect(x,y,CS,CS); } if(i===sel){ ctx.fillStyle='#ffb3c6'; ctx.fillRect(x,y,CS,CS); } }
    if(G[i]) K.text(ctx,String(G[i]),x+CS/2,y+CS/2+2,32,P[i]?'#2d3142':G[i]===S0[i]?'#3d7cc9':'#e0225a','center',P[i]?'"Lilita One",sans-serif':'Nunito,sans-serif');
    else if(notes[i]) for(var v=1;v<=9;v++) if(notes[i]&(1<<v)) K.text(ctx,String(v),x+10+((v-1)%3)*20,y+11+Math.floor((v-1)/3)*19,13,'#8a7fa0','center','Nunito,sans-serif'); }
  for(i=0;i<=9;i++){ ctx.strokeStyle=i%3?'#d8cfe0':'#5b4a7a'; ctx.lineWidth=i%3?1:3; ctx.beginPath(); ctx.moveTo(X0+i*CS,Y0); ctx.lineTo(X0+i*CS,Y0+9*CS); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X0,Y0+i*CS); ctx.lineTo(X0+9*CS,Y0+i*CS); ctx.stroke(); }
  for(var k=0;k<9;k++){ var cnt=G.filter(function(x,j){ return x===k+1&&x===S0[j]; }).length; ctx.fillStyle=cnt>=9?'#e8e0ee':'#fff'; K.rr(ctx,34+k*60,KY,52,66,12); ctx.fill(); ctx.strokeStyle='#ffb3c6'; ctx.lineWidth=2; ctx.stroke(); K.text(ctx,String(k+1),60+k*60,KY+33,30,cnt>=9?'#c0b5cc':'#5b4a7a'); }
  [['⌫ Borrar',120,false],['✏️ Notas',300,noteMode],['💡 Pista',480,false]].forEach(function(b){ ctx.fillStyle=b[2]?'#ff7aa2':'#ffd6e2'; K.rr(ctx,b[1]-84,KY+88,168,54,14); ctx.fill(); K.text(ctx,b[0],b[1],KY+116,20,b[2]?'#fff':'#5b4a7a','center','Nunito,sans-serif'); });
  K.drawParts(ctx); K.text(ctx,'Sudoku Zen',300,42,34,'#c2185b'); K.text(ctx,'⏱ '+fmt(time)+'   ✖ '+errs+'   '+(diff<=32?'Fácil':diff<=42?'Medio':'Difícil'),300,84,18,'#5b4a7a','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) time+=dt; K.stepParts(dt,300); draw(dt); });
state='menu'; P=new Array(81).fill(0); G=P.slice(); notes=P.slice(); S0=P.slice();
K.menu({big:'🌸',title:'Sudoku Zen',text:'Completa la cuadrícula para que cada fila, columna y caja 3×3 tenga los números del 1 al 9. Sudokus nuevos cada vez, con solución única, notas y pistas.',extra:opts(),onPlay:reset,hint:'Toca una casilla y un número · teclado: flechas, 1-9, N notas, Retroceso'});
window.__g={get state(){return state;},put:put,get sol(){return S0;},get puzzle(){return P;},sel:function(i){ sel=i; }};
})();
