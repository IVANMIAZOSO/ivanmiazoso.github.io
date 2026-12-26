
const $=id=>document.getElementById(id);
let mode='wake';
const fmt=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
function parseTime(v){const [h,m]=(v||'07:00').split(':').map(Number);const d=new Date();d.setHours(h||0,m||0,0,0);return d;}
function calc(){
  const lat=Math.max(0,Math.min(90,parseInt($('lat').value||'15',10)||0));
  let base, dir, title;
  if(mode==='wake'){base=parseTime($('hora').value);dir=-1;title='Para despertarte a las '+fmt(base)+', acuéstate a las:';}
  else{base=mode==='sleep'?new Date():parseTime($('hora').value);dir=1;title='Si te duermes hacia las '+fmt(new Date(base.getTime()+lat*60000))+', despiértate a las:';}
  const cycles=[6,5,4,3];
  const cards=cycles.map(c=>{
    const mins=dir*(lat+c*90);
    const d=new Date(base.getTime()+mins*60000);
    const hrs=(c*90/60).toFixed(1).replace('.0','').replace('.',',');
    const tag=c>=5?'<span class="su-ok">Recomendado</span>':c===4?'<span class="su-mid">Justo</span>':'<span class="su-low">Poco</span>';
    return '<div class="su-card'+(c>=5?' best':'')+'"><div class="su-time">'+fmt(d)+'</div><div>'+c+' ciclos · '+hrs+' h</div>'+tag+'</div>';
  }).join('');
  $('out').innerHTML='<h3>'+title+'</h3><div class="su-grid">'+cards+'</div><p class="muted">Incluye '+lat+' min para quedarte dormido. Cada ciclo dura unos 90 min.</p>';
  window.siteTrack&&siteTrack('calc');
}
document.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#modes button').forEach(o=>o.classList.remove('on'));b.classList.add('on');mode=b.dataset.m;
  $('time-wrap').hidden=(mode==='sleep');
  $('hora-lbl').textContent=mode==='bed'?'¿A qué hora te acuestas?':'¿A qué hora quieres despertarte?';
  calc();
});
$('calc').onclick=calc;$('hora').addEventListener('input',calc);$('lat').addEventListener('input',calc);
calc();
