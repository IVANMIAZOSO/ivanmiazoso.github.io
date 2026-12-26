// Cruza la calle dulce — juego de la página Juegos Dulces. Código propio.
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

const CF='"Pacifico","Fredoka",cursive',INK='#5a2140',RD='#ef476f',YE='#ffd166',TL='#7bdff2',PK='#ff8fab',BL='#b388eb',WH='#fff8fb',PU='#c77dff',OR='#ffb703',MAIN='#ff5d8f',ACC='#9b5de5';
const SPR=[];for(let i=0;i<26;i++)SPR.push([(i*83.7)%600,(i*157.3)%860,i%4]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffd6e8');g.addColorStop(.55,'#ffe9f3');g.addColorStop(1,'#f7c6dd');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#fff';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(i*86+20,0,60,0,Math.PI);ctx.fill();}ctx.restore();
 ctx.save();ctx.globalAlpha=.5;for(const s of SPR){const y=(s[1]+t*12)%880-10;ctx.fillStyle=['#ff8fab','#ffd166','#7bdff2','#c77dff'][s[2]];ctx.save();ctx.translate(s[0],y);ctx.rotate(t+s[0]);ctx.fillRect(-6,-3,12,6);ctx.restore();}ctx.restore();
 ctx.fillStyle='#f3b6cf';ctx.fillRect(-20,830,640,40);ctx.fillStyle='#fff';for(let x=-10;x<640;x+=40){ctx.beginPath();ctx.arc(x+((t*20)%40),830,14,0,Math.PI);ctx.fill();}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(22,w/3,h/3);ctx.fillStyle='rgba(120,30,70,.18)';rrp(x+3,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,248,251,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#ff5d8f',4);ctx.stroke();tx(s,300,(y||64)+3,30,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fff8fb',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function pillar(x,gy,gap){const cane=(y0,y1)=>{ctx.save();ctx.beginPath();ctx.rect(x,y0,90,y1-y0);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(x,y0,90,y1-y0);ctx.fillStyle='#ef476f';for(let y=y0-90;y<y1+90;y+=44){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+90,y-50);ctx.lineTo(x+90,y-28);ctx.lineTo(x,y+22);ctx.fill();}ctx.restore();sty('#b5174a',4);ctx.strokeRect(x,y0,90,y1-y0);};
 cane(40,gy);cane(gy+gap,860);cir(x+45,gy,50,'#b5174a','#ff8fab',4);cir(x+45,gy+gap,50,'#b5174a','#ff8fab',4);}
const SLUG="cruza-la-calle-dulce",NAME="Cruza la calle dulce",EMO="🍪",UNIT="cruces",TIP="Avanza cuando haya hueco.",INTRO="La galleta quiere llegar a casa. Cruza la calle esquivando los coches.",HINT="Desliza, toca o flechas";
let px,py,lanes_;
function nl(){lanes_=[];for(let i=0;i<6;i++){const dir=i%2?1:-1;const sp=(90+i*18+score*12)*dir;const arr=[];const n=2+(i%2);for(let k=0;k<n;k++)arr.push(k*600/n+K.rnd(0,60));lanes_.push({y:680-i*95,sp,arr,e:i%2?"🚗":"🚕"});}px=300;py=790;}
function init(){score=0;nl();}
function mv(dx,dy){if(!live())return;px=clamp(px+dx*60,30,570);py=clamp(py+dy*95,110,790);K.sfx('jump');if(py<=125){score++;K.sfx('win');nl();}}
K.on('ArrowUp',()=>mv(0,-1));K.on('ArrowDown',()=>mv(0,1));K.on('ArrowLeft',()=>mv(-1,0));K.on('ArrowRight',()=>mv(1,0));
let sw0=null;cv.addEventListener('pointerdown',e=>{sw0=K.pos(e);});addEventListener('pointerup',e=>{if(!sw0)return;const p=K.pos(e),dx=p.x-sw0.x,dy=p.y-sw0.y;sw0=null;if(Math.hypot(dx,dy)<18){mv(0,-1);return;}if(Math.abs(dx)>Math.abs(dy))mv(dx>0?1:-1,0);else mv(0,dy>0?1:-1);});
let dtimer=0;
function update(dt){for(const L of lanes_){for(let k=0;k<L.arr.length;k++){L.arr[k]+=L.sp*dt;if(L.arr[k]>660)L.arr[k]-=720;if(L.arr[k]<-60)L.arr[k]+=720;if(Math.abs(py-L.y)<40&&Math.abs(px-L.arr[k])<58){K.sfx('hit');over();return;}}}
 if(K.demo){dtimer+=dt;if(dtimer>.7){dtimer=0;const ny=py-95;const danger=lanes_.some(L=>Math.abs(ny-L.y)<40&&L.arr.some(x=>Math.abs(px-x)<110||Math.abs(px-x+Math.sign(L.sp)*720)<110));if(!danger)mv(0,-1);}}}
function draw(){bd();ctx.fillStyle="#b07a95";ctx.fillRect(-20,150,640,600);
 ctx.fillStyle="#ffd6e8";ctx.fillRect(-20,745,640,120);ctx.fillRect(-20,60,640,92);
 for(const L of lanes_)for(const x of L.arr)emo(L.e,x,L.y,76);
 emo("🏠",540,105,60);emo("🍪",px,py,70);hud("🍪"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
