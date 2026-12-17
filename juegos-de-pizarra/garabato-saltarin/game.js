// Garabato Saltarín — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="garabato-saltarin",NAME="Garabato Saltarín",EMO="〰️",UNIT="metros",TIP="Muévete a los lados para caer sobre las rayas. Las rayas amarillas te impulsan muchísimo.",INTRO="Un garabato de tiza rebota sobre las rayas de la pizarra. Muévelo a izquierda y derecha para caer siempre en otra raya y subir lo más alto posible.",HINT="Arrastra o usa ← →";
let m,pl,cam,top;
function init(){m={x:300,y:700,vy:-700};pl=[];cam=0;top=700;for(let y=780;y>-600;y-=K.rnd(70,110))pl.push({x:K.rnd(60,540),y,b:Math.random()<.08,mv:Math.random()<.15?K.rnd(40,90):0});}
function update(dt){if(K.down('ArrowLeft'))m.x-=330*dt;else if(K.down('ArrowRight'))m.x+=330*dt;else if(ptr)m.x+=K.clamp(ptr.x-m.x,-420*dt,420*dt);if(m.x<-20)m.x=620;if(m.x>620)m.x=-20;
 m.vy+=1300*dt;const py=m.y;m.y+=m.vy*dt;pl.forEach(p=>{if(p.mv)p.x+=Math.sin(t*1.5+p.y)*p.mv*dt;if(m.vy>0&&py+18<=p.y&&m.y+18>=p.y&&Math.abs(m.x-p.x)<50){m.vy=p.b?-1250:-760;K.sfx(p.b?'power':'jump');}});
 if(m.y<top)top=m.y;if(m.y-380<cam)cam=m.y-380;score=Math.max(score,Math.floor((700-top)/20));const hi=Math.min(...pl.map(p=>p.y));if(hi>cam-200)pl.push({x:K.rnd(60,540),y:hi-K.rnd(80,Math.min(150,90+score*.3)),b:Math.random()<.08,mv:Math.random()<Math.min(.5,.15+score*.002)?K.rnd(40,100):0});pl=pl.filter(p=>p.y<cam+900);if(m.y>cam+900)over();}
function draw(){bd();if(!m)return;ctx.save();ctx.translate(0,-cam);pl.forEach(p=>ln(p.x-48,p.y,p.x+48,p.y+Math.sin(p.x)*3,p.b?YE:WH,6));sty(PK,5);ctx.beginPath();for(let a=0;a<14;a+=.3){const r=4+a*1.3;ctx.lineTo(m.x+Math.cos(a+t*6)*r,m.y+Math.sin(a+t*6)*r);}ctx.stroke();ctx.restore();hud(score+' m');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
