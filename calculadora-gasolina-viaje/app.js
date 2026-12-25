
const $=id=>document.getElementById(id);
const eur=x=>x.toLocaleString('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2});
const f=(x,d)=>x.toLocaleString('es-ES',{maximumFractionDigits:d});
function calc(){ const km=Math.max(0,parseFloat($('km').value)||0)*parseInt($('iv').value), con=Math.max(0,parseFloat($('con').value)||0), pre=Math.max(0,parseFloat($('pre').value)||0);
 const per=Math.max(1,parseInt($('per').value)||1), pea=Math.max(0,parseFloat($('pea').value)||0);
 const l=km*con/100, c=l*pre, tot=c+pea;
 $('tot').textContent=eur(tot);
 $('det').textContent=f(km,0)+' km × '+f(con,1)+' l/100 km = '+f(l,1)+' litros × '+f(pre,3)+' €/l = '+eur(c)+(pea>0?' + '+eur(pea)+' de peajes y gastos':'')+'.';
 $('cada').textContent=per>1?'Cada una de las '+per+' personas pone '+eur(tot/per)+'.':'Coste por km: '+(km>0?f(tot/km,3):'0')+' €.';
 window.siteTrack&&siteTrack('calc'); }
['km','con','pre','per','pea','iv'].forEach(id=>$(id).addEventListener('input',calc)); calc();
$('share').onclick=async()=>{ const t='⛽ '+$('det').textContent+' Coste total: '+$('tot').textContent+'. Calcula tu viaje: '+location.href; try{ if(navigator.share) await navigator.share({title:document.title,text:t}); else { await navigator.clipboard.writeText(t); $('share').textContent='¡Copiado!'; } }catch(e){} };
