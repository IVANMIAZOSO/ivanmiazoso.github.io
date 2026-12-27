// Clasifica frutas tropicales — juego de la página Juegos de la Selva. Código propio.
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

const CF='"Fredoka","Baloo 2",sans-serif',INK='#122b1e',RD='#e63946',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#219ebc',WH='#f6fff4',PU='#7b2cbf',OR='#f77f00',MAIN='#1b6b3a',ACC='#ffb703';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#0f3d28');g.addColorStop(.45,'#1d6b42');g.addColorStop(.78,'#40916c');g.addColorStop(1,'#1b4332');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.14;ctx.fillStyle='#ffe66d';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(60+i*150,-20);ctx.lineTo(130+i*150,-20);ctx.lineTo(250+i*150,880);ctx.lineTo(150+i*150,880);ctx.fill();}ctx.restore();
 ctx.strokeStyle='#2d6a4f';ctx.lineWidth=14;for(const x of [16,584]){ctx.beginPath();ctx.moveTo(x,-10);ctx.lineTo(x,870);ctx.stroke();ctx.strokeStyle='#52b788';ctx.lineWidth=4;for(let y=40;y<860;y+=80){ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x+8,y);ctx.stroke();}ctx.strokeStyle='#2d6a4f';ctx.lineWidth=14;}
 ctx.fillStyle='#14532d';for(const [x,y,r] of [[30,20,62],[120,10,50],[570,22,64],[480,8,48],[40,840,56],[560,845,58]]){cir(x,y,r,null,'#14532d');cir(x+14,y+8,r*.7,null,'#2d6a4f');}
 ctx.strokeStyle='#52b788';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-10,36);ctx.quadraticCurveTo(180,95,330,26);ctx.quadraticCurveTo(470,88,610,28);ctx.stroke();}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(8,30,18,.30)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(246,255,244,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#1b6b3a',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],'#f6fff4',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
const SLUG="clasifica-frutas-selva",NAME="Clasifica frutas tropicales",EMO="🍌",UNIT="aciertos",TIP="Decide rápido antes de que se acabe el tiempo.",INTRO="Separa plátanos a la izquierda y cocos a la derecha para preparar la mochila del explorador.",HINT="Toca izquierda o derecha";
let cur,lives,tm,maxT,fb;
function ni(){cur=Math.random()<.5?0:1;maxT=Math.max(1.6,3.6-score*.06);tm=maxT;}
function init(){lives=3;fb=0;ni();}
function pick(k){if(!live())return;if(k===cur){score++;K.sfx('coin');fb=1;}else{lives--;K.sfx('hit');fb=-1;if(lives<=0){over();return;}}ni();}
onTap(p=>{pick(p.x<300?0:1);});
K.on('ArrowLeft',()=>pick(0));K.on('ArrowRight',()=>pick(1));
let dtm=0;
function update(dt){tm-=dt;fb*=.9;if(tm<=0){lives--;K.sfx('hit');if(lives<=0){over();return;}ni();}
 if(K.demo){dtm+=dt;if(dtm>1){dtm=0;pick(cur);}}}
function draw(){bd();box(170,170,260,250,fb>0.3?TL:fb<-0.3?RD:INK,WH,6);emo(cur?"🥥":"🍌",300,300,140);
 rct(100,440,400,16,WH,null,0,8);rct(100,440,400*clamp(tm/maxT,0,1),16,tm<.8?RD:YE,null,0,8);
 box(30,560,260,220,MAIN,WH,5);emo("🧺",160,650,90);tx("Plátanos",160,745,30,INK);
 box(310,560,260,220,ACC,WH,5);emo("🎒",440,650,90);tx("Cocos",440,745,30,INK);
 tx('❤'.repeat(Math.max(0,lives)),300,130,34,WH);hud("🍌"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
