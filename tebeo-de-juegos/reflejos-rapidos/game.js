// Reflejos Rápidos — test de tiempo de reacción en 5 rondas. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let ph='idle',wait=0,t0=0,res=[],state='menu',t=0,msg='',last=0,rings=[];
function reset(){res=[];state='play';arm();}
function arm(){ph='wait';wait=K.rnd(1.5,4.5);msg='Espera al verde…';}
function tap(){if(state!=='play')return;if(ph==='wait'){ph='early';msg='¡Demasiado pronto!';K.sfx('hit');K.shake(12,0.4);setTimeout(()=>{if(state==='play')arm();},1100);return;}
  if(ph==='go'){last=Math.round(performance.now()-t0);res.push(last);ph='show';K.tone(880,0.08,'square',0.1);rings.push({r:0});
    if(res.length>=5){const avg=Math.round(res.reduce((a,b)=>a+b,0)/5);state='over';const r=K.best('reflejos',avg,true);K.sfx('win');
      setTimeout(()=>K.menu({big:'⚡',title:'Tu media: '+avg+' ms',text:'Rondas: '+res.join(' · ')+' ms<br>'+(r.record?'¡Nuevo récord personal!':'Tu mejor media: '+r.best+' ms')+'<br>'+(avg<220?'¡Reflejos de felino!':avg<300?'Muy buenos reflejos.':avg<400?'Reflejos normales: ¡a entrenar!':'¿Estabas mirando el móvil? 😄'),btn:'↻ Repetir test',onPlay:reset}),900);}
    else setTimeout(()=>{if(state==='play')arm();},1100);}}
cv.addEventListener('pointerdown',e=>{if(K.playing){e.preventDefault();tap();}});K.on('Space',()=>{if(K.playing)tap();});
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const col=ph==='go'?'#22c55e':ph==='wait'?'#ff3d6e':ph==='early'?'#ff9a2e':'#4a6bff';ctx.fillStyle=col;ctx.fillRect(-20,-20,640,900);
  ctx.fillStyle='rgba(255,255,255,.15)';for(let y=0;y<860;y+=22)for(let x=(y/22)%2*11;x<600;x+=22){ctx.beginPath();ctx.arc(x,y,4+(ph==='go'?Math.sin(t*20+x)*2:0),0,7);ctx.fill();}
  rings.forEach(r=>{ctx.strokeStyle='rgba(255,255,255,'+Math.max(0,1-r.r/400)+')';ctx.lineWidth=10;ctx.beginPath();ctx.arc(300,400,r.r,0,7);ctx.stroke();});
  const big=ph==='go'?'¡YA!':ph==='wait'?'…':ph==='early'?'¡Ups!':last+' ms';
  ctx.save();ctx.translate(300,380);ctx.rotate(-0.05);ctx.fillStyle='#fff';ctx.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?150:190;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r*0.75);}ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=6;ctx.stroke();ctx.restore();
  K.text(ctx,big,300,380,ph==='show'?70:90,ph==='go'?'#22c55e':'#111');K.text(ctx,msg&&ph!=='show'?(ph==='go'?'¡Toca ya!':msg):'¡Bien! Siguiente…',300,580,30,'#fff');
  for(let i=0;i<5;i++){const x=100+i*100;ctx.fillStyle=res[i]?'#fff':'rgba(255,255,255,.3)';K.rr(ctx,x-44,680,88,70,14);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,res[i]?res[i]+'':(i+1)+'',x,715,res[i]?24:28,'#111');}
  K.text(ctx,'Ronda '+Math.min(5,res.length+1)+' de 5',300,80,30,'#fff');const b=K.load('best-reflejos',null);if(b)K.text(ctx,'Tu mejor media: '+b+' ms',300,800,20,'#fff');ctx.restore();}
K.loop(dt=>{t+=dt;rings.forEach(r=>r.r+=dt*900);rings=rings.filter(r=>r.r<500);if(state==='play'&&ph==='wait'&&K.playing){wait-=dt;if(wait<=0){ph='go';t0=performance.now();K.tone(660,0.1,'square',0.12);}}draw(dt);});
K.menu({big:'⚡',title:'Reflejos Rápidos',text:'Cuando la pantalla se ponga verde, toca lo más rápido que puedas. Son 5 rondas y al final verás tu media en milisegundos. Si tocas antes de tiempo, la ronda se repite.',onPlay:reset,hint:'Toca la pantalla o pulsa Espacio'});
window.__g={get state(){return state;},get ph(){return ph;},get res(){return res;},tap};
})();
