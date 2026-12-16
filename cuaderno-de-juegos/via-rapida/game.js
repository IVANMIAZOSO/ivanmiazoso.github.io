// Vía Rápida — corredor de 3 carriles en perspectiva: esquiva, salta y recoge monedas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
const HZ=260;let lane,lx,jump,jv,slide,obs,coins,z,speed,score,cc,state='menu',t=0,spawnZ;
function reset(){lane=1;lx=1;jump=0;jv=0;slide=0;obs=[];coins=[];z=0;speed=22;score=0;cc=0;state='play';spawnZ=40;}
function proj(lx,dz,h){const s=1/(1+dz*0.09);const y=HZ+(860-HZ)*s;const x=270+(lx-1)*230*s;return [x,y-h*s*1.0,s];}
function spawn(){const k=Math.random();const ln=K.ri(0,2);if(k<0.4)obs.push({ln,z:z+spawnZ,type:'block'});else if(k<0.65)obs.push({ln,z:z+spawnZ,type:'low'});else if(k<0.8)obs.push({ln,z:z+spawnZ,type:'high'});else{const l2=(ln+K.ri(1,2))%3;obs.push({ln,z:z+spawnZ,type:'block'});obs.push({ln:l2,z:z+spawnZ,type:'low'});}
  const cl=K.ri(0,2);for(let i=0;i<5;i++)coins.push({ln:cl,z:z+spawnZ+8+i*2.2,h:0});}
function move(d){if(!K.playing||state!=='play')return;lane=K.clamp(lane+d,0,2);K.tone(500,0.04,'triangle',0.08);}
function jmp(){if(!K.playing||state!=='play'||jump>0)return;jv=9;jump=0.001;slide=0;K.sfx('jump');}
function sld(){if(!K.playing||state!=='play')return;slide=0.7;if(jump>0)jv=-12;K.noise(0.15,0.12,1200);}
function step(dt){speed=Math.min(55,22+score/120);z+=speed*dt;score+=speed*dt*0.5;lx+=(lane-lx)*Math.min(1,dt*14);if(jump>0){jump+=jv*dt;jv-=26*dt;if(jump<=0){jump=0;jv=0;}}if(slide>0)slide-=dt;
  while(obs.length===0||obs[obs.length-1].z<z+spawnZ-Math.max(11,19-speed/8))spawn();
  for(const o of obs){const dz=o.z-z;if(dz<0.6&&dz>-0.6&&Math.round(lx)===o.ln&&!o.hit){const hitIt=o.type==='block'||(o.type==='low'&&jump<0.9)||(o.type==='high'&&slide<=0);if(hitIt){o.hit=true;over();return;}}}
  coins.forEach(c=>{const dz=c.z-z;if(!c.got&&Math.abs(dz)<0.7&&Math.round(lx)===c.ln){c.got=true;cc++;score+=10;K.sfx('coin');}});obs=obs.filter(o=>o.z>z-3);coins=coins.filter(c=>c.z>z-3&&!c.got);}
