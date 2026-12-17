// Cuenta Lados — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="cuenta-lados",NAME="Cuenta Lados",EMO="🔷",UNIT="figuras",TIP="Cuenta los lados de cada figura de tiza y toca el número correcto. Las figuras irregulares también cuentan.",INTRO="Aparece una figura dibujada con tiza: triángulo, cuadrilátero, pentágono, hexágono… Toca cuántos lados tiene antes de que se acabe el tiempo. Los fallos restan 3 segundos.",HINT="Toca el número de lados";
let n,pts,tm,rot;
function next(){n=K.ri(3,Math.min(10,5+Math.floor(score/3)));rot=Math.random()*6;const irr=score>6;pts=[];for(let i=0;i<n;i++){const a=rot+i*2*Math.PI/n+(irr?K.rnd(-.25,.25):0),r=irr?K.rnd(150,200):180;pts.push([300+Math.cos(a)*r,380+Math.sin(a)*r]);}}
function init(){tm=40;next();}
onTap(p=>{const c=Math.floor((p.x-20)/71.25),r=Math.floor((p.y-650)/90);if(r!==0&&r!==1||c<0||c>7)return;const v=3+r*8+c;if(v>10)return;if(v===n){score++;K.sfx('coin');}else{tm-=3;K.sfx('hit');K.shake(6,.2);}next();});
function update(dt){tm-=dt;if(tm<=0){tm=0;over();}}
function draw(){bd();if(!pts)return;for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];ln(a[0],a[1],b[0],b[1],[YE,PK,BL,GR][i%4],5);}for(let v=3;v<=10;v++){const i=v-3,x=20+i*71.25;box(x+4,654,63,82,BL,'rgba(255,255,255,.04)',3);tx(String(v),x+35,708,36,WH);}hud('🔷 '+score+'   ⏱ '+Math.ceil(tm),110);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
