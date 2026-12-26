// Bombones sorpresa — juego de la página Juegos Dulces. Código propio.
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

const CF='"Pacifico","Fredoka",cursive',INK='#5a2140',RD='#ef476f',YE='#ffd166',TL='#7bdff2',PK='#ff8fab',BL='#b388eb',WH='#fff8fb',PU='#c77dff',OR='#ffb703',MAIN='#ff5d8f',ACC='#9b5de5';
const SPR=[];for(let i=0;i<26;i++)SPR.push([(i*83.7)%600,(i*157.3)%860,i%4]);
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffd6e8');g.addColorStop(.55,'#ffe9f3');g.addColorStop(1,'#f7c6dd');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#fff';for(let i=0;i<8;i++){ctx.beginPath();ctx.arc(i*86+20,0,60,0,Math.PI);ctx.fill();}ctx.restore();
 ctx.save();ctx.globalAlpha=.5;for(const s of SPR){const y=(s[1]+t*12)%880-10;ctx.fillStyle=['#ff8fab','#ffd166','#7bdff2','#c77dff'][s[2]];ctx.save();ctx.translate(s[0],y);ctx.rotate(t+s[0]);ctx.fillRect(-6,-3,12,6);ctx.restore();}ctx.restore();
 ctx.fillStyle='#f3b6cf';ctx.fillRect(-20,830,640,40);ctx.fillStyle='#fff';for(let x=-10;x<640;x+=40){ctx.beginPath();ctx.arc(x+((t*20)%40),830,14,0,Math.PI);ctx.fill();}}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(22,w/3,h/3);ctx.fillStyle='rgba(120,30,70,.18)';rrp(x+3,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(255,248,251,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#ff5d8f',4);ctx.stroke();tx(s,300,(y||64)+3,30,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,TL,BL,OR][i%4],'#fff8fb',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
function pillar(x,gy,gap){const cane=(y0,y1)=>{ctx.save();ctx.beginPath();ctx.rect(x,y0,90,y1-y0);ctx.clip();ctx.fillStyle='#fff';ctx.fillRect(x,y0,90,y1-y0);ctx.fillStyle='#ef476f';for(let y=y0-90;y<y1+90;y+=44){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+90,y-50);ctx.lineTo(x+90,y-28);ctx.lineTo(x,y+22);ctx.fill();}ctx.restore();sty('#b5174a',4);ctx.strokeRect(x,y0,90,y1-y0);};
 cane(40,gy);cane(gy+gap,860);cir(x+45,gy,50,'#b5174a','#ff8fab',4);cir(x+45,gy+gap,50,'#b5174a','#ff8fab',4);}
const SLUG="bombones-sorpresa",NAME="Bombones sorpresa",EMO="🍫",UNIT="casillas",TIP="Los números dicen cuántos picantes hay alrededor.",INTRO="Abre los bombones sin morder uno picante. Marca los picantes con banderas.",HINT="Toca casillas · botón de bandera";
let N,M,g,rev,flag,mode,dead,first;
function init(){N=8;M=10;score=0;newg();}
function newg(){g=Array.from({length:N},()=>Array(N).fill(0));rev=Array.from({length:N},()=>Array(N).fill(0));flag=Array.from({length:N},()=>Array(N).fill(0));dead=0;first=1;mode=0;}
function putmines(sr,sc){let k=0;while(k<M){const r=K.ri(0,N-1),c=K.ri(0,N-1);if(g[r][c]<0||Math.abs(r-sr)+Math.abs(c-sc)<=1)continue;g[r][c]=-1;k++;}
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){if(g[r][c]<0)continue;let n=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const a=r+dr,b=c+dc;if(a>=0&&b>=0&&a<N&&b<N&&g[a][b]<0)n++;}g[r][c]=n;}}
function open(r,c){if(rev[r][c]||flag[r][c])return;if(first){putmines(r,c);first=0;}rev[r][c]=1;
 if(g[r][c]<0){dead=1;K.sfx('boom');for(let a=0;a<N;a++)for(let b=0;b<N;b++)if(g[a][b]<0)rev[a][b]=1;setTimeout(over,900);return;}
 score++;K.sfx('click');if(g[r][c]===0)for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const a=r+dr,b=c+dc;if(a>=0&&b>=0&&a<N&&b<N)open(a,b);}
 let left=0;for(let a=0;a<N;a++)for(let b=0;b<N;b++)if(!rev[a][b]&&g[a][b]>=0)left++;if(!left){score+=20;K.sfx('win');setTimeout(over,700);}}
const S=66,X0=36,Y0=200;
onTap(p=>{if(dead)return;if(p.y>760){mode^=1;K.sfx('click');return;}const c=Math.floor((p.x-X0)/S),r=Math.floor((p.y-Y0)/S);if(c<0||r<0||c>=N||r>=N)return;if(mode){if(!rev[r][c])flag[r][c]^=1;K.sfx('click');}else open(r,c);});
let dtimer=0;
function update(dt){if(!K.demo||dead)return;dtimer+=dt;if(dtimer<0.5)return;dtimer=0;if(first){open(3,3);return;}const safe=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!rev[r][c]&&g[r][c]>=0)safe.push([r,c]);if(safe.length){const [r,c]=safe[K.ri(0,safe.length-1)];open(r,c);}}
const NC=['','#1d4ed8','#15803d','#dc2626','#6d28d9','#b45309','#0e7490','#111','#555'];
function draw(){bd();box(X0-10,Y0-10,S*N+20,S*N+20,INK,"#ffe8f1",5);
 for(let r=0;r<N;r++)for(let c=0;c<N;c++){const x=X0+c*S,y=Y0+r*S;if(rev[r][c]){rct(x+2,y+2,S-4,S-4,'#f3efe4','#c9c2b0',2,6);if(g[r][c]<0)emo("🌶️",x+S/2,y+S/2,40);else if(g[r][c]>0)tx(String(g[r][c]),x+S/2,y+S/2+2,36,NC[g[r][c]]);}
  else{rct(x+2,y+2,S-4,S-4,MAIN,INK,2,6);if(flag[r][c])emo('🚩',x+S/2,y+S/2,36);}}
 box(120,770,360,70,mode?RD:ACC,WH,4);tx(mode?'🚩 Modo bandera: sí':'Modo abrir (toca aquí para 🚩)',300,812,26,INK);
 hud("🍫"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
