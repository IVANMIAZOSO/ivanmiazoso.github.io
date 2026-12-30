// Chef de Pizzas — pon en la pizza exactamente los ingredientes del pedido y sírvela a tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const ING=['🍅','🧀','🍄','🫒','🌶️','🍍'];
let state='menu',t=0,order,pz,score,lives,time;
function q(){order=ING.map(()=>0);const n=K.ri(2,Math.min(5,2+Math.floor(score/2)));for(let i=0;i<n;i++)order[K.ri(0,score>3?5:3)]+=K.ri(1,score>5?3:2);pz=ING.map(()=>[]);time=Math.max(8,16-score*.4);}
function reset(){score=0;lives=3;q();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y>650&&p.y<730){const i=Math.floor((p.x-15)/95);if(i>=0&&i<6){const a=K.rnd(0,6),r=K.rnd(20,120);pz[i].push({x:300+Math.cos(a)*r,y:440+Math.sin(a)*r*.9});K.tone(350+i*50,.05,'triangle',.08);}}else if(p.y>760&&p.y<840){if(p.x<300){pz=ING.map(()=>[]);K.sfx('click');}else serve();}});
function serve(){const ok=order.every((n,i)=>pz[i].length===n);if(ok){score++;K.sfx('win');K.burst(300,440,24,['#ef233c','#ffd23f'],200,.6,6);q();}else{lives--;K.sfx('bad');if(lives<=0)over();else q();}}
function over(){state='over';const r=K.best('chef-pizzas',score);setTimeout(()=>K.menu({big:'🍕',title:score+' pizzas',text:'Cada pizza tiene que llevar exactamente lo del pedido, ni uno más. Si te equivocas o se acaba el tiempo, pierdes una vida. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Abrir la pizzería',onPlay:reset}),400);}
function update(dt){time-=dt;if(time<=0){lives--;K.sfx('bad');if(lives<=0)over();else q();}}
function draw(){K.base();ctx.fillStyle='#fefae0';ctx.fillRect(0,0,600,860);for(let i=0;i<12;i++)for(let j=0;j<3;j++){if((i+j)%2){ctx.fillStyle='#e63946';ctx.fillRect(i*50,j*30,50,30);}}if(!order)return;
  ctx.fillStyle='#fff';K.rr(ctx,40,100,520,120,20);ctx.fill();K.text(ctx,'Pedido',300,125,20,'#3a2e39');let x=70;order.forEach((n,i)=>{if(!n)return;K.text(ctx,ING[i]+'×'+n,x+40,180,32,'#3a2e39');x+=110;});ctx.fillStyle='#ffd23f';ctx.fillRect(40,222,520*Math.max(0,time)/Math.max(8,16-score*.4),8);
  ctx.fillStyle='#e9a03b';ctx.beginPath();ctx.arc(300,440,170,0,7);ctx.fill();ctx.fillStyle='#d62828';ctx.beginPath();ctx.arc(300,440,148,0,7);ctx.fill();ctx.fillStyle='#ffe066';for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(300+Math.cos(i*.7)*90,440+Math.sin(i*.7)*80,30,0,7);ctx.fill();}pz.forEach((a,i)=>a.forEach(o=>K.text(ctx,ING[i],o.x,o.y,30,'#000')));
  ING.forEach((e,i)=>{const x=15+i*95;ctx.fillStyle='#e9c46a';K.rr(ctx,x+5,655,85,70,16);ctx.fill();K.text(ctx,e,x+47,684,32,'#000');K.text(ctx,pz[i].length+'',x+76,714,14,'#3a2e39');});
  ctx.fillStyle='#adb5bd';K.rr(ctx,40,765,240,70,18);ctx.fill();K.text(ctx,'🗑️ Tirar',160,800,24,'#fff');ctx.fillStyle='#2a9d8f';K.rr(ctx,320,765,240,70,18);ctx.fill();K.text(ctx,'🛎️ Servir',440,800,24,'#fff');K.text(ctx,'🍕 '+score+'  '+'❤'.repeat(lives),300,60,26,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🍕',title:'Chef de Pizzas',text:'Mira el pedido y toca los ingredientes para ponerlos en la pizza: exactamente los que pide, ni uno más. Pulsa Servir antes de que se acabe la barra. Si te equivocas, tira la pizza y empieza otra.',onPlay:reset,hint:'Toca ingredientes'});
window.__g={get state(){return state;},get order(){return order;},serve};
})();
