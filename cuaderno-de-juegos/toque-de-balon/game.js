// Toque de Balón — mantén el balón en el aire a toques. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,540,860);
let b,score,state='menu',t=0,wind,stars,best=K.load('best-toques',0);
function reset(){b={x:270,y:300,vx:0,vy:0,r:44,rot:0,vr:0};score=0;wind=0;state='play';stars=[];}
function kick(px,py){if(state!=='play'||!K.playing)return;const d=Math.hypot(px-b.x,py-b.y);if(d>b.r+26)return;const off=(b.x-px)/b.r;b.vy=-K.rnd(820,900);b.vx=off*420+K.rnd(-30,30);b.vr=-off*10;score++;K.tone(300+Math.min(score,30)*20,0.07,'square',0.1);K.noise(0.06,0.25,900,null,'lowpass');K.burst(px,py,10,['#fff','#ffeb3b'],180,0.4,4);
  if(score%10===0){K.sfx('coin');stars.push({x:K.ri(80,460),y:K.ri(120,300),l:2});}}
function step(dt){wind=score>15?Math.sin(t*0.7)*Math.min(160,(score-15)*6):0;b.vy+=1500*dt;b.vx+=wind*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.rot+=b.vr*dt;if(b.x<b.r){b.x=b.r;b.vx=Math.abs(b.vx)*0.8;K.tone(200,0.04,'sine',0.1);}if(b.x>540-b.r){b.x=540-b.r;b.vx=-Math.abs(b.vx)*0.8;K.tone(200,0.04,'sine',0.1);}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*0.5;}
  stars.forEach(s=>s.l-=dt);stars=stars.filter(s=>s.l>0);if(b.y>800){state='over';K.sfx('lose');const r=K.best('toques',score);best=r.best;setTimeout(()=>K.menu({big:'⚽',title:'¡Al suelo!',text:'Toques: <b>'+score+'</b>'+(r.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),400);}}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);kick(p.x,p.y);});K.on('Space',()=>{if(b&&b.y>450)kick(b.x+K.rnd(-15,15),b.y+20);});
function ball(x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle='#222';ctx.beginPath();for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;ctx.lineTo(Math.cos(a)*r*0.35,Math.sin(a)*r*0.35);}ctx.fill();
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;ctx.beginPath();ctx.arc(Math.cos(a)*r*0.85,Math.sin(a)*r*0.85,r*0.22,0,7);ctx.fill();}ctx.restore();ctx.strokeStyle='#222';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#1a237e');g.addColorStop(0.6,'#3949ab');g.addColorStop(1,'#1b5e20');ctx.fillStyle=g;ctx.fillRect(0,0,540,860);
  for(let i=0;i<6;i++){ctx.fillStyle='rgba(255,255,200,'+(0.08+0.05*Math.sin(t*3+i))+')';ctx.beginPath();ctx.moveTo(i*100+20,0);ctx.lineTo(i*100+120,0);ctx.lineTo(i*100+260,700);ctx.lineTo(i*100-120,700);ctx.fill();}
  ctx.fillStyle='#2e7d32';ctx.fillRect(0,700,540,160);for(let i=0;i<6;i++){ctx.fillStyle=i%2?'#388e3c':'#2e7d32';ctx.fillRect(i*90,700,90,160);}ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(270,860,90,Math.PI,0);ctx.stroke();
  for(let i=0;i<40;i++){ctx.fillStyle=['#e53935','#fdd835','#fff','#1e88e5'][i%4];ctx.beginPath();ctx.arc((i*29)%540,640+Math.sin(t*6+i)*(score>10?6:2)+(i%3)*14,7,0,7);ctx.fill();}if(!b)return;
  stars.forEach(s=>K.text(ctx,'⭐ +10',s.x,s.y-(2-s.l)*30,28,'#ffeb3b'));ctx.fillStyle='rgba(0,0,0,.3)';const sh=Math.max(0.2,1-(760-b.y)/700);ctx.beginPath();ctx.ellipse(b.x,770,b.r*sh,8*sh,0,0,7);ctx.fill();ball(b.x,b.y,b.r,b.rot);
  if(wind)K.text(ctx,(wind<0?'← ':'')+'viento'+(wind>0?' →':''),270,130,18,'rgba(255,255,255,.7)','center','Nunito,sans-serif');K.drawParts(ctx);K.text(ctx,String(score),270,70,64,'#fff');K.text(ctx,'Récord '+(best||0),520,30,18,'#ffeb3b','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(dt);K.stepParts(dt,300);draw();});reset();state='menu';
K.menu({big:'⚽',title:'Toque de Balón',text:'Toca el balón para darle un toque hacia arriba. Según dónde lo golpees saldrá hacia un lado u otro. A partir de 15 toques empieza a soplar el viento. ¿Cuántos toques seguidos aguantas?',onPlay:reset,hint:'Toca o haz clic en el balón'});
window.__g={get state(){return state;},get score(){return score;},get b(){return b;},kick};
})();
