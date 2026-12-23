// Cruza el Lago — juego de la página Juegos de Nieve. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860),W=600,H=860;
let state='menu',t=0,score=0;
const CF='"Varela Round",Sniglet,"Lilita One",sans-serif',NV='#1d3557',RD='#e63946',GN='#2a9d8f',GD='#f4a261',IC='#8ecae6',WH='#ffffff',YE='#ffd166',PK='#ff8fab',BL='#4895ef',GR='#2a9d8f',OR='#f4a261';
const SN=[];for(let i=0;i<70;i++)SN.push([(i*137.5)%600,(i*263.1)%860,1.5+(i%3)]);
function sky(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#cfe9ff');g.addColorStop(1,'#f4fbff');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);ctx.fillStyle='#b7d4ec';ctx.beginPath();ctx.moveTo(-20,560);ctx.lineTo(90,420);ctx.lineTo(180,520);ctx.lineTo(300,380);ctx.lineTo(420,510);ctx.lineTo(520,430);ctx.lineTo(640,540);ctx.lineTo(640,900);ctx.lineTo(-20,900);ctx.fill();ctx.fillStyle='#fff';[[90,420],[300,380],[520,430]].forEach(p=>{ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]-30,p[1]+38);ctx.lineTo(p[0]+30,p[1]+38);ctx.fill();});}
function snow(){ctx.fillStyle='#fff';for(const s of SN){const y=(s[1]+t*20*s[2])%860,x=(s[0]+Math.sin(t+s[1])*12+600)%600;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(x,y,s[2],0,7);ctx.fill();}ctx.globalAlpha=1;}
function bd(){sky();ctx.fillStyle='#ffffff';ctx.fillRect(-20,600,640,300);ctx.fillStyle='rgba(142,202,230,.25)';ctx.fillRect(-20,600,640,6);snow();}
function bdp(){const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#d8eeff');g.addColorStop(1,'#ffffff');ctx.fillStyle=g;ctx.fillRect(-20,-20,640,900);snow();}
function sty(c,w){ctx.strokeStyle=c||NV;ctx.lineWidth=w||4;ctx.lineCap='round';ctx.lineJoin='round';}
function ln(a,b,c,d,col,w){sty(col,w);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
function cir(x,y,r,col,fill,w){ctx.beginPath();ctx.arc(x,y,r,0,7);if(fill){ctx.fillStyle=fill;ctx.fill();}if(col){sty(col,w||3);ctx.stroke();}}
function rrp(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function box(x,y,w,h,col,fill,lw){const r=Math.min(12,w/3,h/3);ctx.fillStyle='rgba(29,53,87,.12)';rrp(x+3,y+4,w,h,r);ctx.fill();rrp(x,y,w,h,r);ctx.fillStyle=fill||'#fff';ctx.fill();if(col){sty(col,lw||3);ctx.stroke();}}
function cap(x,y,w){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x+w/2,y,w/2+3,9,0,Math.PI,0);ctx.fill();}
function snowman(x,y,s,col){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);cir(0,0,26,'#9ec5e0','#fff',3);cir(0,-36,18,'#9ec5e0','#fff',3);cir(-6,-40,2.5,null,NV);cir(6,-40,2.5,null,NV);ctx.fillStyle=OR;ctx.beginPath();ctx.moveTo(0,-36);ctx.lineTo(14,-33);ctx.lineTo(0,-31);ctx.fill();ctx.fillStyle=col||RD;ctx.fillRect(-16,-24,32,7);ctx.fillRect(-20,-58,40,6);ctx.fillRect(-12,-76,24,20);ctx.restore();}
function tree(x,y,s){s=s||1;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#7a4e2d';ctx.fillRect(-6,0,12,16);ctx.fillStyle=GN;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(0,-70+i*22);ctx.lineTo(32-i*4+i*8,4-(2-i)*22+i*0);ctx.lineTo(-32+i*4-i*8,4-(2-i)*22);ctx.fill();}ctx.restore();}
function gift(x,y,w,col){box(x-w/2,y-w/2,w,w,null,col||RD);ctx.fillStyle=YE;ctx.fillRect(x-w*.09,y-w/2,w*.18,w);ctx.fillRect(x-w/2,y-w*.09,w,w*.18);cir(x-w*.15,y-w/2,w*.14,YE,null,3);cir(x+w*.15,y-w/2,w*.14,YE,null,3);}
function flake(x,y,r,col,a){ctx.save();ctx.translate(x,y);ctx.rotate(a||0);sty(col||BL,Math.max(2,r/6));for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-r);ctx.moveTo(0,-r*.55);ctx.lineTo(r*.25,-r*.8);ctx.moveTo(0,-r*.55);ctx.lineTo(-r*.25,-r*.8);ctx.stroke();}ctx.restore();}
function tx(s,x,y,size,col,al){K.text(ctx,s,x,y,size||28,col||NV,al||'center',CF);}
const live=()=>state==='play'&&K.playing;
function onTap(fn){cv.addEventListener('pointerdown',e=>{e.preventDefault();if(live())fn(K.pos(e));});}
let ptr=null;cv.addEventListener('pointerdown',e=>{ptr=K.pos(e);});cv.addEventListener('pointermove',e=>{if(ptr||e.pointerType==='mouse')ptr=K.pos(e);});addEventListener('pointerup',()=>{ptr=null;});
function hud(s,y){ctx.fillStyle='rgba(255,255,255,.75)';rrp(70,(y||54)-34,460,46,23);ctx.fill();tx(s,300,y||54,28,NV);}
function btns(opts,y,h){const n=opts.length,w=(560-(n-1)*14)/n;opts.forEach((o,i)=>{const x=20+i*(w+14);box(x,y,w,h||90,[RD,GN,BL,GD][i%4],'#fff',4);tx(o,x+w/2,y+(h||90)/2+11,30,NV);});return w;}
function hitBtn(p,n,y,h){if(p.y<y||p.y>y+(h||90))return -1;const w=(560-(n-1)*14)/n;for(let i=0;i<n;i++){const x=20+i*(w+14);if(p.x>=x&&p.x<=x+w)return i;}return -1;}
const SLUG="cruza-el-lago",NAME="Cruza el Lago",EMO="🧊",UNIT="cruces",TIP="Las placas de hielo van y vienen: espera a que haya una delante antes de saltar.",INTRO="Ayuda al zorrito a cruzar el río saltando sobre placas de hielo que flotan. Si caes al agua, se acaba.",HINT="Toca o ↑ para saltar · ← → para moverte";
let fx,row,rows,cam,dead;
function mk(i){return{y:i,dir:i%2?1:-1,v:K.rnd(60,120)+i*2,ps:[0,1,2].map(k=>({x:k*230+K.rnd(0,60),w:K.rnd(110,150)}))};}
function init(){fx=300;row=0;rows=[];for(let i=1;i<9;i++)rows.push(mk(i));cam=0;dead=0;}
function on(){const r=rows.find(q=>q.y===row);if(!r)return true;return r.ps.some(p=>fx>p.x-8&&fx<p.x+p.w+8);}
function jump(){if(!live())return;row++;K.sfx('jump');if(!on()){K.sfx('lose');over();return;}score=Math.max(score,row);while(rows[rows.length-1].y<row+8)rows.push(mk(rows[rows.length-1].y+1));}
onTap(p=>{if(p.y<640&&p.y>200&&Math.abs(p.x-fx)>120){fx+=p.x<fx?-40:40;}else jump();});K.on('ArrowUp',jump);K.on('Space',jump);K.on('ArrowLeft',()=>live()&&(fx-=40));K.on('ArrowRight',()=>live()&&(fx+=40));
function update(dt){for(const r of rows){for(const p of r.ps){p.x+=r.dir*r.v*dt;if(p.x>640)p.x-=760;if(p.x<-180)p.x+=760;}if(r.y===row)fx+=r.dir*r.v*dt;}if(row>0&&(fx<0||fx>600)){K.sfx('lose');over();}fx=K.clamp(fx,0,600);cam+=(row*90-cam)*Math.min(1,dt*6);}
function draw(){bdp();ctx.save();ctx.translate(0,cam);const Y=i=>740-i*90;ctx.fillStyle='#4f9fd1';ctx.fillRect(0,Y(rows[rows.length-1].y)-45,600,Y(1)+45-(Y(rows[rows.length-1].y)-45));ctx.fillStyle='#fff';ctx.fillRect(0,Y(0)-40,600,200);for(const r of rows)for(const p of r.ps){box(p.x,Y(r.y)-24,p.w,48,'#9ec5e0','#eaf6ff',3);}K.text(ctx,'🦊',fx,Y(row)+16,44,NV,'center');ctx.restore();hud('🧊 '+score);}

function over(){if(state!=='play')return;state='over';K.sfx('lose');K.shake(6,.3);const r=K.best(SLUG,score);setTimeout(()=>K.menu({big:EMO,title:score+' '+UNIT,text:TIP+' '+(r.record?'¡Récord!':'Récord: '+(r.best||0)),btn:'↻ Otra vez',onPlay:reset}),500);}
function reset(){score=0;init();state='play';}
init();
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(Math.min(dt,.05));K.stepParts(dt,300);K.base();K.applyShake(ctx,dt||.016);draw();K.drawParts(ctx);});
K.menu({big:EMO,title:NAME,text:INTRO,onPlay:reset,hint:HINT});
window.__g={get state(){return state;},get score(){return score;}};
})();
