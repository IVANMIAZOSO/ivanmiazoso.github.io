// Tiza Golf — juego de la página Juegos de Pizarra. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Cabin Sketch",Kalam,"Lilita One",sans-serif',WH='#f4f1e8',YE='#ffe680',PK='#ffadc8',BL='#9ad8ff',GR='#b8f0a0',OR='#ffc078';
function bd(){ctx.fillStyle='#22352b';ctx.fillRect(-20,-20,640,900);ctx.fillStyle='rgba(255,255,255,.035)';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse((i*173)%600,(i*271)%860,140,50,i,0,7);ctx.fill();}ctx.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<120;i++)ctx.fillRect((i*97)%600,(i*61)%860,2,1);}
function sty(c,w){ctx.strokeStyle=c||WH;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.moveTo(a+1.5,b-1);ctx.lineTo(c+1,d+1.5);ctx.stroke();ctx.globalAlpha=1;}
function cir(x,y,r,col,fill,w){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.55;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.globalAlpha=1;}sty(col,w);ctx.globalAlpha=.9;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();ctx.globalAlpha=.35;ctx.beginPath();ctx.arc(x+1.5,y-1,r,.2,6.5);ctx.stroke();ctx.globalAlpha=1;}
function box(x,y,w,h,col,fill,lw){if(fill){ctx.fillStyle=fill;ctx.globalAlpha=.5;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1;}sty(col,lw);ctx.globalAlpha=.9;ctx.strokeRect(x,y,w,h);ctx.globalAlpha=.35;ctx.strokeRect(x+1.5,y-1,w,h);ctx.globalAlpha=1;}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||WH,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){tx(s,300,y||54,32,YE);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[YE,PK,BL,GR][i%4],'rgba(255,255,255,.06)',4);tx(o,x+w/2,y+(h||90)/2+12,34,WH);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="tiza-golf",NAME="Tiza Golf",EMO="⛳",UNIT="hoyos",TIP="Arrastra desde la bola hacia atrás: la longitud marca la fuerza. Rebota en las paredes para llegar al hoyo. 9 hoyos, menos golpes es mejor.",INTRO="Minigolf dibujado en la pizarra. Arrastra desde la bola en dirección contraria al tiro y suelta para golpear. Mete la bola en el hoyo con los menos golpes posibles.",HINT="Arrastra y suelta para golpear";
let b,ho,ws,dr,hole,strokes,tot;
function lvl(){hole++;b={x:300,y:760,vx:0,vy:0};ho={x:K.rnd(120,480),y:K.rnd(170,300)};ws=[];const n=Math.min(4,Math.floor(hole/2));for(let i=0;i<n;i++)ws.push({x:K.rnd(60,400),y:360+i*100,w:K.rnd(120,220)});strokes=0;}
function init(){hole=0;tot=0;lvl();}
cv.addEventListener('pointerdown',e=>{const p=K.pos(e);if(live()&&Math.hypot(b.vx,b.vy)<5)dr=p;});addEventListener('pointerup',()=>{if(!dr||!live()||!ptr){dr=null;return;}const dx=dr.x-ptr.x,dy=dr.y-ptr.y,pw=Math.min(220,Math.hypot(dx,dy));dr=null;if(pw<10)return;b.vx=dx/Math.hypot(dx,dy)*pw*5;b.vy=dy/Math.hypot(dx,dy)*pw*5;strokes++;K.sfx('click');});
function update(dt){b.x+=b.vx*dt;b.y+=b.vy*dt;const f=Math.pow(.35,dt);b.vx*=f;b.vy*=f;if(Math.hypot(b.vx,b.vy)<8){b.vx=b.vy=0;}if(b.x<40||b.x>560){b.vx*=-1;b.x=K.clamp(b.x,40,560);}if(b.y<130||b.y>820){b.vy*=-1;b.y=K.clamp(b.y,130,820);}
 ws.forEach(w=>{if(b.x>w.x-10&&b.x<w.x+w.w+10&&Math.abs(b.y-w.y)<14){b.vy*=-1;b.y=w.y+(b.y<w.y?-14:14);K.sfx('click');}});
 const d=Math.hypot(b.x-ho.x,b.y-ho.y);if(d<20&&Math.hypot(b.vx,b.vy)<500){tot+=strokes;score+=Math.max(1,6-strokes);K.sfx('win');K.burst(ho.x,ho.y,20,[YE,WH],170,.5,5);if(hole>=9){over();return;}lvl();}else if(strokes>=8&&Math.hypot(b.vx,b.vy)<5){tot+=strokes;if(hole>=9){over();return;}lvl();}}
function draw(){bd();if(!b)return;box(30,120,540,710,GR,'rgba(184,240,160,.06)',4);ws.forEach(w=>ln(w.x,w.y,w.x+w.w,w.y,PK,8));cir(ho.x,ho.y,18,WH,'rgba(0,0,0,.6)',3);ln(ho.x,ho.y,ho.x,ho.y-70,WH,3);ctx.fillStyle=YE;ctx.beginPath();ctx.moveTo(ho.x,ho.y-70);ctx.lineTo(ho.x+30,ho.y-60);ctx.lineTo(ho.x,ho.y-50);ctx.fill();cir(b.x,b.y,10,WH,WH);if(dr&&ptr){ctx.setLineDash([6,8]);ln(b.x,b.y,b.x+(dr.x-ptr.x),b.y+(dr.y-ptr.y),YE,3);ctx.setLineDash([]);}hud('Hoyo '+hole+'/9 · golpes '+strokes+' · ⛳ '+score,80);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
