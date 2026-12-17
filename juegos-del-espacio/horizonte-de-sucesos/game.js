// Horizonte de Sucesos — juego de la página Juegos del Espacio. Código propio.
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
const SLUG="horizonte-de-sucesos",NAME="Horizonte de Sucesos",EMO="🕳️",UNIT="cristales",TIP="Cuanto más cerca del centro, más fuerte tira. Recoge rápido y aléjate.",INTRO="Un agujero negro tira de tu nave hacia el centro. Recoge cristales de energía sin cruzar el horizonte de sucesos.",HINT="Arrastra o flechas";
let p,cr,v;
function init(){p={x:300,y:750};v={x:0,y:0};cr=[];for(let i=0;i<3;i++)nc();}
function nc(){const a=K.rnd(0,6.28),r=K.rnd(150,330);cr.push({x:300+Math.cos(a)*r,y:450+Math.sin(a)*r});}
function update(dt){let ax=0,ay=0;if(K.down('ArrowLeft'))ax-=1;if(K.down('ArrowRight'))ax+=1;if(K.down('ArrowUp'))ay-=1;if(K.down('ArrowDown'))ay+=1;if(ptr){const dx=ptr.x-p.x,dy=ptr.y-p.y,d=Math.hypot(dx,dy)||1;if(d>8){ax=dx/d;ay=dy/d;}}v.x+=ax*700*dt;v.y+=ay*700*dt;const dx=300-p.x,dy=450-p.y,d=Math.hypot(dx,dy),g=(90000+score*4000)/(d*d+2000)*60;v.x+=dx/d*g*dt;v.y+=dy/d*g*dt;v.x*=.97;v.y*=.97;p.x=K.clamp(p.x+v.x*dt,15,585);p.y=K.clamp(p.y+v.y*dt,90,845);
 for(const c of cr)if(Math.hypot(c.x-p.x,c.y-p.y)<28){c.d=1;score++;K.sfx('coin');K.burst(c.x,c.y,10,[BL,PK],160,.4,4);}cr=cr.filter(c=>!c.d);while(cr.length<3)nc();if(d<62){K.sfx('lose');over();}}
function draw(){bd();for(let i=5;i>0;i--)cir(300,450,40+i*28,`rgba(255,90,214,${.05*i})`,null,2);cir(300,450,62,OR,'#000',4);for(const c of cr){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(t);box(-9,-9,18,18,BL,'rgba(95,243,255,.5)',2);ctx.restore();}if(p)ship(p.x,p.y,Math.atan2(v.y,v.x)+Math.PI/2,YE,.8);hud('💎 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
