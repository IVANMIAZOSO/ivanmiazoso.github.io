// ¿Cuántos Hay? — cuenta rápido las figuritas de plastilina de un tipo y elige el número. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const E=['🐞','🍄','🐟','🍓','⭐','🐤','🌸','🍪'];
let state='menu',t=0,items,ask,ans,opts,score,lives,time;
function q(){const n=Math.min(6,2+Math.floor(score/3));const kinds=E.slice().sort(()=>Math.random()-.5).slice(0,n);items=[];const tot=Math.min(28,8+score);for(let i=0;i<tot;i++){let x,y,ok,k=0;do{x=K.ri(60,540);y=K.ri(160,600);ok=items.every(o=>Math.hypot(o.x-x,o.y-y)>52);k++;}while(!ok&&k<80);items.push({x,y,e:kinds[K.ri(0,n-1)],r:K.rnd(-.3,.3)});}ask=kinds[0];ans=items.filter(o=>o.e===ask).length;const s=new Set([ans]);while(s.size<4)s.add(Math.max(0,ans+K.ri(-3,3)));opts=[...s].sort((a,b)=>a-b);time=Math.max(4,9-score*.2);}
function reset(){score=0;lives=3;q();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y<680||p.y>780)return;const i=Math.floor((p.x-20)/140);if(i<0||i>3)return;if(opts[i]===ans){score++;K.sfx('coin');K.burst(p.x,p.y,12,['#ffd23f'],160,.4,5);q();}else fail();});
function fail(){lives--;K.sfx('bad');if(lives<=0){state='over';const r=K.best('contar-objetos',score);setTimeout(()=>K.menu({big:'🔢',title:score+' aciertos',text:'Había '+ans+' '+ask+'. Cuenta por zonas para no repetir. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),400);}else q();}
function update(dt){time-=dt;if(time<=0)fail();}
function draw(){K.base();ctx.fillStyle='#e2ece9';ctx.fillRect(0,0,600,860);if(!items)return;K.text(ctx,'¿Cuántos '+ask+' hay?',300,70,38,'#3a2e39');ctx.fillStyle='#fff';K.rr(ctx,30,130,540,500,30);ctx.fill();items.forEach(o=>{ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.r);K.text(ctx,o.e,0,0,46,'#000');ctx.restore();});
  ctx.fillStyle='#ffafcc';ctx.fillRect(30,640,540*Math.max(0,time)/Math.max(4,9-score*.2),10);
  opts.forEach((v,i)=>{const x=20+i*140;ctx.fillStyle=['#ff5d8f','#4cc9f0','#ffd23f','#7bd389'][i];K.rr(ctx,x+8,690,124,84,24);ctx.fill();K.text(ctx,v+'',x+70,733,40,'#fff');});K.text(ctx,'✔ '+score+'   '+'❤'.repeat(lives),300,820,26,'#3a2e39');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🔢',title:'¿Cuántos Hay?',text:'Cuenta cuántas figuritas del tipo que se pide hay en el tablero y toca el número correcto antes de que se acabe la barra. Cada vez hay más figuras y más tipos.',onPlay:reset,hint:'Cuenta y toca'});
window.__g={get state(){return state;},get ans(){return ans;},get opts(){return opts;}};
})();
