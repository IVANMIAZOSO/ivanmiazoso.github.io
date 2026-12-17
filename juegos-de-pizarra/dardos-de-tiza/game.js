// Dardos de Tiza — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="dardos-de-tiza",NAME="Dardos de Tiza",EMO="🎯",UNIT="puntos",TIP="La mira se mueve en horizontal y luego en vertical: toca dos veces para fijar cada eje. El centro vale 50. Tienes 8 tiros.",INTRO="Lanza tizas a la diana dibujada en la pizarra. Primer toque: fijas la posición horizontal. Segundo toque: la vertical. ¡Apunta al centro!",HINT="Toca dos veces para lanzar";
let ph,ax,ay,shots,marks,msg;const CX=300,CY=400;
function init(){ph=0;ax=CX;ay=CY;shots=8;marks=[];msg='';}
function tap(){if(!live())return;if(ph===0){ph=1;K.sfx('click');}else if(ph===1){ph=2;const d=Math.hypot(ax-CX,ay-CY);const pts=d<20?50:d<60?25:d<110?10:d<170?5:0;score+=pts;msg=pts?'+'+pts:'¡Fuera!';marks.push({x:ax,y:ay});shots--;K.sfx(pts>=25?'coin':pts?'pop':'hit');setTimeout(()=>{if(state!=='play')return;if(shots<=0)over();else{ph=0;msg='';}},700);}}
onTap(tap);K.on('Space',tap);
function update(dt){const sp=1.6+score*.01;if(ph===0){ax=CX+Math.sin(t*sp*2)*230;ay=CY+Math.sin(t*1.3)*30;}else if(ph===1){ay=CY+Math.sin(t*sp*2.3)*230;}}
function draw(){bd();if(!marks)return;[[170,WH],[110,BL],[60,PK],[20,YE]].forEach(([r,c])=>cir(CX,CY,r,c,null,5));marks.forEach(m=>{ln(m.x-8,m.y-8,m.x+8,m.y+8,OR,4);ln(m.x+8,m.y-8,m.x-8,m.y+8,OR,4);});ln(ax-24,ay,ax+24,ay,GR,3);ln(ax,ay-24,ax,ay+24,GR,3);cir(ax,ay,10,GR,null,3);if(msg)tx(msg,300,700,56,YE);tx('Tiros: '+shots,300,790,28,WH);hud('🎯 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
