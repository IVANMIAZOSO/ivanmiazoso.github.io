// Aparca el Coche — conduce hasta la plaza marcada sin rozar nada. 12 niveles. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
let car,lvl=0,obs,spot,state='menu',t=0,timer,hits,unl=K.load('aparca-lv',0),inSpot=0,stars=K.load('aparca-st',[]);
function L(n){const o=[];const rnd=(a,b)=>a+((n*9301+o.length*49297)%233280)/233280*(b-a);
  // fila de coches aparcados arriba y abajo, plaza libre en una posición según el nivel
  const gap=K.clamp(140-n*5,92,140);const slot=1+(n%5);for(let i=0;i<8;i++){if(i===slot)continue;o.push({x:80+i*105,y:30,w:70,h:120,col:['#e53935','#1e88e5','#43a047','#fdd835','#8e24aa','#fb8c00'][i%6]});}
  if(n>=3)for(let i=0;i<8;i++){if(i===(slot+3)%8&&n>=6)continue;o.push({x:80+i*105,y:450,w:70,h:120,col:['#26a69a','#ec407a','#7e57c2','#ffa726'][i%4]});}
  if(n>=2)o.push({x:300+n*20%300,y:250,w:40,h:40,col:'#ff6f00',cone:true});if(n>=5)o.push({x:600-n*15%200,y:300,w:40,h:40,col:'#ff6f00',cone:true});if(n>=8)o.push({x:450,y:200,w:160,h:30,col:'#9e9e9e'});
  const vert=n>=6&&n%2===0;const sp=vert?{x:80+((slot+3)%8)*105-8,y:440,w:86,h:140,a:Math.PI/2}:{x:80+slot*105-(gap-70)/2,y:20,w:gap,h:140,a:-Math.PI/2};return {o,sp};}
function load(n){lvl=n;const d=L(n);obs=d.o;spot=d.sp;car={x:120,y:330,a:0,v:0,steer:0};state='play';timer=0;hits=0;inSpot=0;}
function corners(c){const w=60,h=32,ca=Math.cos(c.a),sa=Math.sin(c.a);return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([x,y])=>[c.x+x*ca-y*sa,c.y+x*sa+y*ca]);}
function inRect(p,r){return p[0]>r.x&&p[0]<r.x+r.w&&p[1]>r.y&&p[1]<r.y+r.h;}
function step(dt){timer+=dt;let acc=0,st=0;if(K.down('ArrowUp','KeyW'))acc=1;if(K.down('ArrowDown','KeyS'))acc=-1;if(K.down('ArrowLeft','KeyA'))st=-1;if(K.down('ArrowRight','KeyD'))st=1;
  car.steer+=(st-car.steer)*Math.min(1,dt*8);car.v+=acc*300*dt;car.v*=Math.pow(0.25,dt);car.v=K.clamp(car.v,-120,180);car.a+=car.steer*car.v*dt*0.018;const ox=car.x,oy=car.y,oa=car.a;car.x+=Math.cos(car.a)*car.v*dt;car.y+=Math.sin(car.a)*car.v*dt;
  const cs=corners(car);let bump=cs.some(p=>p[0]<0||p[0]>960||p[1]<0||p[1]>600);for(const o of obs)if(cs.some(p=>inRect(p,o)))bump=true;
  if(bump){car.x=ox;car.y=oy;car.a=oa;if(Math.abs(car.v)>30){hits++;K.sfx('hit');K.shake(6);}car.v=-car.v*0.3;}
  const ins=cs.every(p=>inRect(p,spot));let da=Math.abs(((car.a-spot.a)%Math.PI+Math.PI*1.5)%Math.PI-Math.PI/2);if(ins&&da<0.3&&Math.abs(car.v)<20){inSpot+=dt;if(inSpot>1){win();}}else inSpot=0;}
function win(){state='won';const st=hits===0?(timer<25?3:2):1;stars[lvl]=Math.max(stars[lvl]||0,st);K.save('aparca-st',stars);unl=Math.max(unl,lvl+1);K.save('aparca-lv',unl);K.sfx('win');K.burst(car.x,car.y,40,['#ffd23f','#7dff8b','#fff'],260,0.8,6);
  setTimeout(()=>K.menu({big:'⭐'.repeat(st),title:'¡Aparcado!',text:'Nivel '+(lvl+1)+' · '+timer.toFixed(1).replace('.',',')+' s · roces: '+hits,btn:lvl<11?'▶ Nivel '+(lvl+2):'↻ Volver al 1',onPlay:()=>load(lvl<11?lvl+1:0),extra:'<button type="button" class="btn2" id="rep">↻ Repetir</button>',bind:ov=>{ov.querySelector('#rep').onclick=()=>{ov.hidden=true;K.playing=true;load(lvl);};}}),700);}
