// Rompe rocas dino — juego de la página Juegos de Dinosaurios. Código propio.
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

const CF='"Baloo 2","Fredoka",sans-serif',INK='#2c1810',RD='#c83e2b',YE='#f4c95d',TL='#2a9d8f',PK='#e76f51',BL='#457b9d',WH='#fff7e8',PU='#6d597a',OR='#e07a2f',MAIN='#b83b24',ACC='#f4a261';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#4a1c1a');g.addColorStop(.38,'#b54524');g.addColorStop(.66,'#f4a261');g.addColorStop(.67,'#6b705c');g.addColorStop(1,'#3a4a34');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 cir(490,120,54,null,'#ffd166');
 poly([[40,580],[150,350],[210,350],[310,580]],'#5c3a2e');poly([[150,350],[180,375],[210,350]],'#ff6b35');
 ctx.fillStyle='rgba(255,214,165,.35)';cir(175,315,24,null,'rgba(255,214,165,.35)');cir(195,280,30,null,'rgba(255,214,165,.28)');
 poly([[320,580],[440,420],[560,580]],'#6e4738');
 ctx.fillStyle='#4f5d42';ctx.beginPath();ctx.moveTo(-20,580);ctx.quadraticCurveTo(180,530,360,575);ctx.quadraticCurveTo(500,605,620,555);ctx.lineTo(620,880);ctx.lineTo(-20,880);ctx.fill();
 ctx.fillStyle='#2f3e29';for(const x of [30,110,490,565]){poly([[x,860],[x-24,790],[x+6,825],[x+22,785],[x+18,860]],'#2f3e29');}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(16,w/3,h/3);ctx.fillStyle='rgba(36,16,8,.30)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,247,232,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#b83b24',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,TL,OR,BL][i%4],'#fff7e8',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
const SLUG="rompe-rocas-dino",NAME="Rompe rocas dino",EMO="🪨",UNIT="rocas",TIP="Rebota con el borde para apuntar mejor.",INTRO="Lanza el meteorito con la pala de hueso para despejar todas las rocas de la caverna.",HINT="Mueve la pala · toca para lanzar";
let px,bx,by,vx,vy,br,lives,launch;
function nb(){br=[];const cols=[RD,OR,YE,TL,BL,PK];for(let r=0;r<5;r++)for(let c=0;c<6;c++)br.push({x:30+c*92,y:150+r*52,c:cols[r],ok:1,e:(r+c)%3===0?"🪨":''});}
function init(){px=300;lives=3;nb();resetb();}
function resetb(){bx=px;by=720;vx=0;vy=0;launch=0;}
function go(){if(!live())return;if(!launch){launch=1;const a=K.rnd(-.5,.5);vx=Math.sin(a)*420;vy=-Math.cos(a)*420;}}
onTap(go);K.on('Space',go);
function update(dt){if(K.down('ArrowLeft'))px-=520*dt;if(K.down('ArrowRight'))px+=520*dt;if(ptr&&!K.demo)px+=(ptr.x-px)*Math.min(1,dt*14);px=clamp(px,70,530);
 if(!launch){bx=px;by=720;if(K.demo)go();return;}
 if(K.demo)px+=(bx-px)*Math.min(1,dt*6);
 const sp=1+score*.004;bx+=vx*dt*sp;by+=vy*dt*sp;if(bx<16){bx=16;vx=Math.abs(vx);}if(bx>584){bx=584;vx=-Math.abs(vx);}if(by<110){by=110;vy=Math.abs(vy);}
 if(vy>0&&by>730&&by<760&&Math.abs(bx-px)<80){vy=-Math.abs(vy);vx+=(bx-px)*4;K.sfx('pop');const m=Math.hypot(vx,vy)||1;vx=vx/m*440;vy=vy/m*440;}
 for(const b of br){if(!b.ok)continue;if(bx>b.x-12&&bx<b.x+96&&by>b.y-12&&by<b.y+52){b.ok=0;score++;K.sfx('coin');K.burst(b.x+42,b.y+20,8,b.c,200,.5,8);
   if(by<b.y||by>b.y+40)vy=-vy;else vx=-vx;break;}}
 if(br.every(b=>!b.ok)){nb();resetb();K.sfx('win');}
 if(by>900){lives--;K.sfx('hit');if(lives<=0){over();return;}resetb();}}
function draw(){bd();for(const b of br){if(!b.ok)continue;rct(b.x,b.y,84,40,b.c,INK,3,8);if(b.e)emo(b.e,b.x+42,b.y+21,28);}
 rct(px-75,745,150,26,ACC,INK,4,12);emo("☄️",bx,by,34);tx('❤'.repeat(Math.max(0,lives)),300,90,30,WH);hud("🪨"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
