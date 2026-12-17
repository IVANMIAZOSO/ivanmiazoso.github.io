// Mapa Estelar — juego de la página Juegos del Espacio. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='Orbitron,"Exo 2","Lilita One",sans-serif',WH='#eef3ff',YE='#ffe066',PK='#ff5ad6',BL='#5ff3ff',GR='#7dff9a',OR='#ff9f43';
const STARS=[];for(let i=0;i<110;i++)STARS.push([(i*137.5)%600,(i*263.1)%860,(i%3)+1]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#060a1f');g.addColorStop(1,'#120a2e');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(140,80,255,.10)';ctx.beginPath();ctx.ellipse(120,200,260,120,.4,0,7);ctx.fill();ctx.fillStyle='rgba(0,220,255,.07)';ctx.beginPath();ctx.ellipse(480,640,240,140,-.5,0,7);ctx.fill();for(const s of STARS){const y=(s[1]+t*6*s[2])%860;ctx.globalAlpha=.35+.25*Math.sin(t*2+s[0]);ctx.fillStyle='#fff';ctx.fillRect(s[0],y,s[2]*.9,s[2]*.9);}ctx.globalAlpha=1;}
function sty(c,w){ctx.strokeStyle=c||WH;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function glow(c,b){ctx.shadowColor=c;ctx.shadowBlur=b==null?12:b;}
function ln(a,b,c,d,col,w){sty(col,w);glow(col||WH);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.shadowBlur=0;}
function cir(x,y,r,col,fill,w){if(fill){ctx.fillStyle=fill;glow(fill,16);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.shadowBlur=0;}if(col){sty(col,w||3);glow(col);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.shadowBlur=0;}}
function box(x,y,w,h,col,fill,lw){if(fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);}sty(col,lw||3);glow(col||WH,10);ctx.strokeRect(x,y,w,h);ctx.shadowBlur=0;const k=Math.min(14,w/4,h/4);sty(col,(lw||3)+2);ctx.beginPath();ctx.moveTo(x,y+k);ctx.lineTo(x,y);ctx.lineTo(x+k,y);ctx.moveTo(x+w-k,y+h);ctx.lineTo(x+w,y+h);ctx.lineTo(x+w,y+h-k);ctx.stroke();}
function ship(x,y,a,col,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.rotate(a||0);ctx.scale(s,s);ctx.fillStyle='rgba(95,243,255,.18)';sty(col||BL,3);glow(col||BL);ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(17,18);ctx.lineTo(0,10);ctx.lineTo(-17,18);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=OR;glow(OR);ctx.beginPath();ctx.moveTo(-6,14);ctx.lineTo(0,24+Math.sin(t*40)*5);ctx.lineTo(6,14);ctx.fill();ctx.shadowBlur=0;ctx.restore();}
function rock(x,y,r,a,col){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);ctx.fillStyle='#2a2340';sty(col||'#b9a6ff',3);glow(col||'#b9a6ff',8);ctx.beginPath();for(let i=0;i<9;i++){const q=i/9*6.283,rr=r*(.78+.22*Math.sin(i*2.7+r));ctx.lineTo(Math.cos(q)*rr,Math.sin(q)*rr);}ctx.closePath();ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.restore();}
function ufo(x,y,col,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);cir(0,-6,11,null,'rgba(125,255,154,.6)');ctx.fillStyle='#1b1640';sty(col||GR,3);glow(col||GR);ctx.beginPath();ctx.ellipse(0,4,28,10,0,0,7);ctx.fill();ctx.stroke();ctx.shadowBlur=0;for(let i=-1;i<=1;i++){ctx.fillStyle=(Math.floor(t*6)+i)%2?YE:PK;ctx.fillRect(i*12-2,4,4,4);}ctx.restore();}
function tx(s,x,y,size,col,al){glow(col||WH,8);K.text(ctx,s,x,y,size||28,col||WH,al||'center',CF);ctx.shadowBlur=0;}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){tx(s,300,y||54,32,YE);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[BL,PK,YE,GR][i%4],'rgba(95,243,255,.07)',3);tx(o,x+w/2,y+(h||90)/2+11,28,WH);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="constelaciones",NAME="Mapa Estelar",EMO="✨",UNIT="rondas",TIP="Fíjate en la forma que dibuja la secuencia: es más fácil recordar figuras que puntos.",INTRO="Las estrellas se encienden en orden formando una constelación. Repite la secuencia tocándolas. Cada ronda añade una estrella.",HINT="Mira y repite";
const PS=[[150,300],[300,240],[450,300],[110,470],[300,450],[490,470],[170,640],[300,690],[430,640]];let seq,pos,ph,tm,lit,done;
function init(){seq=[K.ri(0,8)];pos=0;ph='show';tm=.9;lit=-1;done=[];}
onTap(p=>{if(ph!=='in')return;for(let i=0;i<9;i++)if(Math.hypot(PS[i][0]-p.x,PS[i][1]-p.y)<52){lit=i;setTimeout(()=>{if(lit===i)lit=-1;},200);K.tone(300+i*60,.2,'sine',.2);if(i!==seq[pos]){K.sfx('hit');ph='x';setTimeout(over,600);return;}done.push(i);pos++;if(pos===seq.length){score++;seq.push(K.ri(0,8));pos=0;ph='show';tm=1;done=[];}return;}});
function update(dt){if(ph!=='show')return;tm-=dt;if(tm<=0){if(pos>=seq.length){ph='in';pos=0;lit=-1;done=[];return;}const i=seq[pos];lit=i;done.push(i);K.tone(300+i*60,.3,'sine',.2);setTimeout(()=>{if(ph==='show')lit=-1;},380);pos++;tm=Math.max(.4,.7-score*.02);}}
function draw(){bd();if(!seq)return;for(let k=1;k<done.length;k++)ln(PS[done[k-1]][0],PS[done[k-1]][1],PS[done[k]][0],PS[done[k]][1],'rgba(95,243,255,.5)',2);PS.forEach((q,i)=>{cir(q[0],q[1],lit===i?30:16,lit===i?YE:'rgba(238,243,255,.6)',lit===i?YE:'rgba(238,243,255,.25)',2);});tx(ph==='show'?'Observa…':ph==='in'?'¡Repite!':'',300,820,30,BL);hud('✨ '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
