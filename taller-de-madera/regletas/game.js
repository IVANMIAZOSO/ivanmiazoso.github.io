// Regletas — rellena cada fila con regletas de colores que sumen la longitud exacta. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const COL=['','#f8f9fa','#e63946','#a2d2ff','#e5383b','#ffd166','#2a9d8f','#111','#9d4edd','#3a86ff','#f77f00'];
let state='menu',t=0,rows,cur,score,time;
function q(){const n=score<3?3:4;rows=[];for(let i=0;i<n;i++)rows.push({len:K.ri(6,10),b:[]});cur=0;}
function reset(){score=0;time=60;q();state='play';}
const used=r=>r.b.reduce((a,b)=>a+b,0);const U=50,X0=50;
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);
  if(p.y>640&&p.y<800){const c=Math.floor((p.x-25)/110),r=Math.floor((p.y-640)/80);const v=r*5+c+1;if(c>=0&&c<5&&v<=10){const row=rows[cur];if(used(row)+v<=row.len){row.b.push(v);K.tone(200+v*40,.06,'triangle',.1);if(used(row)===row.len){K.sfx('coin');cur++;if(cur>=rows.length){score++;time+=8;K.sfx('win');K.burst(300,300,30,COL.slice(2),220,.7,6);setTimeout(q,700);}}}else{K.sfx('bad');}}}
  else{rows.forEach((r,i)=>{const y=160+i*110;if(p.y>y&&p.y<y+60&&i<=cur&&r.b.length&&used(r)<r.len){r.b.pop();cur=i;K.sfx('click');}});}});
function update(dt){time-=dt;if(time<=0){state='over';K.sfx('lose');const r=K.best('regletas',score);setTimeout(()=>K.menu({big:'📏',title:score+' tablas',text:'Cada regleta mide lo que dice su número. Rellena cada fila sin pasarte. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra vez',onPlay:reset}),500);}}
function draw(){K.base();ctx.fillStyle='#e9d8bf';ctx.fillRect(0,0,600,860);if(!rows)return;K.text(ctx,'Regletas',300,50,34,'#3d2314');K.text(ctx,'✔ '+score+' · ⏱ '+Math.ceil(time),300,100,22,'#5e3b1f');
  rows.forEach((r,i)=>{const y=160+i*110;ctx.fillStyle='#7f5539';ctx.fillRect(X0-6,y-6,r.len*U+12,72);ctx.fillStyle='#d6bfa0';ctx.fillRect(X0,y,r.len*U,60);for(let k=1;k<r.len;k++){ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(X0+k*U,y,1,60);}let x=X0;r.b.forEach(v=>{ctx.fillStyle=COL[v];K.rr(ctx,x+2,y+4,v*U-4,52,6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.lineWidth=2;ctx.stroke();K.text(ctx,v+'',x+v*U/2,y+30,20,v===1||v===5||v===3?'#222':'#fff');x+=v*U;});if(i===cur){ctx.strokeStyle='#e76f51';ctx.lineWidth=4;ctx.strokeRect(X0-8,y-8,r.len*U+16,76);}K.text(ctx,used(r)+'/'+r.len,X0+r.len*U+40,y+30,16,'#3d2314');});
  for(let v=1;v<=10;v++){const c=(v-1)%5,r=Math.floor((v-1)/5),x=25+c*110,y=650+r*80;ctx.fillStyle=COL[v];K.rr(ctx,x+5,y,100,64,10);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.3)';ctx.stroke();K.text(ctx,v+'',x+55,y+32,26,v===1||v===5||v===3?'#222':'#fff');}
  K.text(ctx,'Toca una fila rellenada a medias para quitar la última',300,830,15,'#7f5539');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'📏',title:'Regletas',text:'Rellena cada fila de la tabla con regletas de colores (del 1 al 10) que sumen exactamente su largo. Si no cabe, no entra. Cada tabla completa da 8 segundos extra.',onPlay:reset,hint:'Toca las regletas'});
window.__g={get state(){return state;},get rows(){return rows;},get cur(){return cur;}};
})();
