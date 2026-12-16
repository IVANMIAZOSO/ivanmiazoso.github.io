// Bloquelandia — sandbox de bloques 3D. Código, texturas (generadas por código) y sonidos propios. Usa Three.js (MIT).
import * as THREE from '../assets/three.module.min.js';
const K = window.K;
const CS = 16, H = 64, WC = 10, W = CS * WC, SEA = 22;
// ---------- bloques ----------
// t: [arriba, abajo, lado] índices de la textura
const B = [
  null,
  { n: 'Hierba', t: [0, 2, 1] }, { n: 'Tierra', t: [2, 2, 2] }, { n: 'Piedra', t: [3, 3, 3] }, { n: 'Arena', t: [4, 4, 4] },
  { n: 'Agua', t: [5, 5, 5], water: 1 }, { n: 'Tronco', t: [7, 7, 6] }, { n: 'Hojas', t: [8, 8, 8], cut: 1 },
  { n: 'Tablones', t: [9, 9, 9] }, { n: 'Adoquín', t: [10, 10, 10] }, { n: 'Cristal', t: [11, 11, 11], cut: 1, clear: 1 },
  { n: 'Ladrillo', t: [12, 12, 12] }, { n: 'Nieve', t: [13, 2, 14] }, { n: 'Carbón', t: [15, 15, 15] }, { n: 'Hierro', t: [16, 16, 16] },
  { n: 'Oro', t: [17, 17, 17] }, { n: 'Roca madre', t: [18, 18, 18] }, { n: 'Cactus', t: [20, 20, 19] },
  { n: 'Hojas de abeto', t: [21, 21, 21], cut: 1 }, { n: 'Farol', t: [22, 22, 22], glow: 1 }, { n: 'Explosivo', t: [24, 24, 23] },
  { n: 'Lana roja', t: [25, 25, 25] }, { n: 'Lana azul', t: [26, 26, 26] }, { n: 'Lana amarilla', t: [27, 27, 27] },
  { n: 'Hielo', t: [28, 28, 28] }, { n: 'Calabaza', t: [30, 30, 29] }, { n: 'Lana verde', t: [31, 31, 31] }, { n: 'Obsidiana', t: [32, 32, 32] },
];
const AIR = 0, GRASS = 1, DIRT = 2, STONE = 3, SAND = 4, WATER = 5, LOG = 6, LEAVES = 7, PLANKS = 8, COBBLE = 9, GLASS = 10, BRICK = 11, SNOW = 12,
  COAL = 13, IRON = 14, GOLD = 15, BEDROCK = 16, CACTUS = 17, SLEAVES = 18, LAMP = 19, TNT = 20, ICE = 24;
