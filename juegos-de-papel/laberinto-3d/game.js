// Laberinto 3D — explora laberintos generados en primera persona (raycasting propio) y encuentra la salida.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,960,600);
var M,MW,MH,px,py,pa,lvl=1,state='menu',t=0,time,gems,got,img=ctx.createImageData?null:null,mapOn=true,steps=0;
function gen(w,h){ var m=[]; for(var y=0;y<h*2+1;y++){ m.push([]); for(var x=0;x<w*2+1;x++) m[y].push(1); } var st=[[0,0]],seen={'0,0':1}; m[1][1]=0;
  while(st.length){ var c=st[st.length-1],n=[[1,0],[-1,0],[0,1],[0,-1]].filter(function(d){ var a=c[0]+d[0],b=c[1]+d[1]; return a>=0&&b>=0&&a<w&&b<h&&!seen[a+','+b]; }); if(!n.length){ st.pop(); continue; } var d=n[Math.floor(Math.random()*n.length)],a=c[0]+d[0],b=c[1]+d[1]; seen[a+','+b]=1; m[c[1]*2+1+d[1]][c[0]*2+1+d[0]]=0; m[b*2+1][a*2+1]=0; st.push([a,b]); }
  for(var i=0;i<w*h/6;i++){ var xx=K.ri(1,w*2-1),yy=K.ri(1,h*2-1); if(m[yy][xx]===1&&((m[yy][xx-1]===0&&m[yy][xx+1]===0)||(m[yy-1][xx]===0&&m[yy+1][xx]===0))) m[yy][xx]=1+K.ri(0,2)*0+((xx+yy)%3===0?1:0); }
  for(y=0;y<m.length;y++) for(x=0;x<m[0].length;x++) if(m[y][x]===1&&Math.random()<0.25) m[y][x]=2+K.ri(0,1); m[h*2-1][w*2]=9; return m; }
function load(){ var s=4+lvl*2; M=gen(s,s); MW=M[0].length; MH=M.length; px=1.5; py=1.5; pa=M[1][2]===0?0:Math.PI/2; time=0; steps=0; gems=[]; for(var i=0;i<3+lvl;i++){ var x,y; do{ x=K.ri(1,MW-2); y=K.ri(1,MH-2); } while(M[y][x]!==0||(x<3&&y<3)); gems.push({x:x+0.5,y:y+0.5,got:false}); } got=0; state='play'; }
function reset(){ lvl=1; load(); }
var WC={1:[120,60,220],2:[230,60,140],3:[40,160,220],9:[60,230,120]};
var tx={f:0,s:0,r:0};
var touchMove=null; cv.addEventListener('pointerdown',function(e){ var p=K.pos(e); touchMove={x:p.x,y:p.y,cx:p.x,cy:p.y}; }); cv.addEventListener('pointermove',function(e){ if(touchMove){ var p=K.pos(e); touchMove.cx=p.x; touchMove.cy=p.y; } }); window.addEventListener('pointerup',function(){ touchMove=null; });
K.on('KeyM',function(){ mapOn=!mapOn; });
function solid(x,y){ var c=M[Math.floor(y)]&&M[Math.floor(y)][Math.floor(x)]; return c!==0&&c!==undefined&&c!==9?true:c===undefined; }
function step(dt){ time+=dt; var f=0,s=0,r=0; if(K.down('ArrowUp','KeyW')) f=1; if(K.down('ArrowDown','KeyS')) f=-1; if(K.down('ArrowLeft')) r=-1; if(K.down('ArrowRight')) r=1; if(K.down('KeyA')) s=-1; if(K.down('KeyD')) s=1; if(K.down('KeyQ')) r=-1; if(K.down('KeyE')) r=1;
  if(touchMove){ var dx=touchMove.cx-touchMove.x,dy=touchMove.cy-touchMove.y; r=K.clamp(dx/120,-1,1); f=K.clamp(-dy/100,-1,1); if(Math.abs(dx)<10&&Math.abs(dy)<10) f=0.0; }
  pa+=r*2.4*dt; var sp=2.6*dt,nx=px+(Math.cos(pa)*f-Math.sin(pa)*s)*sp*-1*-1,ny=py+(Math.sin(pa)*f+Math.cos(pa)*s)*sp; nx=px+(Math.cos(pa)*f+Math.cos(pa+Math.PI/2)*s)*sp; ny=py+(Math.sin(pa)*f+Math.sin(pa+Math.PI/2)*s)*sp;
  var R=0.2; if(!solid(nx+Math.sign(nx-px)*R,py)) px=nx; if(!solid(px,ny+Math.sign(ny-py)*R)) py=ny; if(f||s) steps+=dt;
  gems.forEach(function(g){ if(!g.got&&Math.hypot(g.x-px,g.y-py)<0.45){ g.got=true; got++; K.sfx('coin'); } });
  if(M[Math.floor(py)][Math.floor(px)+1]===9&&px>MW-2.4&&got===gems.length){ win(); } }
