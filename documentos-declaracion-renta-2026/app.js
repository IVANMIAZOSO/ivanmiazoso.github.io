/* utilidades comunes */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function confetti(cols,n){ if(RM) return; const cv=document.createElement('canvas'); cv.className='tconf'; document.body.appendChild(cv);
  const d=Math.min(devicePixelRatio||1,2); cv.width=innerWidth*d; cv.height=innerHeight*d; const x=cv.getContext('2d'); x.scale(d,d);
  const P=[]; for(let i=0;i<(n||140);i++) P.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*13-4,s:Math.random()*8+5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length]});
  let t=0; (function f(){ x.clearRect(0,0,innerWidth,innerHeight); P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore();});
    if(++t<170) requestAnimationFrame(f); else cv.remove(); })(); }
async function shareText(t,btn){ try{ if(navigator.share){ await navigator.share({text:t}); return; } }catch(e){ return; }
  try{ await navigator.clipboard.writeText(t); if(btn){ const o=btn.innerHTML; btn.innerHTML='✅ ¡Copiado!'; setTimeout(()=>btn.innerHTML=o,1800);} }catch(e){ prompt('Copia el texto:',t); } }
function waLink(t){ return 'https://wa.me/?text='+encodeURIComponent(t); }
function rng(seed){ let a=seed>>>0; return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function dayNum(){ const d=new Date(); return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,16))/864e5); }
let _ac=null; function beep(f=660,ms=120,type='sine',vol=.08){ try{ _ac=_ac||new (window.AudioContext||window.webkitAudioContext)(); const o=_ac.createOscillator(),g=_ac.createGain(); o.type=type;o.frequency.value=f;g.gain.value=vol;o.connect(g);g.connect(_ac.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,_ac.currentTime+ms/1000);o.stop(_ac.currentTime+ms/1000+.02);}catch(e){} }
function shuffle(a,r=Math.random){ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }


const E=id=>document.getElementById(id);
const euro=n=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(Number.isFinite(n)?n:0);
const num=(v,min=0,max=1e7)=>{const n=parseFloat(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):min;};
function say(t){E('status').textContent=t;}
function download31(name,data,type){const b=new Blob([data],{type:type||'text/plain;charset=utf-8'});const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
async function copy31(t){try{await navigator.clipboard.writeText(t);say('Copiado al portapapeles.');}catch(e){window.prompt('Copia el texto:',t);}}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function store(k,v){try{if(arguments.length>1)localStorage.setItem(k,JSON.stringify(v));else return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function group(id,items,get,set){
 const el=E(id);
 function draw(){el.innerHTML=items.map(it=>'<button type="button" data-v="'+esc(it[0])+'" aria-pressed="'+(String(get())===String(it[0]))+'">'+(it[2]?'<i class="sw" style="background:'+it[2]+'"></i>':'')+esc(it[1])+'</button>').join('');}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;set(b.dataset.v);draw();});
 draw();return draw;
}
function png(id,name,bg){
 const svg=E(id).cloneNode(true),vb=svg.viewBox.baseVal;
 svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',vb.width*2);svg.setAttribute('height',vb.height*2);
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml;charset=utf-8'}));
 const im=new Image();
 im.onload=()=>{const c=document.createElement('canvas');c.width=vb.width*2;c.height=vb.height*2;const x=c.getContext('2d');x.fillStyle=bg||'#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
 c.toBlob(b=>{if(!b){say('No se ha podido crear la imagen.');return;}const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);say('Imagen descargada.');},'image/png');};
 im.onerror=()=>{URL.revokeObjectURL(url);say('No se ha podido crear la imagen.');};im.src=url;
}

