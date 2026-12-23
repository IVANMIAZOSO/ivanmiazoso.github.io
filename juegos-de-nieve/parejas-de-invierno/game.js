// Parejas de Invierno — juego de la página Juegos de Nieve. Código propio.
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
const SLUG="parejas-de-invierno",NAME="Parejas de Invierno",EMO="🧣",UNIT="movimientos",TIP="Recuerda dónde estaba cada dibujo aunque falles.",INTRO="Debajo de las cartas de jersey hay dibujos de invierno. Dales la vuelta de dos en dos y encuentra todas las parejas con los menos movimientos posibles.",HINT="Toca dos cartas";
const E=['⛄','🧣','🧤','🎿','🦌','🎄','☕','❄️'];let cs,op,lock,mv,found;
function init(){cs=[];for(let i=0;i<8;i++)cs.push(i,i);for(let i=cs.length-1;i>0;i--){const j=K.ri(0,i);[cs[i],cs[j]]=[cs[j],cs[i]];}cs=cs.map(v=>({v,u:0,f:0}));op=[];lock=0;mv=0;found=0;}
onTap(p=>{if(lock)return;const c=Math.floor((p.x-30)/135),r=Math.floor((p.y-170)/160);if(c<0||c>3||r<0||r>3)return;const k=cs[r*4+c];if(k.u||k.f)return;k.u=1;op.push(k);K.sfx('click');if(op.length===2){mv++;lock=1;setTimeout(()=>{if(op[0].v===op[1].v){op.forEach(o=>o.f=1);found++;K.sfx('coin');if(found===8){score=Math.max(1,40-mv);K.sfx('win');over();}}else op.forEach(o=>o.u=0);op=[];lock=0;},600);}});
function update(dt){}
function draw(){bdp();if(!cs)return;cs.forEach((k,i)=>{const x=30+(i%4)*135,y=170+Math.floor(i/4)*160;if(k.u||k.f){box(x+5,y+5,125,150,k.f?GN:GD,'#fff',4);K.text(ctx,E[k.v],x+67,y+100,60,NV,'center');}else{box(x+5,y+5,125,150,null,RD);ctx.fillStyle='#fff';for(let j=0;j<5;j++){ctx.beginPath();ctx.moveTo(x+15+j*23,y+70);ctx.lineTo(x+26+j*23,y+82);ctx.lineTo(x+15+j*23,y+94);ctx.lineTo(x+4+j*23,y+82);ctx.fill();}flake(x+67,y+40,14,'#fff',0);}});hud('Movimientos: '+mv+'   Parejas: '+found+'/8');}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
