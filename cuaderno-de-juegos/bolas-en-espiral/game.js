// Bolas en Espiral — dispara bolas de colores a la cadena que avanza y junta 3 iguales. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const CX=300,CY=420,D=30,COLS=['#ff1744','#2979ff','#ffd600','#00e676','#d500f9','#ff9100'];let P,LEN,chain,s0,shots,cur,nxt,toSpawn,score,state='menu',t=0,aim=-Math.PI/2,ncol,speed,lvl=0,combo,back;
function buildPath(){P=[];let L=0;const turns=2.6,steps=900;for(let i=0;i<=steps;i++){const f=i/steps,a=-Math.PI/2+f*turns*Math.PI*2,r=280-f*200;const x=CX+Math.cos(a)*r*0.98,y=CY+Math.sin(a)*r*1.18;if(P.length){const q=P[P.length-1];L+=Math.hypot(x-q[0],y-q[1]);}P.push([x,y,L]);}LEN=L;}
function at(s){if(s<=0)return [P[0][0],P[0][1]];if(s>=LEN)return [P[P.length-1][0],P[P.length-1][1]];let lo=0,hi=P.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(P[m][2]<s)lo=m;else hi=m;}const a=P[lo],b=P[hi],f=(s-a[2])/(b[2]-a[2]||1);return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}
function rc(){const present=[...new Set(chain.map(b=>b.c))];return present.length?present[K.ri(0,present.length-1)]:K.ri(0,ncol-1);}
function load(l){lvl=l;buildPath();ncol=Math.min(6,3+Math.floor(l/2)+1);chain=[];s0=D*12;for(let i=0;i<12;i++)chain.push({c:K.ri(0,ncol-1),off:0});toSpawn=40+l*12;speed=40+l*4;shots=[];cur=K.ri(0,ncol-1);nxt=K.ri(0,ncol-1);score=state==='play'?score:0;combo=0;back=0;state='play';}
function bpos(i){return s0-i*D+chain[i].off;}
function shoot(){if(state!=='play'||!K.playing||shots.length)return;shots.push({x:CX,y:CY,vx:Math.cos(aim)*900,vy:Math.sin(aim)*900,c:cur});cur=nxt;nxt=rc();K.tone(600,0.06,'square',0.08);}
function swap(){const a=cur;cur=nxt;nxt=a;K.sfx('click');}
function matchAt(i){if(i<0||i>=chain.length)return false;const c=chain[i].c;let a=i,b=i;while(a>0&&chain[a-1].c===c)a--;while(b<chain.length-1&&chain[b+1].c===c)b++;if(b-a+1>=3){const n=b-a+1;combo++;score+=n*10*combo;for(let k=a;k<=b;k++){const [x,y]=at(bpos(k));K.burst(x,y,8,[COLS[c],'#fff'],180,0.5,5);}
  // las bolas delante del hueco retroceden para cerrarlo
  for(let k=0;k<a;k++)chain[k].off-=0;chain.splice(a,n);s0-=n*D;for(let k=0;k<a;k++)chain[k].off+=n*D;back=0.35;K.tone(500+combo*120,0.12,'triangle',0.12);if(combo>1)K.sfx('coin');setTimeout(()=>{if(a>0&&a<chain.length&&chain[a-1].c===chain[a].c)matchAt(a);},260);return true;}return false;}
function step(dt){let mv=speed*(s0<LEN*0.75?1:0.6)*dt;if(back>0){back-=dt;mv=-0;}if(chain.length<5&&toSpawn>0)mv*=3;s0+=mv;chain.forEach(b=>{b.off+=(0-b.off)*Math.min(1,dt*10);});
  while(toSpawn>0&&(chain.length===0||bpos(chain.length-1)>=D)){chain.push({c:K.ri(0,ncol-1),off:0});toSpawn--;}
  if(chain.length&&s0>=LEN){state='over';K.sfx('lose');K.shake(14);const b=K.best('espiral',score);setTimeout(()=>K.menu({big:'🌀',title:'¡La cadena llegó al agujero!',text:'Puntos: <b>'+score+'</b> · nivel '+(lvl+1)+(b.record?'<br>🏆 ¡Nuevo récord!':'<br>Récord: '+b.best),btn:'↻ Otra vez',onPlay:()=>{score=0;state='x';load(0);}}),700);return;}
  if(!chain.length&&toSpawn===0){state='won';K.sfx('win');score+=500;setTimeout(()=>K.menu({big:'🏆',title:'¡Nivel '+(lvl+1)+' superado!',text:'Puntos: <b>'+score+'</b>',btn:'▶ Nivel '+(lvl+2),onPlay:()=>{state='play';load(lvl+1);}}),600);return;}
  for(let k=shots.length-1;k>=0;k--){const sh=shots[k];sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;if(sh.x<-20||sh.x>620||sh.y<-20||sh.y>880){shots.splice(k,1);combo=0;continue;}
    for(let i=0;i<chain.length;i++){const [x,y]=at(bpos(i));if(Math.hypot(x-sh.x,y-sh.y)<D*0.95){const [xa]=at(bpos(i)+D/2),[xb]=at(bpos(i)-D/2);const ya=at(bpos(i)+D/2)[1],yb=at(bpos(i)-D/2)[1];const front=Math.hypot(xa-sh.x,ya-sh.y)<Math.hypot(xb-sh.x,yb-sh.y);const idx=front?i:i+1;
      chain.splice(idx,0,{c:sh.c,off:0});s0+=D;for(let q=0;q<idx;q++)chain[q].off-=D;
      shots.splice(k,1);K.tone(300,0.05,'sine',0.12);combo=0;matchAt(idx);break;}}}}
