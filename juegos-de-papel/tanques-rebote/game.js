// Tanques Rebote — duelo de tanques en laberinto con balas que rebotan. 1 jugador vs bot o 2 jugadores.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var CW=8,CH=5,S=110,OX=(960-CW*S)/2,OY=(600-CH*S)/2+15,walls,tanks,bullets,score=[0,0],state='menu',mode=1,t=0,roundT=0;
function maze(){ var v=[],h=[],x,y; for(y=0;y<CH;y++){ v.push([]); h.push([]); for(x=0;x<CW;x++){ v[y].push(1); h[y].push(1); } } var seen={},st=[[0,0]]; seen['0,0']=1;
  while(st.length){ var c=st[st.length-1],n=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){ var nx=c[0]+d[0],ny=c[1]+d[1]; return nx>=0&&ny>=0&&nx<CW&&ny<CH&&!seen[nx+','+ny]; }); if(!n.length){ st.pop(); continue; } var d=n[Math.floor(Math.random()*n.length)],nx=c[0]+d[0],ny=c[1]+d[1];
    if(d[0]===1) v[c[1]][c[0]]=0; if(d[0]===-1) v[ny][nx]=0; if(d[1]===1) h[c[1]][c[0]]=0; if(d[1]===-1) h[ny][nx]=0; seen[nx+','+ny]=1; st.push([nx,ny]); }
  for(var i=0;i<12;i++){ x=K.ri(0,CW-2); y=K.ri(0,CH-2); if(Math.random()<0.5) v[y][x]=0; else h[y][x]=0; }
  walls=[]; walls.push([OX,OY,OX+CW*S,OY],[OX,OY+CH*S,OX+CW*S,OY+CH*S],[OX,OY,OX,OY+CH*S],[OX+CW*S,OY,OX+CW*S,OY+CH*S]);
  for(y=0;y<CH;y++) for(x=0;x<CW;x++){ if(v[y][x]&&x<CW-1) walls.push([OX+(x+1)*S,OY+y*S,OX+(x+1)*S,OY+(y+1)*S]); if(h[y][x]&&y<CH-1) walls.push([OX+x*S,OY+(y+1)*S,OX+(x+1)*S,OY+(y+1)*S]); } }
function round(){ maze(); bullets=[]; tanks=[{x:OX+S/2,y:OY+S/2,a:0,c:'#22e4ff',alive:true,cool:0,keys:['KeyW','KeyS','KeyA','KeyD','Space']},{x:OX+CW*S-S/2,y:OY+CH*S-S/2,a:Math.PI,c:'#ff3d6e',alive:true,cool:0,bot:mode===1,keys:['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'],think:0}]; roundT=0; state='play'; }
function reset(){ score=[0,0]; round(); }
function hitWall(x,y,r){ for(var i=0;i<walls.length;i++){ var w=walls[i]; if(w[0]===w[2]){ if(Math.abs(x-w[0])<r+3&&y>w[1]-r&&y<w[3]+r) return w; } else if(Math.abs(y-w[1])<r+3&&x>w[0]-r&&x<w[2]+r) return w; } return null; }
function shoot(tk){ if(tk.cool>0||bullets.filter(function(b){return b.o===tk;}).length>=5) return; bullets.push({x:tk.x+Math.cos(tk.a)*24,y:tk.y+Math.sin(tk.a)*24,vx:Math.cos(tk.a)*300,vy:Math.sin(tk.a)*300,life:7,o:tk}); tk.cool=0.3; K.sfx('shoot'); }
K.pad([{l:'◀',k:'KeyA'},{l:'▲',k:'KeyW'},{l:'▼',k:'KeyS'},{l:'▶',k:'KeyD'},{l:'💥',k:'Space',pos:'r'}]);
function canSee(a,b){ var n=20; for(var i=1;i<n;i++){ var x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n; if(hitWall(x,y,1)) return false; } return true; }
function step(dt){ roundT+=dt; tanks.forEach(function(tk,i){ if(!tk.alive) return; tk.cool-=dt; var f=0,r=0;
    if(tk.bot){ var en=tanks[0]; tk.think-=dt; var want=Math.atan2(en.y-tk.y,en.x-tk.x),see=en.alive&&canSee(tk,en);
      if(see){ var d=want-tk.a; while(d>Math.PI) d-=7*0.8975979; d=Math.atan2(Math.sin(want-tk.a),Math.cos(want-tk.a)); r=d>0.05?1:d<-0.05?-1:0; if(Math.abs(d)<0.15&&Math.random()<dt*3) shoot(tk); f=0.3; }
      else { if(tk.think<=0){ tk.think=K.rnd(0.5,1.4); tk.wd=Math.random()<0.6?1:-1; tk.tr=K.ri(-1,1); } f=tk.wd>0?1:0.5; r=tk.tr; if(hitWall(tk.x+Math.cos(tk.a)*26,tk.y+Math.sin(tk.a)*26,8)){ r=1; f=-0.4; } if(Math.random()<dt*0.5) shoot(tk); }
      bullets.forEach(function(b){ if(Math.hypot(b.x-tk.x,b.y-tk.y)<70) { r=r||1; f=-1; } }); }
    else { var k=tk.keys; if(mode===1&&i===0){ if(K.down('KeyW','ArrowUp')) f=1; if(K.down('KeyS','ArrowDown')) f=-0.7; if(K.down('KeyA','ArrowLeft')) r=-1; if(K.down('KeyD','ArrowRight')) r=1; if(K.down('Space','Enter')) shoot(tk); }
      else { if(K.down(k[0])) f=1; if(K.down(k[1])) f=-0.7; if(K.down(k[2])) r=-1; if(K.down(k[3])) r=1; if(K.down(k[4])||(i===1&&K.down('ShiftRight','Numpad0'))) shoot(tk); } }
    tk.a+=r*3.2*dt; var nx=tk.x+Math.cos(tk.a)*f*140*dt,ny=tk.y+Math.sin(tk.a)*f*140*dt; if(!hitWall(nx,tk.y,16)) tk.x=nx; if(!hitWall(tk.x,ny,16)) tk.y=ny; });
  bullets.forEach(function(b){ var steps=3; for(var s=0;s<steps;s++){ var nx=b.x+b.vx*dt/steps,ny=b.y+b.vy*dt/steps; if(hitWall(nx,b.y,3)){ b.vx=-b.vx; K.tone(900,0.02,'square',0.03); } else b.x=nx; if(hitWall(b.x,ny,3)){ b.vy=-b.vy; K.tone(900,0.02,'square',0.03); } else b.y=ny; }
    b.life-=dt; tanks.forEach(function(tk){ if(tk.alive&&b.life>0&&Math.hypot(b.x-tk.x,b.y-tk.y)<16&&!(b.o===tk&&b.life>6.85)){ tk.alive=false; b.life=0; K.sfx('boom'); K.shake(10,0.3); K.burst(tk.x,tk.y,40,tk.c,280,0.8,6); } }); });
  bullets=bullets.filter(function(b){ return b.life>0; });
  var alive=tanks.filter(function(tk){return tk.alive;}); if(alive.length<2&&state==='play'){ state='end'; setTimeout(function(){ if(alive.length===1) score[tanks.indexOf(alive[0])]++; if(score[0]>=5||score[1]>=5){ var w=score[0]>=5?(mode===1?'¡Has ganado!':'¡Gana Azul!'):(mode===1?'Gana el bot':'¡Gana Rojo!'); if(mode===1&&score[0]>=5) K.sfx('win'); state='over'; K.menu({big:'🛡️',title:w,text:'Marcador final: <b>'+score[0]+' – '+score[1]+'</b>',btn:'↻ Revancha',extra:modes(),onPlay:reset}); } else round(); },1400); } }
