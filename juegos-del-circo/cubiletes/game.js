// Cubiletes — sigue la bolita mientras los vasos se mezclan. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,n,pos,ball,phase,swaps,cur,lift,lvl,lives,pick,score;
function reset(){lvl=1;lives=3;score=0;newRound();state='play';}
function newRound(){n=lvl<4?3:lvl<7?4:5;pos=[...Array(n).keys()];ball=K.ri(0,n-1);phase='show';lift=1;t=0;swaps=[];const k=4+lvl*2;for(let i=0;i<k;i++){let a=K.ri(0,n-1),b=K.ri(0,n-2);if(b>=a)b++;swaps.push([a,b]);}cur=null;pick=null;}
const X=i=>300+(i-(n-1)/2)*(500/n),Y=470;
function cupAt(slot){return pos.indexOf(slot);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||phase!=='pick')return;const p=K.pos(e);for(let c=0;c<n;c++){if(Math.abs(p.x-X(pos[c]))<60&&p.y>Y-140&&p.y<Y+20){pick=c;phase='reveal';lift=0;const ok=c===ball;if(ok){score+=lvl*10;K.sfx('win');K.burst(X(pos[c]),Y,30,['#ffe066','#ff7a6b'],220,.8,5);}else{lives--;K.sfx('lose');}
  setTimeout(()=>{if(lives<=0){state='over';const r=K.best('cubiletes',score);K.menu({big:'🥤',title:'Nivel '+lvl+' · '+score+' pts',text:(r.record?'¡Récord!':'Récord: '+r.best)+' Sigue la bolita con la vista, sin parpadear.',btn:'↻ Otra vez',onPlay:reset});}else{if(ok)lvl++;newRound();}},1600);return;}}});
function update(dt){if(phase==='show'){if(t>0.4)lift=Math.max(0,1-(t-1.2)*3);if(t>1.6){phase='mix';lift=0;}}
  else if(phase==='mix'){const sp=1.6+lvl*0.35;if(!cur){const s=swaps.shift();if(!s){phase='pick';return;}cur={a:cupAt(s[0]),b:cupAt(s[1]),sa:s[0],sb:s[1],u:0};K.noise(0.08,0.03,500);}cur.u+=dt*sp*2;if(cur.u>=1){pos[cur.a]=cur.sb;pos[cur.b]=cur.sa;cur=null;}}
  else if(phase==='reveal')lift=Math.min(1,lift+dt*4);}
function cup(x,y,up,c){ctx.fillStyle='rgba(120,70,50,.18)';ctx.beginPath();ctx.ellipse(x+4,Y+12,58,12,0,0,7);ctx.fill();const yy=y-up*110;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-55,yy);ctx.lineTo(x-38,yy-120);ctx.lineTo(x+38,yy-120);ctx.lineTo(x+55,yy);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(x-30,yy-110,10,100);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(x-55,yy-10,110,10);}
function draw(){K.base();ctx.fillStyle='#fdf0e6';ctx.fillRect(0,0,600,860);ctx.fillStyle='#2a9d8f';K.rr(ctx,20,360,560,170,30);ctx.fill();ctx.fillStyle='#ffd9cf';ctx.fillRect(0,530,600,330);if(!pos){return;}
  K.text(ctx,'Nivel '+lvl+' · '+'❤️'.repeat(lives)+' · '+score+' pts',300,60,24,'#3d2c2e');K.text(ctx,{show:'Mira dónde está la bolita…',mix:'¡No la pierdas de vista!',pick:'¿Dónde está? Toca un vaso',reveal:pick===ball?'¡Bien visto!':'¡Era otro!'}[phase],300,140,28,'#ff7a6b');
  const bx=X(pos[ball]);if(phase!=='mix'){ctx.fillStyle='#ffbe0b';ctx.beginPath();ctx.arc(bx,Y-18,18,0,7);ctx.fill();}
  for(let c=0;c<n;c++){let x=X(pos[c]),y=Y;if(cur&&(c===cur.a||c===cur.b)){const from=X(pos[c]),to=X(c===cur.a?cur.sb:cur.sa);const u=(1-Math.cos(Math.min(1,cur.u)*Math.PI))/2;x=from+(to-from)*u;y=Y+(c===cur.a?-1:1)*Math.sin(u*Math.PI)*40;}
    const up=phase==='show'?lift:phase==='reveal'&&(c===pick||c===ball)?lift:0;cup(x,y,up,['#ff7a6b','#c77dff','#4cc9f0','#ffbe0b','#8ac926'][c]);}
  K.text(ctx,'Cada nivel, más mezclas y más rápido',300,720,18,'#8a7072');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();K.drawParts(ctx);});
K.menu({big:'🥤',title:'Cubiletes',text:'Una bolita se esconde bajo un vaso y los vasos se mezclan. Síguela con la vista y toca el vaso correcto. Cada nivel mezcla más rápido y, más adelante, con más vasos.',onPlay:reset,hint:'Toca el vaso'});
window.__g={get state(){return state;},get ball(){return ball;},get phase(){return phase;},get pos(){return pos;}};
})();
