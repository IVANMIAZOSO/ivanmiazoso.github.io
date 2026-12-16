// Cifras — combina seis números con + − × ÷ para llegar al objetivo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,nums,target,sel,op,hist,time,best,round,score,solved,msg='';
const BIG=[25,50,75,100];
function solve(a,tg){let bd=1e9,bv=null;const seen=new Set();(function rec(arr){for(const v of arr){const d=Math.abs(v-tg);if(d<bd){bd=d;bv=v;}}if(bd===0||arr.length<2)return;const k=arr.join(',');if(seen.has(k))return;seen.add(k);for(let i=0;i<arr.length;i++)for(let j=0;j<arr.length;j++){if(i===j)continue;const x=arr[i],y=arr[j];const rest=arr.filter((_,q)=>q!==i&&q!==j);const r=[];if(i<j){r.push(x+y,x*y);}if(x>y)r.push(x-y);if(y>0&&x%y===0&&y>1)r.push(x/y);for(const v of r){rec(rest.concat(v).sort((p,q)=>p-q));if(bd===0)return;}}})(a.slice().sort((p,q)=>p-q));return bv;}
function newRound(){const nb=K.ri(1,2);const a=[];for(let i=0;i<nb;i++)a.push(BIG[K.ri(0,3)]);while(a.length<6)a.push(K.ri(1,10));target=K.ri(101,999);best=solve(a,target);nums=a.map((v,i)=>({v,id:i,used:false}));sel=null;op=null;hist=[];time=60;solved=false;msg='';}
function reset(){round=1;score=0;newRound();state='play';}
const NB=()=>nums.filter(n=>!n.used);
function tapNum(n){if(solved)return;if(sel==null||op==null){sel=n;K.sfx('click');return;}if(n===sel)return;const a=sel.v,b=n.v;let r=null;if(op==='+')r=a+b;if(op==='-'&&a>b)r=a-b;if(op==='×')r=a*b;if(op==='÷'&&b&&a%b===0)r=a/b;if(r==null){K.sfx('bad');msg='Operación no válida (sin negativos ni decimales)';return;}
  hist.push({a:sel,b:n,op,prev:nums.slice()});sel.used=true;n.used=true;const nn={v:r,id:Math.random(),used:false};nums.push(nn);sel=nn;op=null;K.tone(500,0.06,'triangle',0.08);msg=a+' '+hist[hist.length-1].op+' '+b+' = '+r;if(r===target)finish();}
function undo(){const h=hist.pop();if(!h)return;nums=h.prev;nums.forEach(n=>{if(n===h.a||n===h.b)n.used=false;});sel=null;op=null;}
function finish(){if(solved)return;solved=true;const bestHave=NB().reduce((m,n)=>Math.abs(n.v-target)<Math.abs(m-target)?n.v:m,1e9);const d=Math.abs(bestHave-target);const pts=d===0?10:d<=5?7:d<=10?5:0;score+=pts;msg=(d===0?'¡Exacto! ':'Te quedas a '+d+'. ')+'+'+pts+' · Lo mejor posible: '+best;K.sfx(d===0?'win':pts?'coin':'lose');if(d===0)K.burst(300,200,50,['#ff7a6b','#ffe066','#2ec4b6'],300,1,6);
  setTimeout(()=>{if(round>=5){state='over';const r=K.best('cifras',score);K.menu({big:'🔢',title:score+' puntos',text:'Cinco rondas de cifras. Exacto = 10, a 5 o menos = 7, a 10 o menos = 5. '+(r.record?'¡Récord!':'Récord: '+r.best),btn:'↻ Otra partida',onPlay:reset});}else{round++;newRound();}},2600);}
function lay(){const L=[];NB().forEach((n,i)=>L.push({n,x:60+(i%3)*170,y:300+Math.floor(i/3)*110,w:140,h:84}));return L;}
const OPS=['+','-','×','÷'];
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);for(const b of lay())if(p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h)return tapNum(b.n);
  if(p.y>560&&p.y<640){const i=Math.floor((p.x-40)/130);if(i>=0&&i<4&&sel){op=OPS[i];K.sfx('click');}}if(p.y>680&&p.y<750){if(p.x<300)undo();else finish();}});
function draw(){K.base();ctx.fillStyle='#fdf0e6';ctx.fillRect(0,0,600,860);if(!nums){K.text(ctx,'CIFRAS',300,120,60,'#ff7a6b');return;}
  K.text(ctx,'Ronda '+round+'/5 · '+score+' pts',300,40,22,'#5b4547');ctx.fillStyle='#fff';K.rr(ctx,150,70,300,130,20);ctx.fill();ctx.fillStyle='#ffd9cf';ctx.fillRect(150,190,300,10);K.text(ctx,target+'',300,135,86,'#ff7a6b');
  ctx.fillStyle='rgba(0,0,0,.1)';K.rr(ctx,100,222,400,16,8);ctx.fill();ctx.fillStyle=time>15?'#2ec4b6':'#ff595e';K.rr(ctx,100,222,400*Math.max(0,time)/60,16,8);ctx.fill();
  lay().forEach(b=>{ctx.fillStyle='rgba(120,70,50,.18)';K.rr(ctx,b.x+4,b.y+8,b.w,b.h,16);ctx.fill();ctx.fillStyle=b.n===sel?'#ffe066':'#fff';K.rr(ctx,b.x,b.y,b.w,b.h,16);ctx.fill();K.text(ctx,b.n.v+'',b.x+b.w/2,b.y+b.h/2,40,'#3d2c2e');});
  OPS.forEach((o,i)=>{ctx.fillStyle=op===o?'#ff7a6b':'#c9f0e4';K.rr(ctx,40+i*130+8,566,114,70,18);ctx.fill();K.text(ctx,o,40+i*130+65,601,40,op===o?'#fff':'#3d2c2e');});
  [['↶ Deshacer','#fff3c4'],['✔ Me planto','#ffd9cf']].forEach(([l,c],i)=>{ctx.fillStyle=c;K.rr(ctx,40+i*270,684,250,64,18);ctx.fill();K.text(ctx,l,165+i*270,716,24,'#3d2c2e');});
  K.text(ctx,msg,300,790,18,'#5b4547');K.text(ctx,'Toca número, operación y número',300,830,15,'#8a7072');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing&&!solved){time-=dt;if(time<=0)finish();}K.stepParts(dt,300);draw();});
K.menu({big:'🔢',title:'Cifras',text:'Con seis números y las cuatro operaciones, llega lo más cerca posible del número objetivo en 60 segundos. Cada número se usa una vez; no valen negativos ni decimales. Cinco rondas.',onPlay:reset,hint:'Número → operación → número'});
window.__g={get state(){return state;},get nums(){return nums;},get target(){return target;},get best(){return best;},tapNum,setOp:o=>op=o,finish};
})();
