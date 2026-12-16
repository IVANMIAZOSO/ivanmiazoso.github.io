// Vuelo Turbo — esquiva torres volando a toques. Código y gráficos propios.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,480,720);
var B,pipes,coins,score,state='menu',t=0,spawnX,speed,ground=0,clouds=[],hills=[],ai=false,flashT=0,coinsGot;
for(var i=0;i<6;i++) clouds.push({x:i*110,y:60+Math.random()*200,s:0.6+Math.random()*0.8});
function reset(){ B={x:130,y:330,vy:0,r:17,rot:0}; pipes=[]; coins=[]; score=0; coinsGot=0; speed=170; spawnX=520; state='ready'; }
function flap(){ if(state==='ready'){ state='play'; } if(state!=='play') return; B.vy=-345; K.tone(520,0.08,'triangle',0.1,780); for(var i=0;i<4;i++) K.parts.push({x:B.x-14,y:B.y+8,vx:-60-Math.random()*60,vy:40+Math.random()*60,l:0.4,m:0.4,c:'#fff',s:5}); }
cv.addEventListener('pointerdown',function(e){ e.preventDefault(); ai=false; if(K.playing) flap(); }); K.on('Space',function(){ ai=false; if(K.playing) flap(); }); K.on('ArrowUp',function(){ ai=false; if(K.playing) flap(); });
function sky(){ var p=Math.min(1,score/60),top=['#4fc3ff','#ff8a5c','#1b0a4a'],bot=['#bff0ff','#ffd29a','#5a2a8a']; var idx=p<0.5?0:1,f=p<0.5?p*2:(p-0.5)*2; return [mix(top[idx],top[idx+1],f),mix(bot[idx],bot[idx+1],f)]; }
function mix(a,b,f){ var A=parseInt(a.slice(1),16),Bb=parseInt(b.slice(1),16); var r=(A>>16)+((Bb>>16)-(A>>16))*f,g=((A>>8)&255)+(((Bb>>8)&255)-((A>>8)&255))*f,bl=(A&255)+((Bb&255)-(A&255))*f; return 'rgb('+(r|0)+','+(g|0)+','+(bl|0)+')'; }
function addPipe(){ var gap=Math.max(150,200-score*1.2),y=K.rnd(140,560-gap),mv=score>=10&&Math.random()<0.4; pipes.push({x:520,y:y,gap:gap,mv:mv,ph:Math.random()*6,sc:false,hue:[200,285,320,25,175,250][score%6]}); if(Math.random()<0.6) coins.push({x:520+40,y:y+gap/2,got:false}); }
function die(){ if(state!=='play') return; state='dead'; flashT=0.3; K.sfx('hit'); K.shake(12,0.4); B.vy=-200; setTimeout(function(){ var b=K.best('vt',score),m=score>=100?'💎 Platino':score>=50?'🥇 Oro':score>=25?'🥈 Plata':score>=10?'🥉 Bronce':'';
    K.menu({big:m?m.split(' ')[0]:'💫',title:'¡Choque!',text:'Torres superadas: <b>'+score+'</b> · Monedas: '+coinsGot+(m?'<br>Medalla: '+m:'')+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Volar otra vez',onPlay:reset,hint:'Medallas: 🥉10 · 🥈25 · 🥇50 · 💎100'}); },900); }
function step(dt){ if(state==='play'||state==='dead'){ B.vy+=1100*dt; B.y+=B.vy*dt; B.rot=K.clamp(B.vy/600,-0.5,1.2); }
  else if(state==='ready'){ B.y=330+Math.sin(t*4)*10; }
  if(state==='play'){ speed=170+Math.min(110,score*3); ground=(ground+speed*dt)%48; spawnX-=speed*dt; if(spawnX<=520-230){ addPipe(); spawnX=520; }
    if(ai){ var np=pipes.find(function(p){ return p.x+70>B.x-B.r; }); var tgt=np?np.y+np.gap*0.62+(np.mv?Math.sin(t*2+np.ph)*40:0):360; if(B.y>tgt&&B.vy>-60) flap(); }
    pipes.forEach(function(p){ p.x-=speed*dt; var py=p.y+(p.mv?Math.sin(t*2+p.ph)*40:0); p.cy=py; if(!p.sc&&p.x+70<B.x){ p.sc=true; score++; K.sfx('coin'); if(score%10===0){ K.sfx('power'); K.burst(B.x,B.y,30,'#ffd23f',300,0.8,6); } }
      if(B.x+B.r-4>p.x&&B.x-B.r+4<p.x+70&&(B.y-B.r+4<py||B.y+B.r-4>py+p.gap)) die(); });
    coins.forEach(function(c){ c.x-=speed*dt; if(!c.got&&Math.hypot(c.x-B.x,c.y-B.y)<30){ c.got=true; coinsGot++; score+=0; K.tone(1320,0.1,'square',0.08); K.burst(c.x,c.y,12,'#ffd23f',200,0.5,5); } });
    pipes=pipes.filter(function(p){ return p.x>-90; }); coins=coins.filter(function(c){ return c.x>-40&&!c.got; });
    if(B.y>640-B.r) { B.y=640-B.r; die(); } if(B.y<B.r){ B.y=B.r; B.vy=0; } }
  if(state==='dead'&&B.y>640-B.r){ B.y=640-B.r; B.vy=0; } }
function bird(){ ctx.save(); ctx.translate(B.x,B.y); ctx.rotate(B.rot); var g=ctx.createRadialGradient(-5,-6,3,0,0,20); g.addColorStop(0,'#fff6b0'); g.addColorStop(1,'#ff9a2e'); ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,B.r,0,7); ctx.fill();
  ctx.strokeStyle='#b8560f'; ctx.lineWidth=2; ctx.stroke(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(7,-5,6,0,7); ctx.fill(); ctx.fillStyle='#14052b'; ctx.beginPath(); ctx.arc(9,-5,3,0,7); ctx.fill();
  ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.moveTo(14,1); ctx.lineTo(25,4); ctx.lineTo(14,8); ctx.fill(); ctx.fillStyle='#22e4ff'; ctx.save(); ctx.translate(-10,2); ctx.rotate(Math.sin(t*30)*0.6); ctx.beginPath(); ctx.ellipse(0,0,10,5,0,0,7); ctx.fill(); ctx.restore();
  ctx.fillStyle='#7b2ff7'; ctx.fillRect(-2,-B.r-6,4,6); ctx.save(); ctx.translate(0,-B.r-7); ctx.scale(Math.cos(t*40),1); ctx.fillStyle='#7b2ff7'; ctx.fillRect(-14,-2,28,4); ctx.restore(); ctx.restore(); }
function tower(x,y,h,hue,top){ var g=ctx.createLinearGradient(x,0,x+70,0); g.addColorStop(0,'hsl('+hue+',90%,70%)'); g.addColorStop(0.5,'hsl('+hue+',90%,55%)'); g.addColorStop(1,'hsl('+hue+',80%,35%)'); ctx.fillStyle=g; ctx.fillRect(x+5,y,60,h);
  ctx.fillStyle='rgba(255,255,255,.35)'; ctx.fillRect(x+14,y,6,h); ctx.fillStyle=g; var cy=top?y+h-26:y; K.rr(ctx,x,cy,70,26,8); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.25)'; ctx.lineWidth=2; ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.85)'; for(var i=0;i<3;i++){ ctx.beginPath(); ctx.arc(x+18+i*17,cy+13,3,0,7); ctx.fill(); } }
function draw(dt){ K.base(); var sc=sky(),g=ctx.createLinearGradient(0,0,0,640); g.addColorStop(0,sc[0]); g.addColorStop(1,sc[1]); ctx.fillStyle=g; ctx.fillRect(0,0,480,720);
  if(score>30){ ctx.fillStyle='rgba(255,255,255,'+Math.min(0.8,(score-30)/30)+')'; for(var s=0;s<40;s++) ctx.fillRect((s*97)%480,(s*53)%400,2,2); }
  ctx.fillStyle='rgba(255,240,180,.8)'; ctx.beginPath(); ctx.arc(380,120+Math.min(score,60)*5,40,0,7); ctx.fill();
  clouds.forEach(function(c){ c.x-=(state==='play'?20:8)*c.s*dt; if(c.x<-120) c.x=560; ctx.fillStyle='rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(c.x,c.y,22*c.s,0,7); ctx.arc(c.x+25*c.s,c.y-10*c.s,28*c.s,0,7); ctx.arc(c.x+55*c.s,c.y,22*c.s,0,7); ctx.fill(); });
  ctx.fillStyle='rgba(60,40,140,.35)'; for(var hx=0;hx<6;hx++){ var bx=(hx*100-(t*15)%100); ctx.fillRect(bx,520-((hx*37)%60),60,120); }
  ctx.save(); K.applyShake(ctx,dt);
  if(pipes) pipes.forEach(function(p){ var py=p.cy==null?p.y:p.cy; tower(p.x,-10,py+10,p.hue,true); tower(p.x,py+p.gap,640-py-p.gap,p.hue,false); });
  if(coins) coins.forEach(function(c){ var w=Math.abs(Math.cos(t*5))*12+2; ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.ellipse(c.x,c.y,w,13,0,0,7); ctx.fill(); ctx.strokeStyle='#c98a00'; ctx.lineWidth=2; ctx.stroke(); });
  if(B) bird(); K.drawParts(ctx); ctx.restore();
  var gg=ctx.createLinearGradient(0,640,0,720); gg.addColorStop(0,'#3dff8b'); gg.addColorStop(0.15,'#1fa85a'); gg.addColorStop(1,'#0b4a2a'); ctx.fillStyle=gg; ctx.fillRect(0,640,480,80);
  ctx.fillStyle='rgba(0,0,0,.15)'; for(var q=-1;q<12;q++){ ctx.beginPath(); ctx.moveTo(q*48-ground,652); ctx.lineTo(q*48+24-ground,652); ctx.lineTo(q*48-ground+12,720); ctx.lineTo(q*48-ground-12,720); ctx.fill(); }
  if(flashT>0){ ctx.fillStyle='rgba(255,255,255,'+flashT*2+')'; ctx.fillRect(0,0,480,720); flashT-=dt; }
  if(state==='play'||state==='dead') K.text(ctx,String(score),240,80,64,'#fff');
  if(state==='ready'){ K.text(ctx,'¡Prepárate!',240,200,44,'#fff'); K.text(ctx,K.isTouch?'Toca para volar':'Clic o Espacio para volar',240,250,22,'#fff'); }
  K.text(ctx,'🪙 '+(coinsGot||0),466,24,18,'#fff','right','system-ui'); }
K.loop(function(dt){ t+=dt; if(K.playing||ai) step(dt); K.stepParts(dt,300); draw(dt); });
reset();
K.menu({big:'🐤',title:'Vuelo Turbo',text:'Toca para impulsar a Turbo y pasa entre las torres de cristal. Desde la torre 10 algunas se mueven. ¡Consigue medallas!',onPlay:reset,hint:'Clic, toque, Espacio o ↑'});
if(K.demo) setTimeout(function(){ ai=true; state='play'; },80);
window.__g={get score(){return score;},get state(){return state;},flap:flap};
})();
