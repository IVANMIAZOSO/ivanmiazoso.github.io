// Equilibrista — cruza la cuerda floja compensando el balanceo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,ang,av,dist,lvl,wind,wt,fall,best;
function reset(){ang=0;av=0;dist=0;lvl=1;wind=0;wt=2;fall=0;state='play';}
let tl=0,tr=0;cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.x<300)tl=1;else tr=1;});window.addEventListener('pointerup',()=>{tl=0;tr=0;});
function update(dt){if(fall){fall+=dt;return;}const L=tl||K.down('ArrowLeft','KeyA'),Rr=tr||K.down('ArrowRight','KeyD');wt-=dt;if(wt<=0){wt=K.rnd(1.5,3.5);wind=K.rnd(-1,1)*(0.6+dist/400);}
  av+=(Math.sin(ang)*3.2+wind*0.9+(Rr?3:0)-(L?3:0))*dt;av*=1-0.6*dt;ang+=av*dt;dist+=dt*(14+dist/60)*(1-Math.min(1,Math.abs(ang)));
  if(Math.abs(ang)>1.1){fall=0.01;K.sfx('lose');const m=Math.floor(dist);const r=K.best('equilibrista',m);setTimeout(()=>{state='over';K.menu({big:'🎪',title:'¡A la red! '+m+' m',text:'Inclina hacia el lado contrario a la caída y vigila las ráfagas de viento. '+(r.record?'¡Récord!':'Récord: '+r.best+' m'),btn:'↻ Subir otra vez',onPlay:reset});},1300);}}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffd9cf');g.addColorStop(1,'#c9f0e4');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);
  for(let i=0;i<8;i++){ctx.fillStyle=i%2?'#ff7a6b':'#fff';ctx.beginPath();ctx.moveTo(i*75,0);ctx.lineTo(i*75+75,0);ctx.lineTo(i*75+37,120);ctx.fill();}if(ang==null)return;
  const off=(dist*20)%120;ctx.strokeStyle='rgba(91,69,71,.25)';ctx.lineWidth=2;for(let y=700;y<860;y+=20){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(600,y);ctx.stroke();}for(let x=-off;x<600;x+=40){ctx.beginPath();ctx.moveTo(x,700);ctx.lineTo(x,860);ctx.stroke();}
  ctx.strokeStyle='#7f5539';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,560);ctx.lineTo(600,560);ctx.stroke();
  const fy=fall?Math.min(600,fall*fall*900):0;ctx.save();ctx.translate(300,560+fy);ctx.rotate(ang+(fall?fall*3*Math.sign(ang):0));ctx.strokeStyle='#3d2c2e';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-10,-60);ctx.moveTo(0,0);ctx.lineTo(10,-60);ctx.stroke();
  ctx.fillStyle='#2ec4b6';K.rr(ctx,-20,-140,40,85,14);ctx.fill();ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(0,-162,22,0,7);ctx.fill();ctx.fillStyle='#ff7a6b';ctx.beginPath();ctx.moveTo(-18,-176);ctx.lineTo(0,-210);ctx.lineTo(18,-176);ctx.fill();
  ctx.strokeStyle='#b08968';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-170,-100+Math.sin(t*3)*3);ctx.lineTo(170,-100-Math.sin(t*3)*3);ctx.stroke();ctx.restore();
  if(Math.abs(wind)>0.15){const n=Math.round(Math.abs(wind)*3)+1;K.text(ctx,(wind>0?'💨 ':'')+'→'.repeat(n).replace(/→/g,wind>0?'→':'←')+(wind<0?' 💨':''),300,260,30,'#5b4547');}
  ctx.fillStyle='rgba(0,0,0,.1)';K.rr(ctx,150,300,300,16,8);ctx.fill();ctx.fillStyle=Math.abs(ang)>0.7?'#ff595e':'#2ec4b6';ctx.beginPath();ctx.arc(300+ang/1.1*150,308,12,0,7);ctx.fill();
  K.text(ctx,Math.floor(dist)+' m',300,180,52,'#3d2c2e');[['⬅ Inclina',150],['Inclina ➡',450]].forEach(([l,x])=>{ctx.fillStyle='rgba(255,255,255,.7)';K.rr(ctx,x-120,770,240,60,18);ctx.fill();K.text(ctx,l,x,800,22,'#3d2c2e');});}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🎪',title:'Equilibrista',text:'Camina por la cuerda floja del circo. Si te inclinas hacia un lado, pulsa el lado contrario para compensar; el viento empuja cada vez más fuerte. Cuanto más recto vas, más rápido avanzas.',onPlay:reset,hint:'Mantén izquierda/derecha · ← →'});
window.__g={get state(){return state;},get ang(){return ang;},get dist(){return dist;}};
})();
