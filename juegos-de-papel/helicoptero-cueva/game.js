// Helicóptero en la Cueva — mantén pulsado para subir y esquiva las paredes. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let h,cave,obs,state='menu',t=0,dist,sp,hold=false,smoke=[];
function reset(){h={y:270,vy:0};cave=[];for(let x=0;x<=1000;x+=20)cave.push({x,top:60,bot:480});obs=[];dist=0;sp=260;smoke=[];state='play';}
function over(){state='over';K.sfx('boom');K.shake(14,0.5);K.burst(200,h.y,40,['#ff7a59','#ffd166','#3d3d3d'],300,0.9,6);const m=Math.floor(dist/10);const rb=K.best('heli',m);setTimeout(()=>K.menu({big:'🚁',title:m+' metros',text:rb.record?'¡Nuevo récord!':'Récord: '+rb.best+' m',btn:'↻ Otra vez',onPlay:reset}),700);}
const press=v=>{hold=v;};cv.addEventListener('pointerdown',e=>{e.preventDefault();press(true);});['pointerup','pointercancel','pointerleave'].forEach(v=>cv.addEventListener(v,()=>press(false)));K.on('Space',()=>{});
function update(dt){const up=hold||K.down('Space','ArrowUp');h.vy+=(up?-900:700)*dt;h.vy=K.clamp(h.vy,-380,420);h.y+=h.vy*dt;sp=260+dist/40;dist+=sp*dt;
  cave.forEach(c=>c.x-=sp*dt);while(cave[0].x<-20)cave.shift();while(cave[cave.length-1].x<1000){const l=cave[cave.length-1];const gap=Math.max(200,340-dist/60);let mid=(l.top+l.bot)/2+K.rnd(-22,22);mid=K.clamp(mid,40+gap/2,500-gap/2);cave.push({x:l.x+20,top:mid-gap/2,bot:mid+gap/2});}
  obs.forEach(o=>o.x-=sp*dt);obs=obs.filter(o=>o.x>-40);if(!obs.length||obs[obs.length-1].x<960-K.rnd(380,560)){const c=cave[cave.length-1];obs.push({x:1000,y:K.rnd(c.top+30,c.bot-110),h:K.rnd(60,100)});}
  if(Math.random()<0.5)smoke.push({x:170,y:h.y+4,l:1});smoke.forEach(s=>{s.x-=sp*dt;s.l-=dt*1.5;});smoke=smoke.filter(s=>s.l>0);
  const c=cave.find(c=>c.x>=200)||cave[0];if(h.y-12<c.top||h.y+12>c.bot)return over();for(const o of obs)if(200+26>o.x&&200-26<o.x+26&&h.y+12>o.y&&h.y-12<o.y+o.h)return over();}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ffe5d9');g.addColorStop(1,'#ffcad4');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);
  if(cave){['#9d8189','#f4acb7'].forEach((col,k)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-20,-20);cave.forEach(c=>ctx.lineTo(c.x,c.top-(1-k)*0));ctx.lineTo(1000,-20);ctx.fill();ctx.beginPath();ctx.moveTo(-20,560);cave.forEach(c=>ctx.lineTo(c.x,c.bot));ctx.lineTo(1000,560);ctx.fill();});
    ctx.fillStyle='rgba(0,0,0,.12)';ctx.beginPath();ctx.moveTo(-20,-20);cave.forEach(c=>ctx.lineTo(c.x,c.top+8));ctx.lineTo(1000,-20);ctx.fill();
    obs.forEach(o=>{ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,o.x+5,o.y+6,26,o.h,8);ctx.fill();ctx.fillStyle='#9d8189';K.rr(ctx,o.x,o.y,26,o.h,8);ctx.fill();});
    smoke.forEach(s=>{ctx.fillStyle='rgba(255,255,255,'+s.l*0.7+')';ctx.beginPath();ctx.arc(s.x,s.y,8*(2-s.l),0,7);ctx.fill();});
    if(state!=='over'){ctx.save();ctx.translate(200,h.y);ctx.rotate(K.clamp(h.vy/1200,-0.25,0.3));ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(4,6,26,14,0,0,7);ctx.fill();ctx.fillStyle='#ff7a59';ctx.beginPath();ctx.ellipse(0,0,24,14,0,0,7);ctx.fill();ctx.fillRect(-46,-4,26,7);ctx.fillStyle='#bde0fe';ctx.beginPath();ctx.ellipse(8,-3,10,7,0,0,7);ctx.fill();ctx.fillStyle='#3d3d3d';const w=Math.sin(t*60)*28;ctx.fillRect(-w,-20,w*2,3);ctx.fillRect(-2,-18,4,6);ctx.fillRect(-48,-10+Math.sin(t*50)*5,4,12);ctx.fillRect(-14,13,28,3);ctx.restore();}
    K.text(ctx,Math.floor(dist/10)+' m',480,32,30,'#3d3d3d');}
  K.drawParts(ctx);ctx.restore();}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🚁',title:'Helicóptero en la Cueva',text:'Mantén pulsado para subir y suelta para bajar. Esquiva el techo, el suelo y las rocas. La cueva se estrecha y acelera.',onPlay:reset,hint:'Mantén pulsado · Espacio o ↑'});
window.__g={get state(){return state;},get h(){return h;},get dist(){return dist;}};
})();
