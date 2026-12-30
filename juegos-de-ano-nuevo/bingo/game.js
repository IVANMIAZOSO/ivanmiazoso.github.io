// Bingo de 90 bolas — cartón español contra tres jugadores de la máquina. Solo puntos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,640,880);
let cards,balls,called,cur,state='menu',t=0,bt=0,mine,lineDone,msg='',speed=K.load('bingo-v',3),pts=K.load('bingo-p',0),flash=0,BTN=[];
function makeCard(){let rows;do{rows=[0,1,2].map(()=>{const c=[0,1,2,3,4,5,6,7,8];for(let i=8;i>0;i--){const j=K.ri(0,i);[c[i],c[j]]=[c[j],c[i]];}return c.slice(0,5);});}while(new Set(rows.flat()).size<9);
  const g=[[],[],[]];for(let c=0;c<9;c++){const rs=[0,1,2].filter(r=>rows[r].includes(c));const lo=c===0?1:c*10,hi=c===8?90:c*10+9;const pool=[];for(let n=lo;n<=hi;n++)pool.push(n);for(let i=pool.length-1;i>0;i--){const j=K.ri(0,i);[pool[i],pool[j]]=[pool[j],pool[i]];}
    const ns=pool.slice(0,rs.length).sort((a,b)=>a-b);for(let r=0;r<3;r++)g[r][c]=null;rs.forEach((r,i)=>g[r][c]=ns[i]);}return g;}
function reset(){cards=[0,1,2,3].map(makeCard);balls=[];for(let n=1;n<=90;n++)balls.push(n);for(let i=89;i>0;i--){const j=K.ri(0,i);[balls[i],balls[j]]=[balls[j],balls[i]];}
  called=new Set();cur=null;mine=new Set();lineDone=false;state='play';bt=1.5;msg='¡Marca tus números!';}
const lineOf=(g,set,r)=>g[r].every(v=>v==null||set.has(v));
const full=(g,set)=>[0,1,2].every(r=>lineOf(g,set,r));
function call(){if(!balls.length){end(-1);return;}cur=balls.pop();called.add(cur);K.tone(500+cur*5,0.15,'sine',0.12);K.tone(700+cur*5,0.15,'sine',0.08,null,(K.audio()?K.audio().currentTime:0)+0.12);
  for(let p=1;p<4;p++){if(!lineDone&&[0,1,2].some(r=>lineOf(cards[p],called,r))&&Math.random()<0.6){lineDone=true;msg='¡Línea del jugador '+p+'!';K.sfx('hit');}if(full(cards[p],called)&&Math.random()<0.7){end(p);return;}}}
function claim(kind){if(state!=='play')return;if(kind==='linea'){if(lineDone){msg='La línea ya se ha cantado';return;}if([0,1,2].some(r=>lineOf(cards[0],mine,r)&&cards[0][r].every(v=>v==null||called.has(v)))){lineDone=true;pts+=10;K.save('bingo-p',pts);msg='¡LÍNEA! +10 puntos';K.sfx('coin');K.burst(320,560,30,['#ffd23f','#ff5a5f'],260,0.7,7);}else{msg='Aún no tienes línea marcada';K.tone(150,0.15,'square',0.06);}}
  else{if(full(cards[0],mine)&&cards[0].flat().every(v=>v==null||called.has(v)))end(0);else{msg='Aún no tienes bingo';K.tone(150,0.15,'square',0.06);}}}
function end(w){state='over';if(w===0){pts+=50;K.save('bingo-p',pts);}K.sfx(w===0?'win':'lose');setTimeout(()=>K.menu({big:w===0?'🎉':'🎱',title:w===0?'¡BINGO!':w<0?'Se acabaron las bolas':'Bingo del jugador '+w,text:'Bolas cantadas: '+called.size+'<br>Puntos acumulados: '+pts+' (solo para presumir, sin dinero)',btn:'↻ Otro cartón',onPlay:reset,extra:vb(),bind:bd}),700);}
const CX=26,CY=520,CW=65,CH=74;
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);for(const b of BTN)if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){b.fn();return;}
  const c=Math.floor((p.x-CX)/CW),r=Math.floor((p.y-CY)/CH);if(c<0||c>8||r<0||r>2)return;const v=cards[0][r][c];if(v==null)return;if(called.has(v)){if(mine.has(v))mine.delete(v);else{mine.add(v);K.sfx('pop');}}else{K.tone(150,0.08,'square',0.05);flash=0.3;}});
