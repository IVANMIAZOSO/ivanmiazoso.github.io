// Zigzag Veloz — cambia de dirección en el camino isométrico sin caerte. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
const T=44;let path,ball,dir,score,gems,state='menu',t=0,speed,cam,fall,hue;
function reset(){path=[];let x=0,y=0;for(let i=0;i<4;i++){path.push({x,y,g:false});y--;}for(let i=0;i<300;i++)grow();ball={x:0,y:0};dir=0;score=0;gems=0;speed=3.2;cam={x:0,y:0};fall=0;state='play';hue=K.ri(0,360);}
function grow(){const l=path[path.length-1];let d=Math.random()<0.5?0:1;if(path.length>2){const a=path[path.length-2];const ld=a.x!==l.x?1:0;if(Math.random()<0.6)d=ld;}path.push({x:l.x+(d?1:0),y:l.y-(d?0:1),g:Math.random()<0.08});}
function iso(x,y){return [270+(x+y)*0+(x-(-y))*T*0.9-(cam.x),0];}
function scr(x,y){const sx=(x+y)*T*0.87,sy=(y-x)*T*0.5;return [sx,sy];}
function onPath(px,py){const ix=Math.round(px),iy=Math.round(py);for(let i=0;i<path.length;i++){const p=path[i];if(Math.abs(px-p.x)<=0.55&&Math.abs(py-p.y)<=0.55)return i;}return -1;}
function turn(){if(state!=='play'||!K.playing)return;dir=1-dir;score++;K.tone(500+score%10*30,0.04,'triangle',0.1);}
function step(dt){if(fall>0){fall+=dt;if(fall>1.2&&state==='play'){state='over';const b=K.best('zig',score);K.menu({big:'💎',title:'¡Te has caído!',text:'Puntos: <b>'+score+'</b> · Gemas: '+gems+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset});}return;}
  speed=Math.min(7,3.2+score*0.03);if(dir===0)ball.y-=speed*dt;else ball.x+=speed*dt;const i=onPath(ball.x,ball.y);
  if(i<0){fall=0.001;K.sfx('lose');return;}const p=path[i];if(p.g&&Math.hypot(ball.x-p.x,ball.y-p.y)<0.4){p.g=false;gems++;score+=3;K.sfx('coin');const s=scr(p.x,p.y);K.burst(270+s[0]-cam.x,560+s[1]-cam.y,14,['#ff4fd8','#fff'],180,0.5,4);}
  while(path.length&&i>8&&path[0]&&onPath(ball.x,ball.y)>8){path.shift();}while(path.length<300)grow();const s=scr(ball.x,ball.y);cam.x+=(s[0]-cam.x)*Math.min(1,dt*6);cam.y+=(s[1]-cam.y)*Math.min(1,dt*6);}
cv.addEventListener('pointerdown',turn);K.on('Space',turn);K.on('ArrowLeft',turn);K.on('ArrowRight',turn);K.on('ArrowUp',turn);
function tile(x,y,p,ix){const [sx0,sy0]=scr(x,y);const sx=270+sx0-cam.x,sy=560+sy0-cam.y;if(sy<-80||sy>920||sx<-80||sx>620)return;const w=T*0.87,h=T*0.5,d=26;
  ctx.fillStyle='hsl('+hue+',70%,'+(62)+'%)';ctx.beginPath();ctx.moveTo(sx,sy-h);ctx.lineTo(sx+w,sy);ctx.lineTo(sx,sy+h);ctx.lineTo(sx-w,sy);ctx.closePath();ctx.fill();
  ctx.fillStyle='hsl('+hue+',55%,42%)';ctx.beginPath();ctx.moveTo(sx-w,sy);ctx.lineTo(sx,sy+h);ctx.lineTo(sx,sy+h+d);ctx.lineTo(sx-w,sy+d);ctx.fill();ctx.fillStyle='hsl('+hue+',55%,30%)';ctx.beginPath();ctx.moveTo(sx+w,sy);ctx.lineTo(sx,sy+h);ctx.lineTo(sx,sy+h+d);ctx.lineTo(sx+w,sy+d);ctx.fill();
  if(p.g){const bob=Math.sin(t*4+ix)*4;ctx.fillStyle='#ff4fd8';ctx.beginPath();ctx.moveTo(sx,sy-26+bob);ctx.lineTo(sx+9,sy-14+bob);ctx.lineTo(sx,sy-2+bob);ctx.lineTo(sx-9,sy-14+bob);ctx.fill();}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'hsl('+(hue+180)+',50%,85%)');g.addColorStop(1,'hsl('+(hue+200)+',50%,65%)');ctx.fillStyle=g;ctx.fillRect(0,0,540,860);if(!path)return;
  const sorted=path.map((p,i)=>[p,i]).sort((a,b)=>(a[0].y-a[0].x)-(b[0].y-b[0].x));for(const [p,i] of sorted)tile(p.x,p.y,p,i);
  const [bx0,by0]=scr(ball.x,ball.y);const bx=270+bx0-cam.x,by=560+by0-cam.y-14+(fall>0?fall*fall*600:0);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by,11,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.stroke();
  K.drawParts(ctx);K.text(ctx,String(score),270,70,56,'#fff');K.text(ctx,'💎 '+gems,510,40,22,'#fff','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,0);draw();});reset();state='menu';
K.menu({big:'💎',title:'Zigzag Veloz',text:'La bola avanza sola por un camino que gira. Toca para cambiar de dirección justo en cada curva y no caerte al vacío. Recoge gemas para sumar puntos extra.',onPlay:reset,hint:'Toca, clic o Espacio para girar'});
window.__g={get state(){return state;},get score(){return score;},turn,get ball(){return ball;}};
})();
