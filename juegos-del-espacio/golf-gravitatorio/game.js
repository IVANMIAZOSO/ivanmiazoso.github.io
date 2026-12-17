// Golf Gravitatorio — juego de la página Juegos del Espacio. Código propio.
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
const SLUG="golf-gravitatorio",NAME="Golf Gravitatorio",EMO="⛳",UNIT="hoyos",TIP="Los planetas curvan la trayectoria: apunta por fuera de ellos.",INTRO="Lanza la bola de energía hacia el agujero de gusano. Los planetas la atraen con su gravedad. Tienes 3 tiros por hoyo.",HINT="Arrastra desde la bola hacia atrás y suelta";
let b,hole,pl,drag,shots,moving;
function lvl(){b={x:300,y:780,vx:0,vy:0};hole={x:K.rnd(100,500),y:K.rnd(120,220)};pl=[];for(let i=0;i<Math.min(3,1+Math.floor(score/3));i++)pl.push({x:K.rnd(110,490),y:K.rnd(330,600),m:K.rnd(30,50)});shots=3;moving=0;}
function init(){lvl();drag=null;}
cv.addEventListener('pointerdown',e=>{if(live()&&!moving)drag=K.pos(e);});
addEventListener('pointerup',()=>{if(!drag||!ptr&&!drag.p)return;const q=drag.p||drag;const dx=drag.x-(q.x),dy=drag.y-(q.y);drag=null;if(Math.hypot(dx,dy)<10)return;b.vx=dx*3;b.vy=dy*3;moving=1;shots--;K.sfx('shoot');});
K.on('Space',()=>{if(live()&&!moving){b.vx=(hole.x-b.x)*.9;b.vy=(hole.y-b.y)*.9;moving=1;shots--;K.sfx('shoot');}});
function update(dt){if(drag&&ptr)drag.p={x:ptr.x,y:ptr.y};if(!moving)return;for(let s=0;s<4;s++){const h=dt/4;for(const p of pl){const dx=p.x-b.x,dy=p.y-b.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2);if(d<p.m){b.vx=b.vy=0;moving=0;K.sfx('hit');end();return;}const g=p.m*9000/d2;b.vx+=dx/d*g*h*60;b.vy+=dy/d*g*h*60;}b.x+=b.vx*h;b.y+=b.vy*h;if(Math.hypot(b.x-hole.x,b.y-hole.y)<24){score++;moving=0;K.sfx('win');K.burst(hole.x,hole.y,20,[PK,BL],200,.5,4);setTimeout(()=>live()&&lvl(),500);return;}}if(b.x<-40||b.x>640||b.y<-40||b.y>900){moving=0;K.sfx('hit');end();}}
function end(){if(shots<=0){over();return;}b={x:300,y:780,vx:0,vy:0};}
function draw(){bd();if(!b)return;cir(hole.x,hole.y,26,PK,'rgba(0,0,0,.8)',4);cir(hole.x,hole.y,14+Math.sin(t*5)*3,BL,null,2);for(const p of pl){cir(p.x,p.y,p.m,OR,'#3a1d5a',3);cir(p.x,p.y,p.m*2.2,'rgba(255,159,67,.15)',null,2);}cir(b.x,b.y,10,null,YE);if(drag&&drag.p){ln(b.x,b.y,b.x+(drag.x-drag.p.x),b.y+(drag.y-drag.p.y),'rgba(255,224,102,.7)',3);}hud('⛳ '+score+'   Tiros: '+shots);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
