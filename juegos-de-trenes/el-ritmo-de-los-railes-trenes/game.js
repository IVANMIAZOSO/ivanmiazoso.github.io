// El ritmo de los raíles — juego de la página Juegos de Trenes. Código propio.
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

const CF='"Righteous","Rubik",sans-serif',INK='#183b32',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffaf0',PU='#7b2cbf',OR='#f08a24',MAIN='#28664f',ACC='#f4c95d';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(14,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,14);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function pine31(x,y,s,c){ctx.fillStyle='#654c38';ctx.fillRect(x-7*s,y-25*s,14*s,30*s);for(let i=0;i<3;i++)poly([[x,y-(150-i*35)*s],[x-(35+i*15)*s,y-(75-i*28)*s],[x+(35+i*15)*s,y-(75-i*28)*s]],c);}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#8fc9c2');g.addColorStop(.65,'#e5efd2');g.addColorStop(1,'#7ca66b');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(455,245,70,null,'#fff4c2');
 for(let i=0;i<4;i++){const x=((i*190+t*8)%800)-100,y=170+(i%2)*90;ell(x,y,65,20,'rgba(255,255,255,.65)');ell(x+30,y-12,40,25,'rgba(255,255,255,.65)');}
 poly([[-30,550],[100,300],[220,460],[360,260],[500,450],[630,320],[650,860],[-30,860]],'#689e91');
 poly([[100,300],[65,355],[105,343],[130,350]],'#f4f6e8');poly([[360,260],[320,317],[360,300],[397,315]],'#f4f6e8');
 poly([[-20,620],[130,470],[280,590],[440,450],[620,610],[620,860],[-20,860]],'#4d896c');
 for(let i=0;i<9;i++)pine31(i*80-10,690+(i%3)*18,.65+(i%3)*.18,i%2?'#306e55':'#285f4d');
 ctx.fillStyle='#386f4c';ctx.fillRect(0,700,600,160);
 for(let i=0;i<13;i++){const x=((i*60-t*90)%780+780)%780-60;ln(x,765,x-15,790,'#6b4c35',10);}
 ln(0,760,600,760,'#d9d2b5',6);ln(0,785,600,785,'#d9d2b5',6);
 ctx.save();ctx.translate(((t*65)%1000)-250,710);
 for(let i=0;i<3;i++){rct(i*112,0,102,55,i===2?'#c65c3d':'#e2b451',INK,3,6);for(let w=0;w<2;w++)rct(i*112+12+w*43,10,30,25,'#fffaf0',INK,2,3);cir(i*112+22,60,12,INK,INK);cir(i*112+80,60,12,INK,INK);}
 rct(300,-27,20,28,INK);for(let i=0;i<4;i++)cir(310-i*24,-40-i*18,12+i*5,null,'rgba(255,255,255,.65)');ctx.restore();
 ctx.fillStyle='#285b43';ctx.fillRect(0,800,600,60);}
function pillar(x,gy,gap){for(const top of [true,false]){const y=top?-10:gy+gap,h=top?gy+10:880-gy-gap;rct(x,y,90,h,'#a45e3e',INK,4,3);
 for(let yy=y+15;yy<y+h-10;yy+=45)ln(x,yy,x+90,yy,'#f4c95d',5);}
 rct(x-6,gy-24,102,24,'#28664f',INK,4,4);rct(x,gy+gap,90,24,'#28664f',INK,4,4);}
const SLUG="el-ritmo-de-los-railes-trenes",NAME="El ritmo de los raíles",EMO="🎵",UNIT="puntos",TIP="Acertar en el centro de la línea da 2 puntos.",INTRO="Marca el ritmo del tren tocando cada símbolo en la línea.",HINT="Toca una columna · A S D F";
const P29={"pads": ["🔔", "🚂", "🥁", "🎵"], "hud": "🎵"};

