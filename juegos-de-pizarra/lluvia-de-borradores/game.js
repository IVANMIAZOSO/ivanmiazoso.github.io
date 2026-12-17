// Lluvia de Borradores — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="lluvia-de-borradores",NAME="Lluvia de Borradores",EMO="🧽",UNIT="segundos",TIP="No te quedes quieto: los borradores caen cada vez más rápido y a veces de dos en dos.",INTRO="Llueven borradores sobre la pizarra. Mueve al muñeco de tiza a izquierda y derecha para que no le borren. ¡Aguanta todo lo que puedas!",HINT="Arrastra o usa ← →";
let px,er,sp,el;
function init(){px=300;er=[];sp=.5;el=0;}
function update(dt){el+=dt;score=Math.floor(el);if(K.down('ArrowLeft'))px-=400*dt;if(K.down('ArrowRight'))px+=400*dt;if(ptr)px+=K.clamp(ptr.x-px,-560*dt,560*dt);px=K.clamp(px,30,570);
 sp-=dt;if(sp<=0){sp=Math.max(.18,.7-el*.012);er.push({x:K.rnd(30,570),y:-30,v:K.rnd(260,360)+el*6,r:K.rnd(-.4,.4)});}er.forEach(e=>e.y+=e.v*dt);er=er.filter(e=>e.y<900);for(const e of er)if(Math.abs(e.x-px)<44&&Math.abs(e.y-760)<44){K.sfx('hit');K.burst(px,760,20,[WH],200,.6,4);over();return;}}
function draw(){bd();if(!er)return;er.forEach(e=>{ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.r);box(-34,-16,68,32,BL,'rgba(154,216,255,.35)');box(-34,4,68,12,WH,'rgba(255,255,255,.3)',2);ctx.restore();});
 cir(px,712,18,WH);ln(px,730,px,780,WH);ln(px,745,px-22,765+Math.sin(t*12)*6,WH);ln(px,745,px+22,765-Math.sin(t*12)*6,WH);ln(px,780,px-16,815,WH);ln(px,780,px+16,815,WH);ln(0,820,600,820,WH,3);hud(score+' s');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
