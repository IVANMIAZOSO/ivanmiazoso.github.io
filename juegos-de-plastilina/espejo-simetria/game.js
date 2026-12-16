// Espejo Simétrico — completa la mitad derecha del dibujo para que sea simétrica. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const N=8,S=62,X0=52,Y0=190,COL=['#ff5d8f','#4cc9f0','#ffd23f'];
let state='menu',t=0,L,Rr,score,time,cur;
function q(){L=[];Rr=[];const dens=.3+Math.min(.25,score*.02);for(let y=0;y<N;y++)for(let x=0;x<N/2;x++){L.push(Math.random()<dens?K.ri(1,score>4?3:1):0);Rr.push(0);}cur=L.find(v=>v)||1;}
function reset(){score=0;time=60;q();state='play';}
const need=(x,y)=>L[y*(N/2)+(N/2-1-x)];
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y>720&&p.y<790&&score>4){const i=Math.floor((p.x-150)/100);if(i>=0&&i<3){cur=i+1;return;}}const x=Math.floor((p.x-X0)/S)-N/2,y=Math.floor((p.y-Y0)/S);if(x<0||x>=N/2||y<0||y>=N)return;const k=y*(N/2)+x;Rr[k]=Rr[k]===cur?0:cur;K.tone(400+x*40,.04,'triangle',.07);
  let ok=true;for(let yy=0;yy<N;yy++)for(let xx=0;xx<N/2;xx++)if(Rr[yy*(N/2)+xx]!==need(xx,yy))ok=false;if(ok){score++;time+=5;K.sfx('win');K.burst(300,440,30,COL,220,.7,6);setTimeout(q,700);}});
function update(dt){time-=dt;if(time<=0){state='over';const r=K.best('espejo-simetria',score);setTimeout(()=>K.menu({big:'🦋',title:score+' dibujos',text:'Lo que hay a la izquierda tiene que verse reflejado a la derecha, como en un espejo. A partir del quinto dibujo hay colores. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}}
function blob(x,y,c){ctx.fillStyle=c;K.rr(ctx,x+4,y+4,S-8,S-8,18);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.arc(x+18,y+18,7,0,7);ctx.fill();}
function draw(){K.base();ctx.fillStyle='#fdf0d5';ctx.fillRect(0,0,600,860);if(!L)return;K.text(ctx,'Completa el reflejo',300,60,32,'#3a2e39');K.text(ctx,'✔ '+score+' · ⏱ '+Math.ceil(time),300,110,22,'#6c5f6b');
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const px=X0+x*S,py=Y0+y*S;ctx.fillStyle=(x+y)%2?'#f4e4c1':'#efd9a8';ctx.fillRect(px,py,S,S);const v=x<N/2?L[y*(N/2)+x]:Rr[y*(N/2)+x-N/2];if(v)blob(px,py,COL[v-1]);}
  ctx.strokeStyle='#4cc9f0';ctx.lineWidth=6;ctx.setLineDash([12,8]);ctx.beginPath();ctx.moveTo(300,Y0-10);ctx.lineTo(300,Y0+N*S+10);ctx.stroke();ctx.setLineDash([]);
  if(score>4)COL.forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(200+i*100,755,cur===i+1?32:24,0,7);ctx.fill();});K.text(ctx,'Toca las casillas de la derecha',300,830,18,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🦋',title:'Espejo Simétrico',text:'La línea azul es un espejo. Toca las casillas de la mitad derecha para que sea el reflejo exacto de la izquierda. Cada dibujo completo suma 5 segundos. Más adelante aparecen colores.',onPlay:reset,hint:'Toca la mitad derecha'});
window.__g={get state(){return state;},get L(){return L;}};
})();
