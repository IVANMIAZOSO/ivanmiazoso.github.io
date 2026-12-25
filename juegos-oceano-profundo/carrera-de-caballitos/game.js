// Carrera de Caballitos de Mar — juego de la página Juegos del Océano Profundo. Código propio.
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

const CF='"Fredoka",Nunito,sans-serif',INK='#08324a',RD='#ef476f',YE='#ffd166',TL='#06d6a0',PK='#ff9ebb',BL='#118ab2',WH='#f4fdff',PU='#8338ec',OR='#ff9f1c',AQ='#7fe3f0',SB='#f2d9a6';
const BB=[];for(let i=0;i<34;i++)BB.push([(i*97.3)%600,(i*211.7)%860,3+(i%5)*2,(i%3)*.4+.4]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#8fe6f5');g.addColorStop(.5,'#2aa7d6');g.addColorStop(1,'#07507e');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.12;ctx.fillStyle='#fff';for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(40+i*130,-20);ctx.lineTo(90+i*130,-20);ctx.lineTo(200+i*130+Math.sin(t*.3+i)*30,880);ctx.lineTo(120+i*130+Math.sin(t*.3+i)*30,880);ctx.fill();}ctx.restore();
 ctx.fillStyle='#f0d9a3';ctx.beginPath();ctx.moveTo(-20,790);for(let x=-20;x<=640;x+=40)ctx.lineTo(x,790+Math.sin(x*.02+t*.5)*6);ctx.lineTo(640,900);ctx.lineTo(-20,900);ctx.fill();
 for(const b of BB){const y=((b[1]-t*40*b[3])%900+900)%900-20,x=b[0]+Math.sin(t+b[1])*10;ctx.globalAlpha=.55;cir(x,y,b[2],'#ffffff','rgba(255,255,255,.15)',2);ctx.globalAlpha=1;}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(4,30,50,.25)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||BL,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(244,253,255,.92)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#0b6f9c',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#f4fdff',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function fish(x,y,s,col,dir){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale((dir||1)*s,s);ell(0,0,30,18,col||OR);poly([[-26,0],[-46,-16],[-46,16]],col||OR);cir(14,-5,4,null,'#fff');cir(15,-5,2,null,INK);ctx.restore();}
const SLUG="carrera-de-caballitos",NAME="Carrera de Caballitos de Mar",EMO="🐴",UNIT="metros",TIP="Alterna izquierda y derecha con ritmo: repetir el mismo lado no avanza.",INTRO="Haz nadar a tu caballito de mar tocando alternativamente izquierda y derecha. Llega a la meta antes que el rival. Cada carrera es más larga.",HINT="Toca izquierda/derecha alternando o ← →";
let dist,goal,last,tm,riv;
function nr(){dist=0;goal=30+score*6;last=-1;tm=Math.max(6,8+score);riv=0;}
function init(){nr();}
function go(s){if(!live())return;if(s!==last){dist+=1;last=s;K.tone(280+s*80,.04,'sine',.1);if(dist>=goal){score++;K.sfx('win');nr();}}}
onTap(p=>go(p.x<300?0:1));K.on('ArrowLeft',()=>go(0));K.on('ArrowRight',()=>go(1));
function update(dt){tm-=dt;riv+=dt*(2.2+score*.15);if(tm<=0||riv>=goal)over();}
function draw(){bd();rct(40,300,520,50,'rgba(255,255,255,.18)',null,0,25);rct(40,430,520,50,'rgba(255,255,255,.18)',null,0,25);
 const x=60+clamp(dist/goal,0,1)*470,rx=60+clamp(riv/goal,0,1)*470;emo('🦑',x,325,60);emo('🐙',rx,455,60);ln(540,280,540,500,WH,5);
 box(40,600,220,110,last===0?AQ:WH,WH,5);tx('⬅',150,675,60,INK);box(340,600,220,110,last===1?AQ:WH,WH,5);tx('➡',450,675,60,INK);
 tx('Meta: '+goal+' brazadas   ⏱ '+Math.ceil(tm),300,220,30,WH);hud('🐴 '+score);}
function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
