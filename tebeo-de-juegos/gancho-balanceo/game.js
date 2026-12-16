// Gancho Balanceo — mantén pulsado para engancharte, suelta para volar. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let p,hooks,cam,grab,hold=false,state='menu',t=0,best=K.load('best-gancho',0),dist=0,trail=[],coins,got=0,lvlEnd=0;
function reset(){p={x:120,y:200,vx:260,vy:-120,r:0};hooks=[];let x=260;for(let i=0;i<400;i++){hooks.push({x,y:K.rnd(90,250)});x+=K.rnd(220,330);}coins=[];hooks.forEach((h,i)=>{if(i%2)coins.push({x:h.x+110,y:h.y+K.rnd(120,200),g:false});});cam=0;grab=null;dist=0;trail=[];got=0;state='play';}
function nearest(){let b=null,bd=1e9;hooks.forEach(h=>{if(h.x<p.x-60)return;const d=Math.hypot(h.x-p.x,h.y-p.y);if(d<bd&&d<420){bd=d;b=h;}});return b;}
function press(){if(!K.playing||state!=='play')return;hold=true;const h=nearest();if(h){grab={h,len:Math.max(80,Math.hypot(h.x-p.x,h.y-p.y))};K.tone(500,0.06,'square',0.08,900);}}
function release(){hold=false;if(grab){grab=null;p.vx*=1.05;p.vy-=60;K.tone(300,0.08,'triangle',0.08,600);}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();press();});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,release));
K.on('Space',press);window.addEventListener('keyup',e=>{if(e.code==='Space')release();});
function update(dt){const n=3;for(let k=0;k<n;k++){const h=dt/n;p.vy+=900*h;p.x+=p.vx*h;p.y+=p.vy*h;
    if(grab){const dx=p.x-grab.h.x,dy=p.y-grab.h.y,d=Math.hypot(dx,dy);if(d>grab.len){const nx=dx/d,ny=dy/d;p.x=grab.h.x+nx*grab.len;p.y=grab.h.y+ny*grab.len;const vr=p.vx*nx+p.vy*ny;if(vr>0){p.vx-=vr*nx;p.vy-=vr*ny;}}}}
  p.vx=Math.min(p.vx,900);p.r+=p.vx*dt/20;if(p.y<20){p.y=20;p.vy=Math.abs(p.vy)*0.5;}
  cam+=(p.x-260-cam)*Math.min(1,dt*5);dist=Math.max(dist,Math.floor((p.x-120)/40));
  trail.push({x:p.x,y:p.y});if(trail.length>24)trail.shift();
  coins.forEach(c=>{if(!c.g&&Math.hypot(c.x-p.x,c.y-p.y)<34){c.g=true;got++;K.sfx('coin');K.burst(c.x-cam,c.y,12,['#ffd23f','#fff'],180,0.5,5);}});
  if(p.y>540){state='over';const sc=dist+got*10;const r=K.best('gancho',sc);best=Math.max(best,sc);K.sfx('lose');K.menu({big:'🪝',title:'¡A la lava!',text:'Distancia: '+dist+' m · Monedas: '+got+' · Puntos: '+sc+(r.record?' · ¡Récord!':' · Mejor: '+r.best),btn:'↻ Otra vez',onPlay:reset});}}
function stick(x,y,r,swing){ctx.save();ctx.translate(x,y);ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.lineCap='round';ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-22,10,0,7);ctx.fill();ctx.stroke();const a=Math.sin(r)*0.8;
  ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(0,10);ctx.moveTo(0,10);ctx.lineTo(-10+Math.sin(a)*8,26);ctx.moveTo(0,10);ctx.lineTo(10-Math.sin(a)*8,26);ctx.stroke();
  if(swing){ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(swing.x-x,swing.y-y);ctx.stroke();}else{ctx.beginPath();ctx.moveTo(0,-6);ctx.lineTo(-14,-16+Math.sin(r)*6);ctx.moveTo(0,-6);ctx.lineTo(14,-16-Math.sin(r)*6);ctx.stroke();}ctx.restore();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#6ee7f9');g.addColorStop(1,'#ffd1e8');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);
  ctx.fillStyle='rgba(255,255,255,.35)';for(let y=0;y<540;y+=20)for(let x=((y/20)%2*10-(cam*0.2)%20);x<960;x+=20){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<6;i++){const x=((i*260-cam*0.3)%1300+1300)%1300-150;ctx.beginPath();ctx.ellipse(x,60+i%3*40,60,20,0,0,7);ctx.ellipse(x+40,50+i%3*40,40,18,0,0,7);ctx.fill();}
  if(!p)return;ctx.save();ctx.translate(-cam,0);
  const nh=state==='play'?nearest():null;hooks.forEach(h=>{if(h.x<cam-50||h.x>cam+1010)return;ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(h.x,0);ctx.lineTo(h.x,h.y);ctx.stroke();ctx.fillStyle=h===nh&&!grab?'#ff5a5f':'#2b59c3';ctx.beginPath();ctx.arc(h.x,h.y,13+(h===nh&&!grab?Math.sin(t*10)*3:0),0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(h.x,h.y,5,0,7);ctx.fill();});
  coins.forEach(c=>{if(c.g||c.x<cam-30||c.x>cam+990)return;ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(c.x,c.y,12*Math.abs(Math.cos(t*3+c.x)),12,0,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();});
  ctx.strokeStyle='rgba(255,90,95,.5)';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();trail.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.stroke();
  if(grab){ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(grab.h.x,grab.h.y);ctx.lineTo(p.x,p.y-6);ctx.stroke();}
  stick(p.x,p.y,p.r,grab?grab.h:null);ctx.restore();
  ctx.fillStyle='#ff5a1f';ctx.beginPath();ctx.moveTo(0,540);for(let x=0;x<=960;x+=20)ctx.lineTo(x,505+Math.sin(x*0.03+t*3)*8);ctx.lineTo(960,540);ctx.fill();ctx.fillStyle='#ffd23f';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc((i*137+t*40)%960,520+Math.sin(t*4+i)*6,5,0,7);ctx.fill();}
  K.text(ctx,dist+' m · 🪙 '+got,480,32,28,'#fff');K.text(ctx,'Récord: '+best,880,32,20,'#fff');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🪝',title:'Gancho Balanceo',text:'Mantén pulsado para lanzar la cuerda al gancho más cercano y suelta en el momento justo para salir volando. Gana impulso, recoge monedas y no caigas a la lava.',onPlay:reset,hint:'Mantén pulsado la pantalla o Espacio · suelta para volar'});
window.__g={get state(){return state;},get p(){return p;},get dist(){return dist;},press,release};
})();
