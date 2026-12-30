// Espagueti hambriento — juego de la página Juegos de Cocina. Código propio.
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

const CF='"Rubik","Nunito",sans-serif',INK='#3b211b',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffdf2',PU='#7b2cbf',OR='#f08a24',MAIN='#b83232',ACC='#ffca58';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(12,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,12);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function bd(){ctx.fillStyle='#247f80';ctx.fillRect(-20,-20,640,900);
 for(let r=0;r<13;r++)for(let c=-1;c<11;c++){ctx.fillStyle=(r+c)%2?'#2b8988':'#218080';ctx.fillRect(c*60+(r%2)*30,r*60,57,57);}
 for(let k=0;k<2;k++){const y=235+k*290;ctx.fillStyle='#f0c58d';ctx.fillRect(-10,y,620,14);ctx.fillStyle='#9b5c38';ctx.fillRect(-10,y+14,620,10);
  for(let i=0;i<5;i++){const x=35+i*125+(k%2)*20;const cols=['#e96f51','#f4cc68','#fff3d6','#d98b72','#e9a23b'];ctx.globalAlpha=.8;
   rct(x,y-48-(i%2)*15,42,48+(i%2)*15,cols[(i+k)%5],null,0,9);rct(x-3,y-55-(i%2)*15,48,12,'#744b35',null,0,4);ctx.globalAlpha=1;}}
 ctx.fillStyle='#f5dfb8';ctx.fillRect(-10,735,620,135);ctx.fillStyle='#b98a5e';ctx.fillRect(-10,735,620,12);
 for(let r=0;r<3;r++)for(let c=0;c<10;c++)if((r+c)%2){ctx.fillStyle='#c65343';ctx.fillRect(c*60,747+r*40,60,40);}
 for(let i=0;i<6;i++){ctx.globalAlpha=.18;cir((i*113+40)%600,700-((t*35+i*97)%600),12+(i%3)*8,null,'#ffffff');}ctx.globalAlpha=1;}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#e8a45b','#3b211b',4,4);rct(x,gy+gap,90,880-gy-gap,'#e8a45b','#3b211b',4,4);
 for(let y=30;y<gy-20;y+=45)ln(x+4,y,x+86,y,'#b83232',9);for(let y=gy+gap+35;y<860;y+=45)ln(x+4,y,x+86,y,'#b83232',9);
 rct(x-6,gy-24,102,24,'#fff3d6','#3b211b',4,5);rct(x-6,gy+gap,102,24,'#fff3d6','#3b211b',4,5);}
const SLUG="espagueti-hambriento-cocina",NAME="Espagueti hambriento",EMO="🍝",UNIT="puntos",TIP="Deja siempre un camino libre para no encerrarte.",INTRO="Mueve el espagueti por la mesa recogiendo tomates. Cada tomate lo hace más largo.",HINT="Desliza o flechas";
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
function draw(){bd();box(X0-8,Y0-8,S*N+16,S*N+16,INK,"#fff3d6",5);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++)if((x+y)%2){ctx.globalAlpha=.12;ctx.fillStyle=INK;ctx.fillRect(X0+x*S,Y0+y*S,S,S);ctx.globalAlpha=1;}
 emo("🍅",X0+(food[0]+.5)*S,Y0+(food[1]+.5)*S,38);
 sn.forEach((s,i)=>{const x=X0+(s[0]+.5)*S,y=Y0+(s[1]+.5)*S;if(i===0)emo("🍄",x,y,44);else cir(x,y,S*.4,INK,"#d95745",3);});hud("🍝"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
