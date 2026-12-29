// Gravedad Invertida — corre y cambia la gravedad para pasar de suelo a techo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let plats,p,cam,speed,dist,state='menu',t=0,orbs,trail;
function seg(x){const w=K.ri(160,420),gap=K.ri(60,170+Math.min(120,x/60));const top=Math.random()<0.5;return {x,w,top,y:top?K.ri(40,140):K.ri(400,500)};}
function reset(){plats=[{x:-200,w:700,top:false,y:440},{x:-200,w:700,top:true,y:100}];let x=500;while(x<3000){const s=seg(x);plats.push(s);if(Math.random()<0.5){const o=seg(x+K.ri(-50,80));o.top=!s.top;o.y=o.top?K.ri(40,140):K.ri(400,500);plats.push(o);}x+=s.w+K.ri(70,200);}
  p={x:100,y:400,vy:0,g:1,on:true};cam=0;speed=320;dist=0;state='play';orbs=[];trail=[];for(let i=0;i<20;i++)orbs.push({x:600+i*260,y:K.ri(180,360),got:false});}
function flip(){if(state!=='play'||!K.playing||!p.on)return;p.g*=-1;p.on=false;p.vy=-p.g*120;K.tone(p.g>0?300:600,0.1,'square',0.08,p.g>0?150:1200);}
function step(dt){speed=Math.min(620,320+dist/40);p.x+=speed*dt;dist=Math.floor(p.x/10);p.vy+=p.g*2200*dt;const ny=p.y+p.vy*dt;p.on=false;
  for(const s of plats){if(p.x+14<s.x||p.x-14>s.x+s.w)continue;if(p.g>0&&!s.top){if(p.y+18<=s.y+2&&ny+18>=s.y){p.y=s.y-18;p.vy=0;p.on=true;}}if(p.g<0&&s.top){if(p.y-18>=s.y-2&&ny-18<=s.y){p.y=s.y+18;p.vy=0;p.on=true;}}}
  if(!p.on)p.y=ny;
  for(const s of plats){const top=s.top?0:s.y,bot=s.top?s.y:540;if(p.x+14>s.x&&p.x-14<s.x+12&&p.y>top+4&&p.y<bot-4&&!(p.on)){/* choque frontal */if(!s.top&&p.y+18>s.y+4){if(p.y+18-s.y<32&&p.g>0){p.y=s.y-18;p.vy=0;}else{die();return;}}if(s.top&&p.y-18<s.y-4){if(s.y-(p.y-18)<32&&p.g<0){p.y=s.y+18;p.vy=0;}else{die();return;}}}}
  if(p.y<-60||p.y>600){die();return;}orbs.forEach(o=>{if(!o.got&&Math.hypot(o.x-p.x,o.y-p.y)<28){o.got=true;dist+=50;p.x+=0;K.sfx('coin');K.burst(o.x-cam,o.y,14,['#22e4ff','#fff'],200,0.5,4);}});
  const last=plats[plats.length-1];if(last.x<p.x+1500){let x=last.x+last.w+K.ri(70,200);const s=seg(x);plats.push(s);if(Math.random()<0.55){const o=seg(x+K.ri(-60,90));o.top=!s.top;o.y=o.top?K.ri(40,140):K.ri(400,500);plats.push(o);}orbs.push({x:x+K.ri(0,200),y:K.ri(180,360),got:false});}
  plats=plats.filter(s=>s.x+s.w>cam-100);orbs=orbs.filter(o=>o.x>cam-100);cam=p.x-200;trail.push([p.x,p.y]);if(trail.length>14)trail.shift();}
function die(){state='over';K.sfx('boom');K.shake(12);K.burst(p.x-cam,p.y,40,['#ff3d6e','#ffd23f','#fff'],320,0.8,6);const b=K.best('grav',dist);setTimeout(()=>K.menu({big:'🧲',title:'¡Fuera de la pista!',text:'Distancia: <b>'+dist+' m</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best+' m'),btn:'↻ Otra vez',onPlay:reset}),700);}
cv.addEventListener('pointerdown',flip);K.on('Space',flip);K.on('ArrowUp',flip);K.on('ArrowDown',flip);
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#0f0c29');g.addColorStop(0.5,'#302b63');g.addColorStop(1,'#24243e');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);
  for(let i=0;i<60;i++){const x=((i*157-(cam||0)*0.2)%960+960)%960;ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(x,(i*53)%540,2,2);}
  for(let i=0;i<8;i++){const x=((i*240-(cam||0)*0.5)%1200+1200)%1200-120;ctx.fillStyle='rgba(120,90,255,.15)';ctx.fillRect(x,200,80,140);}if(!plats)return;ctx.save();K.applyShake(ctx,0.016);
  for(const s of plats){const x=s.x-cam;const y0=s.top?0:s.y,h=s.top?s.y:540-s.y;const gg=ctx.createLinearGradient(0,y0,0,y0+h);gg.addColorStop(0,s.top?'#1e1b4b':'#ff3df0');gg.addColorStop(1,s.top?'#ff3df0':'#1e1b4b');ctx.fillStyle=gg;ctx.fillRect(x,y0,s.w,h);ctx.fillStyle='#fff';ctx.fillRect(x,s.top?s.y-4:s.y,s.w,4);}
  orbs.forEach(o=>{if(o.got)return;ctx.fillStyle='#22e4ff';ctx.shadowColor='#22e4ff';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(o.x-cam,o.y+Math.sin(t*4+o.x)*6,9,0,7);ctx.fill();ctx.shadowBlur=0;});
  trail.forEach((q,i)=>{ctx.globalAlpha=i/trail.length*0.5;ctx.fillStyle='#ffd23f';ctx.fillRect(q[0]-cam-10,q[1]-10,20,20);});ctx.globalAlpha=1;
  if(state!=='over'||true){ctx.save();ctx.translate(p.x-cam,p.y);ctx.scale(1,p.g);ctx.fillStyle='#ffd23f';K.rr(ctx,-15,-18,30,36,6);ctx.fill();ctx.fillStyle='#1e1b4b';ctx.fillRect(2,-10,8,8);ctx.fillStyle='#ff3d6e';ctx.fillRect(-15,8,30,6);ctx.restore();}
  K.drawParts(ctx);ctx.restore();K.text(ctx,dist+' m',30,30,28,'#fff','left');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,0);draw();});reset();state='menu';
K.menu({big:'🧲',title:'Gravedad Invertida',text:'Tu robot corre solo cada vez más deprisa. Toca para invertir la gravedad y saltar del suelo al techo (y al revés). No te caigas por los huecos ni choques contra los muros.',onPlay:reset,hint:'Toca, clic o Espacio para cambiar la gravedad'});
window.__g={get state(){return state;},get dist(){return dist;},flip,get p(){return p;}};
})();
