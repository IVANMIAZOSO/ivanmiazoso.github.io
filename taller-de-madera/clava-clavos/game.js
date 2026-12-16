// Clava Clavos — golpea con el martillo en el momento justo para hundir cada clavo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,nails,cur,ph,score,lives,swing,bent,lvl;
function newBoard(){nails=[];for(let i=0;i<5;i++)nails.push({x:90+i*105,d:0,bent:0});cur=0;ph=0;}
function reset(){score=0;lives=3;lvl=1;newBoard();state='play';}
function hit(){if(state!=='play'||!K.playing||swing>0)return;swing=0.18;const v=Math.abs(Math.sin(ph));const n=nails[cur];if(v>0.9){n.d+=0.5;score+=v>0.97?15:10;K.tone(220,.07,'square',.18);K.burst(n.x,520,8,['#ffd166','#fff'],160,.3,3);}else if(v>0.6){n.d+=0.25;score+=3;K.tone(180,.07,'square',.12);}else{n.bent=1;lives--;K.sfx('bad');K.shake(6,.3);}
  if(n.bent||n.d>=1){if(n.d>=1)n.d=1;cur++;if(cur>=nails.length){lvl++;K.sfx('win');setTimeout(newBoard,500);}}if(lives<=0){state='over';const r=K.best('clavos',score);setTimeout(()=>K.menu({big:'🔨',title:score+' puntos',text:'Tablas completadas: '+(lvl-1)+'. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra tabla',onPlay:reset}),700);}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();hit();});K.on('Space',hit);
function update(dt){ph+=dt*(2.4+lvl*0.5);swing=Math.max(0,(swing||0)-dt);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#f1e3cf';ctx.fillRect(-20,-20,640,900);if(!nails)return;ctx.fillStyle='#b5835a';ctx.fillRect(30,520,540,120);for(let i=0;i<8;i++){ctx.strokeStyle='rgba(94,59,31,.3)';ctx.beginPath();ctx.moveTo(30,530+i*14);ctx.bezierCurveTo(200,540+i*14,400,520+i*14,570,532+i*14);ctx.stroke();}
  nails.forEach((n,i)=>{const h=90*(1-n.d);ctx.save();ctx.translate(n.x,520);if(n.bent)ctx.rotate(0.9);ctx.fillStyle='#adb5bd';ctx.fillRect(-4,-h,8,h);ctx.fillStyle='#6c757d';ctx.fillRect(-14,-h-6,28,8);ctx.restore();if(n.d>=1)K.text(ctx,'✔',n.x,490,22,'#2a9d8f');if(i===cur)K.text(ctx,'▼',n.x,380,24,'#a4161a');});
  const v=Math.abs(Math.sin(ph||0));ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,100,240,400,30,15);ctx.fill();ctx.fillStyle='#95d5b2';ctx.fillRect(100+400*0.9,240,40,30);ctx.fillStyle='#ffd166';ctx.fillRect(100+400*0.6,240,160*0.75,30);ctx.fillStyle='#95d5b2';ctx.fillRect(100+400*0.9,240,40,30);ctx.fillStyle='#3d2314';ctx.fillRect(100+v*396,232,6,46);
  const n=nails[Math.min(cur,4)];const hy=swing>0?400:300;ctx.save();ctx.translate(n.x+60,hy);ctx.rotate(swing>0?0.3:-0.4);ctx.fillStyle='#7f5539';ctx.fillRect(-6,0,12,120);ctx.fillStyle='#495057';K.rr(ctx,-60,-20,90,40,8);ctx.fill();ctx.restore();
  K.text(ctx,score+' pts · '+'❤️'.repeat(Math.max(0,lives))+' · tabla '+lvl,300,60,26,'#3d2314');K.text(ctx,'Golpea cuando la marca esté en la zona verde',300,200,18,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🔨',title:'Clava Clavos',text:'Toca (o pulsa Espacio) cuando la marca de la barra pase por la zona verde para hundir el clavo de un golpe. En la amarilla entra menos; fuera de ella el clavo se dobla y pierdes una vida.',onPlay:reset,hint:'Toca en el momento justo'});
window.__g={get state(){return state;},get score(){return score;},get nails(){return nails;},hit};
})();
