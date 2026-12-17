// Rasca y Adivina — juego de la página Juegos de Pizarra. Código propio.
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
const SLUG="rasca-y-adivina",NAME="Rasca y Adivina",EMO="🫣",UNIT="puntos",TIP="Rasca poco y arriesga: cuanto menos dibujo destapes antes de acertar, más puntos ganas. 10 rondas.",INTRO="Debajo del polvo de tiza se esconde un dibujo. Rasca con el dedo para destaparlo y toca su nombre en cuanto lo sepas. Si fallas, la ronda no suma.",HINT="Rasca y toca la respuesta";
const IT=[['🐘','Elefante'],['🚲','Bicicleta'],['🎸','Guitarra'],['🍕','Pizza'],['🦒','Jirafa'],['🚀','Cohete'],['🌵','Cactus'],['🐙','Pulpo'],['⚽','Balón'],['🍌','Plátano'],['🦋','Mariposa'],['☂️','Paraguas'],['🐢','Tortuga'],['🏰','Castillo'],['🍦','Helado'],['🦉','Búho'],['🎈','Globo'],['🚂','Tren'],['🐧','Pingüino'],['🍓','Fresa']];
const G=10;let cov,cur,op,rn,msg,wait;
function next(){cur=IT[K.ri(0,IT.length-1)];const s=new Set([cur[1]]);while(s.size<4)s.add(IT[K.ri(0,IT.length-1)][1]);op=[...s].sort(()=>Math.random()-.5);cov=Array(G*G).fill(1);msg='';wait=0;}
function init(){rn=1;next();}
let dn=0;cv.addEventListener('pointerdown',e=>{dn=1;scr(K.pos(e));});cv.addEventListener('pointermove',e=>{if(dn)scr(K.pos(e));});addEventListener('pointerup',()=>dn=0);
function scr(p){if(!live()||wait)return;const S=380/G;for(let i=0;i<G*G;i++){const x=110+(i%G)*S+S/2,y=170+Math.floor(i/G)*S+S/2;if(Math.hypot(x-p.x,y-p.y)<34)cov[i]=0;}}
onTap(p=>{if(wait)return;const i=hitBtn(p,2,600,90),j=hitBtn(p,2,710,90);const k=i>=0?i:j>=0?2+j:-1;if(k<0)return;const left=cov.reduce((a,b)=>a+b,0)/(G*G);if(op[k]===cur[1]){const pts=1+Math.round(left*9);score+=pts;msg='¡Sí! +'+pts;K.sfx('coin');}else{msg='Era: '+cur[1];K.sfx('hit');}cov.fill(0);wait=1;setTimeout(()=>{if(state!=='play')return;rn++;if(rn>10)over();else next();},1200);});
function update(dt){}
function draw(){bd();if(!cov)return;box(110,170,380,380,WH,'rgba(255,255,255,.08)');tx(cur[0],300,420,220,'#000');const S=380/G;ctx.fillStyle='#c9cfc6';cov.forEach((c,i)=>{if(c)ctx.fillRect(110+(i%G)*S,170+Math.floor(i/G)*S,S+1,S+1);});btns(op.slice(0,2),600,90);btns(op.slice(2),710,90);if(msg)tx(msg,300,140,30,YE);tx('Ronda '+Math.min(rn,10)+'/10',300,830,22,WH);hud('🫣 '+score,90);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
