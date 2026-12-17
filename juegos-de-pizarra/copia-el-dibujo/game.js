// Copia el Dibujo — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="copia-el-dibujo",NAME="Copia el Dibujo",EMO="🖼️",UNIT="dibujos",TIP="Mira el modelo de la izquierda y pinta las mismas casillas en tu cuadrícula. Cuantos menos toques, mejor.",INTRO="Copia en tu cuadrícula el dibujo del modelo tocando las casillas para pintarlas o borrarlas. Cuando sea idéntico, pasas al siguiente. Tienes 90 segundos.",HINT="Toca las casillas";
let N,tg,mine,tm;
function next(){N=Math.min(6,4+Math.floor(score/3));tg=[];mine=[];for(let i=0;i<N*N;i++){tg.push(Math.random()<.4?1:0);mine.push(0);}if(!tg.some(v=>v))tg[0]=1;}
function init(){tm=90;next();}
onTap(p=>{const S=440/N,X=80,Y=360;const c=Math.floor((p.x-X)/S),r=Math.floor((p.y-Y)/S);if(c<0||r<0||c>=N||r>=N)return;mine[r*N+c]^=1;K.sfx('click');if(mine.every((v,i)=>v===tg[i])){score++;tm+=5;K.sfx('win');K.burst(300,580,20,[YE,PK,BL],200,.5,5);next();}});
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){bd();if(!tg)return;const s=180/N;tx('Modelo',300,110,26,WH);for(let i=0;i<N*N;i++){const x=210+(i%N)*s,y=130+Math.floor(i/N)*s;box(x,y,s-3,s-3,'rgba(255,255,255,.5)',tg[i]?YE:null,2);}const S=440/N;for(let i=0;i<N*N;i++){const x=80+(i%N)*S,y=360+Math.floor(i/N)*S;box(x+3,y+3,S-6,S-6,BL,mine[i]?PK:'rgba(255,255,255,.03)',3);}hud('🖼️ '+score+'   ⏱ '+Math.ceil(tm),50);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