const PLACEABLE = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 5];
const solid = id => id !== AIR && id !== WATER;
const opaqueAO = id => id !== AIR && id !== WATER && id !== GLASS;
// ---------- texturas pixel-art generadas ----------
function makeAtlas() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d');
  let s = 1234; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const px = (i, x, y, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect((i % 16) * 16 + x, Math.floor(i / 16) * 16 + y, 1, 1); g.globalAlpha = 1; };
  const hsl = (h, sat, l) => `hsl(${h},${sat}%,${l}%)`;
  const noise = (i, h, sat, l, v, alphaHole = 0) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { if (alphaHole && r() < alphaHole) continue; px(i, x, y, hsl(h + (r() - .5) * 6, sat, l + (r() - .5) * v)); } };
  noise(0, 100, 55, 42, 14);                                     // hierba arriba
  noise(2, 28, 40, 33, 10);                                      // tierra
  noise(1, 28, 40, 33, 10); for (let x = 0; x < 16; x++) { const d = 3 + Math.floor(r() * 3); for (let y = 0; y < d; y++) px(1, x, y, hsl(100, 55, 40 + (r() - .5) * 12)); }
  noise(3, 210, 6, 50, 14); for (let k = 0; k < 10; k++) px(3, Math.floor(r() * 16), Math.floor(r() * 16), hsl(210, 6, 36));
  noise(4, 48, 60, 74, 8);                                       // arena
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(5, x, y, hsl(205, 80, 45 + Math.sin((x + y * 0.5) * 0.8) * 5 + (r() - .5) * 4), .8);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(6, x, y, hsl(30, 45, (x % 4 === 0 ? 20 : 30) + (r() - .5) * 6)); // tronco lado
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); px(7, x, y, d > 6.5 ? hsl(30, 45, 25) : hsl(38, 50, Math.floor(d) % 2 ? 48 : 56)); }
  noise(8, 115, 55, 30, 16, .16);                                // hojas
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(9, x, y, (y % 4 === 3 || (x === (y >> 2) * 5 % 16 && y % 4 !== 3)) ? hsl(32, 45, 32) : hsl(35, 55, 52 + (r() - .5) * 8)); // tablones
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const e = (x + Math.floor(y / 5) * 3) % 6 === 0 || y % 5 === 0; px(10, x, y, e ? hsl(0, 0, 30) : hsl(0, 0, 52 + (r() - .5) * 14)); }
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const edge = x === 0 || y === 0 || x === 15 || y === 15; if (edge) px(11, x, y, hsl(190, 40, 88)); else if (x === y + 3 || x === y + 4) px(11, x, y, '#ffffff', .7); }
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const row = Math.floor(y / 4), mort = y % 4 === 3 || ((x + (row % 2) * 4) % 8 === 0); px(12, x, y, mort ? hsl(30, 10, 70) : hsl(8, 60, 42 + (r() - .5) * 8)); }
  noise(13, 200, 30, 96, 4);                                     // nieve arriba
  noise(14, 28, 40, 33, 10); for (let x = 0; x < 16; x++) { const d = 3 + Math.floor(r() * 3); for (let y = 0; y < d; y++) px(14, x, y, hsl(200, 30, 95)); }
  const ore = (i, c) => { noise(i, 210, 6, 50, 14); for (let k = 0; k < 6; k++) { const ox = 2 + Math.floor(r() * 11), oy = 2 + Math.floor(r() * 11); px(i, ox, oy, c); px(i, ox + 1, oy, c); px(i, ox, oy + 1, c); } };
  ore(15, '#222'); ore(16, '#d9a07a'); ore(17, '#ffd23f');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(18, x, y, hsl(0, 0, r() < .5 ? 15 : 35));
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(19, x, y, (x === 0 || x === 15) ? 'rgba(0,0,0,0)' : hsl(120, 50, (x % 5 === 2 ? 22 : 34) + (r() - .5) * 6), (x === 0 || x === 15) ? 0 : 1);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(20, x, y, hsl(120, 45, 36 + (r() - .5) * 8));
  noise(21, 150, 40, 22, 12, .14);                               // hojas de abeto
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); px(22, x, y, d > 6.5 ? hsl(35, 40, 30) : hsl(48, 100, 62 + (d < 3 ? 20 : 0) + (r() - .5) * 8)); }
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(23, x, y, (y > 5 && y < 10) ? (x % 4 === 1 ? '#222' : '#eee') : hsl(0, 75, 46 + (r() - .5) * 6));
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(24, x, y, (Math.abs(x - 7.5) < 2 && Math.abs(y - 7.5) < 2) ? '#333' : hsl(0, 75, 46 + (r() - .5) * 6));
  noise(25, 0, 70, 46, 8); noise(26, 220, 70, 46, 8); noise(27, 50, 90, 56, 8);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(28, x, y, hsl(195, 70, 80 + (r() - .5) * 8 + ((x + y) % 7 === 0 ? 12 : 0)), .9);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(29, x, y, hsl(28, 90, (x % 4 === 0 ? 40 : 50) + (r() - .5) * 6));
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(30, x, y, (Math.abs(x - 7.5) < 1.5 && Math.abs(y - 7.5) < 1.5) ? hsl(100, 50, 30) : hsl(28, 90, 46 + (r() - .5) * 6));
  noise(31, 125, 55, 40, 8); noise(32, 270, 50, 12, 8);
  return cv;
}
// ---------- ruido (Perlin propio, con semilla) ----------
function makeNoise(seed) {
  const p = new Uint8Array(512); const perm = []; for (let i = 0; i < 256; i++) perm[i] = i;
  let s = seed >>> 0 || 1; const r = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10), lerp = (a, b, t) => a + t * (b - a);
  const grad3 = (h, x, y, z) => { const u = (h & 15) < 8 ? x : y, v = (h & 15) < 4 ? y : ((h & 15) === 12 || (h & 15) === 14) ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
  function n3(x, y, z) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z); const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, Bq = p[X + 1] + Y, BA = p[Bq] + Z, BB = p[Bq + 1] + Z;
    return lerp(lerp(lerp(grad3(p[AA], x, y, z), grad3(p[BA], x - 1, y, z), u), lerp(grad3(p[AB], x, y - 1, z), grad3(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(grad3(p[AA + 1], x, y, z - 1), grad3(p[BA + 1], x - 1, y, z - 1), u), lerp(grad3(p[AB + 1], x, y - 1, z - 1), grad3(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
  }
  const n2 = (x, y) => n3(x, y, 0.5);
  const fbm = (x, y, o) => { let a = 1, f = 1, t = 0, m = 0; for (let i = 0; i < o; i++) { t += a * n2(x * f, y * f); m += a; a *= .5; f *= 2; } return t / m; };
  return { n3, n2, fbm, r };
}
// ---------- mundo ----------
let world, biome, seed, NZ, mods = new Map();
const idx = (x, y, z) => x + W * (z + W * y);
function get(x, y, z) { if (x < 0 || z < 0 || x >= W || z >= W || y < 0) return y < 0 ? BEDROCK : AIR; if (y >= H) return AIR; return world[idx(x, y, z)]; }
function setRaw(x, y, z, id) { if (x < 0 || z < 0 || x >= W || z >= W || y < 0 || y >= H) return; world[idx(x, y, z)] = id; }
const BIOMES = ['Llanura', 'Bosque', 'Desierto', 'Tundra nevada', 'Montaña', 'Playa', 'Océano'];
function generate(sd) {
  seed = sd; NZ = makeNoise(sd); world = new Uint8Array(W * W * H); biome = new Uint8Array(W * W); const hm = new Int16Array(W * W);
  const { fbm, n3 } = NZ; let rs = sd * 9301 + 49297; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) {
    const cont = fbm(x / 110, z / 110, 4), mount = Math.max(0, fbm(x / 55 + 40, z / 55 - 30, 3) - 0.05);
    const temp = fbm(x / 170 + 100, z / 170, 2), moist = fbm(x / 140 - 50, z / 140 + 20, 2);
    // borde: el mundo es una isla rodeada de mar
    const ex = Math.min(x, z, W - 1 - x, W - 1 - z), edge = Math.min(1, ex / 18);
    let h = Math.round((SEA - 6) + (cont * 22 + 8 + mount * 60) * edge - (1 - edge) * 4);
    h = Math.max(3, Math.min(H - 4, h)); hm[x + z * W] = h;
    let b = 0; if (h <= SEA - 2) b = 6; else if (h <= SEA + 1) b = 5; else if (h > 40) b = 4; else if (temp > 0.12 && moist < 0.05) b = 2; else if (temp < -0.15) b = 3; else if (moist > 0.08) b = 1;
    biome[x + z * W] = b;
    for (let y = 0; y < H; y++) {
      let id = AIR;
      if (y === 0) id = BEDROCK;
      else if (y < h - 3) id = STONE;
      else if (y < h) id = (b === 2 || b === 5 || b === 6) ? SAND : (b === 4 ? STONE : DIRT);
      else if (y === h) id = b === 2 || b === 5 ? SAND : b === 6 ? (h < SEA - 6 ? DIRT : SAND) : b === 3 ? SNOW : b === 4 ? (h > 46 ? SNOW : STONE) : GRASS;
      else if (y <= SEA) id = (b === 3 && y === SEA) ? ICE : WATER;
      if (id === STONE && y > 1) {
        const c1 = n3(x / 20, y / 12, z / 20), c2 = n3(x / 20 + 31, y / 12 + 7, z / 20 - 17);
        if ((Math.abs(c1) < 0.07 && Math.abs(c2) < 0.07 && y < h - 4) || (n3(x / 30 - 9, y / 18, z / 30 + 5) > 0.42 && y < h - 6)) id = AIR;
        else { const q = rnd(); if (y < 18 && q < 0.004) id = GOLD; else if (y < 36 && q < 0.012) id = IRON; else if (q < 0.03) id = COAL; }
      }
      world[idx(x, y, z)] = id;
    }
  }
  // árboles, cactus y calabazas
  for (let z = 3; z < W - 3; z++) for (let x = 3; x < W - 3; x++) {
    const b = biome[x + z * W], h = hm[x + z * W], top = get(x, h, z), q = rnd();
    if (top === GRASS && ((b === 1 && q < 0.045) || (b === 0 && q < 0.006))) tree(x, h + 1, z, rnd);
    else if (top === SNOW && b === 3 && q < 0.025) spruce(x, h + 1, z, rnd);
    else if (top === SAND && b === 2 && q < 0.007) { const ch = 2 + Math.floor(rnd() * 2); for (let i = 0; i < ch; i++) setRaw(x, h + 1 + i, z, CACTUS); }
    else if (top === GRASS && q > 0.9985) setRaw(x, h + 1, z, 25);
  }
  return hm;
}
function tree(x, y, z, rnd) {
  const th = 4 + Math.floor(rnd() * 3);
  for (let dy = th - 2; dy <= th + 1; dy++) { const rr = dy >= th ? 1 : 2; for (let dx = -rr; dx <= rr; dx++) for (let dz = -rr; dz <= rr; dz++) {
    if (Math.abs(dx) === rr && Math.abs(dz) === rr && (dy === th + 1 || rnd() < .5)) continue; if (get(x + dx, y + dy, z + dz) === AIR) setRaw(x + dx, y + dy, z + dz, LEAVES); } }
  for (let i = 0; i < th; i++) setRaw(x, y + i, z, LOG);
}
function spruce(x, y, z, rnd) {
  const th = 6 + Math.floor(rnd() * 3);
  for (let dy = 2; dy <= th + 1; dy++) {
    let rr = dy > th ? 0 : ((th - dy) % 2 === 0 ? 1 : 2); rr = Math.min(rr, Math.ceil((th + 1 - dy) / 2));
    for (let dx = -rr; dx <= rr; dx++) for (let dz = -rr; dz <= rr; dz++) {
      if (rr === 2 && Math.abs(dx) + Math.abs(dz) > 3) continue; if (rr === 1 && Math.abs(dx) + Math.abs(dz) > 1 && dy % 3 === 0) continue;
      if (get(x + dx, y + dy, z + dz) === AIR) setRaw(x + dx, y + dy, z + dz, SLEAVES); } }
  for (let i = 0; i < th; i++) setRaw(x, y + i, z, LOG);
}
// ---------- mallado ----------
const FACES = [];
for (let a = 0; a < 3; a++) for (const s of [1, -1]) {
  const t = [0, 1, 2].filter(k => k !== a); const cs = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => { const c = [0, 0, 0]; c[a] = s > 0 ? 1 : 0; c[t[0]] = u; c[t[1]] = v; return c; });
  const n = [0, 0, 0]; n[a] = s;
  const e1 = cs[1].map((v, i) => v - cs[0][i]), e2 = cs[2].map((v, i) => v - cs[0][i]);
  const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) cs.reverse();
  const shade = a === 1 ? (s > 0 ? 1 : 0.5) : a === 0 ? 0.8 : 0.66;
  FACES.push({ a, s, n, cs, t, shade, kind: a === 1 ? (s > 0 ? 0 : 1) : 2 });
}
const AO = [0.45, 0.65, 0.82, 1];
function buildChunk(cx, cz) {
  const out = [mkBuf(), mkBuf(), mkBuf()]; // opaco, agua, brillo
  const x0 = cx * CS, z0 = cz * CS;
  for (let y = 0; y < H; y++) for (let z = z0; z < z0 + CS; z++) for (let x = x0; x < x0 + CS; x++) {
    const id = world[idx(x, y, z)]; if (!id) continue; const bd = B[id];
    for (const f of FACES) {
      const nx = x + f.n[0], ny = y + f.n[1], nz = z + f.n[2]; const nb = get(nx, ny, nz);
      if (bd.water) { if (nb !== AIR && !(B[nb] && B[nb].cut)) continue; }
      else if (nb !== AIR) { const nd = B[nb]; if (!(nd.water || (nd.cut && nb !== id))) continue; }
      const buf = bd.water ? out[1] : bd.glow ? out[2] : out[0];
      const tile = bd.t[f.kind]; const tu = (tile % 16) / 16, tv = 1 - (Math.floor(tile / 16) + 1) / 16, e = 0.5 / 256;
      const aos = [];
      for (const c of f.cs) {
        let ao = 3;
        if (!bd.water && !bd.glow) {
          const o1 = [0, 0, 0], o2 = [0, 0, 0]; o1[f.t[0]] = c[f.t[0]] ? 1 : -1; o2[f.t[1]] = c[f.t[1]] ? 1 : -1;
          const s1 = opaqueAO(get(nx + o1[0], ny + o1[1], nz + o1[2])) ? 1 : 0, s2 = opaqueAO(get(nx + o2[0], ny + o2[1], nz + o2[2])) ? 1 : 0;
          const cc = opaqueAO(get(nx + o1[0] + o2[0], ny + o1[1] + o2[1], nz + o1[2] + o2[2])) ? 1 : 0; ao = (s1 && s2) ? 0 : 3 - s1 - s2 - cc;
        }
        aos.push(ao);
        let py = y + c[1]; if (bd.water && c[1] === 1 && get(x, y + 1, z) !== WATER) py -= 0.12;
        buf.p.push(x + c[0], py, z + c[2]);
        let u, v; if (f.a === 1) { u = c[0]; v = c[2]; } else { v = c[1]; u = f.a === 0 ? c[2] : c[0]; }
        buf.uv.push(tu + e + u * (1 / 16 - 2 * e), tv + e + v * (1 / 16 - 2 * e));
        const l = f.shade * AO[ao]; buf.c.push(l, l, l);
      }
      const b0 = buf.n; buf.n += 4;
      if (aos[0] + aos[2] < aos[1] + aos[3]) buf.i.push(b0 + 1, b0 + 2, b0 + 3, b0 + 1, b0 + 3, b0); else buf.i.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
    }
  }
  return out;
}
function mkBuf() { return { p: [], uv: [], c: [], i: [], n: 0 }; }
function toGeo(b) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setIndex(b.i); g.computeBoundingSphere(); return g; }
// ---------- escena ----------
const stage = document.getElementById('stage'), canvas = document.getElementById('c');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
catch (e) { document.getElementById('ov').innerHTML = '<div class="ov-box"><h2>Tu navegador no tiene WebGL</h2><p>Prueba con Chrome, Edge, Firefox o Safari actualizados.</p></div>'; throw e; }
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(72, 16 / 9, 0.05, 220);
scene.fog = new THREE.Fog(0x87ceeb, 40, 100);
const atlasCv = makeAtlas(); const tex = new THREE.CanvasTexture(atlasCv); tex.magFilter = THREE.NearestFilter; tex.minFilter = THREE.NearestFilter; tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false;
const matO = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, alphaTest: 0.5 });
const matW = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, side: THREE.DoubleSide });
const matG = new THREE.MeshBasicMaterial({ map: tex, vertexColors: true });
const chunks = {}; const dirty = new Set();
function meshChunk(cx, cz) {
  const key = cx + ',' + cz; const old = chunks[key]; if (old) old.forEach(m => { scene.remove(m); m.geometry.dispose(); });
  const bufs = buildChunk(cx, cz); const ms = [];
  [matO, matW, matG].forEach((mat, i) => { if (!bufs[i].n) return; const m = new THREE.Mesh(toGeo(bufs[i]), mat); if (i === 1) m.renderOrder = 2; scene.add(m); ms.push(m); });
  chunks[key] = ms;
}
function markAround(x, z) { for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const cx = Math.floor((x + dx) / CS), cz = Math.floor((z + dz) / CS); if (cx >= 0 && cz >= 0 && cx < WC && cz < WC) dirty.add(cx + ',' + cz); } }
// cielo: sol, luna, estrellas, nubes
function glowTex(c1, c2) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, c1); gr.addColorStop(0.45, c1); gr.addColorStop(0.5, c2); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
const sun = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: glowTex('#fff7c2', 'rgba(255,200,80,.45)'), transparent: true, fog: false, depthWrite: false }));
const moon = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ map: glowTex('#e8eeff', 'rgba(160,180,255,.3)'), transparent: true, fog: false, depthWrite: false }));
scene.add(sun, moon);
const starGeo = new THREE.BufferGeometry(); { const a = []; for (let i = 0; i < 700; i++) { const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); a.push(r * Math.cos(th) * 180, Math.abs(u) * 180, r * Math.sin(th) * 180); } starGeo.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); }
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, transparent: true, fog: false, depthWrite: false })); scene.add(stars);
const clouds = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }); for (let i = 0; i < 26; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(8 + Math.random() * 14, 1.5, 6 + Math.random() * 10), m); c.position.set(Math.random() * 260 - 50, 70 + Math.random() * 4, Math.random() * 260 - 50); clouds.add(c); } } scene.add(clouds);
// resaltado del bloque apuntado
const hl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)), new THREE.LineBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.7 })); hl.visible = false; scene.add(hl);
// partículas de romper
const PN = 400; const pGeo = new THREE.BufferGeometry(); const pPos = new Float32Array(PN * 3).fill(-999), pCol = new Float32Array(PN * 3); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.14, vertexColors: true })); pts.frustumCulled = false; scene.add(pts); const pv = []; let pHead = 0;
function tileColor(tile) { const g = atlasCv.getContext('2d'); const d = g.getImageData((tile % 16) * 16 + 4, Math.floor(tile / 16) * 16 + 4, 8, 8).data; let r = 0, gg = 0, b = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 100) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; } n = n || 1; return [r / n / 255, gg / n / 255, b / n / 255]; }
const colCache = {}; function blockColor(id) { return colCache[id] || (colCache[id] = tileColor(B[id].t[2])); }
function spawnBits(x, y, z, id, n = 18) { const c = blockColor(id); for (let i = 0; i < n; i++) { const k = pHead++ % PN; pPos.set([x + Math.random(), y + Math.random(), z + Math.random()], k * 3); pCol.set(c.map(v => v * (0.7 + Math.random() * 0.4)), k * 3); pv[k] = { vx: (Math.random() - .5) * 4, vy: Math.random() * 4 + 1, vz: (Math.random() - .5) * 4, l: 0.6 + Math.random() * 0.5 }; } }
// ---------- jugador ----------
const P = { x: 80, y: 40, z: 80, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: -0.2, ground: false, fly: false, inWater: false };
const HW = 0.3, PH = 1.8, EYE = 1.62;
function collides(x, y, z) { for (let bx = Math.floor(x - HW); bx <= Math.floor(x + HW); bx++) for (let by = Math.floor(y); by <= Math.floor(y + PH - 0.001); by++) for (let bz = Math.floor(z - HW); bz <= Math.floor(z + HW); bz++) {
  if (bx < 0 || bz < 0 || bx >= W || bz >= W) return true; if (solid(get(bx, by, bz))) return true; } return false; }
