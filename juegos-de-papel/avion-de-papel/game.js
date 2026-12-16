// Avión de Papel — lánzalo con el ángulo justo y aprovecha las corrientes para volar lejos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,pl,phase,aim,pow,pdir,cam,winds,best=0,stars,tries,total;
function setup(){pl={x:120,y:380,vx:0,vy:0,a:0};phase='aim';aim=-0.3;pow=0;pdir=1;cam=0;winds=[];stars=[];for(let i=0;i<30;i++){winds.push({x:600+i*K.rnd(500,800),y:K.rnd(150,420),w:K.rnd(120,200),up:Math.random()<.75});stars.push({x:500+i*K.rnd(300,500),y:K.rnd(80,420),got:0});}}
function reset(){tries=0;total=0;setup();state='play';}
function act(){if(state!=='play'||!K.playing)return;if(phase==='aim'){phase='power';K.sfx('click');}else if(phase==='power'){phase='fly';const v=280+pow*520;pl.vx=Math.cos(aim)*v;pl.vy=Math.sin(aim)*v;K.noise(0.2,0.06,1500);}}
let hold=false;cv.addEventListener('pointerdown',e=>{e.preventDefault();if(phase==='fly')hold=true;else act();});window.addEventListener('pointerup',()=>hold=false);
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();if(phase==='fly')hold=true;else if(!e.repeat)act();}});window.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp')hold=false;});
function update(dt){if(phase==='aim'){aim=-0.15-0.6*(0.5+0.5*Math.sin(t*2.2));return;}if(phase==='power'){pow+=pdir*dt*1.3;if(pow>1){pow=1;pdir=-1;}if(pow<0){pow=0;pdir=1;}return;}if(phase!=='fly')return;
  const sp=Math.hypot(pl.vx,pl.vy);let a=Math.atan2(pl.vy,pl.vx);const target=hold?a-1.6*dt:a+0.35*dt;// mantener = morro arriba
  const lift=sp*sp*0.0009*(hold?1.35:1);pl.vy+=(420-lift*Math.cos(a))*dt;pl.vx-=sp*0.06*dt+(hold?sp*0.12*dt:0);a=Math.atan2(pl.vy,pl.vx);pl.vx=Math.max(40,pl.vx);
  winds.forEach(w=>{if(pl.x>w.x&&pl.x<w.x+w.w&&pl.y>w.y-120&&pl.y<w.y+120){pl.vy+=(w.up?-520:360)*dt;}});
  stars.forEach(s=>{if(!s.got&&Math.hypot(s.x-pl.x,s.y-pl.y)<34){s.got=1;total+=50;K.sfx('coin');K.burst(s.x-cam,s.y,10,['#ffe066'],140,.5,4);}});
  pl.x+=pl.vx*dt;pl.y+=pl.vy*dt;pl.a=Math.atan2(pl.vy,pl.vx);if(pl.y<30){pl.y=30;pl.vy=Math.abs(pl.vy)*0.3;}cam=Math.max(0,pl.x-300);
  if(pl.y>470){phase='land';tries++;const d=Math.floor((pl.x-120)/10);total+=d;K.sfx(d>best?'win':'coin');best=Math.max(best,d);setTimeout(()=>{if(tries>=3){state='over';const r=K.best('avion',total);K.menu({big:'✈️',title:total+' puntos',text:'Suma de tus tres vuelos (metros + estrellas). Mejor vuelo: '+best+' m. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Volver a lanzar',onPlay:reset});}else setup();},1300);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#cfe8ff');g.addColorStop(1,'#fdf0e6');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);if(!pl)return;
  for(let i=0;i<12;i++){const x=((i*260-cam*0.3)%1300+1300)%1300-150;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x,80+(i%4)*40,70,22,0,0,7);ctx.fill();ctx.fillStyle='#e6eef6';ctx.fillRect(x-70,80+(i%4)*40,140,6);}
  for(let i=0;i<10;i++){const x=((i*220-cam*0.6)%2200+2200)%2200-200;ctx.fillStyle=['#b8e0a0','#a7dccf','#ffd9cf'][i%3];ctx.beginPath();ctx.moveTo(x-120,480);ctx.lineTo(x,330+(i%3)*40);ctx.lineTo(x+120,480);ctx.fill();}
  ctx.fillStyle='#e9c46a';ctx.fillRect(0,470,960,70);for(let m=0;m<200;m+=10){const x=120+m*10-cam;if(x>-40&&x<1000){ctx.fillStyle='#bc6c25';ctx.fillRect(x,470,3,14);K.text(ctx,m+'m',x,500,14,'#7f5539');}}
  winds.forEach(w=>{const x=w.x-cam;if(x<-250||x>1000)return;ctx.fillStyle=w.up?'rgba(46,196,182,.16)':'rgba(255,122,107,.14)';ctx.fillRect(x,w.y-120,w.w,240);for(let k=0;k<4;k++){const yy=w.y-100+((t*90*(w.up?-1:1)+k*60)%240+240)%240;K.text(ctx,w.up?'⇡':'⇣',x+w.w/2+(k%2?-30:30),yy,26,w.up?'#2ec4b6':'#ff7a6b');}});
  stars.forEach(s=>{if(!s.got){const x=s.x-cam;if(x>-30&&x<990)K.text(ctx,'⭐',x,s.y+Math.sin(t*3+s.x)*5,28,'#000');}});
  const x=pl.x-cam,y=pl.y;ctx.save();ctx.translate(x,y);ctx.rotate(pl.a);ctx.fillStyle='#fff';ctx.strokeStyle='#5b4547';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-22,-14);ctx.lineTo(-14,0);ctx.lineTo(-22,12);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ffd9cf';ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-14,0);ctx.lineTo(-22,12);ctx.fill();ctx.restore();
  if(phase==='aim'||phase==='power'){ctx.strokeStyle='rgba(91,69,71,.6)';ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(aim)*160,y+Math.sin(aim)*160);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,330,60,300,24,12);ctx.fill();if(phase==='power'){ctx.fillStyle='#ff7a6b';K.rr(ctx,330,60,300*pow,24,12);ctx.fill();}K.text(ctx,phase==='aim'?'Toca para fijar el ángulo':'Toca para fijar la fuerza',480,110,22,'#5b4547');}
  if(phase==='fly')K.text(ctx,'Mantén pulsado para levantar el morro',480,40,18,'#5b4547');
  K.text(ctx,'Vuelo '+Math.min(3,tries+1)+'/3 · '+Math.max(0,Math.floor((pl.x-120)/10))+' m · total '+total,170,40,20,'#3d2c2e');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'✈️',title:'Avión de Papel',text:'Fija el ángulo y la fuerza del lanzamiento. En el aire, mantén pulsado para levantar el morro (sube pero frena) y suelta para planear. Las corrientes verdes te elevan y las rojas te hunden. Tres vuelos.',onPlay:reset,hint:'Toca · mantén pulsado en vuelo'});
window.__g={get state(){return state;},get pl(){return pl;},get phase(){return phase;},act};
})();
