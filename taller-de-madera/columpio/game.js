// El Columpio — impulsa con las piernas en el momento justo para subir cada vez más alto. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,a,av,legs,best,time,maxA;
function reset(){a=0.15;av=0;legs=0;best=0;time=30;maxA=0;state='play';}
function kick(){if(state!=='play'||!K.playing)return;legs=1-legs;K.tone(legs?420:330,.04,'triangle',.06);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();kick();});K.on('Space',kick);
function update(dt){time-=dt;const L=1;// péndulo con bombeo: estirar piernas al subir y recoger al bajar
  const pump=(legs?1:-1)*Math.sign(a)*0.9;av+=(-9.8/2.4*Math.sin(a)+pump*0.35)*dt;av*=1-0.12*dt;a+=av*dt;a=K.clamp(a,-1.45,1.45);maxA=Math.max(maxA,Math.abs(a));
  const deg=Math.round(Math.abs(a)*57.3);if(deg>best){best=deg;if(best%15===0)K.tone(600+best*4,.05,'sine',.06);}
  if(time<=0){state='over';K.sfx('win');const r=K.best('columpio',best);setTimeout(()=>K.menu({big:'🎠',title:'¡'+best+'° de altura!',text:'Estira las piernas cuando subes hacia delante o atrás y recógelas al bajar. '+(r.record?'¡Récord!':'Récord: '+r.best+'°'),btn:'↻ Columpiarse otra vez',onPlay:reset}),500);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#bde0fe');g.addColorStop(1,'#f1e3cf');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);ctx.fillStyle='#8fbc6a';ctx.fillRect(0,760,600,100);ctx.fillStyle='#9c6644';ctx.fillRect(80,140,440,24);ctx.save();ctx.translate(100,152);ctx.rotate(0.25);ctx.fillRect(-10,0,20,640);ctx.restore();ctx.save();ctx.translate(500,152);ctx.rotate(-0.25);ctx.fillRect(-10,0,20,640);ctx.restore();if(a==null)return;
  const R=440,sx=300+Math.sin(a)*R,sy=160+Math.cos(a)*R;ctx.strokeStyle='#5e3b1f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(300,160);ctx.lineTo(sx,sy);ctx.stroke();ctx.save();ctx.translate(sx,sy);ctx.rotate(-a);ctx.fillStyle='#d4a373';ctx.fillRect(-40,0,80,12);ctx.fillStyle='#2a9d8f';K.rr(ctx,-18,-56,36,56,10);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(0,-70,16,0,7);ctx.fill();ctx.strokeStyle='#3d2314';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(10,8);if(legs){ctx.lineTo(56,4);}else{ctx.lineTo(22,30);ctx.lineTo(8,58);}ctx.stroke();ctx.restore();
  ctx.strokeStyle='rgba(61,35,20,.25)';ctx.setLineDash([6,8]);ctx.beginPath();ctx.arc(300,160,R,Math.PI/2-maxA,Math.PI/2+maxA);ctx.stroke();ctx.setLineDash([]);
  K.text(ctx,Math.round(Math.abs(a)*57.3)+'° · récord '+best+'°',300,60,30,'#3d2314');K.text(ctx,'⏱ '+Math.ceil(time)+' s · piernas: '+(legs?'estiradas':'recogidas'),300,100,18,'#5e3b1f');K.text(ctx,'Toca para cambiar las piernas',300,820,18,'#3d2314');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🎠',title:'El Columpio',text:'Toca para estirar o recoger las piernas. Para coger impulso, estíralas mientras subes y recógelas mientras bajas, como en el parque. ¿Cuántos grados alcanzas en 30 segundos?',onPlay:reset,hint:'Toca al ritmo'});
window.__g={get state(){return state;},get a(){return a;},kick};
})();
