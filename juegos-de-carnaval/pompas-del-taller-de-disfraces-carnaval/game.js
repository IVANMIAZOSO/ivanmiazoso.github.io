// Pompas del taller de disfraces — juego de la página Juegos de Carnaval. Código propio.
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

const CF='"Shrikhand","Baloo 2",sans-serif',INK='#27204d',RD='#d64545',YE='#ffd166',TL='#2ec4b6',PK='#ff70a6',BL='#3d7ea6',WH='#fff8e8',PU='#7b2cbf',OR='#f08a24',MAIN='#c74316',ACC='#ffcf33';
function bdp(){bd();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(20,w/3,h/3);ctx.fillStyle='rgba(0,0,0,.32)';rrp(x+4,y+6,w,h,r);ctx.fill();rct(x,y,w,h,fill||WH,col||MAIN,lw||4,r);}
function hud(s,y){ctx.fillStyle=WH;rrp(60,(y||64)-34,480,48,20);ctx.fill();sty(MAIN,4);ctx.stroke();tx(s,300,(y||64)+1,28,INK);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[MAIN,OR,BL,RD][i%4],WH,4);tx(o,x+w/2,y+(h||90)/2+11,30,INK);});return w;}

function mask31(x,y,s,c,r){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);
 for(let i=-1;i<=1;i++){ell(i*25,-65,15,48,['#ffcf33','#27b7a6','#f05b8d'][i+1],INK,3,i*.45);}
 ctx.beginPath();ctx.moveTo(-95,-15);ctx.bezierCurveTo(-90,-65,-30,-50,0,-25);ctx.bezierCurveTo(30,-50,90,-65,95,-15);ctx.bezierCurveTo(95,55,40,55,0,20);ctx.bezierCurveTo(-40,55,-95,55,-95,-15);ctx.closePath();ctx.fillStyle=c;ctx.fill();sty(INK,5);ctx.stroke();
 ell(-45,-8,25,15,WH,INK,3,-.12);ell(45,-8,25,15,WH,INK,3,.12);cir(-42,-8,7,null,INK);cir(42,-8,7,null,INK);
 for(let i=0;i<5;i++)cir(-70+i*35,25-Math.abs(i-2)*3,3,null,WH);ctx.restore();}
function bd(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#087e80');g.addColorStop(1,'#15566c');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);
 ctx.save();ctx.globalAlpha=.16;for(let i=0;i<18;i++){const a=i*Math.PI/9+t*.03;poly([[300,450],[300+Math.cos(a)*800,450+Math.sin(a)*800],[300+Math.cos(a+.17)*800,450+Math.sin(a+.17)*800]],'#fff8e8');}ctx.restore();
 const cols=['#ffcf33','#ff7b45','#f36b9a','#fff8e8'];
 for(let i=0;i<10;i++){const x=i*65-10,y=145+Math.sin(i/9*Math.PI)*25;poly([[x,y],[x+60,y+3],[x+30,y+43]],cols[i%4],INK,2);}
 for(let i=0;i<30;i++){ctx.save();ctx.globalAlpha=.55;ctx.translate((i*113+Math.sin(t+i)*15)%600,(i*79+t*(18+i%4*8))%860);ctx.rotate(t+i);ctx.fillStyle=cols[i%4];ctx.fillRect(-4,-6,8,12);ctx.restore();}
 mask31(70,550,.65,'#f36b9a',-.3+Math.sin(t)*.05);mask31(540,420,.65,'#ff8b45',.3-Math.sin(t)*.05);
 const vc=['#f5b85a','#e97858','#f3d8a2','#e59a73','#d9c18d'];
 for(let i=0;i<6;i++){const x=i*110-15,h=100+(i*43)%90;ctx.fillStyle=vc[i%5];ctx.globalAlpha=.65;ctx.fillRect(x,780-h,100,h+20);
 ctx.fillStyle='#20566a';for(let w=0;w<2;w++)for(let z=0;z<2;z++)ctx.fillRect(x+20+w*40,795-h+z*43,20,27);ctx.globalAlpha=1;}
 ctx.fillStyle='#0c6575';ctx.fillRect(0,780,600,80);for(let i=0;i<12;i++)ln((i*97+t*15)%600,795+(i%4)*17,(i*97+t*15)%600+35,795+(i%4)*17,'#65c4bb',3);}
function pillar(x,gy,gap){rct(x,-10,90,gy+10,'#f36b9a',INK,4,8);rct(x,gy+gap,90,880-gy-gap,'#f36b9a',INK,4,8);
 for(let y=20;y<860;y+=60)if(y<gy-20||y>gy+gap+20)ln(x+5,y,x+85,y+15,'#ffcf33',10);
 rct(x-6,gy-24,102,24,'#ffcf33',INK,4,6);rct(x,gy+gap,90,24,'#ffcf33',INK,4,6);}
const SLUG="pompas-del-taller-de-disfraces-carnaval",NAME="Pompas del taller de disfraces",EMO="🫧",UNIT="puntos",TIP="Reúne tres o más burbujas del mismo color.",INTRO="Dispara pompas desde el antifaz y junta tres o más del mismo color.",HINT="Apunta y toca";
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
 if(shot)bub(shot.x,shot.y,shot.c);emo("🎭",300,830,56);bub(300,790,cur);bub(380,820,nxt);hud("🫧"+' '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
