// Protege el Globo — aparta los obstáculos con tu escudo para que el globo siga subiendo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let sh,obs,bal,state='menu',t=0,h,spawnT,pop=0,best=K.load('best-globo',0),clouds=[];
function reset(){sh={x:300,y:520,px:300,py:520,r:34};obs=[];bal={x:300,y:700};h=0;spawnT=1;pop=0;state='play';}
function pattern(){const k=K.ri(0,4),y=-60,lv=Math.min(1,h/3000);
  if(k===0){for(let i=0;i<5;i++)obs.push({x:60+i*120,y,r:22,vx:0,vy:0});}
  else if(k===1){const n=K.ri(2,4);for(let i=0;i<n;i++)obs.push({x:K.rnd(60,540),y:y-i*70,r:K.rnd(18,34),vx:0,vy:0});}
  else if(k===2){for(let i=0;i<6;i++)obs.push({x:300+Math.cos(i)*100,y:y-60+Math.sin(i)*60,r:16,vx:0,vy:0});}
  else if(k===3){obs.push({x:K.rnd(150,450),y,r:48,vx:0,vy:0});}
  else{for(let i=0;i<8;i++)obs.push({x:40+i*74,y:y-(i%2)*30,r:14+lv*6,vx:0,vy:0});}}
function update(dt){h+=dt*60;const fall=90+Math.min(110,h/40);spawnT-=dt;if(spawnT<=0){pattern();spawnT=Math.max(1.3,3-h/2500);}
  const dx=sh.px-sh.x,dy=sh.py-sh.y;const vx=dx/Math.max(dt,0.001),vy=dy/Math.max(dt,0.001);sh.x+=dx*Math.min(1,dt*25);sh.y+=dy*Math.min(1,dt*25);
  obs.forEach(o=>{o.vy+=(fall-o.vy)*dt*1.5;o.vx*=0.98;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.x<o.r){o.x=o.r;o.vx=Math.abs(o.vx)*0.6;}if(o.x>600-o.r){o.x=600-o.r;o.vx=-Math.abs(o.vx)*0.6;}
    const ddx=o.x-sh.x,ddy=o.y-sh.y,d=Math.hypot(ddx,ddy),m=o.r+sh.r;if(d<m&&d>0){const nx=ddx/d,ny=ddy/d;o.x=sh.x+nx*m;o.y=sh.y+ny*m;const rel=(o.vx-vx*0.03)*nx+(o.vy-vy*0.03)*ny;if(rel<0){o.vx-=1.8*rel*nx;o.vy-=1.8*rel*ny;}if(Math.abs(rel)>200)K.tone(260,0.03,'triangle',0.06);}});
  for(let i=0;i<obs.length;i++)for(let j=i+1;j<obs.length;j++){const a=obs[i],b=obs[j],dx2=b.x-a.x,dy2=b.y-a.y,d=Math.hypot(dx2,dy2),m=a.r+b.r;if(d<m&&d>0){const nx=dx2/d,ny=dy2/d,ov=(m-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){a.vx+=rv*nx*0.5;a.vy+=rv*ny*0.5;b.vx-=rv*nx*0.5;b.vy-=rv*ny*0.5;}}}
  obs=obs.filter(o=>o.y<960&&o.y>-600);
  for(const o of obs){if(Math.hypot(o.x-bal.x,o.y-(bal.y-20))<o.r+30){pop=1;K.sfx('boom');K.burst(bal.x,bal.y-20,40,['#ff3d6e','#fff','#ffd23f'],320,0.8,7);return;}}
  if(Math.random()<0.02)clouds.push({x:K.rnd(-50,600),y:-80,s:K.rnd(0.6,1.4)});clouds.forEach(c=>c.y+=fall*0.4*dt);clouds=clouds.filter(c=>c.y<950);}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);sh.px=p.x;sh.py=p.y-50;});cv.addEventListener('pointermove',e=>{if(!sh)return;const p=K.pos(e);if(e.pointerType==='mouse'||e.buttons){sh.px=p.x;sh.py=p.y-(e.pointerType==='mouse'?0:50);}});
