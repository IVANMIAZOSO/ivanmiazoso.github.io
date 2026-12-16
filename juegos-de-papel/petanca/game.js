// Petanca — lanza tus bolas y déjalas pegadas al boliche. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const R=15;let balls,jack,cur,turn,left,score,state='menu',t=0,aim=null,msg='',endT=0,round,ai=0;
function newRound(){balls=[];jack={x:K.rnd(220,380),y:K.rnd(200,300),vx:0,vy:0,r:7};cur=null;left=[3,3];turn=0;msg='Tu turno: arrastra hacia abajo y suelta';}
function reset(){score=[0,0];round=1;newRound();state='play';}
function throwB(team,tx,ty){cur={x:300,y:800,team,fx:300,fy:800,tx,ty,p:0,fly:true,vx:0,vy:0,r:R};left[team]--;K.noise(0.1,0.08,700);}
const near=b=>Math.hypot(b.x-jack.x,b.y-jack.y);
function phys(dt){const all=[...balls,jack];let mv=false;for(let s=0;s<4;s++){const h=dt/4;all.forEach(b=>{const v=Math.hypot(b.vx,b.vy);if(v<3){b.vx=b.vy=0;return;}mv=true;const nv=Math.max(0,v-260*h);b.vx*=nv/v;b.vy*=nv/v;b.x+=b.vx*h;b.y+=b.vy*h;if(b.x<40+b.r||b.x>560-b.r){b.vx*=-0.5;b.x=K.clamp(b.x,40+b.r,560-b.r);}if(b.y<40+b.r){b.vy*=-0.5;b.y=40+b.r;}});
  for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],c=all[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy),md=a.r+c.r;if(d<md&&d>0){const nx=dx/d,ny=dy/d,ma=a.r*a.r,mc=c.r*c.r,ov=md-d;a.x-=nx*ov*mc/(ma+mc);a.y-=ny*ov*mc/(ma+mc);c.x+=nx*ov*ma/(ma+mc);c.y+=ny*ov*ma/(ma+mc);const rv=(c.vx-a.vx)*nx+(c.vy-a.vy)*ny;if(rv<0){const J=-1.8*rv/(1/ma+1/mc);a.vx-=J*nx/ma;a.vy-=J*ny/ma;c.vx+=J*nx/mc;c.vy+=J*ny/mc;K.tone(1200,0.03,'square',0.12);}}}}return mv;}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play'||turn!==0||cur||endT>0)return;const p=K.pos(e);aim={sx:p.x,sy:p.y,x:p.x,y:p.y};});
cv.addEventListener('pointermove',e=>{if(aim){const p=K.pos(e);aim.x=p.x;aim.y=p.y;}});
cv.addEventListener('pointerup',()=>{if(!aim)return;const dx=aim.sx-aim.x,dy=aim.sy-aim.y;aim=null;if(dy>-8)return;const L=Math.min(1,Math.hypot(dx,dy)/260)*700;const a=Math.atan2(dy,dx);throwB(0,300+Math.cos(a)*L,800+Math.sin(a)*L);});
function aiTurn(){const tgt=jack;const err=36;throwB(1,tgt.x+K.rnd(-err,err),tgt.y+K.rnd(-err,err)+18);}
function update(dt){if(endT>0){endT-=dt;if(endT<=0){if(score[0]>=7||score[1]>=7){state='over';const w=score[0]>score[1];K.sfx(w?'win':'lose');K.menu({big:'⚪',title:w?'¡Ganas la partida!':'Gana la máquina',text:'Resultado '+score[0]+' - '+score[1]+' (a 7 puntos).',btn:'↻ Otra partida',onPlay:reset});return;}round++;newRound();}return;}
  if(cur&&cur.fly){cur.p+=dt/0.8;const e=Math.min(1,cur.p);cur.x=cur.fx+(cur.tx-cur.fx)*e;cur.y=cur.fy+(cur.ty-cur.fy)*e;cur.z=Math.sin(e*Math.PI)*120;if(e>=1){cur.fly=false;cur.z=0;const ang=Math.atan2(cur.ty-cur.fy,cur.tx-cur.fx);cur.vx=Math.cos(ang)*90;cur.vy=Math.sin(ang)*90;balls.push(cur);K.noise(0.12,0.2,400,null,'lowpass');K.burst(cur.x,cur.y,8,'#c9a66b',90,.4,3);}return;}
  const mv=phys(dt);if(mv)return;if(cur&&!cur.fly){cur=null;}
  if(!cur){if(left[0]===0&&left[1]===0){const sorted=[...balls].sort((a,b)=>near(a)-near(b));const w=sorted[0].team;let n=0;for(const b of sorted){if(b.team!==w)break;n++;}score[w]+=n;msg=(w===0?'¡Te llevas ':'La máquina se lleva ')+n+' punto'+(n>1?'s':'');K.sfx(w===0?'coin':'hit');endT=2.4;return;}
    const mine=balls.filter(b=>b.team===0),theirs=balls.filter(b=>b.team===1);let nt;if(!balls.length)nt=0;else{const bm=mine.length?Math.min(...mine.map(near)):1e9,bt=theirs.length?Math.min(...theirs.map(near)):1e9;nt=bm<bt?1:0;}if(left[nt]===0)nt=1-nt;
    if(turn!==nt||nt===1){turn=nt;if(nt===1){ai+=dt;msg='Lanza la máquina…';if(ai>0.8){ai=0;aiTurn();}}else msg='Tu turno: arrastra hacia abajo y suelta';}}}
