// Mitad Exacta — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="mitad-exacta",NAME="Mitad Exacta",EMO="✂️",UNIT="puntos",TIP="Corta la figura con un trazo recto para dejar dos trozos lo más iguales posible. 50 % y 50 % es la perfección. 8 figuras.",INTRO="Desliza el dedo de lado a lado para cortar la figura de tiza en dos. Te decimos qué porcentaje tiene cada trozo: cuanto más se acerquen al 50 %, más puntos.",HINT="Desliza para cortar";
let poly,a,res,rn,wait;
function shape(){const n=K.ri(3,7),pts=[];const cx=300,cy=430;for(let i=0;i<n;i++){const ang=i*2*Math.PI/n+K.rnd(-.3,.3),r=K.rnd(120,210);pts.push([cx+Math.cos(ang)*r,cy+Math.sin(ang)*r]);}poly=pts;res=null;wait=0;}
function init(){rn=1;shape();}
function area(P){let s=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];s+=p[0]*q[1]-q[0]*p[1];}return Math.abs(s)/2;}
function clip(P,A,B,side){const out=[];const f=p=>((B.x-A.x)*(p[1]-A.y)-(B.y-A.y)*(p[0]-A.x))*side;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],fp=f(p),fq=f(q);if(fp>=0)out.push(p);if(fp*fq<0){const k=fp/(fp-fq);out.push([p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]);}}return out;}
cv.addEventListener('pointerdown',e=>{if(live()&&!wait)a=K.pos(e);});addEventListener('pointerup',()=>{if(!a||!ptr||!live()){a=null;return;}const A=a,B=ptr;a=null;if(Math.hypot(B.x-A.x,B.y-A.y)<60)return;const t1=area(clip(poly,A,B,1)),T=area(poly);if(t1<1||t1>T-1){res={msg:'No has cortado la figura',p:0};K.sfx('hit');return;}const p1=Math.round(t1/T*100),p2=100-p1;const pts=Math.max(0,100-Math.abs(p1-50)*4);score+=pts;res={msg:p1+' % · '+p2+' %  → +'+pts,A,B};K.sfx(pts>90?'win':'coin');wait=1;setTimeout(()=>{if(state!=='play')return;rn++;if(rn>8)over();else shape();},1300);});
function update(dt){}
function draw(){bd();if(!poly)return;sty(YE,5);ctx.fillStyle='rgba(255,230,128,.12)';ctx.beginPath();poly.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();ctx.stroke();if(a&&ptr)ln(a.x,a.y,ptr.x,ptr.y,PK,4);if(res&&res.A){const dx=res.B.x-res.A.x,dy=res.B.y-res.A.y;ln(res.A.x-dx*3,res.A.y-dy*3,res.B.x+dx*3,res.B.y+dy*3,PK,4);}if(res)tx(res.msg,300,760,34,WH);tx('Figura '+Math.min(rn,8)+'/8',300,130,26,WH);hud('✂️ '+score,80);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
