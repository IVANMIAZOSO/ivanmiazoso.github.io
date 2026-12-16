// Encaja Formas — el clásico cubo de madera: mete cada pieza por su agujero antes de que se acabe el tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const SH=['círculo','cuadrado','triángulo','estrella','corazón','hexágono'],COL=['#e63946','#3a86ff','#ffd166','#2a9d8f','#ff70a6','#8338ec'];
let state='menu',t=0,holes,piece,score,time,drag,spin;
function shape(c,s,x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.beginPath();if(s===0)c.arc(0,0,r,0,7);else if(s===1)c.rect(-r*.85,-r*.85,r*1.7,r*1.7);else if(s===2){c.moveTo(0,-r);c.lineTo(r*.95,r*.7);c.lineTo(-r*.95,r*.7);c.closePath();}else if(s===3){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();}else if(s===4){c.moveTo(0,r*.8);c.bezierCurveTo(-r*1.3,-r*.1,-r*.6,-r*1.1,0,-r*.4);c.bezierCurveTo(r*.6,-r*1.1,r*1.3,-r*.1,0,r*.8);}else{for(let i=0;i<6;i++){const a=i*Math.PI/3;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();}c.restore();}
function shuffleHoles(){const o=[0,1,2,3,4,5].sort(()=>Math.random()-.5);holes=o.map((s,i)=>({s,x:120+(i%3)*180,y:250+Math.floor(i/3)*170}));}
function newPiece(){piece={s:K.ri(0,5),x:300,y:700,rot:score>=6?K.ri(0,3)*Math.PI/2:0};}
function reset(){score=0;time=40;shuffleHoles();newPiece();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(Math.hypot(p.x-piece.x,p.y-piece.y)<60){drag={dx:piece.x-p.x,dy:piece.y-p.y};}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const p=K.pos(e);piece.x=p.x+drag.dx;piece.y=p.y+drag.dy;});
window.addEventListener('pointerup',()=>{if(!drag)return;drag=null;const h=holes.find(h=>Math.hypot(h.x-piece.x,h.y-piece.y)<55);if(!h){piece.x=300;piece.y=700;return;}if(h.s===piece.s){score++;time+=1.5;K.sfx('coin');K.tone(300+score*20,.1,'triangle',.1);K.burst(h.x,h.y,14,[COL[h.s]],160,.5,5);if(score%5===0)shuffleHoles();newPiece();}else{K.sfx('bad');K.shake(6,.2);time-=3;piece.x=300;piece.y=700;}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('win');const r=K.best('encaja-formas',score);setTimeout(()=>K.menu({big:'🔷',title:score+' piezas',text:'Cada 5 piezas el cubo cambia sus agujeros de sitio. Equivocarse resta 3 segundos. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),400);}}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#f8edeb';ctx.fillRect(-20,-20,640,900);if(!holes)return;ctx.fillStyle='#d4a373';K.rr(ctx,30,150,540,370,26);ctx.fill();for(let i=0;i<9;i++){ctx.strokeStyle='rgba(127,85,57,.25)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(30,170+i*40);ctx.bezierCurveTo(200,160+i*40,400,185+i*40,570,168+i*40);ctx.stroke();}
  holes.forEach(h=>{ctx.fillStyle='#3d2314';shape(ctx,h.s,h.x,h.y,46);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=4;shape(ctx,h.s,h.x,h.y,50);ctx.stroke();});
  ctx.fillStyle='rgba(0,0,0,.2)';shape(ctx,piece.s,piece.x+5,piece.y+8,44,piece.rot);ctx.fill();ctx.fillStyle=COL[piece.s];shape(ctx,piece.s,piece.x,piece.y,44,piece.rot);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';shape(ctx,piece.s,piece.x-8,piece.y-8,18,piece.rot);ctx.fill();
  K.text(ctx,score+' piezas · ⏱ '+Math.ceil(time),300,60,28,'#3d2314');K.text(ctx,'Arrastra la pieza al agujero de su forma ('+SH[piece.s]+')',300,810,17,'#5e3b1f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🔷',title:'Encaja Formas',text:'El cubo de formas de toda la vida: arrastra cada pieza de madera hasta el agujero con su misma forma. Cada acierto suma 1,5 segundos y cada fallo resta 3. Cada 5 piezas los agujeros cambian de sitio.',onPlay:reset,hint:'Arrastra las piezas'});
window.__g={get state(){return state;},get piece(){return piece;},get holes(){return holes;}};
})();