K.pad([{l:'◀',k:'ArrowLeft'},{l:'▶',k:'ArrowRight'},{l:'⏬',k:'ArrowDown',pos:'r'},{l:'⏫',k:'ArrowUp'}]);
function drawCar(c){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.a);ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,-28,-14,60,32,8);ctx.fill();ctx.fillStyle='#ff3d6e';K.rr(ctx,-30,-16,60,32,8);ctx.fill();ctx.fillStyle='#b3e5fc';ctx.fillRect(4,-12,12,24);ctx.fillRect(-20,-12,8,24);ctx.fillStyle='#fff59d';ctx.fillRect(26,-13,4,7);ctx.fillRect(26,6,4,7);ctx.fillStyle='#222';[[-20,-18],[12,-18],[-20,14],[12,14]].forEach(([x,y],i)=>{ctx.save();ctx.translate(x+4,y+2);if(i%2)ctx.rotate(c.steer*0.5);ctx.fillRect(-5,-2,10,4);ctx.restore();});ctx.restore();}
function draw(){K.base();ctx.fillStyle='#546e7a';ctx.fillRect(0,0,960,600);ctx.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<40;i++)ctx.fillRect((i*97)%960,(i*61)%600,40,3);if(!car)return;ctx.save();K.applyShake(ctx,0.016);
  ctx.strokeStyle='#fff';ctx.lineWidth=3;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(62+i*105,20);ctx.lineTo(62+i*105,160);ctx.stroke();ctx.beginPath();ctx.moveTo(62+i*105,440);ctx.lineTo(62+i*105,580);ctx.stroke();}
  ctx.fillStyle='rgba(125,255,139,'+(0.25+0.15*Math.sin(t*5)+inSpot*0.3)+')';ctx.fillRect(spot.x,spot.y,spot.w,spot.h);ctx.strokeStyle='#7dff8b';ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.strokeRect(spot.x,spot.y,spot.w,spot.h);ctx.setLineDash([]);K.text(ctx,'P',spot.x+spot.w/2,spot.y+spot.h/2,40,'#fff');
  obs.forEach(o=>{if(o.cone){ctx.fillStyle='#ff6f00';ctx.beginPath();ctx.moveTo(o.x+20,o.y);ctx.lineTo(o.x+38,o.y+40);ctx.lineTo(o.x+2,o.y+40);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(o.x+11,o.y+18,18,6);return;}ctx.fillStyle=o.col;K.rr(ctx,o.x,o.y,o.w,o.h,10);ctx.fill();if(o.h>60){ctx.fillStyle='rgba(180,220,255,.8)';ctx.fillRect(o.x+8,o.y+22,o.w-16,18);ctx.fillRect(o.x+8,o.y+o.h-36,o.w-16,14);}});
  drawCar(car);K.drawParts(ctx);ctx.restore();K.text(ctx,'Nivel '+(lvl+1)+'/12',20,300,22,'#fff','left');K.text(ctx,timer.toFixed(1).replace('.',',')+' s',940,300,22,'#fff','right');if(inSpot>0)K.text(ctx,'Mantén…',480,300,30,'#7dff8b');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(Math.min(dt,0.033));K.stepParts(dt,0);draw();});load(0);state='menu';
function lvlBtns(){let h='<div class="modes" style="margin-top:.6rem">';for(let i=0;i<12;i++)h+='<button type="button" class="btn2'+(i===Math.min(unl,11)?' on':'')+'" data-l="'+i+'" '+(i>unl?'disabled':'')+'>'+(i+1)+(stars[i]?' '+'⭐'.repeat(stars[i]):'')+'</button>';return h+'</div>';}
K.menu({big:'🅿️',title:'Aparca el Coche',text:'Lleva el coche rojo hasta la plaza verde y déjalo bien recto y parado un segundo. Cuantos menos roces y más rápido, más estrellas. 12 niveles cada vez más estrechos.',onPlay:()=>load(Math.min(unl,11)),extra:lvlBtns(),bind:ov=>{ov.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ov.hidden=true;K.playing=true;K.audio();load(+b.dataset.l);});},hint:'↑ acelerar · ↓ marcha atrás · ← → girar · móvil: botones'});
window.__g={get state(){return state;},get car(){return car;},get spot(){return spot;},load};
})();