function moveAxis(ax, d) { if (!d) return false; const steps = Math.ceil(Math.abs(d) / 0.25); const sd = d / steps;
  for (let i = 0; i < steps; i++) { const nx = P.x + (ax === 0 ? sd : 0), ny = P.y + (ax === 1 ? sd : 0), nz = P.z + (ax === 2 ? sd : 0);
    if (collides(nx, ny, nz)) { if (ax === 1) { if (sd < 0) { P.y = Math.floor(P.y + 0.001); P.ground = true; } P.vy = 0; } return true; } P.x = nx; P.y = ny; P.z = nz; } return false; }
// ---------- entrada ----------
const input = { f: 0, s: 0, jump: false, down: false };
let locked = false, slot = 0, hot = [GRASS, DIRT, STONE, PLANKS, COBBLE, GLASS, BRICK, LOG, TNT];
canvas.addEventListener('click', () => { if (K.playing && !K.isTouch && !locked && canvas.requestPointerLock) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } });
document.addEventListener('pointerlockchange', () => { const was = locked; locked = document.pointerLockElement === canvas; if (was && !locked && K.playing) pauseMenu(); });
document.addEventListener('mousemove', e => { if (!locked) return; P.yaw -= e.movementX * 0.0024; P.pitch = K.clamp(P.pitch - e.movementY * 0.0024, -1.55, 1.55); });
let mouseHold = -1, holdT = 0, dragLook = null;
canvas.addEventListener('mousedown', e => { if (!K.playing || K.isTouch) return; if (locked) { mouseHold = e.button; holdT = 0; act(e.button); } else { dragLook = { x: e.clientX, y: e.clientY, t: performance.now(), b: e.button, moved: 0 }; } });
window.addEventListener('mouseup', e => { mouseHold = -1; if (dragLook) { if (dragLook.moved < 6 && performance.now() - dragLook.t < 350 && !locked) act(dragLook.b); dragLook = null; } });
window.addEventListener('mousemove', e => { if (dragLook && !locked) { const dx = e.clientX - dragLook.x, dy = e.clientY - dragLook.y; dragLook.moved += Math.abs(dx) + Math.abs(dy); dragLook.x = e.clientX; dragLook.y = e.clientY; P.yaw -= dx * 0.005; P.pitch = K.clamp(P.pitch - dy * 0.005, -1.55, 1.55); } });
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', e => { if (!K.playing) return; e.preventDefault(); selectSlot((slot + (e.deltaY > 0 ? 1 : 8)) % 9); }, { passive: false });
for (let i = 1; i <= 9; i++) K.on('Digit' + i, () => selectSlot(i - 1));
K.on('KeyF', () => { if (K.playing) { P.fly = !P.fly; P.vy = 0; toast(P.fly ? '🕊️ Modo vuelo activado' : '🚶 Modo vuelo desactivado'); } });
K.on('KeyE', () => { if (K.playing || invOpen) toggleInv(); });
K.on('KeyG', () => { if (K.playing) { saveWorld(); toast('💾 Mundo guardado'); } });
function act(b) { if (b === 0) breakBlock(); else if (b === 2) placeBlock(); }
// táctil: joystick a la izquierda, mirar a la derecha
const tl = document.getElementById('touchlayer'); let joy = null, look = null; const joyEl = document.getElementById('joy'), knob = document.getElementById('knob');
if (K.isTouch) { document.getElementById('tbtns').hidden = false; tl.hidden = false; }
tl.addEventListener('pointerdown', e => { if (!K.playing) return; const r = tl.getBoundingClientRect(); const x = e.clientX - r.left;
  if (x < r.width * 0.45 && !joy) { joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY }; joyEl.style.left = (x - 55) + 'px'; joyEl.style.top = (e.clientY - r.top - 55) + 'px'; joyEl.classList.add('on'); }
  else if (!look) look = { id: e.pointerId, x: e.clientX, y: e.clientY }; tl.setPointerCapture(e.pointerId); });
