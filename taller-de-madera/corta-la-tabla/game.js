// Corta la Tabla — para la sierra justo en la marca de lápiz para cortar a la medida. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,saw,dir,mark,score,lives,round,cut,speed;
function q(){round++;mark=K.ri(15,95);saw=0;dir=1;speed=40+round*6;cut=null;}
function reset(){score=0;lives=3;round=0;q();state='play';}
function stop(){if(state!=='play'||!K.playing||cut)return;const err=Math.abs(saw-mark);cut={pos:saw,err};K.noise(.3,.1,2500);if(err<=1){score+=30;K.sfx('win');K.burst(80+saw*4.4,420,24,['#ffd166','#d4a373'],200,.6,5);}else if(err<=4){score+=Math.round(20-err*3);K.sfx('coin');}else{lives--;K.sfx('bad');}setTimeout(()=>{if(lives<=0){state='over';const r=K.best('corta-la-tabla',score);K.menu({big:'🪚',title:score+' puntos',text:'Cortaste '+round+' tablas. A 1 cm o menos de la marca: corte perfecto. A más de 4 cm: tabla estropeada. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra tanda',onPlay:reset});}else q();},900);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();stop();});K.on('Space',stop);
function update(dt){if(cut)return;saw+=dir*speed*dt;if(saw>100){saw=100;dir=-1;}if(saw<0){saw=0;dir=1;}}
function draw(){K.base();ctx.fillStyle='#e9edc9';ctx.fillRect(0,0,600,860);ctx.fillStyle='#7f5539';ctx.fillRect(40,480,520,40);ctx.fillRect(60,520,30,200);ctx.fillRect(510,520,30,200);if(mark==null)return;
  const X=v=>80+v*4.4;const sh=cut?Math.min(40,(t*80)%1000):0;ctx.fillStyle='#e0b083';ctx.fillRect(60,380,480,100);for(let i=0;i<7;i++){ctx.strokeStyle='rgba(127,85,57,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(60,392+i*13);ctx.bezierCurveTo(200,380+i*14,380,400+i*12,540,390+i*13);ctx.stroke();}
  for(let v=0;v<=100;v+=10){ctx.fillStyle='#3d2314';ctx.fillRect(X(v)-1,350,2,v%50?12:20);K.text(ctx,v+'',X(v),335,12,'#3d2314');}
  ctx.strokeStyle='#212529';ctx.lineWidth=3;ctx.setLineDash([6,4]);ctx.beginPath();ctx.moveTo(X(mark),370);ctx.lineTo(X(mark),490);ctx.stroke();ctx.setLineDash([]);K.text(ctx,'✏️ '+mark+' cm',X(mark),300,20,'#212529');
  const sx=X(cut?cut.pos:saw);ctx.save();ctx.translate(sx,360+(cut?40:Math.sin(t*30)*3));ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.moveTo(-6,-150);ctx.lineTo(6,-150);ctx.lineTo(4,60);ctx.lineTo(-4,60);ctx.fill();ctx.fillStyle='#bc4749';K.rr(ctx,-24,-210,48,70,14);ctx.fill();ctx.restore();
  if(cut){K.text(ctx,cut.err<=1?'¡Corte perfecto!':cut.err<=4?'A '+cut.err.toFixed(1)+' cm':'¡Tabla estropeada! ('+cut.err.toFixed(1)+' cm)',300,600,26,cut.err<=4?'#2a9d8f':'#e63946');}
  K.text(ctx,score+' pts · tabla '+round+' · '+'❤'.repeat(lives),300,60,26,'#3d2314');K.text(ctx,'Toca para cortar cuando la sierra esté en la marca',300,800,18,'#3d2314');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🪚',title:'Corta la Tabla',text:'La sierra se mueve por la regla de la tabla. Toca justo cuando esté encima de la marca de lápiz. A 1 cm o menos es un corte perfecto; a más de 4 cm estropeas la tabla y pierdes una vida. Cada tabla va más rápido.',onPlay:reset,hint:'Toca en la marca'});
window.__g={get state(){return state;},get saw(){return saw;},get mark(){return mark;},stop};
})();
