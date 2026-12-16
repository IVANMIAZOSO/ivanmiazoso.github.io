// Imanes — cambia la polaridad del imán para atraer monedas y repeler bombas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,pol,obj,score,lives,sp;
function reset(){pol=1;obj=[];score=0;lives=3;sp=0;state='play';}
function sw(){if(state!=='play'||!K.playing)return;pol*=-1;K.tone(pol>0?520:300,.06,'square',.06);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();sw();});K.on('Space',sw);
function update(dt){sp-=dt;if(sp<=0){sp=Math.max(.35,.9-score*.01);obj.push({x:K.ri(40,560),y:-30,vx:0,vy:90+score*2,k:Math.random()<.65?'c':'b'});}
  obj.forEach(o=>{const dx=300-o.x,dy=760-o.y,d=Math.max(60,Math.hypot(dx,dy));const f=pol*90000/(d*d)*(o.k==='c'?1:1);o.vx+=dx/d*f*dt*60;o.vy+=dy/d*f*dt*60;o.vx*=1-1.2*dt;o.y+=o.vy*dt;o.x+=o.vx*dt;o.vy=Math.max(o.vy,40);});
  obj=obj.filter(o=>{if(Math.hypot(o.x-300,o.y-760)<50){if(o.k==='c'){score++;K.sfx('coin');}else{lives--;K.sfx('bad');K.shake(10,.3);K.burst(300,760,20,['#ef233c','#ffd23f'],220,.6,6);if(lives<=0)over();}return false;}if(o.y>900||o.x<-40||o.x>640)return false;return true;});}
function over(){if(state!=='play')return;state='over';const r=K.best('imanes',score);setTimeout(()=>K.menu({big:'🧲',title:score+' monedas',text:'Atrae (rojo) cuando caen monedas y repele (azul) cuando se acercan bombas. Si caen las dos a la vez, decide rápido. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#edf2f4';ctx.fillRect(-20,-20,640,900);if(pol==null)return;ctx.strokeStyle=pol>0?'rgba(239,35,60,.15)':'rgba(67,97,238,.15)';ctx.lineWidth=3;for(let r=80;r<500;r+=60){const rr=pol>0?r-(t*60)%60:r+(t*60)%60;ctx.beginPath();ctx.arc(300,760,rr,Math.PI,0);ctx.stroke();}
  obj.forEach(o=>{if(o.k==='c'){ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(o.x,o.y,18,0,7);ctx.fill();ctx.fillStyle='#e9a03b';K.text(ctx,'€',o.x,o.y+1,18,'#c77d00');}else{ctx.fillStyle='#2b2d42';ctx.beginPath();ctx.arc(o.x,o.y,20,0,7);ctx.fill();ctx.strokeStyle='#8d99ae';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(o.x+10,o.y-14);ctx.lineTo(o.x+18,o.y-26);ctx.stroke();ctx.fillStyle='#ffb703';ctx.beginPath();ctx.arc(o.x+19,o.y-28,4+Math.random()*2,0,7);ctx.fill();}});
  const c=pol>0?'#ef233c':'#4361ee';ctx.lineWidth=36;ctx.strokeStyle=c;ctx.lineCap='butt';ctx.beginPath();ctx.arc(300,780,50,Math.PI,0);ctx.stroke();ctx.fillStyle='#adb5bd';ctx.fillRect(232,776,36,30);ctx.fillRect(332,776,36,30);
  K.text(ctx,score+' €   '+'❤'.repeat(lives),300,50,30,'#2b2d42');K.text(ctx,pol>0?'ATRAE':'REPELE',300,690,26,c);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));K.stepParts(dt,300);draw(dt);K.drawParts(ctx);});
K.menu({big:'🧲',title:'Imanes',text:'Tu imán está abajo. Toca la pantalla (o espacio) para cambiar entre ATRAER (rojo) y REPELER (azul). Atrae las monedas y aparta las bombas: si te llega una, pierdes una vida.',onPlay:reset,hint:'Toca para cambiar polaridad'});
window.__g={get state(){return state;},get pol(){return pol;},sw};
})();
