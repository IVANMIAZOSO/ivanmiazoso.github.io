// Tres en raya musical — juego de la página Juegos de Música. Código propio.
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

const CF='"Bungee","Outfit",sans-serif',INK='#17122b',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fffaf0',PU='#7b2cbf',OR='#f08a24',MAIN='#e83e8c',ACC='#ffcf33';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,18);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function bd(){const g=ctx.createLinearGradient(0,0,600,860);g.addColorStop(0,'#160f3d');g.addColorStop(.55,'#3b1260');g.addColorStop(1,'#8e1d5b');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.13;for(let i=0;i<4;i++){const x=60+i*160,sw=Math.sin(t*.8+i*1.7)*120;poly([[x-12,0],[x+12,0],[x+sw+110,860],[x+sw-110,860]],i%2?'#ffe066':'#5ef2e0');}ctx.restore();
 ctx.strokeStyle='rgba(255,255,255,.13)';ctx.lineWidth=2;for(let k=0;k<5;k++){ctx.beginPath();for(let x=-20;x<=620;x+=20){const y=180+k*14+Math.sin(x/110+t*.6)*18;x<0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();}
 const notes=['♪','♫','♩','♬'];ctx.font='42px sans-serif';ctx.textAlign='center';for(let i=0;i<12;i++){ctx.fillStyle=i%2?'rgba(255,207,51,.28)':'rgba(94,242,224,.28)';const y=860-((i*97+t*(18+i%4*6))%900);ctx.fillText(notes[i%4],(i*151+40)%600,y);}
 for(let i=0;i<20;i++){const h=40+Math.abs(Math.sin(t*3+i*.8))*90;ctx.fillStyle=i%3===0?'rgba(255,207,51,.35)':i%3===1?'rgba(255,94,168,.38)':'rgba(94,242,224,.32)';ctx.fillRect(i*30+2,860-h,24,h);}}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#252044','#17122b',4,10);rct(x,gy+gap,90,880-gy-gap,'#252044','#17122b',4,10);
 for(let y=30;y<gy-20;y+=70){cir(x+45,y,27,'#ff5fa8','#3d3566',3);cir(x+45,y,10,null,'#5ef2e0');}
 for(let y=gy+gap+40;y<860;y+=70){cir(x+45,y,27,'#ff5fa8','#3d3566',3);cir(x+45,y,10,null,'#5ef2e0');}
 rct(x-6,gy-24,102,24,'#ffcf33','#17122b',4,8);rct(x-6,gy+gap,102,24,'#ffcf33','#17122b',4,8);}
const SLUG="tres-en-raya-musical-musica",NAME="Tres en raya musical",EMO="🎺",UNIT="victorias",TIP="Controla el centro y las esquinas.",INTRO="Juega al tres en raya durante el descanso: guitarras contra trompetas.",HINT="Toca una casilla";
let b,turn,wins,loses,draws,msg,wait;
function init(){wins=0;loses=0;draws=0;nb();}
function nb(){b=Array(9).fill('');turn='X';msg='';wait=0;}
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(s){for(const l of L)if(s[l[0]]&&s[l[0]]===s[l[1]]&&s[l[1]]===s[l[2]])return s[l[0]];return s.every(v=>v)?'D':null;}
function mm(s,p){const w=winner(s);if(w==='O')return {v:10};if(w==='X')return {v:-10};if(w==='D')return {v:0};let best=null;for(let i=0;i<9;i++)if(!s[i]){s[i]=p;const r=mm(s,p==='O'?'X':'O');s[i]='';const v=r.v;if(!best||(p==='O'?v>best.v:v<best.v))best={v,i};}return best;}
function ai(){if(!live())return;const free=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!free.length)return;let i;if(Math.random()<.3)i=free[K.ri(0,free.length-1)];else i=mm(b.slice(),'O').i;b[i]='O';K.sfx('pop');end();if(!msg)turn='X';}
function end(){const w=winner(b);if(!w)return;if(w==='X'){wins++;score=wins;msg='¡Ganaste!';K.sfx('win');}else if(w==='O'){loses++;msg='Gana '+"el trompetista";K.sfx('lose');}else{draws++;msg='Tablas';}
 setTimeout(()=>{if(live())nb();},1400);}
const S=170,X0=45,Y0=220;
onTap(p=>{if(turn!=='X'||msg)return;const c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S);if(c<0||r<0||c>2||r>2)return;const i=r*3+c;if(b[i])return;b[i]='X';K.sfx('click');end();if(!msg){turn='O';wait=.6;}});
function update(dt){if(msg)return;if(turn==='O'){wait-=dt;if(wait<=0)ai();}else if(K.demo){wait-=dt;if(wait<=0){const free=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(free.length){b[free[K.ri(0,free.length-1)]]='X';end();if(!msg){turn='O';wait=.6;}}}}}
function draw(){bd();box(X0-14,Y0-14,S*3+28,S*3+28,INK,"#f6ecff",5);
 for(let k=1;k<3;k++){ln(X0+k*S,Y0+10,X0+k*S,Y0+3*S-10,INK,8);ln(X0+10,Y0+k*S,X0+3*S-10,Y0+k*S,INK,8);}
 b.forEach((v,i)=>{if(!v)return;emo(v==='X'?"🎸":"🎺",X0+(i%3)*S+S/2,Y0+Math.floor(i/3)*S+S/2,100);});
 tx(msg||(turn==='X'?'Tu turno':'Piensa '+"el trompetista"+'…'),300,170,36,WH);
 tx('Victorias '+wins+' · Derrotas '+loses+' · Tablas '+draws,300,800,28,WH);hud("🎺"+' '+wins);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