tl.addEventListener('pointermove', e => { if (joy && e.pointerId === joy.id) { let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy), m = 45; if (d > m) { dx *= m / d; dy *= m / d; }
    knob.style.transform = `translate(${dx}px,${dy}px)`; input.f = -dy / m; input.s = dx / m; }
  else if (look && e.pointerId === look.id) { P.yaw -= (e.clientX - look.x) * 0.006; P.pitch = K.clamp(P.pitch - (e.clientY - look.y) * 0.006, -1.55, 1.55); look.x = e.clientX; look.y = e.clientY; } });
const endPtr = e => { if (joy && e.pointerId === joy.id) { joy = null; input.f = input.s = 0; knob.style.transform = ''; joyEl.classList.remove('on'); } if (look && e.pointerId === look.id) look = null; };
tl.addEventListener('pointerup', endPtr); tl.addEventListener('pointercancel', endPtr);
const tb = (id, dn, up) => { const b = document.getElementById(id); b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); K.audio(); dn(); b.classList.add('dn'); }); const u = e => { b.classList.remove('dn'); if (up) up(); }; b.addEventListener('pointerup', u); b.addEventListener('pointerleave', u); b.addEventListener('pointercancel', u); };
let tHold = -1;
tb('bBreak', () => { breakBlock(); tHold = 0; holdT = 0; }, () => { tHold = -1; }); tb('bPlace', () => placeBlock()); tb('bJump', () => { input.jump = true; }, () => { input.jump = false; });
tb('bFly', () => { P.fly = !P.fly; P.vy = 0; toast(P.fly ? '🕊️ Vuelo activado' : '🚶 Vuelo desactivado'); }); tb('bDown', () => { input.down = true; }, () => { input.down = false; });
tb('bInv', () => toggleInv()); tb('bMenu', () => pauseMenu());
// ---------- interfaz: barra rápida e inventario ----------
function iconFor(id) { const c = document.createElement('canvas'); c.width = c.height = 48; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; const t = B[id].t;
  const draw = (tile, tf, shade) => { g.save(); g.setTransform(...tf); g.drawImage(atlasCv, (tile % 16) * 16, Math.floor(tile / 16) * 16, 16, 16, 0, 0, 16, 16); g.fillStyle = `rgba(0,0,0,${shade})`; g.fillRect(0, 0, 16, 16); g.restore(); };
  draw(t[0], [1.35, 0.68, -1.35, 0.68, 24, 2], 0); draw(t[2], [1.35, 0.68, 0, 1.5, 2.4, 12.9], 0.25); draw(t[2], [1.35, -0.68, 0, 1.5, 24, 23.8], 0.42); return c.toDataURL(); }
