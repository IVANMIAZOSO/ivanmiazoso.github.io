// Tiza Ninja — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="tiza-ninja",NAME="Tiza Ninja",EMO="🥷",UNIT="cortes",TIP="Corta las figuras deslizando el dedo por encima, pero nunca cortes los borradores. Si se te caen 3 figuras, se acaba.",INTRO="Lanzan figuras de tiza al aire: círculos, estrellas y triángulos. Desliza rápido el dedo (o el ratón con el botón pulsado) para cortarlas. ¡Cuidado con los borradores!",HINT="Desliza para cortar";
let ob,sp,lv,tr,dn;
function init(){ob=[];sp=.6;lv=3;tr=[];}
cv.addEventListener('pointerdown',e=>{dn=1;tr=[K.pos(e)];});cv.addEventListener('pointermove',e=>{if(!dn||!live())return;const q=K.pos(e),l=tr[tr.length-1];tr.push(q);if(tr.length>12)tr.shift();if(!l)return;ob.forEach(o=>{if(o.cut)return;const d=Math.hypot(q.x-o.x,q.y-o.y);if(d<o.r+10&&Math.hypot(q.x-l.x,q.y-l.y)>8){o.cut=1;if(o.bad){K.sfx('boom');K.shake(10,.4);over();}else{score++;K.sfx('pop');K.burst(o.x,o.y,10,[o.c,WH],180,.4,4);}}});});addEventListener('pointerup',()=>{dn=0;tr=[];});
function update(dt){sp-=dt;if(sp<=0){sp=Math.max(.35,.9-score*.01);const n=K.ri(1,score>15?3:2);for(let i=0;i<n;i++){const bad=Math.random()<.18;ob.push({x:K.rnd(100,500),y:900,vx:K.rnd(-120,120),vy:-K.rnd(760,960),r:bad?34:K.rnd(28,40),bad,k:K.ri(0,2),c:[YE,PK,BL,GR][K.ri(0,3)],a:0});}}
 ob.forEach(o=>{o.vy+=900*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=dt*3;if(!o.cut&&!o.bad&&o.vy>0&&o.y>900&&!o.lost){o.lost=1;lv--;K.sfx('hit');if(lv<=0)over();}});ob=ob.filter(o=>o.y<950&&!(o.cut&&!o.bad));}
function draw(){bd();if(!ob)return;ob.forEach(o=>{ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a);if(o.bad){box(-34,-16,68,32,BL,'rgba(154,216,255,.35)');}else if(o.k===0)cir(0,0,o.r,o.c,'rgba(255,255,255,.05)',5);else if(o.k===1){sty(o.c,5);ctx.beginPath();for(let i=0;i<10;i++){const r=i%2?o.r*.45:o.r;ctx.lineTo(Math.cos(i*Math.PI/5)*r,Math.sin(i*Math.PI/5)*r);}ctx.closePath();ctx.stroke();}else{sty(o.c,5);ctx.beginPath();for(let i=0;i<3;i++)ctx.lineTo(Math.cos(i*2.094)*o.r,Math.sin(i*2.094)*o.r);ctx.closePath();ctx.stroke();}ctx.restore();});if(tr.length>1){sty(WH,6);ctx.beginPath();tr.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.stroke();}hud('🥷 '+score+'   '+'❤'.repeat(lv));}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
