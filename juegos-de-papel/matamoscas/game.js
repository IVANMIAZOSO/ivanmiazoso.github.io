// Matamoscas — aplasta las moscas de la merienda y respeta a las mariquitas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,640);
let state='menu',t=0,bugs,score,time,spawn,swat,food,combo;
function reset(){bugs=[];score=0;time=45;spawn=0.5;food=100;combo=0;swat=null;state='play';}
function add(){const k=Math.random()<0.15?'mari':Math.random()<0.2?'avispa':'mosca';const e=K.ri(0,3);const x=e===0?-20:e===1?980:K.rnd(0,960),y=e===2?-20:e===3?660:K.rnd(0,640);bugs.push({x,y,k,a:Math.random()*7,sp:k==='avispa'?150:k==='mari'?60:110+score*0.4,hp:k==='avispa'?2:1,ph:Math.random()*6,eat:0});}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);swat={x:p.x,y:p.y,t:0.15};let hit=false;bugs.forEach(b=>{if(b.dead)return;if(Math.hypot(b.x-p.x,b.y-p.y)<46){if(b.k==='mari'){score=Math.max(0,score-15);combo=0;K.sfx('bad');b.dead=1;b.mari=1;}else{b.hp--;if(b.hp<=0){b.dead=1;combo++;score+=(b.k==='avispa'?15:5)+Math.min(10,combo);hit=true;K.burst(b.x,b.y,10,['#3d2c2e','#8ac926'],160,.4,4);}}}});
  if(hit)K.tone(160,0.06,'square',0.15);else{K.noise(0.05,0.05,700);combo=0;}});
function update(dt){time-=dt;spawn-=dt;if(spawn<=0){spawn=Math.max(0.25,0.9-(45-time)/80);add();}if(swat)swat.t-=dt;
  bugs.forEach(b=>{if(b.dead){b.dt=(b.dt||0)+dt;return;}const tx=480,ty=340,d=Math.hypot(tx-b.x,ty-b.y);if(b.k!=='mari'&&d<120){b.eat+=dt;food-=dt*(b.k==='avispa'?3:2);b.a+=Math.sin(t*9+b.ph)*0.3;b.x+=Math.cos(b.a)*30*dt;b.y+=Math.sin(b.a)*30*dt;if(Math.hypot(tx-b.x,ty-b.y)>120){b.a=Math.atan2(ty-b.y,tx-b.x);}}
    else{const want=b.k==='mari'?b.a:Math.atan2(ty-b.y,tx-b.x);b.a+=(Math.atan2(Math.sin(want-b.a),Math.cos(want-b.a)))*dt*2+Math.sin(t*6+b.ph)*0.08;b.x+=Math.cos(b.a)*b.sp*dt;b.y+=Math.sin(b.a)*b.sp*dt;}});
  bugs=bugs.filter(b=>(!b.dead||b.dt<0.6)&&b.x>-60&&b.x<1020&&b.y>-60&&b.y<700);
  if(time<=0||food<=0){state='over';K.sfx(food>0?'win':'lose');const r=K.best('matamoscas',score);setTimeout(()=>K.menu({big:'🪰',title:food>0?'¡Merienda salvada!':'¡Se han comido la merienda!',text:'Puntos: '+score+'. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra merienda',onPlay:reset}),700);}}
function bug(b){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);if(b.dead){ctx.globalAlpha=1-b.dt/0.6;ctx.scale(1.3,0.4);}
  if(b.k==='mari'){ctx.fillStyle='#e63946';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();ctx.fillStyle='#3d2c2e';ctx.fillRect(-1,-15,2,30);[[5,-6],[-6,5],[6,7],[-5,-7]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();});ctx.beginPath();ctx.arc(14,0,6,0,7);ctx.fill();}
  else{const w=b.k==='avispa';ctx.fillStyle='rgba(255,255,255,.7)';const f=Math.sin(t*50)*4;ctx.beginPath();ctx.ellipse(-2,-10-f,10,5,-.4,0,7);ctx.ellipse(-2,10+f,10,5,.4,0,7);ctx.fill();ctx.fillStyle=w?'#ffca3a':'#3d2c2e';ctx.beginPath();ctx.ellipse(0,0,w?16:12,w?8:7,0,0,7);ctx.fill();if(w){ctx.fillStyle='#3d2c2e';ctx.fillRect(-6,-8,4,16);ctx.fillRect(3,-8,4,16);}ctx.fillStyle='#c1121f';ctx.beginPath();ctx.arc(w?14:10,0,4,0,7);ctx.fill();}ctx.restore();}
function draw(){K.base();ctx.fillStyle='#fdf0e6';ctx.fillRect(0,0,960,640);for(let x=0;x<960;x+=60)for(let y=0;y<640;y+=60){if((x+y)/60%2){ctx.fillStyle='#ffd9cf';ctx.fillRect(x,y,60,60);}}
  ctx.fillStyle='rgba(120,70,50,.18)';ctx.beginPath();ctx.ellipse(486,352,130,60,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(480,340,130,60,0,0,7);ctx.fill();K.text(ctx,'🍉🧀🥖🍰',480,335,44,'#000');if(!bugs)return;
  bugs.forEach(bug);if(swat&&swat.t>0){ctx.fillStyle='rgba(255,122,107,.55)';K.rr(ctx,swat.x-40,swat.y-40,80,80,10);ctx.fill();ctx.strokeStyle='#5b4547';ctx.lineWidth=3;ctx.strokeRect(swat.x-40,swat.y-40,80,80);}
  K.text(ctx,score+' pts'+(combo>2?' · combo '+combo:''),140,30,24,'#3d2c2e');K.text(ctx,'⏱ '+Math.ceil(Math.max(0,time)),820,30,24,'#3d2c2e');ctx.fillStyle='rgba(0,0,0,.1)';K.rr(ctx,330,18,300,20,10);ctx.fill();ctx.fillStyle=food>40?'#8ac926':'#ff595e';K.rr(ctx,330,18,3*Math.max(0,food),20,10);ctx.fill();K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🪰',title:'Matamoscas',text:'Las moscas y avispas vienen a por la merienda: tócalas para aplastarlas (las avispas necesitan dos golpes). ¡No aplastes a las mariquitas! Aguanta 45 segundos con comida en el mantel.',onPlay:reset,hint:'Toca los bichos'});
window.__g={get state(){return state;},get bugs(){return bugs;},get score(){return score;}};
})();
