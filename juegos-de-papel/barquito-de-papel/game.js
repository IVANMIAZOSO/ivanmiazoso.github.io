// Barquito de Papel — navega río abajo esquivando hojas, ramas y remolinos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,b,obs,dist,score,wet,tx,scroll;
function reset(){b={x:300,y:700,vx:0};obs=[];dist=0;score=0;wet=0;tx=null;scroll=0;state='play';}
cv.addEventListener('pointerdown',e=>{tx=K.pos(e).x;});cv.addEventListener('pointermove',e=>{if(e.buttons)tx=K.pos(e).x;});window.addEventListener('pointerup',()=>tx=null);
const bank=y=>90+Math.sin((y+scroll)*0.006)*50+Math.sin((y+scroll)*0.017)*20;
function update(dt){const sp=160+dist/50;dist+=sp*dt;scroll+=sp*dt;score+=dt*10;let ax=(K.down('ArrowRight','KeyD')?1:0)-(K.down('ArrowLeft','KeyA')?1:0);if(tx!=null&&!ax)ax=K.clamp((tx-b.x)/60,-1,1);b.vx+=ax*900*dt;b.vx*=1-3*dt;b.x+=b.vx*dt;
  const L=bank(-b.y+860),R=600-bank(-b.y+860+300);if(b.x<L+20){b.x=L+20;b.vx=Math.abs(b.vx)*0.5;wet+=dt*40;K.noise(0.03,0.02,400);}if(b.x>R-20){b.x=R-20;b.vx=-Math.abs(b.vx)*0.5;wet+=dt*40;}
  if(Math.random()<dt*(1.2+dist/3000)){const k=Math.random();obs.push(k<0.45?{k:'hoja',x:K.rnd(160,440),y:-40,r:22}:k<0.7?{k:'rama',x:K.rnd(140,460),y:-40,r:16,w:K.rnd(60,120)}:k<0.85?{k:'remo',x:K.rnd(180,420),y:-40,r:40}:{k:'flor',x:K.rnd(180,420),y:-40,r:16});}
  obs.forEach(o=>{o.y+=sp*dt;});obs=obs.filter(o=>o.y<920);
  for(const o of obs){const dx=b.x-o.x,dy=b.y-o.y;if(o.k==='remo'){const d=Math.hypot(dx,dy);if(d<o.r+20){b.vx+=(-dy)/d*500*dt*4;wet+=dt*25;}}else if(o.k==='rama'){if(Math.abs(dy)<16&&Math.abs(dx)<o.w/2+14&&!o.hit){o.hit=1;wet+=25;K.sfx('hit');K.shake(6,.2);}}else if(Math.hypot(dx,dy)<o.r+18&&!o.hit){o.hit=1;if(o.k==='flor'){score+=40;wet=Math.max(0,wet-15);K.sfx('coin');}else{wet+=18;K.tone(200,.1,'triangle',.1);}}}
  if(wet>=100){state='over';K.sfx('lose');const r=K.best('barquito',Math.floor(score));setTimeout(()=>K.menu({big:'⛵',title:'¡El barquito se ha empapado!',text:'Navegaste '+Math.floor(dist/10)+' m · '+Math.floor(score)+' puntos. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Doblar otro barquito',onPlay:reset}),700);}}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#8ac926';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#4cc9f0';ctx.beginPath();for(let y=-20;y<=880;y+=20)ctx.lineTo(b?bank(-y+860):90,y);for(let y=880;y>=-20;y-=20)ctx.lineTo(600-(b?bank(-y+860+300):90),y);ctx.fill();if(!b)return;
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;for(let i=0;i<24;i++){const y=((i*67+scroll)%900)-20,x=200+(i*97)%220;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+10,y-5,x+20,y);ctx.stroke();}
  obs.forEach(o=>{if(o.k==='hoja'){ctx.fillStyle=o.hit?'#a7c957':'#6a994e';ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.x);ctx.beginPath();ctx.ellipse(0,0,24,12,0,0,7);ctx.fill();ctx.restore();}else if(o.k==='rama'){ctx.strokeStyle='#7f5539';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(o.x-o.w/2,o.y);ctx.lineTo(o.x+o.w/2,o.y);ctx.stroke();}else if(o.k==='remo'){ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;for(let k=1;k<4;k++){ctx.beginPath();ctx.arc(o.x,o.y,k*12,t*3+k,t*3+k+4);ctx.stroke();}}else if(!o.hit)K.text(ctx,'🌸',o.x,o.y,30,'#000');});
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.vx*0.002+Math.sin(t*3)*0.05);ctx.fillStyle='#fff';ctx.strokeStyle='#5b4547';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-30,0);ctx.lineTo(30,0);ctx.lineTo(18,16);ctx.lineTo(-18,16);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#ffd9cf';ctx.beginPath();ctx.moveTo(-14,0);ctx.lineTo(0,-30);ctx.lineTo(14,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  K.text(ctx,Math.floor(dist/10)+' m · '+Math.floor(score)+' pts',300,30,22,'#1b4332');ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,200,50,200,14,7);ctx.fill();ctx.fillStyle='#4361ee';K.rr(ctx,200,50,2*Math.min(100,wet),14,7);ctx.fill();K.text(ctx,'💧',185,57,16,'#000');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw(dt);});
K.menu({big:'⛵',title:'Barquito de Papel',text:'Guía tu barquito río abajo: toca o arrastra hacia un lado (o usa ← →). Las hojas y las ramas lo mojan, los remolinos lo arrastran y las flores lo secan. ¡Que no se empape!',onPlay:reset,hint:'Toca a izquierda/derecha'});
window.__g={get state(){return state;},get b(){return b;},get score(){return score;}};
})();
