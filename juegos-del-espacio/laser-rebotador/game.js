// Láser Rebotador — juego de la página Juegos del Espacio. Código propio.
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
const SLUG="laser-rebotador",NAME="Láser Rebotador",EMO="🔦",UNIT="dianas",TIP="El láser rebota en las paredes laterales: usa los rebotes para esquivar los bloques.",INTRO="Apunta el cañón y dispara un láser que rebota en las paredes. Acierta en la diana sin tocar los bloques. Tienes 3 fallos.",HINT="Arrastra para apuntar y suelta para disparar";
let ang,tg,bl,lv,path,sh,aim;
function lvl(){tg={x:K.rnd(80,520),y:K.rnd(140,300)};bl=[];for(let i=0;i<Math.min(5,1+Math.floor(score/2));i++)bl.push({x:K.rnd(60,480),y:K.rnd(340,600),w:K.rnd(60,120),h:24});path=null;}
function init(){lv=3;ang=-Math.PI/2;aim=0;lvl();}
function trace(){let x=300,y=800,dx=Math.cos(ang),dy=Math.sin(ang),pts=[[x,y]];for(let s=0;s<1600;s++){x+=dx*2;y+=dy*2;if(x<10||x>590){dx=-dx;pts.push([x,y]);}if(y<10)return{pts:pts.concat([[x,y]]),hit:0};if(Math.hypot(x-tg.x,y-tg.y)<26)return{pts:pts.concat([[x,y]]),hit:1};for(const b of bl)if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)return{pts:pts.concat([[x,y]]),hit:0};}return{pts,hit:0};}
cv.addEventListener('pointerdown',()=>{if(live())aim=1;});
addEventListener('pointerup',()=>{if(!live()||!aim||lv<=0)return;aim=0;const r=trace();path=r.pts;sh=.6;K.sfx('shoot');if(r.hit){score++;K.sfx('win');K.burst(tg.x,tg.y,20,[GR,YE],200,.5,4);setTimeout(()=>live()&&lvl(),500);}else{lv--;K.sfx('hit');if(lv<=0)setTimeout(over,500);}});
K.on('Space',()=>{if(live()){aim=1;dispatchEvent(new Event('pointerup'));}});
function update(dt){if(K.down('ArrowLeft'))ang-=1.5*dt;if(K.down('ArrowRight'))ang+=1.5*dt;if(ptr&&aim)ang=Math.atan2(Math.min(ptr.y,780)-800,ptr.x-300);ang=K.clamp(ang,-3.0,-.14);if(sh>0)sh-=dt;}
function draw(){bd();if(!tg)return;cir(tg.x,tg.y,26,GR,'rgba(125,255,154,.25)',3);cir(tg.x,tg.y,10,null,GR);for(const b of bl)box(b.x,b.y,b.w,b.h,PK,'rgba(255,90,214,.2)',3);ln(300,800,300+Math.cos(ang)*60,800+Math.sin(ang)*60,YE,10);for(let i=1;i<8;i++)cir(300+Math.cos(ang)*(60+i*22),800+Math.sin(ang)*(60+i*22),2,null,'rgba(255,224,102,.6)');if(path&&sh>0){sty(PK,4);glow(PK,20);ctx.beginPath();path.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.stroke();ctx.shadowBlur=0;}cir(300,810,30,BL,'#1b1640',3);hud('🎯 '+score+'   '+'❤'.repeat(Math.max(0,lv)));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
