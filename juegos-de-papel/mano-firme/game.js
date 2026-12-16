// Mano Firme — lleva el aro por el alambre sin tocarlo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,lvl,pts,ring,on,lives,buzz,prog,tm;
function gen(){pts=[];const n=8+lvl*2;for(let i=0;i<=n;i++)pts.push({x:80+i*800/n,y:i===0||i===n?270:K.rnd(110,430)});}
function wireY(x){for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];if(x>=a.x&&x<=b.x){const u=(x-a.x)/(b.x-a.x),s=(1-Math.cos(u*Math.PI))/2;return a.y+(b.y-a.y)*s;}}return 270;}
function newLvl(){gen();ring={x:80,y:270};on=false;prog=0;tm=0;}
function reset(){lvl=1;lives=3;newLvl();state='play';}
const R=()=>Math.max(16,30-lvl*2);
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(Math.hypot(p.x-ring.x,p.y-ring.y)<60)on=true;});cv.addEventListener('pointermove',e=>{if(!on||state!=='play'||!K.playing)return;const p=K.pos(e);ring.x=Math.max(ring.x-40,Math.min(p.x,ring.x+40));ring.y=p.y;});window.addEventListener('pointerup',()=>on=false);
function update(dt){buzz=Math.max(0,(buzz||0)-dt);if(on)tm+=dt;const k=(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0),v=(K.down('ArrowDown','KeyS')?1:0)-(K.down('ArrowUp','KeyW')?1:0);if(k||v){ring.x+=k*160*dt;ring.y+=v*160*dt;on=true;}
  ring.x=K.clamp(ring.x,80,880);const d=Math.abs(ring.y-wireY(ring.x));if(on&&d>R()-4&&buzz<=0){lives--;buzz=1;K.tone(90,0.4,'sawtooth',0.15);K.shake(8,0.3);ring.x=Math.max(80,ring.x-60);ring.y=wireY(ring.x);on=false;if(lives<=0){state='over';K.sfx('lose');const r=K.best('manofirme',lvl-1);setTimeout(()=>K.menu({big:'〰️',title:'¡Bzzzz!',text:'Has superado '+(lvl-1)+' alambres. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),600);}}
  prog=Math.max(prog,ring.x);if(ring.x>=880){K.sfx('win');K.burst(880,270,40,['#ffe066','#2ec4b6'],260,1,5);lvl++;newLvl();}}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#fdf0e6';ctx.fillRect(-20,-20,1000,580);if(!pts)return;ctx.fillStyle='#ffd9cf';K.rr(ctx,40,60,880,420,30);ctx.fill();
  ctx.strokeStyle=buzz>0.6?'#ff595e':'#b08968';ctx.lineWidth=7;ctx.beginPath();for(let x=80;x<=880;x+=4){const y=wireY(x);x===80?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();ctx.strokeStyle='#e6ccb2';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#2ec4b6';K.rr(ctx,40,250,40,40,8);ctx.fill();ctx.fillStyle='#ff7a6b';K.rr(ctx,880,250,40,40,8);ctx.fill();K.text(ctx,'🏁',900,230,28,'#000');
  ctx.strokeStyle='#5b4547';ctx.lineWidth=6;ctx.beginPath();ctx.arc(ring.x,ring.y,R(),0,7);ctx.stroke();ctx.strokeStyle='#3d2c2e';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(ring.x,ring.y+R());ctx.lineTo(ring.x+10,ring.y+R()+60);ctx.stroke();
  K.text(ctx,'Alambre '+lvl+' · '+'❤️'.repeat(Math.max(0,lives))+' · '+tm.toFixed(1)+' s',480,30,22,'#3d2c2e');if(!on)K.text(ctx,'Arrastra el aro (o usa las flechas)',480,510,18,'#5b4547');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw(dt);});
K.menu({big:'〰️',title:'Mano Firme',text:'Arrastra el aro de izquierda a derecha a lo largo del alambre sin rozarlo. Cada alambre es más retorcido y el aro más pequeño. Tienes tres vidas.',onPlay:reset,hint:'Arrastra · flechas'});
window.__g={get state(){return state;},get ring(){return ring;},get lvl(){return lvl;},wireY};
})();
