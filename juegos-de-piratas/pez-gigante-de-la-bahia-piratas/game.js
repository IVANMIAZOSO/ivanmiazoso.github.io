// Pez gigante de la bahía — juego de la página Juegos de Piratas. Código propio.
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
const SLUG="pez-gigante-de-la-bahia-piratas",NAME="Pez gigante de la bahía",EMO="🐠",UNIT="puntos",TIP="Cuanto más recoges, más creces y más objetos podrás alcanzar.",INTRO="Nada por la bahía y recoge criaturas más pequeñas para crecer.",HINT="Arrastra el dedo, mueve el ratón o usa las flechas";
const P29={"hero": "🐠", "good": ["🐟", "🦐", "🐚", "🦀"], "bad": "🦈", "board": "#ccebe5", "hud": "🐠"};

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

let hx31,hy31,hr31,objs31,sp31,inv31,eaten31;
function init(){lives=3;hx31=300;hy31=490;hr31=24;objs31=[];sp31=0;inv31=0;eaten31=0;dtm=0;
 for(let i=0;i<9;i++)spawn31(true);}
function spawn31(initial){let x=K.rnd(65,535),y=K.rnd(265,725);
 if(!initial){const side=K.ri(0,3);if(side===0)x=45;else if(side===1)x=555;else if(side===2)y=250;else y=740;}
 if(Math.hypot(x-hx31,y-hy31)<130){x=hx31<300?535:65;y=hy31<490?725:265;}
 const big=Math.random()<Math.min(.36,.2+score*.008);const r=big?hr31+K.rnd(12,25):Math.max(12,hr31*K.rnd(.45,.78));
 const a=K.rnd(0,Math.PI*2),v=K.rnd(35,100)+(big?20:0);
 objs31.push({x,y,r,big,vx:Math.cos(a)*v,vy:Math.sin(a)*v,e:big?P29.bad:pickOne(P29.good)});}
onTap(p=>{if(p.y>220&&p.y<770)ptr=p;});
function update(dt){let dx=0,dy=0;if(K.down('ArrowLeft','KeyA'))dx--;if(K.down('ArrowRight','KeyD'))dx++;if(K.down('ArrowUp','KeyW'))dy--;if(K.down('ArrowDown','KeyS'))dy++;
 let tx31=hx31,ty31=hy31;
 if(K.demo){let best=null,bdv=1e9;for(const o of objs31)if(!o.big||o.r<hr31*.9){const d=Math.hypot(o.x-hx31,o.y-hy31);if(d<bdv){bdv=d;best=o;}}if(best){tx31=best.x;ty31=best.y;}}
 else if(dx||dy){const l=Math.hypot(dx,dy);hx31+=dx/l*330*dt;hy31+=dy/l*330*dt;}
 else if(ptr&&ptr.y>220&&ptr.y<770){tx31=ptr.x;ty31=ptr.y;}
 const d=Math.hypot(tx31-hx31,ty31-hy31);if(d>1){const step=Math.min(d,330*dt);hx31+=(tx31-hx31)/d*step;hy31+=(ty31-hy31)/d*step;}
 hx31=clamp(hx31,30+hr31,570-hr31);hy31=clamp(hy31,230+hr31,760-hr31);inv31=Math.max(0,inv31-dt);
 for(const o of objs31){o.x+=o.vx*dt;o.y+=o.vy*dt;
 if(o.x<25+o.r){o.x=25+o.r;o.vx=Math.abs(o.vx);}if(o.x>575-o.r){o.x=575-o.r;o.vx=-Math.abs(o.vx);}
 if(o.y<225+o.r){o.y=225+o.r;o.vy=Math.abs(o.vy);}if(o.y>765-o.r){o.y=765-o.r;o.vy=-Math.abs(o.vy);}
 if(!o.done&&Math.hypot(o.x-hx31,o.y-hy31)<(hr31+o.r)*.78){
 if(o.r<hr31*.92){o.done=1;eaten31++;score++;hr31=Math.min(60,hr31+2.2);K.sfx('coin');K.burst(o.x,o.y,7,YE,160,.4,5);}
 else if(inv31<=0){o.done=1;inv31=1.5;lose29();if(state!=='play')return;}}}
 objs31=objs31.filter(o=>!o.done);
 // Refresh stale objects that became too large relative to previous size is unnecessary.
 sp31-=dt;if(objs31.length<11&&sp31<=0){spawn31(false);sp31=.35;}
}
function draw(){bd();panel30('Recoge solo objetos más pequeños que tú');
 rct(20,220,560,550,P29.board,MAIN,4,18);
 for(const o of objs31){const edible=o.r<hr31*.92;cir(o.x,o.y,o.r,edible?'#23856b':'#c43d43',edible?'#e5fff4':'#ffe0d8',3);emo(o.e,o.x,o.y,o.r*1.3);}
 ctx.save();if(inv31>0&&Math.floor(inv31*8)%2)ctx.globalAlpha=.45;cir(hx31,hy31,hr31,MAIN,ACC,5);emo(P29.hero,hx31,hy31,hr31*1.25);ctx.restore();
 foot29('Crece y evita los círculos rojos');hud29();}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
