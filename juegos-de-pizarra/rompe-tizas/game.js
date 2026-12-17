// Rompe Tizas — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="rompe-tizas",NAME="Rompe Tizas",EMO="🧱",UNIT="puntos",TIP="Golpea la bola con los bordes de la pala para dirigirla. Si se te escapa 3 veces, se acaba.",INTRO="Rompe todos los ladrillos dibujados con tiza rebotando la bola con tu pala. Cada pared completa trae otra más rápida.",HINT="Arrastra o usa ← →";
let pd,b,br,lv,stuck;
function wall(){br=[];const cols=[PK,YE,BL,GR,OR];for(let r=0;r<5;r++)for(let c=0;c<8;c++)br.push({x:20+c*70,y:150+r*36,c:cols[r]});}
function init(){pd=300;lv=3;wall();rb();}
function rb(){b={x:300,y:700,vx:K.rnd(-150,150),vy:-(340+score*.5)};}
function update(dt){if(K.down('ArrowLeft'))pd-=480*dt;if(K.down('ArrowRight'))pd+=480*dt;if(ptr)pd+=K.clamp(ptr.x-pd,-800*dt,800*dt);pd=K.clamp(pd,60,540);b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<10||b.x>590){b.vx*=-1;b.x=K.clamp(b.x,10,590);}if(b.y<80){b.vy=Math.abs(b.vy);}
 if(b.vy>0&&b.y>760&&b.y<785&&Math.abs(b.x-pd)<66){b.vy=-Math.abs(b.vy);b.vx=(b.x-pd)*6;K.tone(500,.05,'square',.1);}
 for(let i=0;i<br.length;i++){const k=br[i];if(b.x>k.x&&b.x<k.x+64&&b.y>k.y&&b.y<k.y+30){br.splice(i,1);b.vy*=-1;score+=10;K.sfx('pop');K.burst(b.x,b.y,8,[k.c],130,.4,4);break;}}if(!br.length){wall();rb();b.vy*=1.15;}
 if(b.y>860){lv--;K.sfx('hit');if(lv<=0){over();return;}rb();}}
function draw(){bd();if(!br)return;br.forEach(k=>box(k.x+2,k.y+2,60,26,k.c,'rgba(255,255,255,.06)',3));ln(pd-60,772,pd+60,772,WH,12);cir(b.x,b.y,9,YE,YE);hud('🧱 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