const NL=String.fromCharCode(10);
const cats={
base:['Para todo el mundo','📁'],
trabajo:['Trabajo por cuenta ajena','💼'],
paro:['Paro u otras prestaciones','🧾'],
pension:['Pensión o jubilación','🌼'],
autonomo:['Actividad como autónomo','🛠️'],
familia:['Hijos u otros familiares a cargo','👨‍👩‍👧'],
vivienda:['Vivienda propia','🏠'],
inquilino:['Vivía de alquiler','🔑'],
alquiler:['Alquilé una vivienda o local','🏘️'],
inversion:['Inversiones, ventas o criptomonedas','📈'],
donativos:['Donativos y cuotas','🤝'],
ahorro:['Planes de pensiones','🌱'],
ventavivienda:['Compré o vendí un inmueble','🔨'],
otros:['Otros cambios o ingresos','🌍']
};
const D=[
['base','DNI, NIE o documento identificativo','Ten a mano los datos de todas las personas que figuren en la declaración.'],
['base','Acceso a la sede electrónica','Prepara tu certificado electrónico, Cl@ve, DNI electrónico o número de referencia.'],
['base','Declaración del año anterior','Te ayudará a comparar datos y recordar información de ejercicios anteriores.'],
['base','Informe de datos fiscales','Descárgalo de la Agencia Tributaria cuando esté disponible y compáralo con tus documentos.'],
['base','Datos de la cuenta bancaria','Comprueba que el IBAN para la devolución o el pago está actualizado.'],
['base','Certificados bancarios','Revisa intereses de cuentas y depósitos, retenciones y otros productos financieros.'],
['base','Deducciones de tu comunidad autónoma','Consulta las deducciones autonómicas que te correspondan y reúne sus justificantes.'],

['trabajo','Certificados de retenciones de cada pagador','Incluye todos los empleadores de 2026, aunque solo hayas trabajado allí unos meses.'],
['trabajo','Últimas nóminas de cada empresa','Sirven para contrastar ingresos brutos, cotizaciones y retenciones.'],
['trabajo','Cuotas sindicales o colegiales','Guarda los justificantes si pagaste estas cuotas durante 2026.'],
['trabajo','Documentación de despido o fin de contrato','Solo si terminaste una relación laboral: carta, acuerdo y justificantes de indemnización.'],

['paro','Certificado de prestaciones del SEPE','Comprueba las prestaciones por desempleo y las retenciones del año.'],
['paro','Otras prestaciones recibidas','Reúne los certificados de incapacidad, subsidios u otras ayudas que hayas cobrado.'],

['pension','Certificado anual de pensiones','Solicítalo o descárgalo de cada entidad que te haya pagado una pensión.'],
['pension','Justificantes de rescates','Incluye los rescates de planes de pensiones o seguros que hayas realizado.'],

['autonomo','Libros de ingresos, gastos e inversiones','Cierra los registros correspondientes al ejercicio 2026.'],
['autonomo','Facturas emitidas y recibidas','Conserva las facturas y justificantes que respaldan tus registros.'],
['autonomo','Cuotas de autónomos','Reúne los justificantes de las cotizaciones pagadas.'],
['autonomo','Pagos fraccionados y retenciones','Ten localizados los modelos presentados durante el año y los certificados de retenciones.'],

['familia','Identificación de hijos y familiares','Anota qué familiares vas a incluir y comprueba que sus datos están actualizados.'],
['familia','Cambios familiares de 2026','Nacimiento, adopción, matrimonio, separación o fallecimiento: reúne la documentación correspondiente.'],
['familia','Gastos de guardería o cuidado','Conserva justificantes si pueden dar derecho a una deducción.'],
['familia','Pensiones por alimentos o compensatorias','Si pagaste o recibiste estas cantidades, prepara el convenio o la resolución judicial y los pagos.'],
['familia','Certificados de discapacidad','Inclúyelos si corresponde y revisa que el grado reconocido coincida con tus datos.'],

['vivienda','Recibo del IBI o referencias catastrales','Identifica tu vivienda habitual y cualquier otra propiedad que tuvieras en 2026.'],
['vivienda','Certificado anual de la hipoteca','Revisa especialmente si puedes conservar algún derecho de deducción por una compra anterior.'],
['vivienda','Facturas de reformas o mejoras','Guarda las facturas y los certificados energéticos si vas a revisar deducciones por obras.'],

['inquilino','Contrato de alquiler','Ten localizados los datos del arrendador y de la vivienda.'],
['inquilino','Justificantes del alquiler pagado','Recibos o transferencias de 2026, por si puedes aplicar una deducción estatal o autonómica.'],

['alquiler','Contratos de los inmuebles alquilados','Anota los periodos en los que cada inmueble estuvo alquilado y los ingresos cobrados.'],
['alquiler','Gastos de los inmuebles','IBI, comunidad, seguros, reparaciones, intereses y suministros que hayas asumido.'],
['alquiler','Escritura de adquisición','Necesaria para revisar el valor de adquisición y la amortización.'],

['inversion','Informes fiscales de bancos y brókeres','Incluye fondos, acciones, dividendos y operaciones realizadas durante 2026.'],
['inversion','Compra y venta de activos','Conserva fechas, importes y comisiones para justificar ganancias o pérdidas.'],
['inversion','Operaciones con criptomonedas','Exporta los movimientos de las plataformas y carteras, incluidos intercambios entre criptomonedas.'],

['donativos','Certificados de donaciones','Pide los certificados a las entidades beneficiarias.'],
['donativos','Cuotas a partidos políticos','Guarda los justificantes si realizaste aportaciones.'],

['ahorro','Certificados de aportaciones','Solicita el certificado de aportaciones a planes de pensiones u otros sistemas de previsión.'],

['ventavivienda','Escrituras de compra y venta','Reúne la escritura actual y, si vendiste, también la de adquisición.'],
['ventavivienda','Gastos e impuestos de la operación','Notaría, registro, impuestos, intermediación y mejoras realizadas en el inmueble.'],
['ventavivienda','Justificantes de reinversión','Si vendiste tu vivienda habitual y compraste otra, conserva los documentos de ambas operaciones.'],

['otros','Certificado de empadronamiento o cambio de domicilio','Útil si cambiaste de comunidad autónoma durante 2026.'],
['otros','Ingresos obtenidos en el extranjero','Reúne justificantes de ingresos y de impuestos pagados fuera de España.'],
['otros','Premios, herencias o subvenciones','Guarda la documentación para comprobar si tienen algún efecto en tu declaración.']
].map((d,i)=>({id:'d'+i,c:d[0],title:d[1],desc:d[2]}));
let S=store('d0101-renta')||{selected:['trabajo'],done:[],custom:[]};
let filter='todos',q='';
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function visible(){return D.filter(d=>d.c==='base'||S.selected.includes(d.c)).concat(S.custom.map(d=>({id:d.id,c:'custom',title:d.title,desc:'Documento añadido por ti.',custom:true})));}
E('situations').innerHTML=Object.keys(cats).filter(k=>k!=='base').map(k=>'<label class="sit"><span class="ico" aria-hidden="true">'+cats[k][1]+'</span><span class="txt">'+cats[k][0]+'</span><input type="checkbox" data-cat="'+k+'"></label>').join('');
const syncFilter=group('filter',[['todos','Todos'],['pendientes','Pendientes'],['hechos','Preparados']],()=>filter,v=>{filter=v;render();});
function render(){
const all=visible(),done=all.filter(d=>S.done.includes(d.id)).length,p=all.length?Math.round(done/all.length*100):0;
$$('[data-cat]').forEach(x=>x.checked=S.selected.includes(x.dataset.cat));
E('percent').textContent=p+' %';E('ring').style.setProperty('--p',p+'%');
E('count').textContent=done+' de '+all.length+' preparados';
const next=all.find(d=>!S.done.includes(d.id));E('next').textContent=next?'Siguiente: '+next.title.toLowerCase()+'.':'¡Has reunido todos los documentos de tu lista!';
const shown=all.filter(d=>(filter==='todos'||(filter==='hechos'?S.done.includes(d.id):!S.done.includes(d.id)))&&(!q||norm(d.title+' '+d.desc).includes(norm(q))));
const order=Object.keys(cats).concat('custom');
E('docs').innerHTML=order.map(c=>{const ds=shown.filter(d=>d.c===c);if(!ds.length)return '';return '<div class="docgroup"><h3>'+(c==='custom'?'Mis documentos':cats[c][0])+'</h3>'+ds.map(d=>'<div class="doc '+(S.done.includes(d.id)?'done':'')+'"><input type="checkbox" id="'+d.id+'" data-doc="'+d.id+'" '+(S.done.includes(d.id)?'checked':'')+'><label class="txt" for="'+d.id+'"><b>'+esc(d.title)+'</b><span class="desc">'+esc(d.desc)+'</span></label>'+(d.custom?'<button type="button" data-del="'+d.id+'" aria-label="Eliminar '+esc(d.title)+'">✕</button>':'')+'</div>').join('')+'</div>';}).join('')||'<p class="empty">No hay documentos que coincidan con este filtro.</p>';
store('d0101-renta',S);
}
E('situations').onchange=e=>{const k=e.target.dataset.cat;if(!k)return;S.selected=S.selected.filter(x=>x!==k);if(e.target.checked)S.selected.push(k);render();};
E('docs').onchange=e=>{const k=e.target.dataset.doc;if(!k)return;S.done=S.done.filter(x=>x!==k);if(e.target.checked)S.done.push(k);const y=window.scrollY;render();window.scrollTo(0,y);const el=E(k);if(el)el.focus({preventScroll:true});};
E('docs').onclick=e=>{const b=e.target.closest('[data-del]');if(!b)return;S.custom=S.custom.filter(d=>d.id!==b.dataset.del);S.done=S.done.filter(x=>x!==b.dataset.del);render();};
E('search').oninput=e=>{q=e.target.value;render();};
E('custom').onsubmit=e=>{e.preventDefault();const v=E('customText').value.trim();if(!v)return;S.custom.push({id:'c'+Date.now(),title:v});E('customText').value='';render();};
function text(pending){return 'Documentos para la declaración de la Renta 2026 (campaña 2027)'+NL+NL+visible().filter(d=>!pending||!S.done.includes(d.id)).map(d=>(S.done.includes(d.id)?'[x] ':'[ ] ')+d.title).join(NL);}
E('print').onclick=()=>{filter='todos';q='';E('search').value='';syncFilter();render();window.print();};
E('download').onclick=()=>download31('documentos-renta-2026.txt',text(false));
E('copy').onclick=()=>copy31(text(true));
E('reset').onclick=()=>{if(confirm('¿Quieres borrar tus selecciones y reiniciar la lista?')){S={selected:[],done:[],custom:[]};render();}};
render();
