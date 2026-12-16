// El Leñador — tala el tronco a hachazos esquivando las ramas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,br,side,score,time,chop;
function reset(){br=[];for(let i=0;i<8;i++)br.push(i<2?0:nb());side=-1;score=0;time=1;chop=0;state='play';}
function nb(){const l=br[br.length-1];if(l&&Math.random()<.5)return 0;return Math.random()<.5?-1:1;}
function act(s){if(state!=='play'||!K.playing)return;side=s;if(br[0]===s)return die();br.shift();br.push(nb());chop=0.12;score++;time=Math.min(1,time+0.06);K.tone(160+Math.random()*40,.05,'square',.12);K.burst(300+s*40,690,6,['#d4a373','#7f5539'],180,.4,4);if(br[0]===s)die();}
function die(){state='over';K.sfx('lose');const r=K.best('lenador',score);setTimeout(()=>K.menu({big:'🪓',title:score+' troncos',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset}),700);}
cv.addEventListener('pointerdown',e=>{act(K.pos(e).x<300?-1:1);});K.on('ArrowLeft',()=>act(-1));K.on('ArrowRight',()=>act(1));
function update(dt){time-=dt*(0.18+score/600);chop=Math.max(0,chop-dt);if(time<=0)die();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#cde7b0');g.addColorStop(1,'#f1e3cf');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);for(let i=0;i<6;i++){ctx.fillStyle='#8fbc6a';ctx.beginPath();ctx.moveTo(i*120-40,760);ctx.lineTo(i*120+20,560);ctx.lineTo(i*120+80,760);ctx.fill();}ctx.fillStyle='#8a5a44';ctx.fillRect(0,760,600,100);if(!br)return;
  for(let i=0;i<8;i++){const y=680-i*100;ctx.fillStyle=i%2?'#9c6644':'#a9714b';ctx.fillRect(250,y,100,100);ctx.strokeStyle='rgba(61,35,20,.4)';ctx.beginPath();ctx.moveTo(265,y+20);ctx.lineTo(265,y+80);ctx.moveTo(330,y+10);ctx.lineTo(330,y+70);ctx.stroke();if(br[i]){const x=br[i]<0?90:350;ctx.fillStyle='#7f5539';ctx.fillRect(x,y+40,160,22);ctx.fillStyle='#52b788';ctx.beginPath();ctx.ellipse(br[i]<0?x+20:x+140,y+40,40,22,0,0,7);ctx.fill();}}
  ctx.fillStyle='#6f4518';ctx.fillRect(240,770,120,20);const px=side<0?180:420;ctx.fillStyle='#e63946';K.rr(ctx,px-24,680,48,60,10);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(px,664,18,0,7);ctx.fill();ctx.fillStyle='#3d2314';ctx.fillRect(px-20,744,14,24);ctx.fillRect(px+6,744,14,24);
  ctx.save();ctx.translate(px+(side<0?30:-30),700);ctx.rotate((side<0?1:-1)*(chop>0?1.4:0.3));ctx.fillStyle='#7f5539';ctx.fillRect(-4,-60,8,60);ctx.fillStyle='#adb5bd';ctx.fillRect(side<0?0:-24,-64,24,18);ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,150,40,300,22,11);ctx.fill();ctx.fillStyle=time>.3?'#e76f51':'#a4161a';K.rr(ctx,150,40,300*Math.max(0,time),22,11);ctx.fill();K.text(ctx,score+'',300,120,64,'#3d2314');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,400);draw();});
K.menu({big:'🪓',title:'El Leñador',text:'Toca el lado izquierdo o derecho para dar un hachazo desde ese lado. Si una rama baja hacia tu lado, ¡cámbiate! Cada hachazo rellena la barra de tiempo, que se vacía cada vez más rápido.',onPlay:reset,hint:'Izquierda / derecha'});
window.__g={get state(){return state;},get br(){return br;},get score(){return score;},act};
})();