const icons = {}; const ic = id => icons[id] || (icons[id] = iconFor(id));
const hotEl = document.getElementById('hotbar');
function drawHot() { hotEl.innerHTML = hot.map((id, i) => `<button type="button" class="hs${i === slot ? ' sel' : ''}" data-i="${i}" title="${B[id].n}"><img src="${ic(id)}" alt=""><i>${i + 1}</i></button>`).join('');
  hotEl.querySelectorAll('.hs').forEach(b => b.addEventListener('pointerdown', e => { e.stopPropagation(); selectSlot(+b.dataset.i); })); }
function selectSlot(i) { slot = i; drawHot(); const n = document.getElementById('bname'); n.textContent = B[hot[slot]].n; n.classList.remove('show'); void n.offsetWidth; n.classList.add('show'); K.sfx('click'); }
const invEl = document.getElementById('inv'); let invOpen = false;
function toggleInv() { invOpen = !invOpen; invEl.hidden = !invOpen; if (invOpen) { if (locked) document.exitPointerLock(); K.playing = false;
    invEl.innerHTML = '<div class="inv-box"><h3>🎒 Bloques</h3><p>Toca un bloque para ponerlo en la casilla ' + (slot + 1) + ' de tu barra.</p><div class="inv-grid">' + PLACEABLE.map(id => `<button type="button" data-id="${id}" title="${B[id].n}"><img src="${ic(id)}" alt=""><span>${B[id].n}</span></button>`).join('') + '</div><button type="button" class="play" id="invclose">Cerrar</button></div>';
    invEl.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { hot[slot] = +b.dataset.id; drawHot(); K.sfx('pop'); selectSlot(slot); });
    document.getElementById('invclose').onclick = () => toggleInv(); }
  else { K.playing = true; if (!K.isTouch && canvas.requestPointerLock) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } } }
