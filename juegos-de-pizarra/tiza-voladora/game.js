// Tiza Voladora — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="tiza-voladora",NAME="Tiza Voladora",EMO="✏️",UNIT="huecos",TIP="Toca con ritmo: cada toque da un pequeño impulso. Pasa por el hueco entre los borradores.",INTRO="Una tiza ha aprendido a volar por la pizarra. Toca la pantalla (o la barra espaciadora) para impulsarla hacia arriba y pasa por los huecos entre los borradores sin chocar.",HINT="Toca para volar";
let b,ps,sp;
function init(){b={y:400,v:0};ps=[];sp=.8;}
function flap(){if(live()){b.v=-430;K.sfx('jump');}}
onTap(flap);K.on('Space',flap);K.on('ArrowUp',flap);
function update(dt){b.v+=1300*dt;b.y+=b.v*dt;const v=200+score*4;sp-=dt;if(sp<=0){sp=1.5;const g=Math.max(170,260-score*4);ps.push({x:640,c:K.rnd(140+g/2,800-g/2),g,ok:0});}
 ps.forEach(p=>{p.x-=v*dt;if(!p.ok&&p.x<150){p.ok=1;score++;K.sfx('coin');}});ps=ps.filter(p=>p.x>-80);
 if(b.y<10||b.y>850){over();return;}for(const p of ps)if(Math.abs(p.x-150)<44&&(b.y-10<p.c-p.g/2||b.y+10>p.c+p.g/2)){K.sfx('hit');over();return;}}
function draw(){bd();if(!ps)return;ps.forEach(p=>{box(p.x-30,-10,60,p.c-p.g/2+10,PK,'rgba(255,173,200,.25)');box(p.x-30,p.c+p.g/2,60,900,PK,'rgba(255,173,200,.25)');ln(p.x-30,p.c-p.g/2-14,p.x+30,p.c-p.g/2-14,WH,6);ln(p.x-30,p.c+p.g/2+14,p.x+30,p.c+p.g/2+14,WH,6);});
 ctx.save();ctx.translate(150,b.y);ctx.rotate(K.clamp(b.v/900,-.5,.6));box(-26,-9,52,18,WH,'rgba(255,255,255,.6)',3);ctx.restore();for(let i=1;i<6;i++)cir(150-i*16,b.y+Math.sin(t*10+i)*3,2,'rgba(255,255,255,.4)',null,2);hud(''+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
