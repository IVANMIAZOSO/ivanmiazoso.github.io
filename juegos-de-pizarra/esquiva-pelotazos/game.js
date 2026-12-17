// Esquiva Pelotazos — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="esquiva-pelotazos",NAME="Esquiva Pelotazos",EMO="⚽",UNIT="segundos",TIP="Las pelotas cruzan el patio desde los cuatro lados. Muévete al hueco más libre antes de que lleguen.",INTRO="¡Juego de balón prisionero en el recreo! Mueve al niño de tiza por el patio para esquivar las pelotas que lanzan desde todos los lados. Tienes 3 vidas.",HINT="Arrastra o usa las flechas";
let p,bl,sp,el,lv,inv;
function init(){p={x:300,y:450};bl=[];sp=.5;el=0;lv=3;inv=0;}
function update(dt){el+=dt;score=Math.floor(el);let mx=0,my=0;if(K.down('ArrowLeft'))mx=-1;if(K.down('ArrowRight'))mx=1;if(K.down('ArrowUp'))my=-1;if(K.down('ArrowDown'))my=1;if(mx||my){p.x+=mx*300*dt;p.y+=my*300*dt;}else if(ptr){const dx=ptr.x-p.x,dy=ptr.y-p.y,d=Math.hypot(dx,dy);if(d>3){const v=Math.min(d,380*dt);p.x+=dx/d*v;p.y+=dy/d*v;}}p.x=K.clamp(p.x,40,560);p.y=K.clamp(p.y,140,820);inv=Math.max(0,inv-dt);
 sp-=dt;if(sp<=0){sp=Math.max(.28,1-el*.02);const s=K.ri(0,3),v=K.rnd(220,320)+el*4;let x,y;if(s===0){x=-20;y=K.rnd(150,810);}else if(s===1){x=620;y=K.rnd(150,810);}else if(s===2){x=K.rnd(40,560);y=110;}else{x=K.rnd(40,560);y=880;}const a=Math.atan2(p.y-y,p.x-x)+K.rnd(-.25,.25);bl.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v});}
 bl.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;});bl=bl.filter(b=>b.x>-40&&b.x<640&&b.y>90&&b.y<900);if(!inv)for(const b of bl)if(Math.hypot(b.x-p.x,b.y-p.y)<34){lv--;inv=1.2;K.sfx('hit');K.shake(8,.3);if(lv<=0){over();return;}break;}}
function draw(){bd();if(!p)return;box(30,130,540,700,'rgba(255,255,255,.5)',null,3);ln(30,480,570,480,'rgba(255,255,255,.4)',3);cir(300,480,60,'rgba(255,255,255,.4)',null,3);bl.forEach(b=>cir(b.x,b.y,14,OR,'rgba(255,192,120,.4)',4));ctx.globalAlpha=inv&&Math.floor(t*10)%2?.3:1;cir(p.x,p.y-20,12,WH);ln(p.x,p.y-8,p.x,p.y+18,WH);ln(p.x-14,p.y,p.x+14,p.y,WH);ln(p.x,p.y+18,p.x-10,p.y+34,WH);ln(p.x,p.y+18,p.x+10,p.y+34,WH);ctx.globalAlpha=1;hud('⚽ '+score+' s   '+'❤'.repeat(lv),50);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
