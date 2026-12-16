// Carrera de Sacos — alterna izquierda y derecha para saltar dentro del saco. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
const GOAL=100;let state='menu',t=0,R,last,phase,cnt,time,fallT;
function reset(){R=[0,1,2].map(i=>({x:0,v:0,hop:0,me:i===0,c:['#ff7a6b','#2ec4b6','#ffbe0b'][i],y:250+i*100,rate:K.rnd(5.2,6.2)+i*0.15,tm:0,fin:0}));last='';phase='count';cnt=3;time=0;fallT=0;state='play';}
function step(side){if(state!=='play'||!K.playing||phase!=='race')return;const me=R[0];if(fallT>0)return;if(side===last){fallT=0.8;me.v=0;K.sfx('bad');K.shake(6,.3);return;}last=side;me.v=Math.min(me.v+2.2,9);me.hop=1;K.tone(side==='L'?420:500,0.05,'triangle',0.08);}
cv.addEventListener('pointerdown',e=>{e.preventDefault();step(K.pos(e).x<480?'L':'R');});K.on('ArrowLeft',()=>step('L'));K.on('ArrowRight',()=>step('R'));K.on('KeyA',()=>step('L'));K.on('KeyD',()=>step('R'));
function update(dt){if(phase==='count'){const p=Math.ceil(cnt);cnt-=dt;if(Math.ceil(cnt)!==p)K.tone(cnt<=0?880:440,0.15,'square',0.1);if(cnt<=0)phase='race';return;}if(phase!=='race')return;time+=dt;fallT=Math.max(0,fallT-dt);
  R.forEach(r=>{if(!r.me){r.tm-=dt;if(r.tm<=0){r.tm=1/r.rate*K.rnd(0.85,1.15);r.v=Math.min(r.v+2.2,9);r.hop=1;}}r.v*=1-2.2*dt;r.x+=r.v*dt;r.hop=Math.max(0,r.hop-dt*4);if(r.x>=GOAL&&!r.fin)r.fin=time;});
  if(R[0].fin){phase='end';const pos=1+R.filter(r=>!r.me&&r.fin&&r.fin<R[0].fin).length;K.sfx(pos===1?'win':'coin');const b=K.best('sacos',Math.round(R[0].fin*10),true);setTimeout(()=>{state='over';K.menu({big:'🥔',title:pos+'º puesto',text:'Tiempo: '+R[0].fin.toFixed(1)+' s. '+(b.record?'¡Tu mejor marca!':'Mejor marca: '+(b.best/10).toFixed(1)+' s'),btn:'↻ Otra carrera',onPlay:reset});},1100);}}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#cfe8ff';ctx.fillRect(-20,-20,1000,200);ctx.fillStyle='#b8e0a0';ctx.fillRect(-20,180,1000,400);if(!R)return;
  for(let i=0;i<12;i++){ctx.fillStyle=['#ff7a6b','#ffe066','#2ec4b6'][i%3];ctx.beginPath();ctx.moveTo(i*85,60);ctx.lineTo(i*85+85,60);ctx.lineTo(i*85+42,100);ctx.fill();}ctx.strokeStyle='#5b4547';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,60);ctx.lineTo(960,60);ctx.stroke();
  const sx=x=>80+x/GOAL*780;ctx.fillStyle='#fff';ctx.fillRect(sx(GOAL),200,10,320);ctx.fillRect(sx(0),200,4,320);
  R.forEach(r=>{ctx.strokeStyle='rgba(255,255,255,.6)';ctx.setLineDash([10,10]);ctx.beginPath();ctx.moveTo(0,r.y+40);ctx.lineTo(960,r.y+40);ctx.stroke();ctx.setLineDash([]);const x=sx(r.x),y=r.y-Math.sin(r.hop*Math.PI)*30;const fallen=r.me&&fallT>0;ctx.save();ctx.translate(x,y+30);if(fallen)ctx.rotate(1.3);
    ctx.fillStyle='#ddb892';K.rr(ctx,-22,-40,44,60,12);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=r.c;ctx.fillRect(-16,-62,32,24);ctx.fillStyle='#ffe0c2';ctx.beginPath();ctx.arc(0,-74,13,0,7);ctx.fill();ctx.restore();if(r.me)K.text(ctx,'TÚ',x,y-70,16,'#3d2c2e');});
  K.text(ctx,time.toFixed(1)+' s',480,140,30,'#3d2c2e');if(phase==='count')K.text(ctx,cnt>0?Math.ceil(cnt)+'':'¡YA!',480,300,90,'#fff');if(fallT>0)K.text(ctx,'¡Alterna izquierda y derecha!',480,180,24,'#c1121f');
  ctx.fillStyle='rgba(255,255,255,.5)';K.rr(ctx,20,470,200,56,16);ctx.fill();K.rr(ctx,740,470,200,56,16);ctx.fill();K.text(ctx,'⬅ IZQ',120,498,22,'#3d2c2e');K.text(ctx,'DER ➡',840,498,22,'#3d2c2e');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw(dt);});
K.menu({big:'🥔',title:'Carrera de Sacos',text:'Toca alternando el lado izquierdo y el derecho de la pantalla (o las flechas ← →) para saltar con el saco. Si repites el mismo lado, ¡te caes! Llega primero a la meta.',onPlay:reset,hint:'Izquierda, derecha, izquierda…'});
window.__g={get state(){return state;},get R(){return R;},get phase(){return phase;},step};
})();
