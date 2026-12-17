// Adivina el Número — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="adivina-el-numero",NAME="Adivina el Número",EMO="❓",UNIT="números",TIP="Usa las pistas «mayor» y «menor» para acotar el número: empezar por el medio es lo más rápido.",INTRO="He pensado un número del 1 al 100. Elige un número en el teclado de tiza y te diré si el mío es mayor o menor. Tienes 7 intentos por número.",HINT="Toca los números";
let sec,inp,lo,hi,left,msg,hist;
function newN(){sec=K.ri(1,100);inp='';lo=1;hi=100;left=7;msg='Del 1 al 100';hist=[];}
function init(){newN();}
const KEYS=['1','2','3','4','5','6','7','8','9','⌫','0','OK'];
function press(k){if(!live())return;if(k==='⌫')inp=inp.slice(0,-1);else if(k==='OK'){const v=+inp;inp='';if(!v||v<1||v>100){msg='Escribe 1–100';return;}left--;hist.push(v);if(v===sec){score++;K.sfx('win');msg='¡Era el '+sec+'!';setTimeout(()=>{if(state==='play')newN();},1100);return;}if(v<sec){lo=Math.max(lo,v+1);msg=v+': el mío es MAYOR';}else{hi=Math.min(hi,v-1);msg=v+': el mío es MENOR';}K.sfx('click');if(left<=0){msg='Era el '+sec;setTimeout(over,1100);}}else if(inp.length<3)inp+=k;}
onTap(p=>{const c=Math.floor((p.x-60)/160),r=Math.floor((p.y-440)/100);if(c<0||c>2||r<0||r>3)return;press(KEYS[r*3+c]);});
for(let i=0;i<10;i++)K.on('Digit'+i,()=>press(''+i));K.on('Enter',()=>press('OK'));K.on('Backspace',()=>press('⌫'));
function update(dt){}
function draw(){bd();if(!sec)return;tx(msg,300,170,34,YE);tx('Entre '+lo+' y '+hi+'  ·  Intentos: '+left,300,225,24,WH);box(170,270,260,100,WH,'rgba(255,255,255,.05)');tx(inp||'_',300,340,60,WH);KEYS.forEach((k,i)=>{const x=60+(i%3)*160,y=440+Math.floor(i/3)*100;box(x+6,y+6,148,88,k==='OK'?GR:k==='⌫'?PK:BL,'rgba(255,255,255,.05)');tx(k,x+80,y+62,40,WH);});hud('❓ '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
