// Boletos Premiados — juego de la página Juegos del Circo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
function sty(c,w){ctx.strokeStyle=c||INK;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
function cir(x,y,r,col,fill,w){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function ell(x,y,rx,ry,fill,col,w,rot){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function poly(pts,fill,col,w){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function rrp(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function rct(x,y,w,h,fill,col,lw,r){rrp(x,y,w,h,r==null?10:r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,lw||3);ctx.stroke();}}
function star(x,y,r,fill,col,n,rot){n=n||5;ctx.beginPath();for(let i=0;i<n*2;i++){const a=(rot||-.5*Math.PI)+i*Math.PI/n,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,3);ctx.stroke();}}
function emo(s,x,y,size){ctx.font=size+'px "Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||INK,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null,down=false,rel=null;
cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);down=true;});
cv.addEventListener('pointermove',e=>{if(down||e.pointerType==='mouse')ptr=K.pos(e);});
addEventListener('pointerup',e=>{if(down&&rel)rel(ptr);down=false;});
function onUp(fn){rel=fn;}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function shuf(a){for(let i=a.length-1;i>0;i--){const j=K.ri(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}

const CF='"Boogaloo","Baloo 2","Lilita One",sans-serif',INK='#2b1b4a',RD='#e63946',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3a86ff',WH='#fffdf6',PU='#7b2cbf',OR='#ff9f1c';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#3b1d6e');g.addColorStop(1,'#6a3093');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.10;for(let i=0;i<9;i++){ctx.fillStyle=i%2?'#ffd166':'#ffffff';ctx.beginPath();ctx.moveTo(300,300);ctx.arc(300,300,900,-Math.PI/2+i*Math.PI/9,-Math.PI/2+(i+1)*Math.PI/9);ctx.fill();}ctx.restore();
 ctx.fillStyle='#c9a26b';ctx.beginPath();ctx.ellipse(300,800,360,110,0,0,7);ctx.fill();ctx.fillStyle='#b98f58';ctx.beginPath();ctx.ellipse(300,800,300,80,0,0,7);ctx.fill();
 for(let i=0;i<14;i++){const x=20+i*44,y=14+Math.sin(i*.5)*6;ln(x-22,y-8,x+22,y+8,'#ffd166',2);ctx.fillStyle=[RD,YE,TL,PK][i%4];ctx.beginPath();ctx.moveTo(x-9,y);ctx.lineTo(x+9,y);ctx.lineTo(x,y+18);ctx.fill();}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(16,w/3,h/3);ctx.fillStyle='rgba(20,8,40,.25)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||RD,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,253,246,.92)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty(YE,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fffdf6',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function clown(x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);cir(0,0,34,'#5a3a1a','#ffe3c4',3);cir(-30,-12,12,null,PK);cir(30,-12,12,null,PK);cir(-12,-6,4,null,INK);cir(12,-6,4,null,INK);cir(0,4,8,null,RD);sty(RD,4);ctx.beginPath();ctx.arc(0,10,16,.2*Math.PI,.8*Math.PI);ctx.stroke();ctx.fillStyle=BL;ctx.beginPath();ctx.moveTo(-34,-22);ctx.quadraticCurveTo(0,-70,34,-22);ctx.fill();cir(0,-50,8,null,YE);ctx.restore();}
const SLUG="boletos-premiados",NAME="Boletos Premiados",EMO="🎫",UNIT="premios",TIP="Compara cada boleto con el número ganador cifra a cifra, empezando por la izquierda.",INTRO="En el sorteo del circo sale un número ganador. Toca todos los boletos que tengan ese mismo número. ¡Cuidado con los que se parecen mucho!",HINT="Toca los boletos ganadores";
let win,bs,found,need,lv,tm;
function nr(){win=K.ri(100,999);bs=[];need=K.ri(2,4);const idx=shuf([...Array(12).keys()]).slice(0,need);for(let i=0;i<12;i++){let n;if(idx.includes(i))n=win;else{do{n=Math.random()<.6?Number(String(win).split('').map((c,k)=>Math.random()<.5?c:String(K.ri(0,9))).join('')):K.ri(100,999);}while(n===win||n<100);}bs.push({n,ok:0});}found=0;tm=Math.max(6,14-score*.4);}
function init(){lv=3;nr();}
onTap(p=>{for(let i=0;i<12;i++){const x=30+(i%3)*185,y=250+Math.floor(i/3)*120;if(p.x>x&&p.x<x+170&&p.y>y&&p.y<y+100){const b=bs[i];if(b.ok)return;if(b.n===win){b.ok=1;found++;score++;K.sfx('coin');if(found===need){K.sfx('win');nr();}}else{b.bad=1;lv--;K.sfx('hit');if(lv<=0)over();}return;}}});
function update(dt){tm-=dt;if(tm<=0){lv--;K.sfx('hit');if(lv<=0)over();else nr();}}
function draw(){bd();box(120,110,360,110,YE,RD,5);tx('Número ganador',300,150,24,WH);tx(String(win),300,205,54,YE);
 bs.forEach((b,i)=>{const x=30+(i%3)*185,y=250+Math.floor(i/3)*120;box(x,y,170,100,b.ok?TL:b.bad?RD:YE,b.ok?'#d8fff6':WH,4);tx(String(b.n),x+85,y+66,44,INK);});
 tx('Encontrados '+found+'/'+need+'   ⏱ '+Math.ceil(tm),300,800,28,WH);hud('🎫 '+score+'   '+'❤'.repeat(Math.max(0,lv)));}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
