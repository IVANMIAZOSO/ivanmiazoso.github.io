// Jabalina — coge carrerilla a toques, elige el ángulo y lanza lo más lejos posible. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const GY=430,LINE=900,PXM=10;let state='menu',t=0,a,ph,cam,tries,res,msg='',msgT=0,lastKey='',holding=false;
function start(){a={x:-300,v:0,ang:0,jx:0,jy:0,jvx:0,jvy:0,jr:0};ph='run';cam=-600;msg='¡Toca rápido para correr!';msgT=1.5;}
function reset(){tries=1;res=[];start();state='play';}
function tapRun(k){if(ph!=='run')return;if(k&&k===lastKey)return;lastKey=k||'';a.v=Math.min(560,a.v+38);K.tone(300+a.v/2,0.03,'square',0.05);}
function startAim(){if(ph==='run'&&a.v>60){ph='aim';a.ang=0.05;a.rv=a.v;holding=true;}}
function release(){if(ph!=='aim')return;holding=false;const sp=(a.rv||a.v)*0.9+80;a.jx=a.x+10;a.jy=GY-70;a.jvx=Math.cos(a.ang)*sp;a.jvy=-Math.sin(a.ang)*sp;a.jr=-a.ang;ph='fly';K.sfx('shoot');if(a.x>LINE){foul();}}
function foul(){ph='done';res.push({d:0,f:true});msg='¡Nulo! Has pisado la línea';msgT=2;K.sfx('lose');next();}
function next(){setTimeout(()=>{if(state!=='play')return;tries++;if(tries>3){state='over';const b=Math.max(...res.map(r=>r.d));const rb=K.best('jabalina',Math.round(b*10));K.menu({big:'🎯',title:'Mejor lanzamiento: '+b.toFixed(2)+' m',text:res.map((r,i)=>'Intento '+(i+1)+': '+(r.f?'nulo':r.d.toFixed(2)+' m')).join('<br>')+'<br>'+(rb.record?'¡Récord!':'Récord: '+((rb.best||0)/10).toFixed(2)+' m'),btn:'↻ Otra serie',onPlay:reset});}else start();},2400);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=K.pos(e);if(ph==='run'){if(p.x>720&&p.y>380)startAim();else tapRun(p.x<480?'L':'R');}});
['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>{if(ph==='aim')release();}));
window.addEventListener('keydown',e=>{if(!K.playing||state!=='play')return;if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();tapRun(e.code);}if(e.code==='Space'&&!e.repeat){e.preventDefault();startAim();}});
window.addEventListener('keyup',e=>{if(e.code==='Space')release();});
function update(dt){if(msgT>0)msgT-=dt;
  if(ph==='run'||ph==='aim'){a.v=Math.max(0,a.v-(ph==='aim'?900:140)*dt);a.x+=a.v*dt;if(ph==='aim'){a.ang=Math.min(1.3,a.ang+0.9*dt);}if(a.x>LINE+30&&ph==='run'){foul();}if(ph==='aim'&&a.x>LINE+30){release();}}
  else if(ph==='fly'){a.jvy+=380*dt;a.jx+=a.jvx*dt;a.jy+=a.jvy*dt;a.jr=Math.atan2(a.jvy,a.jvx);a.v*=1-3*dt;a.x+=a.v*dt;if(a.jy>=GY){a.jy=GY;ph='done';const d=Math.max(0,(a.jx-LINE)/PXM);res.push({d,f:false});msg=d.toFixed(2)+' m';msgT=2.2;K.sfx(d>70?'win':'coin');K.burst(a.jx-cam,GY,18,['#c98a4b','#fff'],160,0.6,4);next();}}
  const fx=ph==='fly'||ph==='done'?a.jx:a.x;cam+=(fx-300-cam)*Math.min(1,dt*5);}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ff9f1c');g.addColorStop(0.6,'#ffd23f');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);
  ctx.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<30;i++)for(let j=0;j<12;j++){ctx.beginPath();ctx.arc(((i*36-cam*0.2)%1080+1080)%1080-60,j*36,3,0,7);ctx.fill();}
  ctx.fillStyle='#5b5bd6';ctx.fillRect(0,GY-120,960,60);ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<60;i++){ctx.beginPath();ctx.arc(((i*29-cam*0.5)%1000+1000)%1000,GY-100+(i%3)*14,5,0,7);ctx.fill();}
  ctx.fillStyle='#2fa84f';ctx.fillRect(0,GY,960,110);ctx.fillStyle='#d9534f';ctx.fillRect(0,GY,960,18);
  if(!a)return;ctx.save();ctx.translate(-cam,0);ctx.fillStyle='#fff';ctx.fillRect(LINE,GY,5,40);
  for(let m=10;m<=110;m+=10){const x=LINE+m*PXM;ctx.fillStyle='#fff';ctx.fillRect(x,GY+18,2,30);K.text(ctx,m+' m',x,GY+66,16,'#fff');}
  res.forEach(r=>{if(!r.f){const x=LINE+r.d*PXM;ctx.fillStyle='#ff3d3d';ctx.beginPath();ctx.moveTo(x,GY+18);ctx.lineTo(x-8,GY+4);ctx.lineTo(x+8,GY+4);ctx.fill();}});
  const ax=a.x,leg=Math.sin(t*a.v*0.05)*12;ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(ax,GY-40);ctx.lineTo(ax-leg,GY);ctx.moveTo(ax,GY-40);ctx.lineTo(ax+leg,GY);ctx.stroke();ctx.fillStyle='#00b4d8';ctx.strokeStyle='#111';ctx.lineWidth=2.5;K.rr(ctx,ax-9,GY-80,18,42,6);ctx.fill();ctx.stroke();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(ax,GY-90,10,0,7);ctx.fill();ctx.stroke();
  const jx=ph==='fly'||ph==='done'?a.jx:ax+6,jy=ph==='fly'||ph==='done'?a.jy:GY-74,jr=ph==='fly'||ph==='done'?a.jr:-(ph==='aim'?a.ang:0.1);ctx.save();ctx.translate(jx,jy);ctx.rotate(jr);ctx.strokeStyle='#c0c0c0';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-45,0);ctx.lineTo(45,0);ctx.stroke();ctx.strokeStyle='#ff3d3d';ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(8,0);ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.moveTo(45,0);ctx.lineTo(36,-3);ctx.lineTo(36,3);ctx.fill();ctx.restore();
  if(ph==='aim'){ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=3;ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(ax,GY-74);ctx.lineTo(ax+Math.cos(a.ang)*120,GY-74-Math.sin(a.ang)*120);ctx.stroke();ctx.setLineDash([]);}
  ctx.restore();
  ctx.fillStyle='#fff';ctx.strokeStyle='#111';ctx.lineWidth=3;K.rr(ctx,20,20,260,70,12);ctx.fill();ctx.stroke();K.text(ctx,'Intento '+tries+'/3',150,40,20,'#111');ctx.fillStyle='#ddd';ctx.fillRect(40,60,220,16);ctx.fillStyle=a.v>450?'#3dff8b':a.v>250?'#ffd23f':'#ff3d3d';ctx.fillRect(40,60,220*a.v/560,16);
  if(ph==='aim')K.text(ctx,'Ángulo '+Math.round(a.ang*57.3)+'° · suelta para lanzar',480,130,26,'#111');
  if(ph==='run'){ctx.fillStyle='rgba(255,61,61,.9)';ctx.strokeStyle='#111';K.rr(ctx,740,400,200,110,18);ctx.fill();ctx.stroke();K.text(ctx,'MANTÉN',840,440,26,'#fff');K.text(ctx,'para apuntar',840,474,18,'#fff');K.text(ctx,K.isTouch?'Toca a izquierda y derecha alternando':'Alterna ← → para correr · mantén Espacio para apuntar',380,500,18,'#111');}
  if(msgT>0)K.text(ctx,msg,480,180,40,'#ff3d3d');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🎯',title:'Jabalina',text:'Toca alternando para correr, mantén el botón rojo para apuntar y suelta antes de la línea. ¡3 intentos!',onPlay:reset,hint:'← → alternando · mantén Espacio y suelta'});
window.__g={get state(){return state;},get a(){return a;},get ph(){return ph;},tapRun,startAim,release};
})();