function ball(b){const z=b.z||0;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(b.x+2,b.y+3,b.r,b.r*.7,0,0,7);ctx.fill();const gr=ctx.createRadialGradient(b.x-b.r/3,b.y-z-b.r/3,2,b.x,b.y-z,b.r*(1+z/300));gr.addColorStop(0,'#fff');gr.addColorStop(1,b.team?'#7d5ba6':'#ff7a59');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(b.x,b.y-z,b.r*(1+z/300),0,7);ctx.fill();ctx.strokeStyle='#3d3d3d';ctx.lineWidth=1.5;ctx.stroke();}
function draw(){K.base();ctx.fillStyle='#a3b18a';ctx.fillRect(0,0,600,860);ctx.fillStyle='#e9d8a6';K.rr(ctx,40,40,520,800,18);ctx.fill();ctx.fillStyle='rgba(150,120,70,.25)';for(let i=0;i<300;i++){ctx.fillRect(40+(i*137)%520,40+(i*211)%800,3,3);}
  ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(300,800,30,0,7);ctx.stroke();if(!balls)return;
  ctx.fillStyle='#ffd166';ctx.strokeStyle='#3d3d3d';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(jack.x,jack.y,jack.r,0,7);ctx.fill();ctx.stroke();balls.forEach(ball);if(cur&&cur.fly)ball(cur);
  if(aim){const dx=aim.sx-aim.x,dy=aim.sy-aim.y,L=Math.min(1,Math.hypot(dx,dy)/260)*700,a=Math.atan2(dy,dx);if(dy<-8){ctx.strokeStyle='rgba(61,61,61,.6)';ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(300,800);ctx.lineTo(300+Math.cos(a)*L,800+Math.sin(a)*L);ctx.stroke();ctx.setLineDash([]);ctx.beginPath();ctx.arc(300+Math.cos(a)*L,800+Math.sin(a)*L,12,0,7);ctx.stroke();}}
  K.text(ctx,'Tú '+score[0]+' - '+score[1]+' Máquina · mano '+round,300,18,20,'#3d3d3d');K.text(ctx,'Tus bolas: '+'●'.repeat(left[0])+'  Máquina: '+'●'.repeat(left[1]),300,742,18,'#3d3d3d');if(msg)K.text(ctx,msg,300,700,20,'#3d3d3d');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);K.stepParts(dt,200);draw();});
K.menu({big:'⚪',title:'Petanca',text:'Lanza tus 3 bolas lo más cerca posible del boliche amarillo, o saca las de la máquina. Juega quien tenga la bola más lejos. Gana quien llegue a 7 puntos.',onPlay:reset,hint:'Arrastra hacia abajo para apuntar y suelta'});
window.__g={get state(){return state;},get balls(){return balls;},get turn(){return turn;},get left(){return left;},throwB};
})();
