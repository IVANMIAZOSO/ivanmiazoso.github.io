// Patos de Feria — caseta de tiro: acierta a los patos que pasan, no a los cerditos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,ducks,score,ammo,time,sp,aim;
function reset(){ducks=[];score=0;ammo=12;time=45;sp=0;aim={x:300,y:400};state='play';}
cv.addEventListener('pointermove',e=>{aim=K.pos(e);});
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;aim=K.pos(e);if(ammo<=0){K.sfx('bad');return;}ammo--;K.noise(.08,.1,1800);let hit=null;for(const d of ducks)if(!d.down&&Math.abs(aim.x-d.x)<34&&Math.abs(aim.y-d.y)<34)hit=d;if(hit){hit.down=1;if(hit.k==='pig'){score=Math.max(0,score-5);K.sfx('bad');}else{score+=hit.k==='gold'?5:hit.row===0?3:1;ammo+=hit.k==='gold'?3:0;K.sfx('coin');K.burst(hit.x,hit.y,12,['#ffd23f','#fff'],180,.5,5);}}});
const ROWS=[{y:250,v:150,d:1},{y:420,v:110,d:-1},{y:590,v:80,d:1}];
function update(dt){time-=dt;sp-=dt;if(sp<=0){sp=K.rnd(.35,.7);const ri=K.ri(0,2),R=ROWS[ri],r=Math.random();ducks.push({row:ri,x:R.d>0?-40:640,y:R.y,k:r<.12?'gold':r<.3?'pig':'duck',down:0,fall:0});}
  ducks.forEach(d=>{const R=ROWS[d.row];d.x+=R.d*R.v*(1+score*.01)*dt;if(d.down)d.fall+=dt*4;});ducks=ducks.filter(d=>d.x>-60&&d.x<660&&d.fall<1);
  if(time<=0||(ammo<=0&&!ducks.some(d=>d.down&&d.fall<1))){if(time>0&&ammo>0)return;state='over';K.sfx('win');const r=K.best('patos-de-feria',score);setTimeout(()=>K.menu({big:'🦆',title:score+' puntos',text:'Los patos de arriba valen 3, los dorados 5 y te dan 3 balines. Los cerditos restan 5. '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra ronda',onPlay:reset}),400);}}
function draw(){K.base();ctx.fillStyle='#3a0ca3';ctx.fillRect(0,0,600,860);for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#f72585':'#fff';ctx.beginPath();ctx.moveTo(i*50,0);ctx.lineTo(i*50+50,0);ctx.lineTo(i*50+25,90);ctx.fill();}if(!ducks)return;
  ROWS.forEach(R=>{ctx.fillStyle='#4cc9f0';ctx.fillRect(0,R.y+30,600,40);ctx.fillStyle='#4895ef';for(let x=-40+(t*R.v*R.d)%40;x<640;x+=40){ctx.beginPath();ctx.arc(x,R.y+32,20,Math.PI,0);ctx.fill();}});
  ducks.forEach(d=>{ctx.save();ctx.translate(d.x,d.y+d.fall*40);ctx.scale(1,1-d.fall);const c=d.k==='gold'?'#ffd23f':d.k==='pig'?'#ffafcc':'#fff3b0';ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,10,32,20,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(ROWS[d.row].d*16,-14,16,0,7);ctx.fill();if(d.k==='pig'){ctx.fillStyle='#ff5d8f';ctx.beginPath();ctx.ellipse(ROWS[d.row].d*28,-12,8,6,0,0,7);ctx.fill();}else{ctx.fillStyle='#f77f00';ctx.beginPath();ctx.moveTo(ROWS[d.row].d*28,-16);ctx.lineTo(ROWS[d.row].d*42,-12);ctx.lineTo(ROWS[d.row].d*28,-8);ctx.fill();}ctx.fillStyle='#111';ctx.beginPath();ctx.arc(ROWS[d.row].d*20,-18,3,0,7);ctx.fill();ctx.fillStyle='#7f5539';ctx.fillRect(-4,28,8,20);ctx.restore();});
  ctx.strokeStyle='#ef233c';ctx.lineWidth=3;ctx.beginPath();ctx.arc(aim.x,aim.y,22,0,7);ctx.moveTo(aim.x-32,aim.y);ctx.lineTo(aim.x+32,aim.y);ctx.moveTo(aim.x,aim.y-32);ctx.lineTo(aim.x,aim.y+32);ctx.stroke();
  ctx.fillStyle='#7f5539';ctx.fillRect(0,700,600,160);K.text(ctx,score+' pts · ⏱ '+Math.ceil(time),300,750,28,'#fff');K.text(ctx,'Balines: '+'•'.repeat(ammo),300,800,26,'#ffd23f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'🦆',title:'Patos de Feria',text:'Toca los patos para darles con la escopeta de corcho. Tienes 12 balines y 45 segundos. Los de la fila de arriba valen 3, los dorados 5 y te regalan balines. ¡No le des a los cerditos!',onPlay:reset,hint:'Toca para disparar'});
window.__g={get state(){return state;},get score(){return score;},get ammo(){return ammo;}};
})();
