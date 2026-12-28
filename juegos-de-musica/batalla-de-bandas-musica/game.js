// Batalla de bandas — juego de la página Juegos de Música. Código propio.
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

const CF='"Bungee","Outfit",sans-serif',INK='#17122b',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffaf0',PU='#7b2cbf',OR='#f08a24',MAIN='#e83e8c',ACC='#ffcf33';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,18);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function bd(){const g=ctx.createLinearGradient(0,0,600,860);g.addColorStop(0,'#160f3d');g.addColorStop(.55,'#3b1260');g.addColorStop(1,'#8e1d5b');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.13;for(let i=0;i<4;i++){const x=60+i*160,sw=Math.sin(t*.8+i*1.7)*120;poly([[x-12,0],[x+12,0],[x+sw+110,860],[x+sw-110,860]],i%2?'#ffe066':'#5ef2e0');}ctx.restore();
 ctx.strokeStyle='rgba(255,255,255,.13)';ctx.lineWidth=2;for(let k=0;k<5;k++){ctx.beginPath();for(let x=-20;x<=620;x+=20){const y=180+k*14+Math.sin(x/110+t*.6)*18;x<0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();}
 const notes=['♪','♫','♩','♬'];ctx.font='42px sans-serif';ctx.textAlign='center';for(let i=0;i<12;i++){ctx.fillStyle=i%2?'rgba(255,207,51,.28)':'rgba(94,242,224,.28)';const y=860-((i*97+t*(18+i%4*6))%900);ctx.fillText(notes[i%4],(i*151+40)%600,y);}
 for(let i=0;i<20;i++){const h=40+Math.abs(Math.sin(t*3+i*.8))*90;ctx.fillStyle=i%3===0?'rgba(255,207,51,.35)':i%3===1?'rgba(255,94,168,.38)':'rgba(94,242,224,.32)';ctx.fillRect(i*30+2,860-h,24,h);}}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#252044','#17122b',4,10);rct(x,gy+gap,90,880-gy-gap,'#252044','#17122b',4,10);
 for(let y=30;y<gy-20;y+=70){cir(x+45,y,27,'#ff5fa8','#3d3566',3);cir(x+45,y,10,null,'#5ef2e0');}
 for(let y=gy+gap+40;y<860;y+=70){cir(x+45,y,27,'#ff5fa8','#3d3566',3);cir(x+45,y,10,null,'#5ef2e0');}
 rct(x-6,gy-24,102,24,'#ffcf33','#17122b',4,8);rct(x-6,gy+gap,102,24,'#ffcf33','#17122b',4,8);}
const SLUG="batalla-de-bandas-musica",NAME="Batalla de bandas",EMO="🥁",UNIT="racha",TIP="Batería vence a Guitarra, Guitarra a Micro y Micro a Batería.",INTRO="Elige instrumento en cada ronda de la batalla de bandas y encadena la mayor racha posible.",HINT="Toca tu jugada";
const EM=["🥁", "🎸", "🎤"],NM=["Batería", "Guitarra", "Micro"];
let me,foe,res,streak,lives,wait;
function init(){me=-1;foe=-1;res='Elige tu jugada';streak=0;lives=3;wait=0;}
function play(k){if(!live()||wait>0)return;me=k;foe=K.ri(0,2);if(me===foe){res='Empate';K.sfx('click');}else if((me+1)%3===foe){streak++;score=Math.max(score,streak);res='¡Ganas! Racha '+streak;K.sfx('coin');}else{lives--;streak=0;res='Pierdes';K.sfx('hit');if(lives<=0){wait=1;setTimeout(over,800);return;}}wait=.7;}
onTap(p=>{const i=hitBtn(p,3,650,130);if(i>=0)play(i);});
function update(dt){if(wait>0)wait-=dt;if(K.demo&&wait<=0&&Math.random()<.02)play(K.ri(0,2));}
function draw(){bd();box(60,170,480,170,ACC,WH,5);tx("La banda rival",300,215,28,INK);if(foe>=0)emo(EM[foe],300,285,100);else tx('?',300,290,80,INK);
 box(60,400,480,170,MAIN,WH,5);tx('Tú',300,445,28,INK);if(me>=0)emo(EM[me],300,515,100);else tx('?',300,520,80,INK);
 tx(res,300,615,34,WH);
 for(let i=0;i<3;i++){const w=(560-28)/3,x=20+i*(w+14);box(x,650,w,130,[RD,TL,BL][i],'#fffdf6',4);emo(EM[i],x+w/2,700,64);tx(NM[i],x+w/2,760,24,INK);}
 tx('❤'.repeat(Math.max(0,lives)),300,125,32,WH);hud("🥁"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
