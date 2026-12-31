// Agua para la travesía — juego de la página Juegos de Piratas. Código propio.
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

const CF='"Alfa Slab One","Rubik",serif',INK='#172b3a',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff3d6',PU='#7b2cbf',OR='#f08a24',MAIN='#234e70',ACC='#e9b949';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(6,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,6);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#16384e');g.addColorStop(.5,'#d77c4d');g.addColorStop(.62,'#f2c879');g.addColorStop(.63,'#176879');g.addColorStop(1,'#103e50');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(440,320,100,null,'#ffe3a1');for(let i=0;i<20;i++)cir((i*137)%600,20+(i*53)%190,1.5,null,'#fff3d6');
 ctx.fillStyle='#355e59';ell(90,535,170,55,'#315b54');ell(540,535,130,35,'#315b54');
 ln(75,525,100,405,'#294d43',13);for(let i=0;i<5;i++){const a=-Math.PI+i*Math.PI/4;ctx.beginPath();ctx.moveTo(100,405);ctx.quadraticCurveTo(100+Math.cos(a)*60,370,100+Math.cos(a)*95,420+Math.abs(Math.cos(a))*20);sty('#294d43',18);ctx.stroke();}
 for(let i=0;i<35;i++){const x=(i*127+t*(12+i%3*5))%660-30,y=555+(i*47)%300;ln(x,y,x+25+i%4*12,y,'rgba(255,243,214,.28)',3);}
 ctx.save();ctx.translate(455,590+Math.sin(t)*5);poly([[-85,0],[90,0],[55,40],[-55,40]],'#4c3028',INK,3);ln(0,0,0,-190,'#4c3028',9);
 poly([[8,-180],[8,-15],[80,-15]],'#fff3d6',INK,3);poly([[-8,-155],[-8,-15],[-70,-15]],'#e9b949',INK,3);poly([[0,-190],[40,-180],[0,-168]],'#b83f36');ctx.restore();
 ctx.fillStyle='#805334';ctx.fillRect(0,790,600,70);for(let y=790;y<860;y+=35){ln(0,y,600,y,'#4c3028',4);for(let x=(y%2)*50;x<600;x+=150)ln(x,y,x,y+35,'#4c3028',3);}}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#805334',INK,4,4);rct(x,gy+gap,90,880-gy-gap,'#805334',INK,4,4);
 for(let y=35;y<860;y+=90)if(y<gy-30||y>gy+gap+30){ln(x,y,x+90,y,'#d0a15d',8);cir(x+15,y,3,null,INK);cir(x+75,y,3,null,INK);}
 rct(x-6,gy-24,102,24,'#e9b949',INK,4,4);rct(x,gy+gap,90,24,'#e9b949',INK,4,4);}
const SLUG="agua-para-la-travesia-piratas",NAME="Agua para la travesía",EMO="🛢️",UNIT="aciertos",TIP="Suelta justo antes de pasarte de la zona verde.",INTRO="Llena los barriles de agua dulce y suelta cuando llegues a la zona verde.",HINT="Mantén pulsado y suelta · Espacio";
const P29={"hero": "⛵", "liquid": "#278fa0", "hud": "🛢️"};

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

let level30,lo30,hi30,holding30,kb30,wait30,speed30,fail30,started30;
function nr30(){const w=Math.max(.08,.18-score*.008);lo30=K.rnd(.35,.88-w);hi30=lo30+w;level30=0;holding30=false;kb30=false;wait30=0;speed30=K.rnd(.23,.31)+Math.min(.12,score*.008);}
function init(){lives=3;dtm=0;nr30();}
function start30(){if(wait30>0||holding30)return;holding30=true;K.sfx('click');}
function end30(){if(!holding30)return;holding30=false;
 if(level30>=lo30&&level30<=hi30)win29(1,300,450);else lose29();
 if(state==='play')wait30=.8;}
onTap(p=>{if(p.y>145)start30();});
onUp(()=>{if(live())end30();});
K.on('Space',()=>{if(live())start30();});
function update(dt){
 if(K.demo){dtm+=dt;if(wait30<=0&&!holding30&&dtm>.7){start30();dtm=0;}if(holding30&&level30>=(lo30+hi30)/2)end30();}
 if(wait30>0){wait30-=dt;if(wait30<=0)nr30();return;}
 if(holding30){level30+=speed30*dt;
  if(!K.demo&&!down&&!K.down('Space')){end30();return;}
  if(level30>=1){level30=1;end30();}
 }
}
function draw(){bd();panel30('Mantén pulsado y suelta en la zona verde');
 const x=155,y=250,w=290,h=450;
 rct(x,y,w,h,WH,MAIN,5,28);
 ctx.save();rrp(x+8,y+8,w-16,h-16,20);ctx.clip();
 ctx.fillStyle=P29.liquid;ctx.fillRect(x,y+8+(h-16)*(1-level30),w,(h-16)*level30);
 for(let i=0;i<9;i++){const by=y+h-20-((t*65+i*51)%Math.max(1,(h-30)*level30));if(level30>.04)cir(x+35+(i*47)%220,by,5+(i%3)*2,'rgba(255,255,255,.55)',null,2);}
 ctx.restore();
 const yt=y+8+(h-16)*(1-hi30),yb=y+8+(h-16)*(1-lo30);
 ctx.fillStyle='rgba(35,170,100,.4)';ctx.fillRect(x,yt,w,yb-yt);ln(x-20,yt,x+w+20,yt,'#16834b',5);ln(x-20,yb,x+w+20,yb,'#16834b',5);
 emo(P29.hero,300,320,75);
 B30([holding30?'Suelta para terminar':'Mantén pulsado'],740,95);
 hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
