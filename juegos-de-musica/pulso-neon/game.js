// Pulso Neón — plataformas rítmico. Código, gráficos y música (Web Audio) propios.
(function () {
"use strict";
var PN = window.PN, K = window.K, DT = PN.DT, TOP = PN.TOP;
var cv = document.getElementById('c'), ctx = K.fit(cv, 960, 540);
var S = 40, GY = 470, PX = 7;
var lvl = null, lvlIndex = 0, st = null, acc = 0, attempts = 0, mode = 'menu', practice = false, checkpoints = [], deadT = 0, winT = 0, replay = null, fromEditor = false;
var trail = [], bgShapes = [], best = K.load('pn-best', {}), attemptText = 0, flashA = 0;
for (var i = 0; i < 18; i++) bgShapes.push({ x: Math.random() * 1400, y: Math.random() * 380, s: 30 + Math.random() * 90, r: Math.random() * 6, v: 0.15 + Math.random() * 0.35 });
// ---------- música chiptune generada ----------
var MIN = [0, 2, 3, 5, 7, 8, 10];
var Music = { gain: null, timer: null, step: 0, next: 0, lvl: null, t0: 0, mel: null,
  start: function (L) { var a = K.audio(); if (!a) return; this.stop(); this.lvl = L; this.gain = a.createGain(); this.gain.gain.value = 0.55; this.gain.connect(K.out());
    this.step = 0; this.next = a.currentTime + 0.05; this.t0 = this.next; var sd = L.root * 7 + L.bpm; var r = function () { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    this.mel = []; for (var k = 0; k < 32; k++) this.mel.push(r() < (k % 4 === 0 ? 0.85 : 0.45) ? Math.floor(r() * 5) : -1);
    var self = this; this.timer = setInterval(function () { self.tick(); }, 25); this.tick(); },
  stop: function () { if (this.timer) clearInterval(this.timer); this.timer = null; if (this.gain) { var g = this.gain; try { g.gain.setTargetAtTime(0, K.audio().currentTime, 0.03); setTimeout(function () { g.disconnect(); }, 300); } catch (e) {} } this.gain = null; },
  note: function (n, t, d, type, vol) { var a = K.audio(), o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g); g.connect(this.gain); o.start(t); o.stop(t + d + 0.02); },
  drum: function (k, t) { var a = K.audio(); if (k === 'kick') { var o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); o.connect(g); g.connect(this.gain); o.start(t); o.stop(t + 0.2); }
    else { var src = a.createBufferSource(), len = k === 'hat' ? 0.04 : 0.14; var b = a.createBuffer(1, a.sampleRate * len, a.sampleRate), ch = b.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1; src.buffer = b;
      var f = a.createBiquadFilter(); f.type = k === 'hat' ? 'highpass' : 'bandpass'; f.frequency.value = k === 'hat' ? 7000 : 1800; var g2 = a.createGain(); g2.gain.setValueAtTime(k === 'hat' ? 0.18 : 0.45, t); g2.gain.exponentialRampToValueAtTime(0.001, t + len); src.connect(f); f.connect(g2); g2.connect(this.gain); src.start(t); } },
  tick: function () { var a = K.audio(); if (!a || !this.gain) return; var L = this.lvl, sp = 60 / L.bpm / 4;
    while (this.next < a.currentTime + 0.12) { var i = this.step, t = this.next, bar = Math.floor(i / 16), b = i % 16, deg = L.prog[bar % 4];
      var cr = L.root + MIN[deg % 7] + (deg >= 7 ? 12 : 0); var tri = [0, 2, 4].map(function (q) { var d = deg + q; return L.root + MIN[d % 7] + 12 * Math.floor(d / 7); });
      if (b % 4 === 0) this.drum('kick', t); if (b === 4 || b === 12) this.drum('snare', t); if (b % 2 === 1 || (L.diff > 2 && bar % 2)) this.drum('hat', t);
      if (b % 2 === 0) this.note(cr - 24 + (b % 8 === 6 ? 12 : 0), t, sp * 1.8, 'sawtooth', 0.09);
      if (bar >= 1) this.note(tri[b % 3] + 12, t, sp * 0.9, 'square', 0.035);
      if (bar >= 2) { var m = this.mel[(i % 32)]; if (m >= 0) { var pent = [0, 3, 5, 7, 10]; this.note(cr + 12 + pent[m], t, sp * 1.6, 'square', 0.05); this.note(cr + 12 + pent[m] + 0.08, t, sp * 1.6, 'triangle', 0.03); } }
      this.step++; this.next += sp; } } };
// ---------- entrada ----------
var ptrHeld = false;
cv.addEventListener('pointerdown', function (e) { if (mode === 'edit') return edClick(e); if (mode === 'play') { e.preventDefault(); ptrHeld = true; } });
window.addEventListener('pointerup', function () { ptrHeld = false; }); window.addEventListener('pointercancel', function () { ptrHeld = false; });
function held() { return ptrHeld || K.down('Space', 'ArrowUp', 'KeyW'); }
K.on('Escape', function () { if (mode === 'play') { Music.stop(); if (fromEditor) enterEditor(); else levelMenu(); } else if (mode === 'edit') levelMenu(); });
K.on('KeyP', function () { if (mode === 'play' && !fromEditor) { practice = !practice; checkpoints = []; toastMsg(practice ? 'Modo práctica: reapareces en el último punto de control' : 'Modo normal'); } });
var toast = { t: 0, m: '' }; function toastMsg(m) { toast.m = m; toast.t = 2.2; }
// ---------- partida ----------
function startLevel(L, idx) { lvl = L; lvlIndex = idx; attempts = 0; checkpoints = []; K.hideMenu(); mode = 'play'; respawn(true); edbar(false); }
function respawn(full) { attempts++; attemptText = 2.2; trail = []; K.parts.length = 0;
  if (practice && checkpoints.length && !full) { st = PN.clone(checkpoints[checkpoints.length - 1]); } else { st = PN.newState(lvl); Music.start(lvl); }
  acc = 0; deadT = 0; }
function die() { K.sfx('hit'); K.shake(14, 0.35); var p = scr(st.x + 0.5, st.y + 0.5); K.burst(p.x, p.y, 40, [lvl.c1, lvl.c2, '#fff'], 420, 0.8, 7); deadT = 0.8; flashA = 0.5;
  if (!practice) Music.stop(); var pc = Math.min(100, Math.floor(st.x / lvl.len * 100)); if (lvlIndex >= 0 && !practice) { if ((best[lvlIndex] || 0) < pc) { best[lvlIndex] = pc; K.save('pn-best', best); } } }
function win() { winT = 0.01; Music.stop(); K.sfx('win'); if (lvlIndex >= 0 && !practice) { best[lvlIndex] = 100; K.save('pn-best', best); }
  for (var k = 0; k < 6; k++) setTimeout(function () { K.burst(K.rnd(200, 760), K.rnd(80, 300), 40, ['#ffd23f', lvl.c1, lvl.c2, '#fff', '#00f5a0'], 380, 1.4, 6); }, k * 160);
  setTimeout(function () { if (fromEditor) { enterEditor(); return; } mode = 'menu';
    var nx = lvlIndex + 1 < PN.LEVELS.length ? lvlIndex + 1 : -1;
    K.menu({ big: '🏆', title: '¡Nivel completado!', text: (practice ? 'En modo práctica. ' : '') + 'Lo has conseguido en ' + attempts + ' intento' + (attempts > 1 ? 's' : '') + '.', btn: nx >= 0 ? '▶ Siguiente: ' + PN.LEVELS[nx].name : '🎮 Elegir nivel', auto: false,
      extra: '<button type="button" class="btn2" id="again">↻ Repetir</button><button type="button" class="btn2" id="shareW">📤 Compartir</button>',
      onPlay: function () { if (nx >= 0) startLevel(PN.LEVELS[nx], nx); else levelMenu(); },
      bind: function () { document.getElementById('again').onclick = function () { startLevel(lvl, lvlIndex); }; document.getElementById('shareW').onclick = function () { K.share('¡He completado «' + lvl.name + '» en Pulso Neón en ' + attempts + ' intentos! ¿Puedes superarlo?'); }; } }); }, 1600); }
function scr(wx, wy) { return { x: (wx - camX) * S, y: GY - wy * S }; }
var camX = 0, beatPulse = 0, ceilA = 0;
function update(dt) {
  if (mode === 'play' && st) {
    if (deadT > 0) { deadT -= dt; if (deadT <= 0) respawn(false); }
    else if (!st.won) {
      acc += dt; var n = 0;
      while (acc >= DT && n < 20) { acc -= DT; n++;
        var h = replay ? replay.seq.charAt(Math.floor(st.steps / 6)) === '1' : held();
        PN.step(st, h, lvl);
        if (st.ev === 'jump' || st.ev === 'orb' || st.ev === 'pad') { var p = scr(st.x + 0.5, st.y); K.burst(p.x, p.y, 8, ['#fff', lvl.c1], 120, 0.35, 4); }
        if (st.ev === 'portal') { flashA = 0.35; K.sfx('power'); }
        if (st.dead) { die(); break; }
        if (st.won) { win(); break; }
        if (practice && st.steps % 360 === 0 && (st.grounded || st.mode !== 'cube')) checkpoints.push(PN.clone(st));
        if (st.steps % 3 === 0) { trail.push({ x: st.x, y: st.y, r: st.rot }); if (trail.length > 14) trail.shift(); } }
    }
    camX = st.x - PX;
    var t = st.steps * DT; var bt = t * lvl.bpm / 60; beatPulse = Math.exp(-(bt - Math.floor(bt)) * 5);
    ceilA += ((st.mode !== 'cube' || st.g < 0) ? 1 : 0 - ceilA) * Math.min(1, dt * 4);
  } else if (mode === 'menu') { camX += dt * 3; var bt2 = performance.now() / 1000 * 2; beatPulse = Math.exp(-(bt2 - Math.floor(bt2)) * 5); }
  K.stepParts(dt, 300); if (attemptText > 0) attemptText -= dt; if (toast.t > 0) toast.t -= dt; flashA = Math.max(0, flashA - dt * 1.5);
}
// ---------- dibujo ----------
function hexA(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
function draw(dt) {
  var L = lvl || PN.LEVELS[0]; K.base(); ctx.save(); K.applyShake(ctx, dt);
  var g = ctx.createLinearGradient(0, 0, 0, 540); g.addColorStop(0, L.g); g.addColorStop(1, hexA(L.c2, 0.9)); ctx.fillStyle = g; ctx.fillRect(-20, -20, 1000, 580);
  ctx.fillStyle = hexA(L.c1, 0.08 + beatPulse * 0.08); ctx.fillRect(-20, -20, 1000, 580);
  // formas de fondo con parallax
  ctx.lineWidth = 3; bgShapes.forEach(function (b, i) { var x = ((b.x - camX * S * b.v * 0.25) % 1400 + 1400) % 1400 - 200; ctx.save(); ctx.translate(x, b.y); ctx.rotate(b.r + performance.now() / 4000 * (i % 2 ? 1 : -1));
    ctx.strokeStyle = hexA(i % 2 ? L.c1 : '#ffffff', 0.12 + beatPulse * 0.06); var s = b.s * (1 + beatPulse * 0.05); ctx.strokeRect(-s / 2, -s / 2, s, s); ctx.restore(); });
  // pilares lejanos
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (var k = 0; k < 14; k++) { var px = ((k * 110 - camX * S * 0.4) % 1540 + 1540) % 1540 - 150; var ph = 80 + (k * 53 % 120); ctx.fillRect(px, GY - ph, 70, ph); }
  // techo
  if (ceilA > 0.02) { var cy = GY - TOP * S; ctx.globalAlpha = ceilA; ctx.fillStyle = hexA(L.c2, 0.85); ctx.fillRect(-20, -20, 1000, cy + 20); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(960, cy); ctx.stroke(); ctx.globalAlpha = 1; }
  // suelo
  var gg = ctx.createLinearGradient(0, GY, 0, 540); gg.addColorStop(0, hexA(L.c1, 0.95)); gg.addColorStop(1, hexA(L.g, 1)); ctx.fillStyle = gg; ctx.fillRect(-20, GY, 1000, 100);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; for (var gx = -((camX * S) % 80) - 80; gx < 1000; gx += 80) { ctx.beginPath(); ctx.moveTo(gx, GY); ctx.lineTo(gx - 40, 560); ctx.stroke(); }
  ctx.shadowColor = '#fff'; ctx.shadowBlur = 12; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, GY); ctx.lineTo(960, GY); ctx.stroke(); ctx.shadowBlur = 0;
  // objetos
  var objs = mode === 'edit' ? edObjs : (lvl ? lvl.objs : []);
  if (mode === 'edit') drawGrid();
  for (var i = 0; i < objs.length; i++) { var o = objs[i]; if (o.x + (o.w || 1) < camX - 1 || o.x > camX + 25) continue; drawObj(o, L, st && st.used[i]); }
  if (mode === 'edit' && lvl == null) {}
  // texto de intento
  if (mode === 'play' && attemptText > 0) { var ap = scr(PX - 1 + 4, 4.5); ctx.globalAlpha = Math.min(1, attemptText); K.text(ctx, 'Intento ' + attempts, (4 + 3 - camX) * S, GY - 5 * S, 44, '#fff'); ctx.globalAlpha = 1; }
  // estela y jugador
  if (mode === 'play' && st && deadT <= 0) { trail.forEach(function (t, j) { var p = scr(t.x, t.y + 1); ctx.globalAlpha = j / trail.length * 0.35; ctx.fillStyle = L.c1; ctx.fillRect(p.x + 8, p.y + 8, S - 16, S - 16); }); ctx.globalAlpha = 1; drawPlayer(st, L); }
  if (mode === 'menu') { var mp = { x: 0, y: 0, rot: performance.now() / 300, mode: 'cube' }; }
  K.drawParts(ctx);
  if (flashA > 0) { ctx.fillStyle = 'rgba(255,255,255,' + flashA * 0.5 + ')'; ctx.fillRect(-20, -20, 1000, 580); }
  ctx.restore();
  // HUD
  if (mode === 'play' && st) { var pc = Math.min(100, st.x / lvl.len * 100); ctx.fillStyle = 'rgba(0,0,0,.35)'; K.rr(ctx, 280, 14, 400, 16, 8); ctx.fill();
    var pg = ctx.createLinearGradient(280, 0, 680, 0); pg.addColorStop(0, L.c1); pg.addColorStop(1, '#ffd23f'); ctx.fillStyle = pg; K.rr(ctx, 280, 14, Math.max(16, 400 * pc / 100), 16, 8); ctx.fill();
    K.text(ctx, Math.floor(pc) + '%', 710, 22, 22, '#fff'); K.text(ctx, lvl.name + (practice ? ' · práctica' : ''), 140, 22, 20, '#fff');
    if (lvlIndex >= 0 && best[lvlIndex]) K.text(ctx, 'Récord ' + best[lvlIndex] + '%', 860, 22, 18, '#ffd23f'); }
  if (toast.t > 0) { ctx.globalAlpha = Math.min(1, toast.t); K.text(ctx, toast.m, 480, 70, 22, '#fff'); ctx.globalAlpha = 1; }
}
function drawObj(o, L, used) {
  var p = scr(o.x, o.y + (o.h || 1)); var w = (o.w || 1) * S, h = (o.h || 1) * S;
  if (o.t === 'block') { ctx.fillStyle = 'rgba(8,4,24,0.82)'; ctx.fillRect(p.x, p.y, w, h); ctx.strokeStyle = hexA(L.c1, 0.35); ctx.lineWidth = 1;
    for (var gx = 1; gx < (o.w || 1); gx++) { ctx.beginPath(); ctx.moveTo(p.x + gx * S, p.y); ctx.lineTo(p.x + gx * S, p.y + h); ctx.stroke(); }
    for (var gy = 1; gy < o.h; gy++) { ctx.beginPath(); ctx.moveTo(p.x, p.y + gy * S); ctx.lineTo(p.x + w, p.y + gy * S); ctx.stroke(); }
    ctx.shadowColor = L.c1; ctx.shadowBlur = 10 + beatPulse * 8; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.strokeRect(p.x + 1, p.y + 1, w - 2, h - 2); ctx.shadowBlur = 0;
    ctx.fillStyle = hexA(L.c1, 0.25); ctx.fillRect(p.x + 6, p.y + 6, w - 12, 5); }
  else if (o.t === 'spike') { var bx = p.x, by = p.y; ctx.beginPath(); if (o.flip) { ctx.moveTo(bx + 2, by); ctx.lineTo(bx + S - 2, by); ctx.lineTo(bx + S / 2, by + S - 4); } else { ctx.moveTo(bx + 2, by + S); ctx.lineTo(bx + S / 2, by + 4); ctx.lineTo(bx + S - 2, by + S); } ctx.closePath();
    ctx.fillStyle = 'rgba(10,4,30,0.92)'; ctx.fill(); ctx.shadowColor = L.c2; ctx.shadowBlur = 10; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.shadowBlur = 0; }
  else if (o.t === 'orb') { var c = { y: '#ffe14d', p: '#ff5ccd', b: '#35c9ff' }[o.k]; var cx = p.x + S / 2, cy2 = p.y + S / 2; var r = S * 0.34 * (1 + beatPulse * 0.12);
    ctx.globalAlpha = used ? 0.35 : 1; ctx.shadowColor = c; ctx.shadowBlur = 20; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx, cy2, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy2, r + 6 + (performance.now() / 60 % 10), 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
  else if (o.t === 'pad') { var c2 = { y: '#ffe14d', p: '#ff5ccd', b: '#35c9ff' }[o.k]; var py = scr(o.x, o.y).y; ctx.shadowColor = c2; ctx.shadowBlur = 16; ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(p.x + S / 2, py, S * 0.45, S * 0.22, 0, Math.PI, 0); ctx.fill(); ctx.shadowBlur = 0; }
  else if (o.t === 'portal') { var pc = { ship: '#ff5ccd', cube: '#3dff8b', ball: '#ff9f1c', up: '#ffe14d', down: '#35c9ff', fast: '#ff2e63', norm: '#b388ff' }[o.k];
    var top = scr(o.x, o.y + 3); ctx.save(); ctx.shadowColor = pc; ctx.shadowBlur = 24; ctx.strokeStyle = pc; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(top.x + S / 2, top.y + 1.5 * S, S * 0.45, S * 1.6, 0, 0, 7); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.ellipse(top.x + S / 2, top.y + 1.5 * S, S * 0.25, S * 1.3, 0, 0, 7); ctx.stroke(); ctx.restore();
    var ic = { ship: '🚀', cube: '⬛', ball: '⚪', up: '⬆️', down: '⬇️', fast: '⏩', norm: '▶️' }[o.k]; ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ic, top.x + S / 2, top.y - 14); }
}
function drawPlayer(s, L) {
  var p = scr(s.x, s.y + 1); ctx.save(); ctx.translate(p.x + S / 2, p.y + S / 2); ctx.rotate(s.mode === 'ship' ? s.rot * s.g : s.rot);
  if (s.g < 0 && s.mode === 'ship') ctx.scale(1, -1);
  ctx.shadowColor = L.c1; ctx.shadowBlur = 18;
  if (s.mode === 'ship') { ctx.beginPath(); ctx.moveTo(26, 6); ctx.lineTo(-22, 16); ctx.lineTo(-16, 4); ctx.lineTo(-24, -6); ctx.lineTo(4, -4); ctx.closePath(); var gs = ctx.createLinearGradient(-24, 0, 26, 0); gs.addColorStop(0, L.c2); gs.addColorStop(1, '#ffd23f'); ctx.fillStyle = gs; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = L.c1; ctx.fillRect(-6, -16, 14, 13); ctx.strokeRect(-6, -16, 14, 13); if (Math.random() < 0.8) K.burst(p.x + S / 2 - 22, p.y + S / 2 + 6, 1, ['#ffd23f', '#ff6b6b'], 80, 0.3, 4); }
  else if (s.mode === 'ball') { var gb = ctx.createRadialGradient(-5, -5, 2, 0, 0, 20); gb.addColorStop(0, '#fff'); gb.addColorStop(0.3, '#ffd23f'); gb.addColorStop(1, L.c2); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(0, 0, 19, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,.5)'; for (var a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-17, 0); ctx.lineTo(17, 0); ctx.stroke(); } }
  else { var gc = ctx.createLinearGradient(-20, -20, 20, 20); gc.addColorStop(0, '#ffd23f'); gc.addColorStop(1, L.c2); ctx.fillStyle = gc; K.rr(ctx, -19, -19, 38, 38, 7); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.shadowBlur = 0;
    // emblema propio: rayo
    ctx.fillStyle = '#1b0a33'; ctx.beginPath(); ctx.moveTo(3, -14); ctx.lineTo(-9, 2); ctx.lineTo(-1, 2); ctx.lineTo(-4, 14); ctx.lineTo(9, -3); ctx.lineTo(1, -3); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// ---------- editor de niveles ----------
var edObjs = K.load('pn-editor', null) || [{ t: 'spike', x: 20, y: 0 }, { t: 'block', x: 26, y: 0, w: 1, h: 1 }, { t: 'block', x: 27, y: 0, w: 1, h: 2 }, { t: 'spike', x: 33, y: 0 }, { t: 'spike', x: 34, y: 0 }];
var edTool = 'block';
var TOOLS = [['block', '⬛', 'Bloque'], ['spike', '🔺', 'Pincho'], ['spikec', '🔻', 'Pincho techo'], ['orby', '🟡', 'Orbe'], ['orbp', '🟣', 'Orbe suave'], ['pady', '🟨', 'Plataforma salto'],
  ['ship', '🚀', 'Portal nave'], ['ball', '⚪', 'Portal bola'], ['cube', '🟩', 'Portal cubo'], ['up', '⬆️', 'Gravedad arriba'], ['down', '⬇️', 'Gravedad abajo'], ['fast', '⏩', 'Rápido'], ['erase', '🧽', 'Borrar']];
function edbar(show) { var e = document.getElementById('edbar'); if (!show) { if (e) e.remove(); return; } if (e) return;
  e = document.createElement('div'); e.id = 'edbar'; e.innerHTML = '<div class="edt">' + TOOLS.map(function (t) { return '<button type="button" data-t="' + t[0] + '" title="' + t[2] + '"' + (t[0] === edTool ? ' class="on"' : '') + '>' + t[1] + '</button>'; }).join('') + '</div>' +
    '<div class="eda"><button type="button" id="edL">◀◀</button><button type="button" id="edR">▶▶</button><button type="button" id="edPlay" class="go">▶ Probar</button><button type="button" id="edSave">💾</button><button type="button" id="edShare">🔗</button><button type="button" id="edClear">🗑️</button><button type="button" id="edExit">✖</button></div>';
  document.getElementById('stage').appendChild(e);
  e.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { edTool = b.dataset.t; e.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x === b); }); K.sfx('click'); }; });
  document.getElementById('edL').onclick = function () { camX = Math.max(-2, camX - 12); }; document.getElementById('edR').onclick = function () { camX += 12; };
  document.getElementById('edPlay').onclick = function () { K.save('pn-editor', edObjs); fromEditor = true; startLevel(PN.custom(edObjs), -1); };
  document.getElementById('edSave').onclick = function () { K.save('pn-editor', edObjs); toastMsg('💾 Nivel guardado en este navegador'); };
  document.getElementById('edShare').onclick = function () { var code = btoa(JSON.stringify(edObjs.map(function (o) { return [o.t, o.x, o.y, o.k || o.flip || 0]; }))); var u = location.origin + location.pathname + '#lvl=' + code;
    try { navigator.clipboard.writeText(u); } catch (e) {} history.replaceState(null, '', '#lvl=' + code); toastMsg('🔗 Enlace copiado: compártelo con tus amigos'); };
  document.getElementById('edClear').onclick = function () { if (confirm('¿Borrar todo el nivel?')) edObjs = []; };
  document.getElementById('edExit').onclick = function () { K.save('pn-editor', edObjs); levelMenu(); }; }
