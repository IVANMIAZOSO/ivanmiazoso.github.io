
const $=id=>document.getElementById(id);
const nf=(n,d=2)=>n.toLocaleString('es-ES',{maximumFractionDigits:d});
const eur=n=>n.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const num=id=>{const e=$(id); if(!e) return NaN; const n=parseFloat(String(e.value).replace(',','.')); return isFinite(n)?n:NaN;};
let modo='a', iva=21, ivaDir='sin';
const F={
 a:()=>'<div class="grid"><div><label for="x">Porcentaje (%)</label><input id="x" type="number" inputmode="decimal" value="20"></div><div><label for="y">De la cantidad</label><input id="y" type="number" inputmode="decimal" value="150"></div></div>',
 b:()=>'<div class="grid"><div><label for="x">Cantidad</label><input id="x" type="number" inputmode="decimal" value="30"></div><div><label for="y">Total</label><input id="y" type="number" inputmode="decimal" value="150"></div></div>',
 c:()=>'<div class="grid"><div><label for="x">Precio original (€)</label><input id="x" type="number" inputmode="decimal" value="80"></div><div><label for="y">Descuento (%)</label><input id="y" type="number" inputmode="decimal" value="25"></div></div><div class="chips" id="dch"><button type="button" data-v="10">10 %</button><button type="button" data-v="20">20 %</button><button type="button" data-v="30">30 %</button><button type="button" data-v="50">50 %</button></div>',
 d:()=>'<div class="grid"><div><label for="x">Importe (€)</label><input id="x" type="number" inputmode="decimal" value="100"></div><div><label>IVA</label><div class="chips" id="ich"><button type="button" data-v="21">21 %</button><button type="button" data-v="10">10 %</button><button type="button" data-v="4">4 %</button></div></div></div><div class="chips" id="idir"><button type="button" data-v="sin">Añadir IVA (el importe es sin IVA)</button><button type="button" data-v="con">Quitar IVA (el importe lleva IVA)</button></div>',
 e:()=>'<div class="grid"><div><label for="x">Valor inicial</label><input id="x" type="number" inputmode="decimal" value="1200"></div><div><label for="y">Valor final</label><input id="y" type="number" inputmode="decimal" value="1350"></div></div>'
};
let share='';
function calc(){ const x=num('x'), y=num('y'); let r='–',l='Resultado',d='';
 if(modo==='a'){ if(isFinite(x)&&isFinite(y)){ l='El '+nf(x)+' % de '+nf(y)+' es'; r=nf(x*y/100,4); d=nf(y)+' × '+nf(x)+' / 100'; } }
 if(modo==='b'){ if(isFinite(x)&&isFinite(y)&&y!==0){ l=nf(x)+' es el'; r=nf(x/y*100,4)+' %'; d='de '+nf(y); } }
 if(modo==='c'){ if(isFinite(x)&&isFinite(y)){ const f=x*(1-y/100); l='Precio final'; r=eur(f); d='Ahorras '+eur(x-f)+' ('+nf(y)+' % sobre '+eur(x)+')'; } }
 if(modo==='d'){ if(isFinite(x)){ const b=ivaDir==='sin'?x:x/(1+iva/100), t=ivaDir==='sin'?x*(1+iva/100):x; l=ivaDir==='sin'?'Total con IVA':'Importe sin IVA'; r=eur(ivaDir==='sin'?t:b); d='Base '+eur(b)+' + IVA '+iva+' %: '+eur(t-b)+' = '+eur(t); } }
 if(modo==='e'){ if(isFinite(x)&&isFinite(y)&&x!==0){ const v=(y-x)/Math.abs(x)*100; l=v>=0?'Subida del':'Bajada del'; r=nf(Math.abs(v),2)+' %'; d='De '+nf(x)+' a '+nf(y)+' ('+(y-x>=0?'+':'')+nf(y-x)+')'; } }
 $('rl').textContent=l; $('r').textContent=r; $('rd').textContent=d; share=l+' '+r+(d?' ('+d+')':''); }
function setModo(m){ modo=m; document.querySelectorAll('#modo button').forEach(b=>b.classList.toggle('on',b.dataset.v===m)); $('f').innerHTML=F[m]();
 ['x','y'].forEach(i=>{const e=$(i); if(e) e.addEventListener('input',calc);});
 const dch=$('dch'); if(dch) dch.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('y').value=b.dataset.v;calc();});
 const ich=$('ich'); if(ich){ ich.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',+b.dataset.v===iva); b.onclick=()=>{iva=+b.dataset.v; ich.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b)); calc();};}); }
 const idr=$('idir'); if(idr){ idr.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.v===ivaDir); b.onclick=()=>{ivaDir=b.dataset.v; idr.querySelectorAll('button').forEach(z=>z.classList.toggle('on',z===b)); calc();};}); }
 calc(); }
document.querySelectorAll('#modo button').forEach(b=>b.onclick=()=>setModo(b.dataset.v));
$('share').onclick=async()=>{ const t='％ '+share+' · Calculado en:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
setModo('a');