function update2(dt){let mx=0,my=0;if(K.down('ArrowLeft','KeyA'))mx--;if(K.down('ArrowRight','KeyD'))mx++;if(K.down('ArrowUp','KeyW'))my--;if(K.down('ArrowDown','KeyS'))my++;if(mx||my){sh.px=K.clamp(sh.px+mx*500*dt,30,570);sh.py=K.clamp(sh.py+my*500*dt,30,830);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);const k=Math.min(1,(h||0)/6000);g.addColorStop(0,k>0.6?'#1d1b3a':'#6ec6ff');g.addColorStop(1,k>0.6?'#5b2a86':'#ffe1f0');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);
  ctx.fillStyle='rgba(255,255,255,.25)';for(let y=0;y<860;y+=20)for(let x=(y/20)%2*10;x<600;x+=20){ctx.beginPath();ctx.arc(x,(y+(h||0)*0.5)%880-10,3,0,7);ctx.fill();}
  clouds.forEach(c=>{ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(c.x,c.y,50*c.s,18*c.s,0,0,7);ctx.ellipse(c.x+30*c.s,c.y-10*c.s,34*c.s,16*c.s,0,0,7);ctx.fill();});
  if(!sh)return;
  if(pop<=0){ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bal.x,bal.y+20);ctx.quadraticCurveTo(bal.x+Math.sin(t*3)*10,bal.y+60,bal.x,bal.y+110);ctx.stroke();const bg=ctx.createRadialGradient(bal.x-12,bal.y-40,4,bal.x,bal.y-20,40);bg.addColorStop(0,'#fff');bg.addColorStop(0.3,'#ff6b8b');bg.addColorStop(1,'#d6284e');
    ctx.fillStyle=bg;ctx.beginPath();ctx.ellipse(bal.x,bal.y-20+Math.sin(t*2)*3,32,40,0,0,7);ctx.fill();ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#d6284e';ctx.beginPath();ctx.moveTo(bal.x-6,bal.y+22);ctx.lineTo(bal.x+6,bal.y+22);ctx.lineTo(bal.x,bal.y+14);ctx.fill();}
  obs.forEach(o=>{ctx.fillStyle='#4a4a58';ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(o.x-o.r*0.3,o.y-o.r*0.3,o.r*0.35,0,7);ctx.fill();});
  ctx.fillStyle='rgba(0,209,255,.25)';ctx.beginPath();ctx.arc(sh.x,sh.y,sh.r+6,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sh.x,sh.y,sh.r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle='#00b3ff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(sh.x,sh.y,sh.r-9,0,7);ctx.stroke();
  K.drawParts(ctx);K.text(ctx,Math.floor((h||0)/10)+' m',300,50,40,'#fff');K.text(ctx,'Récord: '+best+' m',500,90,18,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){if(pop>0){pop-=dt;if(pop<=0){state='over';const sc=Math.floor(h/10);const r=K.best('globo',sc);best=Math.max(best,sc);K.sfx('lose');K.menu({big:'🎈',title:'¡Pum! Globo explotado',text:'Altura: '+sc+' m'+(r.record?' · ¡Récord!':' · Mejor: '+r.best+' m'),btn:'↻ Otra vez',onPlay:reset});}}else{update2(dt);update(dt);}}K.stepParts(dt,300);draw();});
K.menu({big:'🎈',title:'Protege el Globo',text:'El globo sube sin parar y le caen obstáculos encima. Mueve el escudo para apartarlos antes de que lo toquen. Puedes empujar las bolas y lanzarlas a los lados.',onPlay:reset,hint:'Mueve el ratón o arrastra el dedo (el escudo va por encima) · flechas'});
window.__g={get state(){return state;},get obs(){return obs;},get h(){return h;},get sh(){return sh;}};
})();
