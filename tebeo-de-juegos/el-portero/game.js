// El Portero — adivina el lado y para los penaltis. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const GL=90,GR=510,GT=430,GB=640;let state='menu',t=0,kp,shot,ph,n,saves,goals,msg='',msgT=0,target=null,wait=0,streak;
const TOTAL=10;
function reset(){n=0;saves=0;goals=0;streak=0;kp={x:300,y:GB-60,dx:0,dy:0,dive:0};ph='wait';wait=1;state='play';}
function newShot(){n++;const lvl=Math.min(1,n/TOTAL);const tx=K.rnd(GL+30,GR-30),ty=K.rnd(GT+25,GB-25);const fake=Math.random()<0.15+lvl*0.25;
  shot={sx:300,sy:250,tx,ty,run:1.0,T:0.75-lvl*0.25,p:0,fake,hintX:fake?600-tx:tx,curve:K.rnd(-60,60)*lvl};ph='run';kp.x=300;kp.y=GB-60;kp.dive=0;target=null;}
function ballPos(){const e=shot.p;return{x:shot.sx+(shot.tx-shot.sx)*e+shot.curve*Math.sin(e*Math.PI),y:shot.sy+(shot.ty-shot.sy)*e-Math.sin(e*Math.PI)*60,r:8+e*12};}
function setTarget(x,y){if(state!=='play'||!K.playing||!shot||ph==='end'||ph==='wait')return;if(target)return;target={x:K.clamp(x,GL+20,GR-20),y:K.clamp(y,GT+20,GB-20)};}
cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=K.pos(e);setTarget(p.x,p.y);});
const kmap={ArrowLeft:[GL+60,GB-50],ArrowRight:[GR-60,GB-50],ArrowUp:[300,GT+40],KeyQ:[GL+60,GT+40],KeyE:[GR-60,GT+40],ArrowDown:[300,GB-40]};
window.addEventListener('keydown',e=>{const m=kmap[e.code];if(m){e.preventDefault();setTarget(m[0],m[1]);}});
function resolve(){const b=ballPos();const d=Math.hypot(b.x-kp.x,b.y-(kp.y-10));if(d<62){saves++;streak++;msg=streak>2?'¡PARADÓN! x'+streak:'¡PARADA!';K.sfx('win');K.burst(b.x,b.y,24,['#ffd23f','#fff','#00d1ff'],240,0.6,5);K.shake(6,0.25);}else{goals++;streak=0;msg='Gol…';K.sfx('lose');}msgT=1.4;ph='end';wait=1.6;}
function over(){state='over';const rb=K.best('portero',saves);K.menu({big:'🧤',title:saves+' paradas de '+TOTAL,text:(saves>=7?'¡Eres un muro! ':saves>=4?'Buen partido. ':'Los delanteros están en racha. ')+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best+' paradas'),btn:'↻ Otra tanda',onPlay:reset});}
function update(dt){if(msgT>0)msgT-=dt;
  if(ph==='wait'||ph==='end'){wait-=dt;if(ph==='end'&&shot&&shot.p<1.3)shot.p+=dt/shot.T*0.6;if(wait<=0){if(n>=TOTAL){over();return;}newShot();}}
  else if(ph==='run'){shot.run-=dt;if(shot.run<=0){ph='kick';K.sfx('shoot');K.noise(0.1,0.15,400);}}
  else if(ph==='kick'){shot.p+=dt/shot.T;if(shot.p>=1){shot.p=1;resolve();}}
  if(target&&ph!=='wait'){const dx=target.x-kp.x,dy=target.y-(kp.y-10),d=Math.hypot(dx,dy),sp=900*dt;if(d>sp){kp.x+=dx/d*sp;kp.y+=dy/d*sp;}else{kp.x=target.x;kp.y=target.y+10;}kp.dive=K.clamp(dx/120,-1,1)*Math.min(1,d/40)||kp.dive;}}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);ctx.fillStyle='#00b4d8';ctx.fillRect(-20,-20,640,900);
  ctx.fillStyle='rgba(255,255,255,.18)';for(let y=0;y<300;y+=22)for(let x=(y/22%2)*11;x<600;x+=22){ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();}
  for(let i=0;i<14;i++){ctx.fillStyle=['#ff3d3d','#ffd23f','#fff','#2b59c3'][i%4];ctx.beginPath();ctx.arc(20+i*43,200+Math.sin(t*4+i)*4,14,0,7);ctx.fill();}
  ctx.fillStyle='#2fa84f';ctx.fillRect(-20,230,640,700);ctx.fillStyle='#38c25b';for(let i=0;i<8;i++)ctx.fillRect(-20,230+i*90,640,45);
  ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(20,GB);ctx.lineTo(580,GB);ctx.stroke();ctx.beginPath();ctx.ellipse(300,260,8,4,0,0,7);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(GL,GT,GR-GL,GB-GT);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1;for(let x=GL;x<=GR;x+=20){ctx.beginPath();ctx.moveTo(x,GT);ctx.lineTo(x,GB);ctx.stroke();}for(let y=GT;y<=GB;y+=20){ctx.beginPath();ctx.moveTo(GL,y);ctx.lineTo(GR,y);ctx.stroke();}
  ctx.strokeStyle='#fff';ctx.lineWidth=12;ctx.strokeRect(GL,GT,GR-GL,GB-GT+6);ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.strokeRect(GL-6,GT-6,GR-GL+12,GB-GT+12);
  if(shot){const run=ph==='run'?shot.run:0;const sx=300+(shot.hintX>300?-1:1)*30*run,sy=250-40*run;ctx.save();ctx.translate(sx,sy);ctx.fillStyle='#ff3d3d';ctx.strokeStyle='#111';ctx.lineWidth=2;K.rr(ctx,-10,-40,20,30,5);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-48,8,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='#111';ctx.lineWidth=4;const lg=Math.sin(t*16)*8*(run>0?1:0);ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(-lg,6);ctx.moveTo(0,-12);ctx.lineTo(lg,6);ctx.stroke();ctx.restore();
    if(ph==='run'&&shot.run<0.6){ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(300,260);ctx.lineTo(shot.hintX,GT+60);ctx.stroke();ctx.setLineDash([]);}}
  ctx.save();ctx.translate(kp?kp.x:300,kp?kp.y:GB-60);ctx.rotate((kp?kp.dive:0)*1.1);ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,-22,-40,44,60,10);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-54,15,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-5,-56,2,0,7);ctx.arc(5,-56,2,0,7);ctx.fill();
  ctx.fillStyle='#3dff8b';[-1,1].forEach(s=>{ctx.beginPath();ctx.arc(s*38,-44,12,0,7);ctx.fill();ctx.stroke();});ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-20,-30);ctx.lineTo(-34,-42);ctx.moveTo(20,-30);ctx.lineTo(34,-42);ctx.stroke();ctx.restore();
  if(shot&&(ph==='kick'||ph==='end')){const b=ballPos();ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(b.x,b.y,b.r*0.35,0,7);ctx.fill();}
  else if(shot){ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(300,256,8,0,7);ctx.fill();ctx.stroke();}
  if(target){ctx.strokeStyle='#ff3d3d';ctx.lineWidth=3;ctx.beginPath();ctx.arc(target.x,target.y,14,0,7);ctx.stroke();}K.drawParts(ctx);ctx.restore();
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,150,18,300,60,14);ctx.fill();ctx.stroke();K.text(ctx,'🧤 '+(saves||0)+' paradas · ⚽ '+(goals||0)+' goles',300,40,20,'#111');K.text(ctx,'Penalti '+Math.min(n||0,TOTAL)+'/'+TOTAL,300,64,15,'#555');
  if(ph==='run'||ph==='kick')K.text(ctx,target?'¡Al '+(target.x<250?'palo izquierdo':target.x>350?'palo derecho':'centro')+'!':'Toca la portería donde quieres lanzarte',300,700,20,'#fff');
  if(msgT>0){ctx.fillStyle=msg.startsWith('Gol')?'#ff3d3d':'#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=4;K.rr(ctx,140,320,320,80,20);ctx.fill();ctx.stroke();K.text(ctx,msg,300,360,38,'#111');}}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🧤',title:'El Portero',text:'Te tiran 10 penaltis. Fíjate en la carrera del delantero (a veces engaña) y toca la zona de la portería donde quieres lanzarte. Solo puedes elegir una vez por tiro, ¡y cada vez chutan más rápido y con más efecto!',onPlay:reset,hint:'Toca la portería · flechas ← → ↑ ↓ y Q/E para las escuadras'});
window.__g={get state(){return state;},get shot(){return shot;},get ph(){return ph;},get saves(){return saves;},get kp(){return kp;},setTarget};
})();
