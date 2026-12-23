
const $=id=>document.getElementById(id);
const hsl2hex=(h,s,l)=>{ s/=100;l/=100; const k=n=>(n+h/30)%12, a=s*Math.min(l,1-l), fn=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))); return '#'+[0,8,4].map(n=>Math.round(fn(n)*255).toString(16).padStart(2,'0')).join(''); };
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const lum=h=>{ const [r,g,b]=rgb(h); return (0.299*r+0.587*g+0.114*b)/255; };
const R=(a,b)=>a+Math.random()*(b-a);
let cols=[], locks=[false,false,false,false,false];
function gen(){ const h=R(0,360), m=$('harm').value; const out=[];
 for(let i=0;i<5;i++){ let H=h,S=R(45,85),L=R(30,75);
  if(m==='ana') H=h+(i-2)*22; else if(m==='comp') H=h+(i%2?180:0)+R(-8,8); else if(m==='tri') H=h+(i%3)*120; else if(m==='mono'){ S=R(50,75); L=18+i*15; } else H=R(0,360);
  out.push(hsl2hex(((H%360)+360)%360,S,L)); }
 cols=cols.length?cols.map((c,i)=>locks[i]?c:out[i]):out; draw(); history.replaceState(null,'','#'+cols.map(c=>c.slice(1)).join('-')); window.siteTrack&&siteTrack('calc'); }
function draw(){ const p=$('pal'); p.innerHTML='';
 cols.forEach((c,i)=>{ const d=document.createElement('div'); d.className='sw'; d.style.background=c; d.style.color=lum(c)>0.6?'#1b1b1b':'#fff';
  d.innerHTML='<button type="button" class="lk" aria-label="Bloquear">'+(locks[i]?'🔒':'🔓')+'</button><b>'+c.toUpperCase()+'</b><small>rgb('+rgb(c).join(', ')+')</small>';
  d.onclick=e=>{ if(e.target.classList.contains('lk')){ locks[i]=!locks[i]; draw(); return; } navigator.clipboard&&navigator.clipboard.writeText(c.toUpperCase()).catch(()=>{}); d.querySelector('b').textContent='¡Copiado!'; setTimeout(draw,900); };
  p.appendChild(d); });
 const dm=$('demo'); dm.style.background=cols[0]; dm.style.color=lum(cols[0])>0.6?'#1b1b1b':'#fff'; dm.querySelector('b').style.color=cols[4]; const s=dm.querySelector('span'); s.style.background=cols[2]; s.style.color=lum(cols[2])>0.6?'#1b1b1b':'#fff'; }
const hs=location.hash.slice(1).split('-'); if(hs.length===5&&hs.every(x=>/^[0-9a-f]{6}$/i.test(x))){ cols=hs.map(x=>'#'+x.toLowerCase()); draw(); } else gen();
$('gen').onclick=gen; $('harm').onchange=gen;
addEventListener('keydown',e=>{ if(e.code==='Space'&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)){ e.preventDefault(); gen(); } });
$('css').onclick=()=>{ const t=':root{\n'+cols.map((c,i)=>'  --color-'+(i+1)+': '+c+';').join('\n')+'\n}'; navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{$('css').textContent='¡CSS copiado!';}).catch(()=>{}); };
$('png').onclick=()=>{ const cv=document.createElement('canvas'); cv.width=1000; cv.height=400; const x=cv.getContext('2d'); cols.forEach((c,i)=>{ x.fillStyle=c; x.fillRect(i*200,0,200,400); x.fillStyle=lum(c)>0.6?'#1b1b1b':'#fff'; x.font='bold 28px sans-serif'; x.textAlign='center'; x.fillText(c.toUpperCase(),i*200+100,370); }); const a=document.createElement('a'); a.download='paleta.png'; a.href=cv.toDataURL('image/png'); a.click(); window.siteTrack&&siteTrack('download'); };
$('share').onclick=async()=>{ const t='🎨 Mira esta paleta de colores: '+cols.join(' '); try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Enlace copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
