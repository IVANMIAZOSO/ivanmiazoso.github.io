// Perro Pastor — guía al perro para meter todas las ovejas en el redil. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
let dog,sheep,pen,state='menu',t=0,lvl=1,time,target=null,bark=0,rocks;
function reset(){dog={x:120,y:320};target=null;const n=4+lvl*2;pen={x:780,y:K.rnd(160,480),w:130,h:150};sheep=Array.from({length:n},()=>({x:K.rnd(250,600),y:K.rnd(80,560),vx:0,vy:0,in:false,ph:Math.random()*6}));rocks=Array.from({length:Math.min(6,lvl+1)},()=>({x:K.rnd(300,700),y:K.rnd(60,580),r:K.rnd(22,38)}));time=40+n*6;state='play';}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.x>860&&p.y>570)return;if(state==='play'&&K.playing)target=p;});cv.addEventListener('pointermove',e=>{if(target&&e.buttons)target=K.pos(e);});
function doBark(){if(bark>0||state!=='play')return;bark=1.2;K.tone(300,0.08,'sawtooth',0.12);setTimeout(()=>K.tone(260,0.1,'sawtooth',0.1),90);sheep.forEach(s=>{const d=Math.hypot(s.x-dog.x,s.y-dog.y);if(d<200&&!s.in){s.vx+=(s.x-dog.x)/d*220;s.vy+=(s.y-dog.y)/d*220;}});}
K.on('Space',doBark);cv.addEventListener('dblclick',doBark);
const inPen=s=>s.x>pen.x+8&&s.x<pen.x+pen.w-8&&s.y>pen.y+8&&s.y<pen.y+pen.h-8;
function update(dt){time-=dt;bark=Math.max(0,bark-dt);let mx=(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0),my=(K.down('ArrowDown','KeyS')?1:0)-(K.down('ArrowUp','KeyW')?1:0);if(mx||my){target=null;const l=Math.hypot(mx,my);dog.x+=mx/l*260*dt;dog.y+=my/l*260*dt;}
  else if(target){const dx=target.x-dog.x,dy=target.y-dog.y,d=Math.hypot(dx,dy);if(d>5){dog.x+=dx/d*Math.min(d,280*dt);dog.y+=dy/d*Math.min(d,280*dt);}}dog.x=K.clamp(dog.x,15,945);dog.y=K.clamp(dog.y,15,625);
  sheep.forEach(s=>{if(s.in){s.x+=Math.sin(t+s.ph)*8*dt;return;}const dx=s.x-dog.x,dy=s.y-dog.y,d=Math.hypot(dx,dy);if(d<130){s.vx+=dx/d*(130-d)*4*dt;s.vy+=dy/d*(130-d)*4*dt;}
    let cx=0,cy=0,n=0;sheep.forEach(o=>{if(o!==s&&!o.in){const dd=Math.hypot(o.x-s.x,o.y-s.y);if(dd<120){cx+=o.x;cy+=o.y;n++;}if(dd<26&&dd>0){s.vx-=(o.x-s.x)/dd*40*dt*10;s.vy-=(o.y-s.y)/dd*40*dt*10;}}});if(n){s.vx+=(cx/n-s.x)*0.4*dt;s.vy+=(cy/n-s.y)*0.4*dt;}
    s.vx+=Math.sin(t*0.7+s.ph)*6*dt;s.vy+=Math.cos(t*0.6+s.ph)*6*dt;s.vx*=1-1.8*dt;s.vy*=1-1.8*dt;const sp=Math.hypot(s.vx,s.vy);if(sp>150){s.vx*=150/sp;s.vy*=150/sp;}
    const nx=s.x+s.vx*dt,ny=s.y+s.vy*dt;// valla del redil: solo se entra por la izquierda
    const wasOut=!(s.x>pen.x&&s.x<pen.x+pen.w&&s.y>pen.y&&s.y<pen.y+pen.h);const willIn=nx>pen.x&&nx<pen.x+pen.w&&ny>pen.y&&ny<pen.y+pen.h;if(wasOut&&willIn&&s.x>pen.x){s.vx*=-0.5;s.vy*=-0.5;}else{s.x=nx;s.y=ny;}
    rocks.forEach(r=>{const dd=Math.hypot(s.x-r.x,s.y-r.y);if(dd<r.r+12){s.x=r.x+(s.x-r.x)/dd*(r.r+12);s.y=r.y+(s.y-r.y)/dd*(r.r+12);}});s.x=K.clamp(s.x,14,946);s.y=K.clamp(s.y,14,626);
    if(inPen(s)){s.in=true;K.tone(520,0.12,'triangle',0.1);setTimeout(()=>K.tone(780,0.1,'triangle',0.08),110);K.burst(s.x,s.y,10,['#fff','#ffd166'],140,0.5,4);}});
  if(sheep.every(s=>s.in)){state='over';K.sfx('win');const sc=Math.ceil(time);const r=K.best('pastor-'+lvl,sc);setTimeout(()=>K.menu({big:'🐑',title:'¡Rebaño a salvo!',text:'Te sobraron '+sc+' s.'+(r.record?' ¡Récord del nivel!':''),btn:'▶ Nivel '+(lvl+1),onPlay:()=>{lvl++;reset();}}),900);}
  else if(time<=0){state='over';K.sfx('lose');const n=sheep.filter(s=>s.in).length;setTimeout(()=>K.menu({big:'🐑',title:'¡Se hizo de noche!',text:'Metiste '+n+' de '+sheep.length+' ovejas. Ladra (doble toque o Espacio) para empujarlas.',btn:'↻ Reintentar',onPlay:reset}),700);}}