cv.addEventListener('pointermove',e=>{const p=K.pos(e);aim=Math.atan2(p.y-CY,p.x-CX);});cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(Math.hypot(p.x-CX,p.y-CY)<44){swap();return;}aim=Math.atan2(p.y-CY,p.x-CX);shoot();});
K.on('Space',shoot);K.on('KeyX',swap);K.on('ArrowDown',swap);function held(dt){if(K.down('ArrowLeft'))aim-=3*dt;if(K.down('ArrowRight'))aim+=3*dt;}
function ball(x,y,c,r){const g=ctx.createRadialGradient(x-r*0.35,y-r*0.35,1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(0.35,COLS[c]);g.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
function draw(){K.base();const g=ctx.createRadialGradient(CX,CY,40,CX,CY,500);g.addColorStop(0,'#3e2723');g.addColorStop(1,'#1a237e');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);if(!P)return;ctx.save();K.applyShake(ctx,0.016);
  ctx.strokeStyle='rgba(255,215,64,.25)';ctx.lineWidth=D+8;ctx.lineCap='round';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=D-4;ctx.stroke();
  const end=P[P.length-1];ctx.fillStyle='#000';ctx.beginPath();ctx.arc(end[0],end[1],26,0,7);ctx.fill();ctx.strokeStyle='#ff1744';ctx.lineWidth=4;ctx.stroke();
  for(let i=chain.length-1;i>=0;i--){const s=bpos(i);if(s<0)continue;const [x,y]=at(s);ball(x,y,chain[i].c,D/2);}
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.setLineDash([6,10]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(CX,CY);ctx.lineTo(CX+Math.cos(aim)*600,CY+Math.sin(aim)*600);ctx.stroke();ctx.setLineDash([]);
  ctx.save();ctx.translate(CX,CY);ctx.rotate(aim+Math.PI/2);ctx.fillStyle='#43a047';ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.fill();ctx.fillStyle='#66bb6a';ctx.beginPath();ctx.arc(-16,-26,12,0,7);ctx.arc(16,-26,12,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(-16,-28,5,0,7);ctx.arc(16,-28,5,0,7);ctx.fill();ball(0,-40,cur,D/2);ball(0,18,nxt,10);ctx.restore();
  shots.forEach(s=>ball(s.x,s.y,s.c,D/2));K.drawParts(ctx);ctx.restore();K.text(ctx,score+' pts',24,36,28,'#ffd740','left');K.text(ctx,'Nivel '+(lvl+1)+' · quedan '+(chain.length+toSpawn),576,36,20,'#fff','right');}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing){held(dt);step(Math.min(dt,0.033));}K.stepParts(dt,0);draw();});load(0);state='menu';
K.menu({big:'🐸',title:'Bolas en Espiral',text:'Una cadena de bolas avanza por la espiral hacia el agujero. Apunta y dispara para juntar 3 o más del mismo color y hacerlas explotar. Si al cerrarse el hueco vuelven a coincidir colores, ¡combo! Toca la rana para cambiar de bola.',onPlay:()=>{score=0;load(0);},hint:'Apunta con el ratón/dedo y toca · ← → y Espacio · X cambia bola'});
window.__g={get state(){return state;},get chain(){return chain;},get score(){return score;},set aim(v){aim=v;},shoot,at,bpos:i=>bpos(i)};
})();
