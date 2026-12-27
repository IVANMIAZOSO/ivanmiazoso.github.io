// Burbujas de la selva — juego de la página Juegos de la Selva. Código propio.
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

const CF='"Fredoka","Baloo 2",sans-serif',INK='#122b1e',RD='#e63946',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#219ebc',WH='#f6fff4',PU='#7b2cbf',OR='#f77f00',MAIN='#1b6b3a',ACC='#ffb703';
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#0f3d28');g.addColorStop(.45,'#1d6b42');g.addColorStop(.78,'#40916c');g.addColorStop(1,'#1b4332');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.14;ctx.fillStyle='#ffe66d';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(60+i*150,-20);ctx.lineTo(130+i*150,-20);ctx.lineTo(250+i*150,880);ctx.lineTo(150+i*150,880);ctx.fill();}ctx.restore();
 ctx.strokeStyle='#2d6a4f';ctx.lineWidth=14;for(const x of [16,584]){ctx.beginPath();ctx.moveTo(x,-10);ctx.lineTo(x,870);ctx.stroke();ctx.strokeStyle='#52b788';ctx.lineWidth=4;for(let y=40;y<860;y+=80){ctx.beginPath();ctx.moveTo(x-8,y);ctx.lineTo(x+8,y);ctx.stroke();}ctx.strokeStyle='#2d6a4f';ctx.lineWidth=14;}
 ctx.fillStyle='#14532d';for(const [x,y,r] of [[30,20,62],[120,10,50],[570,22,64],[480,8,48],[40,840,56],[560,845,58]]){cir(x,y,r,null,'#14532d');cir(x+14,y+8,r*.7,null,'#2d6a4f');}
 ctx.strokeStyle='#52b788';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-10,36);ctx.quadraticCurveTo(180,95,330,26);ctx.quadraticCurveTo(470,88,610,28);ctx.stroke();}
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(18,w/3,h/3);ctx.fillStyle='rgba(8,30,18,.30)';rrp(x+3,y+5,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle='rgba(246,255,244,.94)';rrp(60,(y||64)-34,480,48,24);ctx.fill();sty('#1b6b3a',4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],'#f6fff4',4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}
const SLUG="burbujas-de-la-selva",NAME="Burbujas de la selva",EMO="🫧",UNIT="puntos",TIP="Rebota en los laterales para llegar arriba.",INTRO="Dispara bayas de colores y agrupa tres o más iguales para despejar la copa del árbol.",HINT="Apunta y toca";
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
 if(shot)bub(shot.x,shot.y,shot.c);emo("🦜",300,830,56);bub(300,790,cur);bub(380,820,nxt);hud("🫧"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
