// Lanza el Tronco — juegos de fuerza: carrera de impulso y ángulo para lanzar el tronco lo más lejos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,phase,power,ang,adir,log,tries,best3,lastTap;
function reset(){tries=3;best3=0;newTry();state='play';}
function newTry(){holdT=0;phase='run';power=0;ang=0.2;adir=1;log=null;lastTap=0;}
function tap(){if(state!=='play'||!K.playing)return;if(phase==='run'){const now=performance.now();if(now-lastTap>70){power=Math.min(1,power+0.07);lastTap=now;K.tone(180+power*300,.03,'square',.05);}}else if(phase==='angle'){phase='fly';const v=380+power*520;log={x:150,y:400,vx:Math.cos(ang)*v,vy:-Math.sin(ang)*v,a:0,va:-4};K.noise(.12,.06,600);}}
let holdT=0;
cv.addEventListener('pointerdown',e=>{e.preventDefault();tap();});window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowRight'||e.code==='ArrowLeft'){e.preventDefault();tap();}});
function update(dt){if(phase==='run'){power=Math.max(0,power-dt*0.12);holdT+=dt;if(holdT>3.2){holdT=0;phase='angle';}}else if(phase==='angle'){ang+=adir*dt*1.2;if(ang>1.3){ang=1.3;adir=-1;}if(ang<0.1){ang=0.1;adir=1;}}
  else if(phase==='fly'){log.vy+=600*dt;log.x+=log.vx*dt;log.y+=log.vy*dt;log.a+=log.va*dt;if(log.y>=440){log.y=440;phase='land';const m=Math.max(0,(log.x-150)/40);const d=Math.round(m*10)/10;best3=Math.max(best3,d);tries--;K.shake(8,.3);K.tone(90,.25,'sawtooth',.2);msg=d.toFixed(1)+' m';setTimeout(()=>{if(tries<=0){state='over';K.sfx('win');const r=K.best('lanza-el-tronco',Math.round(best3*10));setTimeout(()=>K.menu({big:'🪵',title:best3.toFixed(1)+' metros',text:'Mejor de tus 3 lanzamientos. Machaca el botón para coger carrerilla y para el ángulo cerca de los 45°. '+(r.record?'¡Récord!':'Récord: '+(r.best/10).toFixed(1)+' m'),btn:'↻ Otra competición',onPlay:reset}),400);}else newTry();},1300);}}}
let msg='';
function draw(dt){K.base();K.applyShake(ctx,dt||.016);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#a8dadc');g.addColorStop(1,'#f1faee');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,600);ctx.fillStyle='#606c38';ctx.fillRect(-20,460,1000,100);for(let m=0;m<=20;m+=2){const x=150+m*40;ctx.fillStyle='rgba(255,255,255,.6)';ctx.fillRect(x,460,2,20);K.text(ctx,m+'',x,494,14,'#fff');}
  for(let i=0;i<5;i++){ctx.fillStyle='#283618';ctx.beginPath();ctx.moveTo(i*220+40,460);ctx.lineTo(i*220+80,300);ctx.lineTo(i*220+120,460);ctx.fill();}if(!phase)return;
  const px=phase==='run'?80+power*60:150;ctx.fillStyle='#bc4749';ctx.fillRect(px-14,380,28,50);ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(px,366,14,0,7);ctx.fill();ctx.strokeStyle='#3d2314';ctx.lineWidth=7;const leg=Math.sin(t*(4+power*20))*12;ctx.beginPath();ctx.moveTo(px,428);ctx.lineTo(px+leg,458);ctx.moveTo(px,428);ctx.lineTo(px-leg,458);ctx.stroke();
  const L=log||{x:px,y:360,a:-(phase==='angle'?ang:1.3)};ctx.save();ctx.translate(L.x,L.y);ctx.rotate(L.a);ctx.fillStyle='#7f5539';K.rr(ctx,-60,-10,120,20,8);ctx.fill();ctx.fillStyle='#d4a373';ctx.beginPath();ctx.ellipse(60,0,6,10,0,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(0,0,0,.4)';K.rr(ctx,20,20,300,30,10);ctx.fill();ctx.fillStyle=power>0.8?'#e63946':'#ffd166';ctx.fillRect(24,24,292*power,22);K.text(ctx,'FUERZA',170,35,14,'#fff');
  if(phase==='angle'){ctx.strokeStyle='#e63946';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(150,400);ctx.lineTo(150+Math.cos(ang)*120,400-Math.sin(ang)*120);ctx.stroke();K.text(ctx,Math.round(ang*57.3)+'°',150+Math.cos(ang)*140,400-Math.sin(ang)*140,20,'#3d2314');}
  K.text(ctx,phase==='run'?'¡Machaca para coger fuerza! '+Math.max(0,3.2-holdT).toFixed(1)+' s':phase==='angle'?'¡Toca para soltar en el ángulo!':msg,620,40,24,'#3d2314');K.text(ctx,'Intentos '+tries+' · mejor '+best3.toFixed(1)+' m',620,76,18,'#3d2314');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw(dt);});
K.menu({big:'🪵',title:'Lanza el Tronco',text:'Prueba de fuerza del bosque: durante 3 segundos machaca la pantalla (o la barra espaciadora) para llenar la barra de fuerza. Después toca cuando la flecha marque el mejor ángulo. Tienes 3 lanzamientos.',onPlay:reset,hint:'Machaca y suelta'});
window.__g={get state(){return state;},get phase(){return phase;},tap};
})();
