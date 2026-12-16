// Cruce de Tráfico — controla los semáforos para que los coches no choquen. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,800,800);
const LN={N:{x:430,y:-40,dx:0,dy:1,stop:290},S:{x:370,y:840,dx:0,dy:-1,stop:510},W:{x:-40,y:430,dx:1,dy:0,stop:290},E:{x:840,y:370,dx:-1,dy:0,stop:510}};
let cars,lights,score,state='menu',t=0,spawnT,rate,crash=null,wait;
function reset(){cars=[];lights={N:false,S:false,W:true,E:true};score=0;spawnT=1;rate=1.6;state='play';crash=null;}
function toggle(axis){if(state!=='play')return;if(axis==='NS'){lights.N=lights.S=!lights.N;}else{lights.W=lights.E=!lights.W;}K.tone(700,0.05,'square',0.08);}
function spawn(){const ks=['N','S','W','E'];const k=ks[K.ri(0,3)];const L=LN[k];if(cars.some(c=>c.k===k&&Math.hypot(c.x-L.x,c.y-L.y)<90))return;const r=Math.random();cars.push({k,x:L.x,y:L.y,v:0,max:r<0.15?220:r<0.3?110:160,type:r<0.15?'moto':r<0.3?'bus':'car',col:['#e53935','#1e88e5','#fdd835','#43a047','#8e24aa','#ff7043'][K.ri(0,5)],passed:false,wait:0});}
function pos(c){const L=LN[c.k];return L.dx?c.x*L.dx:c.y*L.dy;}
function step(dt){spawnT-=dt;if(spawnT<=0){spawn();rate=Math.max(0.55,rate-0.012);spawnT=rate*K.rnd(0.6,1.3);}
  cars.forEach(c=>{const L=LN[c.k];const len=c.type==='bus'?90:c.type==='moto'?36:56;const front=pos(c)+len/2;const stopP=L.dx?L.stop*L.dx:L.stop*L.dy;const sp=L.dx?(L.dx>0?L.stop:-L.stop):(L.dy>0?L.stop:-L.stop);
    let limit=Infinity;if(!lights[c.k]&&!c.passed){const dStop=(L.dx>0||L.dy>0)?(L.stop-((L.dx?c.x:c.y)+len/2)):(((L.dx?c.x:c.y)-len/2)-L.stop);if(dStop>-5)limit=dStop;}
    cars.forEach(o=>{if(o===c||o.k!==c.k)return;const dd=pos(o)-pos(c);if(dd>0){const ol=o.type==='bus'?90:o.type==='moto'?36:56;limit=Math.min(limit,dd-(len+ol)/2-14);}});
    const target=limit<4?0:Math.min(c.max,limit*3);c.v+=K.clamp(target-c.v,-600*dt,260*dt);if(c.v<5)c.wait+=dt;else c.wait=Math.max(0,c.wait-dt*2);c.x+=L.dx*c.v*dt;c.y+=L.dy*c.v*dt;
    if(!c.passed){const p=(L.dx?c.x:c.y);if((L.dx>0||L.dy>0)?p>L.stop+40:p<L.stop-40){c.passed=true;}}
    if(c.wait>7&&!c.honk){c.honk=1;K.tone(330,0.3,'square',0.08);K.tone(392,0.3,'square',0.06);}if(c.wait>12){over('¡Atasco! Un conductor se ha cansado de esperar',c);}});
  for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++){const a=cars[i],b=cars[j];if(a.k===b.k)continue;const ha=LN[a.k].dx!==0,hb=LN[b.k].dx!==0;if(ha===hb)continue;const sa=sz(a),sb=sz(b);if(Math.abs(a.x-b.x)<(sa[0]+sb[0])/2&&Math.abs(a.y-b.y)<(sa[1]+sb[1])/2){over('¡Choque!',a,b);return;}}
  cars=cars.filter(c=>{const out=c.x<-120||c.x>920||c.y<-120||c.y>920;if(out){score++;if(score%10===0)K.sfx('coin');else K.tone(800,0.03,'triangle',0.05);}return !out;});}
