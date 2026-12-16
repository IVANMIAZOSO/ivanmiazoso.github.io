// Mezcla Pinturas — combina tres botes para conseguir el color del muestrario. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const P=[{n:'Rojo',c:[230,57,70]},{n:'Amarillo',c:[255,209,102]},{n:'Azul',c:[58,134,255]},{n:'Blanco',c:[255,255,255]},{n:'Negro',c:[30,30,30]}];
let state='menu',t=0,goal,mix,score,tries,round;
const mixc=a=>{if(!a.length)return[200,190,180];const s=[0,0,0];a.forEach(i=>{for(let k=0;k<3;k++)s[k]+=P[i].c[k];});return s.map(v=>Math.round(v/a.length));};
const css=c=>'rgb('+c.join(',')+')';const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
function q(){round++;const n=K.ri(2,score<3?3:4);const g=[];for(let i=0;i<n;i++)g.push(K.ri(0,score<2?2:4));goal=mixc(g);mix=[];tries=3;}
function reset(){score=0;round=0;q();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);if(p.y>560&&p.y<680){const i=Math.floor((p.x-15)/114);if(i>=0&&i<5&&mix.length<6){mix.push(i);K.tone(300+i*60,.06,'sine',.1);K.burst(300,440,6,[css(P[i].c)],120,.4,5);}}else if(p.y>710&&p.y<790){if(p.x<300){mix=[];K.sfx('click');}else judge();}});
function judge(){if(!mix.length)return;const d=dist(mixc(mix),goal);const pts=Math.max(0,Math.round(100-d));if(d<18){score++;K.sfx('win');K.burst(300,250,30,[css(goal)],220,.7,6);msg='¡Clavado! '+pts+'%';setTimeout(q,900);}else{tries--;K.sfx('bad');msg='Parecido al '+pts+'%';mix=[];if(tries<=0){state='over';const r=K.best('mezcla-pinturas',score);setTimeout(()=>K.menu({big:'🎨',title:score+' colores',text:'Mezclas iguales partes de cada bote que tocas: dos rojos y un amarillo dan un naranja rojizo. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}}}
let msg='';
function draw(){K.base();ctx.fillStyle='#efe2cc';ctx.fillRect(0,0,600,860);for(let i=0;i<12;i++){ctx.fillStyle='rgba(127,85,57,.06)';ctx.fillRect(0,i*72,600,3);}if(!goal)return;
  K.text(ctx,'Muestrario',150,60,22,'#3d2314');K.text(ctx,'Tu bote',450,60,22,'#3d2314');ctx.fillStyle=css(goal);K.rr(ctx,50,90,200,260,20);ctx.fill();ctx.strokeStyle='#7f5539';ctx.lineWidth=6;ctx.stroke();
  const m=mixc(mix);ctx.fillStyle='#9c6644';K.rr(ctx,360,110,180,240,16);ctx.fill();ctx.fillStyle=css(m);ctx.beginPath();ctx.ellipse(450,150,80,24,0,0,7);ctx.fill();ctx.fillRect(370,150,160,180);ctx.save();ctx.translate(450,240);ctx.rotate(t*3);ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,0,40,0,4);ctx.stroke();ctx.restore();
  K.text(ctx,'Gotas: '+mix.map(i=>P[i].n[0]).join(' ')+'',450,380,18,'#3d2314');K.text(ctx,'✔ '+score+'   intentos '+'❤'.repeat(tries),300,440,24,'#5e3b1f');K.text(ctx,msg,300,490,24,'#7f5539');
  P.forEach((p,i)=>{const x=15+i*114;ctx.fillStyle='#ced4da';K.rr(ctx,x+10,580,94,90,12);ctx.fill();ctx.fillStyle=css(p.c);K.rr(ctx,x+16,570,82,40,10);ctx.fill();K.text(ctx,p.n,x+57,645,15,'#3d2314');});
  ctx.fillStyle='#b5838d';K.rr(ctx,40,715,240,70,18);ctx.fill();K.text(ctx,'🧽 Vaciar',160,750,24,'#fff');ctx.fillStyle='#2a9d8f';K.rr(ctx,320,715,240,70,18);ctx.fill();K.text(ctx,'✔ Comparar',440,750,24,'#fff');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🎨',title:'Mezcla Pinturas',text:'Consigue el color del muestrario echando gotas de los botes (hasta 6). Cada gota pesa lo mismo en la mezcla. Cuando creas que es igual, pulsa Comparar. Tienes 3 intentos fallidos.',onPlay:reset,hint:'Toca los botes'});
window.__g={get state(){return state;},get goal(){return goal;},get mix(){return mix;}};
})();
