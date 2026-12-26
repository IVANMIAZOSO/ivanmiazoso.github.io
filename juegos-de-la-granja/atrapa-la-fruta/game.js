// Atrapa la Fruta — mueve la cesta y recoge la fruta que cae, evita las bombas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const FR=['🍎','🍌','🍇','🍓','🍊','🍍','🍉','🍒'];let bx,items,score,lives,state='menu',t=0,spawnT,rate,combo,tx=null,pops;
function reset(){bx=300;items=[];score=0;lives=3;spawnT=0;rate=0.9;combo=0;state='play';pops=[];}
function spawn(){const r=Math.random();const k=r<0.14?'bomb':r<0.19?'gold':r<0.22?'heart':'fruit';items.push({x:K.ri(40,560),y:-40,vy:K.rnd(160,240)+score*0.4,k,e:FR[K.ri(0,FR.length-1)],r:K.rnd(-1,1),vr:K.rnd(-3,3)});}
function step(dt){let v=0;if(K.down('ArrowLeft','KeyA'))v=-1;if(K.down('ArrowRight','KeyD'))v=1;if(v)bx+=v*560*dt;else if(tx!=null)bx+=(tx-bx)*Math.min(1,dt*14);bx=K.clamp(bx,60,540);
  spawnT-=dt;if(spawnT<=0){spawn();rate=Math.max(0.32,rate-0.006);spawnT=rate;}
  for(let i=items.length-1;i>=0;i--){const it=items[i];it.y+=it.vy*dt;it.r+=it.vr*dt;if(it.y>740&&it.y<790&&Math.abs(it.x-bx)<70){items.splice(i,1);catchIt(it);continue;}if(it.y>900){items.splice(i,1);if(it.k==='fruit'){combo=0;lives--;K.tone(160,0.2,'sawtooth',0.1);if(lives<=0)over();}}}
  pops.forEach(p=>{p.y-=40*dt;p.l-=dt;});pops=pops.filter(p=>p.l>0);}
function catchIt(it){if(it.k==='bomb'){lives--;combo=0;K.sfx('boom');K.shake(12);K.burst(bx,760,30,['#ff5722','#ffeb3b','#333'],300,0.7,6);if(lives<=0)over();return;}
  if(it.k==='heart'){lives=Math.min(5,lives+1);K.sfx('power');pops.push({x:bx,y:720,t:'+❤️',l:1});return;}combo++;const pts=(it.k==='gold'?50:10)*(1+Math.floor(combo/10));score+=pts;pops.push({x:bx,y:720,t:'+'+pts,l:0.8});K.tone(600+Math.min(combo,20)*30,0.06,'triangle',0.1);K.burst(it.x,760,10,['#ffeb3b','#8bc34a','#ff4081'],160,0.4,4);}
function over(){state='over';K.sfx('lose');const b=K.best('fruta',score);setTimeout(()=>K.menu({big:'🧺',title:'¡Se acabó!',text:'Puntos: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),500);}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||tx!=null)tx=K.pos(e).x;});window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')tx=null;});
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#81d4fa');g.addColorStop(1,'#e1f5fe');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);
  ctx.fillStyle='#fff59d';ctx.beginPath();ctx.arc(500,100,50,0,7);ctx.fill();ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.ellipse(120,860,300,120,0,0,7);ctx.ellipse(500,880,300,130,0,0,7);ctx.fill();
  ctx.fillStyle='#795548';ctx.fillRect(30,40,24,200);ctx.fillRect(546,30,24,220);ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(42,40,80,0,7);ctx.arc(558,30,90,0,7);ctx.fill();if(bx==null)return;ctx.save();K.applyShake(ctx,0.016);
  items.forEach(it=>{ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.r);ctx.font='52px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(it.k==='bomb'?'💣':it.k==='gold'?'⭐':it.k==='heart'?'💖':it.e,0,0);ctx.restore();});
  ctx.fillStyle='#a1662f';ctx.beginPath();ctx.moveTo(bx-70,760);ctx.lineTo(bx+70,760);ctx.lineTo(bx+55,820);ctx.lineTo(bx-55,820);ctx.fill();ctx.strokeStyle='#6d4c2a';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(bx-66+i*2,772+i*14);ctx.lineTo(bx+66-i*2,772+i*14);ctx.stroke();}ctx.strokeStyle='#6d4c2a';ctx.lineWidth=6;ctx.beginPath();ctx.arc(bx,760,60,Math.PI,0);ctx.stroke();
  pops.forEach(p=>{ctx.globalAlpha=Math.min(1,p.l*2);K.text(ctx,p.t,p.x,p.y,30,'#ff6f00');});ctx.globalAlpha=1;K.drawParts(ctx);ctx.restore();
  K.text(ctx,score+' pts',24,36,32,'#e65100','left');K.text(ctx,'❤️'.repeat(Math.max(0,lives)),576,36,26,'#fff','right');if(combo>=5)K.text(ctx,'Combo x'+combo,300,80,26,'#d81b60');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,400);draw();});reset();state='menu';
K.menu({big:'🧺',title:'Atrapa la Fruta',text:'Mueve la cesta para recoger toda la fruta que cae del árbol. Si se te cae una fruta o atrapas una bomba, pierdes una vida. Las estrellas valen 50 y los corazones te dan una vida.',onPlay:reset,hint:'Mueve el ratón o el dedo · flechas ← →'});
window.__g={get state(){return state;},get score(){return score;},get lives(){return lives;},set bx(v){bx=v;}};
})();
