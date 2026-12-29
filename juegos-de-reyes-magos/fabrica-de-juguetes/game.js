// Fábrica de Juguetes — monta cada juguete eligiendo las piezas correctas de la cinta. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const TOYS=[{n:'Tren',e:'🚂',p:['🔴','⚙️','🪵']},{n:'Coche',e:'🚗',p:['⚙️','🔵','🔩']},{n:'Robot',e:'🤖',p:['🔩','🔋','⚙️']},{n:'Barco',e:'⛵',p:['🪵','⚪','🧵']},{n:'Osito',e:'🧸',p:['🧵','🟤','⚪']},{n:'Cohete',e:'🚀',p:['🔴','🔋','⚪']},{n:'Peonza',e:'🪀',p:['🪵','🔵','🧵']}];
const ALL=['🔴','🔵','⚪','🟤','⚙️','🔩','🔋','🪵','🧵'];
let state='menu',t=0,belt,toy,got,score,lives,speed,spawn;
function newToy(){toy=TOYS[K.ri(0,TOYS.length-1)];got=[];}
function reset(){belt=[];score=0;lives=3;speed=110;spawn=0;newToy();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const it of belt){if(Math.hypot(p.x-it.x,p.y-it.y)<44){it.dead=true;if(toy.p.includes(it.e)&&!got.includes(it.e)){got.push(it.e);K.sfx('coin');K.burst(it.x,it.y,8,['#ffd166'],120,.4,4);if(got.length===toy.p.length){score++;speed+=8;K.sfx('win');K.burst(300,250,30,['#e63946','#ffd166','#3a86ff'],220,.7,6);newToy();}}else{lives--;K.sfx('bad');K.shake(6,.2);if(lives<=0)over();}break;}}});
function over(){state='over';const r=K.best('fabrica-de-juguetes',score);setTimeout(()=>K.menu({big:'🧸',title:score+' juguetes',text:'Toca solo las piezas de la receta que aún faltan; las demás déjalas pasar. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otro turno',onPlay:reset}),500);}
function update(dt){spawn-=dt;if(spawn<=0){spawn=Math.max(.45,1.1-score*.04);const need=toy.p.filter(x=>!got.includes(x));const e=Math.random()<.45&&need.length?need[K.ri(0,need.length-1)]:ALL[K.ri(0,ALL.length-1)];belt.push({x:-40,y:K.ri(0,1)?560:680,e});}belt.forEach(b=>b.x+=speed*dt);belt=belt.filter(b=>!b.dead&&b.x<660);}
function draw(dt){K.base();K.applyShake(ctx,dt||.016);ctx.fillStyle='#f5ebe0';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#d5bdaf';ctx.fillRect(-20,-20,640,140);if(!toy)return;K.text(ctx,'Pedido: '+toy.n,300,40,30,'#3d2314');K.text(ctx,'✔ '+score+' · '+'❤'.repeat(lives),300,90,22,'#5e3b1f');
  ctx.fillStyle='#fff';K.rr(ctx,150,150,300,280,30);ctx.fill();ctx.strokeStyle='#b08968';ctx.lineWidth=6;ctx.stroke();ctx.globalAlpha=0.25+0.75*(got.length/toy.p.length);K.text(ctx,toy.e,300,270,130,'#000');ctx.globalAlpha=1;toy.p.forEach((p,i)=>{const x=210+i*90;ctx.fillStyle=got.includes(p)?'#b7e4c7':'#eee';ctx.beginPath();ctx.arc(x,390,30,0,7);ctx.fill();K.text(ctx,p,x,392,32,'#000');});
  [560,680].forEach(y=>{ctx.fillStyle='#495057';ctx.fillRect(-20,y-40,640,80);for(let x=-40+((t*speed)%40);x<620;x+=40){ctx.fillStyle='#6c757d';ctx.fillRect(x,y-40,4,80);}});belt.forEach(b=>{ctx.fillStyle='#e9ecef';ctx.beginPath();ctx.arc(b.x,b.y,34,0,7);ctx.fill();K.text(ctx,b.e,b.x,b.y+2,40,'#000');});
  K.text(ctx,'Toca las piezas que faltan',300,790,20,'#5e3b1f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw(dt);});
K.menu({big:'🧸',title:'Fábrica de Juguetes',text:'Llegan pedidos al taller: cada juguete necesita tres piezas. Toca en las cintas solo las piezas que faltan en la receta. Si tocas una que no sirve, pierdes una vida. Cada juguete acelera la fábrica.',onPlay:reset,hint:'Toca las piezas correctas'});
window.__g={get state(){return state;},get toy(){return toy;},get got(){return got;}};
})();
