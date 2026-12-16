// Hombre Bala — dispara al acróbata con el cañón y llega lo más lejos posible. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let ang,pow,pdir,phase,m,cam,best,state='menu',t=0,items,coins,bounces,msg;
function reset(){ang=-0.7;pow=0;pdir=1;phase='aim';m={x:120,y:430,vx:0,vy:0,r:0};cam=0;state='play';items=[];coins=K.load('hb-coins',0);bounces=0;msg='';let x=500;while(x<40000){const r=Math.random();items.push({x,k:r<0.35?'tramp':r<0.6?'cactus':r<0.8?'fan':'bomb'});x+=K.ri(250,700);}}
function fire(){if(phase==='aim'){phase='power';pow=0;}else if(phase==='power'){phase='fly';const v=500+pow*1100;m.vx=Math.cos(ang)*v;m.vy=Math.sin(ang)*v;K.sfx('boom');K.shake(10);K.burst(120+Math.cos(ang)*80,430+Math.sin(ang)*80,30,['#ff9800','#ffeb3b','#9e9e9e'],300,0.6,6);}}
function step(dt){if(phase==='aim'){ang=-0.15-0.65*(0.5+0.5*Math.sin(t*1.6));}else if(phase==='power'){pow+=pdir*dt*1.2;if(pow>1){pow=1;pdir=-1;}if(pow<0){pow=0;pdir=1;}}
  else if(phase==='fly'){m.vy+=900*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.r+=m.vx*dt*0.01;
    for(const it of items){if(it.used||Math.abs(it.x-m.x)>40)continue;if(it.k==='tramp'&&m.y>450&&m.vy>0){it.used=true;m.vy=-Math.max(500,Math.abs(m.vy)*1.05);m.vx*=1.05;K.sfx('jump');msg='¡Cama elástica!';}
      else if(it.k==='fan'&&m.y>250){it.used=true;m.vy=-650;m.vx+=200;K.sfx('power');msg='¡Ventilador!';}else if(it.k==='bomb'&&m.y>440){it.used=true;m.vy=-800;m.vx+=300;K.sfx('boom');K.shake(12);K.burst(it.x-cam,470,30,['#ff5722','#ffeb3b'],300,0.7,6);msg='¡Bum!';}
      else if(it.k==='cactus'&&m.y>430){it.used=true;m.vx*=0.35;m.vy=-120;K.sfx('hit');msg='¡Ay, un cactus!';}}
    if(m.y>475){m.y=475;bounces++;m.vy=-Math.abs(m.vy)*0.45;m.vx*=0.7;K.tone(150,0.08,'sine',0.15);if(Math.abs(m.vy)<80&&m.vx<40){phase='done';finish();}}cam=Math.max(0,m.x-300);}}
