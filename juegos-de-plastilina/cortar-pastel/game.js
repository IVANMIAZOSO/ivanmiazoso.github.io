// Corta el Pastel — corta la tarta en el punto exacto para que los trozos sean iguales. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,knife,dir,parts,cuts,score,round,res,lives;
function q(){round++;parts=K.ri(2,score>3?5:3);cuts=[];knife=0;dir=1;res=null;}
function reset(){score=0;round=0;lives=3;q();state='play';}
const W=480,X0=60;
function cut(){if(state!=='play'||!K.playing||res)return;cuts.push(knife);K.noise(.06,.05,1500);if(cuts.length===parts-1){const xs=[0,...cuts.slice().sort((a,b)=>a-b),1];const sizes=xs.slice(1).map((v,i)=>v-xs[i]);const ideal=1/parts;const err=Math.max(...sizes.map(s=>Math.abs(s-ideal)))/ideal;const pts=Math.max(0,Math.round(100-err*200));res={sizes,pts};if(pts>=70){score+=pts>=90?3:1;K.sfx('win');}else{lives--;K.sfx('bad');}setTimeout(()=>{if(lives<=0){state='over';const r=K.best('cortar-pastel',score);K.menu({big:'🎂',title:score+' puntos',text:'Cada trozo debe medir lo mismo. Más del 90 % de precisión da 3 puntos; menos del 70 % cuesta una vida. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra tarta',onPlay:reset});}else q();},1300);}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();cut();});K.on('Space',cut);
function update(dt){if(!res){knife+=dir*dt*(.45+round*.03);if(knife>1){knife=1;dir=-1;}if(knife<0){knife=0;dir=1;}}}
function draw(){K.base();ctx.fillStyle='#ffe5ec';ctx.fillRect(0,0,600,860);if(!parts)return;K.text(ctx,'Corta en '+parts+' trozos iguales',300,90,32,'#3a2e39');K.text(ctx,score+' pts · tarta '+round+' · '+'❤'.repeat(lives),300,140,22,'#6c5f6b');
  ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(300,560,280,40,0,0,7);ctx.fill();ctx.fillStyle='#c68b59';K.rr(ctx,X0,380,W,170,20);ctx.fill();ctx.fillStyle='#ffafcc';K.rr(ctx,X0,370,W,40,20);ctx.fill();for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(X0+30+i*60,410,14,0,Math.PI);ctx.fill();}ctx.fillStyle='#fff3b0';ctx.fillRect(X0,460,W,14);for(let i=0;i<6;i++)K.text(ctx,'🍓',X0+40+i*80,360,28,'#000');
  cuts.forEach(c=>{ctx.strokeStyle='#3a2e39';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(X0+c*W,340);ctx.lineTo(X0+c*W,560);ctx.stroke();});
  if(res){let x=0;res.sizes.forEach(s=>{K.text(ctx,Math.round(s*100)+'%',X0+(x+s/2)*W,620,20,'#3a2e39');x+=s;});K.text(ctx,'Precisión: '+res.pts+'%',300,690,34,res.pts>=70?'#2a9d8f':'#ef233c');}
  else{const kx=X0+knife*W;ctx.fillStyle='#adb5bd';ctx.beginPath();ctx.moveTo(kx-3,320);ctx.lineTo(kx+10,320);ctx.lineTo(kx,240);ctx.fill();ctx.fillStyle='#6d597a';K.rr(ctx,kx-8,200,16,50,6);ctx.fill();ctx.strokeStyle='rgba(58,46,57,.3)';ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(kx,320);ctx.lineTo(kx,560);ctx.stroke();ctx.setLineDash([]);}
  K.text(ctx,'Toca para cortar',300,800,20,'#3a2e39');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🎂',title:'Corta el Pastel',text:'El cuchillo va y viene por encima de la tarta. Toca para cortar: tienes que dejar todos los trozos del mismo tamaño. Sin reglas ni marcas, ¡a ojo! Con más del 90 % de precisión ganas 3 puntos.',onPlay:reset,hint:'Toca para cortar'});
window.__g={get state(){return state;},get parts(){return parts;},cut};
})();
