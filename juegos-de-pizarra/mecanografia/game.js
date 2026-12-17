// Lluvia de Teclas — escribe las palabras antes de que toquen el suelo (con teclado en pantalla en el móvil). Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const W='sol mar pan luz flor gato casa nube tren lápiz papel tijera globo barco rana queso limón fresa mesa silla verde azul rojo nieve playa monte río perro abeja huevo leche miel pato lobo oso tigre cebra jirafa piano guitarra libro cuento juego plaza calle parque tarta zumo sopa arroz pera uva kiwi mango coco melón'.split(' ');
const ROWS=['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];let state='menu',t=0,words,typed,score,lives,spawn,speed,act,pops;
function reset(){words=[];typed='';score=0;lives=3;spawn=0.5;speed=40;act=null;pops=[];state='play';}
const norm=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace('N\u0303','Ñ');
function plain(w){return w.toUpperCase().replace(/Á/g,'A').replace(/É/g,'E').replace(/Í/g,'I').replace(/Ó/g,'O').replace(/Ú/g,'U');}
function key(c){if(state!=='play'||!K.playing)return;c=c.toUpperCase();if(!act){act=words.filter(w=>!w.done&&plain(w.w)[0]===c).sort((a,b)=>b.y-a.y)[0]||null;if(!act){K.tone(150,0.05,'square',0.06);return;}act.i=0;}
  if(plain(act.w)[act.i]===c){act.i++;K.tone(600+act.i*30,0.03,'triangle',0.05);if(act.i>=act.w.length){act.done=1;score+=act.w.length*10;pops.push({x:act.x,y:act.y,t:0.6,s:'+'+act.w.length*10});K.burst(act.x,act.y,12,['#ff7a6b','#ffe066'],180,.5,4);act=null;}}else{K.tone(150,0.05,'square',0.06);}}
window.addEventListener('keydown',e=>{if(e.key.length===1&&/[a-zñáéíóú]/i.test(e.key)){key(plain(e.key));e.preventDefault();}if(e.key==='Escape')act=null;});
function kb(){const L=[];ROWS.forEach((r,ri)=>{const w=56,ox=(600-r.length*w)/2;[...r].forEach((c,i)=>L.push({c,x:ox+i*w,y:660+ri*62,w:w-4,h:56}));});return L;}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);for(const b of kb())if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h){key(b.c);return;}});
function update(dt){speed=40+score/40;spawn-=dt;if(spawn<=0){spawn=Math.max(0.9,2.6-score/600);const w=W[K.ri(0,Math.min(W.length-1,12+Math.floor(score/80)))];ctx.font='bold 30px Fredoka,sans-serif';words.push({w,x:K.rnd(70,530),y:-10,i:0});}
  words.forEach(w=>{if(!w.done)w.y+=speed*dt;});const fell=words.filter(w=>!w.done&&w.y>620);fell.forEach(w=>{lives--;K.sfx('bad');if(act===w)act=null;});words=words.filter(w=>!w.done&&w.y<=620);pops.forEach(p=>{p.t-=dt;p.y-=40*dt;});pops=pops.filter(p=>p.t>0);
  if(lives<=0){state='over';K.sfx('lose');const r=K.best('teclas',score);setTimeout(()=>K.menu({big:'⌨️',title:score+' puntos',text:(r.record?'¡Récord!':'Récord: '+r.best)+' Las tildes no hace falta escribirlas.',btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#fdf0e6';ctx.fillRect(0,0,600,860);ctx.fillStyle='#c9f0e4';ctx.fillRect(0,620,600,240);if(!words)return;
  words.forEach(w=>{ctx.font='bold 30px Fredoka,sans-serif';const tw=ctx.measureText(w.w).width;ctx.fillStyle='rgba(120,70,50,.15)';K.rr(ctx,w.x-tw/2-12+3,w.y-22+5,tw+24,44,12);ctx.fill();ctx.fillStyle=w===act?'#fff3c4':'#fff';K.rr(ctx,w.x-tw/2-12,w.y-22,tw+24,44,12);ctx.fill();
    ctx.textAlign='left';ctx.textBaseline='middle';const done=w.w.slice(0,w.i),rest=w.w.slice(w.i);ctx.fillStyle='#ff7a6b';ctx.fillText(done,w.x-tw/2,w.y);ctx.fillStyle='#3d2c2e';ctx.fillText(rest,w.x-tw/2+ctx.measureText(done).width,w.y);});
  pops.forEach(p=>K.text(ctx,p.s,p.x,p.y,24,'#2ec4b6'));kb().forEach(b=>{ctx.fillStyle='#fff';K.rr(ctx,b.x,b.y,b.w,b.h,10);ctx.fill();K.text(ctx,b.c,b.x+b.w/2,b.y+b.h/2,24,'#3d2c2e');});
  K.text(ctx,score+' pts · '+'❤️'.repeat(Math.max(0,lives)),300,30,22,'#3d2c2e');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⌨️',title:'Lluvia de Teclas',text:'Caen palabras: escríbelas antes de que lleguen al césped. Empieza por la primera letra y la palabra se marca; las tildes no hacen falta. En el móvil usa el teclado de la pantalla.',onPlay:reset,hint:'Teclado o teclas en pantalla'});
window.__g={get state(){return state;},get words(){return words;},get score(){return score;},key};
})();