function finish(){const d=Math.floor((m.x-120)/10);coins+=Math.floor(d/10);K.save('hb-coins',coins);const b=K.best('hbala',d);K.sfx(b.record?'win':'coin');setTimeout(()=>K.menu({big:'🎪',title:d+' metros',text:(b.record?'🏆 ¡Nuevo récord!':'Récord: '+b.best+' m')+'<br>Monedas de feria: '+coins,btn:'↻ Otro disparo',onPlay:reset}),600);state='over';}
cv.addEventListener('pointerdown',()=>{if(K.playing&&state==='play')fire();});K.on('Space',()=>{if(K.playing&&state==='play')fire();});
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#4fc3f7');g.addColorStop(1,'#fff3e0');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);if(!m)return;
  for(let i=0;i<6;i++){const x=((i*300-cam*0.2)%1800+1800)%1800-300;ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x,80+(i%3)*30,30,0,7);ctx.arc(x+35,70+(i%3)*30,40,0,7);ctx.arc(x+75,82+(i%3)*30,28,0,7);ctx.fill();}
  for(let i=0;i<10;i++){const x=((i*260-cam*0.5)%2600+2600)%2600-200;const c=['#e53935','#fdd835'];for(let k=0;k<6;k++){ctx.fillStyle=c[k%2];ctx.beginPath();ctx.moveTo(x+k*20,380);ctx.lineTo(x+60,300);ctx.lineTo(x+k*20+20,380);ctx.fill();}ctx.fillStyle='#8d6e63';ctx.fillRect(x+55,290,10,14);}
  ctx.fillStyle='#d7a86e';ctx.fillRect(0,490,960,50);ctx.fillStyle='#c49255';for(let i=0;i<20;i++){const x=((i*80-cam)%1600+1600)%1600;ctx.fillRect(x,500,30,4);}
  for(let k=0;k<Math.ceil(960/500)+1;k++){const mx=Math.floor(cam/500)*500+k*500;K.text(ctx,Math.floor((mx-120)/10)+' m',mx-cam,520,16,'#6d4c41','center','Nunito,sans-serif');}
  items.forEach(it=>{const x=it.x-cam;if(x<-60||x>1020)return;if(it.k==='tramp'){ctx.fillStyle='#424242';ctx.fillRect(x-35,470,6,20);ctx.fillRect(x+29,470,6,20);ctx.fillStyle=it.used?'#90caf9':'#1e88e5';ctx.fillRect(x-38,464,76,8);}
    else if(it.k==='cactus'){ctx.fillStyle='#2e7d32';K.rr(ctx,x-10,420,20,70,8);ctx.fill();K.rr(ctx,x-28,440,12,30,6);ctx.fill();K.rr(ctx,x+16,430,12,30,6);ctx.fill();}
    else if(it.k==='fan'){ctx.fillStyle='#616161';ctx.fillRect(x-4,440,8,50);ctx.save();ctx.translate(x,430);ctx.rotate(t*20);ctx.fillStyle='#26c6da';for(let k=0;k<3;k++){ctx.rotate(Math.PI*2/3);ctx.beginPath();ctx.ellipse(0,-14,7,16,0,0,7);ctx.fill();}ctx.restore();}
    else if(!it.used){ctx.fillStyle='#212121';ctx.beginPath();ctx.arc(x,474,16,0,7);ctx.fill();ctx.strokeStyle='#ff9800';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+8,460);ctx.lineTo(x+14,450);ctx.stroke();}});
  ctx.save();ctx.translate(120-cam,430);ctx.rotate(ang);ctx.fillStyle='#37474f';K.rr(ctx,-20,-26,120,52,16);ctx.fill();ctx.fillStyle='#ffd54f';ctx.fillRect(70,-28,14,56);ctx.restore();ctx.fillStyle='#8d6e63';ctx.beginPath();ctx.arc(120-cam,460,30,0,7);ctx.fill();ctx.fillStyle='#5d4037';ctx.fillRect(90-cam,470,60,22);
  if(phase==='fly'||phase==='done'){ctx.save();ctx.translate(m.x-cam,m.y);ctx.rotate(m.r);ctx.fillStyle='#e53935';K.rr(ctx,-14,-20,28,40,10);ctx.fill();ctx.fillStyle='#ffcc80';ctx.beginPath();ctx.arc(0,-28,12,0,7);ctx.fill();ctx.fillStyle='#fdd835';ctx.fillRect(-14,-42,28,8);ctx.restore();}
  if(phase==='power'||phase==='aim'){ctx.fillStyle='rgba(0,0,0,.4)';K.rr(ctx,30,30,260,30,15);ctx.fill();const pg=ctx.createLinearGradient(30,0,290,0);pg.addColorStop(0,'#66bb6a');pg.addColorStop(0.6,'#ffee58');pg.addColorStop(1,'#ef5350');ctx.fillStyle=pg;K.rr(ctx,32,32,256*(phase==='power'?pow:0),26,13);ctx.fill();K.text(ctx,phase==='aim'?'Toca para fijar el ángulo':'Toca para disparar',480,60,28,'#fff');}
  K.drawParts(ctx);K.text(ctx,Math.max(0,Math.floor((m.x-120)/10))+' m',930,40,32,'#fff','right');if(phase==='fly'&&msg)K.text(ctx,msg,480,120,26,'#e65100');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'🎪',title:'Hombre Bala',text:'Fija el ángulo del cañón y después la potencia para lanzar al acróbata. Las camas elásticas, los ventiladores y las bombas le dan impulso; los cactus le frenan. ¿Cuántos metros consigues?',onPlay:reset,hint:'Dos toques: ángulo y potencia (o Espacio)'});
window.__g={get state(){return state;},get phase(){return phase;},fire,get m(){return m;}};
})();
