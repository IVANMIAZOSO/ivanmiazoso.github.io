// Corta la Cuerda — corta las cuerdas para que el caramelo llegue a la boca de Glotón. Código propio.
(function(){"use strict";
const K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,860);
const LV=[
{c:[300,330],ropes:[[300,150]],m:[300,720],stars:[[300,440],[300,540],[300,630]]},
{c:[300,330],ropes:[[150,150],[450,150]],m:[430,730],stars:[[360,400],[450,410],[400,560]]},
{c:[200,300],ropes:[[80,120],[320,120]],m:[120,740],stars:[[200,420],[90,520],[120,640]],pins:[[440,420,200]]},
{c:[300,600],ropes:[[300,460]],m:[300,150],stars:[[300,480],[300,360],[300,250]],bubble:1},
{c:[300,260],ropes:[[120,120],[480,120],[300,60]],m:[110,740],stars:[[220,330],[160,450],[110,600]]},
{c:[150,330],ropes:[[150,130],[380,330]],m:[500,750],stars:[[300,520],[430,545],[520,640]],pins:[[520,470,120]]},
{c:[480,250],ropes:[[540,80],[380,80]],m:[150,740],stars:[[420,380],[300,470],[200,600]],pins:[[230,360,170]]},
{c:[300,640],ropes:[[160,520],[440,520]],m:[480,180],stars:[[300,520],[360,400],[440,300]],bubble:1}];
let lv,c,ropes,stars,pins,got,bub,state='menu',t=0,li=0,total=0,trail=[],down=false,eat=0,fail=0,mouth=0;
function load(){lv=LV[li];c={x:lv.c[0],y:lv.c[1],vx:0,vy:0};ropes=lv.ropes.map(a=>({x:a[0],y:a[1],len:Math.hypot(a[0]-c.x,a[1]-c.y),cut:false}));stars=lv.stars.map(s=>({x:s[0],y:s[1],got:false}));pins=(lv.pins||[]).map(p=>({x:p[0],y:p[1],r:p[2],used:false}));got=0;bub=!!lv.bubble;eat=0;fail=0;trail=[];}
function reset(){li=0;total=0;load();state='play';}
function seg(a,b,c2,d){const r=(b.x-a.x)*(d.y-c2.y)-(b.y-a.y)*(d.x-c2.x);if(!r)return false;const u=((c2.x-a.x)*(d.y-c2.y)-(c2.y-a.y)*(d.x-c2.x))/r,v=((c2.x-a.x)*(b.y-a.y)-(c2.y-a.y)*(b.x-a.x))/r;return u>=0&&u<=1&&v>=0&&v<=1;}
function cutAt(p,q){ropes.forEach(r=>{if(!r.cut&&seg(p,q,{x:r.x,y:r.y},c)){r.cut=true;K.tone(900,0.08,'sawtooth',0.08,300);K.noise(0.08,0.15,3000);}});
  if(bub&&Math.hypot(q.x-c.x,q.y-c.y)<44){bub=false;K.sfx('pop');K.burst(c.x,c.y,16,['#bde7ff','#fff'],200,0.5,5);}}
cv.addEventListener('pointerdown',e=>{if(!K.playing||state!=='play')return;down=true;const p=K.pos(e);trail=[{...p,l:0.25}];cutAt(p,p);});
cv.addEventListener('pointermove',e=>{if(!down||!K.playing)return;const p=K.pos(e),l=trail[trail.length-1];if(l){cutAt(l,p);}trail.push({...p,l:0.25});});
['pointerup','pointercancel','pointerleave'].forEach(v=>cv.addEventListener(v,()=>down=false));
K.on('KeyR',()=>{if(state==='play')load();});
function step(dt){if(eat>0||fail>0)return;const n=4;for(let k=0;k<n;k++){const h=dt/n;c.vy+=(bub?-260:1200)*h;c.vx*=0.9995;c.vy*=0.9995;if(bub){c.vx*=0.995;c.vy=Math.max(c.vy,-160);}c.x+=c.vx*h;c.y+=c.vy*h;
    ropes.forEach(r=>{if(r.cut)return;const dx=c.x-r.x,dy=c.y-r.y,d=Math.hypot(dx,dy);if(d>r.len){const nx=dx/d,ny=dy/d;c.x=r.x+nx*r.len;c.y=r.y+ny*r.len;const vr=c.vx*nx+c.vy*ny;if(vr>0){c.vx-=vr*nx;c.vy-=vr*ny;}}});}
  pins.forEach(p=>{if(!p.used&&Math.hypot(c.x-p.x,c.y-p.y)<p.r){p.used=true;ropes.push({x:p.x,y:p.y,len:Math.hypot(c.x-p.x,c.y-p.y),cut:false});K.tone(500,0.1,'triangle',0.1,800);}});
  stars.forEach(s=>{if(!s.got&&Math.hypot(c.x-s.x,c.y-s.y)<34){s.got=true;got++;K.sfx('coin');K.burst(s.x,s.y,18,['#ffd23f','#fff'],200,0.6,6);}});
  const m=lv.m;mouth=Math.max(0,1-Math.hypot(c.x-m[0],c.y-m[1])/220);
  if(Math.hypot(c.x-m[0],c.y-(m[1]-10))<62){eat=1.3;total+=got;K.sfx('win');K.tone(300,0.3,'sine',0.15,120);}
  if(c.y>920||c.y<-80||c.x<-80||c.x>680){fail=1;K.sfx('lose');}}
function candy(x,y){ctx.save();ctx.translate(x,y);ctx.rotate(t*0.5);ctx.fillStyle='#ff3d6e';[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*16,0);ctx.lineTo(s*34,-12);ctx.lineTo(s*34,12);ctx.closePath();ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=2.5;ctx.stroke();});
  ctx.beginPath();ctx.arc(0,0,20,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,12,0.3,2.5);ctx.stroke();ctx.restore();}