function draw(){K.base();ctx.fillStyle='#b7e4c7';ctx.fillRect(0,0,960,640);for(let i=0;i<120;i++){ctx.fillStyle='rgba(45,106,79,.25)';ctx.fillRect((i*137)%960,(i*71)%640,3,8);}
  if(!sheep)return;rocks.forEach(r=>{ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,7);ctx.fill();ctx.fillStyle='#ced4da';ctx.beginPath();ctx.arc(r.x-r.r*.3,r.y-r.r*.3,r.r*.4,0,7);ctx.fill();});
  ctx.fillStyle='#d4a373';ctx.fillRect(pen.x,pen.y,pen.w,pen.h);ctx.strokeStyle='#7f5539';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(pen.x,pen.y+40);ctx.lineTo(pen.x,pen.y);ctx.lineTo(pen.x+pen.w,pen.y);ctx.lineTo(pen.x+pen.w,pen.y+pen.h);ctx.lineTo(pen.x,pen.y+pen.h);ctx.lineTo(pen.x,pen.y+pen.h-40);ctx.stroke();K.text(ctx,'⬅ entrada',pen.x+pen.w/2,pen.y-16,16,'#7f5539');
  sheep.forEach(s=>{ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.ellipse(s.x+3,s.y+10,16,6,0,0,7);ctx.fill();ctx.fillStyle='#fff';for(let k=0;k<5;k++){ctx.beginPath();ctx.arc(s.x-9+k*4.5,s.y-3+(k%2)*5,8,0,7);ctx.fill();}ctx.fillStyle='#3d3d3d';ctx.beginPath();ctx.arc(s.x+(s.vx>=0?14:-14),s.y-2,6,0,7);ctx.fill();});
  if(bark>0.8){ctx.strokeStyle='rgba(255,255,255,'+(bark-0.8)*2+')';ctx.lineWidth=4;ctx.beginPath();ctx.arc(dog.x,dog.y,(1.2-bark)*500,0,7);ctx.stroke();}
  ctx.fillStyle='#6f4518';ctx.beginPath();ctx.ellipse(dog.x,dog.y,18,11,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(dog.x+12,dog.y-6,8,0,7);ctx.fill();ctx.fillStyle='#3d3d3d';ctx.beginPath();ctx.arc(dog.x+17,dog.y-7,2.5,0,7);ctx.fill();
  if(target){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(target.x,target.y,10,0,7);ctx.stroke();}
  K.text(ctx,'Nivel '+lvl+' · 🐑 '+sheep.filter(s=>s.in).length+'/'+sheep.length,140,30,24,'#1b4332');K.text(ctx,'⏱ '+Math.max(0,Math.ceil(time)),880,30,24,time<10?'#e63946':'#1b4332');
  ctx.fillStyle=bark>0?'rgba(0,0,0,.2)':'#ffd166';K.rr(ctx,860,570,84,56,16);ctx.fill();K.text(ctx,'¡Guau!',902,598,20,'#3d3d3d');K.drawParts(ctx);}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.x>860&&p.y>570){target=null;doBark();}},true);
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,100);draw();});
K.menu({big:'🐑',title:'Perro Pastor',text:'Las ovejas huyen del perro y se mueven en grupo. Toca o arrastra para mover al perro (o usa las flechas) y empújalas hasta el redil, que solo tiene la entrada a la izquierda. «¡Guau!» las espanta de golpe.',onPlay:reset,hint:'Toca para mover · botón ¡Guau!'});
window.__g={get state(){return state;},get sheep(){return sheep;},get dog(){return dog;},doBark};
})();
