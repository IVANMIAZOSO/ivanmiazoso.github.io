// Gemas encantadas — juego de la página Juegos de Castillos. Código propio.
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

const CF='"Cinzel","Playfair Display",serif',INK='#241b2f',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff6df',PU='#7b2cbf',OR='#f08a24',MAIN='#7a2e3a',ACC='#c99a2e';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(6,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,6);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function torre(x,base,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,base-h,w,h);for(let i=0;i<4;i++)ctx.fillRect(x+i*w/4,base-h-16,w/8,18);
 poly([[x-10,base-h-16],[x+w/2,base-h-16-w*.95],[x+w+10,base-h-16]],'#3d2b55');
 ln(x+w/2,base-h-16-w*.95,x+w/2,base-h-44-w*.95,'#2a2038',3);
 poly([[x+w/2,base-h-44-w*.95],[x+w/2+30,base-h-36-w*.95+Math.sin(t*3+x)*4],[x+w/2,base-h-26-w*.95]],'#e0b44c');
 ctx.fillStyle='#f2c96b';for(let y=base-h+30;y<base-h+h-20;y+=58){rrp(x+w/2-7,y,14,26,7);ctx.fill();}}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#1d1838');g.addColorStop(.5,'#4b3566');g.addColorStop(.78,'#8a4f6b');g.addColorStop(1,'#2d2433');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 for(let i=0;i<40;i++){ctx.globalAlpha=.45+.3*Math.sin(t+i);cir((i*137)%600,(i*71)%430,1+(i%3)*.7,null,'#fff6df');}ctx.globalAlpha=1;
 cir(480,170,48,null,'#f8e8b8');cir(500,155,42,null,'#3a2a56');
 ctx.fillStyle='#3b2d52';ctx.beginPath();ctx.moveTo(-20,700);ctx.lineTo(100,500);ctx.lineTo(230,620);ctx.lineTo(390,480);ctx.lineTo(620,680);ctx.lineTo(620,880);ctx.lineTo(-20,880);ctx.fill();
 ctx.fillStyle='#2b223d';ctx.fillRect(120,650,360,140);for(let x=120;x<480;x+=40)ctx.fillRect(x,632,22,20);
 torre(60,790,90,220,'#2b223d');torre(450,790,90,220,'#2b223d');torre(250,790,100,300,'#302644');
 ctx.fillStyle='#211a2c';ctx.fillRect(-20,785,640,100);
 ctx.strokeStyle='rgba(255,246,223,.08)';ctx.lineWidth=2;for(let y=785;y<880;y+=25){ctx.beginPath();ctx.moveTo(-20,y);ctx.lineTo(620,y);ctx.stroke();for(let x=(y%50);x<620;x+=60){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+25);ctx.stroke();}}}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#8d8496','#241b2f',4,4);rct(x,gy+gap,90,880-gy-gap,'#8d8496','#241b2f',4,4);
 for(let y=20;y<gy-20;y+=40)ln(x+4,y,x+86,y,'#6c6278',2);for(let y=gy+gap+30;y<860;y+=40)ln(x+4,y,x+86,y,'#6c6278',2);
 rct(x-6,gy-24,102,24,'#c99a2e','#241b2f',4,4);rct(x-6,gy+gap,102,24,'#c99a2e','#241b2f',4,4);}
