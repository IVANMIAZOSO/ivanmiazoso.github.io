// Golf de Campo — golf lateral con viento, arena y agua: nueve hoyos. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let state='menu',t=0,hole,ter,ball,cup,wind,strokes,total,aim,drag,moving,water,sand,par;
function gen(){ter=[];let y=K.rnd(380,430);for(let x=0;x<=960;x+=20){y+=K.rnd(-14,14);y=K.clamp(y,300,470);ter.push(y);}cup=K.ri(30,45)*20;const ci=cup/20;for(let i=ci-2;i<=ci+2;i++)ter[i]=ter[ci];water=null;sand=null;if(hole>2&&Math.random()<.7){const s=K.ri(12,ci-8)*20;water={a:s,b:s+K.ri(3,5)*20};for(let x=water.a/20;x<=water.b/20;x++)ter[x]=Math.max(ter[x],ter[water.a/20]+30);}if(Math.random()<.6){const s=ci*20-K.ri(4,8)*20;sand={a:s,b:s+60};}
  ball={x:60,y:0,vx:0,vy:0};ball.y=gy(60)-6;wind=K.ri(-3,3);strokes=0;moving=false;par=cup>700?4:3;}
const gy=x=>{const i=K.clamp(Math.floor(x/20),0,ter.length-2),u=x/20-i;return ter[i]*(1-u)+ter[i+1]*u;};
function reset(){hole=1;total=0;gen();state='play';}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||moving||!K.playing)return;drag=K.pos(e);aim=null;});cv.addEventListener('pointermove',e=>{if(drag){const p=K.pos(e);aim={dx:drag.x-p.x,dy:drag.y-p.y};}});
window.addEventListener('pointerup',()=>{if(!drag)return;drag=null;if(!aim)return;let{dx,dy}=aim;const m=Math.min(220,Math.hypot(dx,dy));if(m<10)return;const k=m/220*(inSand()?0.55:1)*900;const a=Math.atan2(dy,dx);ball.vx=Math.cos(a)*k;ball.vy=Math.sin(a)*k;moving=true;strokes++;aim=null;K.tone(200,0.06,'triangle',0.15);K.noise(0.05,0.05,2000);});
const inSand=()=>sand&&ball.x>sand.a&&ball.x<sand.b&&Math.abs(ball.y-(gy(ball.x)-6))<4;
function update(dt){if(!moving)return;for(let s=0;s<4;s++){const h=dt/4;ball.vy+=600*h;ball.vx+=wind*12*h*(ball.y<gy(ball.x)-30?1:0);ball.x+=ball.vx*h;ball.y+=ball.vy*h;if(ball.x<6){ball.x=6;ball.vx=Math.abs(ball.vx)*0.5;}if(ball.x>954){ball.x=954;ball.vx=-Math.abs(ball.vx)*0.5;}
  const g=gy(ball.x)-6;if(ball.y>=g){ball.y=g;const sl=Math.atan2(gy(ball.x+2)-gy(ball.x-2),4);const nx=-Math.sin(sl),ny=-Math.cos(sl)*-1;const vn=ball.vx*Math.sin(sl)-ball.vy*Math.cos(sl);if(water&&ball.x>water.a&&ball.x<water.b){K.sfx('bad');K.burst(ball.x,ball.y,20,['#4cc9f0','#fff'],200,.6,4);strokes++;ball.x=Math.max(60,water.a-40);ball.y=gy(ball.x)-6;ball.vx=ball.vy=0;moving=false;return;}
    const fr=inSand()?0.4:0.86;if(Math.abs(ball.vy)>80){ball.vy=-ball.vy*0.35;ball.vx*=fr;}else{ball.vy=0;ball.vx+=600*Math.sin(sl)*h*0.9;ball.vx*=1-(inSand()?6:1.4)*h;}
    if(Math.abs(ball.x-cup)<10&&Math.abs(ball.vx)<260){holeIn();return;}}}
  if(Math.abs(ball.vx)<6&&ball.vy===0&&Math.abs(ball.y-(gy(ball.x)-6))<1){moving=false;ball.vx=0;}}
