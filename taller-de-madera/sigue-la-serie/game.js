// Sigue la Serie — descubre el número que continúa la secuencia. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,seq,ans,opts,score,lives,time,fb,fbT,rule;
function gen(){const lv=score;const T=[()=>{const a=K.ri(1,20),d=K.ri(2,9);return{s:[0,1,2,3,4].map(i=>a+i*d),r:'suma '+d}},()=>{const a=K.ri(40,90),d=K.ri(2,8);return{s:[0,1,2,3,4].map(i=>a-i*d),r:'resta '+d}},()=>{const a=K.ri(1,4),m=K.ri(2,3);return{s:[0,1,2,3,4].map(i=>a*Math.pow(m,i)),r:'multiplica por '+m}},()=>{const a=K.ri(1,5);return{s:[0,1,2,3,4].map(i=>(a+i)*(a+i)),r:'cuadrados'}},()=>{let x=K.ri(1,4),y=K.ri(1,5);const s=[x,y];while(s.length<5)s.push(s[s.length-1]+s[s.length-2]);return{s,r:'suma los dos anteriores'}},()=>{const a=K.ri(1,10),d=K.ri(1,4);const s=[a];for(let i=1;i<5;i++)s.push(s[i-1]+d*i);return{s,r:'suma 1, 2, 3… veces '+d}},()=>{const a=K.ri(2,9),b=K.ri(2,9);return{s:[a,b,a+2,b+2,a+4],r:'dos series alternas'}}];
  const i=K.ri(0,Math.min(T.length-1,1+Math.floor(lv/3)));return T[i]();}
function q(){const g=gen();seq=g.s.slice(0,4);ans=g.s[4];rule=g.r;const s=new Set([ans]);while(s.size<4)s.add(ans+K.ri(-10,10)||ans+11);opts=[...s].sort(()=>Math.random()-.5);time=15;}
function reset(){score=0;lives=3;fbT=0;q();state='play';}
function pick(i){if(fbT>0)return;const ok=opts[i]===ans;fb={i};fbT=1.4;if(ok){score++;K.sfx('coin');}else{lives--;K.sfx('bad');}setTimeout(fin,1400);}
function fin(){if(lives<=0){state='over';const r=K.best('serie',score);K.menu({big:'🔢',title:score+' series',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset});}else q();}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);opts.forEach((o,i)=>{const x=40+(i%2)*270,y=560+Math.floor(i/2)*100;if(p.x>x&&p.x<x+250&&p.y>y&&p.y<y+84)pick(i);});});
function update(dt){if(fbT>0){fbT-=dt;return;}time-=dt;if(time<=0){lives--;K.sfx('bad');fb={i:-1};fbT=1.4;setTimeout(fin,1400);}}
function draw(){K.base();ctx.fillStyle='#efe0c9';ctx.fillRect(0,0,600,860);if(!seq)return;K.text(ctx,'✔ '+score+' · '+'❤️'.repeat(Math.max(0,lives)),300,40,24,'#3d2314');ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,100,64,400,14,7);ctx.fill();ctx.fillStyle='#e76f51';K.rr(ctx,100,64,400*Math.max(0,time)/15,14,7);ctx.fill();K.text(ctx,'¿Qué número sigue?',300,150,30,'#5e3b1f');
  [...seq,'?'].forEach((v,i)=>{const x=30+i*110,y=250;ctx.fillStyle='rgba(94,59,31,.3)';K.rr(ctx,x+3,y+6,96,110,14);ctx.fill();ctx.fillStyle=i===4?'#ffd166':'#d4a373';K.rr(ctx,x,y,96,110,14);ctx.fill();K.text(ctx,(i===4&&fbT>0?ans:v)+'',x+48,y+58,String(v).length>3?28:38,'#3d2314');});
  if(fbT>0)K.text(ctx,'Regla: '+rule,300,440,22,'#a4161a');
  opts.forEach((o,i)=>{const x=40+(i%2)*270,y=560+Math.floor(i/2)*100;let c='#fff8ec';if(fbT>0&&o===ans)c='#95d5b2';else if(fbT>0&&fb.i===i)c='#f4978e';ctx.fillStyle=c;K.rr(ctx,x,y,250,84,16);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=2;ctx.stroke();K.text(ctx,o+'',x+125,y+44,38,'#3d2314');});}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🔢',title:'Sigue la Serie',text:'Mira los cuatro números de madera y descubre la regla: sumar, restar, multiplicar, cuadrados, sumar los dos anteriores… Elige el número que sigue antes de que se acabe el tiempo.',onPlay:reset,hint:'Toca la respuesta'});
window.__g={get state(){return state;},get ans(){return ans;},get opts(){return opts;},pick};
})();
