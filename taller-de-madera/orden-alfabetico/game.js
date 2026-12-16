// Abecedario de Madera — toca las palabras en orden alfabético lo más rápido posible. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const W='árbol barco casa dado erizo foca gato huevo isla jirafa kiwi limón mano nube ñandú oso pato queso rana sapo tigre uva vaca xilófono yate zorro abeja bota cebra delfín elefante fresa globo hoja iglú jarra koala lápiz mesa nido ola pera reloj sol taza uña vela yoyó zapato'.split(' ');
let state='menu',t=0,words,next,round,score,time,err;
const key=w=>w.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace('n\u0303','nzz');
function newRound(){const n=Math.min(9,4+round);const pick=[...W].sort(()=>Math.random()-.5);const ws=[];const seen=new Set();for(const w of pick){const k=key(w)[0];if(ws.length<n&&!seen.has(key(w))){seen.add(key(w));ws.push(w);}}words=ws.map((w,i)=>({w,x:80+(i%3)*170,y:260+Math.floor(i/3)*130,done:0,rot:K.rnd(-.12,.12)}));const sorted=[...ws].sort((a,b)=>key(a).localeCompare(key(b),'es'));words.forEach(o=>o.rank=sorted.indexOf(o.w));next=0;time=8+n*1.5;}
function reset(){round=1;score=0;err=0;newRound();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const o of words){if(!o.done&&Math.abs(p.x-o.x-60)<70&&Math.abs(p.y-o.y-40)<50){if(o.rank===next){o.done=1;next++;score+=10;K.tone(400+next*40,.06,'triangle',.08);K.burst(o.x+60,o.y+40,8,['#e9c46a'],140,.4,4);if(next===words.length){score+=Math.round(time)*5;round++;K.sfx('win');newRound();}}else{err++;time-=2;K.sfx('bad');}return;}}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('lose');const r=K.best('abc',score);setTimeout(()=>K.menu({big:'🔤',title:score+' puntos',text:'Llegaste a la ronda '+round+'. Fíjate en la primera letra y, si coincide, en la segunda. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#f1e3cf';ctx.fillRect(0,0,600,860);if(!words)return;K.text(ctx,'Ronda '+round+' · '+score+' pts',300,40,24,'#3d2314');ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,100,64,400,14,7);ctx.fill();ctx.fillStyle=time>4?'#2a9d8f':'#a4161a';K.rr(ctx,100,64,Math.min(400,time*25),14,7);ctx.fill();K.text(ctx,'Toca las palabras de la A a la Z',300,140,24,'#5e3b1f');
  words.forEach(o=>{ctx.save();ctx.translate(o.x+60,o.y+40);ctx.rotate(o.rot);ctx.globalAlpha=o.done?.35:1;ctx.fillStyle='rgba(94,59,31,.3)';K.rr(ctx,-62,-36,128,80,12);ctx.fill();ctx.fillStyle=['#d4a373','#e9c46a','#c08552','#ddb892'][o.w.length%4];K.rr(ctx,-65,-40,130,80,12);ctx.fill();K.text(ctx,o.w,0,2,o.w.length>7?20:26,'#3d2314');if(o.done)K.text(ctx,o.rank+1+'',48,-26,16,'#2a9d8f');ctx.restore();});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🔤',title:'Abecedario de Madera',text:'Toca las fichas de madera en orden alfabético, de la A a la Z. Cada ronda trae más palabras; si te equivocas, pierdes 2 segundos.',onPlay:reset,hint:'Toca en orden'});
window.__g={get state(){return state;},get words(){return words;},get next(){return next;}};
})();
