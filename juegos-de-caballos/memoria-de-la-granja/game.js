// Memoria de la granja — juego de la página Juegos de la Granja. Código propio.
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

const CF='"Baloo 2","Fredoka",sans-serif',INK='#3b2412',RD='#d62828',YE='#ffd166',TL='#70c1b3',PK='#f4a3b4',BL='#4ea8de',WH='#fffdf5',PU='#9b5de5',OR='#f4a261',MAIN='#c1121f',ACC='#f77f00';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#8ed0f7');g.addColorStop(.62,'#c9ecff');g.addColorStop(.63,'#8bc34a');g.addColorStop(1,'#4f8f2f');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(520,90,46,null,'#ffe066');ctx.save();ctx.globalAlpha=.85;for(const [x,y,s] of [[90,110,1],[300,70,.7],[430,160,.8]]){ctx.fillStyle='#fff';cir(x,y,26*s,null,'#fff');cir(x+28*s,y+6*s,20*s,null,'#fff');cir(x-26*s,y+8*s,18*s,null,'#fff');}ctx.restore();
 ctx.fillStyle='#6aa83a';ctx.beginPath();ctx.moveTo(-20,560);ctx.quadraticCurveTo(150,470,320,550);ctx.quadraticCurveTo(470,620,620,520);ctx.lineTo(620,545);ctx.lineTo(-20,545);ctx.fill();
 ctx.fillStyle='#b3261e';ctx.fillRect(30,470,90,72);poly([[22,472],[75,430],[128,472]],'#7a1a14');rct(60,500,30,42,'#f1e3c6',null,0,3);
 ctx.strokeStyle='#f5e6c8';ctx.lineWidth=5;for(let x=-10;x<640;x+=46){ctx.beginPath();ctx.moveTo(x,826);ctx.lineTo(x,856);ctx.stroke();}ctx.beginPath();ctx.moveTo(-10,834);ctx.lineTo(620,834);ctx.stroke();ctx.beginPath();ctx.moveTo(-10,848);ctx.lineTo(620,848);ctx.stroke();}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(16,w/3,h/3);ctx.fillStyle='rgba(40,20,5,.22)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,253,245,.93)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#c1121f',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fffdf5',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function pillar(x,gy,gap){rct(x,40,90,gy-40,'#c9a26b','#6b4a22',4,6);rct(x-8,gy-22,106,24,'#e0bd7f','#6b4a22',4,6);const y2=gy+gap;rct(x,y2,90,860-y2,'#c9a26b','#6b4a22',4,6);rct(x-8,y2,106,24,'#e0bd7f','#6b4a22',4,6);for(let y=60;y<gy-30;y+=34)ln(x+10,y,x+80,y,'#a8824d',3);for(let y=y2+40;y<850;y+=34)ln(x+10,y,x+80,y,'#a8824d',3);}
const SLUG="memoria-de-la-granja",NAME="Memoria de la granja",EMO="🌾",UNIT="puntos",TIP="Recuerda dónde viste cada animal.",INTRO="Da la vuelta a las cartas y encuentra las parejas de animales y productos de la granja. Cuantas menos jugadas, más puntos.",HINT="Toca las cartas";
const EM=["🐮", "🐷", "🐔", "🐑", "🐴", "🦆", "🐐", "🐰", "🚜", "🌽", "🥕", "🥚"];
let cards,open,lock,moves,pairs;
function init(){const pick=shuf(EM.slice()).slice(0,8);cards=shuf(pick.concat(pick)).map(e=>({e,up:0,ok:0}));open=[];lock=0;moves=0;pairs=0;score=0;}
const CW=140,CH=150,X0=20,Y0=170;
onTap(p=>{if(lock)return;const c=Math.floor((p.x-X0)/CW),r=Math.floor((p.y-Y0)/CH);if(c<0||c>3||r<0||r>3)return;flip(cards[r*4+c]);});
function flip(cd){if(!cd||cd.up||cd.ok||lock)return;cd.up=1;open.push(cd);K.sfx('click');
 if(open.length===2){moves++;lock=1;const [a,b]=open;setTimeout(()=>{if(a.e===b.e){a.ok=b.ok=1;pairs++;score=pairs*10+Math.max(0,30-moves);K.sfx('coin');if(pairs===8){score+=Math.max(0,40-moves);setTimeout(over,600);}}else{a.up=b.up=0;}open=[];lock=0;},650);}}
let dtm=0;
function update(dt){if(!K.demo||lock)return;dtm+=dt;if(dtm<.8)return;dtm=0;const hid=cards.filter(c=>!c.ok&&!c.up);if(!hid.length)return;
 if(open.length===1){const m=hid.find(c=>c.e===open[0].e);flip(m||hid[0]);}else flip(hid[K.ri(0,hid.length-1)]);}
function draw(){bd();cards.forEach((cd,i)=>{const x=X0+(i%4)*CW+8,y=Y0+Math.floor(i/4)*CH+8;if(cd.up||cd.ok){box(x,y,CW-16,CH-16,cd.ok?TL:YE,WH,4);emo(cd.e,x+(CW-16)/2,y+(CH-16)/2,64);}else{box(x,y,CW-16,CH-16,ACC,MAIN,4);emo("🌾",x+(CW-16)/2,y+(CH-16)/2,46);}});
 tx('Jugadas: '+moves+'   Parejas: '+pairs+'/8',300,810,28,WH);hud("🌾"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
