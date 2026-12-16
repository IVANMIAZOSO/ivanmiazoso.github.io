// Canicas — saca las canicas del círculo con tu tirador, por turnos contra la máquina. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CX=300,CY=400,CR=200,R=14;let state='menu',t=0,ms,turn,sh,drag,sc,moving,msg;
function reset(){ms=[];for(let i=0;i<9;i++){const a=i/9*7,r=i?K.rnd(30,110):0;ms.push({x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r,vx:0,vy:0,c:['#e63946','#4cc9f0','#ffbe0b','#8ac926','#c77dff'][i%5],out:0});}sc=[0,0];turn=0;newShooter();state='play';}
function newShooter(){sh={x:CX,y:turn?CY-CR-50:CY+CR+50,vx:0,vy:0,c:turn?'#3d2c2e':'#fff',sh:1};moving=false;msg=turn?'Tira la máquina…':'Tu turno: arrastra hacia atrás desde tu canica';if(turn)setTimeout(ai,900);}
function shoot(vx,vy){sh.vx=vx;sh.vy=vy;moving=true;K.tone(300,.05,'triangle',.1);}
function ai(){if(state!=='play')return;const tg=ms.filter(m=>!m.out).sort((a,b)=>Math.hypot(a.x-CX,a.y-CY)>Math.hypot(b.x-CX,b.y-CY)?-1:1)[0];if(!tg)return;const a=Math.atan2(tg.y-sh.y,tg.x-sh.x)+K.rnd(-.06,.06);shoot(Math.cos(a)*K.rnd(700,900),Math.sin(a)*K.rnd(700,900));}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing||moving||turn)return;drag={a:K.pos(e),b:K.pos(e)};});cv.addEventListener('pointermove',e=>{if(drag)drag.b=K.pos(e);});
window.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.a.x-drag.b.x,dy=drag.a.y-drag.b.y;drag=null;const m=Math.min(160,Math.hypot(dx,dy));if(m<10)return;const a=Math.atan2(dy,dx);shoot(Math.cos(a)*m*6.5,Math.sin(a)*m*6.5);});
function update(dt){if(!moving)return;const all=[sh,...ms.filter(m=>!m.out)];for(let s=0;s<4;s++){const h=dt/4;all.forEach(b=>{b.x+=b.vx*h;b.y+=b.vy*h;b.vx*=1-1.3*h;b.vy*=1-1.3*h;});for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,ov=2*R-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;K.tone(900+Math.random()*300,.03,'sine',.06);}}}}
  if(all.every(b=>Math.hypot(b.vx,b.vy)<8)){moving=false;let got=0;ms.forEach(m=>{if(!m.out&&Math.hypot(m.x-CX,m.y-CY)>CR){m.out=1;got++;}});sc[turn]+=got;if(got)K.sfx('coin');
    if(ms.every(m=>m.out)){state='over';K.sfx(sc[0]>sc[1]?'win':'lose');const r=K.best('canicas',sc[0]);setTimeout(()=>K.menu({big:'🔮',title:sc[0]>sc[1]?'¡Ganas '+sc[0]+'–'+sc[1]+'!':sc[0]===sc[1]?'Empate':'Gana la máquina '+sc[1]+'–'+sc[0],text:(r.record?'¡Récord de canicas!':'Saca las canicas del círculo empujándolas con la tuya.'),btn:'↻ Otra partida',onPlay:reset}),700);return;}
    if(!got)turn=1-turn;newShooter();}}
function marble(b){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(b.x+3,b.y+5,R,R*.7,0,0,7);ctx.fill();const g=ctx.createRadialGradient(b.x-5,b.y-5,2,b.x,b.y,R);g.addColorStop(0,'#fff');g.addColorStop(.35,b.c);g.addColorStop(1,'rgba(0,0,0,.4)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(b.x,b.y,R*(b.sh?1.15:1),0,7);ctx.fill();}
function draw(){K.base();ctx.fillStyle='#c9a06b';ctx.fillRect(0,0,600,860);for(let i=0;i<300;i++){ctx.fillStyle='rgba(90,60,30,.15)';ctx.fillRect((i*137)%600,(i*91)%860,3,3);}
  ctx.strokeStyle='#fff3c4';ctx.lineWidth=5;ctx.setLineDash([14,10]);ctx.beginPath();ctx.arc(CX,CY,CR,0,7);ctx.stroke();ctx.setLineDash([]);if(!ms)return;
  ms.filter(m=>!m.out).forEach(marble);marble(sh);if(drag){const dx=drag.a.x-drag.b.x,dy=drag.a.y-drag.b.y,m=Math.min(160,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(sh.x,sh.y);ctx.lineTo(sh.x+Math.cos(a)*m*1.4,sh.y+Math.sin(a)*m*1.4);ctx.stroke();}
  K.text(ctx,'Tú '+sc[0]+' – '+sc[1]+' Máquina',300,50,32,'#3d2c2e');K.text(ctx,msg,300,95,18,'#5e3b1f');K.text(ctx,'Si sacas alguna canica, repites tirada',300,820,16,'#5e3b1f');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'🔮',title:'Canicas',text:'Arrastra hacia atrás desde tu canica y suelta para tirar. Saca canicas del círculo empujándolas: cada una es un punto y, si sacas alguna, repites. Gana quien saque más.',onPlay:reset,hint:'Arrastra hacia atrás y suelta'});
window.__g={get state(){return state;},get sc(){return sc;},get ms(){return ms;},shoot};
})();
