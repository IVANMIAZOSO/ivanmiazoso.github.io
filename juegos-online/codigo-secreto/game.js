// Código Secreto — descifra la combinación de colores en 10 intentos. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,480,800);
var COL=['#ff3d6e','#ffd23f','#3dff8b','#22e4ff','#b24bff','#ff9a2e'],L=4,MAXT=10,secret,rows,curRow,state='menu',t=0,sel=0,dup=true;
function reset(){ secret=[]; for(var i=0;i<L;i++){ var c; do c=K.ri(0,5); while(!dup&&secret.indexOf(c)>=0); secret.push(c); } rows=[]; curRow=[]; sel=0; state='play'; }
function score(g){ var b=0,w=0,sc=secret.slice(),gg=g.slice(); for(var i=0;i<L;i++) if(gg[i]===sc[i]){ b++; sc[i]=gg[i]=-1; } for(i=0;i<L;i++) if(gg[i]>=0){ var k=sc.indexOf(gg[i]); if(k>=0){ w++; sc[k]=-1; } } return [b,w]; }
function add(c){ if(state!=='play'||curRow.length>=L) return; curRow.push(c); K.tone(300+c*80,0.06,'triangle',0.1); }
function del(){ if(state==='play'&&curRow.length){ curRow.pop(); K.sfx('click'); } }
function submit(){ if(state!=='play'||curRow.length<L) return; var s=score(curRow); rows.push({g:curRow,s:s}); curRow=[]; K.tone(500+s[0]*120,0.12,'sine',0.12);
  if(s[0]===L){ state='over'; K.sfx('win'); K.burst(240,90,50,'#ffd23f',300,0.8,6); var b=K.best('cs',rows.length,true); setTimeout(function(){ K.menu({big:'🔐',title:'¡Código descifrado!',text:'Lo lograste en <b>'+rows.length+'</b> intentos'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Nuevo código',extra:opts(),onPlay:reset}); },1100); }
  else if(rows.length>=MAXT){ state='over'; K.sfx('lose'); setTimeout(function(){ K.menu({big:'🔐',title:'Se acabaron los intentos',text:'El código era el que ves arriba. ¡Prueba otra vez!',btn:'↻ Nuevo código',extra:opts(),onPlay:reset}); },1200); } }
function opts(){ return '<div class="modes"><button class="btn2'+(dup?' on':'')+'" data-csd="1">Colores repetidos</button><button class="btn2'+(!dup?' on':'')+'" data-csd="0">Sin repetir</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-csd]'); if(!b) return; dup=b.dataset.csd==='1'; document.querySelectorAll('[data-csd]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
for(var i=1;i<=6;i++)(function(i){ K.on('Digit'+i,function(){ if(K.playing) add(i-1); }); K.on('Numpad'+i,function(){ if(K.playing) add(i-1); }); })(i);
K.on('Backspace',del); K.on('Enter',function(){ if(K.playing) submit(); }); K.on('ArrowLeft',function(){ sel=(sel+5)%6; }); K.on('ArrowRight',function(){ sel=(sel+1)%6; }); K.on('Space',function(){ if(K.playing) add(sel); });
var PY=640;
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e); if(p.y>PY-30&&p.y<PY+30){ var c=Math.floor((p.x-30)/70); if(c>=0&&c<6){ sel=c; add(c); } } else if(p.y>700&&p.y<770){ if(p.x<240) del(); else submit(); } });
function peg(x,y,c,r){ var g=ctx.createRadialGradient(x-r*0.3,y-r*0.3,1,x,y,r); g.addColorStop(0,'#fff'); g.addColorStop(0.35,COL[c]); g.addColorStop(1,'rgba(0,0,0,.6)'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,800); g.addColorStop(0,'#3d1f12'); g.addColorStop(1,'#1d0d07'); ctx.fillStyle=g; ctx.fillRect(0,0,480,800); if(!secret) return;
  ctx.fillStyle='#5c321c'; K.rr(ctx,40,20,400,580,20); ctx.fill(); ctx.strokeStyle='#8a5631'; ctx.lineWidth=4; ctx.stroke();
  ctx.fillStyle='#2b160b'; K.rr(ctx,70,34,260,48,14); ctx.fill(); for(var i=0;i<L;i++){ if(state==='over') peg(110+i*60,58,secret[i],17); else { ctx.fillStyle='#4a2a17'; ctx.beginPath(); ctx.arc(110+i*60,58,17,0,7); ctx.fill(); K.text(ctx,'?',110+i*60,59,20,'#c99a6e'); } }
  for(var r=0;r<MAXT;r++){ var y=110+r*48,row=rows[r],active=r===rows.length&&state==='play'; if(active){ ctx.fillStyle='rgba(255,210,63,.15)'; K.rr(ctx,56,y-22,368,44,12); ctx.fill(); }
    for(var k=0;k<L;k++){ var c=row?row.g[k]:active?curRow[k]:undefined; if(c!=null) peg(110+k*60,y,c,16); else { ctx.fillStyle='#3b2112'; ctx.beginPath(); ctx.arc(110+k*60,y,8,0,7); ctx.fill(); } }
    if(row){ var bb=row.s[0],ww=row.s[1]; for(var q=0;q<4;q++){ var px=360+(q%2)*20,py=y-9+Math.floor(q/2)*18; ctx.fillStyle=q<bb?'#111':q<bb+ww?'#fff':'#3b2112'; ctx.beginPath(); ctx.arc(px,py,6,0,7); ctx.fill(); if(q<bb){ ctx.strokeStyle='#888'; ctx.lineWidth=1; ctx.stroke(); } } }
    K.text(ctx,String(r+1),62,y,12,'#c99a6e','center','Nunito,sans-serif'); }
  for(i=0;i<6;i++){ peg(65+i*70,PY,i,24); if(!K.isTouch&&i===sel){ ctx.strokeStyle='#ffd23f'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(65+i*70,PY,30,0,7); ctx.stroke(); } K.text(ctx,String(i+1),65+i*70,PY+40,12,'#c99a6e','center','Nunito,sans-serif'); }
  ctx.fillStyle='#8a5631'; K.rr(ctx,30,705,200,58,16); ctx.fill(); K.text(ctx,'⌫ Borrar',130,735,22,'#fff'); ctx.fillStyle=curRow.length===L?'#3dbb5c':'#4d6b52'; K.rr(ctx,250,705,200,58,16); ctx.fill(); K.text(ctx,'✔ Probar',350,735,22,'#fff');
  K.drawParts(ctx); K.text(ctx,'⚫ = color y sitio  ⚪ = color',390,58,11,'#c99a6e','center','Nunito,sans-serif'); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
reset(); state='menu';
K.menu({big:'🔐',title:'Código Secreto',text:'Adivina la combinación secreta de 4 colores en 10 intentos. Tras cada intento verás pistas: ⚫ color correcto en su sitio, ⚪ color correcto en otro sitio.',extra:opts(),onPlay:reset,hint:'Toca colores y «Probar» · teclas 1-6, Enter, Retroceso'});
window.__g={get state(){return state;},add:add,submit:submit,get secret(){return secret;},get rows(){return rows;}};
})();
