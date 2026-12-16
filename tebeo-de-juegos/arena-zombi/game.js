// Arena Zombi — sobrevive a oleadas de zombis de dibujos animados con disparo automático. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
let P,Z,BUL,GEM,state='menu',t=0,wave,spawnT,toSpawn,kills,score,fireT,aim={x:0,y:0},stick=null,lvl,xp,upg,inv,msgT=0,msg='';
function reset(){P={x:480,y:320,hp:100,sp:220,rate:0.38,dmg:1,multi:1};Z=[];BUL=[];GEM=[];wave=1;toSpawn=8;spawnT=1;kills=0;score=0;fireT=0;lvl=1;xp=0;upg=null;inv=0;state='play';banner('¡Oleada 1!');}
function banner(m){msg=m;msgT=2;}
function spawn(){const side=K.ri(0,3),x=side===0?-30:side===1?990:K.rnd(0,960),y=side===2?-30:side===3?670:K.rnd(0,640);const big=wave>2&&Math.random()<0.12,fast=wave>1&&Math.random()<0.2;
  Z.push({x,y,hp:big?6+wave:fast?1:1+Math.floor(wave/3),r:big?30:fast?15:19,sp:big?45:fast?120:60+wave*3,big,fast,w:Math.random()*6,hit:0});}
