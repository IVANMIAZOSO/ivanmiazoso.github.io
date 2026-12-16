// Fantasmas Traviesos — ilumina la casa a oscuras con la linterna y toca los fantasmas escondidos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,light,gh,score,time,bat;
function reset(){light={x:300,y:430};gh=[];score=0;time=45;bat=1;state='play';for(let i=0;i<3;i++)add();}
function add(){gh.push({x:K.ri(60,540),y:K.ri(160,740),vx:K.rnd(-60,60),vy:K.rnd(-40,40),k:Math.random()<.18?'cat':'g'});}
cv.addEventListener('pointermove',e=>{light=K.pos(e);});cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);light=p;for(const g of gh){if(Math.hypot(g.x-p.x,g.y-p.y)<44&&Math.hypot(g.x-light.x,g.y-light.y)<130){g.dead=1;if(g.k==='cat'){time-=5;K.sfx('bad');}else{score++;K.sfx('coin');K.burst(g.x,g.y,14,['#fff','#e0aaff'],180,.5,5);}}}gh=gh.filter(g=>!g.dead);while(gh.length<3+Math.floor(score/5))add();});
function update(dt){time-=dt;gh.forEach(g=>{const d=Math.hypot(g.x-light.x,g.y-light.y);if(d<130){g.vx+=(g.x-light.x)/d*200*dt;g.vy+=(g.y-light.y)/d*200*dt;}g.vx*=1-.8*dt;g.vy*=1-.8*dt;g.vx+=K.rnd(-40,40)*dt;g.vy+=K.rnd(-40,40)*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.x<40||g.x>560)g.vx*=-1;if(g.y<150||g.y>760)g.vy*=-1;g.x=K.clamp(g.x,40,560);g.y=K.clamp(g.y,150,760);});
  if(time<=0){state='over';K.sfx('win');const r=K.best('fantasmas-traviesos',score);setTimeout(()=>K.menu({big:'👻',title:score+' fantasmas',text:'Los fantasmas huyen de la luz: acércate despacio. Si tocas al gato, pierdes 5 segundos. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra noche',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#5a189a';ctx.fillRect(0,0,600,860);ctx.fillStyle='#7b2cbf';for(let i=0;i<6;i++)ctx.fillRect(0,140+i*110,600,4);ctx.fillStyle='#9d4edd';K.rr(ctx,60,200,140,180,10);ctx.fill();K.rr(ctx,400,500,140,200,10);ctx.fill();K.text(ctx,'🖼️',130,290,60,'#000');K.text(ctx,'🕰️',470,600,70,'#000');if(!gh)return;
  gh.forEach(g=>{ctx.save();ctx.translate(g.x,g.y+Math.sin(t*3+g.x)*5);if(g.k==='cat')K.text(ctx,'🐈‍⬛',0,0,50,'#000');else{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-8,26,Math.PI,0);ctx.lineTo(26,20);for(let i=0;i<4;i++)ctx.lineTo(26-i*17-8,12+(i%2)*10);ctx.lineTo(-26,20);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-9,-10,5,0,7);ctx.arc(9,-10,5,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,4,5,7,0,0,7);ctx.fill();}ctx.restore();});
  const g=ctx.createRadialGradient(light.x,light.y,40,light.x,light.y,140);g.addColorStop(0,'rgba(10,0,20,0)');g.addColorStop(1,'rgba(10,0,20,.96)');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);
  K.text(ctx,'👻 '+score+' · ⏱ '+Math.ceil(time),300,50,30,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'👻',title:'Fantasmas Traviesos',text:'La casa está a oscuras. Mueve la linterna con el dedo o el ratón y toca los fantasmas que ilumines para atraparlos. ¡Huyen de la luz! Cuidado con el gato negro: tocarlo resta 5 segundos.',onPlay:reset,hint:'Ilumina y toca'});
window.__g={get state(){return state;},get score(){return score;},get gh(){return gh;}};
})();
