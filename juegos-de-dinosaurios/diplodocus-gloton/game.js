// Cuellilargo glotón — juego de la página Juegos de Dinosaurios. Código propio.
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
const SLUG="diplodocus-gloton",NAME="Cuellilargo glotón",EMO="🦕",UNIT="hojas",TIP="No choques contra los bordes ni contra ti mismo.",INTRO="Guía al dinosaurio de cuello largo comiendo helechos frescos por el valle.",HINT="Desliza o flechas";
const N=12,S=46,X0=24,Y0=170;let sn,dir,nd,food,tm,step;
function place(){for(let k=0;k<300;k++){const f=[K.ri(0,N-1),K.ri(0,N-1)];if(!sn.some(s=>s[0]===f[0]&&s[1]===f[1])){food=f;return;}}}
function init(){sn=[[5,6],[4,6],[3,6]];dir=[1,0];nd=[1,0];score=0;step=.2;tm=0;place();}
function turn(d){const m={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[d];if(m[0]===-dir[0]&&m[1]===-dir[1])return;nd=m;}
K.on('ArrowUp',()=>turn('up'));K.on('ArrowDown',()=>turn('down'));K.on('ArrowLeft',()=>turn('left'));K.on('ArrowRight',()=>turn('right'));
K.on('KeyW',()=>turn('up'));K.on('KeyS',()=>turn('down'));K.on('KeyA',()=>turn('left'));K.on('KeyD',()=>turn('right'));
let sw0=null;cv.addEventListener('pointerdown',e=>{sw0=K.pos(e);});addEventListener('pointerup',e=>{if(!sw0)return;const p=K.pos(e),dx=p.x-sw0.x,dy=p.y-sw0.y;sw0=null;if(Math.hypot(dx,dy)<20)return;if(Math.abs(dx)>Math.abs(dy))turn(dx>0?'right':'left');else turn(dy>0?'down':'up');});
function update(dt){if(K.demo){const h=sn[0];let best=null,bd_=1e9;for(const d of [dir,[-dir[1],dir[0]],[dir[1],-dir[0]]]){const nx=h[0]+d[0],ny=h[1]+d[1];if(nx<0||ny<0||nx>=N||ny>=N||sn.slice(0,-1).some(s=>s[0]===nx&&s[1]===ny))continue;const dd=Math.abs(nx-food[0])+Math.abs(ny-food[1]);if(dd<bd_){bd_=dd;best=d;}}if(best)nd=best;}
 tm+=dt;if(tm<step)return;tm=0;dir=nd;const h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
 if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.slice(0,-1).some(s=>s[0]===h[0]&&s[1]===h[1])){over();return;}
 sn.unshift(h);if(h[0]===food[0]&&h[1]===food[1]){score++;K.sfx('coin');step=Math.max(.09,step*.96);place();}else sn.pop();}
function draw(){bd();box(X0-8,Y0-8,S*N+16,S*N+16,INK,"#f7efe0",5);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if((x+y)%2){ctx.globalAlpha=.12;ctx.fillStyle=INK;ctx.fillRect(X0+x*S,Y0+y*S,S,S);ctx.globalAlpha=1;}
 emo("🌿",X0+(food[0]+.5)*S,Y0+(food[1]+.5)*S,38);
 sn.forEach((s,i)=>{const x=X0+(s[0]+.5)*S,y=Y0+(s[1]+.5)*S;if(i===0)emo("🦕",x,y,44);else cir(x,y,S*.4,INK,"#6b9080",3);});hud("🌿"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
