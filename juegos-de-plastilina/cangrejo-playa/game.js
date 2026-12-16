// Cangrejo Playero — el cangrejo recoge conchas en la orilla y se esconde de las olas grandes. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,cx,tx,shells,wave,score,lives,sp,warn;
function reset(){cx=300;tx=300;shells=[];wave=null;score=0;lives=3;sp=0;warn=4;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
function update(dt){if(K.down('ArrowLeft','KeyA'))tx=cx-60;if(K.down('ArrowRight','KeyD'))tx=cx+60;tx=K.clamp(tx,40,560);cx+=(tx-cx)*Math.min(1,dt*7);
  sp-=dt;if(sp<=0){sp=K.rnd(.6,1.2);shells.push({x:K.ri(40,560),y:K.ri(560,700),e:Math.random()<.15?'⭐':'🐚',l:4});}shells.forEach(s=>s.l-=dt);shells=shells.filter(s=>{if(Math.abs(s.x-cx)<40&&Math.abs(s.y-680)<70){score+=s.e==='⭐'?5:1;K.sfx('coin');return false;}return s.l>0;});
  warn-=dt;if(!wave&&warn<=0){const safe=K.ri(0,2);wave={k:0,safe};K.noise(.6,.06,400);}
  if(wave){wave.k+=dt*.5;if(wave.k>.55&&!wave.hit){wave.hit=1;const zone=Math.floor(cx/200);if(zone!==wave.safe){lives--;K.sfx('bad');K.shake(10,.4);if(lives<=0)over();}else K.tone(700,.1,'sine',.08);}if(wave.k>1){wave=null;warn=Math.max(2.5,5-score*.05);}}}
function over(){if(state!=='play')return;state='over';const r=K.best('cangrejo-playa',score);setTimeout(()=>K.menu({big:'🦀',title:score+' conchas',text:'Cuando viene la ola grande, corre a la roca donde aparece la bandera verde. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#48cae4';ctx.fillRect(-20,-20,640,420);ctx.fillStyle='#f4d58d';ctx.fillRect(-20,400,640,480);if(cx==null)return;
  for(let z=0;z<3;z++){if(wave&&z===wave.safe){ctx.fillStyle='#8d99ae';K.rr(ctx,z*200+50,740,100,60,30);ctx.fill();ctx.fillStyle='#52b788';ctx.fillRect(z*200+96,650,6,90);ctx.beginPath();ctx.moveTo(z*200+102,650);ctx.lineTo(z*200+140,665);ctx.lineTo(z*200+102,680);ctx.fill();}}
  shells.forEach(s=>K.text(ctx,s.e,s.x,s.y,32,'#000'));
  ctx.fillStyle='#ef233c';ctx.beginPath();ctx.ellipse(cx,690,36,24,0,0,7);ctx.fill();const cl=Math.sin(t*8)*6;ctx.beginPath();ctx.arc(cx-44,670+cl,14,0,7);ctx.arc(cx+44,670-cl,14,0,7);ctx.fill();ctx.strokeStyle='#ef233c';ctx.lineWidth=5;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(cx-30,700+i*6);ctx.lineTo(cx-48,712+i*10);ctx.moveTo(cx+30,700+i*6);ctx.lineTo(cx+48,712+i*10);ctx.stroke();}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx-10,668,7,0,7);ctx.arc(cx+10,668,7,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(cx-10,668,3,0,7);ctx.arc(cx+10,668,3,0,7);ctx.fill();
  if(wave){const y=380+wave.k*900*(wave.k<.6?1:(1.2-wave.k)*1.5);ctx.fillStyle='rgba(0,119,182,.85)';ctx.fillRect(-20,-20,640,Math.min(y,880));ctx.fillStyle='#fff';for(let x=0;x<600;x+=40){ctx.beginPath();ctx.arc(x+20,Math.min(y,880),22,Math.PI,0);ctx.fill();}}
  K.text(ctx,'🐚 '+score+'   '+'❤'.repeat(lives),300,50,30,'#fff');if(warn<1.5&&!wave)K.text(ctx,'¡Ola grande! Corre a la bandera',300,120,26,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw(dt);});
K.menu({big:'🦀',title:'Cangrejo Playero',text:'Arrastra (o usa las flechas) para mover al cangrejo y recoger conchas y estrellas. Cuando llegue una ola grande, aparecerá una roca con bandera verde: ponte allí para que no te arrastre.',onPlay:reset,hint:'Arrastra a los lados'});
window.__g={get state(){return state;},get score(){return score;},get wave(){return wave;}};
})();