function enterEditor() { mode = 'edit'; fromEditor = false; lvl = null; st = null; Music.stop(); document.getElementById('ov').hidden = true; K.playing = true; camX = camX > 0 && camX < 1e4 ? camX : 0; edbar(true); }
function drawGrid() { ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 1; for (var x = Math.floor(camX); x < camX + 26; x++) { var p = scr(x, 0); ctx.beginPath(); ctx.moveTo(p.x, GY); ctx.lineTo(p.x, GY - TOP * S); ctx.stroke(); }
  for (var y = 1; y <= TOP; y++) { var q = GY - y * S; ctx.beginPath(); ctx.moveTo(0, q); ctx.lineTo(960, q); ctx.stroke(); }
  var s0 = scr(0, 0); ctx.fillStyle = 'rgba(61,255,139,.5)'; ctx.fillRect(s0.x, GY - S, 4, S); }
function edClick(e) { var p = K.pos(e); var wx = Math.floor(p.x / S + camX), wy = Math.floor((GY - p.y) / S); if (wy < 0 || wy >= TOP || p.y > GY) return;
  var at = function (o) { return wx >= o.x && wx < o.x + (o.w || 1) && (o.t === 'portal' || (wy >= o.y && wy < o.y + (o.h || 1))); };
  var ix = edObjs.findIndex(at); if (ix >= 0) edObjs.splice(ix, 1); if (edTool === 'erase') { K.sfx('pop'); return; }
  var t = edTool, o;
  if (t === 'block') o = { t: 'block', x: wx, y: wy, w: 1, h: 1 }; else if (t === 'spike') o = { t: 'spike', x: wx, y: wy }; else if (t === 'spikec') o = { t: 'spike', x: wx, y: wy, flip: 1 };
  else if (t === 'orby' || t === 'orbp') o = { t: 'orb', x: wx, y: wy, k: t.slice(3) }; else if (t === 'pady') o = { t: 'pad', x: wx, y: wy, k: 'y' }; else o = { t: 'portal', x: wx, y: 2.5, k: t };
  edObjs.push(o); K.sfx('click'); }