K.on('KeyL',()=>claim('linea'));K.on('KeyB',()=>claim('bingo'));
function ball(x,y,r,n){const g=ctx.createRadialGradient(x-r*0.3,y-r*0.3,r*0.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(1,n%2?'#ff5a5f':'#2b59c3');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r*0.6,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font='bold '+r*0.7+'px Bangers,"Lilita One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,x,y+2);}
function draw(){K.base();ctx.fillStyle='#00b3ff';ctx.fillRect(0,0,640,880);ctx.fillStyle='rgba(255,255,255,.15)';for(let y=0;y<880;y+=18)for(let x=(y/18)%2*9;x<640;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  K.text(ctx,'BINGO',320,45,52,'#ffd23f');if(!cards)return;
  if(cur){const s=1+Math.max(0,bt-(6-speed))*0;ball(170,170,90*s,cur);}K.text(ctx,'Bolas: '+called.size+'/90',170,290,22,'#fff');
  const lst=[...called].slice(-6,-1).reverse();lst.forEach((n,i)=>ball(330+i*0+((i%3)*90),120+Math.floor(i/3)*90,36,n));K.text(ctx,'Anteriores',450,70,20,'#fff');
  ctx.fillStyle='#fff';K.rr(ctx,20,320,600,50,16);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();K.text(ctx,msg,320,345,22,'#ff5a5f');
  for(let p=1;p<4;p++){const n=cards[p].flat().filter(v=>v!=null&&called.has(v)).length;ctx.fillStyle='#fff';K.rr(ctx,20+(p-1)*205,385,190,60,14);ctx.fill();ctx.stroke();K.text(ctx,'Jugador '+p,115+(p-1)*205,403,18,'#111');ctx.fillStyle='#ddd';K.rr(ctx,35+(p-1)*205,420,160,12,6);ctx.fill();ctx.fillStyle='#3dff8b';K.rr(ctx,35+(p-1)*205,420,160*n/15,12,6);ctx.fill();}
  ctx.fillStyle=flash>0?'#ffb3b3':'#ffde59';K.rr(ctx,14,CY-40,612,CH*3+52,18);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();K.text(ctx,'TU CARTÓN',320,CY-20,20,'#111');
  for(let r=0;r<3;r++)for(let c=0;c<9;c++){const v=cards[0][r][c],x=CX+c*CW,y=CY+r*CH;ctx.fillStyle=v==null?'#ff5a5f':'#fff';ctx.fillRect(x+2,y+2,CW-4,CH-4);ctx.strokeStyle='#111';ctx.lineWidth=2;ctx.strokeRect(x+2,y+2,CW-4,CH-4);
    if(v!=null){ctx.fillStyle='#111';ctx.font='bold 30px Bangers,"Lilita One",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(v,x+CW/2,y+CH/2+2);if(mine.has(v)){ctx.fillStyle='rgba(43,89,195,.55)';ctx.beginPath();ctx.arc(x+CW/2,y+CH/2,26,0,7);ctx.fill();}}}
  BTN=[{x:30,y:780,w:280,h:70,l:'¡LÍNEA!',fn:()=>claim('linea')},{x:330,y:780,w:280,h:70,l:'¡BINGO!',fn:()=>claim('bingo')}];BTN.forEach(b=>{ctx.fillStyle=b.l==='¡BINGO!'?'#ff5a5f':'#ffd23f';K.rr(ctx,b.x,b.y,b.w,b.h,18);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.stroke();K.text(ctx,b.l,b.x+b.w/2,b.y+b.h/2,32,'#fff');});
  K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(flash>0)flash-=dt;if(state==='play'&&K.playing){bt-=dt;if(bt<=0){bt=7-speed;call();}}K.stepParts(dt,300);draw();});
function vb(){return['Lento','Normal','Rápido'].map((n,i)=>'<button type="button" class="play sp" data-s="'+(i+2)+'" style="opacity:'+(speed===i+2?1:.55)+'">'+n+'</button>').join('');}
function bd(ov){ov.querySelectorAll('.sp').forEach(b=>b.onclick=()=>{speed=+b.dataset.s;K.save('bingo-v',speed);ov.querySelectorAll('.sp').forEach(x=>x.style.opacity=x===b?1:.55);});}
K.menu({big:'🎱',title:'Bingo',text:'Bingo de 90 bolas con cartón de 15 números. Marca los números que van saliendo y canta «¡Línea!» al completar una fila y «¡Bingo!» al completar el cartón, antes que los otros tres jugadores. Solo se juega por puntos, sin dinero.',onPlay:reset,extra:vb(),bind:bd,hint:'Toca tus números · L línea · B bingo'});
window.__g={get state(){return state;},get cards(){return cards;},get called(){return called;},get mine(){return mine;},claim,call};
})();
