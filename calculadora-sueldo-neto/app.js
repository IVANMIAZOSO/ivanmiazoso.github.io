
const $=id=>document.getElementById(id);
const eur=x=>x.toLocaleString('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:2});
const pct=x=>x.toLocaleString('es-ES',{maximumFractionDigits:1})+' %';
const TRAMOS=[[12450,0.19],[20200,0.24],[35200,0.30],[60000,0.37],[300000,0.45],[Infinity,0.47]];
function cuotaEscala(base){
  let prev=0, tot=0;
  for(const [lim,tipo] of TRAMOS){
    if(base<=prev) break;
    tot += (Math.min(base,lim)-prev)*tipo;
    prev=lim;
  }
  return Math.max(0,tot);
}
function calc(){
  const bruto=Math.max(0,parseFloat($('bruto').value)||0);
  const pagas=parseInt($('pagas').value)||12;
  const edad=parseInt($('edad').value)||0;
  const hijos=parseInt($('hijos').value)||0;
  const baseSS=Math.min(bruto, 58914); // tope anual orientativo 2026
  const ss=baseSS*0.0648;
  // Reducción rendimientos del trabajo (art. 20 LIRPF orientativa)
  const rnt=Math.max(0, bruto-ss-2000);
  let red=0;
  if(rnt<=14852) red=7302;
  else if(rnt<19747.5) red=7302 - 1.4929*(rnt-14852);
  const baseLiq=Math.max(0, rnt-red);
  let minPers=5550 + (edad===1?1150:edad===2?2550:0);
  const hAdd=[0,2400,5100,9100,13600];
  minPers += hAdd[Math.min(hijos,4)];
  const irpf=Math.max(0, cuotaEscala(baseLiq)-cuotaEscala(minPers));
  const neto=Math.max(0, bruto-ss-irpf);
  const netoMes=neto/pagas;
  const pNeto=bruto>0?neto/bruto*100:0, pIrpf=bruto>0?irpf/bruto*100:0, pSs=bruto>0?ss/bruto*100:0;
  $('neto-mes').textContent=eur(netoMes)+' / mes';
  $('resumen').textContent='Neto anual: '+eur(neto)+' en '+pagas+' pagas · Retención IRPF efectiva: '+pct(pIrpf)+(pagas===14?' (+ 2 pagas extras de '+eur(netoMes)+')':'')+'.';
  $('b-neto').style.width=pNeto.toFixed(1)+'%';
  $('b-irpf').style.width=pIrpf.toFixed(1)+'%';
  $('b-ss').style.width=pSs.toFixed(1)+'%';
  $('desglose').innerHTML=[
    ['Salario bruto',bruto,bruto/pagas,100],
    ['Seguridad Social (6,48 %)',-ss,-ss/pagas,pSs],
    ['Retención IRPF estimada',-irpf,-irpf/pagas,pIrpf],
    ['Sueldo neto',neto,netoMes,pNeto]
  ].map(([k,a,m,p],i)=>'<tr'+(i===3?' style="font-weight:700"':'')+'><td>'+k+'</td><td>'+eur(a)+'</td><td>'+eur(m)+'</td><td>'+pct(p)+'</td></tr>').join('');
  window.siteTrack&&siteTrack('calc');
}
['bruto','pagas','edad','hijos'].forEach(id=>$(id).addEventListener('input',calc));
document.querySelectorAll('.quick').forEach(b=>b.onclick=()=>{ $('bruto').value=b.dataset.v; calc(); });
calc();
$('share').onclick=async()=>{ const t='💶 Con '+eur(parseFloat($('bruto').value)||0)+' brutos salen '+$('neto-mes').textContent+' netos ('+$('pagas').value+' pagas). Calcúlalo aquí:'; try{ if(navigator.share) await navigator.share({title:document.title,text:t,url:location.href}); else { await navigator.clipboard.writeText(t+' '+location.href); $('share').textContent='¡Copiado!'; } }catch(e){} };
