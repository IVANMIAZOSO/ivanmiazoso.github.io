
const $=id=>document.getElementById(id);
function mk(){ const n=($('nom').value.trim()||'un niño o niña muy majo/a'); const L=$('reg').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,5); const t=$('tono').value;
 const lista=L.length?L.map(x=>'  • '+x).join('\n'):'  • (lo que vosotros queráis traerme)';
 let s;
 if(t==='t') s='Queridos Reyes Magos de Oriente, Melchor, Gaspar y Baltasar:\n\nMe llamo '+n+' y os escribo con mucha ilusión. Este año he intentado portarme bien, ayudar en casa y ser buen@ con mi familia.\n\nSi tenéis sitio en los camellos, me haría muy feliz recibir:\n'+lista+'\n\nOs dejaré agua para los camellos y algo de comer para vosotros. Muchas gracias por todo.\n\nUn beso muy grande,\n'+n;
 else if(t==='d') s='¡Hola, Majestades! Melchor, Gaspar y Baltasar:\n\nSoy '+n+', y sí, sigo existiendo. Este año me he portado… digamos que «bastante bien» (los detalles, mejor dejarlos).\n\nAprovechando que tenéis camellos con mucha capacidad de carga, os pido:\n'+lista+'\n\nPD: prometo dejar turrón para vosotros y no preguntar cómo entráis en casa.\n\nAtentamente,\n'+n;
 else s='A SS. MM. los Reyes Magos de Oriente:\n\nYo, '+n+', me dirijo a Sus Majestades para solicitar, si procede, los siguientes obsequios:\n'+lista+'\n\nAgradezco de antemano su atención y su generosidad.\n\nAtentamente,\n'+n;
 $('out').textContent=s; window.siteTrack&&siteTrack('make'); }
$('mk').onclick=mk;
$('copy').onclick=async()=>{ try{await navigator.clipboard.writeText($('out').textContent); $('copy').textContent='✅ Copiada';}catch(e){prompt('Copia:',$('out').textContent);} setTimeout(()=>$('copy').textContent='📋 Copiar',1500); };
$('print').onclick=()=>window.print();
