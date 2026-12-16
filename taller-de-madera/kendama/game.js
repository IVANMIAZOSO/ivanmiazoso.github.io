// Kendama — el juguete japonés de madera: atrapa la bola en la taza correcta en el momento justo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CUPS=[{n:'taza grande',x:-60,c:'#e76f51'},{n:'pincho',x:0,c:'#3d2314'},{n:'taza pequeña',x:60,c:'#2a9d8f'}];
let state='menu',t=0,ball,ph,ask,score,lives,combo;
function reset(){score=0;lives=3;combo=0;next();state='play';}
function next(){ask=K.ri(0,Math.min(2,score<4?1:2));if(score<2)ask=0;ball={y:0,v:-K.rnd(620,720)};ph='air';}
function catchIt(i){if(state!=='play'||!K.playing||ph!=='air')return;const h=-ball.y;const ok=i===ask&&ball.v>0&&h<70;if(ok){score++;combo++;K.tone(660+combo*30,.08,'triangle',.12);K.burst(300+CUPS[i].x,520,12,['#ffd166','#fff'],160,.5,4);ph='ok';setTimeout(next,450);}else{lives--;combo=0;K.sfx('bad');ph='miss';if(lives<=0){state='over';const r=K.best('kendama',score);setTimeout(()=>K.menu({big:'🎎',title:score+' trucos',text:'Atrapa la bola cuando baja y está cerca de la taza indicada. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),600);}else setTimeout(next,600);}}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(p.y>640){catchIt(p.x<200?0:p.x<400?1:2);}});K.on('ArrowLeft',()=>catchIt(0));K.on('ArrowDown',()=>catchIt(1));K.on('ArrowUp',()=>catchIt(1));K.on('ArrowRight',()=>catchIt(2));
function update(dt){if(ph!=='air')return;ball.v+=900*dt;ball.y+=ball.v*dt;if(ball.y>20){lives--;combo=0;K.sfx('bad');ph='miss';if(lives<=0){state='over';const r=K.best('kendama',score);setTimeout(()=>K.menu({big:'🎎',title:score+' trucos',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset}),600);}else setTimeout(next,600);}}
function draw(){K.base();ctx.fillStyle='#f1e3cf';ctx.fillRect(0,0,600,860);for(let i=0;i<8;i++){ctx.fillStyle='rgba(212,163,115,.18)';ctx.beginPath();ctx.arc(80+i*70,100+(i%3)*30,40,0,7);ctx.fill();}if(!ball)return;
  ctx.fillStyle='#b5835a';K.rr(ctx,286,520,28,150,10);ctx.fill();ctx.fillStyle='#d4a373';ctx.fillRect(220,500,160,30);CUPS.forEach((c,i)=>{const x=300+c.x;if(i===1){ctx.fillStyle='#9c6644';ctx.beginPath();ctx.moveTo(x-8,500);ctx.lineTo(x,450);ctx.lineTo(x+8,500);ctx.fill();}else{ctx.fillStyle=i===ask?'#ffd166':'#c08552';ctx.beginPath();ctx.ellipse(x,500,i===0?34:24,12,0,0,7);ctx.fill();}});
  const by=480+ball.y,bx=300+CUPS[ask].x;ctx.strokeStyle='rgba(61,35,20,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(300,520);ctx.quadraticCurveTo(320,(520+by)/2,bx,by);ctx.stroke();ctx.fillStyle='#e63946';ctx.beginPath();ctx.arc(bx,by-18,22,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(bx-7,by-25,7,0,7);ctx.fill();
  K.text(ctx,'¡A la '+CUPS[ask].n+'!',300,170,34,'#a4161a');K.text(ctx,score+' trucos · '+'❤️'.repeat(Math.max(0,lives))+(combo>2?' · combo '+combo:''),300,60,24,'#3d2314');
  CUPS.forEach((c,i)=>{ctx.fillStyle=i===ask?'#ffd166':'#fff8ec';K.rr(ctx,20+i*190,700,180,100,18);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=3;ctx.stroke();K.text(ctx,c.n,110+i*190,750,22,'#3d2314');});K.text(ctx,'Pulsa cuando la bola baja y está cerca',300,830,16,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🎎',title:'Kendama',text:'La bola sale volando hacia arriba. Cuando baje y esté a punto de llegar, pulsa el botón de la taza que se pide (grande, pincho o pequeña). Si te adelantas, pulsas la equivocada o la bola cae, pierdes una vida.',onPlay:reset,hint:'Botones de abajo · ← ↓ →'});
window.__g={get state(){return state;},get ball(){return ball;},get ask(){return ask;},catchIt};
})();
