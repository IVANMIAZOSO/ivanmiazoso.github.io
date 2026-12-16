// Tarta de Fracciones — ¿qué fracción de la tarta está coloreada? Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,n,k,opts,score,lives,time,fb,fbT,shape;
const g=(a,b)=>b?g(b,a%b):a;
function q(){const mx=score<5?6:score<12?8:12;n=K.ri(2,mx);k=K.ri(1,n-1);shape=Math.random()<.5?'tarta':'barra';const s=new Set([k+'/'+n]);while(s.size<4){const nn=K.ri(2,mx),kk=K.ri(1,nn-1);if(kk*n!==k*nn)s.add(kk+'/'+nn);}opts=[...s].sort(()=>Math.random()-.5);time=9;}
function reset(){score=0;lives=3;fbT=0;q();state='play';}
function pick(i){if(fbT>0)return;const[a,b]=opts[i].split('/').map(Number);const ok=a*n===k*b;fb={i,ok};fbT=.8;if(ok){score++;K.sfx('coin');}else{lives--;K.sfx('bad');}setTimeout(fin,800);}
function fin(){if(lives<=0){state='over';const r=K.best('fracciones',score);K.menu({big:'🥧',title:score+' aciertos',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset});}else q();}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);opts.forEach((o,i)=>{const x=40+(i%2)*270,y=620+Math.floor(i/2)*100;if(p.x>x&&p.x<x+250&&p.y>y&&p.y<y+84)pick(i);});});
function update(dt){if(fbT>0){fbT-=dt;return;}time-=dt;if(time<=0){lives--;K.sfx('bad');fbT=.8;fb={i:-1};setTimeout(fin,800);}}
function draw(){K.base();ctx.fillStyle='#f6e7d2';ctx.fillRect(0,0,600,860);if(!opts)return;K.text(ctx,'✔ '+score+' · '+'❤️'.repeat(Math.max(0,lives)),300,40,24,'#3d2314');ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,100,64,400,14,7);ctx.fill();ctx.fillStyle='#2a9d8f';K.rr(ctx,100,64,400*Math.max(0,time)/9,14,7);ctx.fill();K.text(ctx,'¿Qué parte está coloreada?',300,120,26,'#5e3b1f');
  if(shape==='tarta'){const cx=300,cy=350,R=180;ctx.fillStyle='#9c6644';ctx.beginPath();ctx.arc(cx,cy+12,R,0,7);ctx.fill();for(let i=0;i<n;i++){const a0=-Math.PI/2+i/n*Math.PI*2,a1=a0+Math.PI*2/n;ctx.fillStyle=i<k?'#e76f51':'#fff3e0';ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=3;ctx.stroke();}}
  else{const w=480/n;for(let i=0;i<n;i++){ctx.fillStyle=i<k?'#2a9d8f':'#fff3e0';ctx.fillRect(60+i*w,280,w,140);ctx.strokeStyle='#7f5539';ctx.lineWidth=3;ctx.strokeRect(60+i*w,280,w,140);}}
  opts.forEach((o,i)=>{const x=40+(i%2)*270,y=620+Math.floor(i/2)*100;const[a,b]=o.split('/').map(Number);let c='#fff8ec';if(fbT>0&&a*n===k*b)c='#95d5b2';else if(fbT>0&&fb.i===i)c='#f4978e';ctx.fillStyle=c;K.rr(ctx,x,y,250,84,16);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=2;ctx.stroke();K.text(ctx,o,x+125,y+44,40,'#3d2314');});}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🥧',title:'Tarta de Fracciones',text:'Mira la tarta o la barra y elige la fracción que está coloreada. ¡Ojo! Las fracciones equivalentes también valen (2/4 es lo mismo que 1/2).',onPlay:reset,hint:'Toca la respuesta'});
window.__g={get state(){return state;},get n(){return n;},get k(){return k;},get opts(){return opts;},pick};
})();