function over(){state='over';K.sfx('hit');K.shake(14);const sc=Math.floor(score),b=K.best('via',sc);setTimeout(()=>K.menu({big:'🏃',title:'¡Choque!',text:'Puntos: <b>'+sc+'</b> · Monedas: '+cc+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra carrera',onPlay:reset}),700);}
K.on('ArrowLeft',()=>move(-1));K.on('ArrowRight',()=>move(1));K.on('KeyA',()=>move(-1));K.on('KeyD',()=>move(1));K.on('ArrowUp',jmp);K.on('Space',jmp);K.on('KeyW',jmp);K.on('ArrowDown',sld);K.on('KeyS',sld);
K.swipe(cv,d=>{if(d==='left')move(-1);else if(d==='right')move(1);else if(d==='up')jmp();else sld();});
cv.addEventListener('mousedown',e=>{if(!K.playing)return;const p=K.pos(e);if(p.y<430)jmp();else if(p.x<180)move(-1);else if(p.x>360)move(1);else sld();});
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,HZ);g.addColorStop(0,'#ff9966');g.addColorStop(1,'#ffcc80');ctx.fillStyle=g;ctx.fillRect(0,0,540,HZ);
  ctx.fillStyle='#ffe082';ctx.beginPath();ctx.arc(270,HZ-10,60,Math.PI,0);ctx.fill();for(let i=0;i<9;i++){const x=((i*90-(z||0)*2)%720+720)%720-90;ctx.fillStyle='#8e5ea2';ctx.fillRect(x,HZ-40-(i%3)*25,60,40+(i%3)*25);ctx.fillStyle='#ffd54f';for(let w=0;w<3;w++)ctx.fillRect(x+8+w*18,HZ-30-(i%3)*25,8,8);}
  ctx.fillStyle='#4e8f3a';ctx.fillRect(0,HZ,540,600);ctx.fillStyle='#5d5d6e';ctx.beginPath();ctx.moveTo(270-30,HZ);ctx.lineTo(270+30,HZ);ctx.lineTo(540+260,860);ctx.lineTo(-260,860);ctx.fill();if(z==null)return;
  for(let i=0;i<30;i++){const dz=i*2-(z%2);const [x1,y1,s1]=proj(0.5,dz,0),[x2,y2]=proj(0.5,dz+0.8,0),[x3,y3]=proj(1.5,dz,0),[x4,y4]=proj(1.5,dz+0.8,0);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=Math.max(1,6*s1);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.moveTo(x3,y3);ctx.lineTo(x4,y4);ctx.stroke();}
  ctx.save();K.applyShake(ctx,0.016);const items=[];obs.forEach(o=>items.push({dz:o.z-z,o}));coins.forEach(c=>items.push({dz:c.z-z,c}));items.sort((a,b)=>b.dz-a.dz);
  for(const it of items){if(it.dz<-1)continue;if(it.o){const o=it.o;const [x,y,s]=proj(o.ln,it.dz,0);const w=180*s;if(o.type==='block'){ctx.fillStyle='#e53935';ctx.fillRect(x-w/2,y-190*s,w,190*s);ctx.fillStyle='#ffeb3b';for(let k=0;k<3;k++)ctx.fillRect(x-w/2,y-190*s+k*60*s+20*s,w,14*s);}
      else if(o.type==='low'){ctx.fillStyle='#fb8c00';ctx.fillRect(x-w/2,y-60*s,w,22*s);ctx.fillStyle='#424242';ctx.fillRect(x-w/2+5*s,y-40*s,10*s,40*s);ctx.fillRect(x+w/2-15*s,y-40*s,10*s,40*s);}
      else{ctx.fillStyle='#1e88e5';ctx.fillRect(x-w/2,y-220*s,w,110*s);ctx.fillStyle='#424242';ctx.fillRect(x-w/2,y-110*s,10*s,110*s);ctx.fillRect(x+w/2-10*s,y-110*s,10*s,110*s);K.text(ctx,'⬇',x,y-165*s,60*s,'#fff');}}
    else{const c=it.c;const [x,y,s]=proj(c.ln,it.dz,60);ctx.fillStyle='#ffd600';ctx.beginPath();ctx.ellipse(x,y,22*s*Math.abs(Math.cos(t*4)),22*s,0,0,7);ctx.fill();}}
  const [px,py]=proj(lx,0,0);const sl=slide>0,jh=jump*60;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(px,py-4,40,10,0,0,7);ctx.fill();const by=py-jh;
  if(sl){ctx.fillStyle='#00acc1';K.rr(ctx,px-40,by-50,80,40,14);ctx.fill();ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.arc(px+36,by-40,16,0,7);ctx.fill();}
  else{const leg=Math.sin(t*16)*14;ctx.strokeStyle='#37474f';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px-8,by-60);ctx.lineTo(px-8+leg,by-10);ctx.moveTo(px+8,by-60);ctx.lineTo(px+8-leg,by-10);ctx.stroke();ctx.fillStyle='#00acc1';K.rr(ctx,px-26,by-130,52,76,16);ctx.fill();ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.arc(px,by-150,22,0,7);ctx.fill();ctx.fillStyle='#e53935';ctx.fillRect(px-24,by-172,48,14);}
  ctx.restore();K.text(ctx,String(Math.floor(score)),270,50,46,'#fff');K.text(ctx,'🪙 '+cc,510,40,24,'#fff','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);draw();});reset();state='menu';
K.menu({big:'🏃',title:'Vía Rápida',text:'Corre sin parar por la avenida: cambia de carril para esquivar los muros rojos, salta las vallas naranjas y deslízate bajo los carteles azules. Recoge monedas y aguanta lo más posible.',onPlay:reset,hint:'Flechas/WASD · móvil: desliza en las 4 direcciones'});
window.__g={get state(){return state;},get score(){return Math.floor(score);},get lane(){return lane;},move,jmp,sld};
})();
