// La Cometa — mantén la cometa en el aire con el viento cambiante y recoge estrellas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,k,wind,wt,stars,birds,score,hold,tx;
function reset(){k={x:300,y:300,vx:0,vy:0};wind=0;wt=2;stars=[];birds=[];score=0;hold=false;tx=300;state='play';}
cv.addEventListener('pointerdown',e=>{hold=true;tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons)tx=K.pos(e).x;});window.addEventListener('pointerup',()=>hold=false);
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){hold=true;e.preventDefault();}if(e.code==='ArrowLeft')tx=Math.max(40,(tx||300)-80);if(e.code==='ArrowRight')tx=Math.min(560,(tx||300)+80);});window.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp')hold=false;});
function update(dt){score+=dt;wt-=dt;if(wt<=0){wt=K.rnd(1.5,3);wind=K.rnd(-1,1)*(80+score*2);}k.vx+=(wind+(tx-k.x)*0.8)*dt;k.vy+=(hold?-260:180)*dt+Math.sin(t*3)*20*dt;k.vx*=1-1.2*dt;k.vy*=1-1.5*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.x=K.clamp(k.x,30,570);if(k.y<60){k.y=60;k.vy=0;}
  if(Math.random()<dt*0.9)stars.push({x:K.rnd(50,550),y:-20});if(Math.random()<dt*(0.3+score/80))birds.push({x:Math.random()<.5?-30:630,y:K.rnd(80,520),d:0});stars.forEach(s=>s.y+=80*dt);birds.forEach(b=>{b.d=b.d||(b.x<0?1:-1);b.x+=b.d*(120+score)*dt;});
  stars=stars.filter(s=>{if(Math.hypot(s.x-k.x,s.y-k.y)<40){score+=5;K.sfx('coin');K.burst(s.x,s.y,10,['#ffd166'],140,.5,4);return false;}return s.y<900;});birds=birds.filter(b=>b.x>-50&&b.x<650);
  if(k.y>640||birds.some(b=>Math.hypot(b.x-k.x,b.y-k.y)<36)){state='over';K.sfx('lose');const r=K.best('cometa',Math.floor(score));setTimeout(()=>K.menu({big:'🪁',title:Math.floor(score)+' puntos',text:'Mantén pulsado para tirar del hilo (sube) y mueve el dedo para guiarla contra el viento. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Volar otra vez',onPlay:reset}),600);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#a2d2ff');g.addColorStop(1,'#fdf0e6');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);ctx.fillStyle='#8fbc6a';ctx.beginPath();ctx.ellipse(300,880,500,200,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,0,0,.12)';ctx.fillRect(0,640,600,8);if(!k)return;
  for(let i=0;i<6;i++){const x=((i*140+t*wind*0.3)%760+760)%760-80;ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(x,120+i*60,50,16,0,0,7);ctx.fill();}
  stars.forEach(s=>K.text(ctx,'⭐',s.x,s.y,28,'#000'));birds.forEach(b=>{ctx.strokeStyle='#3d2314';ctx.lineWidth=3;const f=Math.sin(t*12)*8;ctx.beginPath();ctx.moveTo(b.x-14,b.y-f);ctx.quadraticCurveTo(b.x,b.y-4,b.x+14,b.y-f);ctx.stroke();});
  ctx.strokeStyle='#5e3b1f';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(300,820);ctx.quadraticCurveTo((300+k.x)/2,(820+k.y)/2+80,k.x,k.y+30);ctx.stroke();
  ctx.save();ctx.translate(k.x,k.y);ctx.rotate(k.vx*0.002);ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(26,0);ctx.lineTo(0,34);ctx.lineTo(-26,0);ctx.fill();ctx.fillStyle='#ffd166';ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(26,0);ctx.lineTo(0,0);ctx.fill();ctx.beginPath();ctx.moveTo(0,34);ctx.lineTo(-26,0);ctx.lineTo(0,0);ctx.fill();ctx.strokeStyle='#9c6644';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(0,34);ctx.moveTo(-26,0);ctx.lineTo(26,0);ctx.stroke();ctx.strokeStyle='#2a9d8f';ctx.beginPath();ctx.moveTo(0,34);for(let i=1;i<6;i++)ctx.lineTo(Math.sin(t*6+i)*10,34+i*14);ctx.stroke();ctx.restore();
  K.text(ctx,Math.floor(score)+' pts',300,40,28,'#3d2314');K.text(ctx,'Viento '+(wind>20?'→':wind<-20?'←':'·'),300,76,18,'#3d2314');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();K.drawParts(ctx);});
K.menu({big:'🪁',title:'La Cometa',text:'Mantén pulsado para tirar del hilo y que la cometa suba; suelta para que baje. Mueve el dedo a los lados para guiarla contra el viento. Recoge estrellas, esquiva los pájaros y no dejes que toque el suelo.',onPlay:reset,hint:'Mantén pulsado y mueve'});
window.__g={get state(){return state;},get k(){return k;},get score(){return score;}};
})();
