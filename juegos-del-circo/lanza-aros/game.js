// Lanza Aros — encesta aros en las botellas de la caseta de feria. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,bot,rings,fly,drag,score,msg,msgT;
function reset(){bot=[];for(let r=0;r<4;r++)for(let c=0;c<5-(r%2);c++)bot.push({x:120+c*90+(r%2)*45,y:220+r*70,p:4-r,col:['#2a9d8f','#e9c46a','#e76f51','#8ab17d'][r],hit:0});rings=8;score=0;fly=null;msg='';state='play';}
cv.addEventListener('pointerdown',e=>{if(state==='play'&&K.playing&&!fly&&rings>0)drag={a:K.pos(e),b:K.pos(e)};});cv.addEventListener('pointermove',e=>{if(drag)drag.b=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dy=drag.a.y-drag.b.y,dx=(drag.b.x-drag.a.x)*0.9;drag=null;if(dy<40)return;rings--;const pw=Math.min(1,dy/520);fly={tx:300+dx+K.rnd(-12,12),ty:760-pw*600+K.rnd(-12,12),u:0};K.noise(.08,.04,1800);});
function update(dt){if(msgT>0)msgT-=dt;if(fly){fly.u+=dt*1.5;if(fly.u>=1){const f=fly;fly=null;const b=bot.find(b=>!b.hit&&Math.hypot(b.x-f.tx,(b.y-f.ty)*1.3)<16);if(b){b.hit=1;score+=b.p*10;msg='¡Aro! +'+b.p*10;K.sfx('coin');K.burst(b.x,b.y,20,[b.col,'#fff'],200,.6,4);}else{msg=bot.some(b=>Math.hypot(b.x-f.tx,b.y-f.ty)<40)?'¡Rebota en el cuello!':'Al suelo';K.tone(200,.08,'triangle',.08);}msgT=1;
  if(rings<=0||bot.every(b=>b.hit))setTimeout(()=>{state='over';K.sfx('win');const r=K.best('aros',score);K.menu({big:'⭕',title:score+' puntos',text:'Las botellas del fondo valen más. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otros 8 aros',onPlay:reset});},800);}}}
function draw(){K.base();ctx.fillStyle='#ffe8d6';ctx.fillRect(0,0,600,860);for(let i=0;i<10;i++){ctx.fillStyle=i%2?'#e63946':'#fff';ctx.beginPath();ctx.moveTo(i*60,0);ctx.lineTo(i*60+60,0);ctx.lineTo(i*60+60,60);ctx.arc(i*60+30,60,30,0,Math.PI);ctx.fill();}ctx.fillStyle='#b5835a';ctx.fillRect(40,150,520,380);ctx.fillStyle='#9c6644';for(let r=0;r<4;r++)ctx.fillRect(40,230+r*70,520,10);if(!bot)return;
  bot.slice().sort((a,b)=>a.y-b.y).forEach(b=>{ctx.fillStyle=b.col;K.rr(ctx,b.x-12,b.y-30,24,40,6);ctx.fill();ctx.fillRect(b.x-5,b.y-50,10,22);ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(b.x-8,b.y-26,4,30);if(b.hit){ctx.strokeStyle='#ffd166';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(b.x,b.y-8,20,7,0,0,7);ctx.stroke();}});
  if(fly){const u=fly.u,x=300+(fly.tx-300)*u,y=760+(fly.ty-760)*u-Math.sin(u*Math.PI)*220,s=1.6-u*0.9;ctx.strokeStyle='#e63946';ctx.lineWidth=6*s;ctx.beginPath();ctx.ellipse(x,y,22*s,8*s,0,0,7);ctx.stroke();}
  for(let i=0;i<rings;i++){ctx.strokeStyle='#e63946';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(70+i*36,810,14,6,0,0,7);ctx.stroke();}K.text(ctx,score+' pts',300,600,40,'#3d2314');if(msgT>0)K.text(ctx,msg,300,650,24,'#a4161a');K.text(ctx,'Desliza hacia arriba (más largo = más al fondo)',300,720,16,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⭕',title:'Lanza Aros',text:'La caseta de feria de toda la vida: desliza hacia arriba para lanzar cada aro y encájalo en el cuello de una botella. Las del fondo valen más. Tienes 8 aros.',onPlay:reset,hint:'Desliza hacia arriba'});
window.__g={get state(){return state;},get score(){return score;},get bot(){return bot;}};
})();