function holeIn(){moving=false;total+=strokes;const d=strokes-par;K.sfx('win');K.burst(cup,gy(cup)-10,40,['#ffe066','#fff','#ff7a6b'],250,1,5);const nm=strokes===1?'¡Hoyo en uno!':d<=-2?'¡Eagle!':d===-1?'¡Birdie!':d===0?'Par':d===1?'Bogey':'+'+d;
  setTimeout(()=>{if(hole>=9){state='over';const r=K.best('golfcampo',total,true);K.menu({big:'⛳',title:total+' golpes en 9 hoyos',text:(r.record?'¡Tu mejor vuelta!':'Mejor vuelta: '+r.best+' golpes'),btn:'↻ Otra vuelta',onPlay:reset});}else K.menu({big:'⛳',title:nm,text:'Hoyo '+hole+': '+strokes+' golpes (par '+par+'). Total: '+total+'.',btn:'▶ Hoyo '+(hole+1),onPlay:()=>{hole++;gen();}});},700);}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#bde0fe');g.addColorStop(1,'#fdf0e6');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);if(!ter)return;
  ctx.fillStyle='#b8e0a0';ctx.beginPath();ctx.moveTo(0,540);ter.forEach((y,i)=>ctx.lineTo(i*20,y));ctx.lineTo(960,540);ctx.fill();ctx.strokeStyle='#6a994e';ctx.lineWidth=5;ctx.beginPath();ter.forEach((y,i)=>i?ctx.lineTo(i*20,y):ctx.moveTo(0,y));ctx.stroke();
  if(water){ctx.fillStyle='#4cc9f0';ctx.fillRect(water.a,gy(water.a)-4,water.b-water.a,540);}if(sand){ctx.fillStyle='#e9c46a';ctx.beginPath();for(let x=sand.a;x<=sand.b;x+=10)ctx.lineTo(x,gy(x)+1);for(let x=sand.b;x>=sand.a;x-=10)ctx.lineTo(x,gy(x)+12);ctx.fill();}
  const cy=gy(cup);ctx.fillStyle='#3d2c2e';ctx.fillRect(cup-9,cy-2,18,8);ctx.strokeStyle='#5b4547';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cup,cy);ctx.lineTo(cup,cy-80);ctx.stroke();ctx.fillStyle='#ff7a6b';ctx.beginPath();ctx.moveTo(cup,cy-80);ctx.lineTo(cup+30+wind*3*Math.sin(t*4)*0.3,cy-70);ctx.lineTo(cup,cy-60);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ball.x,ball.y,6,0,7);ctx.fill();ctx.strokeStyle='#adb5bd';ctx.lineWidth=1;ctx.stroke();
  if(aim){const m=Math.min(220,Math.hypot(aim.dx,aim.dy)),a=Math.atan2(aim.dy,aim.dx);let x=ball.x,y=ball.y,vx=Math.cos(a)*m/220*900*(inSand()?.55:1),vy=Math.sin(a)*m/220*900*(inSand()?.55:1);ctx.fillStyle='rgba(61,44,46,.5)';for(let i=0;i<14;i++){for(let k=0;k<4;k++){vy+=600/60;x+=vx/60;y+=vy/60;}ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}K.text(ctx,Math.round(m/2.2)+'%',ball.x,ball.y-30,18,'#3d2c2e');}
  K.text(ctx,'Hoyo '+hole+'/9 · par '+par+' · golpes '+strokes+' · total '+total,250,30,20,'#3d2c2e');K.text(ctx,'Viento '+(wind===0?'en calma':(wind>0?'→ ':'← ')+Math.abs(wind)),830,30,20,'#3d2c2e');if(!moving&&!aim)K.text(ctx,'Arrastra hacia atrás desde cualquier sitio y suelta',480,510,18,'#3d2c2e');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,300);draw();});
K.menu({big:'⛳',title:'Golf de Campo',text:'Arrastra hacia atrás y suelta para golpear: la dirección y la fuerza se ven en la trayectoria. Cuidado con el viento, la arena (frena y resta fuerza) y el agua (golpe de castigo). Nueve hoyos.',onPlay:reset,hint:'Arrastra y suelta'});
window.__g={get state(){return state;},get ball(){return ball;},get cup(){return cup;},get strokes(){return strokes;}};
})();
