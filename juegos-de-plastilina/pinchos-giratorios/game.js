// Pinchos Giratorios — la bolita gira por el aro: toca para cambiar de sentido y esquivar los pinchos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CX=300,CY=450,R=180;
let state='menu',t=0,a,dir,sp,spikes,score,coin;
function reset(){a=-Math.PI/2;dir=1;sp=2;spikes=[];score=0;coin=newCoin();state='play';addSpike();}
function newCoin(){return a+(dir>0?1:-1)*K.rnd(1.5,4);}
function addSpike(){let s;let n=0;do{s=K.rnd(0,Math.PI*2);n++;}while(n<50&&(Math.abs(Math.atan2(Math.sin(s-a),Math.cos(s-a)))<1.2||spikes.some(o=>Math.abs(Math.atan2(Math.sin(s-o.a),Math.cos(s-o.a)))<.5)));spikes.push({a:s,k:0,out:Math.random()<.5});}
function tap(){if(state!=='play'||!K.playing)return;dir*=-1;K.tone(440,.04,'triangle',.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();tap();});K.on('Space',tap);
const ang=(x,y)=>Math.abs(Math.atan2(Math.sin(x-y),Math.cos(x-y)));
function update(dt){a+=dir*sp*dt;spikes.forEach(s=>s.k=Math.min(1,s.k+dt*2));for(const s of spikes)if(s.k>=1&&ang(a,s.a)<.13){over();return;}
  if(ang(a,coin)<.15){score++;sp=Math.min(4.2,2+score*.08);K.sfx('coin');K.burst(CX+Math.cos(coin)*R,CY+Math.sin(coin)*R,12,['#ffd23f','#ff5d8f'],160,.4,5);coin=newCoin();if(spikes.length<3+score/3)addSpike();else{spikes.shift();addSpike();}}}
function over(){state='over';K.sfx('lose');K.shake(8,.3);const r=K.best('pinchos-giratorios',score);setTimeout(()=>K.menu({big:'🌀',title:score+' estrellas',text:'Toca para cambiar el sentido de giro justo antes de un pincho. Cada estrella acelera la bolita. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#ffc6ff';ctx.fillRect(-20,-20,640,900);if(a==null)return;ctx.strokeStyle='#9d4edd';ctx.lineWidth=22;ctx.beginPath();ctx.arc(CX,CY,R,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;ctx.beginPath();ctx.arc(CX-3,CY-3,R,3.5,5.5);ctx.stroke();
  spikes.forEach(s=>{ctx.save();ctx.translate(CX+Math.cos(s.a)*R,CY+Math.sin(s.a)*R);ctx.rotate(s.a+(s.out?0:Math.PI));ctx.fillStyle='#3a2e39';ctx.beginPath();ctx.moveTo(8,-14);ctx.lineTo(8+30*s.k,0);ctx.lineTo(8,14);ctx.fill();ctx.restore();});
  K.text(ctx,'⭐',CX+Math.cos(coin)*R,CY+Math.sin(coin)*R,32,'#000');const bx=CX+Math.cos(a)*R,by=CY+Math.sin(a)*R;ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.arc(bx,by,18,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(bx-6,by-6,6,0,7);ctx.fill();
  K.text(ctx,score+'',CX,CY,90,'#9d4edd');K.text(ctx,'Toca para cambiar de sentido',300,800,20,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🌀',title:'Pinchos Giratorios',text:'La bolita rosa gira sin parar por el aro. Toca (o pulsa espacio) para cambiar el sentido de giro y esquivar los pinchos. Recoge estrellas: cada una la acelera un poco más.',onPlay:reset,hint:'Toca para girar al revés'});
window.__g={get state(){return state;},get score(){return score;},tap};
})();