let toastT; function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 1800); }
// ---------- romper y colocar ----------
function ray() { const dx = -Math.sin(P.yaw) * Math.cos(P.pitch), dy = Math.sin(P.pitch), dz = -Math.cos(P.yaw) * Math.cos(P.pitch);
  let x = P.x, y = P.y + EYE, z = P.z; let ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const sx = Math.sign(dx), sy = Math.sign(dy), sz = Math.sign(dz); const tdx = Math.abs(1 / dx), tdy = Math.abs(1 / dy), tdz = Math.abs(1 / dz);
  let tmx = sx > 0 ? (ix + 1 - x) * tdx : (x - ix) * tdx, tmy = sy > 0 ? (iy + 1 - y) * tdy : (y - iy) * tdy, tmz = sz > 0 ? (iz + 1 - z) * tdz : (z - iz) * tdz; let n = [0, 0, 0], t = 0;
  while (t < 6) { const id = get(ix, iy, iz); if (id && id !== WATER) return { x: ix, y: iy, z: iz, n, id };
    if (tmx < tmy && tmx < tmz) { ix += sx; t = tmx; tmx += tdx; n = [-sx, 0, 0]; } else if (tmy < tmz) { iy += sy; t = tmy; tmy += tdy; n = [0, -sy, 0]; } else { iz += sz; t = tmz; tmz += tdz; n = [0, 0, -sz]; } }
  return null; }
let target = null; const primed = [];
function setBlock(x, y, z, id) { if (x < 0 || z < 0 || x >= W || z >= W || y < 1 || y >= H) return false; setRaw(x, y, z, id); mods.set(idx(x, y, z), id); markAround(x, z); return true; }
function breakBlock() { const h = ray(); if (!h || h.id === BEDROCK) return false;
  if (h.id === TNT) { if (!primed.some(p => p.x === h.x && p.y === h.y && p.z === h.z)) { primed.push({ x: h.x, y: h.y, z: h.z, t: 1.6 }); K.tone(200, 0.15, 'square', 0.1, 420); toast('💣 ¡Aléjate!'); } return true; }
  spawnBits(h.x, h.y, h.z, h.id); setBlock(h.x, h.y, h.z, AIR); K.noise(0.12, 0.25, 900 + Math.random() * 600, null, 'bandpass'); stats.broken++; return true; }
function placeBlock() { const h = ray(); if (!h) return false; const x = h.x + h.n[0], y = h.y + h.n[1], z = h.z + h.n[2]; const id = hot[slot];
  const cur = get(x, y, z); if (cur !== AIR && cur !== WATER) return false;
  if (solid(id) && x + 1 > P.x - HW && x < P.x + HW && y + 1 > P.y && y < P.y + PH && z + 1 > P.z - HW && z < P.z + HW) return false;
  if (!setBlock(x, y, z, id)) return false; K.tone(180 + Math.random() * 60, 0.08, 'triangle', 0.18); stats.placed++; return true; }
function explode(cx, cy, cz) { const R = 3.3; K.sfx('boom'); flash = 1;
  for (let x = Math.floor(cx - R); x <= cx + R; x++) for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let z = Math.floor(cz - R); z <= cz + R; z++) {
    if ((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2 > R * R) continue; const id = get(x, y, z); if (!id || id === BEDROCK || id === WATER) continue;
    if (id === TNT && !(x === cx && y === cy && z === cz)) { if (!primed.some(p => p.x === x && p.y === y && p.z === z)) primed.push({ x, y, z, t: 0.25 + Math.random() * 0.3 }); continue; }
    if (Math.random() < 0.3) spawnBits(x, y, z, id, 3); setBlock(x, y, z, AIR); }
  const d = Math.hypot(P.x - cx - .5, P.y + 1 - cy - .5, P.z - cz - .5); if (d < 7) { const k = (7 - d) * 2.2; P.vx += (P.x - cx - .5) / d * k; P.vz += (P.z - cz - .5) / d * k; P.vy += k * 0.8; shakeT = 0.5; } }
