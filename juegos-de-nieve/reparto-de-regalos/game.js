// Reparto de Regalos — juego de la página Juegos de Nieve. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Varela Round",Sniglet,"Lilita One",sans-serif',NV='#1d3557',RD='#e63946',GN='#2a9d8f',GD='#f4a261',IC='#8ecae6',WH='#ffffff',YE='#ffd166',PK='#ff8fab',BL='#4895ef',GR='#2a9d8f',OR='#f4a261';
const SN=[];for(let i=0;i<70;i++)SN.push([(i*137.5)%600,(i*263.1)%860,1.5+(i%3)]);
function sky(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#cfe9ff');g.addColorStop(1,'#f4fbff');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#b7d4ec';ctx.beginPath();ctx.moveTo(-20,560);ctx.lineTo(90,420);ctx.lineTo(180,520);ctx.lineTo(300,380);ctx.lineTo(420,510);ctx.lineTo(520,430);ctx.lineTo(640,540);ctx.lineTo(640,900);ctx.lineTo(-20,900);ctx.fill();ctx.fillStyle='#fff';[[90,420],[300,380],[520,430]].forEach(p=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-30,p[1]+38);ctx.lineTo(p[0]+30,p[1]+38);ctx.fill();});}
function snow(){ctx.fillStyle='#fff';for(const s of SN){const y=(s[1]+t*20*s[2])%860,x=(s[0]+Math.sin(t+s[1])*12+600)%600;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x,y,s[2],0,7);ctx.fill();}ctx.globalAlpha=1;}
function bd(){sky();ctx.fillStyle='#ffffff';ctx.fillRect(-20,600,640,300);ctx.fillStyle='rgba(142,202,230,.25)';ctx.fillRect(-20,600,640,6);snow();}
function bdp(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#d8eeff');g.addColorStop(1,'#ffffff');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);snow();}
function sty(c,w){ctx.strokeStyle=c||NV;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
function cir(x,y,r,col,fill,w){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function rrp(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(12,w/3,h/3);ctx.fillStyle='rgba(29,53,87,.12)';rrp(x+3,y+4,w,h,r);ctx.fill();rrp(x,y,w,h,r);ctx.fillStyle=fill||'#fff';ctx.fill();if(col){sty(col,lw||3);ctx.stroke();}}
function cap(x,y,w){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x+w/2,y,w/2+3,9,0,Math.PI,0);ctx.fill();}
function snowman(x,y,s,col){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);cir(0,0,26,'#9ec5e0','#fff',3);cir(0,-36,18,'#9ec5e0','#fff',3);cir(-6,-40,2.5,null,NV);cir(6,-40,2.5,null,NV);ctx.fillStyle=OR;ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(14,-33);ctx.lineTo(0,-31);ctx.fill();ctx.fillStyle=col||RD;ctx.fillRect(-16,-24,32,7);ctx.fillRect(-20,-58,40,6);ctx.fillRect(-12,-76,24,20);ctx.restore();}
function tree(x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#7a4e2d';ctx.fillRect(-6,0,12,16);ctx.fillStyle=GN;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(0,-70+i*22);ctx.lineTo(32-i*4+i*8,4-(2-i)*22+i*0);ctx.lineTo(-32+i*4-i*8,4-(2-i)*22);ctx.fill();}ctx.restore();}
function gift(x,y,w,col){box(x-w/2,y-w/2,w,w,null,col||RD);ctx.fillStyle=YE;ctx.fillRect(x-w*.09,y-w/2,w*.18,w);ctx.fillRect(x-w/2,y-w*.09,w,w*.18);cir(x-w*.15,y-w/2,w*.14,YE,null,3);cir(x+w*.15,y-w/2,w*.14,YE,null,3);}
function flake(x,y,r,col,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);sty(col||BL,Math.max(2,r/6));for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-r);ctx.moveTo(0,-r*.55);ctx.lineTo(r*.25,-r*.8);ctx.moveTo(0,-r*.55);ctx.lineTo(-r*.25,-r*.8);ctx.stroke();}ctx.restore();}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||NV,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){ctx.fillStyle='rgba(255,255,255,.75)';rrp(70,(y||54)-34,460,46,23);ctx.fill();tx(s,300,y||54,28,NV);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,GN,BL,GD][i%4],'#fff',4);tx(o,x+w/2,y+(h||90)/2+11,30,NV);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="reparto-de-regalos",NAME="Reparto de Regalos",EMO="🎁",UNIT="regalos",TIP="El regalo sigue avanzando mientras cae: suéltalo un poco antes de llegar a la chimenea.",INTRO="Vuelas en trineo sobre los tejados. Toca para soltar un regalo y que caiga justo dentro de cada chimenea. Tres fallos y se acaba.",HINT="Toca o Espacio";
let hs,gs,sp,miss;
function init(){hs=[];gs=[];sp=0;miss=0;}
function drop(){if(live()){gs.push({x:160,y:170,vy:0,vx:0});K.sfx('click');}}
onTap(drop);K.on('Space',drop);
function update(dt){const v=170+score*5;sp-=dt;if(sp<=0){sp=K.rnd(1.3,2.2)*170/v;hs.push({x:660,w:K.rnd(110,170),h:K.rnd(140,260),c:K.rnd(.3,.7)});}for(const h of hs)h.x-=v*dt;hs=hs.filter(h=>h.x>-200);
 for(const g of gs){g.vy+=900*dt;g.y+=g.vy*dt;const h=hs.find(h=>g.x>h.x&&g.x<h.x+h.w);if(h){const cx=h.x+h.w*h.c,top=860-h.h;if(g.y>=top-60&&Math.abs(g.x-cx)<22&&!g.d){g.d=1;score++;K.sfx('coin');K.burst(cx,top-60,14,[YE,RD],180,.5,5);}else if(g.y>=top&&!g.d){g.d=1;miss++;K.sfx('hit');if(miss>=3){over();return;}}}else if(g.y>860&&!g.d){g.d=1;miss++;K.sfx('hit');if(miss>=3){over();return;}}}gs=gs.filter(g=>!g.d);}
function draw(){sky();snow();for(const h of hs){const top=860-h.h;box(h.x,top,h.w,h.h+20,null,'#e9c46a');ctx.fillStyle='#fff';ctx.fillRect(h.x,top,h.w,10);const cx=h.x+h.w*h.c;box(cx-20,top-60,40,60,null,'#b5523b');cap(cx-20,top-60,40);for(let k=0;k<2;k++)box(h.x+16+k*(h.w-50),top+40,30,30,null,YE);}for(const g of gs)gift(g.x,g.y,26,GN);const sy=170+Math.sin(t*3)*6;box(110,sy-10,90,34,null,RD);ln(100,sy+30,210,sy+30,GD,4);K.text(ctx,'🦌',250,sy+18,40,NV,'center');hud('🎁 '+score+'   ✖ '+miss+'/3');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
