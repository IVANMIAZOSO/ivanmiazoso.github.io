// Pelota Saltarina — la pelota de plastilina bota sola: muévela para subir de nube en nube. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,b,plats,cam,score,tx;
function reset(){b={x:300,y:700,vy:-700};plats=[];for(let i=0;i<12;i++)plats.push({x:i?K.ri(60,540):300,y:780-i*75,w:110,m:0});cam=0;score=0;tx=300;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse')tx=K.pos(e).x;});
function update(dt){if(K.down('ArrowLeft','KeyA'))tx=b.x-80;if(K.down('ArrowRight','KeyD'))tx=b.x+80;b.x+=(tx-b.x)*Math.min(1,dt*7);if(b.x<0)b.x+=600;if(b.x>600)b.x-=600;const oy=b.y;b.vy+=1300*dt;b.y+=b.vy*dt;
  if(b.vy>0)for(const p of plats){if(oy+18<=p.y&&b.y+18>=p.y&&Math.abs(b.x-p.x)<p.w/2+10){b.y=p.y-18;b.vy=p.spring?-1250:-760;K.tone(p.spring?700:420,.06,'sine',.08);if(p.brk){p.dead=1;K.burst(p.x,p.y,10,['#ffafcc'],140,.4,5);}break;}}
  plats.forEach(p=>{if(p.m)p.x+=p.m*dt;if(p.x<60||p.x>540)p.m*=-1;});plats=plats.filter(p=>!p.dead);
  if(b.y-cam<300)cam=b.y-300;score=Math.max(score,Math.floor(-cam/10));while(plats.length<14){const top=Math.min(...plats.map(p=>p.y));const h=score;plats.push({x:K.ri(60,540),y:top-K.ri(65,95+Math.min(40,h/30)),w:Math.max(70,110-h/40),m:h>100&&Math.random()<.3?K.rnd(-90,90):0,spring:Math.random()<.08,brk:h>50&&Math.random()<.15});}
  plats=plats.filter(p=>p.y-cam<900);if(b.y-cam>900){state='over';K.sfx('lose');const r=K.best('pelota-saltarina',score);setTimeout(()=>K.menu({big:'🟠',title:score+' metros',text:'Las nubes con muelle te lanzan muy alto y las rosas se deshacen al pisarlas. Puedes salir por un lado y aparecer por el otro. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#cdb4db');g.addColorStop(1,'#bde0fe');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!b)return;ctx.save();ctx.translate(0,-cam);
  plats.forEach(p=>{ctx.fillStyle=p.brk?'#ffafcc':'#fff';for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(p.x+i*p.w/3,p.y+6,p.w/4,0,7);ctx.fill();}K.rr(ctx,p.x-p.w/2,p.y,p.w,20,10);ctx.fill();if(p.spring){ctx.strokeStyle='#ef233c';ctx.lineWidth=4;ctx.beginPath();for(let i=0;i<5;i++)ctx.lineTo(p.x-8+(i%2)*16,p.y-4-i*4);ctx.stroke();}});
  const sq=K.clamp(1-b.vy/3000,.8,1.2);ctx.fillStyle='#f77f00';ctx.beginPath();ctx.ellipse(b.x,b.y,18*sq,18/sq,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.arc(b.x-6,b.y-6,6,0,7);ctx.fill();ctx.restore();
  K.text(ctx,score+' m',300,50,34,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.04));K.stepParts(dt,300);draw();});
K.menu({big:'🟠',title:'Pelota Saltarina',text:'La pelota bota sola. Toca o arrastra hacia un lado (o usa las flechas) para llevarla encima de las nubes y subir lo más alto posible. Las nubes con muelle te impulsan y las rosas se deshacen.',onPlay:reset,hint:'Arrastra a los lados'});
window.__g={get state(){return state;},get score(){return score;}};
})();
