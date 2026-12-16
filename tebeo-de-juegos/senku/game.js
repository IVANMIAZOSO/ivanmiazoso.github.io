// Senku — solitario de clavijas en cruz. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,780);
let B,sel=null,state='menu',t=0,hist=[],moves=0;const S=72,OX=48,OY=110;
const valid=(x,y)=>x>=0&&y>=0&&x<7&&y<7&&((x>=2&&x<=4)||(y>=2&&y<=4));
function reset(){B=[];for(let y=0;y<7;y++){B.push([]);for(let x=0;x<7;x++)B[y].push(valid(x,y)?1:-1);}B[3][3]=0;sel=null;state='play';hist=[];moves=0;}
const pegs=()=>B.flat().filter(v=>v===1).length;
function canJump(x,y){const o=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const mx=x+a,my=y+b,tx=x+2*a,ty=y+2*b;if(valid(tx,ty)&&B[my][mx]===1&&B[ty][tx]===0)o.push([tx,ty,mx,my]);});return o;}
function anyMove(){for(let y=0;y<7;y++)for(let x=0;x<7;x++)if(B[y][x]===1&&canJump(x,y).length)return true;return false;}
function jump(x,y,j){hist.push(JSON.stringify(B));B[y][x]=0;B[j[3]][j[2]]=0;B[j[1]][j[0]]=1;moves++;sel=null;K.tone(400+(33-pegs())*15,0.08,'triangle',0.12);K.burst(OX+j[2]*S+S/2,OY+j[3]*S+S/2,14,['#ffd23f','#ff5a5f'],180,0.5,6);
  if(!anyMove()){state='over';const n=pegs(),c=n===1&&B[3][3]===1;const r=K.best('senku',n,true);K.sfx(n<=2?'win':'lose');
    setTimeout(()=>K.menu({big:c?'🏆':n===1?'🥇':n<=3?'👏':'🔩',title:c?'¡Perfecto! Una sola en el centro':n===1?'¡Solo queda una!':'Quedan '+n+' clavijas',text:'Sin más saltos posibles. Mejor resultado: '+r.best+' clavija'+(r.best===1?'':'s')+(r.record?' (¡récord!)':''),btn:'↻ Otra vez',onPlay:reset}),600);}}
function undo(){if(!hist.length||state!=='play')return;B=JSON.parse(hist.pop());moves--;sel=null;K.sfx('click');}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;const p=K.pos(e);if(p.y>650){if(p.x<300)undo();else{reset();}return;}
  const x=Math.floor((p.x-OX)/S),y=Math.floor((p.y-OY)/S);if(!valid(x,y))return;
  if(B[y][x]===1){const j=canJump(x,y);if(sel&&sel[0]===x&&sel[1]===y)sel=null;else{sel=[x,y];if(!j.length)K.tone(150,0.08,'square',0.05);else K.sfx('click');}return;}
  if(sel&&B[y][x]===0){const j=canJump(sel[0],sel[1]).find(q=>q[0]===x&&q[1]===y);if(j)jump(sel[0],sel[1],j);else K.tone(150,0.08,'square',0.05);}});
K.on('KeyZ',undo);
function draw(){K.base();ctx.fillStyle='#ffb347';ctx.fillRect(0,0,600,780);ctx.fillStyle='rgba(255,255,255,.18)';for(let y=0;y<780;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  K.text(ctx,'SENKU',300,45,46,'#fff');if(!B)return;K.text(ctx,'Clavijas: '+pegs()+' · Saltos: '+moves,300,88,22,'#111');
  ctx.fillStyle='#8b4a1f';ctx.beginPath();ctx.arc(300,OY+S*3.5,270,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.stroke();
  const tg=sel?canJump(sel[0],sel[1]):[];
  for(let y=0;y<7;y++)for(let x=0;x<7;x++){if(!valid(x,y))continue;const cx=OX+x*S+S/2,cy=OY+y*S+S/2;ctx.fillStyle='#5a2c0c';ctx.beginPath();ctx.arc(cx,cy,14,0,7);ctx.fill();
    if(tg.some(q=>q[0]===x&&q[1]===y)){ctx.strokeStyle='#3dff8b';ctx.lineWidth=4;ctx.beginPath();ctx.arc(cx,cy,24+Math.sin(t*8)*3,0,7);ctx.stroke();}
    if(B[y][x]===1){const s=sel&&sel[0]===x&&sel[1]===y;const g=ctx.createRadialGradient(cx-8,cy-10-(s?8:0),4,cx,cy-(s?8:0),26);g.addColorStop(0,'#fff');g.addColorStop(0.35,'#00d1ff');g.addColorStop(1,'#1259a8');ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(cx+3,cy+6,24,0,7);ctx.fill();
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy-(s?8:0),24,0,7);ctx.fill();ctx.strokeStyle=s?'#ffd23f':'#111';ctx.lineWidth=s?5:2.5;ctx.stroke();}}
  [['↶ Deshacer',150],['↻ Reiniciar',450]].forEach(([l,x])=>{ctx.fillStyle='#fff';K.rr(ctx,x-120,670,240,56,16);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.stroke();K.text(ctx,l,x,698,22,'#111');});K.drawParts(ctx);}
K.loop(dt=>{t+=dt;K.stepParts(dt,300);draw();});
K.menu({big:'🔵',title:'Senku',text:'Salta una clavija por encima de otra vecina, en horizontal o en vertical, hasta un hueco libre: la saltada desaparece. El reto es dejar una sola clavija, y la jugada perfecta la deja en el centro.',onPlay:reset,hint:'Toca una clavija y después el hueco · Z deshacer'});
window.__g={get state(){return state;},get B(){return B;},pegs,canJump,jump,anyMove};
})();
