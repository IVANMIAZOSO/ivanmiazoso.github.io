/* Pulso Neón — núcleo determinista (física + niveles). Código propio. Se usa en el navegador y en el verificador de niveles (Node). */
(function (root) {
"use strict";
var DT = 1 / 240, TOP = 9, G = 60, JUMP = 16, PAD = 21, SHIP_ACC = 46, SHIP_MAX = 9, MAXV = 24, SNAP = 0.4, BASE_SPEED = 9;
function build(fn) {
  var o = [];
  var B = { x: 14, o: o,
    gap: function (n) { this.x += n; return this; },
    sp: function (n, y) { n = n || 1; y = y || 0; for (var i = 0; i < n; i++) o.push({ t: 'spike', x: this.x + i, y: y }); this.x += n; return this; },
    spc: function (n, y) { n = n || 1; y = y == null ? TOP : y; for (var i = 0; i < n; i++) o.push({ t: 'spike', x: this.x + i, y: y - 1, flip: 1 }); this.x += n; return this; },
    blk: function (w, h, y) { o.push({ t: 'block', x: this.x, y: y || 0, w: w, h: h }); this.x += w; return this; },
    blkc: function (w, h) { o.push({ t: 'block', x: this.x, y: TOP - h, w: w, h: h }); this.x += w; return this; },
    put: function (obj) { obj.x = this.x + (obj.dx || 0); delete obj.dx; o.push(obj); return this; },
    orb: function (k, y, dx) { o.push({ t: 'orb', x: this.x + (dx || 0), y: y, k: k }); return this; },
    pad: function (k, y) { o.push({ t: 'pad', x: this.x, y: y || 0, k: k }); this.x += 1; return this; },
    portal: function (k) { o.push({ t: 'portal', x: this.x, y: 2.5, k: k }); this.x += 2; return this; }
  };
  fn(B); o.sort(function (a, b) { return a.x - b.x; }); return { objs: o, len: B.x + 12 };
}
// ---- niveles oficiales ----
var LEVELS = [
 { name: 'Primer Pulso', diff: 1, bpm: 120, root: 57, prog: [0, 5, 3, 4], c1: '#00c6ff', c2: '#7b2ff7', g: '#3a1c71', speed: 1, build: function (b) {
   b.gap(6).sp(1).gap(9).sp(1).gap(9).sp(2).gap(10).blk(2, 1).gap(5).sp(1).gap(8)
    .blk(3, 1).blk(3, 2).gap(7).sp(2).gap(9).sp(3).gap(12)
    .pad('y').gap(1).sp(4).gap(9).blk(2, 1).sp(2).blk(2, 1).gap(8)
    .sp(1).gap(4).sp(1).gap(4).sp(2).gap(10)
    .blk(4, 1).blk(4, 2).blk(4, 1).gap(6).sp(3).gap(10)
    .blk(1, 1).gap(3).blk(1, 2).gap(3).blk(1, 1).gap(8).sp(2).gap(5).sp(2).gap(10)
    .pad('y').gap(1).sp(5).gap(10).blk(6, 1).sp(1, 0).gap(9).sp(3).gap(12); } },
 { name: 'Cielo Eléctrico', diff: 2, bpm: 128, root: 52, prog: [0, 3, 5, 4], c1: '#ff4ecd', c2: '#ff9f1c', g: '#5f0f40', speed: 1, build: function (b) {
   b.gap(4).sp(2).gap(8).blk(2, 1).gap(4).blk(2, 2).gap(6).sp(3).gap(9)
    .sp(1).orb('y', 2.2, 2).gap(1).sp(5).gap(9)
    .pad('y').gap(1).sp(5).gap(8).sp(2).gap(4).sp(2).gap(10)
    .portal('ship').gap(4).blk(1, 3).gap(6).blkc(1, 4).gap(6).blk(1, 4).gap(6).blkc(1, 3).gap(5).blk(1, 2).blkc(1, 3).gap(6)
    .sp(6).gap(4).blkc(2, 4).gap(5).blk(2, 4).gap(8).portal('cube').gap(6)
    .sp(2).gap(7).blk(3, 1).sp(1, 0).blk(3, 1).gap(7).sp(1).orb('p', 2, 2).gap(1).sp(4).gap(10)
    .pad('y').gap(1).sp(3).blk(2, 2).gap(6).sp(3).gap(12); } },
 { name: 'Gravedad Cero', diff: 3, bpm: 136, root: 50, prog: [0, 4, 5, 3], c1: '#00f5a0', c2: '#00a3ff', g: '#003d33', speed: 1, build: function (b) {
   b.gap(4).sp(2).gap(7).sp(3).gap(9).portal('up').gap(6).spc(2).gap(7).spc(3).gap(8).portal('down').gap(8)
    .sp(1).orb('y', 2.2, 2).gap(1).sp(5).gap(8)
    .portal('ball').gap(4).sp(2).gap(5).spc(2).gap(5).sp(2).gap(5).spc(3).gap(5).sp(3).gap(6).portal('cube').gap(8)
    .blk(2, 1).gap(4).blk(2, 2).gap(4).sp(3).gap(9)
    .portal('ship').gap(4).blk(1, 4).gap(5).blkc(1, 4).gap(5).blk(1, 4).gap(4).blkc(1, 4).gap(6).sp(8).gap(4).portal('cube').gap(8)
    .pad('y').gap(1).sp(5).gap(8).sp(3).gap(12); } },
 { name: 'Tormenta Turbo', diff: 4, bpm: 150, root: 55, prog: [0, 3, 4, 5], c1: '#ff2e63', c2: '#ffd23f', g: '#2b0d19', speed: 1, build: function (b) {
   b.gap(4).portal('fast').gap(6).sp(2).gap(9).sp(3).gap(11).blk(3, 1).blk(3, 2).gap(8).sp(3).gap(11)
    .pad('y').gap(1).sp(6).gap(10).portal('ship').gap(5).blk(1, 4).gap(7).blkc(1, 4).gap(7).blk(2, 4).gap(7).blkc(2, 4).gap(8).portal('cube').gap(9)
    .portal('ball').gap(5).sp(3).gap(6).spc(3).gap(6).sp(3).gap(6).spc(3).gap(7).portal('cube').gap(9)
    .sp(1).orb('y', 2.2, 2).gap(1).sp(6).gap(10).portal('up').gap(8).spc(3).gap(10).portal('down').gap(10).sp(3).gap(14); } }
];
LEVELS.forEach(function (L) { var r = build(L.build); L.objs = r.objs; L.len = r.len; });
function newState(lvl) { return { x: 0, y: 0, vy: 0, mode: 'cube', g: 1, speed: BASE_SPEED * (lvl.speed || 1), grounded: true, dead: false, won: false, rot: 0, used: {}, buf: 0, prevHeld: false, i0: 0, steps: 0, ev: null }; }
function clone(s) { var c = {}; for (var k in s) c[k] = s[k]; c.used = Object.assign({}, s.used); return c; }
function ov(ax, ay, aw, ah, bx, by, bw, bh) { return ax < bx + bw - 1e-6 && ax + aw > bx + 1e-6 && ay < by + bh - 1e-6 && ay + ah > by + 1e-6; }
function step(s, held, lvl) {
  if (s.dead || s.won) return s;
  s.ev = null; var objs = lvl.objs;
  var pressed = held && !s.prevHeld; s.prevHeld = held; if (pressed) s.buf = 0.1; else s.buf -= DT;
  s.x += s.speed * DT; s.steps++;
  while (s.i0 < objs.length && objs[s.i0].x + (objs[s.i0].w || 1) < s.x - 2) s.i0++;
  var i, o;
  // portales, orbes y plataformas de salto
  for (i = s.i0; i < objs.length && objs[i].x < s.x + 2; i++) { o = objs[i]; if (s.used[i]) continue;
    if (o.t === 'portal' && s.x + 1 > o.x && s.x < o.x + 1) { s.used[i] = 1; s.ev = 'portal';
      if (o.k === 'ship' || o.k === 'cube' || o.k === 'ball') { s.mode = o.k; if (o.k === 'ship') s.vy *= 0.5; }
      else if (o.k === 'up') { if (s.g > 0) { s.g = -1; s.vy *= 0.5; } } else if (o.k === 'down') { if (s.g < 0) { s.g = 1; s.vy *= 0.5; } }
      else if (o.k === 'fast') s.speed = BASE_SPEED * 1.3; else if (o.k === 'norm') s.speed = BASE_SPEED; }
    else if (o.t === 'orb' && s.buf > 0) { var dx = s.x + 0.5 - (o.x + 0.5), dy = s.y + 0.5 - (o.y + 0.5);
      if (dx * dx + dy * dy < 1.1) { s.used[i] = 1; s.buf = 0; s.ev = 'orb'; s.grounded = false;
        if (o.k === 'y') s.vy = JUMP * s.g; else if (o.k === 'p') s.vy = JUMP * 0.75 * s.g; else { s.g = -s.g; s.vy = -JUMP * 0.4 * s.g; } } }
    else if (o.t === 'pad' && ov(s.x, s.y, 1, 1, o.x, o.y, 1, 0.3)) { s.used[i] = 1; s.ev = 'pad'; s.grounded = false;
      if (o.k === 'y') s.vy = PAD * s.g; else if (o.k === 'p') s.vy = PAD * 0.72 * s.g; else { s.g = -s.g; s.vy = -PAD * 0.4 * s.g; } }
  }
  // física según el modo
  if (s.mode === 'cube') { if (s.grounded && held) { s.vy = JUMP * s.g; s.grounded = false; s.ev = s.ev || 'jump'; } s.vy -= G * s.g * DT; }
  else if (s.mode === 'ship') { s.vy += (held ? 1 : -1) * SHIP_ACC * s.g * DT; if (s.vy > SHIP_MAX) s.vy = SHIP_MAX; if (s.vy < -SHIP_MAX) s.vy = -SHIP_MAX; }
  else if (s.mode === 'ball') { if (s.grounded && s.buf > 0) { s.g = -s.g; s.buf = 0; s.grounded = false; s.vy = -2 * s.g; s.ev = 'flip'; } s.vy -= G * 0.9 * s.g * DT; }
  if (s.vy > MAXV) s.vy = MAXV; if (s.vy < -MAXV) s.vy = -MAXV;
  s.y += s.vy * DT; s.grounded = false;
  if (s.y <= 0) { s.y = 0; if (s.vy < 0) s.vy = 0; if (s.g > 0) s.grounded = true; }
  if (s.y >= TOP - 1) { s.y = TOP - 1; if (s.vy > 0) s.vy = 0; if (s.g < 0) s.grounded = true; }
  for (i = s.i0; i < objs.length && objs[i].x < s.x + 1.5; i++) { o = objs[i];
    if (o.t === 'block') { if (!ov(s.x, s.y, 1, 1, o.x, o.y, o.w, o.h)) continue; var top = o.y + o.h, bot = o.y;
      if (s.vy <= 0 && top - s.y <= SNAP && (s.g > 0 || s.mode !== 'cube' || true)) { s.y = top; s.vy = 0; if (s.g > 0) s.grounded = true; continue; }
      if (s.vy >= 0 && s.y + 1 - bot <= SNAP) { s.y = bot - 1; s.vy = 0; if (s.g < 0) s.grounded = true; continue; }
      s.dead = true; return s; }
    else if (o.t === 'spike') { var hy = o.flip ? o.y + 0.45 : o.y; if (ov(s.x + 0.08, s.y + 0.08, 0.84, 0.84, o.x + 0.3, hy, 0.4, 0.55)) { s.dead = true; return s; } }
  }
  if (s.mode === 'cube') { if (!s.grounded) s.rot += 7.5 * DT * s.g; else s.rot = Math.round(s.rot / (Math.PI / 2)) * (Math.PI / 2); }
  else if (s.mode === 'ship') s.rot = Math.atan2(-s.vy, s.speed) * 0.6; else s.rot += s.speed * DT * 1.6 * s.g;
  if (s.x >= lvl.len) s.won = true;
  return s;
}
function custom(objs) { var o = objs.slice().sort(function (a, b) { return a.x - b.x; }); var mx = 20; o.forEach(function (q) { mx = Math.max(mx, q.x + (q.w || 1)); });
  return { name: 'Nivel personalizado', diff: 0, bpm: 124, root: 53, prog: [0, 5, 3, 4], c1: '#7b2ff7', c2: '#00d4ff', g: '#1b0a33', speed: 1, objs: o, len: mx + 12 }; }
var API = { DT: DT, TOP: TOP, LEVELS: LEVELS, newState: newState, clone: clone, step: step, build: build, custom: custom };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.PN = API;
})(this);