function modes(){ return '<div class="modes"><button class="btn2'+(mode===1?' on':'')+'" data-m="1">1 jugador vs bot</button><button class="btn2'+(mode===2?' on':'')+'" data-m="2">2 jugadores</button></div>'; }
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('[data-m]'); if(!b) return; mode=+b.dataset.m; document.querySelectorAll('[data-m]').forEach(function(x){ x.classList.toggle('on',x===b); }); });
function tank(tk){ ctx.save(); ctx.translate(tk.x,tk.y); ctx.rotate(tk.a); ctx.fillStyle='rgba(0,0,0,.3)'; ctx.fillRect(-15,-11,32,26); ctx.fillStyle='#333'; ctx.fillRect(-17,-15,34,7); ctx.fillRect(-17,8,34,7); ctx.fillStyle=tk.c; K.rr(ctx,-14,-11,28,22,5); ctx.fill(); ctx.fillStyle='#fff'; ctx.globalAlpha=0.3; ctx.fillRect(-12,-9,24,5); ctx.globalAlpha=1; ctx.fillStyle='#222'; ctx.fillRect(0,-3,24,6); ctx.fillStyle=tk.c; ctx.beginPath(); ctx.arc(0,0,8,0,7); ctx.fill(); ctx.restore(); }
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,960,600); g.addColorStop(0,'#fff4d6'); g.addColorStop(1,'#ffe0ef'); ctx.fillStyle=g; ctx.fillRect(0,0,960,600); if(!walls) return;
  ctx.fillStyle='rgba(255,255,255,.7)'; ctx.fillRect(OX,OY,CW*S,CH*S); ctx.save(); K.applyShake(ctx,dt); ctx.strokeStyle='#3a1d7a'; ctx.lineWidth=7; ctx.lineCap='round'; walls.forEach(function(w){ ctx.beginPath(); ctx.moveTo(w[0],w[1]); ctx.lineTo(w[2],w[3]); ctx.stroke(); });
  tanks.forEach(function(tk){ if(tk.alive) tank(tk); }); ctx.fillStyle='#14052b'; bullets.forEach(function(b){ ctx.beginPath(); ctx.arc(b.x,b.y,4,0,7); ctx.fill(); }); K.drawParts(ctx); ctx.restore();
  K.text(ctx,(mode===1?'Tú ':'Azul ')+score[0],OX+10,22,24,'#0aa5c4','left'); K.text(ctx,score[1]+(mode===1?' Bot':' Rojo'),OX+CW*S-10,22,24,'#e0225a','right'); K.text(ctx,'Primero a 5',480,22,16,'#3a1d7a'); }
K.loop(function(dt){ t+=dt; if((state==='play'||state==='end')&&K.playing) step(Math.min(dt,0.033)); K.stepParts(dt,0); draw(dt); });
round(); state='menu';
K.menu({big:'🛡️',title:'Tanques Rebote',text:'Duelo de tanques en un laberinto. Las balas rebotan en las paredes… ¡incluso contra ti! Gana el primero en llegar a 5 rondas.',extra:modes(),onPlay:reset,hint:'Azul: WASD + Espacio · Rojo (2 jugadores): flechas + Enter · en solitario las flechas también valen'});
window.__g={get state(){return state;},get score(){return score;}};
})();
