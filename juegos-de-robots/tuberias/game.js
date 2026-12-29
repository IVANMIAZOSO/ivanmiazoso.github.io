// Tuberías — gira las piezas para llevar el agua a todas las casas. Generado desde un árbol, siempre resoluble. Código propio.
(function(){"use strict";
var K=window.K,cv=document.getElementById('c'),ctx=K.fit(cv,600,780);
var N,G,src,lvl,moves,state='menu',t=0,X0,Y0,S,wet,rot=[];
var DX=[0,1,0,-1],DY=[-1,0,1,0];
function gen(){ N=Math.min(4+Math.floor((lvl-1)/2),9); G=[]; for(var i=0;i<N*N;i++) G.push(0); src=[Math.floor(N/2),Math.floor(N/2)]; var seen=new Uint8Array(N*N),st=[src],k0=src[1]*N+src[0]; seen[k0]=1;
  while(st.length){ var idx=st.length-1; if(Math.random()<0.5) idx=K.ri(0,st.length-1); var c=st[idx],opts=[0,1,2,3].filter(function(d){ var x=c[0]+DX[d],y=c[1]+DY[d]; return x>=0&&y>=0&&x<N&&y<N&&!seen[y*N+x]; }); if(!opts.length){ st.splice(idx,1); continue; } var d=opts[K.ri(0,opts.length-1)],nx=c[0]+DX[d],ny=c[1]+DY[d]; G[c[1]*N+c[0]]|=1<<d; G[ny*N+nx]|=1<<((d+2)%4); seen[ny*N+nx]=1; st.push([nx,ny]); }
  rot=[]; for(i=0;i<N*N;i++){ var r=K.ri(0,3); for(var q=0;q<r;q++) G[i]=rotB(G[i]); rot.push(0); } S=Math.floor(540/N); X0=(600-S*N)/2; Y0=160; moves=0; flow(); if(wet.every(function(w){return w;})) return gen(); state='play'; }
function rotB(b){ return ((b<<1)|(b>>3))&15; }
function flow(){ wet=new Array(N*N).fill(false); var st=[src]; wet[src[1]*N+src[0]]=true; while(st.length){ var c=st.pop(),b=G[c[1]*N+c[0]]; for(var d=0;d<4;d++){ if(!(b&(1<<d))) continue; var x=c[0]+DX[d],y=c[1]+DY[d]; if(x<0||y<0||x>=N||y>=N) continue; var k=y*N+x; if(wet[k]) continue; if(G[k]&(1<<((d+2)%4))){ wet[k]=true; st.push([x,y]); } } } }
function reset(){ lvl=K.load('tub-lvl',1); gen(); }
function tap(x,y){ if(state!=='play') return; var k=y*N+x; G[k]=rotB(G[k]); rot[k]=-Math.PI/2; moves++; K.tone(500,0.04,'square',0.06); flow(); if(wet.every(function(w){return w;})){ state='win'; K.sfx('win'); K.burst(300,420,80,['#22a6ff','#7fd6ff','#fff'],320,1,6); lvl++; K.save('tub-lvl',lvl); setTimeout(function(){ K.menu({big:'🚰',title:'¡Agua para todos!',text:'Nivel '+(lvl-1)+' en '+moves+' giros.',btn:'▶ Nivel '+lvl,onPlay:gen}); },900); } }
cv.addEventListener('pointerdown',function(e){ if(!K.playing) return; var p=K.pos(e),x=Math.floor((p.x-X0)/S),y=Math.floor((p.y-Y0)/S); if(x>=0&&y>=0&&x<N&&y<N) tap(x,y); });
function draw(dt){ K.base(); var g=ctx.createLinearGradient(0,0,0,780); g.addColorStop(0,'#2b1d0e'); g.addColorStop(1,'#14202a'); ctx.fillStyle=g; ctx.fillRect(0,0,600,780); if(!G) return; var nw=wet.filter(function(w){return w;}).length;
  K.text(ctx,'Nivel '+lvl,30,45,30,'#ffd23f','left'); K.text(ctx,'Con agua: '+nw+'/'+N*N,570,45,22,'#7fd6ff','right'); K.text(ctx,'Toca una pieza para girarla',300,110,16,'rgba(255,255,255,.6)','center','Nunito,sans-serif');
  for(var y=0;y<N;y++) for(var x=0;x<N;x++){ var k=y*N+x,b=G[k],cx=X0+x*S+S/2,cy=Y0+y*S+S/2; rot[k]=Math.min(0,(rot[k]||0)+dt*12); ctx.fillStyle='rgba(255,255,255,.05)'; K.rr(ctx,X0+x*S+2,Y0+y*S+2,S-4,S-4,8); ctx.fill(); ctx.save(); ctx.translate(cx,cy); ctx.rotate(rot[k]);
    var col=wet[k]?'#22a6ff':'#8a8a8a'; ctx.strokeStyle='#3a3a3a'; ctx.lineWidth=S*0.34; ctx.lineCap='round'; for(var d=0;d<4;d++) if(b&(1<<d)){ ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(DX[d]*S/2,DY[d]*S/2); ctx.stroke(); } ctx.strokeStyle=col; ctx.lineWidth=S*0.22; for(d=0;d<4;d++) if(b&(1<<d)){ ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(DX[d]*S/2,DY[d]*S/2); ctx.stroke(); }
    var deg=[0,1,2,3].filter(function(d){ return b&(1<<d); }).length; ctx.restore(); ctx.font=Math.round(S*0.42)+'px serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; if(x===src[0]&&y===src[1]) ctx.fillText('💧',cx,cy); else if(deg===1) ctx.fillText(wet[k]?'🏡':'🏚️',cx,cy); }
  K.drawParts(ctx); }
K.loop(function(dt){ t+=dt; K.stepParts(dt,300); draw(dt); });
lvl=K.load('tub-lvl',1); gen(); state='menu';
K.menu({big:'🚰',title:'Tuberías',text:'Gira las piezas para que el agua salga del depósito 💧 y llegue a todas las casas. Cuando todas las tuberías estén llenas, pasas de nivel. Cada nivel se crea a partir de una red completa y después se desordena, así que siempre tiene solución.',onPlay:function(){ state='play'; },hint:'Toca o haz clic en una pieza para girarla 90°'});
window.__g={get state(){return state;},get wet(){return wet;},tap:tap,get N(){return N;}};
})();