let flash = 0, shakeT = 0; const stats = { broken: 0, placed: 0 };
// ---------- guardar ----------
const SKEY = 'bloquelandia-mundo';
function saveWorld() { K.save(SKEY, { v: 1, seed, mods: [...mods.entries()], p: [P.x, P.y, P.z, P.yaw, P.pitch], t: tod, fly: P.fly, hot }); }
function loadOrNew(fresh, sd) { const s = !fresh && K.load(SKEY, null);
  const useSeed = s ? s.seed : (sd || Math.floor(Math.random() * 1e9)); const hm = generate(useSeed); mods = new Map();
  if (s) { s.mods.forEach(([i, id]) => { world[i] = id; mods.set(i, id); }); [P.x, P.y, P.z, P.yaw, P.pitch] = s.p; tod = s.t || 0.3; P.fly = !!s.fly; if (s.hot) hot = s.hot; }
  else { let bx = W / 2, bz = W / 2; outer: for (let r = 0; r < 60; r++) for (let a = 0; a < 16; a++) { const x = Math.round(W / 2 + Math.cos(a / 16 * 6.28) * r), z = Math.round(W / 2 + Math.sin(a / 16 * 6.28) * r); if (hm[x + z * W] > SEA + 1) { bx = x; bz = z; break outer; } }
    let y = H - 1; while (y > 0 && !solid(get(bx, y, bz))) y--; P.x = bx + .5; P.z = bz + .5; P.y = y + 1; P.yaw = 0.6; P.pitch = -0.15; tod = 0.28; P.fly = false; }
  P.vx = P.vy = P.vz = 0;
  for (const k in chunks) { chunks[k].forEach(m => { scene.remove(m); m.geometry.dispose(); }); delete chunks[k]; }
  queue.length = 0; for (let cx = 0; cx < WC; cx++) for (let cz = 0; cz < WC; cz++) queue.push([cx, cz]);
  sortQueue(); drawHot(); }
const queue = []; function sortQueue() { queue.sort((a, b) => Math.hypot(b[0] * CS + 8 - P.x, b[1] * CS + 8 - P.z) - Math.hypot(a[0] * CS + 8 - P.x, a[1] * CS + 8 - P.z)); }
window.addEventListener('pagehide', () => { if (world) saveWorld(); });
setInterval(() => { if (world && K.playing) saveWorld(); }, 15000);
// ---------- menús ----------
function startMenu() { const has = !!K.load(SKEY, null);
  K.menu({ big: '⛏️', title: 'Bloquelandia', text: 'Explora un mundo de bloques infinito en posibilidades: bosques, desiertos, tundra, montañas y cuevas. Rompe, construye y guarda tu mundo.',
    btn: has ? '▶ Continuar mi mundo' : '▶ Crear mundo', extra: has ? '<button type="button" class="btn2" id="newW">🌍 Mundo nuevo</button>' : '',
    hint: K.isTouch ? 'Joystick a la izquierda · arrastra a la derecha para mirar · botones ⛏️ y 🧱' : 'WASD moverse · ratón mirar · clic izq. romper · clic der. colocar · Espacio saltar · F volar · E bloques · 1-9 elegir',
    onPlay: () => { if (!world) loadOrNew(false); lockIfDesk(); },
    bind: () => { const n = document.getElementById('newW'); if (n) n.onclick = () => { K.audio(); loadOrNew(true); K.hideMenu(); lockIfDesk(); toast('🌍 Mundo nuevo generado'); }; } }); }
function pauseMenu() { if (!K.playing) return; saveWorld();
  K.menu({ big: '⏸️', title: 'Pausa', text: `Bloques rotos: ${stats.broken} · colocados: ${stats.placed}. Tu mundo se guarda solo en este navegador.`, btn: '▶ Continuar', auto: false,
    extra: '<button type="button" class="btn2" id="saveW">💾 Guardar</button><button type="button" class="btn2" id="newW">🌍 Mundo nuevo</button>',
    onPlay: lockIfDesk, bind: () => { document.getElementById('saveW').onclick = () => { saveWorld(); toast('💾 Mundo guardado'); };
      document.getElementById('newW').onclick = () => { if (confirm('¿Crear un mundo nuevo? Se perderá el actual.')) { loadOrNew(true); K.hideMenu(); lockIfDesk(); } }; } }); }