function monster(x,y){const o=Math.max(mouth,eat>0?1:0),bob=Math.sin(t*3)*4;ctx.save();ctx.translate(x,y+bob);ctx.fillStyle='#3dbb4f';ctx.strokeStyle='#111';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,0,62,54,0,0,7);ctx.fill();ctx.stroke();
  [-1,1].forEach(s=>{ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s*24,-24,16,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(s*24+(c.x-x)/60,-24+(c.y-y)/80,6,0,7);ctx.fill();});
  ctx.fillStyle='#7a1030';ctx.beginPath();ctx.ellipse(0,16,30,6+o*24,0,0,7);ctx.fill();ctx.stroke();if(o>0.3){ctx.fillStyle='#fff';ctx.fillRect(-14,16-6-o*24+2,10,8);ctx.fillRect(4,16-6-o*24+2,10,8);}
  ctx.fillStyle='#3dbb4f';ctx.beginPath();ctx.moveTo(-20,-50);ctx.lineTo(-10,-70);ctx.lineTo(0,-50);ctx.lineTo(10,-70);ctx.lineTo(20,-50);ctx.fill();ctx.stroke();ctx.restore();}
function draw(){K.base();const g=ctx.createLinearGradient(0,0,0,860);g.addColorStop(0,'#ffe29a');g.addColorStop(1,'#ffa8a8');ctx.fillStyle=g;ctx.fillRect(0,0,600,860);ctx.fillStyle='rgba(255,255,255,.25)';for(let y=0;y<860;y+=18)for(let x=(y/18)%2*9;x<600;x+=18){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
  if(!lv)return;K.text(ctx,'Nivel '+(li+1)+'/'+LV.length+' · ⭐ '+got+'/3',300,40,30,'#fff');
  ctx.fillStyle='#8b5a2b';ctx.fillRect(lv.m[0]-70,lv.m[1]+40,140,30);ctx.strokeStyle='#111';ctx.lineWidth=4;ctx.strokeRect(lv.m[0]-70,lv.m[1]+40,140,30);
  monster(lv.m[0],lv.m[1]);
  pins.forEach(p=>{ctx.strokeStyle=p.used?'rgba(0,0,0,.1)':'rgba(43,89,195,.45)';ctx.setLineDash([8,8]);ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#2b59c3';ctx.beginPath();ctx.arc(p.x,p.y,10,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.stroke();});
  stars.forEach(s=>{if(s.got)return;ctx.save();ctx.translate(s.x,s.y);ctx.rotate(Math.sin(t*2)*0.2);ctx.fillStyle='#ffd23f';ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?9:22;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();});
  ropes.forEach(r=>{ctx.fillStyle='#555';ctx.beginPath();ctx.arc(r.x,r.y,9,0,7);ctx.fill();if(r.cut)return;const d=Math.hypot(c.x-r.x,c.y-r.y),sag=Math.max(0,r.len-d)*0.6;ctx.strokeStyle='#8b5a2b';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(r.x,r.y);ctx.quadraticCurveTo((r.x+c.x)/2,(r.y+c.y)/2+sag,c.x,c.y);ctx.stroke();ctx.strokeStyle='#d9a066';ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.stroke();ctx.setLineDash([]);});
  if(eat<=0)candy(c.x,c.y);if(bub&&eat<=0){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.fillStyle='rgba(190,230,255,.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(c.x,c.y,42+Math.sin(t*5)*2,0,7);ctx.fill();ctx.stroke();}
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();trail.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();
  if(fail>0)K.text(ctx,'¡Oh, no! Otra vez…',300,430,40,'#ff3d6e');K.drawParts(ctx);}
K.loop(dt=>{t+=dt;trail.forEach(p=>p.l-=dt);trail=trail.filter(p=>p.l>0);if(state==='play'&&K.playing){step(dt);
  if(eat>0){eat-=dt;if(eat<=0){li++;if(li>=LV.length){state='over';const r=K.best('cuerda',total);K.menu({big:'🍬',title:'¡Glotón está lleno!',text:'Estrellas: '+total+' de '+LV.length*3+(r.record?' · ¡Récord!':''),btn:'↻ Jugar otra vez',onPlay:reset});}else load();}}
  if(fail>0){fail-=dt;if(fail<=0)load();}}K.stepParts(dt,300);draw();});
K.menu({big:'🍬',title:'Corta la Cuerda',text:'Desliza el dedo para cortar las cuerdas y lleva el caramelo a la boca de Glotón. Recoge las estrellas por el camino. Los círculos azules enganchan una cuerda nueva al pasar, y la burbuja hace flotar el caramelo: tócala para explotarla.',onPlay:reset,hint:'Desliza para cortar · toca la burbuja · R reinicia el nivel'});
window.__g={get state(){return state;},get c(){return c;},get ropes(){return ropes;},get li(){return li;},cutAll:()=>ropes.forEach(r=>r.cut=true),popBubble:()=>bub=false};
})();
