// Paracaidista — cae en picado, pasa por los aros y esquiva pájaros y globos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let p,items,clouds,state='menu',t=0,score,lives,alt,sp,tx=null,inv=0;
function reset(){p={x:300,vx:0};items=[];clouds=[];for(let i=0;i<8;i++)clouds.push({x:K.rnd(0,600),y:K.rnd(0,860),s:K.rnd(.5,1.3)});score=0;lives=3;alt=0;sp=260;inv=0;tx=null;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')tx=K.pos(e).x;});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>{if(K.isTouch)tx=null;}));
function spawn(){const r=Math.random();if(r<0.5)items.push({k:'ring',x:K.rnd(80,520),y:900,w:K.rnd(90,130)});else if(r<0.8){const l=Math.random()<.5;items.push({k:'bird',x:l?-30:630,y:900,vx:(l?1:-1)*K.rnd(60,150)});}else if(r<0.92)items.push({k:'bal',x:K.rnd(60,540),y:900});else items.push({k:'star',x:K.rnd(60,540),y:900});}
function update(dt){const L=K.down('ArrowLeft','KeyA'),R=K.down('ArrowRight','KeyD');let ax=(R?1:0)-(L?1:0);if(tx!=null)ax=K.clamp((tx-p.x)/60,-1,1);p.vx+=ax*1800*dt;p.vx*=1-4*dt;p.x=K.clamp(p.x+p.vx*dt,30,570);
  sp=260+alt/30;alt+=sp*dt;inv=Math.max(0,inv-dt);if(Math.random()<dt*(1.4+alt/6000))spawn();
  clouds.forEach(c=>{c.y-=sp*dt*c.s*0.5;if(c.y<-80){c.y=940;c.x=K.rnd(0,600);}});
  for(const it of items){it.y-=sp*dt;if(it.k==='bird')it.x+=it.vx*dt;
    if(it.done)continue;const py=260;
    if(it.k==='ring'&&Math.abs(it.y-py)<12){it.done=1;if(Math.abs(p.x-it.x)<it.w/2-12){score+=10;K.sfx('coin');K.burst(it.x,py,16,['#ffd166','#fff'],180,.5,4);}}
    if((it.k==='bird'||it.k==='bal')&&Math.abs(it.y-py)<26&&Math.abs(it.x-p.x)<30&&!inv){it.done=1;lives--;inv=1.5;K.sfx('hit');K.shake(8,.3);if(lives<=0)return over();}
    if(it.k==='star'&&Math.abs(it.y-py)<26&&Math.abs(it.x-p.x)<30){it.done=1;score+=25;K.sfx('power');}}
  items=items.filter(i=>i.y>-60);}
function over(){state='over';K.sfx('lose');const rb=K.best('paraca',score);K.menu({big:'🪂',title:score+' puntos',text:'Has caído '+Math.floor(alt/10)+' metros. '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Saltar otra vez',onPlay:reset});}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#a2d2ff');g.addColorStop(1,'#cdb4db');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
  if(p){clouds.forEach(c=>{ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(c.x,c.y,30*c.s,0,7);ctx.arc(c.x+30*c.s,c.y+6,24*c.s,0,7);ctx.arc(c.x-28*c.s,c.y+8,22*c.s,0,7);ctx.fill();});
    items.forEach(it=>{if(it.k==='ring'){ctx.strokeStyle=it.done?'rgba(255,209,102,.3)':'#ffd166';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(it.x,it.y,it.w/2,14,0,0,7);ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.stroke();}
      else if(it.k==='bird'){ctx.save();ctx.translate(it.x,it.y);ctx.scale(it.vx>0?1:-1,1);ctx.fillStyle='#3d3d3d';ctx.beginPath();ctx.ellipse(0,0,16,9,0,0,7);ctx.fill();const w=Math.sin(t*20)*10;ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(4,-12-w);ctx.lineTo(8,0);ctx.fill();ctx.fillStyle='#ffb703';ctx.beginPath();ctx.moveTo(16,0);ctx.lineTo(24,3);ctx.lineTo(16,5);ctx.fill();ctx.restore();}
      else if(it.k==='bal'){ctx.fillStyle='#ef476f';ctx.beginPath();ctx.ellipse(it.x,it.y,18,22,0,0,7);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.beginPath();ctx.moveTo(it.x,it.y+22);ctx.lineTo(it.x,it.y+50);ctx.stroke();}
      else if(!it.done)K.text(ctx,'⭐',it.x,it.y,34,'#000');});
    if(state!=='over'&&!(inv>0&&Math.floor(t*12)%2)){ctx.save();ctx.translate(p.x,260);ctx.rotate(p.vx/1500);ctx.fillStyle='#ff7a59';K.rr(ctx,-10,-18,20,30,6);ctx.fill();ctx.fillStyle='#ffd7a8';ctx.beginPath();ctx.arc(0,-26,9,0,7);ctx.fill();ctx.fillStyle='#3d3d3d';ctx.fillRect(-7,-30,14,4);ctx.strokeStyle='#ff7a59';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-8,-12);ctx.lineTo(-26,-26+Math.sin(t*8)*4);ctx.moveTo(8,-12);ctx.lineTo(26,-26-Math.sin(t*8)*4);ctx.moveTo(-5,10);ctx.lineTo(-14,28);ctx.moveTo(5,10);ctx.lineTo(14,28);ctx.stroke();ctx.restore();
      ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(p.x-20+i*13,320);ctx.lineTo(p.x-20+i*13,360+Math.random()*30);ctx.stroke();}}
    K.text(ctx,'⭐ '+score,90,34,28,'#3d3d3d');K.text(ctx,'❤️'.repeat(Math.max(0,lives)),510,34,24,'#000');K.text(ctx,Math.floor(alt/10)+' m',300,34,22,'#3d3d3d');}
  K.drawParts(ctx);ctx.restore();}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🪂',title:'Paracaidista',text:'Caes en picado: muévete a los lados para pasar por los aros dorados y coger estrellas. Esquiva pájaros y globos; tienes 3 vidas.',onPlay:reset,hint:'Arrastra el dedo o el ratón · ← →'});
window.__g={get state(){return state;},get p(){return p;},get score(){return score;},get lives(){return lives;}};
})();
