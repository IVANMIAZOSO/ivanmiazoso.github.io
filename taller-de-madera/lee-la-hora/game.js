// ¿Qué Hora Es? — lee el reloj de agujas y elige la hora correcta contra el tiempo. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
let state='menu',t=0,h,m,opts,score,lives,time,streak,fb,fbT;
const fmt=(h,m)=>h+':'+(m<10?'0':'')+m;
function q(){const step=score<5?30:score<12?15:5;h=K.ri(1,12);m=K.ri(0,60/step-1)*step;const s=new Set([fmt(h,m)]);while(s.size<4){const dh=K.ri(-2,2),dm=[0,step,-step,2*step][K.ri(0,3)];let hh=((h+dh-1+12)%12)+1,mm=((m+dm)%60+60)%60;if(Math.random()<.3){hh=(m/5|0)||12;mm=(h%12)*5;}s.add(fmt(hh,mm));}opts=[...s].sort(()=>Math.random()-.5);time=8;}
function reset(){score=0;lives=3;streak=0;fbT=0;q();state='play';}
function pick(i){if(fbT>0)return;const ok=opts[i]===fmt(h,m);fb={i,ok};fbT=0.8;if(ok){score++;streak++;K.sfx('coin');}else{lives--;streak=0;K.sfx('bad');}setTimeout(()=>{if(lives<=0){state='over';const r=K.best('hora',score);K.menu({big:'🕰️',title:score+' horas acertadas',text:r.record?'¡Récord!':'Récord: '+r.best,btn:'↻ Otra vez',onPlay:reset});}else q();},800);}
cv.addEventListener('pointerdown',e=>{if(state!=='play'||!K.playing)return;const p=K.pos(e);opts.forEach((o,i)=>{const x=40+(i%2)*270,y=620+Math.floor(i/2)*100;if(p.x>x&&p.x<x+250&&p.y>y&&p.y<y+84)pick(i);});});
K.on('Digit1',()=>pick(0));K.on('Digit2',()=>pick(1));K.on('Digit3',()=>pick(2));K.on('Digit4',()=>pick(3));
function update(dt){if(fbT>0){fbT-=dt;return;}time-=dt;if(time<=0){lives--;streak=0;K.sfx('bad');fb={i:-1};fbT=0.8;setTimeout(()=>{if(lives<=0){state='over';K.menu({big:'🕰️',title:score+' horas acertadas',text:'¡Se acabó el tiempo!',btn:'↻ Otra vez',onPlay:reset});}else q();},800);}}
function draw(){K.base();ctx.fillStyle='#d6b48c';ctx.fillRect(0,0,600,860);for(let i=0;i<20;i++){ctx.strokeStyle='rgba(94,59,31,.15)';ctx.beginPath();ctx.moveTo(0,i*45);ctx.quadraticCurveTo(300,i*45+20,600,i*45);ctx.stroke();}if(h==null)return;
  K.text(ctx,'✔ '+score+'  ·  '+'❤️'.repeat(Math.max(0,lives))+(streak>2?'  · racha '+streak:''),300,40,22,'#3d2314');ctx.fillStyle='rgba(0,0,0,.15)';K.rr(ctx,100,64,400,14,7);ctx.fill();ctx.fillStyle=time>3?'#2a9d8f':'#a4161a';K.rr(ctx,100,64,50*Math.max(0,time),14,7);ctx.fill();
  const cx=300,cy=340,R=200;ctx.fillStyle='#7f5539';ctx.beginPath();ctx.arc(cx,cy,R+22,0,7);ctx.fill();ctx.fillStyle='#fff8ec';ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();for(let i=0;i<60;i++){const a=i/60*Math.PI*2;ctx.strokeStyle='#5e3b1f';ctx.lineWidth=i%5?2:5;ctx.beginPath();ctx.moveTo(cx+Math.sin(a)*R*(i%5?.93:.88),cy-Math.cos(a)*R*(i%5?.93:.88));ctx.lineTo(cx+Math.sin(a)*R*.98,cy-Math.cos(a)*R*.98);ctx.stroke();}
  for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;K.text(ctx,i+'',cx+Math.sin(a)*R*.74,cy-Math.cos(a)*R*.74,30,'#3d2314');}
  const ha=((h%12)+m/60)/12*Math.PI*2,ma=m/60*Math.PI*2;ctx.lineCap='round';ctx.strokeStyle='#3d2314';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.sin(ha)*R*.5,cy-Math.cos(ha)*R*.5);ctx.stroke();ctx.lineWidth=7;ctx.strokeStyle='#a4161a';ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.sin(ma)*R*.82,cy-Math.cos(ma)*R*.82);ctx.stroke();ctx.fillStyle='#e9c46a';ctx.beginPath();ctx.arc(cx,cy,12,0,7);ctx.fill();
  opts.forEach((o,i)=>{const x=40+(i%2)*270,y=620+Math.floor(i/2)*100;let c='#fff8ec';if(fbT>0&&o===fmt(h,m))c='#95d5b2';else if(fbT>0&&fb&&fb.i===i)c='#f4978e';ctx.fillStyle='rgba(94,59,31,.3)';K.rr(ctx,x+3,y+5,250,84,16);ctx.fill();ctx.fillStyle=c;K.rr(ctx,x,y,250,84,16);ctx.fill();K.text(ctx,o,x+125,y+44,40,'#3d2314');});}
K.loop(dt=>{t+=dt;if(state==='play'&&K.playing)update(dt);draw();});
K.menu({big:'🕰️',title:'¿Qué Hora Es?',text:'Mira el reloj de agujas y elige la hora correcta antes de que se acabe el tiempo. La aguja corta marca las horas y la larga, los minutos. Empieza con horas en punto y medias y luego se complica.',onPlay:reset,hint:'Toca la respuesta'});
window.__g={get state(){return state;},get ans(){return fmt(h,m);},get opts(){return opts;},pick};
})();
