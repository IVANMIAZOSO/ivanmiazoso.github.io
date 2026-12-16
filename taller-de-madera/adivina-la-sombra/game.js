// ¿De Quién es la Sombra? — identifica la silueta antes de que se acabe el tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const E='🐘 🦒 🐢 🐇 🦀 🐙 🦋 🐌 🐧 🦉 🐫 🦔 🐿️ 🦜 🐬 🦕 🚲 ✂️ 🔑 🎸 ☂️ 🪑 🛴 🚁 ⚓ 🍐 🍄 🌵 🏰 🎺 🔨 🧸'.split(' ');
let state='menu',t=0,ans,opts,score,lives,time,fb,fbT;
function q(){const s=new Set();ans=E[K.ri(0,E.length-1)];s.add(ans);while(s.size<4)s.add(E[K.ri(0,E.length-1)]);opts=[...s].sort(()=>Math.random()-.5);time=Math.max(3,7-score*0.15);}
function reset(){score=0;lives=3;fbT=0;q();state='play';}
function pick(i){if(fbT>0)return;const ok=opts[i]===ans;fb={i};fbT=.8;if(ok){score++;K.sfx('coin');}else{lives--;K.sfx('bad');}setTimeout(fin,800);}
function fin(){if(lives<=0){state='over';const r=K.best('sombra',score);K.menu({big:'👤',title:score+' sombras',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset});}else q();}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);opts.forEach((o,i)=>{const x=40+(i%2)*270,y=560+Math.floor(i/2)*130;if(p.x>x&&p.x<x+250&&p.y>y&&p.y<y+110)pick(i);});});
function update(dt){if(fbT>0){fbT-=dt;return;}time-=dt;if(time<=0){lives--;K.sfx('bad');fb={i:-1};fbT=.8;setTimeout(fin,800);}}
function draw(){K.base();ctx.fillStyle='#e9d5b7';ctx.fillRect(0,0,600,860);if(!opts)return;K.text(ctx,'✔ '+score+' · '+'❤️'.repeat(Math.max(0,lives)),300,40,24,'#3d2314');ctx.fillStyle='rgba(0,0,0,.12)';K.rr(ctx,100,64,400,14,7);ctx.fill();ctx.fillStyle='#e76f51';K.rr(ctx,100,64,400*Math.max(0,time)/7,14,7);ctx.fill();
  ctx.fillStyle='#fff8ec';K.rr(ctx,120,120,360,360,30);ctx.fill();ctx.fillStyle='#ffd166';ctx.beginPath();ctx.arc(140,140,40,0,7);ctx.fill();ctx.save();if(fbT<=0)ctx.filter='brightness(0)';ctx.font='220px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ans,300+Math.sin(t*2)*4,310);ctx.restore();
  opts.forEach((o,i)=>{const x=40+(i%2)*270,y=560+Math.floor(i/2)*130;let c='#fff8ec';if(fbT>0&&o===ans)c='#95d5b2';else if(fbT>0&&fb.i===i)c='#f4978e';ctx.fillStyle=c;K.rr(ctx,x,y,250,110,18);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=2;ctx.stroke();ctx.font='64px serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o,x+125,y+58);});}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'👤',title:'¿De Quién es la Sombra?',text:'En el teatrillo de sombras aparece una silueta negra: elige qué animal u objeto es antes de que se acabe el tiempo. Cada vez hay menos tiempo.',onPlay:reset,hint:'Toca la respuesta'});
window.__g={get state(){return state;},get ans(){return ans;},get opts(){return opts;},pick};
})();
