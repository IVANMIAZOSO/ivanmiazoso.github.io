// Galleta Clicker — pulsa la galleta, compra mejoras y produce millones. Se guarda solo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,880);
const UP=[['👆','Dedo extra',15,0.1,'+1 por clic'],['👵','Abuela pastelera',100,1],['🌾','Granja de trigo',1100,8],['🏭','Fábrica',12000,47],['🚀','Cohete de azúcar',130000,260],['🧪','Laboratorio',1.4e6,1400],['🌋','Volcán de chocolate',2e7,7800],['🌌','Portal galáctico',3.3e8,44000]];
let S=K.load('galleta',null)||{c:0,tot:0,own:UP.map(()=>0),clicks:0},state='menu',t=0,pulse=0,pops=[],crumbs=[],B=[],saveT=0,gold=null;
function per(i){return i===0?0:UP[i][3];}function cps(){return UP.reduce((a,u,i)=>a+S.own[i]*per(i),0);}function clickV(){return 1+S.own[0];}function cost(i){return Math.ceil(UP[i][2]*Math.pow(1.15,S.own[i]));}
function fmt(n){if(n<1000)return Math.floor(n).toString();const u=['','mil','M','mil M','B'];let k=0;while(n>=1000&&k<u.length-1){n/=1000;k++;}return n.toFixed(n<10?2:1).replace('.',',')+' '+u[k];}
function click(x,y){if(!K.playing)return;const v=clickV();S.c+=v;S.tot+=v;S.clicks++;pulse=1;pops.push({x:x+K.rnd(-20,20),y,t:'+'+fmt(v),l:1});for(let i=0;i<3;i++)crumbs.push({x,y,vx:K.rnd(-150,150),vy:K.rnd(-300,-100),l:1});K.tone(400+Math.random()*200,0.04,'sine',0.08);}
function buy(i){const c=cost(i);if(S.c<c){K.tone(140,0.08,'square',0.05);return;}S.c-=c;S.own[i]++;K.sfx('coin');K.save('galleta',S);}
cv.addEventListener('pointerdown',e=>{if(!K.playing)return;const p=K.pos(e);if(gold&&Math.hypot(p.x-gold.x,p.y-gold.y)<40){const bonus=Math.max(77,cps()*30);S.c+=bonus;S.tot+=bonus;pops.push({x:gold.x,y:gold.y,t:'¡+'+fmt(bonus)+'!',l:2});gold=null;K.sfx('win');return;}
  if(Math.hypot(p.x-300,p.y-230)<130){click(p.x,p.y);return;}for(const b of B)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){b.fn();return;}});
K.on('Space',()=>click(300,230));
function cookie(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(t*0.1);const g=ctx.createRadialGradient(-r/3,-r/3,r/6,0,0,r);g.addColorStop(0,'#f3c27a');g.addColorStop(1,'#c47f2c');ctx.fillStyle=g;ctx.beginPath();for(let i=0;i<24;i++){const a=i/24*Math.PI*2,rr=r*(0.96+0.04*Math.sin(i*5));ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}ctx.fill();
  ctx.fillStyle='#4e2a10';[[-.4,-.3],[.3,-.45],[.1,.1],[-.2,.45],[.5,.25],[-.55,.15],[.25,.6],[-.05,-.65]].forEach(([a,b],i)=>{ctx.beginPath();ctx.ellipse(a*r,b*r,r*0.09,r*0.07,i,0,7);ctx.fill();});ctx.restore();}
function draw(){K.base();B=[];const g=ctx.createLinearGradient(0,0,0,880);g.addColorStop(0,'#5d4037');g.addColorStop(1,'#3e2723');ctx.fillStyle=g;ctx.fillRect(0,0,600,880);
  for(let i=0;i<12;i++){ctx.fillStyle='rgba(255,255,255,.04)';ctx.beginPath();ctx.arc(300,230,150+i*30+Math.sin(t+i)*4,0,7);ctx.fill();}
  ctx.save();ctx.translate(300,230);ctx.rotate(t*0.3);ctx.fillStyle='rgba(255,220,150,.08)';for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-30,-260);ctx.lineTo(30,-260);ctx.fill();}ctx.restore();
  pulse=Math.max(0,pulse-0.08);cookie(300,230,120*(1-pulse*0.06));
  crumbs.forEach(c=>{ctx.globalAlpha=c.l;ctx.fillStyle='#c47f2c';ctx.fillRect(c.x,c.y,6,6);});ctx.globalAlpha=1;pops.forEach(p=>{ctx.globalAlpha=Math.min(1,p.l);K.text(ctx,p.t,p.x,p.y,26,'#fff');});ctx.globalAlpha=1;
  if(gold){ctx.save();ctx.translate(gold.x,gold.y);ctx.rotate(t*2);ctx.font='56px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('🌟',0,0);ctx.restore();}
  K.text(ctx,fmt(S.c)+' galletas',300,40,34,'#fff');K.text(ctx,'por segundo: '+fmt(cps()*10/10)+(cps()<10&&cps()>0?(' ('+cps().toFixed(1).replace('.',',')+')'):''),300,76,18,'#ffcc80','center','Nunito,sans-serif');
  UP.forEach((u,i)=>{const col=i%2,row=Math.floor(i/2),x=16+col*290,y=390+row*118,w=278,h=108;const c=cost(i),can=S.c>=c;const vis=i===0||S.own[i-1]>0||S.tot>=UP[i][2]*0.5;B.push({x,y,w,h,fn:()=>vis&&buy(i)});
    ctx.fillStyle=can&&vis?'#fff8e1':'rgba(255,248,225,.35)';K.rr(ctx,x,y,w,h,16);ctx.fill();if(!vis){K.text(ctx,'???',x+w/2,y+h/2,30,'#8d6e63');return;}
    ctx.font='40px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(u[0],x+36,y+46);K.text(ctx,u[1],x+70,y+26,17,'#4e342e','left','Nunito,sans-serif');K.text(ctx,'🍪 '+fmt(c),x+70,y+56,20,can?'#2e7d32':'#b71c1c','left');K.text(ctx,i===0?u[4]:'+'+fmt(u[3]).replace(/^0$/,'0,1')+'/s',x+70,y+86,14,'#6d4c41','left','Nunito,sans-serif');K.text(ctx,String(S.own[i]),x+w-20,y+h/2,34,'#8d6e63','right');});}
K.loop(dt=>{t+=dt;if(K.playing){const p=cps()*dt;S.c+=p;S.tot+=p;saveT+=dt;if(saveT>5){saveT=0;K.save('galleta',S);}if(!gold&&Math.random()<dt/45)gold={x:K.ri(60,540),y:K.ri(90,330),l:8};if(gold){gold.l-=dt;if(gold.l<=0)gold=null;}}
  pops.forEach(p=>{p.y-=60*dt;p.l-=dt;});pops=pops.filter(p=>p.l>0);crumbs.forEach(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=900*dt;c.l-=dt*1.5;});crumbs=crumbs.filter(c=>c.l>0);draw();});
window.addEventListener('beforeunload',()=>K.save('galleta',S));
K.menu({big:'🍪',title:'Galleta Clicker',text:'Pulsa la galleta gigante para hornear galletas. Con ellas contrata abuelas, granjas, fábricas… que hornean solas. A veces aparece una estrella dorada: ¡tócala! Tu progreso se guarda en este navegador.',btn:S.tot>0?'▶ Seguir horneando':'▶ Jugar',onPlay:()=>{state='play';},hint:'Toca la galleta · Espacio también hornea'});
window.__g={get c(){return S.c;},click,buy,cps,cost};
})();
