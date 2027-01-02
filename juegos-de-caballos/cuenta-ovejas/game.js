// Cuenta Ovejas — cuenta cuántas ovejas saltan la valla (¡cuidado con las que se dan la vuelta!). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,lvl,sheep,spawn,left,count,phase,ans,lives,score,queue;
function newLvl(){const n=5+lvl*2;queue=[];let tt=0.6;for(let i=0;i<n;i++){tt+=K.rnd(0.35,1.1)/(1+lvl*0.12);const k=lvl>1&&Math.random()<0.18+lvl*0.02?(Math.random()<.5?'back':'wolf'):'sheep';queue.push({at:tt,k});}sheep=[];count=queue.filter(q=>q.k==='sheep').length;phase='watch';ans=0;t=0;}
function reset(){lvl=1;lives=3;score=0;newLvl();state='play';}
function answer(){const ok=ans===count;if(ok){score+=10*lvl;K.sfx('win');K.burst(480,200,40,['#fff','#ffe066'],250,1,5);}else{lives--;K.sfx('lose');}phase='res';setTimeout(()=>{if(lives<=0){state='over';const r=K.best('ovejas',score);K.menu({big:'🐑',title:'¡A dormir!',text:'Has llegado al nivel '+lvl+' con '+score+' puntos. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Contar otra vez',onPlay:reset});}else{if(ok)lvl++;newLvl();}},1800);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||phase!=='ask')return;const p=K.pos(e);if(p.y>380&&p.y<470){if(p.x>200&&p.x<320)ans=Math.max(0,ans-1);else if(p.x>640&&p.x<760)ans++;else if(p.x>380&&p.x<580)answer();K.sfx('click');}});
K.on('ArrowUp',()=>phase==='ask'&&ans++);K.on('ArrowDown',()=>phase==='ask'&&(ans=Math.max(0,ans-1)));K.on('Enter',()=>phase==='ask'&&answer());
function update(dt){if(phase!=='watch')return;while(queue.length&&queue[0].at<=t){const q=queue.shift();sheep.push({x:-60,k:q.k,y:0,vy:0,j:0,sp:K.rnd(190,260)+lvl*15});}
  sheep.forEach(s=>{if(s.k==='back'&&s.x>380&&!s.turn){s.turn=1;}s.x+=(s.turn?-1:1)*s.sp*dt;if(!s.turn&&s.x>400&&!s.j){s.j=1;s.vy=-420;K.tone(s.k==='wolf'?160:520,0.08,s.k==='wolf'?'sawtooth':'triangle',0.08);}if(s.j){s.vy+=1100*dt;s.y=Math.min(0,s.y+s.vy*dt);}});
  sheep=sheep.filter(s=>s.x<1040&&s.x>-80);if(!queue.length&&!sheep.length){phase='ask';}}
function body(x,y,k,dir){ctx.save();ctx.translate(x,y);ctx.scale(dir,1);if(k==='wolf'){ctx.fillStyle='#8d99ae';ctx.beginPath();ctx.ellipse(0,0,34,18,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(26,-8);ctx.lineTo(50,-2);ctx.lineTo(28,8);ctx.fill();ctx.beginPath();ctx.moveTo(30,-12);ctx.lineTo(34,-28);ctx.lineTo(40,-12);ctx.fill();ctx.fillStyle='#3d2c2e';ctx.beginPath();ctx.arc(38,-6,2.5,0,7);ctx.fill();}
  else{ctx.fillStyle='#fff';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(-18+i*9,-4+(i%2)*6,13,0,7);ctx.fill();}ctx.fillStyle='#3d2c2e';ctx.beginPath();ctx.ellipse(28,-4,10,8,0,0,7);ctx.fill();ctx.fillRect(-16,10,4,14);ctx.fillRect(12,10,4,14);}ctx.restore();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#3a2e5c');g.addColorStop(1,'#7b6fb0');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);for(let i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(0.4+0.4*Math.sin(t*2+i))+')';ctx.fillRect((i*97)%960,(i*53)%220,2,2);}ctx.fillStyle='#fff3c4';ctx.beginPath();ctx.arc(820,90,40,0,7);ctx.fill();ctx.fillStyle='#3a2e5c';ctx.beginPath();ctx.arc(838,80,36,0,7);ctx.fill();
  ctx.fillStyle='#6a994e';ctx.fillRect(0,330,960,210);ctx.fillStyle='#a47148';for(let i=0;i<4;i++)ctx.fillRect(390+i*10,250,6,90);ctx.fillRect(380,268,60,8);ctx.fillRect(380,300,60,8);if(!sheep)return;
  sheep.forEach(s=>body(s.x,310+s.y,s.k,s.turn?-1:1));K.text(ctx,'Nivel '+lvl+' · '+'❤️'.repeat(lives)+' · '+score+' pts',160,30,20,'#fff');
  if(phase==='watch')K.text(ctx,'Cuenta solo las OVEJAS que saltan la valla',480,450,24,'#fff');
  if(phase==='ask'){K.text(ctx,'¿Cuántas ovejas han saltado?',480,340,30,'#fff');[[200,'−'],[640,'+']].forEach(([x,l])=>{ctx.fillStyle='#fff';K.rr(ctx,x,385,120,80,20);ctx.fill();K.text(ctx,l,x+60,425,46,'#3a2e5c');});ctx.fillStyle='#ffe066';K.rr(ctx,380,385,200,80,20);ctx.fill();K.text(ctx,ans+' ✔',480,425,44,'#3a2e5c');}
  if(phase==='res')K.text(ctx,ans===count?'¡Correcto! Eran '+count:'Eran '+count+' ovejas',480,420,36,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🐑',title:'Cuenta Ovejas',text:'Las ovejas saltan la valla de noche: cuéntalas. Pero ojo: algunas se dan la vuelta antes de saltar y a veces se cuela un lobo. Al final, di cuántas ovejas saltaron.',onPlay:reset,hint:'Mira y cuenta · luego − / +'});
window.__g={get state(){return state;},get count(){return count;},get phase(){return phase;},setAns:v=>ans=v,answer};
})();
