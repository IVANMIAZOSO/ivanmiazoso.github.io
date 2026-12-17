// Explota Burbujas — plástico de burbujas infinito, con modo contrarreloj. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const C=7,R=10,S=78,OX=27,OY=110;let B,pops=0,state='menu',t=0,time=30,mode='crono',sheets=0,drag=false,gold=null;
function sheet(){B=[];for(let y=0;y<R;y++){B.push([]);for(let x=0;x<C;x++)B[y].push({p:0,w:K.rnd(0,6),g:Math.random()<0.03});}sheets++;}
function reset(){pops=0;sheets=0;time=30;sheet();state='play';}
function pop(p){const x=Math.floor((p.x-OX-(Math.floor((p.y-OY)/S)%2?S/4:0))/S),y=Math.floor((p.y-OY)/S);if(x<0||y<0||x>=C||y>=R)return;const b=B[y][x];if(b.p)return;b.p=1;pops+=b.g?5:1;if(mode==='crono'&&b.g)time+=2;
  const f=K.rnd(180,320);K.noise(0.06,0.35,f*8,null,'bandpass');K.tone(f*2,0.05,'sine',0.12,f);const cx=OX+x*S+S/2+(y%2?S/4:0),cy=OY+y*S+S/2;K.burst(cx,cy,b.g?18:6,b.g?['#ffd23f','#fff']:['#fff','#bde7ff'],150,0.35,4);
  if(B.every(r=>r.every(q=>q.p))){K.sfx('coin');setTimeout(sheet,250);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;drag=true;pop(K.pos(e));});cv.addEventListener('pointermove',e=>{if(drag&&K.playing&&state==='play'&&e.buttons)pop(K.pos(e));});['pointerup','pointercancel'].forEach(v=>cv.addEventListener(v,()=>drag=false));
function end(){state='over';const r=K.best('burbujas30',pops);K.sfx('win');K.menu({big:'🫧',title:pops+' burbujas en 30 s',text:(r.record?'¡Récord!':'Tu récord: '+r.best)+'<br>Planchas terminadas: '+(sheets-1),btn:'↻ Otra vez',onPlay:()=>{mode='crono';reset();},extra:'<button type="button" class="play" id="zen">😌 Modo relax</button>',bind:ov=>ov.querySelector('#zen').onclick=()=>{K.audio();ov.hidden=true;K.playing=true;mode='zen';reset();}});}
function draw(){K.base();ctx.fillStyle='#ff9ec4';ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(255,255,255,.2)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!B)return;K.text(ctx,mode==='crono'?'⏱ '+Math.max(0,time).toFixed(1)+' s · '+pops:'😌 Relax · '+pops+' burbujas',300,50,34,'#fff');
  ctx.fillStyle='rgba(220,240,255,.55)';K.rr(ctx,12,OY-14,576,R*S+28,24);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const b=B[y][x],cx=OX+x*S+S/2+(y%2?S/4:0),cy=OY+y*S+S/2;if(cx>590)continue;const w=Math.sin(t*2+b.w)*1.5;
    if(!b.p){const g=ctx.createRadialGradient(cx-10,cy-12,3,cx,cy,32);g.addColorStop(0,'#fff');g.addColorStop(0.4,b.g?'#fff2a8':'#e9f7ff');g.addColorStop(1,b.g?'#ffc400':'#9fd3ff');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,32+w,0,7);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.ellipse(cx-12,cy-14,8,5,-0.6,0,7);ctx.fill();}
    else{ctx.strokeStyle='rgba(80,120,160,.45)';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<7;i++){const a=i*0.9+b.w;ctx.lineTo(cx+Math.cos(a)*(14+i%2*10),cy+Math.sin(a)*(14+i%2*10));}ctx.closePath();ctx.stroke();}}
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&mode==='crono'&&K.playing){time-=dt;if(time<=0)end();}K.stepParts(dt,200);draw();});
K.menu({big:'🫧',title:'Explota Burbujas',text:'El plástico de burbujas que nunca se acaba. En contrarreloj tienes 30 segundos para explotar todas las que puedas; las doradas valen 5 y dan 2 segundos más. En modo relax no hay reloj.',onPlay:()=>{mode='crono';reset();},extra:'<button type="button" class="play" id="zen">😌 Modo relax</button>',bind:ov=>ov.querySelector('#zen').onclick=()=>{K.audio();ov.hidden=true;K.playing=true;mode='zen';reset();},hint:'Toca o arrastra el dedo por encima'});
window.__g={get state(){return state;},get pops(){return pops;},pop,get B(){return B;}};
})();
