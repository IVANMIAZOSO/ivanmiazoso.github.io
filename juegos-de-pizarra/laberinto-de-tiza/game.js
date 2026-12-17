// Laberinto de Tiza — juego de la página Juegos de Pizarra. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Cabin Sketch",Kalam,"Lilita One",sans-serif',WH='#f4f1e8',YE='#ffe680',PK='#ffadc8',BL='#9ad8ff',GR='#b8f0a0',OR='#ffc078';
function bd(){ctx.fillStyle='#22352b';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse((i*173)%600,(i*271)%860,140,50,i,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<120;i++)ctx.fillRect((i*97)%600,(i*61)%860,2,1);}
function sty(c,w){ctx.strokeStyle=c||WH;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(a+1.5,b-1);ctx.lineTo(c+1,d+1.5);ctx.stroke();ctx.globalAlpha=1;}
function cir(x,y,r,col,fill,w){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x+1.5,y-1,r,.2,6.5);ctx.stroke();ctx.globalAlpha=1;}
function box(x,y,w,h,col,fill,lw){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.5;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}sty(col,lw);ctx.globalAlpha=.9;ctx.strokeRect(x,y,w,h);ctx.globalAlpha=.35;ctx.strokeRect(x+1.5,y-1,w,h);ctx.globalAlpha=1;}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||WH,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){tx(s,300,y||54,32,YE);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[YE,PK,BL,GR][i%4],'rgba(255,255,255,.06)',4);tx(o,x+w/2,y+(h||90)/2+12,34,WH);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="laberinto-de-tiza",NAME="Laberinto de Tiza",EMO="🌀",UNIT="laberintos",TIP="Busca el camino hasta la estrella. Cada laberinto superado es más grande y te da más tiempo.",INTRO="Guía el punto de tiza por el laberinto hasta la estrella. Desliza o usa las flechas para moverte por los pasillos. ¡Tienes 60 segundos!",HINT="Desliza o usa las flechas";
let N,cells,p,tm,sw;
function gen(){N=Math.min(14,6+score);cells=[];for(let i=0;i<N*N;i++)cells.push({w:[1,1,1,1],v:0});const st=[0];cells[0].v=1;const D=[[0,-1],[1,0],[0,1],[-1,0]];while(st.length){const c=st[st.length-1],x=c%N,y=Math.floor(c/N);const nb=[];D.forEach((d,i)=>{const nx=x+d[0],ny=y+d[1];if(nx>=0&&ny>=0&&nx<N&&ny<N&&!cells[ny*N+nx].v)nb.push([i,ny*N+nx]);});if(!nb.length){st.pop();continue;}const[i,n]=nb[K.ri(0,nb.length-1)];cells[c].w[i]=0;cells[n].w[(i+2)%4]=0;cells[n].v=1;st.push(n);}p={x:0,y:0};}
function init(){tm=60;gen();}
function mv(i){if(!live())return;const c=cells[p.y*N+p.x];if(c.w[i])return;const D=[[0,-1],[1,0],[0,1],[-1,0]];p.x+=D[i][0];p.y+=D[i][1];K.sfx('click');if(p.x===N-1&&p.y===N-1){score++;tm+=8;K.sfx('win');gen();}}
K.on('ArrowUp',()=>mv(0));K.on('ArrowRight',()=>mv(1));K.on('ArrowDown',()=>mv(2));K.on('ArrowLeft',()=>mv(3));
cv.addEventListener('pointerdown',e=>{sw=K.pos(e);});cv.addEventListener('pointermove',e=>{if(!sw||!live())return;const q=K.pos(e),dx=q.x-sw.x,dy=q.y-sw.y;const S=540/N;if(Math.hypot(dx,dy)>S*.6){mv(Math.abs(dx)>Math.abs(dy)?(dx>0?1:3):(dy>0?2:0));sw=q;}});addEventListener('pointerup',()=>sw=null);
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){bd();if(!cells)return;const S=540/N,X=30,Y=200;sty(WH,3);ctx.globalAlpha=.9;ctx.beginPath();cells.forEach((c,i)=>{const x=X+(i%N)*S,y=Y+Math.floor(i/N)*S;if(c.w[0]){ctx.moveTo(x,y);ctx.lineTo(x+S,y);}if(c.w[1]){ctx.moveTo(x+S,y);ctx.lineTo(x+S,y+S);}if(c.w[2]){ctx.moveTo(x,y+S);ctx.lineTo(x+S,y+S);}if(c.w[3]){ctx.moveTo(x,y);ctx.lineTo(x,y+S);}});ctx.stroke();ctx.globalAlpha=1;tx('★',X+(N-.5)*S,Y+(N-.5)*S+S*.25,S*.8,YE);cir(X+(p.x+.5)*S,Y+(p.y+.5)*S,S*.3,PK,PK);hud('🌀 '+score+'   ⏱ '+Math.ceil(tm),120);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
