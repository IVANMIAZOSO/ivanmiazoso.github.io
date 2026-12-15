
const $=id=>document.getElementById(id);
const rows=$('rows');
function addRow(name,n,p){ const tr=document.createElement('tr');
 tr.innerHTML='<td><input type="text" value="'+name+'" aria-label="Evaluación"></td><td class="num"><input type="number" min="0" max="10" step="0.01" inputmode="decimal" value="'+n+'" aria-label="Nota"></td><td class="num"><input type="number" min="0" max="100" step="1" inputmode="decimal" value="'+p+'" aria-label="Peso"></td>';
 tr.querySelectorAll('input').forEach(i=>i.addEventListener('input',calc)); rows.appendChild(tr); }
function data(){ return [...rows.children].map(tr=>{ const v=tr.querySelectorAll('input'); return [parseFloat(v[1].value),parseFloat(v[2].value)]; }).filter(([n,p])=>!isNaN(n)&&!isNaN(p)&&p>0); }
const f=x=>x.toLocaleString('es-ES',{maximumFractionDigits:2,minimumFractionDigits:2});
function calc(){ const d=data(); const sp=d.reduce((a,[n,p])=>a+p,0), s=d.reduce((a,[n,p])=>a+n*p,0);
 $('media').textContent=sp?f(s/sp):'-'; $('peso').textContent=sp?('Peso total introducido: '+sp+'%'):'';
 const pf=parseFloat($('pf').value), obj=parseFloat($('obj').value);
 if(!sp||isNaN(pf)||isNaN(obj)||pf<=0){ $('need').textContent='-'; $('needtxt').textContent=''; return; }
 const need=(obj*(sp+pf)-s)/pf; $('need').textContent=f(Math.max(need,0));
 $('needtxt').textContent= need>10?'❌ Con estas notas no llegas a una media de '+f(obj)+' ni sacando un 10 en el examen final (haría falta un '+f(need)+').' : need<=0?'🎉 Ya llegas a esa media aunque saques un 0 en el examen.':'Necesitas sacar al menos un '+f(need)+' en el examen que falta para llegar a una media de '+f(obj)+'.';
 window.siteTrack&&siteTrack('calc'); }
addRow('Examen 1',6,30); addRow('Trabajo',7.5,30); addRow('Examen 2',4,0);
$('add').onclick=()=>{ addRow('Nota '+(rows.children.length+1),'',''); };
['pf','obj'].forEach(id=>$(id).addEventListener('input',calc)); calc();
$('share').onclick=async()=>{ const t='🎓 Calculadora de nota media y nota necesaria en el examen final:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} window.siteTrack&&siteTrack('share'); };