function lockIfDesk() { if (!K.isTouch && canvas.requestPointerLock && !K.test) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} } }
// ---------- bucle ----------
let tod = 0.28; const DAY = 600; const skyDay = new THREE.Color(0x7ec8ff), skyDusk = new THREE.Color(0xff9a5c), skyNight = new THREE.Color(0x070b24), skyCol = new THREE.Color(), waterFog = new THREE.Color(0x1d4f8a);
function resize() { const r = stage.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); canvas.style.width = r.width + 'px'; canvas.style.height = r.height + 'px'; camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
window.addEventListener('resize', resize); document.addEventListener('fullscreenchange', () => setTimeout(resize, 60)); resize();
const hudEl = document.getElementById('hud2'); let hudT = 0, fpsN = 0, fpsT = 0, fps = 60;
function frame(dt) {
  // mallado progresivo (más cercanos primero)
  const t0 = performance.now(); while (queue.length && performance.now() - t0 < 10) { const [cx, cz] = queue.pop(); meshChunk(cx, cz); }
  for (const k of dirty) { const [cx, cz] = k.split(',').map(Number); meshChunk(cx, cz); } dirty.clear();
  if (K.playing && world) {
    tod = (tod + dt / DAY) % 1;
    let f = input.f, s = input.s; if (K.down('KeyW', 'ArrowUp')) f += 1; if (K.down('KeyS', 'ArrowDown')) f -= 1; if (K.down('KeyA', 'ArrowLeft')) s -= 1; if (K.down('KeyD', 'ArrowRight')) s += 1;
    const len = Math.hypot(f, s); if (len > 1) { f /= len; s /= len; }
    const feet = get(Math.floor(P.x), Math.floor(P.y + 0.2), Math.floor(P.z)); P.inWater = feet === WATER || get(Math.floor(P.x), Math.floor(P.y + 1), Math.floor(P.z)) === WATER;
    const sprint = K.down('ControlLeft') || (!P.fly && K.down('ShiftLeft'));
    const sp = P.fly ? (sprint ? 16 : 10) : P.inWater ? 2.6 : sprint ? 6.4 : 4.4;
    const sy = Math.sin(P.yaw), cy = Math.cos(P.yaw); const wx = (-sy * f + cy * s) * sp, wz = (-cy * f - sy * s) * sp;
    const acc = P.ground || P.fly ? 14 : 4; P.vx += (wx - P.vx) * Math.min(1, acc * dt); P.vz += (wz - P.vz) * Math.min(1, acc * dt);
    const jump = input.jump || K.down('Space'); const dn = input.down || (P.fly && K.down('ShiftLeft'));
    if (P.fly) { P.vy += (((jump ? 1 : 0) - (dn ? 1 : 0)) * 9 - P.vy) * Math.min(1, 10 * dt); }
    else if (P.inWater) { P.vy -= 9 * dt; if (jump) P.vy = Math.min(P.vy + 26 * dt, 3.2); P.vy = Math.max(P.vy, -3); }
    else { P.vy -= 27 * dt; if (jump && P.ground) { P.vy = 8.4; K.sfx('jump'); } P.vy = Math.max(P.vy, -40); }
    P.ground = false; moveAxis(0, P.vx * dt); moveAxis(2, P.vz * dt); moveAxis(1, P.vy * dt);
    if (P.y < -10) { P.y = H + 2; P.vy = 0; }
    if (mouseHold === 0 || tHold === 0) { holdT += dt; if (holdT > 0.25) { holdT = 0; breakBlock(); } }
    for (let i = primed.length - 1; i >= 0; i--) { const p = primed[i]; p.t -= dt; if (p.t <= 0) { primed.splice(i, 1); if (get(p.x, p.y, p.z) === TNT) { setBlock(p.x, p.y, p.z, AIR); explode(p.x, p.y, p.z); } } }
  }
  // partículas
  for (let k = 0; k < PN; k++) { const v = pv[k]; if (!v) continue; v.l -= dt; if (v.l <= 0) { pPos[k * 3 + 1] = -999; pv[k] = null; continue; } v.vy -= 14 * dt; pPos[k * 3] += v.vx * dt; pPos[k * 3 + 1] += v.vy * dt; pPos[k * 3 + 2] += v.vz * dt; }
  pGeo.attributes.position.needsUpdate = true; pGeo.attributes.color.needsUpdate = true;
  // cámara
  let ex = P.x, ey = P.y + EYE, ez = P.z; if (shakeT > 0) { shakeT -= dt; ex += (Math.random() - .5) * shakeT; ey += (Math.random() - .5) * shakeT; }
  camera.position.set(ex, ey, ez); camera.rotation.set(P.pitch, P.yaw, 0, 'YXZ');
  // cielo y luz
  const ang = tod * Math.PI * 2, sh = Math.sin(ang); const day = K.clamp(sh * 2.2 + 0.35, 0, 1); const dusk = Math.max(0, 1 - Math.abs(sh) * 4) * (Math.cos(ang) > -2 ? 1 : 0);
  skyCol.copy(skyNight).lerp(skyDay, day).lerp(skyDusk, dusk * 0.55);
  const under = get(Math.floor(ex), Math.floor(ey), Math.floor(ez)) === WATER;
  if (under) { scene.background = waterFog; scene.fog.color.copy(waterFog); scene.fog.near = 1; scene.fog.far = 20; } else { scene.background = skyCol; scene.fog.color.copy(skyCol); scene.fog.near = 45; scene.fog.far = 110; }
  const light = 0.22 + 0.78 * day + flash; matO.color.setScalar(Math.min(1.4, light)); matW.color.setScalar(Math.min(1.4, light)); flash = Math.max(0, flash - dt * 2);
  const sd = new THREE.Vector3(Math.cos(ang), Math.sin(ang), 0.25).normalize();
  sun.position.copy(camera.position).addScaledVector(sd, 150); sun.lookAt(camera.position); moon.position.copy(camera.position).addScaledVector(sd, -150); moon.lookAt(camera.position);
  stars.position.copy(camera.position); stars.material.opacity = 1 - day; stars.visible = day < 0.95;
  clouds.children.forEach(c => { c.position.x += dt * 1.2; if (c.position.x > 230) c.position.x = -70; }); clouds.children[0].material.color.setScalar(0.35 + 0.65 * day);
  target = K.playing ? ray() : null; if (target) { hl.visible = true; hl.position.set(target.x + .5, target.y + .5, target.z + .5); } else hl.visible = false;
  // primados parpadean
  renderer.render(scene, camera);
  fpsN++; fpsT += dt; if (fpsT > 1) { fps = fpsN / fpsT; fpsN = 0; fpsT = 0; }
  hudT -= dt; if (hudT <= 0 && world) { hudT = 0.25; const bi = biome[K.clamp(Math.floor(P.x), 0, W - 1) + K.clamp(Math.floor(P.z), 0, W - 1) * W];
    const h = Math.floor(tod * 24 + 6) % 24; hudEl.innerHTML = `<span class="pill">${day > 0.5 ? '☀️' : day > 0.1 ? '🌇' : '🌙'} ${String(h).padStart(2, '0')}:00</span><span class="pill">📍 ${Math.floor(P.x)}, ${Math.floor(P.y)}, ${Math.floor(P.z)}</span><span class="pill">${BIOMES[bi]}</span>${P.fly ? '<span class="pill">🕊️ Vuelo</span>' : ''}${queue.length ? `<span class="pill">Cargando ${Math.round(100 - queue.length)}%</span>` : ''}`; }
}
K.loop(frame);
// generar mundo de fondo para el menú
loadOrNew(false); startMenu();
// ganchos de prueba (QA automática)
window.__bq = { P, get, ray, breakBlock, placeBlock, selectSlot, mods: () => mods.size, chunks: () => Object.keys(chunks).length, queue: () => queue.length, fps: () => fps, input, save: saveWorld, stats };