function nearest(){let b=null,bd=1e9;Z.forEach(z=>{const d=Math.hypot(z.x-P.x,z.y-P.y);if(d<bd){bd=d;b=z;}});return b;}
function fire(){const z=nearest();if(!z)return;const a=Math.atan2(z.y-P.y,z.x-P.x);for(let i=0;i<P.multi;i++){const o=(i-(P.multi-1)/2)*0.18;BUL.push({x:P.x,y:P.y,vx:Math.cos(a+o)*620,vy:Math.sin(a+o)*620,l:1.2});}K.tone(700,0.05,'square',0.04,300);}
const UPG=[['⚡ Disparo más rápido',p=>p.rate*=0.8],['🔫 Bala extra',p=>p.multi++],['💥 Más daño',p=>p.dmg++],['👟 Más velocidad',p=>p.sp*=1.15],['❤️ Curar 50',p=>p.hp=Math.min(100,p.hp+50)]];
function levelUp(){lvl++;xp=0;const o=UPG.slice();for(let i=o.length-1;i>0;i--){const j=K.ri(0,i);[o[i],o[j]]=[o[j],o[i]];}upg=o.slice(0,3);K.sfx('power');}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);if(upg){upg.forEach((u,i)=>{const x=150+i*230;if(p.x>x&&p.x<x+200&&p.y>260&&p.y<400){u[1](P);upg=null;K.sfx('coin');}});return;}stick={sx:p.x,sy:p.y,x:p.x,y:p.y};});
cv.addEventListener('pointermove',e=>{if(stick){const p=K.pos(e);stick.x=p.x;stick.y=p.y;}});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>stick=null));
['Digit1','Digit2','Digit3'].forEach((k,i)=>K.on(k,()=>{if(upg&&upg[i]){upg[i][1](P);upg=null;K.sfx('coin');}}));
function update(dt){if(upg)return;let mx=0,my=0;if(K.down('ArrowLeft','KeyA'))mx--;if(K.down('ArrowRight','KeyD'))mx++;if(K.down('ArrowUp','KeyW'))my--;if(K.down('ArrowDown','KeyS'))my++;
  if(stick){const dx=stick.x-stick.sx,dy=stick.y-stick.sy,d=Math.hypot(dx,dy);if(d>8){mx=dx/Math.max(d,60);my=dy/Math.max(d,60);}}const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m;}
  P.x=K.clamp(P.x+mx*P.sp*dt,20,940);P.y=K.clamp(P.y+my*P.sp*dt,20,620);if(inv>0)inv-=dt;
  fireT-=dt;if(fireT<=0){fireT=P.rate;fire();}
  if(toSpawn>0){spawnT-=dt;if(spawnT<=0){spawn();toSpawn--;spawnT=Math.max(0.25,1.1-wave*0.07);}}else if(!Z.length){wave++;toSpawn=8+wave*4;banner('¡Oleada '+wave+'!');K.sfx('win');}
  BUL.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;});
  Z.forEach(z=>{const a=Math.atan2(P.y-z.y,P.x-z.x);z.x+=Math.cos(a)*z.sp*dt;z.y+=Math.sin(a)*z.sp*dt;z.w+=dt*8;if(z.hit>0)z.hit-=dt;
    BUL.forEach(b=>{if(b.l>0&&Math.hypot(b.x-z.x,b.y-z.y)<z.r+5){b.l=0;z.hp-=P.dmg;z.hit=0.1;K.tone(220,0.04,'square',0.05);}});
    if(Math.hypot(z.x-P.x,z.y-P.y)<z.r+16&&inv<=0){P.hp-=z.big?20:10;inv=0.6;K.sfx('hit');K.shake(8,0.25);}});
  Z=Z.filter(z=>{if(z.hp<=0){kills++;score+=z.big?50:z.fast?15:10;GEM.push({x:z.x,y:z.y,v:z.big?5:1});K.burst(z.x,z.y,14,['#7bd66b','#3b7a2a','#fff'],200,0.5,6);K.noise(0.1,0.12,900,null,'lowpass');return false;}return true;});
  BUL=BUL.filter(b=>b.l>0&&b.x>-20&&b.x<980&&b.y>-20&&b.y<660);
  GEM=GEM.filter(g=>{const d=Math.hypot(g.x-P.x,g.y-P.y);if(d<120){g.x+=(P.x-g.x)*dt*8;g.y+=(P.y-g.y)*dt*8;}if(d<20){xp+=g.v;K.tone(1200,0.03,'sine',0.05);if(xp>=lvl*8)levelUp();return false;}return true;});
  if(P.hp<=0){state='over';const r=K.best('zombi',score);K.sfx('lose');K.menu({big:'🧟',title:'¡Te han pillado!',text:'Oleada '+wave+' · Zombis: '+kills+' · Puntos: '+score+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Otra vez',onPlay:reset});}}
function zombie(z){ctx.save();ctx.translate(z.x,z.y);const s=z.r/19;ctx.scale(s,s);const wb=Math.sin(z.w)*3;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,18,16,5,0,0,7);ctx.fill();
  ctx.fillStyle=z.hit>0?'#fff':z.fast?'#9be15d':z.big?'#6a9c4f':'#7bd66b';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,wb*0.3,17,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-6,-3,5,0,7);ctx.arc(7,-4,4,0,7);ctx.fill();ctx.fillStyle='#c00';ctx.beginPath();ctx.arc(-6,-3,2,0,7);ctx.arc(7,-4,2,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.beginPath();ctx.moveTo(-7,8);ctx.lineTo(-3,6);ctx.lineTo(1,9);ctx.lineTo(5,6);ctx.lineTo(8,8);ctx.stroke();
  ctx.strokeStyle=z.big?'#6a9c4f':'#7bd66b';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-12,4);ctx.lineTo(-22,0+wb);ctx.moveTo(12,4);ctx.lineTo(22,-2-wb);ctx.stroke();ctx.restore();}
function hero(){ctx.save();ctx.translate(P.x,P.y);if(inv>0&&Math.sin(t*40)>0)ctx.globalAlpha=0.4;const z=nearest();const a=z?Math.atan2(z.y-P.y,z.x-P.x):0;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,18,16,5,0,0,7);ctx.fill();
  ctx.save();ctx.rotate(a);ctx.fillStyle='#333';ctx.fillRect(8,-4,22,8);ctx.restore();ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,16,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#ff5a5f';ctx.fillRect(-16,-10,32,6);ctx.strokeRect(-16,-10,32,6);
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-5+Math.cos(a)*3,0,2.5,0,7);ctx.arc(5+Math.cos(a)*3,0,2.5,0,7);ctx.fill();ctx.restore();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);ctx.fillStyle='#c9b07a';ctx.fillRect(-20,-20,1000,680);ctx.fillStyle='rgba(120,90,40,.18)';for(let y=0;y<640;y+=24)for(let x=(y/24)%2*12;x<960;x+=24){ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();}
  ctx.strokeStyle='rgba(90,60,20,.3)';ctx.lineWidth=6;ctx.strokeRect(10,10,940,620);if(!P){ctx.restore();return;}
  GEM.forEach(g=>{ctx.fillStyle=g.v>1?'#ff5a5f':'#00e5ff';ctx.beginPath();ctx.moveTo(g.x,g.y-8);ctx.lineTo(g.x+6,g.y);ctx.lineTo(g.x,g.y+8);ctx.lineTo(g.x-6,g.y);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=1.5;ctx.stroke();});
  Z.forEach(zombie);hero();ctx.fillStyle='#ffd23f';BUL.forEach(b=>{ctx.beginPath();ctx.arc(b.x,b.y,5,0,7);ctx.fill();});K.drawParts(ctx);ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.35)';K.rr(ctx,16,14,220,22,11);ctx.fill();ctx.fillStyle=P.hp<30?'#ff3d6e':'#3dff8b';K.rr(ctx,16,14,220*Math.max(0,P.hp)/100,22,11);ctx.fill();
  ctx.fillStyle='rgba(0,0,0,.35)';K.rr(ctx,16,42,220,10,5);ctx.fill();ctx.fillStyle='#00e5ff';K.rr(ctx,16,42,220*xp/(lvl*8),10,5);ctx.fill();
  K.text(ctx,'Oleada '+wave+' · Nivel '+lvl,480,28,24,'#fff');K.text(ctx,score+' pts',880,28,24,'#ffd23f');
  if(msgT>0)K.text(ctx,msg,480,200,56,'#ff5a5f');
  if(stick){ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(stick.sx,stick.sy,60,0,7);ctx.stroke();}
  if(upg){ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(0,0,960,640);K.text(ctx,'¡SUBES DE NIVEL! Elige una mejora',480,200,36,'#ffd23f');upg.forEach((u,i)=>{const x=150+i*230;ctx.fillStyle='#fff';K.rr(ctx,x,260,200,140,20);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();ctx.font='40px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(u[0].split(' ')[0],x+100,305);K.text(ctx,u[0].split(' ').slice(1).join(' '),x+100,360,20,'#111');K.text(ctx,String(i+1),x+20,280,18,'#ff5a5f');});}}
K.loop(dt=>{t+=dt;if(msgT>0)msgT-=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,0);draw(dt);});
K.menu({big:'🧟',title:'Arena Zombi',text:'Muévete por la arena mientras disparas automáticamente al zombi más cercano. Recoge los cristales que sueltan para subir de nivel y elegir mejoras. ¿Cuántas oleadas aguantas?',onPlay:reset,hint:'Flechas/WASD · arrastra el dedo para moverte'});
window.__g={get state(){return state;},get P(){return P;},get wave(){return wave;},get Z(){return Z;}};
})();
