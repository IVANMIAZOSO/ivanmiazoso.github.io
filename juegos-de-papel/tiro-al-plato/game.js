// Tiro al Plato — apunta y dispara a los platos en el aire. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,540);
let plates,state='menu',t=0,round,score,shots,wait,aim={x:480,y:270},flash=0,hits,frags=[];const TOT=12;
function reset(){plates=[];round=0;score=0;hits=0;wait=1;state='play';shots=0;frags=[];}
function launch(){round++;const n=round>4&&Math.random()<0.5?2:1;plates=[];for(let i=0;i<n;i++){const l=Math.random()<.5;plates.push({x:l?-20:980,y:K.rnd(380,470),vx:(l?1:-1)*K.rnd(330,470)*(1+round/30),vy:-K.rnd(380,470),alive:true,r:16});}shots=2;K.noise(0.2,0.12,300,null,'lowpass');K.tone(200,0.1,'square',0.08,0.5);}
function fire(x,y){if(state!=='play'||!K.playing||shots<=0)return;shots--;flash=0.08;aim={x,y};K.noise(0.18,0.25,1500);K.shake(5,0.15);for(const p of plates){if(p.alive&&Math.hypot(p.x-x,p.y-y)<p.r+14){p.alive=false;score+=Math.round(10+Math.abs(p.vx)/40+(p.y<150?5:0));hits++;K.sfx('coin');for(let i=0;i<8;i++)frags.push({x:p.x,y:p.y,vx:K.rnd(-200,200),vy:K.rnd(-250,50),a:K.rnd(0,6),l:1.2});K.burst(p.x,p.y,14,['#ff7a59','#ffd166'],220,.5,4);}}}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);fire(p.x,p.y);});cv.addEventListener('pointermove',e=>{aim=K.pos(e);});K.on('Space',()=>fire(aim.x,aim.y));
function update(dt){if(flash>0)flash-=dt;frags.forEach(f=>{f.vy+=600*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=dt*8;f.l-=dt;});frags=frags.filter(f=>f.l>0);
  const ka=K.down('ArrowLeft')?-1:K.down('ArrowRight')?1:0,kb=K.down('ArrowUp')?-1:K.down('ArrowDown')?1:0;aim.x=K.clamp(aim.x+ka*600*dt,0,960);aim.y=K.clamp(aim.y+kb*600*dt,0,540);
  plates.forEach(p=>{if(!p.alive)return;p.vy+=330*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;});const live=plates.filter(p=>p.alive&&p.x>-40&&p.x<1000&&p.y<560);
  if(!live.length){wait-=dt;if(wait<=0){if(round>=TOT){over();return;}launch();wait=1.1;}}}
function over(){state='over';const rb=K.best('plato',score);K.sfx(hits>TOT*0.7?'win':'lose');K.menu({big:'🎯',title:score+' puntos',text:hits+' platos rotos en '+TOT+' tandas. '+(rb.record?'¡Nuevo récord!':'Récord: '+rb.best),btn:'↻ Otra ronda',onPlay:reset});}
function draw(dt){K.base();ctx.save();K.applyShake(ctx,dt);const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ffcdb2');g.addColorStop(.7,'#ffe5d9');ctx.fillStyle=g;ctx.fillRect(-20,-20,1000,580);
  ctx.fillStyle='#fff1a8';ctx.beginPath();ctx.arc(780,110,50,0,7);ctx.fill();
  [['#b5838d',400,0.4],['#6d6875',440,0.7]].forEach(([c,y,f])=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-20,560);for(let x=-20;x<=1000;x+=40)ctx.lineTo(x,y+Math.sin(x*0.01*f+f)*30);ctx.lineTo(1000,560);ctx.fill();});
  ctx.fillStyle='#e5989b';ctx.fillRect(-20,490,1000,60);
  if(plates){plates.forEach(p=>{if(!p.alive)return;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(t*10);ctx.fillStyle='#ff7a59';ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*0.45,0,0,7);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2;ctx.stroke();ctx.restore();});
    frags.forEach(f=>{ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.a);ctx.fillStyle='#ff7a59';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(8,2);ctx.lineTo(2,7);ctx.fill();ctx.restore();});
    ctx.strokeStyle='#3d3d3d';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(aim.x,aim.y,20,0,7);ctx.moveTo(aim.x-30,aim.y);ctx.lineTo(aim.x-8,aim.y);ctx.moveTo(aim.x+8,aim.y);ctx.lineTo(aim.x+30,aim.y);ctx.moveTo(aim.x,aim.y-30);ctx.lineTo(aim.x,aim.y-8);ctx.moveTo(aim.x,aim.y+8);ctx.lineTo(aim.x,aim.y+30);ctx.stroke();
    if(flash>0){ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(0,0,960,540);}
    K.text(ctx,'Puntos '+score,110,30,26,'#3d3d3d');K.text(ctx,'Tanda '+Math.min(round,TOT)+'/'+TOT,480,30,24,'#3d3d3d');K.text(ctx,'🔴'.repeat(shots)+'⚪'.repeat(2-shots),850,30,22,'#000');}
  K.drawParts(ctx);ctx.restore();}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,400);draw(dt);});
K.menu({big:'🎯',title:'Tiro al Plato',text:'Los platos salen volando por los lados. Toca o haz clic sobre ellos para romperlos: tienes 2 disparos por tanda y 12 tandas.',onPlay:reset,hint:'Toca / clic para disparar · flechas + Espacio'});
window.__g={get state(){return state;},get plates(){return plates;},get score(){return score;},fire};
})();