var edDrag = null; cv.addEventListener('pointermove', function (e) { if (mode === 'edit' && e.buttons && e.pointerType !== 'mouse') {} });
cv.addEventListener('wheel', function (e) { if (mode === 'edit') { e.preventDefault(); camX = Math.max(-2, camX + (e.deltaY + e.deltaX) / 40); } }, { passive: false });
K.on('ArrowRight', function () { if (mode === 'edit') camX += 4; }); K.on('ArrowLeft', function () { if (mode === 'edit') camX = Math.max(-2, camX - 4); });
function loadShared() { var m = location.hash.match(/lvl=([A-Za-z0-9+/=]+)/); if (!m) return null; try { return JSON.parse(atob(m[1])).map(function (a) { var o = { t: a[0], x: a[1], y: a[2] }; if (a[0] === 'block') { o.w = 1; o.h = 1; } if (a[0] === 'spike' && a[3]) o.flip = 1; if (a[0] === 'orb' || a[0] === 'pad' || a[0] === 'portal') o.k = a[3]; return o; }); } catch (e) { return null; } }
// ---------- menú de niveles ----------
function levelMenu() { mode = 'menu'; fromEditor = false; Music.stop(); edbar(false); st = null; var shared = loadShared();
  var cards = PN.LEVELS.map(function (L, i) { return '<button type="button" class="lv" data-i="' + i + '" style="--a:' + L.c1 + ';--b:' + L.c2 + '"><b>' + (i + 1) + '. ' + L.name + '</b><span>' + '★'.repeat(L.diff) + '☆'.repeat(4 - L.diff) + '</span><i>' + (best[i] ? (best[i] === 100 ? '✅ Completado' : 'Récord ' + best[i] + '%') : 'Sin jugar') + '</i></button>'; }).join('');
  K.menu({ big: '⚡', title: 'Pulso Neón', text: 'Salta al ritmo, esquiva pinchos y atraviesa portales. Elige nivel:', btn: '✏️ Editor de niveles', auto: false,
    extra: '<div class="lvs">' + cards + (shared ? '<button type="button" class="lv" id="shared" style="--a:#7b2ff7;--b:#00d4ff"><b>🔗 Nivel compartido</b><span>de un amigo</span><i>' + shared.length + ' objetos</i></button>' : '') + '</div><label class="prac"><input type="checkbox" id="prac"' + (practice ? ' checked' : '') + '> Modo práctica (puntos de control)</label>',
    hint: K.isTouch ? 'Toca y mantén la pantalla para saltar / subir' : 'Espacio, ↑ o clic para saltar · mantén para saltar seguido · P práctica · Esc salir',
    onPlay: enterEditor,
    bind: function (ov) { ov.querySelectorAll('.lv[data-i]').forEach(function (b) { b.onclick = function () { K.audio(); practice = document.getElementById('prac').checked; startLevel(PN.LEVELS[+b.dataset.i], +b.dataset.i); }; });
      var sh = document.getElementById('shared'); if (sh) sh.onclick = function () { K.audio(); practice = document.getElementById('prac').checked; startLevel(PN.custom(shared), -1); }; } });
  if (K.demo) setTimeout(function () { startLevel(PN.LEVELS[0], 0); }, 60);
}
K.loop(function (dt) { update(dt); draw(dt); });
levelMenu();
window.__pn = { state: function () { return st; }, mode: function () { return mode; }, attempts: function () { return attempts; }, best: function () { return best; },
  play: function (i, seq) { replay = seq ? { seq: seq } : null; practice = false; startLevel(PN.LEVELS[i], i); }, stopReplay: function () { replay = null; }, editor: enterEditor, edCount: function () { return edObjs.length; } };
})();
