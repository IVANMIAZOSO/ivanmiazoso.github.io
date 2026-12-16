// Tiburón Hambriento — come peces más pequeños, crece y huye de los grandes. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
const COL=['#ffb347','#ff5a5f','#9b30ff','#3dff8b','#ffd23f','#00d1ff','#ff8fab'];
let me,fish,state='menu',t=0,score,target=null,spawnT,lives,inv,bubbles=[],stage;
function reset(){me={x:480,y:300,s:16,vx:0,vy:0,f:1,eat:0};fish=[];score=0;lives=3;inv=2;spawnT=0;stage=1;for(let i=0;i<10;i++)spawn(true);state='play';}
function spawn(init){const dir=Math.random()<0.5?1:-1;const big=Math.random()<0.3;const s=big?K.rnd(me.s*1.2,me.s*2.6):K.rnd(Math.max(7,me.s*0.35),me.s*0.95);fish.push({x:init?K.rnd(0,960):(dir>0?-60:1020),y:K.rnd(40,570),s,dir,sp:K.rnd(40,110)*(big?0.8:1),c:COL[K.ri(0,COL.length-1)],w:Math.random()*6,bob:Math.random()*6});}
cv.addEventListener('pointerdown',e=>{target=K.pos(e);});cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)target=K.pos(e);});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,e=>{if(e.pointerType!=='mouse')target=null;}));
function update(dt){let ax=0,ay=0;if(K.down('ArrowLeft','KeyA'))ax--;if(K.down('ArrowRight','KeyD'))ax++;if(K.down('ArrowUp','KeyW'))ay--;if(K.down('ArrowDown','KeyS'))ay++;
  if(target&&!ax&&!ay){const dx=target.x-me.x,dy=target.y-me.y,d=Math.hypot(dx,dy);if(d>6){ax=dx/Math.max(d,60);ay=dy/Math.max(d,60);}}
  const sp=260-me.s*1.2;me.vx+=(ax*sp-me.vx)*Math.min(1,dt*5);me.vy+=(ay*sp-me.vy)*Math.min(1,dt*5);me.x=K.clamp(me.x+me.vx*dt,me.s,960-me.s);me.y=K.clamp(me.y+me.vy*dt,me.s,600-me.s);if(Math.abs(me.vx)>10)me.f=Math.sign(me.vx);if(me.eat>0)me.eat-=dt;if(inv>0)inv-=dt;
  spawnT-=dt;if(spawnT<=0&&fish.length<16){spawn(false);spawnT=K.rnd(0.4,1.1);}
  fish.forEach(f=>{f.x+=f.dir*f.sp*dt;f.w+=dt*8;f.y+=Math.sin(t*1.5+f.bob)*10*dt;const d=Math.hypot(f.x-me.x,f.y-me.y);
    if(d<(f.s+me.s)*0.75){if(f.s<me.s*0.95){f.dead=true;me.s+=f.s*0.08;me.eat=0.25;score+=Math.round(f.s);K.tone(300+f.s*4,0.08,'square',0.1,120);K.burst(f.x,f.y,10,[f.c,'#fff'],150,0.4,5);if(me.s>16+stage*14){stage++;K.sfx('win');}}
      else if(inv<=0&&f.s>me.s*1.05){lives--;inv=2.5;me.s=Math.max(14,me.s*0.85);K.sfx('hit');K.shake(10,0.4);if(lives<=0){state='over';const r=K.best('tiburon',score);K.sfx('lose');K.menu({big:'🦈',title:'¡Te han comido!',text:'Puntos: '+score+' · Tamaño: '+Math.round(me.s)+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Otra vez',onPlay:reset});}}}});
  fish=fish.filter(f=>!f.dead&&f.x>-120&&f.x<1080);if(Math.random()<0.08)bubbles.push({x:K.rnd(0,960),y:620,r:K.rnd(2,6)});bubbles.forEach(b=>b.y-=60*dt);bubbles=bubbles.filter(b=>b.y>-10);}
function fishShape(x,y,s,dir,c,w,isMe,open){ctx.save();ctx.translate(x,y);ctx.scale(dir,1);ctx.strokeStyle='#111';ctx.lineWidth=Math.max(2,s/8);const tail=Math.sin(w)*s*0.25;
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-s*0.8,0);ctx.lineTo(-s*1.5,-s*0.6+tail);ctx.lineTo(-s*1.5,s*0.6+tail);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,s,s*0.65,0,0,7);ctx.fill();ctx.stroke();if(isMe){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(s*0.15,s*0.25,s*0.7,s*0.3,0,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-s*0.2,-s*0.6);ctx.lineTo(s*0.1,-s*1.2);ctx.lineTo(s*0.35,-s*0.55);ctx.fill();ctx.stroke();}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*0.5,-s*0.18,s*0.2,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(s*0.55,-s*0.18,s*0.09,0,7);ctx.fill();
  if(open){ctx.fillStyle='#7a1030';ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(s*0.6,s*0.3);ctx.lineTo(s*0.95,s*0.4);ctx.fill();}ctx.restore();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,600);g.addColorStop(0,'#3ad1ff');g.addColorStop(1,'#1146a6');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,640);
  ctx.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(100+i*170+Math.sin(t+i)*20,0);ctx.lineTo(160+i*170+Math.sin(t+i)*20,0);ctx.lineTo(60+i*170,600);ctx.lineTo(0+i*170,600);ctx.fill();}
  ctx.fillStyle='#f2d38a';ctx.beginPath();ctx.moveTo(0,600);for(let x=0;x<=960;x+=40)ctx.lineTo(x,575+Math.sin(x*0.02)*10);ctx.lineTo(960,600);ctx.fill();
  ctx.strokeStyle='#2fae5a';ctx.lineWidth=8;ctx.lineCap='round';for(let i=0;i<8;i++){const x=60+i*120;ctx.beginPath();ctx.moveTo(x,590);ctx.quadraticCurveTo(x+Math.sin(t*1.5+i)*20,540,x+Math.sin(t*1.2+i)*12,490+(i%3)*20);ctx.stroke();}
  bubbles.forEach(b=>{ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.stroke();});
  if(!me){ctx.restore();return;}fish.forEach(f=>{fishShape(f.x,f.y,f.s,f.dir,f.c,f.w,false,false);if(f.s>me.s*1.05){ctx.fillStyle='#ff3d3d';ctx.font='bold 14px sans-serif';ctx.textAlign='center';ctx.fillText('!',f.x,f.y-f.s-6);}});
  if(!(inv>0&&Math.sin(t*25)>0))fishShape(me.x,me.y,me.s,me.f,'#7a8ca8',t*10,true,me.eat>0);K.drawParts(ctx);ctx.restore();
  K.text(ctx,score+' pts · tamaño '+Math.round(me.s),480,30,26,'#fff');K.text(ctx,'❤️'.repeat(Math.max(0,lives)),890,30,22,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,0);draw(dt);});
K.menu({big:'🦈',title:'Tiburón Hambriento',text:'Eres un tiburón pequeñito con mucha hambre. Come peces más pequeños que tú para crecer y huye de los más grandes, que llevan un «!» encima. Cuanto más creces, más peces puedes comerte.',onPlay:reset,hint:'Mueve el ratón o el dedo · flechas/WASD'});
window.__g={get state(){return state;},get me(){return me;},get fish(){return fish;}};
})();