function sz(c){const len=c.type==='bus'?90:c.type==='moto'?36:56,w=c.type==='moto'?18:34;return LN[c.k].dx?[len,w]:[w,len];}
function over(why,a){if(state!=='play')return;state='over';crash={x:a.x,y:a.y};K.sfx('boom');K.shake(16);K.burst(a.x,a.y,50,['#ff5722','#ffeb3b','#9e9e9e'],320,0.9,7);const b=K.best('cruce',score);setTimeout(()=>K.menu({big:'🚦',title:why,text:'Coches que han pasado: <b>'+score+'</b>'+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:reset}),1000);}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);const dNS=Math.min(Math.abs(p.x-400),9999),dWE=Math.abs(p.y-400);toggle(Math.abs(p.y-400)>Math.abs(p.x-400)?'NS':'WE');});
K.on('ArrowUp',()=>toggle('NS'));K.on('ArrowDown',()=>toggle('NS'));K.on('ArrowLeft',()=>toggle('WE'));K.on('ArrowRight',()=>toggle('WE'));K.on('Space',()=>{toggle('NS');toggle('WE');});
function vehicle(c){const s=sz(c);ctx.save();ctx.translate(c.x,c.y);const L=LN[c.k];ctx.rotate(Math.atan2(L.dy,L.dx));const len=Math.max(s[0],s[1]),w=Math.min(s[0],s[1]);ctx.fillStyle='rgba(0,0,0,.3)';K.rr(ctx,-len/2+3,-w/2+3,len,w,6);ctx.fill();ctx.fillStyle=c.col;K.rr(ctx,-len/2,-w/2,len,w,c.type==='moto'?8:6);ctx.fill();ctx.fillStyle='rgba(200,230,255,.9)';if(c.type==='bus'){for(let i=0;i<4;i++)ctx.fillRect(-len/2+8+i*20,-w/2+3,14,w-6);}else ctx.fillRect(len/2-20,-w/2+4,10,w-8);ctx.fillStyle='#fff59d';ctx.fillRect(len/2-3,-w/2+2,3,6);ctx.fillRect(len/2-3,w/2-8,3,6);ctx.restore();if(c.wait>5){K.text(ctx,'😠',c.x,c.y-28,22,'#fff');}}
function light(x,y,on,axis){ctx.fillStyle='#212121';K.rr(ctx,x-16,y-36,32,72,8);ctx.fill();ctx.fillStyle=on?'#333':'#ff1744';ctx.beginPath();ctx.arc(x,y-16,11,0,7);ctx.fill();ctx.fillStyle=on?'#00e676':'#333';ctx.beginPath();ctx.arc(x,y+16,11,0,7);ctx.fill();}
function draw(){K.base();ctx.fillStyle='#8bc34a';ctx.fillRect(0,0,800,800);[[0,0],[480,0],[0,480],[480,480]].forEach(([x,y])=>{ctx.fillStyle='#bdbdbd';ctx.fillRect(x,y,320,320);ctx.fillStyle='#78909c';for(let i=0;i<3;i++)for(let k=0;k<3;k++){ctx.fillStyle=['#ef9a9a','#90caf9','#fff59d','#a5d6a7'][(i+k+x/480)%4|0];ctx.fillRect(x+30+i*95,y+30+k*95,70,70);}});
  ctx.fillStyle='#424242';ctx.fillRect(320,0,160,800);ctx.fillRect(0,320,800,160);ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.setLineDash([24,20]);ctx.beginPath();ctx.moveTo(400,0);ctx.lineTo(400,320);ctx.moveTo(400,480);ctx.lineTo(400,800);ctx.moveTo(0,400);ctx.lineTo(320,400);ctx.moveTo(480,400);ctx.lineTo(800,400);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#fff';for(let i=0;i<7;i++){ctx.fillRect(328+i*22,296,12,20);ctx.fillRect(328+i*22,484,12,20);ctx.fillRect(296,328+i*22,20,12);ctx.fillRect(484,328+i*22,20,12);}if(!cars)return;ctx.save();K.applyShake(ctx,0.016);
  cars.forEach(vehicle);light(500,270,lights.N,'NS');light(300,530,lights.S,'NS');light(270,300,lights.W,'WE');light(530,500,lights.E,'WE');K.drawParts(ctx);ctx.restore();
  K.text(ctx,'🚗 '+score,24,30,30,'#fff','left');K.text(ctx,'Toca la calle vertical u horizontal para cambiar su semáforo',400,780,16,'#1b5e20','center','Nunito,sans-serif');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)step(Math.min(dt,0.033));K.stepParts(dt,0);draw();});reset();state='menu';
K.menu({big:'🚦',title:'Cruce de Tráfico',text:'Eres quien maneja los semáforos del cruce. Toca la calle vertical u horizontal para poner su semáforo en verde o en rojo. Evita choques y no hagas esperar demasiado a nadie: los conductores se enfadan.',onPlay:reset,hint:'Toca una calle · flechas ↑↓ (vertical) y ←→ (horizontal)'});
window.__g={get state(){return state;},get score(){return score;},get lights(){return lights;},toggle,get cars(){return cars;}};
})();