let lives=3, dtm=0;
function pickOne(a){return a[K.ri(0,a.length-1)];}
function win29(n,x,y){score+=n||1;K.sfx('coin');if(x!=null)K.burst(x,y,10,YE,200,.5,7);}
function lose29(){if(state!=='play')return;lives--;K.sfx('hit');K.shake(6,.25);if(lives<=0)over();}
function foot29(s){box(30,775,540,64,MAIN,WH,3);tx(s,300,808,26,INK);}
function hud29(){hud(P29.hud+' '+score);rct(190,100,220,42,MAIN,null,0,20);tx('❤'.repeat(Math.max(0,lives))||'—',300,121,28,'#ffffff');}

function T30(s,x,y,size,col,maxw){s=String(s);size=size||28;ctx.font='700 '+size+'px '+CF;const w=ctx.measureText(s).width;if(maxw&&w>maxw){size=Math.max(14,Math.floor(size*maxw/w));ctx.font='700 '+size+'px '+CF;}ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=col||INK;ctx.fillText(s,x,y);ctx.textBaseline='alphabetic';}
function panel30(s,y){box(30,y||155,540,58,MAIN,WH,3);T30(s,300,(y||155)+30,27,INK,510);}
function keys30(fn){const map={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};for(const k in map)K.on(k,()=>{if(live())fn(map[k][0],map[k][1]);});}
function cell30(p,x,y,n,s,rows){const c=Math.floor((p.x-x)/s),r=Math.floor((p.y-y)/s);return c>=0&&c<n&&r>=0&&r<(rows||n)?r*n+c:-1;}
function B30(opts,y,h){h=h||80;const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h,MAIN,WH,3);T30(o,x+w/2,y+h/2+1,29,INK,w-16);});}
let cur30;

let notes30,sp30,flash30;
function init(){lives=3;notes30=[];sp30=.5;flash30=[0,0,0,0];dtm=0;
 // First notes are spaced so two do not overlap
}
function tapLane30(i){if(state!=='play'||i<0)return;flash30[i]=.18;
 let best=null,bdv=999;for(const n of notes30)if(!n.done&&n.l===i){const d=Math.abs(n.y-650);if(d<bdv){bdv=d;best=n;}}
 if(best&&bdv<=75){best.done=1;win29(bdv<30?2:1,105+i*130,650);}else lose29();}
onTap(p=>{if(p.y>=300&&p.y<=835){const i=Math.floor((p.x-40)/130);if(i>=0&&i<4)tapLane30(i);}});
[['KeyA','ArrowLeft'],['KeyS','ArrowDown'],['KeyD','ArrowUp'],['KeyF','ArrowRight']].forEach((a,i)=>a.forEach(k=>K.on(k,()=>{if(live())tapLane30(i);})));
function update(dt){sp30-=dt;if(sp30<=0){sp30=Math.max(.48,1.05-score*.012);notes30.push({l:K.ri(0,3),y:240,done:0});}
 for(let i=0;i<4;i++)flash30[i]=Math.max(0,flash30[i]-dt);
 for(const n of notes30){n.y+=dt*(230+Math.min(130,score*2));if(K.demo&&!n.done&&n.y>=645&&n.y<700){tapLane30(n.l);}if(!n.done&&n.y>735){n.done=1;lose29();}if(state!=='play')return;}
 notes30=notes30.filter(n=>!n.done);}
function draw(){bd();panel30('Toca la columna cuando llegue a la línea');
 for(let i=0;i<4;i++){const x=105+i*130;rct(x-60,225,120,590,flash30[i]>0?'rgba(255,255,255,.35)':'rgba(15,10,30,.35)','rgba(255,255,255,.3)',2,16);
 cir(x,650,48,ACC,'rgba(255,255,255,.85)',5);T30(['A','S','D','F'][i],x,765,32,'#ffffff');}
 ln(35,650,565,650,ACC,4);
 for(const n of notes30){const x=105+n.l*130;cir(x,n.y,36,MAIN,WH,4);emo(P29.pads[n.l],x,n.y,40);}
 hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