function win(){ state='win'; K.sfx('win'); var b=K.best('l3d'+lvl,Math.round(time),true); setTimeout(function(){ K.menu({big:'🧭',title:'¡Salida encontrada! Nivel '+lvl,text:'Tiempo: <b>'+time.toFixed(1)+' s</b>'+(b.record?'<br>🏆 ¡Récord del nivel!':'<br>Récord: '+b.best+' s'),btn:'Siguiente laberinto ▶',onPlay:function(){ lvl++; load(); }}); },400); }
var zbuf=new Float32Array(240);
function draw(dt){ K.base(); var W=960,H=600; var sky=ctx.createLinearGradient(0,0,0,H/2); sky.addColorStop(0,'#1a0b52'); sky.addColorStop(1,'#ff7ab8'); ctx.fillStyle=sky; ctx.fillRect(0,0,W,H/2); var fl=ctx.createLinearGradient(0,H/2,0,H); fl.addColorStop(0,'#2b1d3a'); fl.addColorStop(1,'#6a4c93'); ctx.fillStyle=fl; ctx.fillRect(0,H/2,W,H/2);
  if(!M) return; var bob=Math.sin(steps*10)*5,COLS=240,cw=W/COLS,fov=Math.PI/3;
  for(var i=0;i<COLS;i++){ var ra=pa-fov/2+fov*i/COLS,dx=Math.cos(ra),dy=Math.sin(ra),mx=Math.floor(px),my=Math.floor(py),ddx=Math.abs(1/dx),ddy=Math.abs(1/dy),stx=dx<0?-1:1,sty=dy<0?-1:1,sdx=(dx<0?px-mx:mx+1-px)*ddx,sdy=(dy<0?py-my:my+1-py)*ddy,side=0,hit=0,n=0;
    while(!hit&&n<64){ if(sdx<sdy){ sdx+=ddx; mx+=stx; side=0; } else { sdy+=ddy; my+=sty; side=1; } var c=M[my]&&M[my][mx]; if(c===undefined){ hit=1; break; } if(c) hit=c; n++; }
    var dist=(side===0?sdx-ddx:sdy-ddy)*Math.cos(ra-pa); zbuf[i]=dist; var h=Math.min(H*3,H/dist),col=WC[hit]||WC[1],sh=Math.max(0.15,1-dist/12)*(side?0.75:1),wx=side===0?py+dist/Math.cos(ra-pa)*dy:px+dist/Math.cos(ra-pa)*dx; wx-=Math.floor(wx);
    var stripe=(wx<0.06||wx>0.94)?0.6:1; ctx.fillStyle='rgb('+(col[0]*sh*stripe|0)+','+(col[1]*sh*stripe|0)+','+(col[2]*sh*stripe|0)+')'; ctx.fillRect(i*cw,H/2-h/2+bob,cw+1,h);
    if(hit===9){ ctx.fillStyle='rgba(255,255,255,'+(0.3+0.2*Math.sin(t*5))+')'; ctx.fillRect(i*cw,H/2-h/2+bob,cw+1,h); } }
  gems.forEach(function(g){ if(g.got) return; var dx=g.x-px,dy=g.y-py,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)-pa; while(a>Math.PI) a-=Math.PI*2; while(a<-Math.PI) a+=Math.PI*2; if(Math.abs(a)>fov/2+0.2) return; var sx=(0.5+a/fov)*W,sz=Math.min(300,H/d*0.35),col=Math.floor(sx/cw); if(col>=0&&col<COLS&&zbuf[col]<d) return; ctx.save(); ctx.translate(sx,H/2+bob+Math.sin(t*3+g.x)*sz*0.15); ctx.rotate(t); ctx.fillStyle='#ffd23f'; ctx.shadowColor='#ffd23f'; ctx.shadowBlur=20; ctx.beginPath(); ctx.moveTo(0,-sz/2); ctx.lineTo(sz/3,0); ctx.lineTo(0,sz/2); ctx.lineTo(-sz/3,0); ctx.fill(); ctx.restore(); });
  if(mapOn){ var ms=Math.min(8,180/MW); ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(10,10,MW*ms+8,MH*ms+8); for(var y=0;y<MH;y++) for(var x=0;x<MW;x++){ var c=M[y][x]; if(c){ ctx.fillStyle=c===9?'#3dff8b':'rgba(255,255,255,.55)'; ctx.fillRect(14+x*ms,14+y*ms,ms,ms); } } gems.forEach(function(g){ if(!g.got){ ctx.fillStyle='#ffd23f'; ctx.fillRect(14+g.x*ms-2,14+g.y*ms-2,4,4); } }); ctx.fillStyle='#ff3d6e'; ctx.beginPath(); ctx.arc(14+px*ms,14+py*ms,3,0,7); ctx.fill(); ctx.strokeStyle='#ff3d6e'; ctx.beginPath(); ctx.moveTo(14+px*ms,14+py*ms); ctx.lineTo(14+(px+Math.cos(pa)*1.5)*ms,14+(py+Math.sin(pa)*1.5)*ms); ctx.stroke(); }
  K.text(ctx,'Nivel '+lvl+'   💎 '+got+'/'+gems.length+'   ⏱ '+time.toFixed(0)+' s',940,30,22,'#fff','right'); if(got===gems.length) K.text(ctx,'¡Busca la puerta verde de salida!',480,570,20,'#3dff8b'); else K.text(ctx,'Recoge todos los diamantes',480,570,18,'#fff','center','Nunito,sans-serif');
  if(touchMove&&K.isTouch){ ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(touchMove.x,touchMove.y,50,0,7); ctx.stroke(); ctx.fillStyle='rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(touchMove.x+K.clamp(touchMove.cx-touchMove.x,-50,50),touchMove.y+K.clamp(touchMove.cy-touchMove.y,-50,50),18,0,7); ctx.fill(); } }
K.loop(function(dt){ t+=dt; if(state==='play'&&K.playing) step(Math.min(dt,0.05)); draw(dt); });
load(); state='menu';
K.menu({big:'🧭',title:'Laberinto 3D',text:'Explora un laberinto en primera persona, recoge todos los diamantes y encuentra la puerta verde. Cada nivel es más grande y se genera al azar.',onPlay:reset,hint:'W/S o ↑↓ avanzar · ← → girar · A/D paso lateral · M mapa · en el móvil arrastra el dedo como un joystick'});
window.__g={get state(){return state;},get pos(){return [px,py,pa];},get got(){return got;}};
})();