const SLUG="gemas-encantadas-castillo",NAME="Gemas encantadas",EMO="💎",UNIT="puntos",TIP="Reúne tres o más burbujas del mismo color.",INTRO="Dispara gemas de colores y agrupa tres o más iguales para despejar la bóveda del castillo.",HINT="Apunta y toca";
const COLS=[RD,YE,TL,BL,PK];const N=8,S=66,X0=36,Y0=120;let g,cur,nxt,ang,shot;
function nc(){return K.ri(0,Math.min(4,2+Math.floor(score/10)));}
function init(){g=[];for(let r=0;r<9;r++){g.push([]);for(let c=0;c<N-(r%2);c++)g[r].push(r<5?nc():-1);}cur=nc();nxt=nc();ang=-Math.PI/2;shot=null;}
function cx(r,c){return X0+S/2+c*S+(r%2)*S/2;}function cy(r){return Y0+S/2+r*S*.87;}
function aim(p){ang=Math.atan2(p.y-800,p.x-300);if(ang>-.15)ang=-.15;if(ang<-Math.PI+.15)ang=-Math.PI+.15;}
cv.addEventListener('pointermove',e=>{if(!K.demo)aim(K.pos(e));});
function fire(){if(!live()||shot)return;shot={x:300,y:800,vx:Math.cos(ang)*900,vy:Math.sin(ang)*900,c:cur};K.sfx('shoot');}
onTap(p=>{aim(p);fire();});K.on('Space',fire);
function neigh(r,c){const o=r%2;const d=o?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]];return d.map(([dr,dc])=>[r+dr,c+dc]).filter(([a,b])=>a>=0&&a<9&&b>=0&&b<g[a].length);}
function snap(){let best=null,bd_=1e9;for(let r=0;r<9;r++)for(let c=0;c<g[r].length;c++){if(g[r][c]>=0)continue;const d=Math.hypot(cx(r,c)-shot.x,cy(r)-shot.y);if(d<bd_){bd_=d;best=[r,c];}}
 if(!best){shot=null;return;}const [r,c]=best;g[r][c]=shot.c;const col=shot.c;shot=null;
 const seen=new Set([r+','+c]),st=[[r,c]],grp=[];while(st.length){const [a,b]=st.pop();grp.push([a,b]);for(const [x,y] of neigh(a,b)){if(g[x][y]===col&&!seen.has(x+','+y)){seen.add(x+','+y);st.push([x,y]);}}}
 if(grp.length>=3){grp.forEach(([a,b])=>{g[a][b]=-1;score++;K.burst(cx(a,b),cy(a),6,COLS[col],180,.5,7);});K.sfx('pop');
  const con=new Set(),s2=[];for(let b=0;b<g[0].length;b++)if(g[0][b]>=0){con.add('0,'+b);s2.push([0,b]);}
  while(s2.length){const [a,b]=s2.pop();for(const [x,y] of neigh(a,b))if(g[x][y]>=0&&!con.has(x+','+y)){con.add(x+','+y);s2.push([x,y]);}}
  for(let a=0;a<9;a++)for(let b=0;b<g[a].length;b++)if(g[a][b]>=0&&!con.has(a+','+b)){g[a][b]=-1;score+=2;}}
 else K.sfx('click');
 cur=nxt;nxt=nc();
 if(g.every(r=>r.every(v=>v<0))){score+=20;K.sfx('win');init();return;}
 for(let a=6;a<9;a++)if(g[a].some(v=>v>=0)){over();return;}}
let dtimer=0;
function update(dt){if(K.demo&&!shot){dtimer+=dt;if(dtimer>1){dtimer=0;ang=-Math.PI/2+K.rnd(-.6,.6);fire();}}
 if(!shot)return;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;if(shot.x<X0+S/2){shot.x=X0+S/2;shot.vx=Math.abs(shot.vx);}if(shot.x>600-X0-S/2){shot.x=600-X0-S/2;shot.vx=-Math.abs(shot.vx);}
 let hit=shot.y<Y0+S/2;for(let r=0;r<9&&!hit;r++)for(let c=0;c<g[r].length;c++)if(g[r][c]>=0&&Math.hypot(cx(r,c)-shot.x,cy(r)-shot.y)<S*.9){hit=1;break;}
 if(hit)snap();}
function bub(x,y,c){cir(x,y,S*.46,INK,COLS[c],3);cir(x-S*.15,y-S*.16,S*.1,null,'rgba(255,255,255,.7)');}
function draw(){bd();for(let r=0;r<9;r++)for(let c=0;c<g[r].length;c++)if(g[r][c]>=0)bub(cx(r,c),cy(r),g[r][c]);
 ctx.setLineDash([8,10]);ln(300,800,300+Math.cos(ang)*260,800+Math.sin(ang)*260,'rgba(255,255,255,.7)',3);ctx.setLineDash([]);
 if(shot)bub(shot.x,shot.y,shot.c);emo("🧙",300,830,56);bub(300,790,cur);bub(380,820,nxt);hud("💎"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
