
const $=id=>document.getElementById(id);
const NAMES={'11-24':'Nochebuena (24 de diciembre)','11-25':'Navidad (25 de diciembre)','11-31':'Nochevieja (31 de diciembre)','0-6':'el Día de Reyes (6 de enero)'};
let sel={m:11,d:25};
function target(){ const n=new Date(); let y=n.getFullYear(); let t=new Date(y,sel.m,sel.d,0,0,0); if(sel.m===11&&sel.d===31) t=new Date(y+1,0,1,0,0,0);
  if(t<=n){ y++; t=sel.m===11&&sel.d===31?new Date(y+1,0,1,0,0,0):new Date(y,sel.m,sel.d,0,0,0); } return t; }
function tick(){ const t=target(), s=Math.max(0,Math.floor((t-new Date())/1000));
  $('dd').textContent=Math.floor(s/86400); $('hh').textContent=Math.floor(s%86400/3600); $('mm').textContent=Math.floor(s%3600/60); $('ss').textContent=s%60; }
function upd(){ const k=sel.m+'-'+sel.d; $('tit').textContent='Faltan para '+NAMES[k].replace(/^el /,'el ').replace(/^(Nochebuena|Navidad|Nochevieja)/,'$1'); $('fecha').textContent='Hasta las 00:00 del '+target().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'});
  [...$('ev').children].forEach(b=>b.classList.toggle('on',+b.dataset.m===sel.m&&+b.dataset.d===sel.d)); tick(); }
[...$('ev').children].forEach(b=>b.onclick=()=>{ sel={m:+b.dataset.m,d:+b.dataset.d}; upd(); window.siteTrack&&siteTrack('evento'); });
$('share').onclick=async()=>{ const t='🎄 Faltan '+$('dd').textContent+' días para '+NAMES[sel.m+'-'+sel.d]+'. Cuenta atrás en directo:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
upd(); setInterval(tick,1000);
