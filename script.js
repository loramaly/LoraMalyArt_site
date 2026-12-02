{
/* ================= CONFIG: the knobs ================= */
const CONFIG = {
  photo: 'assets/image-09.jpg',
  mass: { x: 1015.18, y: 479.33 },             // centre of the totem (Figma 9:321)
  totem: { x: 984, y: 381.31, w: 62.354, h: 196.048 },
  logo:  { x: 76, y: 46.77, w: 20.785, h: 65.349 },
  orbit: {                                     // same physics constants as the Gravity study
    baseOmega: 2 * Math.PI / 1.3, rampSec: 0.5, radialPow: 1.25, decayPow: 2.2, speedFloor: 0.35, minLoops: 2.2,
    tauShape: 0.35, maxShapeRate: 700, tauAngle: 0.5,
    homeEngageE: 0.1, homeEngageAngle: 1.2, springK: 160, springD: 16, gateTime: 0.5,
    holdSec: 0.9, releaseSec: 1.8, wake: 0.05, maxStep: 1 / 180
  },
  parts: { gap: 11, k: 170, d: 13 },           // totem parts open on a click, spring back
  dock: { downAt: 24, upAt: 8, spinUp: 0.1, flight: 1.8, gather: 0.55, ease: 'cubic-bezier(0.45,0,0.15,1)' },
  cursor: { inertia: 8, restMs: 420, label: 'click anywhere' }
};
/* her satellites, Figma 9:352 at (820,155); c = centre in that layer */
const SATS = [
  { id: 'v',    d: ['M214.241 0C214.734 1.19311 214.999 2.48622 214.999 3.81445V20.1855C214.999 23.5085 213.348 26.6145 210.594 28.4736L200.594 35.2236C197.213 37.5055 192.785 37.5056 189.404 35.2236L179.405 28.4736C176.651 26.6145 175 23.5085 175 20.1855V3.81445C175 2.48639 175.263 1.19298 175.756 0C176.496 1.792 177.752 3.3575 179.405 4.47363L189.404 11.2236C192.785 13.5056 197.213 13.5055 200.594 11.2236L210.594 4.47363C212.247 3.3576 213.502 1.79176 214.241 0Z'],       c: [195, 18.6],   apoOffset: 0,    back: 4.0, size: 22 },
  { id: 'side', d: ['M340.467 63.6191C339.871 63.8656 339.224 64 338.56 64H330.375C328.713 63.9999 327.161 63.174 326.231 61.7969L322.856 56.7979C321.715 55.1074 321.715 52.8926 322.856 51.2021L326.231 46.2031C327.161 44.826 328.713 44.0001 330.375 44H338.56C339.224 44 339.871 44.1335 340.467 44.3799C339.572 44.7498 338.789 45.3766 338.231 46.2031L334.856 51.2021C333.715 52.8926 333.715 55.1074 334.856 56.7979L338.231 61.7969C338.789 62.6233 339.572 63.2492 340.467 63.6191Z'],     c: [331.1, 54],   apoOffset: 0.5,  back: 4.6, size: 12 },
  { id: 'arch', d: ['M411.556 169.918C408.715 167.985 407 164.676 407 161.126V142.367C407 138.818 408.715 135.509 411.556 133.575L427.549 122.692C430.864 120.436 435.136 120.436 438.451 122.692L454.444 133.575C457.285 135.509 459 138.818 459 142.367V161.126C459 164.676 457.285 167.985 454.444 169.918L447.072 174.936C446.408 175.388 445.509 174.913 445.509 174.11L445.509 148.912C445.509 147.164 444.676 145.532 443.291 144.558L435.785 139.286C434.1 138.103 431.9 138.103 430.215 139.286L422.709 144.558C421.324 145.532 420.491 147.164 420.491 148.912V174.11C420.491 174.913 419.592 175.388 418.928 174.936L411.556 169.918Z'],         c: [433, 148],    apoOffset: 0.25, back: 4.3, size: 28 },
  { id: 'dbl',  d: ['M0.380859 218.674C0.134405 218.077 2.62354e-05 217.431 0 216.767L7.15603e-07 208.581C6.66169e-05 206.92 0.826017 205.367 2.20313 204.438L7.20215 201.063C8.89256 199.922 11.1074 199.922 12.7979 201.063L17.7969 204.438C19.174 205.367 19.9999 206.92 20 208.581V216.767C20 217.431 19.8665 218.077 19.6201 218.674C19.2502 217.778 18.6234 216.996 17.7969 216.438L12.7979 213.063C11.1074 211.922 8.89256 211.922 7.20215 213.063L2.20312 216.438C1.37667 216.995 0.750754 217.778 0.380859 218.674Z', 'M0.380859 200.467C0.134405 199.87 2.62354e-05 199.224 0 198.56L7.15603e-07 190.374C6.66169e-05 188.713 0.826017 187.16 2.20313 186.231L7.20215 182.856C8.89256 181.715 11.1074 181.715 12.7979 182.856L17.7969 186.231C19.174 187.16 19.9999 188.713 20 190.374V198.56C20 199.224 19.8665 199.87 19.6201 200.467C19.2502 199.571 18.6234 198.789 17.7969 198.231L12.7979 194.856C11.1074 193.715 8.89256 193.715 7.20215 194.856L2.20312 198.231C1.37667 198.789 0.750754 199.572 0.380859 200.467Z'], c: [10, 200.2], apoOffset: 0.75, back: 3.7, size: 20 }
];
/* her construction: squares + axes from Figma 8:69 (group coordinates) */
const SQUARES = [[944.08,1488.51,960.49,1504.92],[944.08,1461.15,971.43,1488.5],[971.43,1461.15,1015.19,1504.91],[944.08,1504.92,1015.2,1576.04],
  [829.19,1461.15,944.07,1576.03],[829.19,1275.15,1015.19,1461.15],[1015.19,1275.15,1316.07,1576.03],[829.19,1576.04,1316.07,2062.92],
  [41.43,1275.15,829.2,2062.92],[41.43,0.5,1316.08,1275.15]];
const AXES = [[-1200,1488.9,2640,1488.9],[971,1053.9,971,1863.9]];

const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const mk = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; };
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const smooth = t => t * t * (3 - 2 * t);
const wrap = a => { a %= 2 * Math.PI; if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; return a; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const root = document.documentElement, hero = $('hero'), cv = $('cv'), chrome = $('chrome');

/* ---------- lines: dashed exactly like Figma (half dash at each corner, 3 on / 5 off fitted per side) ---------- */
function dashSide(x1, y1, x2, y2){
  const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / 8)), u = L / n, d = u * 0.375;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, P = t => (x1 + ux * t).toFixed(2) + ' ' + (y1 + uy * t).toFixed(2);
  let s = 'M' + P(0) + 'L' + P(d / 2);
  for (let k = 1; k < n; k++) s += 'M' + P(k * u - d / 2) + 'L' + P(k * u + d / 2);
  return s + 'M' + P(L - d / 2) + 'L' + P(L);
}
const LG = $('linesG');
SQUARES.forEach((q, i) => {
  const [a, b, c, d] = q;
  const p = mk('path', { class: 'sq', d: dashSide(a, b, c, b) + dashSide(c, b, c, d) + dashSide(c, d, a, d) + dashSide(a, d, a, b) }, LG);
  // the dashed lines come in from different sides, two at a time, fast
  const DIRS = ['0 0 100% 0', '0 100% 0 0', '100% 0 0 0', '0 0 0 100%'];
  p.style.setProperty('--ci', DIRS[i % 4]); p.style.transitionDelay = (0.05 + Math.floor(i / 2) * 0.09) + 's';
});
AXES.forEach((q, i) => { const p = mk('path', { class: 'sq', d: dashSide(...q) }, LG);
  const vert = Math.abs(q[0] - q[2]) < Math.abs(q[1] - q[3]);
  p.style.setProperty('--ci', vert ? (i % 2 ? '100% 0 0 0' : '0 0 100% 0') : (i % 2 ? '0 0 0 100%' : '0 100% 0 0'));
  p.style.transitionDelay = (0.02 + i * 0.08) + 's'; });
const spiral = $('spiral'); spiral.style.setProperty('--len', Math.ceil(spiral.getTotalLength()));
LG.appendChild(spiral);

/* ---------- layout: the 1440x810 frame fits the viewport ---------- */
let S = 1, offX = 0, offY = 0;
function layout(){
  const W = hero.clientWidth, H = hero.clientHeight;
  const contain = Math.min(W / 1440, H / 810), cover = Math.max(W / 1440, H / 810);
  const portrait = W / H < 0.9;
  root.classList.toggle('portrait', portrait);
  if (portrait){
    // phone: a window around the totem; her photo is moved above it (see .portrait .ph)
    // phone: the desktop composition at full height; she moves in beside the totem and is partly cut by the left edge
    const CX = 960; S = H / 810; offX = W / 2 - CX * S; offY = 0;
    root.style.setProperty('--pl', (-offX / S) + 'px'); root.style.setProperty('--pr', ((W - offX) / S) + 'px');
    root.style.setProperty('--pb', ((H - offY) / S) + 'px'); root.style.setProperty('--pt', (-offY / S) + 'px');
    root.style.setProperty('--S', S.toFixed(4));
  } else {
  S = cover / contain < 1.15 ? cover : contain;   // near 16:9 fill edge to edge, far from it keep the whole frame
   offX = (W - 1440 * S) / 2; offY = (H - 810 * S) / 2;
  }
  const t = 'translate(' + offX + 'px,' + offY + 'px) scale(' + S + ')';
  cv.style.transform = t;
  // the chrome keeps its distance from the top edge on every screen (never pushed down with the frame)
  chrome.style.transform = 'translate(' + offX + 'px,0px) scale(' + S + ')';
  root.style.setProperty('--S', S.toFixed(4));
  root.style.setProperty('--ex', (offX / S) + 'px'); root.style.setProperty('--ey', (offY / S) + 'px');
}
// phones: the address bar showing and hiding changes the height while scrolling; re-laying out then made the hero jump and flicker,
// so a height-only change smaller than a real rotation is ignored
let lastW = 0, lastH = 0;
let FACE_ON = false;
function faceMask(){
  FACE_ON = root.classList.contains('portrait');
  const lg = $('linesG'); if (!lg) return;
  if (!FACE_ON){ lg.removeAttribute('mask'); return; }
  if (!$('faceM')){
    const svg = $('lines'), defs = document.createElementNS(NS, 'defs');
    defs.innerHTML = '<radialGradient id="faceG" gradientUnits="userSpaceOnUse" cx="862" cy="' + (158 + 1095.4) + '" r="96"><stop offset=".6" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>' +
      '<mask id="faceM" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="8000" height="8000"><rect x="-2000" y="-2000" width="8000" height="8000" fill="url(#faceG)"/></mask>';
    svg.insertBefore(defs, svg.firstChild);
  }
  lg.setAttribute('mask', 'url(#faceM)');
}
addEventListener('resize', () => { const W = innerWidth, H = innerHeight;
  if (W === lastW && Math.abs(H - lastH) < 160 && root.classList.contains('portrait')) return; lastW = W; lastH = H; layout(); });
lastW = innerWidth; lastH = innerHeight; layout();
requestAnimationFrame(faceMask); addEventListener('resize', () => requestAnimationFrame(faceMask));

/* ---------- photo ---------- */
const phA = $('phA'), phB = $('phB');
[phA, phB].forEach(p => p.style.setProperty('--photo', 'url(' + CONFIG.photo + ')'));
let revealed = false;
function reveal(){ if (revealed) return; revealed = true; requestAnimationFrame(() => { root.classList.add('loaded'); startIntro(); }); }
const img = new Image(); img.onload = () => img.decode ? img.decode().then(reveal, reveal) : reveal(); img.onerror = reveal; img.src = CONFIG.photo;
setTimeout(reveal, 2000);
if (fine && !reduced){
  let tmx = 0, tmy = 0, pmx = 0, pmy = 0;
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - 0.5; tmy = e.clientY / innerHeight - 0.5; });
  (function drift(){
    pmx += (tmx - pmx) * 0.05; pmy += (tmy - pmy) * 0.05;
    // the photo has 8px of slack under the frame (818 vs 810), so it may only drift upward
    [phA, phB].forEach(p => { p.style.setProperty('--mx', (-pmx * 18).toFixed(2) + 'px'); p.style.setProperty('--my', (-(pmy + 0.5) * 7).toFixed(2) + 'px'); });
    requestAnimationFrame(drift);
  })();
}

/* ---------- tagline: letters leave right-to-left while scrolling ---------- */
{
  const tag = $('tag'), letters = [];
  const txt = tag.textContent; tag.textContent = '';
  // words in their own boxes, so on a phone they can stand one under another
  txt.split(' · ').forEach((w, wi) => {
    if (wi){ const sep = document.createElement('i'); sep.className = 'tsep'; sep.textContent = ' · '; tag.appendChild(sep); }
    const box = document.createElement('b'); box.className = 'tw'; tag.appendChild(box);
    for (const ch of w){ const s = document.createElement('span'); s.textContent = ch; box.appendChild(s); letters.push(s); } });
  const WIN = 9, n = letters.length, last = [];
  const run = () => {
    const p = clamp01(scrollY / (Math.min(innerWidth, innerHeight) * 0.7)), span = WIN / (n + WIN);
    for (let i = 0; i < n; i++){ const a = clamp01((p - (n - 1 - i) / (n + WIN)) / span), o = Math.round((1 - smooth(a)) * 50) / 50; if (last[i] !== o){ last[i] = o; letters[i].style.opacity = o; } }
  };
  let q = false; addEventListener('scroll', () => { if (!q){ q = true; requestAnimationFrame(() => { q = false; run(); }); } }, { passive: true }); run();
}

/* ================= ASSEMBLY: her golden section is the grid =================
   Many parts arrive along her construction lines and snap into the golden squares.
   The ones that belong stay (four shapes on the spiral and the totem); the rest
   leave or are absorbed into the totem. A click sorts the parts again.
   From Gravity only the feel is kept: springs, inertia, timing. */
const GY = -1095.4, CX = CONFIG.mass.x, CY = CONFIG.mass.y;
const SQ = SQUARES.map(([a, b, c, d]) => ({ x: a, y: b + GY, w: c - a, h: d - b, f: 0 }));
const hiG = $('sqHi');
SQ.forEach(q => {
  q.el = mk('rect', { class: 'sqhi', x: q.x, y: q.y, width: q.w, height: q.h, opacity: 0 }, hiG);
  q.per = 2 * (q.w + q.h); q.tt = 0; q.tdur = 0; q.tf = 0;
  q.tr = mk('rect', { class: 'sqtr', x: q.x, y: q.y, width: q.w, height: q.h, opacity: 0, 'stroke-dasharray': q.per, 'stroke-dashoffset': q.per }, hiG);
});
const BASE = [...document.querySelectorAll('#linesG .sq')].slice(0, SQUARES.length);
const ring = mk('circle', { class: 'ring', cx: CX, cy: CY, r: 230, opacity: 0 }, hiG);
let ringO = 0, ringTo = 0;
function trace(q, dur, then){ q.tt = 0; q.tdur = dur; q.tcb = then; q.tf = 1; }
let runId = 0;
const later = (sec, fn) => { const id = runId; setTimeout(() => { if (id === runId) fn(); }, sec * 1000); };
let VARIANT = +(location.hash.match(/v(\d)/) || [0, 1])[1] || 1;
const NOGO = [[930, 340, 1290, 610], [100, 630, 360, 740], [0, 740, 1440, 900], [0, 0, 160, 140], [1280, 0, 1440, 90]];
const SLOTS = [];
SQ.forEach(q => [[q.x + q.w / 2, q.y + q.h / 2], [q.x, q.y], [q.x + q.w, q.y], [q.x, q.y + q.h], [q.x + q.w, q.y + q.h]].forEach(([x, y]) => {
  if (x < 60 || x > 1380 || y < 40 || y > 730) return;
  if (NOGO.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3])) return;
  if (SLOTS.some(s => Math.hypot(s.x - x, s.y - y) < 40)) return;
  SLOTS.push({ x, y, q });
}));
const satsG = $('sats');
const POOL = [
  { d: [SATS[0].d[0]], c: SATS[0].c }, { d: [SATS[1].d[0]], c: SATS[1].c }, { d: [SATS[2].d[0]], c: SATS[2].c }, { d: SATS[3].d, c: SATS[3].c },
  { d: ['M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z'], c: [31.18, 36.7] }, { d: ['M60.4427 69.6909C60.9209 70.9957 61.1761 72.3904 61.1761 73.8188V101.563C61.1761 105.551 59.1952 109.278 55.89 111.509L37.8909 123.659C33.834 126.397 28.5202 126.397 24.4632 123.659L6.46417 111.509C3.15899 109.278 1.17804 105.551 1.17804 101.563V73.8188C1.17804 72.3904 1.43328 70.9957 1.91144 69.6909C2.76817 72.0287 4.34292 74.0774 6.46417 75.5093L24.4632 87.6587C28.5202 90.3972 33.834 90.3972 37.8909 87.6587L55.89 75.5093C58.0112 74.0774 59.5859 72.0287 60.4427 69.6909Z'], c: [31.18, 98] }, { d: ['M6.43453 191.725C3.15619 189.51 1.17706 185.72 1.17706 181.654L1.17706 160.166C1.17706 156.1 3.15619 152.31 6.43453 150.095L24.8878 137.629C28.7127 135.045 33.6415 135.045 37.4663 137.629L55.9196 150.095C59.1979 152.31 61.1771 156.1 61.1771 160.166V181.654C61.1771 185.72 59.1979 189.51 55.9196 191.725L50.2901 195.529C48.2977 196.875 45.6104 195.448 45.6104 193.043L45.6104 167.663C45.6104 165.661 44.6499 163.791 43.0508 162.676L34.3907 156.636C32.4465 155.281 29.9077 155.281 27.9634 156.636L19.3034 162.676C17.7042 163.791 16.7437 165.661 16.7437 167.663L16.7437 193.043C16.7437 195.448 14.0564 196.875 12.064 195.529L6.43453 191.725Z'], c: [31.18, 165.6] }, { d: ['M8.21348 0.64549C9.53854 -0.215162 11.2461 -0.215162 12.5711 0.64549L18.9634 4.79741C20.0992 5.53515 20.7846 6.79754 20.7846 8.15192V16.3087C20.7846 17.6631 20.0992 18.9255 18.9634 19.6632L12.5711 23.8151C11.2461 24.6758 9.53854 24.6758 8.21348 23.8151L1.82118 19.6632C0.685358 18.9255 0 17.6631 0 16.3087V8.15192C0 6.79754 0.685358 5.53515 1.82118 4.79741L8.21348 0.64549Z'], c: [10.39, 12.23] }];
function makePiece(def, k, hollow, flip){
  const g = mk('g', { opacity: 0 }, satsG);
  const inner = mk('g', { transform: 'scale(' + (flip ? -k : k) + ',' + k + ') translate(' + (-def.c[0]) + ',' + (-def.c[1]) + ')' }, g);
  def.d.forEach(d => mk('path', { class: hollow ? 'shape hollow' : 'shape', d }, inner));
  return { g, x: 0, y: 0, vx: 0, vy: 0, route: [], hold: 0, o: 0, to: 0, s: 1, sTo: 1, fade: 6, done: false };
}
const sats = SATS.map(def => Object.assign(makePiece(def, 1, false, false), { def, hx: 820 + def.c[0], hy: 155 + def.c[1] }));
let extras = [];
const SP = { k: 240, d: 27 };   // a snap with a small overshoot, then it sits
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
/* straight legs only: along x first or y first, never a curve */
function legs(from, to, xFirst, extra){
  const mid = xFirst ? { x: to.x, y: from.y } : { x: from.x, y: to.y };
  const out = [];
  if (Math.abs(mid.x - from.x) > 2 || Math.abs(mid.y - from.y) > 2) if (Math.abs(mid.x - to.x) > 2 || Math.abs(mid.y - to.y) > 2) out.push(mid);
  out.push(Object.assign({ x: to.x, y: to.y }, extra || {}));
  return out;
}
function flash(q, v){ if (q && clickT0 === null) q.f = Math.max(q.f, v || 1); }
function away(p, from){
  // leave along a line of the grid, out of the frame
  const r = Math.random(), t = from.x > 900 ? { x: 1560, y: from.y } : r < 0.5 ? { x: from.x, y: -90 } : { x: -120, y: from.y };
  return [Object.assign(t, { out: true, done: true })];
}
function absorb(p, from){ return legs(from, { x: CX, y: CY }, Math.random() < 0.5, { absorb: true, done: true }); }
function spawnFor(sl){
  return Math.random() < 0.6 ? { x: 1500, y: sl.y } : { x: sl.x, y: -70 };   // never through the bottom bar
}
function addExtra(start, sl, wait, leave){
  const def = pick(POOL), big = def.c[0] > 25 && def.c[1] > 30 && def.d.length === 1 && def.d[0].length > 400;
  const k = def === POOL[7] ? rnd(0.7, 1.3) : rnd(0.28, 0.62) * (big ? 0.6 : 1);
  const p = makePiece(def, k, Math.random() < 0.4, Math.random() < 0.3);
  p.x = start.x; p.y = start.y; p.to = 1; p.o = 0; p.hold = wait || 0;
  const land = { x: sl.x, y: sl.y };
  p.route = legs(start, land, Math.abs(start.y - sl.y) < 1, { q: sl.q, wait: rnd(0.5, 1.1) });
  p.route = p.route.concat(leave === 'absorb' ? absorb(p, land) : away(p, land));
  extras.push(p); return p;
}
function directIn(light){
  runId++; extras.forEach(p => p.g.remove()); extras = []; ringTo = 0;
  BASE.forEach(b => { b.style.opacity = ''; });
  if (reduced){ sats.forEach(s => { s.x = s.hx; s.y = s.hy; s.o = s.to = 1; s.route = []; }); return; }
  const from = [{ x: 2100, y: 120 }, { x: 2100, y: 420 }, { x: 1150, y: -480 }, { x: 2100, y: 260 }, { x: 900, y: -480 }];
  sats.forEach((s, i) => { const st = from[i % from.length];
    s.x = st.x; s.y = st.y; s.vx = s.vy = 0; s.o = 1; s.to = 1; s.s = s.sTo = 1;
    s.hold = (light ? 0.1 : 1.9) + i * 0.18;
    s.route = [{ x: s.hx, y: s.hy, home: true }]; });
}
function assemble(light){
  if (VARIANT === 1) return directIn(light);
  runId++; extras.forEach(p => p.g.remove()); extras = []; ringTo = 0;
  BASE.forEach(b => { b.style.opacity = ''; });
  if (reduced){ sats.forEach(s => { s.x = s.hx; s.y = s.hy; s.o = s.to = 1; s.route = []; }); return; }
  if (VARIANT === 2) return smallToBig(light);
  if (VARIANT === 3) return circleToGrid(light);
  if (VARIANT === 4) return onSpiral(light);
  const free = SLOTS.slice().sort(() => Math.random() - 0.5);
  sats.forEach((s, i) => {
    const sl = free[i % free.length], st = spawnFor(sl);
    s.x = st.x; s.y = st.y; s.vx = s.vy = 0; s.o = 0; s.to = 1; s.hold = 0.15 + i * 0.12; s.s = s.sTo = 1;
    s.route = legs(st, sl, Math.abs(st.y - sl.y) < 1, { q: sl.q, wait: rnd(0.35, 0.7) }).concat(legs(sl, { x: s.hx, y: s.hy }, Math.random() < 0.5, { q: null, home: true }));
  });
  const n = light ? 6 : 14;
  for (let i = 0; i < n; i++){ const sl = free[(4 + i) % free.length]; addExtra(spawnFor(sl), sl, 0.05 + i * 0.07, i % 3 === 0 ? 'absorb' : 'away'); }
}
/* version 2: small to big. The construction draws itself from the spiral eye outward;
   each new square receives a shape at its own scale. Then the parts that are not needed leave
   and four of them walk the lines to their places. */
function smallToBig(light){
  BASE.forEach(b => { b.style.transition = 'none'; b.style.opacity = '0'; });
  requestAnimationFrame(() => BASE.forEach(b => { b.style.transition = 'opacity .5s ease'; }));
  sats.forEach(s => { s.o = s.to = 0; s.route = []; s.hold = 0; });
  const order = SQ.map((q, i) => i).filter(i => SQ[i].w < 900);
  let at = 0.25; const born = [];
  order.forEach((i, n) => {
    const q = SQ[i], dur = Math.min(0.9, 0.16 + q.w / 700);
    later(at, () => trace(q, dur, () => { BASE[i].style.opacity = '1'; }));
    later(at + dur * 0.7, () => {
      const cx = q.x + q.w / 2, cy = q.y + q.h / 2;
      if (cx < 760 || cx > 1400 || cy < 30 || cy > 650) return;   // keep clear of her figure and the bottom bar
      const def = POOL[n % POOL.length], size = Math.min(95, q.w * 0.42), k = size / 60;
      const p = makePiece(def, k * (def === POOL[7] ? 2.6 : 1), n % 3 === 1, n % 4 === 3);
      p.x = cx; p.y = cy; p.o = 0; p.to = 1; p.s = 0.2; p.sTo = 1; p.route = []; extras.push(p); born.push(p); flash(q, 0.8);
    });
    at += dur * 0.75;
  });
  // the real four come in last, each walking the lines from a square corner to its spot
  later(at + 0.2, () => {
    born.forEach((p, i) => { p.hold = i * 0.06; p.route = i % 2 ? away(p, { x: p.x, y: p.y }) : absorb(p, { x: p.x, y: p.y }); });
    sats.forEach((s, i) => {
      const q = SQ[[4, 5, 6, 3][i]], st = { x: q.x + (i % 2 ? q.w : 0), y: q.y + (i > 1 ? q.h : 0) };
      s.x = st.x; s.y = st.y; s.vx = s.vy = 0; s.o = 0; s.to = 1; s.s = 0.4; s.sTo = 1; s.hold = 0.3 + i * 0.15;
      s.route = legs(st, { x: s.hx, y: s.hy }, i % 2 === 0, { home: true });
    });
  });
}
/* version 3: circle to grid. The parts are born from the totem and ride one circle around it;
   it slows, and one by one they break off onto the golden grid. Most leave; four stay. */
function circleToGrid(light){
  ringTo = 1;
  const n = light ? 8 : 12, free = SLOTS.slice().sort(() => Math.random() - 0.5);
  const all = sats.map(s => s).concat(Array.from({ length: n }, (_, i) => {
    const def = POOL[i % POOL.length], p = makePiece(def, (def === POOL[7] ? 1.2 : 0.42) * rnd(0.8, 1.2), i % 3 === 1, i % 4 === 2);
    extras.push(p); return p;
  }));
  all.forEach((p, i) => {
    const a = i / all.length * Math.PI * 2;
    p.x = CX + Math.cos(a) * 8; p.y = CY + Math.sin(a) * 8; p.vx = Math.cos(a) * 900; p.vy = Math.sin(a) * 900;
    p.o = 0; p.to = 1; p.s = p.sTo = 1; p.hold = 0.1 + i * 0.03;
    const sl = free[i % free.length], stay = i < 4, orbit = 1.6 + i * 0.13;
    p.route = [{ orbit, r: 230 }, Object.assign({ x: sl.x, y: sl.y }, { q: sl.q, wait: stay ? 0.4 : rnd(0.4, 0.9) })];
    if (stay){ const s = p; s.route = s.route.concat(legs(sl, { x: s.hx, y: s.hy }, i % 2 === 0, { home: true })); }
    else p.route = p.route.concat(i % 3 ? away(p, sl) : absorb(p, sl));
  });
  later(1.6 + all.length * 0.13, () => { ringTo = 0; });
}
/* version 4: in on the spiral. Her spiral is made of quarter circles, so this is the circular
   motion taken from her own construction: the line draws in from outside, the parts ride its arcs
   inward and stop where they belong; the extra ones run on into the eye and join the totem. */
const SPI = (() => {
  const el = $('spiral'), L = el.getTotalLength(), N = 1800, pts = [];
  for (let i = 0; i <= N; i++){ const q = el.getPointAtLength(L * i / N); pts.push([q.x, q.y + GY]); }
  // the parts enter where the spiral comes up from the lower right, so they never cross her figure or the bottom bar
  let from = 0; SATS.forEach(d => { const hx = 820 + d.c[0], hy = 155 + d.c[1]; let bi = 0, bd = 1e12; pts.forEach((q, i) => { const dd = (q[0] - hx) ** 2 + (q[1] - hy) ** 2; if (dd < bd){ bd = dd; bi = i; } }); from = Math.max(from, bi); });
  let enter = L * from / N;
  for (let i = from; i <= N; i++){ const [x, y] = pts[i]; if (x < 780 || y > 700 || y < -40) break; enter = L * i / N; }
  return { L, enter,
    at(u){ u = Math.max(0, Math.min(L, u)); const f = u / L * N, i = Math.min(N - 1, Math.floor(f)), r = f - i, a = pts[i], b = pts[i + 1]; return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]; },
    near(x, y){ let bi = 0, bd = 1e12; pts.forEach((q, i) => { const d = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (d < bd){ bd = d; bi = i; } }); return bi / N * L; } };
})();
const squareAt = (x, y) => SQ.filter(q => x >= q.x - 2 && x <= q.x + q.w + 2 && y >= q.y - 2 && y <= q.y + q.h + 2).sort((a, b) => a.w - b.w)[0];
function onSpiral(light){
  const sp = $('spiral'); sp.style.transition = 'none'; sp.style.strokeDashoffset = 'calc(var(--len) * -1px)';
  void sp.getBoundingClientRect(); sp.style.transition = 'stroke-dashoffset 2.8s cubic-bezier(.45,0,.15,1) .15s'; sp.style.strokeDashoffset = '0px';
  const start = SPI.enter;
  sats.forEach((s, i) => {
    s.u = start; s.uv = 0; [s.x, s.y] = SPI.at(start); s.o = 0; s.to = 1; s.s = s.sTo = 1; s.hold = 0.35 + (3 - i) * 0.0 + i * 0.22;
    s.route = [{ along: SPI.near(s.hx, s.hy) }, { x: s.hx, y: s.hy, home: true }];
  });
  const n = light ? 5 : 10;
  for (let i = 0; i < n; i++){
    const def = POOL[i % POOL.length], p = makePiece(def, (def === POOL[7] ? 1 : 0.4) * rnd(0.75, 1.15), i % 3 === 1, i % 4 === 2);
    p.u = start; p.uv = 0; [p.x, p.y] = SPI.at(start); p.o = 0; p.to = 1; p.hold = 0.15 + i * 0.16;
    if (i % 2){ p.route = [{ along: 0 }].concat(absorb(p, { x: 960, y: 399 })); }
    else { const u = rnd(SPI.enter * 0.25, SPI.enter * 0.8); p.route = [{ along: u, wait: rnd(0.2, 0.6), flashHere: true }, { leaveFromHere: true }]; }
    extras.push(p);
  }
}
/* a click sorts the parts again around where you clicked */
function reshuffle(x, y){
  clickT0 = performance.now();
  const near = SLOTS.slice().sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y));
  sats.forEach((s, i) => {
    const sl = near[i], from = s.route.length ? s.route[s.route.length - 1] : { x: s.x, y: s.y };
    s.route = legs({ x: s.x, y: s.y }, sl, i % 2 === 0, { q: sl.q, wait: 1.1 }).concat(legs(sl, { x: s.hx, y: s.hy }, i % 2 === 1, { home: true }));
    s.hold = i * 0.05;
  });
  for (let i = 0; i < 6; i++){ const sl = near[4 + i]; if (sl) addExtra({ x: CX, y: CY }, sl, 0.15 + i * 0.06, 'away'); }
}
function stepPiece(p, dt){
  if (p.hold > 0){ p.hold -= dt; return; }
  const t = p.route[0];
  if (!t){ p.vx *= 0.8; p.vy *= 0.8; return; }
  if (t.leaveFromHere){ p.route.shift(); p.route.unshift(...away(p, { x: p.x, y: p.y })); return; }
  if (t.along !== undefined){   // glide along her spiral on a spring measured in arc length
    if (!t.started){ t.started = true; if (p.u === undefined) p.u = SPI.near(p.x, p.y); p.uv = p.uv || 0; }
    p.uv += (-13 * (p.u - t.along) - 7.2 * p.uv) * dt; p.u += p.uv * dt;
    const [nx, ny] = SPI.at(p.u); p.vx = (nx - p.x) / Math.max(dt, 1e-4); p.vy = (ny - p.y) / Math.max(dt, 1e-4); p.x = nx; p.y = ny;
    if (Math.abs(p.u - t.along) < 1.5 && Math.abs(p.uv) < 6){
      p.route.shift(); p.u = undefined; p.vx = p.vy = 0;
      flash(squareAt(p.x, p.y));
      if (t.wait) p.hold = t.wait;
    }
    return;
  }
  if (t.orbit){   // ride the circle for a while, slowing down, then let go
    if (!t.started){ t.started = true; t.a = Math.atan2(p.y - CY, p.x - CX); t.w = 2.6; t.left = t.orbit; t.rr = Math.hypot(p.x - CX, p.y - CY); }
    t.left -= dt; t.w *= Math.exp(-dt * 0.9); t.a += t.w * dt; t.rr += (t.r - t.rr) * Math.min(1, dt * 5);
    const ox = CX + Math.cos(t.a) * t.rr, oy = CY + Math.sin(t.a) * t.rr;
    p.vx += (-SP.k * (p.x - ox) - SP.d * p.vx) * dt; p.vy += (-SP.k * (p.y - oy) - SP.d * p.vy) * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (t.left <= 0){ p.route.shift(); if (p.route[0]) p.route.splice(0, 1, ...legs({ x: p.x, y: p.y }, p.route[0], Math.random() < 0.5, p.route[0])); }
    return;
  }
  if (!t.started){ t.started = true; if (t.out){ p.to = 0; p.fade = 2.6; } if (t.absorb){ p.sTo = 0.35; } }
  const k = t.out ? SP.k * 0.35 : SP.k, d = t.out ? SP.d * 0.5 : SP.d;
  p.vx += (-k * (p.x - t.x) - d * p.vx) * dt; p.vy += (-k * (p.y - t.y) - d * p.vy) * dt;
  p.x += p.vx * dt; p.y += p.vy * dt;
  if (Math.hypot(p.x - t.x, p.y - t.y) < (t.out ? 40 : 1.2) && Math.hypot(p.vx, p.vy) < (t.out ? 9999 : 28)){
    p.route.shift();
    if (t.q) flash(t.q);
    if (t.wait) p.hold = t.wait;
    if (t.absorb){ parts.forEach(q => { q.v += q.sign * 70; }); }
    if (t.done){ p.done = true; p.to = 0; p.o = 0; }
    if (t.home){ p.x = t.x; p.y = t.y; p.vx = p.vy = 0; }
  }
}
let clickT0 = null, hintGone = false;
function envelope(now){
  if (clickT0 === null) return 0;
  const t = (now - clickT0) / 1000;
  if (t <= 1.1) return 1;
  const u = (t - 1.1) / 1.4;
  return u >= 1 ? 0 : 1 - smooth(u);
}
hero.addEventListener('click', e => {
  if (docked || flying || introT === null) return;
  const r = hero.getBoundingClientRect();
  reshuffle((e.clientX - r.left - offX) / S, (e.clientY - r.top - offY) / S);
  hintGone = true;
});

/* totem: three parts on springs (they arrive, open on a click, and close again) */
const parts = [0, 1, 2].map(i => ({ el: $('pt' + i), x: 0, vx: 0, y: 0, v: 0, o: 0, sign: i - 1 }));
const totem = $('totem');
let introT = null, gather = 0, introRun = 0;
const LINE_T = reduced ? 0 : 0.85;   // the lines finish before the logo starts to fall
function startIntro(){
  introT = performance.now();
  // the big logo arrives in parts: on a wide screen one falls from the top, one comes in from the right, one from the left;
  // on a phone all three drop in from the top
  // the three parts of the big logo fall from the top, straight down, one after another, into their places;
  // only when they have landed do the lines, the spiral and the shapes begin
  parts.forEach(p => { p.x = 0; p.y = -760; p.v = p.vx = 0; p.o = 0; p.fall = true; });
  root.classList.remove('built'); root.classList.remove('lined'); void root.offsetWidth;
  if (reduced) parts.forEach(p => { p.y = 0; p.o = 1; p.fall = false; });
  const id = ++introRun;
  requestAnimationFrame(() => root.classList.add('lined'));     // 1. the dashed construction lines, fast
  setTimeout(() => { if (id !== introRun) return; root.classList.add('built'); assemble(false); }, reduced ? 0 : 1500 + LINE_T * 1000);
}
const setA = (el, k, v) => { const c = el.__c || (el.__c = {}); if (c[k] !== v){ c[k] = v; el.setAttribute(k, v); } };
function draw(p, dt){
  p.o += (p.to - p.o) * Math.min(1, dt * p.fade); p.s += (p.sTo - p.s) * Math.min(1, dt * 5);
  const x = p.x + (CX - p.x) * gather, y = p.y + (CY - p.y) * gather, sc = p.s * (1 - gather * 0.85);
  setA(p.g, 'transform', 'translate(' + x.toFixed(2) + ',' + y.toFixed(2) + ') scale(' + sc.toFixed(3) + ')');
  const face = FACE_ON ? clamp01((Math.hypot(x - 862, y - 158) - 60) / 50) : 1;   // never over her face on a phone
  setA(p.g, 'opacity', (p.o * (1 - gather) * face).toFixed(2));
}
let last = performance.now();
function frame(now){
  const dt = Math.min(0.033, (now - last) / 1000); last = now;
  if (introT !== null){
    const env = envelope(now), tIn = (now - introT) / 1000;
    for (let rem = dt; rem > 1e-6; rem -= 1 / 180){
      const h = Math.min(rem, 1 / 180);
      sats.forEach(s => stepPiece(s, h)); extras.forEach(p => stepPiece(p, h));
    }
    parts.forEach((p, i) => {
      const live = tIn > LINE_T + 0.15 + (2 - i) * 0.3;   // 2. then the logo falls   // bottom part first, so each one lands on the one below
      const target = live ? p.sign * CONFIG.parts.gap * env : p.y;
      if (live && p.fall){ p.v += 3400 * dt; p.y += p.v * dt;   // a straight fall with one small bounce
        if (p.y >= target){ p.y = target; if (p.v > 380) p.v = -p.v * 0.2; else { p.v = 0; p.fall = false; } } }
      else if (live){ const a = -CONFIG.parts.k * (p.y - target) - CONFIG.parts.d * p.v; p.v += a * dt; p.y += p.v * dt;
        const ax = -CONFIG.parts.k * p.x - CONFIG.parts.d * p.vx; p.vx += ax * dt; p.x += p.vx * dt; }
      p.o = Math.min(1, p.o + (live ? dt * 5 : 0));
      setA(p.el, 'transform', 'translate(' + p.x.toFixed(2) + ',' + p.y.toFixed(2) + ')'); setA(p.el, 'opacity', p.o.toFixed(3));
    });
    setA(totem, 'transform', 'translate(' + CONFIG.totem.x + ',' + CONFIG.totem.y + ')');
    sats.forEach(s => draw(s, dt));
    extras = extras.filter(p => { if (p.done && p.o < 0.01){ p.g.remove(); return false; } draw(p, dt); return true; });
    SQ.forEach(q => {
      q.f *= Math.exp(-dt * 1.8); setA(q.el, 'opacity', (q.f * 0.7 * (1 - gather)).toFixed(3));
      if (q.tdur){ q.tt += dt; const u = smooth(Math.min(1, q.tt / q.tdur)); setA(q.tr, 'stroke-dashoffset', (q.per * (1 - u)).toFixed(1)); if (u >= 1){ q.tdur = 0; q.tcb && q.tcb(); } }
      else q.tf *= Math.exp(-dt * 1.6);
      setA(q.tr, 'opacity', (q.tf * 0.75 * (1 - gather)).toFixed(3));
    });
    ringO += (ringTo - ringO) * Math.min(1, dt * 3); setA(ring, 'opacity', (ringO * 0.6).toFixed(3));
    setA(ring, 'stroke-dashoffset', ((now / 1000 * 14) % 8).toFixed(2));
  } else {
    setA(totem, 'transform', 'translate(' + CONFIG.totem.x + ',' + CONFIG.totem.y + ')');
    parts.forEach(p => setA(p.el, 'opacity', 0)); sats.forEach(s => setA(s.g, 'opacity', 0));
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- version picker (only for choosing; removed once one is chosen) ---------- */
{
  const vp = $('vpick') || document.createElement('div');
  const mark = () => vp.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === VARIANT));
  vp.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || flying) return;
    if (+b.dataset.v) VARIANT = +b.dataset.v;
    history.replaceState(null, '', '#v' + VARIANT); mark();
    if (docked || scrollY > 5){ window.scrollTo(0, 0); }
    const sp = $('spiral'); sp.style.transition = 'none'; sp.style.strokeDashoffset = 'var(--len)'; void sp.getBoundingClientRect();
    sp.style.transition = ''; sp.style.strokeDashoffset = '';
    parts.forEach(p => { p.o = 0; }); clickT0 = null; startIntro();
  });
  mark();
}
/* ---------- dock: the parts gather into the totem, the totem flies into the logo ---------- */
const C = CONFIG.dock, logo = $('logo');
let docked = false, flying = false, gatherAnim = 0;
function animGather(to, ms){
  const from = gather, t0 = performance.now(), id = ++gatherAnim;
  (function g(now){ if (id !== gatherAnim) return; const u = clamp01((now - t0) / ms); gather = from + (to - from) * smooth(u); if (u < 1) requestAnimationFrame(g); })(t0);
}
function rectOf(el){ const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; }
function makeFlyer(){
  const f = document.createElementNS(NS, 'svg');
  f.setAttribute('class', 'fly'); f.setAttribute('viewBox', '0 0 62.3538 196.048'); f.setAttribute('width', 62.3538); f.setAttribute('height', 196.048);
  f.innerHTML = totem.innerHTML; f.querySelectorAll('.part').forEach(p => { p.removeAttribute('transform'); p.setAttribute('opacity', 1); });
  document.body.appendChild(f); return f;
}
const tf = r => 'translate(' + r.x + 'px,' + r.y + 'px) scale(' + (r.w / 62.3538) + ')';
function flight(from, to, midAt, ks, kt, done){
  const f = makeFlyer();
  const mid = { x: from.x + (to.x - from.x) * kt, y: from.y + (to.y - from.y) * kt, w: from.w + (to.w - from.w) * ks };
  const a = f.animate([{ transform: tf(from), offset: 0 }, { transform: tf(mid), offset: midAt }, { transform: tf(to), offset: 1 }],
    { duration: reduced ? 1 : C.flight * 1000, easing: C.ease, fill: 'forwards' });
  a.onfinish = () => { done(); f.remove(); flying = false; checkDock(); };
}
function dock(){
  // phones: the small logo simply appears in the top bar, no flight, no turn
  if (root.classList.contains('portrait')){ docked = true; root.classList.add('docked', 'logo-in'); return; }
  flying = true; docked = true; root.classList.add('docked');
  setTimeout(() => {
    animGather(1, C.gather * 1000);
    setTimeout(() => {
      const from = rectOf(totem), to = rectOf(logo);
      totem.style.visibility = 'hidden';
      flight(from, to, 0.6, 0.2, 0.8, () => { root.classList.add('logo-in'); logo.classList.remove('absorb'); void logo.offsetWidth; logo.classList.add('absorb'); });
    }, C.gather * 600);
  }, C.spinUp * 1000);
}
function undock(){
  if (root.classList.contains('portrait')){ docked = false; root.classList.remove('docked', 'logo-in'); return; }
  // back at the top: no throw from the small logo; the opening plays again from the start (lines, then the logo falls in parts)
  docked = false; root.classList.remove('docked', 'logo-in');
  totem.style.visibility = '';
  gatherAnim++; gather = 0; clickT0 = null;
  startIntro();
}
function checkDock(){
  const y = scrollY;
  if (!docked && !flying && y > C.downAt && introT !== null) dock();
  else if (docked && !flying && y < C.upAt) undock();
}
addEventListener('scroll', checkDock, { passive: true });

/* ---------- cursor: inertia + resting label ---------- */
if (fine && !reduced){
  const cur = document.createElement('div'); cur.className = 'cursor';
  cur.innerHTML = '<svg viewBox="0 0 20.7846 24.46"><path fill="#9FDCD5" d="M8.21348 0.64549C9.53854 -0.215162 11.2461 -0.215162 12.5711 0.64549L18.9634 4.79741C20.0992 5.53515 20.7846 6.79754 20.7846 8.15192V16.3087C20.7846 17.6631 20.0992 18.9255 18.9634 19.6632L12.5711 23.8151C11.2461 24.6758 9.53854 24.6758 8.21348 23.8151L1.82118 19.6632C0.685358 18.9255 0 17.6631 0 16.3087V8.15192C0 6.79754 0.685358 5.53515 1.82118 4.79741L8.21348 0.64549Z"/></svg><span class="cursor-text"></span>';
  cur.querySelector('.cursor-text').textContent = CONFIG.cursor.label;
  document.body.appendChild(cur);
  let tx = 0, ty = 0, cx = 0, cy = 0, known = false, restT = 0, lastC = performance.now();
  const nav = document.querySelector('.nav');
  addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!known){ known = true; cx = tx; cy = ty; cur.classList.add('is-in'); }
    cur.classList.remove('is-resting'); clearTimeout(restT);
    restT = setTimeout(() => cur.classList.toggle('is-resting', !docked && !hintGone && revealed && ty < hero.getBoundingClientRect().bottom), CONFIG.cursor.restMs);
    const a = nav.getBoundingClientRect(), d = Math.hypot(Math.max(a.left - tx, 0, tx - a.right), Math.max(a.top - ty, 0, ty - a.bottom));
    cur.classList.toggle('is-near', d < 130);
  });
  document.addEventListener('mouseleave', () => { cur.classList.remove('is-in'); known = false; });
  (function move(now){
    const dt = Math.min(0.05, (now - lastC) / 1000); lastC = now;
    const k = 1 - Math.exp(-CONFIG.cursor.inertia * dt);
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
    requestAnimationFrame(move);
  })(performance.now());
}

/* ---------- smooth scroll ---------- */

/* =====================================================================
   THE REST OF THE SITE. Same motion vocabulary as the Gravity study,
   every circle replaced by one of her shapes.
   ===================================================================== */
const SH = {   // her shapes, exact Figma paths; c = centre, w/h = size in path units
  hex:   { d: ['M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z'], c: [31.18, 36.7], w: 62.35, h: 73.4 },
  hexv:  { d: ['M60.4427 69.6909C60.9209 70.9957 61.1761 72.3904 61.1761 73.8188V101.563C61.1761 105.551 59.1952 109.278 55.89 111.509L37.8909 123.659C33.834 126.397 28.5202 126.397 24.4632 123.659L6.46417 111.509C3.15899 109.278 1.17804 105.551 1.17804 101.563V73.8188C1.17804 72.3904 1.43328 70.9957 1.91144 69.6909C2.76817 72.0287 4.34292 74.0774 6.46417 75.5093L24.4632 87.6587C28.5202 90.3972 33.834 90.3972 37.8909 87.6587L55.89 75.5093C58.0112 74.0774 59.5859 72.0287 60.4427 69.6909Z'], c: [31.18, 98], w: 60, h: 56.7 },
  arch:  { d: ['M6.43453 191.725C3.15619 189.51 1.17706 185.72 1.17706 181.654L1.17706 160.166C1.17706 156.1 3.15619 152.31 6.43453 150.095L24.8878 137.629C28.7127 135.045 33.6415 135.045 37.4663 137.629L55.9196 150.095C59.1979 152.31 61.1771 156.1 61.1771 160.166V181.654C61.1771 185.72 59.1979 189.51 55.9196 191.725L50.2901 195.529C48.2977 196.875 45.6104 195.448 45.6104 193.043L45.6104 167.663C45.6104 165.661 44.6499 163.791 43.0508 162.676L34.3907 156.636C32.4465 155.281 29.9077 155.281 27.9634 156.636L19.3034 162.676C17.7042 163.791 16.7437 165.661 16.7437 167.663L16.7437 193.043C16.7437 195.448 14.0564 196.875 12.064 195.529L6.43453 191.725Z'], c: [31.18, 165.6], w: 60, h: 61 },
  vnotch:{ d: ['M214.241 0C214.734 1.19311 214.999 2.48622 214.999 3.81445V20.1855C214.999 23.5085 213.348 26.6145 210.594 28.4736L200.594 35.2236C197.213 37.5055 192.785 37.5056 189.404 35.2236L179.405 28.4736C176.651 26.6145 175 23.5085 175 20.1855V3.81445C175 2.48639 175.263 1.19298 175.756 0C176.496 1.792 177.752 3.3575 179.405 4.47363L189.404 11.2236C192.785 13.5056 197.213 13.5055 200.594 11.2236L210.594 4.47363C212.247 3.3576 213.502 1.79176 214.241 0Z'], c: [195, 18.6], w: 40, h: 37.2 },
  archs: { d: ['M411.556 169.918C408.715 167.985 407 164.676 407 161.126V142.367C407 138.818 408.715 135.509 411.556 133.575L427.549 122.692C430.864 120.436 435.136 120.436 438.451 122.692L454.444 133.575C457.285 135.509 459 138.818 459 142.367V161.126C459 164.676 457.285 167.985 454.444 169.918L447.072 174.936C446.408 175.388 445.509 174.913 445.509 174.11L445.509 148.912C445.509 147.164 444.676 145.532 443.291 144.558L435.785 139.286C434.1 138.103 431.9 138.103 430.215 139.286L422.709 144.558C421.324 145.532 420.491 147.164 420.491 148.912V174.11C420.491 174.913 419.592 175.388 418.928 174.936L411.556 169.918Z'], c: [433, 148], w: 52, h: 55 },
  chev:  { d: ['M340.467 63.6191C339.871 63.8656 339.224 64 338.56 64H330.375C328.713 63.9999 327.161 63.174 326.231 61.7969L322.856 56.7979C321.715 55.1074 321.715 52.8926 322.856 51.2021L326.231 46.2031C327.161 44.826 328.713 44.0001 330.375 44H338.56C339.224 44 339.871 44.1335 340.467 44.3799C339.572 44.7498 338.789 45.3766 338.231 46.2031L334.856 51.2021C333.715 52.8926 333.715 55.1074 334.856 56.7979L338.231 61.7969C338.789 62.6233 339.572 63.2492 340.467 63.6191Z'], c: [331.1, 54], w: 18.8, h: 20 },
  chevs: { d: ['M0.380859 218.674C0.134405 218.077 2.62354e-05 217.431 0 216.767L7.15603e-07 208.581C6.66169e-05 206.92 0.826017 205.367 2.20313 204.438L7.20215 201.063C8.89256 199.922 11.1074 199.922 12.7979 201.063L17.7969 204.438C19.174 205.367 19.9999 206.92 20 208.581V216.767C20 217.431 19.8665 218.077 19.6201 218.674C19.2502 217.778 18.6234 216.996 17.7969 216.438L12.7979 213.063C11.1074 211.922 8.89256 211.922 7.20215 213.063L2.20312 216.438C1.37667 216.995 0.750754 217.778 0.380859 218.674Z', 'M0.380859 200.467C0.134405 199.87 2.62354e-05 199.224 0 198.56L7.15603e-07 190.374C6.66169e-05 188.713 0.826017 187.16 2.20313 186.231L7.20215 182.856C8.89256 181.715 11.1074 181.715 12.7979 182.856L17.7969 186.231C19.174 187.16 19.9999 188.713 20 190.374V198.56C20 199.224 19.8665 199.87 19.6201 200.467C19.2502 199.571 18.6234 198.789 17.7969 198.231L12.7979 194.856C11.1074 193.715 8.89256 193.715 7.20215 194.856L2.20312 198.231C1.37667 198.789 0.750754 199.572 0.380859 200.467Z'], c: [10, 200.2], w: 20, h: 37 }
};
function shapeSvg(name, cls){
  const s = SH[name], x = s.c[0] - s.w / 2, y = s.c[1] - s.h / 2;
  return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="' + x.toFixed(2) + ' ' + y.toFixed(2) + ' ' + s.w + ' ' + s.h + '" aria-hidden="true">' + s.d.map(d => '<path d="' + d + '"/>').join('') + '</svg>';
}
/* rhombus (diamond) helpers for sketch 3 */
// her hexagon at half-width r (exact Figma path, her rounded corners); hexD is defined below and hoisted
const diaD = (cx, cy, r) => hexD(cx, cy, r / 31.18);
// a point on her hexagon outline (half-width r) in direction a: flat sides are vertical, so side normals sit at 0, 60, 120 degrees
const diaPt = (a, r) => { let d = ((a * 180 / Math.PI) % 60 + 60) % 60; if (d > 30) d -= 60; const k = r / Math.cos(d * Math.PI / 180); return [Math.cos(a) * k, Math.sin(a) * k]; };
/* her hexagon as a CSS clip path at any size: transform the absolute path */
const HEXTOK = 'M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z'.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g);
function hexD(cx, cy, k){
  let out = '', cmd = '', i = 0, axis = 0;
  for (const t of HEXTOK){
    if (/[A-Za-z]/.test(t)){ cmd = t; out += t; axis = 0; continue; }
    const v = parseFloat(t);
    if (cmd === 'V'){ out += ' ' + (cy + (v - 36.7) * k).toFixed(2); continue; }
    if (cmd === 'H'){ out += ' ' + (cx + (v - 31.18) * k).toFixed(2); continue; }
    out += ' ' + (axis % 2 === 0 ? cx + (v - 31.18) * k : cy + (v - 36.7) * k).toFixed(2); axis++;
  }
  return out;
}
const vis01 = (el, a) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * a && r.bottom > 0; };
const BOLD = { raw: 0, rad: 9999, col: 0, top: 9999, bottom: 9999, cnVis: 0, cnOut: 0 };

/* ---------- generic reveals ---------- */
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.fade, .ms-row').forEach(el => io.observe(el));
  // headline words rise out of masks
  const mask = (el, step) => {
    let n = 0;
    const walk = node => [...node.childNodes].forEach(k => {
      if (k.nodeType === 3){
        const f = document.createDocumentFragment();
        k.nodeValue.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)){ f.appendChild(document.createTextNode(' ')); return; }
          const m = document.createElement('span'), u = document.createElement('span'); m.className = 'wmask'; u.className = 'wup'; u.textContent = w;
          u.style.transitionDelay = (n++ * step).toFixed(3) + 's'; m.appendChild(u); f.appendChild(m);
        });
        node.replaceChild(f, k);
      } else if (k.nodeType === 1) walk(k);
    });
    walk(el); io.observe(el);
  };
  mask($('mfHead'), 0.07); mask($('invH'), 0.06);
}

/* ---------- chrome reads the ground under it ---------- */
{
  let last = '';
  const run = () => {
    const lr = $('logo').getBoundingClientRect(), x = lr.left + lr.width / 2, y = lr.top + lr.height / 2;
    const hit = document.elementsFromPoint(x, y).find(el => !el.closest('.chrome,.cursor,.fly,.cn,.cn-totem'));
    const sec = hit && hit.closest('[data-tone]'); let tone = sec ? sec.dataset.tone : 'dark';
    // the ground actually under the logo wins: on her aqua (the banner hexagon, the green ground) the logo turns brown
    for (let el = hit; el && el !== document.body; el = el.parentElement){ const c = getComputedStyle(el).backgroundColor, m = c.match(/\d+/g);
      if (m && (m.length < 4 || +m[3] !== 0) && c !== 'rgba(0, 0, 0, 0)'){ const [r, g, b] = m.map(Number); if (g > 190 && b > 180 && r < 200) tone = 'aqua'; break; } }
    if (tone !== last){ root.classList.remove('tone-' + last); root.classList.add('tone-' + tone); last = tone; }
    root.classList.toggle('past-hero', scrollY > innerHeight * 0.6);
  };
  addEventListener('scroll', run, { passive: true }); addEventListener('resize', run); setTimeout(run, 50);
}

/* ---------- manifesto: curved edge bounces flat as it enters; outline totem turns ---------- */
{
  const path = $('bcurvePath'), el = $('bcurve'), keys = [[0, -140], [0.55, 0], [0.72, 22], [0.88, -12], [1, 0]], DUR = 1000;
  let v = -140, prog = 0, t0 = 0, playing = false, dirIn = false;
  const at = p => { for (let i = 1; i < keys.length; i++){ if (p <= keys[i][0]){ const a = keys[i - 1], b = keys[i]; return a[1] + (b[1] - a[1]) * (p - a[0]) / (b[0] - a[0]); } } return 0; };
  const render = () => path.setAttribute('d', 'M0,0 Q500,' + v.toFixed(1) + ' 1000,0 L1000,160 L0,160 Z');
  const tick = now => { const d = (now - t0) / DUR; t0 = now; prog = clamp01(prog + (dirIn ? d : -d)); v = at(prog); render();
    if ((dirIn && prog < 1) || (!dirIn && prog > 0)) requestAnimationFrame(tick); else playing = false; };
  const check = () => { const inside = el.getBoundingClientRect().top < innerHeight * 0.85;
    if (inside !== dirIn){ dirIn = inside; if (!playing){ playing = true; t0 = performance.now(); requestAnimationFrame(tick); } } };
  addEventListener('scroll', check, { passive: true }); check(); render();
  const bg = $('mfBg'), man = $('manifesto');
  const turn = () => { const r = man.getBoundingClientRect(); bg.style.setProperty('--turn', (10 + (innerHeight - r.top) * 0.045).toFixed(2) + 'deg'); };
  addEventListener('scroll', turn, { passive: true }); turn();
}

/* ---------- sketch 3: banner letters move in, works play inside the rhombus ---------- */
const BW = (() => {
  const sec = $('boldSection'), host = document.createElement('div'); host.className = 'bw'; sec.appendChild(host);
  const FILL = ['#9fdcd5', '#3a2a22', '#f3efe8', '#2b1f19', '#393635'], SHP = ['hex', 'arch', 'hexv', 'vnotch', 'archs', 'chevs'];
  const cards = Array.from({ length: 0 }, (_, i) => {
    const el = document.createElement('div'), light = i % 5 === 0 || i % 5 === 2;
    el.className = 'bw-card' + (light ? ' light' : ''); el.style.background = FILL[i % 5];
    el.innerHTML = shapeSvg(SHP[i % 6]) + '<span class="bw-n"></span><b>Project title</b><span class="bw-c">Category</span>';
    el.querySelector('.bw-n').textContent = String(i + 1).padStart(2, '0') + ' / 08';
    host.appendChild(el); return el; });
  let vis = 0, cur = -1, last = 0;
  (function tick(now){
    if (cards.length && vis > 0.02 && now - last > 900){ last = now; const prev = cards[cur]; cur = (cur + 1) % cards.length;
      if (prev){ prev.classList.remove('on'); prev.classList.add('off'); setTimeout(() => prev.classList.remove('off'), 800); }
      cards[cur].classList.add('on'); }
    requestAnimationFrame(tick);
  })(0);
  // every letter of the banner rises in, one after another
  sec.querySelectorAll('.ty-row').forEach((row, r) => {
    if (row.classList.contains('small')){   // the supporting lines rise line by line
      const ls = row.innerHTML.split(/<br\s*\/?>/i); row.textContent = '';
      ls.forEach((l, i) => { const s = document.createElement('span'); s.className = 'tl'; s.style.display = 'block'; s.textContent = l.trim(); s.style.transitionDelay = (r * 0.18 + 0.3 + i * 0.16).toFixed(3) + 's'; row.appendChild(s); });
      return;
    }
    const host2 = row.querySelector('.serif') || row, txt = host2.textContent; host2.textContent = '';
    (host2 !== row ? txt.split(/(\s+)/).filter(Boolean) : [...txt]).forEach((ch, i) => { const s = document.createElement('span'); s.className = 'tl'; s.textContent = /^\s+$/.test(ch) ? '\u00a0' : ch; s.style.transitionDelay = (r * 0.18 + i * 0.035).toFixed(3) + 's'; host2.appendChild(s); });
  });
  const io = new IntersectionObserver(es => es.forEach(e => sec.classList.toggle('letters-in', e.isIntersecting)), { threshold: 0.35 });
  io.observe(sec);
  return { set(v){ vis = v; host.style.opacity = v.toFixed(3); } };
})();

/* ---------- banner: her hexagon closes like an iris, swells, flashes and bursts ---------- */
{
  const L = $('boldLines');
  L.setAttribute('viewBox', '30 1262 1300 812');
  SQUARES.forEach(q => { const [a, b, c, d] = q; mk('path', { d: dashSide(a, b, c, b) + dashSide(c, b, c, d) + dashSide(c, d, a, d) + dashSide(a, d, a, b) }, L); });
  mk('path', { d: $('spiral').getAttribute('d') }, L);
  const wrapEl = $('boldScroll'), sec = $('boldSection');
  const noBall = innerWidth <= 640 || matchMedia('(pointer: coarse)').matches;
  const M0 = 0.05, M1 = 0.72, COL = 0.32;   // 12-01 19:45: one scroll: shrink + colour together
  // the small rectangle is the same size as the hub the works turn around
  let HW = 190, HH = 238;
  const hubSize = () => { HW = Math.round(Math.max(130, Math.min(200, innerWidth * 0.14, innerHeight * 0.24))); HH = Math.round(HW * 73.4 / 62.354);
    root.style.setProperty('--hub-w', HW + 'px'); root.style.setProperty('--hub-h', HH + 'px'); };
  hubSize(); addEventListener('resize', hubSize);
  const turn = document.createElement('div'); turn.className = 'bold-turn'; turn.innerHTML = 'drag<br>to turn'; sec.appendChild(turn);
  const mixC = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';
  const CHOC = [58, 42, 34], AQUA = [159, 220, 213], OFFW = [243, 239, 232], DEEP = [43, 31, 25], back = wrapEl.querySelector('.bold-back');
  const rows = [...sec.querySelectorAll('.ty-row')], mid0 = (rows.length - 1) / 2; let offs = [];
  const measure = () => {
    const prev = rows.map(r => r.style.transform); rows.forEach(r => { r.style.transform = 'none'; });
    const rs = rows.map(r => r.getBoundingClientRect());
    const top = Math.min(...rs.map(r => r.top)), bot = Math.max(...rs.map(r => r.bottom));
    offs = rs.map(r => (r.top + r.bottom) / 2 - (top + bot) / 2); rows.forEach((r, i) => { r.style.transform = prev[i]; });
  };
  measure(); addEventListener('resize', measure); if (document.fonts) document.fonts.ready.then(measure);
  const CH = [58, 42, 34], OFF = [43, 31, 25];   // bursts into the dark Works section that follows
  function update(){
    const r = wrapEl.getBoundingClientRect(), vh = innerHeight, reserve = r.height - vh;
    const raw = reserve > 0 ? clamp01(-r.top / reserve) : (r.top <= 0 ? 1 : 0);
    const p = clamp01((raw - M0) / (M1 - M0));
    const W = sec.clientWidth, H = sec.clientHeight;
    const k = 1 - Math.pow(1 - p, 2.2), maxR = Math.hypot(W, H) / 2 * 1.08, hr = maxR + (HW / 2 - maxR) * k, rw = hr * 2, rh = hr * 2;
    const col = clamp01((raw - COL) / (1 - COL)), c2 = col * col * (3 - 2 * col);
    sec.style.clipPath = sec.style.webkitClipPath = p <= 0 ? 'none' : 'path("' + diaD(W / 2, H / 2, Math.max(0.001, hr)) + '")';   // her hexagon, closing in
    // once small: the rectangle turns aqua, the room around it goes dark, and "drag to turn" appears inside
    const cA = clamp01((col - 0.45) / 0.4), cB = clamp01(col / 0.45); sec.style.backgroundColor = col > 0 ? mixC(CHOC, AQUA, cA * cA * (3 - 2 * cA)) : '';
    back.style.backgroundColor = col > 0 ? mixC(AQUA, DEEP, cB * cB * (3 - 2 * cB)) : '';
    L.style.opacity = 0;
    turn.style.opacity = clamp01((col - 0.45) / 0.35).toFixed(3);
    const rad = Math.min(rw, rh) / 2;
    const g = clamp01((p - 0.15) / 0.85), e = g * g * g, s = 1 + e * 11, fade = 1 - clamp01((p - 0.94) / 0.06);
    rows.forEach((row, i) => {
      const d = mid0 ? (i - mid0) / mid0 : 0;
      row.style.transform = 'translateY(' + (offs[i] * (s - 1)).toFixed(1) + 'px) scale(' + s.toFixed(3) + ') rotateX(' + (d * 24 * e).toFixed(2) + 'deg)';
      row.style.opacity = fade; row.style.filter = e * 10 > 0.05 ? 'blur(' + (e * 10).toFixed(2) + 'px)' : 'none';
    });
    BOLD.raw = raw; BOLD.rad = rad; BOLD.col = col; BOLD.top = r.top; BOLD.bottom = r.bottom;
    $('boldHint').style.opacity = 0;
    const wr = $('work').getBoundingClientRect(), ein = clamp01((vh * 0.75 - wr.top) / (vh * 0.5)), aus = wr.bottom < vh * 0.8 ? clamp01(wr.bottom / (vh * 0.8)) : 1;
    BOLD.cnVis = wr.top > vh ? 0 : ein * aus;
    BOLD.cnOut = clamp01((vh * 0.92 - $('svc').getBoundingClientRect().top) / (vh * 0.5));
    $('cn').style.opacity = BOLD.cnVis.toFixed(3); $('cnTotem').style.opacity = BOLD.cnVis.toFixed(3);
  }
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); setTimeout(update, 0);
}

/* ---------- what I make: constellation, the totem at its centre opens into orbits ---------- */
const SERVICES = [
  ['Art Direction', 'Creative Concepts · Visual Direction · Visual Storytelling', 'hex'],
  ['Branding & Identity', 'Brand Positioning · Visual Identity · Brand Guidelines', 'vnotch'],
  ['Visual Art & Design', 'Digital Art · AI Imagery · Digital Characters', 'arch'],
  ['AI Film & Video', 'Commercials · Brand Films · Product Videos', 'hexv'],
  ['Advertising & E-commerce', 'Marketing Design · Campaign Creative · E-commerce Creative', 'archs'],
  ['Motion Design', 'Animation · Motion Graphics · Micro-interactions', 'chevs'],
  ['Digital Design', 'Web Design · Landing Pages · Interactive Experiences', 'chev'],
  ['Product Design UX/UI', 'SaaS & Complex Systems · App Design · Design Systems', 'hex']
];
$('svcGrid').innerHTML = SERVICES.map((s, i) => '<article class="svc-item fade" style="transition-delay:' + (i % 4 * 0.08) + 's">' + shapeSvg(s[2]) + '<h3></h3><p></p></article>').join('');
[...$('svcGrid').children].forEach((el, i) => { { // every title on two lines, so all the boxes line up
    const BR = { 'Art Direction': ['Art', 'Direction'], 'AI Film & Video': ['AI Film', '& Video'], 'Visual Art & Design': ['Visual Art', '& Design'], 'Branding & Identity': ['Branding', '& Identity'],
      'Creative Advertising': ['Creative', 'Advertising'], 'Motion Design': ['Motion', 'Design'], 'Advertising & E-commerce': ['Advertising', '& E-commerce'], 'Product Design UX/UI': ['Product Design', 'UX/UI'], 'Digital Design': ['Digital', 'Design'] };
    const h = el.querySelector('h3'), two = BR[SERVICES[i][0]] || [SERVICES[i][0], '\u00a0'];
    two.forEach(t => { const l = document.createElement('span'); l.className = 'svc-h'; l.textContent = t; h.appendChild(l); }); } const pp = el.querySelector('p'); SERVICES[i][1].split(' · ').forEach(t => { const l = document.createElement('span'); l.className = 'svc-l'; l.textContent = t; pp.appendChild(l); }); });
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.svc-item').forEach(el => io.observe(el));
}
{
  const svg = $('cnSvg');
  const rings = [96, 150, 212, 284, 368, 466, 580];   // perspective: tight near the centre, wider towards the edge
  const ringTempo = [8.96, 5.973, 4.087, 3.281, 2.741, 2.427, 2.157]; const TEXT_R = 284;
  const ringEls = rings.map(r => mk('path', { class: 'cn-ring' + (r === 284 ? ' is-text' : ''), d: diaD(0, 0, r) }, svg));
  const plexus = mk('g', { class: 'cn-plexus' }, svg), textG = mk('g', {}, svg);
  mk('path', { id: 'cnPath', d: diaD(0, 0, TEXT_R), fill: 'none' }, textG);
  const t = mk('text', { class: 'cn-text' }, textG), tp = mk('textPath', { href: '#cnPath' }, t);
  const UNIT = SERVICES.map(s => s[0]).join('  ·  ') + '  ·  ';
  tp.textContent = UNIT.repeat(4);
  // the words fill the whole loop: a whole number of repeats fits the loop exactly, so there is no seam and no gap
  let TU = 0;
  const fitText = () => { try { const len = $('cnPath').getTotalLength(); tp.textContent = UNIT; t.removeAttribute('textLength'); const uw = tp.getComputedTextLength(); if (!uw) return;
      const n = Math.max(1, Math.round(len / uw)), reps = n * 2 + 2; tp.textContent = UNIT.repeat(reps); TU = len / n;
      t.setAttribute('textLength', (TU * reps).toFixed(1)); t.setAttribute('lengthAdjust', 'spacing'); } catch (_){ TU = 0; } };
  if (document.fonts) document.fonts.ready.then(() => { TU = 0; });
  // [radius, seconds per lap, size, style, shape, moon]  one service per part
  const tracks = [[123, 13.5, 6, 'orb', 'hex'], [96, 12, 25, 'accent', 'hexv'], [150, 21.6, 20, '', 'arch', 18], [212, 24, 18, 'accent', 'vnotch'],
                  [368, 27, 26, 'hollow', 'hex'], [417, 36, 19, 'hollow', 'archs'], [466, 54, 25, '', 'chevs', 14.4], [580, 72, 26, 'hollow', 'hexv', 43.2]];
  const tr = tracks.map((d, i) => {
    const g = mk('g', {}, svg), item = { r: d[0], dur: d[1], g, a0: i * 2.1, s: i, tempo: [6.812, 7.515, 4.927, 3.844, 3.057, 2.623, 2.235, 2][i] };
    const sh = SH[d[4]], k = (d[2] * 2) / Math.max(sh.w, sh.h);
    const node = mk('g', { class: 'cn-node' + (d[3] ? ' is-' + d[3] : '') }, g);
    const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-sh.c[0]) + ',' + (-sh.c[1]) + ')' }, node);
    sh.d.forEach(p => mk('path', { class: d[3] === 'orb' ? 'cn-orb' : 'f', d: p }, inner));
    item.node = node; item.spin = (i % 2 ? -1 : 1) * (20 + i * 6);
    if (d[5]){ const mg = mk('g', {}, g), ms = SH.chev, mk2 = 7 / ms.h; mk('path', { class: 'cn-orb', d: ms.d[0], transform: 'scale(' + mk2 + ') translate(' + (-ms.c[0]) + ',' + (-ms.c[1]) + ')' }, mg); item.moon = mg; item.moonDur = d[5]; }
    return item;
  });
  const WEITE = 320, STRONG = 0.5, lines = [];
  const AVOID = [$('workTitle'), $('workBox')];
  const defs = mk('defs', {}, svg), mask = mk('mask', { id: 'cnHole', maskUnits: 'userSpaceOnUse', x: -2000, y: -2000, width: 4000, height: 4000 }, defs);
  mk('rect', { x: -2000, y: -2000, width: 4000, height: 4000, fill: '#fff' }, mask);
  // only the running words are masked: they pass softly behind the headline and slide under the box
  const soft = mk('filter', { id: 'cnSoft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs); mk('feGaussianBlur', { stdDeviation: 18 }, soft);
  const holes = AVOID.map((_, i) => mk('rect', i ? { fill: '#000' } : { fill: '#000', rx: 30, filter: 'url(#cnSoft)' }, mask));
  { const wrap = mk('g', { mask: 'url(#cnHole)' }, svg); svg.appendChild(wrap); wrap.appendChild(textG); }
  const cutHoles = () => { const m = svg.getScreenCTM(); if (!m) return; const inv = m.inverse(), P = svg.createSVGPoint();
    AVOID.forEach((el, i) => { const r = el.getBoundingClientRect(), pad = i ? 0 : 20, on = i ? el.classList.contains('is-text') : true;
      P.x = r.left - pad; P.y = r.top - pad; const a = P.matrixTransform(inv); P.x = i ? innerWidth + 400 : r.right + pad; P.y = r.bottom + pad; const z = P.matrixTransform(inv);
      if (i) holes[i].setAttribute('rx', Math.min(38, Math.max(18, innerWidth * 0.022)) / m.a);
      Object.entries({ x: a.x, y: a.y, width: on ? Math.max(0, z.x - a.x) : 0, height: on ? Math.max(0, z.y - a.y) : 0 }).forEach(([k, v]) => holes[i].setAttribute(k, v.toFixed(1))); }); };
  const totemParts = [...$('cnTotem').querySelectorAll('g')];
  const screenToSvg = (x, y) => { const m = svg.getScreenCTM(); if (!m) return null; const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(m.inverse()); };
  const t0 = performance.now(), mouse = { x: -9999, y: -9999 };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  (function frame(now){
    const vis = BOLD.cnVis || 0;
    if (vis > 0.01){
      const s = (now - t0) / 1000, out = BOLD.cnOut || 0;
      const suck = () => 1;
      $('cn').style.opacity = $('cnTotem').style.opacity = (vis * (1 - out) * (window.__ringM == null ? 1 : window.__ringM)).toFixed(3);
      ringEls.forEach((el, i) => el.setAttribute('transform', 'scale(' + suck(i, ringTempo[i]).toFixed(4) + ')'));
      root.style.setProperty('--raus', out.toFixed(3));
      if (!TU) fitText(); if (TU) tp.setAttribute('startOffset', (-((s * 38) % TU) - TU).toFixed(1));   // the words travel along her hexagon; the hexagon itself stays still
      cutHoles();
      const pts = [];
      tr.forEach(it => {
        const a = it.a0 + s / it.dur * Math.PI * 2; let [x, y] = diaPt(a, it.r);
        const k = suck(it.s, it.tempo); x *= k; y *= k;
        it.node.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (s * it.spin % 360).toFixed(1) + ') scale(' + k.toFixed(4) + ')');
        { const m = svg.getScreenCTM(); if (m){ const sx = m.a * x + m.e, sy = m.d * y + m.f; let hide = 0;
          AVOID.forEach(el => { const b = el.getBoundingClientRect(), pad = 40; if (b.width && sx > b.left - pad && sx < b.right + pad && sy > b.top - pad && sy < b.bottom + pad) hide = 1; });
          it.vis = (it.vis == null ? 1 : it.vis) + ((1 - hide) - (it.vis == null ? 1 : it.vis)) * 0.15; it.node.style.opacity = it.vis.toFixed(3); if (it.moon) it.moon.style.opacity = it.vis.toFixed(3); } }
        pts.push([x, y, it.vis == null ? 1 : it.vis]);
        if (it.moon){ const b = s / it.moonDur * Math.PI * 2; it.moon.setAttribute('transform', 'translate(' + (x + Math.cos(b) * 38).toFixed(1) + ',' + (y + Math.sin(b) * 38).toFixed(1) + ') rotate(' + (b * 57.3 + 90).toFixed(1) + ')'); }
      });
      pts.push([0, 0, 1]);
      let n = 0;
      for (let a = 0; a < pts.length; a++) for (let b2 = a + 1; b2 < pts.length; b2++){
        const dx = pts[b2][0] - pts[a][0], dy = pts[b2][1] - pts[a][1], d = Math.hypot(dx, dy);
        if (d < 4 || d >= WEITE) continue;
        const k = 1 - d / WEITE;
        if (!lines[n]) lines[n] = mk('polyline', {}, plexus);
        const Ln = lines[n++];
        const T30 = 0.57735, hx = Math.min(Math.abs(dx), Math.abs(dy) / T30), mx = pts[a][0] + Math.sign(dx) * hx, my = pts[a][1] + Math.sign(dy) * hx * T30;
        Ln.setAttribute('points', pts[a][0].toFixed(1) + ',' + pts[a][1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + pts[b2][0].toFixed(1) + ',' + pts[b2][1].toFixed(1));
        Ln.setAttribute('opacity', (k * Math.sqrt(k) * STRONG * Math.min(pts[a][2], pts[b2][2])).toFixed(3));
      }
      for (let z = n; z < lines.length; z++) lines[z].setAttribute('opacity', 0);
      // the totem breathes open: its three parts drift apart and back, closing as everything is drawn in
      const open = (0.5 + 0.5 * Math.sin(s * 1.3)) * 14 * (1 - out);
      totemParts.forEach((g, i) => g.setAttribute('transform', 'translate(0,' + ((i - 1) * open).toFixed(2) + ')'));
      $('cnTotem').style.transform = 'translate(-50%,-50%) scale(' + suck(0, 3).toFixed(3) + ')';
    }
    requestAnimationFrame(frame);
  })(performance.now());
}
/* text box: a dot on the nearest ring builds into a pill, then a band */
{
  const title = $('workTitle'), box = $('workBox'), sec = $('work'), cn = $('cn');
  const RINGS = [96, 150, 212, 284, 368, 466, 580];
  const measure = () => {
    const kr = cn.getBoundingClientRect(); if (!kr.height) return;
    const unit = kr.height / 640, d = Math.max(54, Math.min(78, innerHeight * 0.06));
    const lw = box.offsetParent.offsetWidth, kb = { left: box.offsetLeft, top: box.offsetTop, width: box.offsetWidth, height: box.offsetHeight };
    const dist = kb.left + d / 2 - lw / 2;
    const r = RINGS.map(x => x * unit).reduce((a, b) => Math.abs(b - dist) < Math.abs(a - dist) ? b : a);
    box.style.setProperty('--kreis-d', d.toFixed(1) + 'px'); box.style.setProperty('--kreis-r', r.toFixed(1) + 'px');
    box.style.setProperty('--box-l', kb.left.toFixed(1) + 'px'); box.style.setProperty('--box-w', kb.width.toFixed(1) + 'px');
    box.style.setProperty('--box-h', kb.height.toFixed(1) + 'px'); box.style.setProperty('--box-mid', (kb.top + kb.height / 2).toFixed(1) + 'px');
  };
  const anim = () => box.getAnimations ? box.getAnimations({ subtree: true }).filter(a => a.animationName === 'box-build')[0] : null;
  let built = false;
  const run = () => {
    const vh = innerHeight, st = sec.getBoundingClientRect().top;
    if (st < vh * 0.72) title.classList.add('is-in');
    box.style.setProperty('--kreis-sicht', (BOLD.cnVis || 0).toFixed(3));
    const want = innerWidth <= 640 ? box.getBoundingClientRect().top <= vh : (st <= 80 && st > -sec.offsetHeight + vh * 0.6);
    if (want === built) return;
    built = want;
    if (want){ measure(); box.classList.add('is-built', 'is-text'); requestAnimationFrame(() => { const a = anim(); if (a){ a.playbackRate = 1; a.play(); } }); return; }
    box.classList.remove('is-text');
    const b = anim(); if (!b){ box.classList.remove('is-built'); return; }
    b.playbackRate = -2.4; b.play(); b.onfinish = () => { if (!built) box.classList.remove('is-built'); };
  };
  measure(); addEventListener('resize', () => requestAnimationFrame(measure));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  (function loop(){ run(); requestAnimationFrame(loop); })();
}

/* ---------- selected work, part 2: out of the hexagon the works land in a grid (titles for now) ---------- */
const GRID = (() => {
  const host = $('selGrid'), FILL = ['#9fdcd5', '#3a2a22', '#f3efe8', '#2b1f19', '#393635'], SHP = ['hex', 'arch', 'hexv', 'vnotch', 'archs', 'chevs'];
  const cards = Array.from({ length: 8 }, (_, i) => { const el = document.createElement('a'), light = i % 5 === 0 || i % 5 === 2;
    el.className = 'g-card' + (light ? ' light' : ''); el.href = '#works'; el.style.background = FILL[i % 5];
    el.innerHTML = shapeSvg(SHP[i % 6]) + '<span class="g-n"></span><b>Project title</b><span class="g-c">Category</span>';
    el.querySelector('.g-n').textContent = String(i + 1).padStart(2, '0'); host.appendChild(el); return { el, dx: 0, dy: 0 }; });
  const measure = () => { const hr = host.getBoundingClientRect(), cx = innerWidth / 2, cy = innerHeight / 2;
    cards.forEach(c => { c.el.style.transform = 'none'; const b = c.el.getBoundingClientRect(); c.dx = cx - (b.left + b.width / 2); c.dy = cy - (b.top + b.height / 2); }); };
  let ready = false, last = -1;
  const back = t => { const s = 1.5; t -= 1; return t * t * ((s + 1) * t + s) + 1; };
  return { set(g){
    if (!ready){ measure(); ready = true; addEventListener('resize', () => { ready = false; }); }
    if (Math.abs(g - last) < 1e-4) return; last = g;
    host.style.visibility = g > 0 ? 'visible' : 'hidden';
    cards.forEach((c, i) => { const t = clamp01(g * 1.7 - i * 0.09), e = back(t);
      c.el.style.opacity = clamp01(t * 3).toFixed(3);
      c.el.style.transform = 'translate(' + (c.dx * (1 - e)).toFixed(1) + 'px,' + (c.dy * (1 - e)).toFixed(1) + 'px) scale(' + (0.15 + 0.85 * e).toFixed(3) + ') rotate(' + ((1 - e) * (i % 2 ? 40 : -40)).toFixed(1) + 'deg)'; });
  } };
})();

/* ---------- selected work: projects on a Fibonacci sphere around her hexagon ---------- */
{
  // titles only: the projects, images and details arrive from Lora later
  const CASE_SLOT = 5;   // Critera sits on the sphere's equator, so it comes round to the front
  const PROJECTS = Array.from({ length: 12 }, (_, i) => [i === CASE_SLOT ? 'Critera' : 'Project title', i === CASE_SLOT ? 'Case study' : 'Category', [1.5, 0.8, 1.78, 0.62, 1, 0.8, 1.33, 0.75, 1.25, 1.5, 1, 0.8][i], 'c' + (i % 5 + 1), String(i === CASE_SLOT ? 1 : i < CASE_SLOT ? i + 2 : i + 1).padStart(2, '0')]);
  const FILLS = { c1: ['#3a2a22', 'hex'], c2: ['#9fdcd5', 'arch', true], c3: ['#2b1f19', 'hexv'], c4: ['#f3efe8', 'vnotch', true], c5: ['#393635', 'archs'] };
  const layerB = $('orbitBack'), layerF = $('orbitFront'), worldB = $('worldBack'), worldF = $('worldFront'), sec = $('works'), hub = $('selHub'), cap = $('selCap');
  const N = PROJECTS.length; let R_TARGET = 420, PERSP = 1260;
  const sizing = () => { R_TARGET = Math.max(300, Math.min(640, innerWidth * 0.34)); PERSP = R_TARGET * 3; document.querySelectorAll('.orbit-stage').forEach(s => { s.style.perspective = PERSP + 'px'; }); };
  sizing(); addEventListener('resize', sizing);
  const BASE = 300 * (innerHeight > innerWidth ? 0.72 : 1), golden = Math.PI * (3 - Math.sqrt(5));
  const cards = PROJECTS.map((it, i) => {
    const y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i;
    const el = document.createElement('div'), f = FILLS[it[3]];
    el.className = 'orbit-card' + (f[2] ? ' dark' : '');
    const size = BASE * 0.62, w = size * Math.sqrt(it[2]), h = size / Math.sqrt(it[2]);
    Object.assign(el.style, { width: w + 'px', height: h + 'px', marginLeft: (-w / 2) + 'px', marginTop: (-h / 2) + 'px', background: f[0] });
    el.innerHTML = shapeSvg(f[1]) + '<span class="c-cat"></span><div><div class="c-name"></div><div class="c-go">View Project</div></div><div class="orbit-shade"></div>';
    el.querySelector('svg path').setAttribute('fill', f[2] ? '#3a2a22' : '#f3efe8');
    el.querySelector('.c-cat').textContent = it[4] + ' · ' + it[1]; el.querySelector('.c-name').textContent = it[0];
    worldB.appendChild(el);
    return { dx: Math.cos(th) * rr, dy: y, dz: Math.sin(th) * rr, el, shade: el.querySelector('.orbit-shade'), w, h, front: false, z2: 0, hover: 0, lastBlur: -1, lastZ: -1, it };
  });
  let rotY = (() => { const c = cards[CASE_SLOT]; return Math.atan2(-c.dx, c.dz) * 180 / Math.PI; })(), rotX = 12, velY = 0, velX = 0, dragging = false, lx = 0, ly = 0, downX = 0, downY = 0, moved = 0;
  let autoY = 1, autoX = 0, spinDamp = 1, focused = null, lastFocused = null, focusAmt = 0, px = -1, py = -1, inside = false, magX = 0, magY = 0, hoverCard = null;
  const FRICTION = 0.94, AUTO = 4, TILT = 0.25, FOCUS_SPEED = 1.7, FOCUS_FILL = 0.62, DIM = 0.45;
  const cardAt = (x, y) => { let best = null; cards.forEach(c => { const r = c.el.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom && (!best || c.z2 > best.z2)) best = c; }); return best; };
  let hubR = 60;
  layerF.addEventListener('pointerdown', e => { downX = lx = e.clientX; downY = ly = e.clientY; moved = 0; velX = velY = 0; dragging = focused === null; if (dragging) layerF.classList.add('is-dragging'); try { layerF.setPointerCapture(e.pointerId); } catch (_){ } });
  layerF.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; inside = true; moved = Math.max(moved, Math.hypot(px - downX, py - downY)); if (!dragging) return; velY = (px - lx) * 0.25; velX = -(py - ly) * 0.2; lx = px; ly = py; rotY += velY; rotX += velX; });
  const endDrag = () => { if (!dragging) return; dragging = false; layerF.classList.remove('is-dragging'); const m = Math.hypot(velY, velX); if (m > 1e-4){ autoY = velY / m; autoX = velX / m; } };
  layerF.addEventListener('pointerleave', () => { inside = false; endDrag(); });
  layerF.addEventListener('pointerup', e => { const wasClick = moved <= 6; endDrag(); if (!wasClick) return; if (focused){ focused = null; return; } const hit = cardAt(e.clientX, e.clientY); if (hit){ focused = lastFocused = hit; velX = velY = 0; } });
  layerF.addEventListener('pointercancel', endDrag);
  addEventListener('keydown', e => { if (e.key === 'Escape') focused = null; });
  const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let last = null;
  (function frame(now){
    const dt = last === null ? 1 / 60 : Math.min(0.05, (now - last) / 1000); last = now;
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    if (r.top < vh && r.bottom > 0){
      const reserve = r.height - vh, raw = clamp01(-r.top / reserve);
      sec.classList.toggle('is-pinned', r.top <= 0.5);
      const e = 1 - Math.pow(1 - clamp01(raw / 0.42), 3), col = 0, sphere = 1, cardS = 1;
      layerB.style.opacity = layerF.style.opacity = clamp01(raw / 0.08).toFixed(3);
      hubR = hub.getBoundingClientRect().width / 2;
      const R = R_TARGET * (2.3 - 1.3 * e) * Math.max(0, sphere), spread = 1 + 1.4 * (1 - e);
      if (col > 0.22) focused = null;
      focusAmt = clamp01(focusAmt + (focused ? 1 : -1) * dt * FOCUS_SPEED);
      spinDamp += (((focused || focusAmt > 0.02) ? 0 : 1) - spinDamp) * Math.min(1, dt * 2.4);
      if (!dragging){
        if (Math.abs(velY) > 0.02 || Math.abs(velX) > 0.02){ rotY += velY * spinDamp; rotX += velX * spinDamp; const f = Math.pow(FRICTION, dt * 60); velY *= f; velX *= f; }
        else { velX = velY = 0; rotY += dt * AUTO * autoY * spinDamp; rotX += dt * AUTO * autoX * TILT * spinDamp; }
      }
      worldB.style.transform = worldF.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
      const ry = rotY * Math.PI / 180, rx = rotX * Math.PI / 180, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const billboard = 'rotateY(' + (-rotY) + 'deg) rotateX(' + (-rotX) + 'deg)', fe = easeIO(focusAmt);
      hoverCard = (inside && !dragging && !focused && focusAmt < 0.01) ? cardAt(px, py) : null;
      layerF.classList.toggle('is-hover', !!hoverCard);
      const mag = focused || (focusAmt > 0 ? lastFocused : null); let mtx = 0, mty = 0;
      if (mag && px >= 0){ const mr = mag.el.getBoundingClientRect(); if (mr.width){ mtx = Math.max(-1, Math.min(1, (px - mr.left - mr.width / 2) / (mr.width / 2))); mty = Math.max(-1, Math.min(1, (py - mr.top - mr.height / 2) / (mr.height / 2))); } }
      const ms = Math.min(1, dt * 6); magX += (mtx - magX) * ms; magY += (mty - magY) * ms;
      const hs = Math.min(1, dt * 9);
      const capTxt = focused ? focused.it[0] + ' · ' + focused.it[1] : (hoverCard ? hoverCard.it[0] + ' · ' + hoverCard.it[1] : '');
      if (cap.textContent !== capTxt) cap.textContent = capTxt;
      cards.forEach(c => {
        c.hover += ((c === hoverCard ? 1 : 0) - c.hover) * hs;
        let x0 = c.dx * R * spread, y0 = c.dy * R * spread, z0 = c.dz * R;
        const isF = c === focused || (focusAmt > 0 && c === lastFocused);
        c.el.classList.toggle('is-focus', c === focused);
        if (isF){
          const want = Math.max(1.15, Math.min(4, Math.min(innerWidth, innerHeight) * FOCUS_FILL / Math.max(c.w, c.h)));
          const fz = PERSP * (1 - 1 / want), ty = fz * sx, tz1 = fz * cx, tx = -tz1 * sy, tz = tz1 * cy;
          x0 += (tx - x0) * fe; y0 += (ty - y0) * fe; z0 += (tz - z0) * fe;
        }
        const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy, y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx;
        c.z2 = z2;
        const pull = (c === mag && fe > 0) ? ' translate(' + (magX * 14 * fe).toFixed(1) + 'px,' + (magY * 14 * fe).toFixed(1) + 'px)' : '';
        const sc = (1 + c.hover * 0.12) * cardS;
        c.el.style.transform = 'translate3d(' + x0 + 'px,' + y0 + 'px,' + z0 + 'px) ' + billboard + pull + (Math.abs(sc - 1) > 5e-4 ? ' scale(' + sc.toFixed(4) + ')' : '');
        const depth = clamp01((z2 + R) / (2 * R || 1)); let bright = 0.3 + 0.7 * depth;
        if (!isF && fe > 0) bright *= 1 - DIM * fe;
        c.shade.style.opacity = (1 - bright).toFixed(3);
        const br = (1 - depth) * (1 - depth) * 8; let blur = br < 0.3 ? 0 : Math.round(br * 2) / 2; if (isF) blur = 0;
        if (blur !== c.lastBlur){ c.lastBlur = blur; c.el.style.filter = blur ? 'blur(' + blur + 'px)' : ''; }
        const zi = isF && fe > 0 ? 5000 : Math.round(depth * 100);
        if (zi !== c.lastZ){ c.lastZ = zi; c.el.style.zIndex = zi; }
        const wantFront = z2 > 0 || isF, pf = PERSP / (PERSP - z2), half = 0.5 * Math.hypot(c.w, c.h) * pf * sc;
        const clear = Math.hypot(x1 * pf, y2 * pf) - half > hubR;
        if (wantFront !== c.front && (clear || isF || c.lastBlur > 2)){ c.front = wantFront; (wantFront ? worldF : worldB).appendChild(c.el); }
      });
    }
    requestAnimationFrame(frame);
  })(performance.now());
}

/* ---------- bio: keys park and light up, a window of aqua letters travels through the text ---------- */
buildProcess4();
{
  const WIN = 14;
  const split = el => { const list = []; (function walk(node){ [...node.childNodes].forEach(k => {
      if (k.nodeType === 3){ const frag = document.createDocumentFragment(), s = k.nodeValue;
        for (const c of s){ if (/\s/.test(c)){ frag.appendChild(document.createTextNode(c)); continue; } const sp = document.createElement('span'); sp.className = 'z'; sp.textContent = c; frag.appendChild(sp); list.push(sp); }
        node.replaceChild(frag, k);
      } else if (k.nodeType === 1 && !k.classList.contains('lead') && !k.classList.contains('process')) walk(k); }); })(el); return list; };
  const items = [...document.querySelectorAll('.bio-slot')].map(slot => {
    const text = slot.querySelector('.bio-text'), z = reduced ? [] : split(text), ul = text.querySelector('.underline');
    return { slot, text, z, ul, from: ul ? z.indexOf(ul.querySelector('.z')) : -1, lo: 0, hi: -1 };
  });
  const windowTo = (p, lo, hi) => {
    lo = Math.max(0, lo); hi = Math.min(p.z.length - 1, hi); if (lo > hi){ lo = 0; hi = -1; }
    if (lo === p.lo && hi === p.hi) return;
    for (let i = p.lo; i <= p.hi; i++) if (i < lo || i > hi) p.z[i].classList.remove('is-hot');
    for (let i = lo; i <= hi; i++) if (i < p.lo || i > p.hi) p.z[i].classList.add('is-hot');
    p.lo = lo; p.hi = hi;
  };
  const keys = [...document.querySelectorAll('.bio-key')];
  const run = () => {
    const vh = innerHeight, single = getComputedStyle(items[0].text).position !== 'sticky';
    items.forEach(p => {
      const top = p.slot.getBoundingClientRect().top;
      if (single){ windowTo(p, 0, -1); if (p.ul) p.ul.classList.toggle('is-drawn', top < vh * 0.55); return; }
      const park = parseFloat(getComputedStyle(p.text).top) || 0, way = p.slot.offsetHeight - p.text.offsetHeight;
      const t = way > 0 ? clamp01((park - top) / way) : 0, front = Math.floor(t * (p.z.length + 2 * WIN)) - WIN;
      windowTo(p, front - WIN + 1, front);
      if (p.ul) p.ul.classList.toggle('is-drawn', reduced ? top < vh * 0.55 : front >= p.from);
      // a text leaves once the next one arrives
      p.text.style.opacity = '';
    });
    items.forEach((p, i) => { const nx = items[i + 1]; if (!nx || single) return; const nt = nx.slot.getBoundingClientRect().top, park = parseFloat(getComputedStyle(p.text).top) || 0;
      p.text.style.opacity = clamp01((nt - park) / (vh * 0.35)).toFixed(3); });
    let cur = -1;
    keys.forEach((k, i) => { const park = parseFloat(getComputedStyle(k).top) || 0; if (k.getBoundingClientRect().top <= Math.min(vh * 0.9, park + 6) + 0.5) cur = i; });
    keys.forEach((k, i) => k.classList.toggle('is-current', i === cur));
  };
  let q = false; const kick = () => { if (q) return; q = true; requestAnimationFrame(() => { q = false; run(); }); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); if (document.fonts) document.fonts.ready.then(kick); run();
}

/* ---------- clients marquee + milestone icons ---------- */
{
  const names = ['ElephantStock', 'Partner', 'Partner Electricity', 'Critera'], icons = ['hex', 'arch', 'hexv', 'vnotch'];
  const one = names.map((n, i) => '<span></span>' + shapeSvg(icons[i])).join('');
  $('marq').innerHTML = one + one + one + one;
  [...$('marq').querySelectorAll('span')].forEach((s, i) => { s.textContent = names[i % 4]; });
}

/* ---------- statement photo ---------- */
{
  const ph = $('stmtPh'); ph.style.setProperty('--photo', 'url(' + CONFIG.photo + ')');
  const st = $('stmt');
  const run = () => { const r = st.getBoundingClientRect(); ph.style.setProperty('--pic-way', (r.top + r.height / 2 - innerHeight / 2).toFixed(1) + 'px'); };
  addEventListener('scroll', run, { passive: true }); run();
}

/* ---------- contact: the dark statement bulges down, a dark hex ring rises, the aqua hexagon flies an arc and lands ---------- */
/* 12-01 footer A replaced it: the block runs only if the old ball still exists */
ctOld: {
  const wrapC = $('contact'), ball = $('contactBall'), stageEl = $('contactStage'), bio = $('stmt');
  if (!ball) break ctOld;
  const TIP = matchMedia('(max-width: 640px)').matches ? 0.5 : 0.66, LEAD = 0.1, HOLD = 0.5, Y_START = 0.55, Y_APEX = 0.28, G_APEX = 0.62, R_MIN = 0.02, R_MAX = 0.125, FLIGHT = 1500;
  const noHold = matchMedia('(max-width: 640px), (pointer: coarse)').matches;
  const arc = g => { if (g <= G_APEX){ const a = g / G_APEX; return Y_START - (Y_START + Y_APEX) * (1 - Math.pow(1 - a, 2)); }
    const b = (g - G_APEX) / (1 - G_APEX); return -Y_APEX * (1 - (b < 0.5 ? 2 * b * b : 1 - Math.pow(-2 * b + 2, 2) / 2)); };
  const setBall = g => { const vh = innerHeight;
    ball.style.setProperty('--ball-y', (arc(g) * vh).toFixed(1) + 'px');
    ball.style.setProperty('--ball-r', ((R_MIN + (R_MAX - R_MIN) * Math.pow(g, 1.6)) * vh).toFixed(1) + 'px');
    ball.style.rotate = ((1 - g) * -180).toFixed(1) + 'deg';
    ball.classList.toggle('is-front', g >= G_APEX); ball.classList.toggle('is-cta', g > 0.86); ball.style.opacity = g < 0.14 ? 0 : 1; };
  let t0 = 0, raf = 0;
  const fly = now => { raf = 0; if (!t0) return; const g = clamp01((now - t0) / FLIGHT); setBall(g); if (g < 1) raf = requestAnimationFrame(fly); };
  const start = () => { if (t0) return; if (reduced){ t0 = 1; setBall(1); return; } t0 = performance.now(); raf = requestAnimationFrame(fly); };
  const back = () => { if (!t0) return; if (raf) cancelAnimationFrame(raf); raf = 0; t0 = 0; setBall(0); };
  setBall(0);
  const run = () => {
    const vh = innerHeight, r = wrapC.getBoundingClientRect();
    const t = clamp01((vh * (1 + LEAD) - r.top) / (vh * (1 + LEAD - HOLD))), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    root.style.setProperty('--contact-f', e.toFixed(4));
    const W = innerWidth, k = e * W * 0.134;
    /* 12-01 22:10 (Lora): not a half circle any more. The statement closes in her shape: an asymmetric point with a soft,
       rounded corner like her rhombus, set to the right (TIP), long gentle side on the left, short steep side on the right */
    { const Hs = bio.offsetHeight, E = Hs - W * 0.134, tx = W * TIP, ty = E + k;
      if (k < 0.5) bio.style.clipPath = 'path("M0 0H' + W + 'V' + E.toFixed(1) + 'H0Z")';
      else { const L = Math.hypot(tx, k), Rr = Math.hypot(W - tx, k), c = Math.min(90, k * 0.9),
          ax = tx - tx / L * c, ay = ty - k / L * c, bx = tx + (W - tx) / Rr * c, by = ty - k / Rr * c,
          s0 = Math.min(60, k * .7);   /* the two shoulders are softened too, so nothing is sharp */
        bio.style.clipPath = 'path("M0 0H' + W + 'V' + (E - s0 * .2).toFixed(1) + 'Q' + W + ' ' + E.toFixed(1) + ' ' + (W - s0 * (W - tx) / Rr).toFixed(1) + ' ' + (E + s0 * k / Rr).toFixed(1)
          + 'L' + bx.toFixed(1) + ' ' + by.toFixed(1) + 'Q' + tx.toFixed(1) + ' ' + ty.toFixed(1) + ' ' + ax.toFixed(1) + ' ' + ay.toFixed(1)
          + 'L' + (s0 * tx / L).toFixed(1) + ' ' + (E + s0 * k / L).toFixed(1) + 'Q0 ' + E.toFixed(1) + ' 0 ' + (E - s0 * .2).toFixed(1) + 'Z")'; } }
    let hold = Math.max(0, Math.min(r.height - vh * HOLD, vh * HOLD - r.top)); if (noHold) hold = 0;
    bio.style.transform = hold ? 'translate3d(0,' + hold.toFixed(1) + 'px,0)' : '';
    stageEl.style.setProperty('--hold', hold.toFixed(1) + 'px');
    if (e > 0.999) start(); else if (e < 0.99) back();
  };
  let q = false; const kick = () => { if (q) return; q = true; requestAnimationFrame(() => { q = false; run(); }); };
  addEventListener('scroll', noHold ? run : kick, { passive: true }); addEventListener('resize', kick); run();
}

/* sketch 3: footer name rises letter by letter on the side */
{
  const f = document.querySelector('.site-foot'), side = f.firstElementChild; let k = 0;
  side.querySelectorAll('b').forEach(n => n.remove());
  const words = ['LORA MALY', 'Senior Creative Designer']; side.textContent = '';
  words.forEach((w, wi) => { const holder = document.createElement(wi ? 'span' : 'b'); [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'fl'; s.textContent = ch === ' ' ? '\u00a0' : ch; s.style.transitionDelay = (k++ * 0.03).toFixed(2) + 's'; holder.appendChild(s); }); side.appendChild(holder); if (!wi) side.appendChild(document.createTextNode(' ')); });
  new IntersectionObserver(es => es.forEach(e => f.classList.toggle('is-in', e.isIntersecting)), { threshold: 0.2 }).observe(f);
}

/* ================= sketch 4 ================= */
/* side menu bar: one word per section, the logo sits at its top, an aqua rail follows where you are */
{
  const bar = $('sbar'), ind = $('sbInd'), links = [...bar.querySelectorAll('a')];
  const targets = links.map(a => document.getElementById(a.dataset.t));
  links.forEach(a => {
    const t = a.textContent; a.textContent = '';
    [...t].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.transitionDelay = (i * 0.025) + 's'; a.appendChild(s); });
    a.addEventListener('click', e => { const el = document.getElementById(a.dataset.t); if (!el) return; e.preventDefault();
      const y = el.getBoundingClientRect().top + scrollY; window.__lenis ? window.__lenis.scrollTo(y) : scrollTo({ top: y, behavior: 'smooth' }); });
  });
  let cur = -1, iy = 0, ih = 0, vy = 0, vh2 = 0, ty = 0, th = 0;
  const pick = () => { let k = -1; targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.5) k = i; });
    if (k !== cur){ cur = k; links.forEach((a, i) => a.classList.toggle('on', i === k));
      if (k >= 0){ const b = links[k].getBoundingClientRect(), r = bar.getBoundingClientRect(); ty = b.top - r.top - 6; th = b.height + 12; } else { th = 0; } } };
  addEventListener('scroll', pick, { passive: true }); addEventListener('resize', () => { cur = -2; pick(); }); setTimeout(pick, 400);
  (function spring(){ const k = 0.09, d = 0.72;
    vy = (vy + (ty - iy) * k) * d; iy += vy; vh2 = (vh2 + (th - ih) * k) * d; ih += vh2;
    ind.style.transform = 'translateY(' + iy.toFixed(1) + 'px)'; ind.style.height = Math.max(0, ih).toFixed(1) + 'px';
    requestAnimationFrame(spring); })();
  setTimeout(() => document.documentElement.classList.add('bar-in'), 900);
}

/* creative process: pinned while you scroll; a shape walks the pentagon and lights each step */
function buildProcess4(){
  const host = $('procFig'), mid = $('ppMid'), sec = $('process');
  const STEPS = ['Research', 'Concept', 'Creation', 'Evaluation', 'Refinement'];
  if (matchMedia('(max-width: 820px)').matches){
    const SHP = ['hex', 'hexv', 'arch', 'vnotch', 'archs'];
    host.innerHTML = '<div class="pl-rail"><i id="plFill"></i></div><ol class="pl">' + STEPS.map((s, i) => '<li>' + shapeSvg(SHP[i]) + '<span>' + String(i + 1).padStart(2, '0') + '</span><b></b></li>').join('') + '</ol><p class="pl-end"><b>Creative Direction<br>&amp; Human Judgment</b><span>AI-assisted throughout</span></p>';
    const items = [...host.querySelectorAll('li')]; items.forEach((li, i) => { li.querySelector('b').textContent = STEPS[i]; });
    const fill = $('plFill'), end = host.querySelector('.pl-end'), list = host.querySelector('.pl');
    (function frame(){
      const r = list.getBoundingClientRect(), vh = innerHeight, line = vh * 0.62;
      fill.style.height = Math.max(0, Math.min(r.height, line - r.top)).toFixed(1) + 'px';
      items.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top + 20 < line));
      end.classList.toggle('on', end.getBoundingClientRect().top < vh * 0.85);
      requestAnimationFrame(frame);
    })();
    return;
  }
  const R = 320, NS2 = 'http://www.w3.org/2000/svg';   // 40% bigger than before
  const svg = mk('svg', { viewBox: '-720 -420 1440 860' }, host);
  const V = STEPS.map((_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [Math.cos(a) * R, Math.sin(a) * R]; });
  // one shape only: a pentagon with rounded corners like her hexagon; dashed first, then drawn solid all the way round
  const RC = 78, unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
  let pd = '';
  V.forEach((v, i) => { const pv = V[(i + 4) % 5], nx = V[(i + 1) % 5], u1 = unit(v, pv), u2 = unit(v, nx);
    const a = [v[0] + u1[0] * RC, v[1] + u1[1] * RC], b = [v[0] + u2[0] * RC, v[1] + u2[1] * RC];
    pd += (i ? ' L' : 'M') + a[0].toFixed(2) + ',' + a[1].toFixed(2) + ' Q' + v[0].toFixed(2) + ',' + v[1].toFixed(2) + ' ' + b[0].toFixed(2) + ',' + b[1].toFixed(2); });
  const a0 = (() => { const u = unit(V[0], V[4]); return [V[0][0] + u[0] * RC, V[0][1] + u[1] * RC]; })();
  pd += ' L' + a0[0].toFixed(2) + ',' + a0[1].toFixed(2);
  const CP = V.map((v, i) => { const u1 = unit(v, V[(i + 4) % 5]), u2 = unit(v, V[(i + 1) % 5]);
    return [v[0] + (u1[0] + u2[0]) * RC * 0.25, v[1] + (u1[1] + u2[1]) * RC * 0.25]; });   // the middle of each rounded corner
  const ghost = mk('path', { class: 'pp-ghost', id: 'ppPath', d: pd }, svg);
  const edge = mk('path', { class: 'pp-edge', d: pd }, svg);
  const L = edge.getTotalLength(); edge.style.strokeDasharray = L; edge.style.strokeDashoffset = L;
  // "scroll to walk through" travels along the same shape until the walk begins
  const inner = mk('path', { id: 'ppIn', d: pd, fill: 'none', transform: 'scale(.78)' }, svg);
  const hint = mk('text', { class: 'pp-hint', dy: 6 }, svg), hp = mk('textPath', { href: '#ppIn' }, hint);
  hp.textContent = ''; hint.style.display = 'none';
  const SHP = ['hex', 'hexv', 'arch', 'vnotch', 'archs'];
  const shapeG = (name, size, parent, cls) => { const g = mk('g', { class: cls }, parent), sh = SH[name], k = size / Math.max(sh.w, sh.h);
    const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-sh.c[0]) + ',' + (-sh.c[1]) + ')' }, g); sh.d.forEach(d => mk('path', { d }, inner)); return g; };
  const nodes = [];   // no copies on the corners: one shape walks and changes
  const labels = CP.map((v, i) => {
    const side = Math.abs(v[0]) < 5 ? 0 : Math.sign(v[0]), lx = v[0] * 1.05 + side * 30, ly = v[1] * 1.04 + (side ? 0 : -22) + (v[1] > 50 ? 44 : 0);   /* 12-01 21:00 closer to the corners */
    const g = mk('g', { class: 'pp-lab', transform: 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')' }, svg);
    const anchor = side > 0 ? 'start' : side < 0 ? 'end' : 'middle';
    const n = mk('text', { class: 'pp-num', 'text-anchor': anchor, y: -30 }, g); n.textContent = String(i + 1).padStart(2, '0');
    const t = mk('text', { class: 'pp-name', 'text-anchor': anchor, y: 2 }, g); t.textContent = STEPS[i];
    return g; });
  // the walker: her hexagon becomes each step's shape at its corner, and turns back into the hexagon at the end
  const SEQ = ['hex', 'hexv', 'arch', 'vnotch', 'archs', 'hex'];
  const walker = mk('g', { class: 'pp-walk' }, svg), forms = SEQ.map(n => shapeG(n, 46, walker, 'pp-form'));
  // centre: big step name, letters rise
  const setMid = (num, title, sub) => {
    mid.innerHTML = ''; const n = document.createElement('p'); n.className = 'pm-n'; n.textContent = num; mid.appendChild(n);
    const h = document.createElement('p'); h.className = 'pm-t';
    title.split(' ').forEach((w, wi) => { if (w === '\n'){ h.appendChild(document.createElement('br')); return; } const ws = document.createElement('span'); ws.className = 'pm-w';
      [...w].forEach((ch, ci) => { const s = document.createElement('span'); s.className = 'pm-l'; s.textContent = ch; s.style.animationDelay = (wi * 0.12 + ci * 0.03).toFixed(3) + 's'; ws.appendChild(s); });
      h.appendChild(ws); h.appendChild(document.createTextNode(' ')); });
    mid.appendChild(h);
    if (sub){ const s = document.createElement('p'); s.className = 'pm-s'; s.textContent = sub; mid.appendChild(s); }
  };
  let shown = -2, wpos = 0, wvel = 0;
  const ptAt = f => { const P = edge.getPointAtLength(((f % 1) + 1) % 1 * L); return [P.x, P.y]; };
  (function frame(){
    const r = sec.getBoundingClientRect(), vh = innerHeight, span = Math.max(1, r.height - vh);
    const p = clamp01(-r.top / span);
    if (r.top < vh && r.bottom > 0){
      
      hint.style.opacity = (1 - clamp01((p - 0.06) / 0.06)).toFixed(3);
      const ep = clamp01((p - 0.1) / 0.78);       // 0..1 around the pentagon
      edge.style.strokeDashoffset = (L * (1 - ep)).toFixed(1);
      // the walker springs toward the scroll position along the edge
      wvel = (wvel + (ep - wpos) * 0.12) * 0.7; wpos += wvel;
      const [wx, wy] = ptAt(Math.min(wpos, 0.9999)), ang = Math.atan2(wvel, 0.01) * 0;
      { const eT = clamp01((wpos - 0.95) / 0.05), k2 = eT * eT * (3 - 2 * eT), fx = wx + (CP[0][0] - wx) * k2, fy = wy + (CP[0][1] - wy) * k2;   // it closes the circle exactly on Research
        walker.setAttribute('transform', 'translate(' + fx.toFixed(1) + ',' + fy.toFixed(1) + ')'); }
      walker.style.opacity = ep > 0.001 ? 1 : 0;
      const endT = clamp01((wpos - 0.95) / 0.05), sp = Math.max(0, Math.min(5.2, wpos * 5 + 0.04 + endT * endT * (3 - 2 * endT) * 0.2));   // past the last corner it finishes its turn back into the hexagon, whole
      forms.forEach((f, i) => { const T = 0.14, w = (i ? clamp01((sp - (i - T)) / (2 * T)) : 1) * (i < 5 ? clamp01((i + 1 + T - sp) / (2 * T)) : 1), e2 = w * w * (3 - 2 * w);
        f.style.opacity = e2.toFixed(3); f.setAttribute('transform', 'scale(' + (0.2 + 0.8 * e2).toFixed(3) + ') rotate(' + ((1 - e2) * (sp > i ? 90 : -90)).toFixed(1) + ')'); });
      const step = ep >= 0.999 ? 5 : Math.min(4, Math.floor(ep * 5 + 0.04));
      nodes.forEach((n, i) => { n.s.classList.toggle('on', i <= step && ep > 0.001); n.s.classList.toggle('cur', i === step); });
      labels.forEach((g, i) => { g.classList.toggle('on', i <= step && ep > 0.001); g.classList.toggle('cur', i === step); });
      const key = ep <= 0.001 ? -1 : step;
      if (key !== shown){ shown = key;
        if (key < 0) setMid('', '5 steps', 'scroll to walk through');
        else if (key < 5) setMid(String(key + 1).padStart(2, '0') + ' / 05', STEPS[key], '');
        else setMid('', 'Creative Direction \n & Human Judgment', 'AI-assisted throughout'); mid.classList.toggle('fin', key === 5); }
    }
    requestAnimationFrame(frame);
  })();
}

/* phones: a slim top bar and a menu that opens as a rhombus */
{
  const btn = $('mbtn'), menu = $('mmenu');
  [...menu.querySelectorAll('a')].forEach((a, k) => {
    const t = a.textContent; a.textContent = '';
    [...t].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.transitionDelay = (0.18 + k * 0.05 + i * 0.022).toFixed(3) + 's'; a.appendChild(s); });
    a.addEventListener('click', e => { e.preventDefault(); toggle(false); const el = document.getElementById(a.dataset.t); if (el) setTimeout(() => scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'smooth' }), 350); });
  });
  const clips = () => { const b = btn.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2, big = Math.hypot(innerWidth, innerHeight) * 1.25;
    menu.style.setProperty('--mclip0', 'path("' + diaD(cx, cy, 0.5) + '")'); menu.style.setProperty('--mclip1', 'path("' + diaD(cx, cy, big) + '")'); };
  clips(); addEventListener('resize', clips);
  const toggle = on => { clips(); document.documentElement.classList.toggle('menu-open', on); btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', () => toggle(!document.documentElement.classList.contains('menu-open')));
}

/* manifesto headline: every word arrives on its own, with a spring */
{
  const head = document.getElementById('mfHead');
  if (head){
    let k = 0;
    head.querySelectorAll('.mf-line').forEach(line => {
      const walk = node => { [...node.childNodes].forEach(n => {
        if (n.nodeType === 3){ const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)){ frag.appendChild(document.createTextNode(' ')); return; }
            const o = document.createElement('span'); o.className = 'mw'; const s = document.createElement('span'); s.textContent = w; s.style.transitionDelay = (k++ * 0.09).toFixed(2) + 's'; o.appendChild(s); frag.appendChild(o); });
          node.replaceChild(frag, n); }
        else if (n.nodeType === 1) walk(n); }); };
      walk(line);
    });
    new IntersectionObserver(es => es.forEach(e => head.classList.toggle('words-in', e.isIntersecting)), { threshold: 0.3 }).observe(head);
  }
}

/* milestones: you scroll down, the story moves sideways; each milestone is a small collage of images that drift at their own speed */
{
  const sec = $('milestones'), pin = sec.querySelector('.mx-pin'), track = $('mxTrack');
  const items = [...track.querySelectorAll('[data-k]')].map(el => ({ el, k: parseFloat(el.dataset.k), ys: parseFloat(el.dataset.ys || 1) }));
  let span = 0;
  const mobile = () => matchMedia('(max-width: 820px)').matches;
  const layout = () => { span = Math.max(0, track.scrollWidth - innerWidth * (mobile() ? 0.94 : 0.97) - (mobile() ? innerWidth * (innerWidth > 640 ? 0.55 : 1.0) : 0)); sec.style.height = (span + innerHeight * 1.15) + 'px'; };
  layout(); addEventListener('resize', layout); if (document.fonts) document.fonts.ready.then(layout);
  (function frame(){
    {
      const r = sec.getBoundingClientRect(), vh = innerHeight, mob = mobile();
      if (r.top < vh && r.bottom > 0){
        const p = clamp01(-r.top / Math.max(1, r.height - vh));
        track.style.transform = 'translate3d(' + (-p * span).toFixed(1) + 'px,0,0)'; track.style.setProperty('--mx-x', (-p * span).toFixed(1) + 'px');
        items.forEach(it => { const b = it.el.parentElement.getBoundingClientRect(), c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
          const q = c * (it.k - 1), tt = 'translate3d(' + (q * (mob ? 520 : 900)).toFixed(1) + 'px,' + (q * it.ys * (mob ? -160 : -280)).toFixed(1) + 'px,0) rotate(' + 0 + 'deg)'; it.el.style.transform = tt; it.el.style.setProperty('--it', tt); });
      }
    }
    requestAnimationFrame(frame);
  })();
}

/* ================= phones: everything below the hero moves as you scroll ================= */
if (matchMedia('(max-width: 820px)').matches && !reduced){
  // headings: words rise out of a line, one after another
  const heads = document.querySelectorAll('.bio-key, .bio-label, .stmt-inv h2, .work-title h2 span, .pp-sticky .lbl, .pp-head, .mx-txt h3, .cli-in .lbl, .sel-title, .bio-text .lead');
  heads.forEach(h => { if (h.dataset.split) return; h.dataset.split = 1;
    const walk = node => [...node.childNodes].forEach(k => {
      if (k.nodeType === 3){ const frag = document.createDocumentFragment();
        k.nodeValue.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)){ frag.appendChild(document.createTextNode(w)); return; }
          const o = document.createElement('span'); o.className = 'mw-o'; const i = document.createElement('span'); i.className = 'mw-i'; i.textContent = w; o.appendChild(i); frag.appendChild(o); });
        node.replaceChild(frag, k); }
      else if (k.nodeType === 1 && k.tagName !== 'svg') walk(k); });
    walk(h); h.classList.add('m-head');
    h.querySelectorAll('.mw-i').forEach((w, i) => { w.style.transitionDelay = (i * 0.07).toFixed(2) + 's'; }); });
  // text, cards and rows: fade up with a little blur, staggered inside their group
  const blocks = document.querySelectorAll('.bio-text p:not(.lead), .cli-intro, .stmt-q, .stmt-inv p, .inv-get, .pl li, .pl-end, .svc-item, .sel-head p:last-child, .mx-n, .ms-role, .site-foot > div, .contact-stage');
  blocks.forEach(b => { b.classList.add('m-up'); const sib = [...b.parentElement.children].filter(x => x.classList.contains('m-up')); b.style.transitionDelay = (Math.min(4, sib.indexOf(b)) * 0.08).toFixed(2) + 's'; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('m-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.m-head, .m-up').forEach(el => io.observe(el));
  // section labels and big headings drift a little against the scroll
  const drift = [...document.querySelectorAll('.bio-label, .stmt-q, .cli-in .lbl')];
  (function frame(){ const vh = innerHeight;
    drift.forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return; el.style.translate = '0 ' + ((r.top + r.height / 2 - vh / 2) * -0.12).toFixed(1) + 'px'; });
    requestAnimationFrame(frame); })();
  // what I make: the ring keeps its own screen; it slips away before the text box arrives
  const box = $('workBox');
  (function ring(){ const r = box.getBoundingClientRect(), vh = innerHeight, k = clamp01((r.top - vh * 0.5) / (vh * 0.4));
    window.__ringM = k; requestAnimationFrame(ring); })();
}

/* ---------- my approach: four of her hexagons arrive dashed, far apart; the whole grows in the middle and the lines turn solid ---------- */
{
  const sec = $('intel'), svg = $('ciSvg'), panel = $('ciPanel');
  const HEXP = 'M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z', HC = [31.18, 36.7], HR = 36.7;          // her hexagon, point up
  // 12-01 18:30 Lora: only the arriving centre has four corners, one for each of the four answers (rounded rhombus, centred on 0,0)
  const RHP = (() => { const H = HR, k = 13, P = [[0, -H], [H, 0], [0, H], [-H, 0]], f = n => n.toFixed(2);
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], t = k / Math.hypot(H, H);
    let d = ''; P.forEach((c, i) => { const prev = P[(i + 3) % 4], next = P[(i + 1) % 4], a = lerp(c, prev, t), b = lerp(c, next, t);
      d += (i ? 'L' : 'M') + f(a[0]) + ' ' + f(a[1]) + 'Q' + f(c[0]) + ' ' + f(c[1]) + ' ' + f(b[0]) + ' ' + f(b[1]); }); return d + 'Z'; })();
  const R = 100;
  const AREAS = [
    { h: 'CREATIVITY', i: ['Original Ideas', 'Concept Development', 'Creative Solutions'], dir: [0, -1] },
    { h: 'STRATEGY',   i: ['Market Research', 'Visual Research', 'Brand Positioning'],   dir: [-1, 0] },
    { h: 'CRAFT',      i: ['Art Direction', 'Visual Precision', 'Artistic Expression'],  dir: [1, 0] },
    { h: 'EXPERTISE',  i: ['Design & Technology', 'Creative Production', 'Professional Experience'], dir: [0, 1] }
  ];
  const hexAt = r => 'scale(' + (r / HR).toFixed(4) + ') translate(' + (-HC[0]) + ',' + (-HC[1]) + ')';
  const defs = mk('defs', {}, svg);
  const mask = mk('mask', { id: 'ciHoles', maskUnits: 'userSpaceOnUse', x: -3000, y: -3000, width: 6000, height: 6000 }, defs);
  mk('rect', { x: -3000, y: -3000, width: 6000, height: 6000, fill: '#fff' }, mask);
  const lineG = mk('g', { mask: 'url(#ciHoles)' }, svg);
  const cross = [mk('line', { class: 'cl', x1: -1600, y1: 0, x2: 1600, y2: 0, pathLength: 1 }, lineG), mk('line', { class: 'cl', x1: 0, y1: -900, x2: 0, y2: 900, pathLength: 1 }, lineG)];
  const threads = AREAS.map(() => mk('line', { class: 'cl', pathLength: 1 }, lineG));
  const hexG = mk('g', {}, lineG);
  const textG = mk('g', {}, svg);
  const mob = () => innerWidth <= 820;
  let G = {};
  const A = AREAS.map(a => {
    const g = mk('g', {}, hexG), p = mk('path', { class: 'hx', d: HEXP, transform: hexAt(R), pathLength: 1 }, g);
    const tg = mk('g', {}, textG), hole = mk('rect', { fill: '#000', rx: 4 }, mask);
    const h = mk('text', { class: 't-h' }, tg); h.textContent = a.h;
    const items = a.i.map(s => { const t = mk('text', { class: 't-i' }, tg); t.textContent = s; return t; });
    return Object.assign(a, { g, p, tg, hole, hEl: h, items, x: a.dir[0] * 520, y: a.dir[1] * 520, vx: 0, vy: 0, rot: 120, vr: 0, bb: null });
  });
  const layout = () => {
    const m = mob();
    // desktop: the four stand far apart and use the width; phone: closer, names only
    G = m ? { dx: 80, dy: 80, rc: 58, vb: '-172 -186 344 372' } : { dx: 128, dy: 90, rc: 72, vb: '-236 -202 472 404' };
    svg.setAttribute('viewBox', G.vb);
    A.forEach(a => {
      a.D = a.dir[0] ? G.dx : G.dy;
      if (m){   // phone: the name alone, centred, pushed to the outer side of its shape
        a.hEl.setAttribute('x', a.dir[0] * 28); a.hEl.setAttribute('y', a.dir[1] * 28 + 6); a.hEl.style.textAnchor = 'middle';
      } else {  // desktop: a left-aligned block sitting inside its shape, clear of the centre
        const bx = 0, by = a.dir[1] * 24 - 18;   // top block a little higher, bottom a little lower, clear of the centre's corners
        a.hEl.setAttribute('x', bx); a.hEl.setAttribute('y', by); a.hEl.style.textAnchor = 'start';
        a.items.forEach((t, j) => { t.setAttribute('x', bx); t.setAttribute('y', by + 17 + j * 13); t.style.textAnchor = 'start'; });
      }
      a.bb = null;
    });
    cHex.setAttribute('transform', 'scale(' + (G.rc * 1.12 / HR).toFixed(4) + ')');
  };
  // the whole: her hexagon, filled aqua, grows in the middle
  const cG = mk('g', {}, svg), cHex = mk('path', { d: RHP, fill: '#9fdcd5' }, cG);
  const c1 = mk('text', { class: 't-c t-c1', x: 0, y: 2 }, cG), c2 = mk('text', { class: 't-c', x: 0, y: 12 }, cG);
  c1.textContent = 'creative'; c2.textContent = 'INTELLIGENCE';
  layout(); addEventListener('resize', layout);
  const ease = t => 1 - Math.pow(1 - t, 3);
  const dash = (el, f, on, off) => { if (f >= 0.999) el.removeAttribute('stroke-dasharray'); else el.setAttribute('stroke-dasharray', (on + f * (on + off) * 3).toFixed(4) + ' ' + (off * (1 - f)).toFixed(4)); };
  let p = reduced ? 1 : 0, active = -2, cs = 0, cv = 0;
  const prog = () => { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; p = reduced ? 1 : clamp01(-r.top / span); };
  addEventListener('scroll', prog, { passive: true }); addEventListener('resize', prog); prog();
  const setPanel = k => {
    if (!mob()) return;
    panel.classList.remove('on');
    panel.innerHTML = k < 0 ? '' : '<b class="ci-w">' + AREAS[k].h + '</b>' + AREAS[k].i.map(s => '<span class="ci-w">' + s + '</span>').join('');
    requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('on')));
  };
  const t0 = performance.now();
  (function frame(now){
    const r = sec.getBoundingClientRect();
    if (r.bottom > -50 && r.top < innerHeight + 50){
      const s = (now - t0) / 1000, all = clamp01((p - 0.7) / 0.06);
      const solid = ease(clamp01((p - 0.76) / 0.16));     // once the whole is there, the dashes close up into real lines
      const cr = ease(clamp01(p / 0.08));
      cross.forEach(l => l.setAttribute('opacity', 0));   // no dividing cross: only her shapes and the threads
      let act = -1;
      A.forEach((a, k) => {
        const t = clamp01((p - (0.05 + 0.155 * k)) / 0.155), e = ease(t);
        if (t > 0.25 && p < 0.7) act = k;
        const ang = Math.atan2(a.dir[1], a.dir[0]) + (1 - e) * 1.6, dist = a.D + (1 - e) * 420 + Math.sin(s * 0.9 + k * 1.7) * 1.6 * e;
        const tx = Math.cos(ang) * dist * (a.dir[0] ? 1 : G.dy / a.D), ty = Math.sin(ang) * dist, tr = (1 - e) * 120;
        a.vx = a.vx * 0.8 + (tx - a.x) * 0.075; a.vy = a.vy * 0.8 + (ty - a.y) * 0.075; a.vr = a.vr * 0.8 + (tr - a.rot) * 0.075;
        a.x += a.vx; a.y += a.vy; a.rot += a.vr;
        a.g.setAttribute('transform', 'translate(' + a.x.toFixed(2) + ',' + a.y.toFixed(2) + ') rotate(' + a.rot.toFixed(2) + ')');
        a.tg.setAttribute('transform', 'translate(' + (a.x + (a.cx || 0)).toFixed(2) + ',' + a.y.toFixed(2) + ')');
        a.p.setAttribute('opacity', clamp01(t * 3).toFixed(3));
        dash(a.p, solid, 0.005, 0.007);
        const isAct = act === k, lit = isAct || all > 0;
        a.p.setAttribute('stroke', '#9fdcd5');
        a.p.style.opacity = (0.42 + 0.18 * solid).toFixed(3);   // one quiet, steady dashed line; it only changes when it turns solid
        a.p.setAttribute('stroke-width', (0.6 * HR / R).toFixed(3));
        const th = clamp01((t - 0.5) / 0.18);
        a.hEl.setAttribute('opacity', th.toFixed(3)); a.hEl.style.fill = isAct ? '#9fdcd5' : '';
        a.items.forEach((it, j) => { const ti = clamp01((t - 0.6 - j * 0.1) / 0.16); it.setAttribute('opacity', (ti * (lit ? 1 : 0.6)).toFixed(3)); it.setAttribute('transform', 'translate(0,' + ((1 - ease(ti)) * 6).toFixed(2) + ')'); });
        if (!a.bb) { try { a.bb = a.tg.getBBox(); a.cx = mob() ? 0 : -(a.bb.x + a.bb.width / 2); } catch (_) {} }   // the block sits in the middle of its shape
        if (a.bb && a.bb.width){ const pad = 4, on = th > 0.02;
          a.hole.setAttribute('x', (a.bb.x + a.x + (a.cx || 0) - pad).toFixed(1)); a.hole.setAttribute('y', (a.bb.y + a.y - pad).toFixed(1));
          a.hole.setAttribute('width', on ? (a.bb.width + pad * 2).toFixed(1) : 0); a.hole.setAttribute('height', on ? (a.bb.height + pad * 2).toFixed(1) : 0); }
        const th2 = ease(clamp01((p - 0.74 - k * 0.015) / 0.08));
        threads[k].setAttribute('x1', 0); threads[k].setAttribute('y1', 0); threads[k].setAttribute('x2', a.x.toFixed(1)); threads[k].setAttribute('y2', a.y.toFixed(1));
        threads[k].setAttribute('opacity', 0);   // no threads: the shapes touch the centre themselves dash(threads[k], solid, 0.012, 0.016);
      });
      if (act !== active){ active = act; setPanel(act); }
      $('ciTop').classList.toggle('on', r.top < innerHeight * 0.35);
      const ct = clamp01((p - 0.72) / 0.08);
      cv = cv * 0.78 + (ct - cs) * 0.1; cs += cv;
      const sc = Math.max(0, cs);
      cG.setAttribute('transform', 'rotate(' + ((1 - Math.min(1, sc)) * -60).toFixed(2) + ') scale(' + sc.toFixed(4) + ')');
      cG.style.display = sc < 0.002 ? 'none' : '';
      const ctx = clamp01((p - 0.8) / 0.06); c1.setAttribute('opacity', ctx); c2.setAttribute('opacity', ctx);
    }
    requestAnimationFrame(frame);
  })(performance.now());
  // soft edge in: her curve bulges and settles flat, as at the manifesto
  {
    const el = $('ciCurve'), path = $('ciCurveP'), keys = [[0, -140], [0.55, 0], [0.72, 22], [0.88, -12], [1, 0]], DUR = 1000;
    let v = -140, pr = 0, tl = 0, playing = false, dirIn = false;
    const at = q => { for (let i = 1; i < keys.length; i++){ if (q <= keys[i][0]){ const a = keys[i - 1], b = keys[i]; return a[1] + (b[1] - a[1]) * (q - a[0]) / (b[0] - a[0]); } } return 0; };
    const render = () => path.setAttribute('d', 'M0,160 Q500,' + (160 + v).toFixed(1) + ' 1000,160 Z');
    const tick = now => { const d = (now - tl) / DUR; tl = now; pr = clamp01(pr + (dirIn ? d : -d)); v = at(pr); render();
      if ((dirIn && pr < 1) || (!dirIn && pr > 0)) requestAnimationFrame(tick); else playing = false; };
    const check = () => { const inside = el.getBoundingClientRect().top < innerHeight * 0.85;
      if (inside !== dirIn){ dirIn = inside; if (!playing){ playing = true; tl = performance.now(); requestAnimationFrame(tick); } } };
    addEventListener('scroll', check, { passive: true }); check(); render();
  }
}

/* back to top: the hexagon floats up and takes everything back to the start */
{
  const b = $('toTop');
  b.addEventListener('click', e => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: 'smooth' }); });
}

/* ===== Font picker (comparison tool, sketch 4) ===== */
(function(){
  const HEAD=[
    {n:'Sora (now)',f:null},
    {n:'Gravitas One',f:'Gravitas One',z:.78},
    {n:'Poller One',f:'Poller One',z:.86},
    {n:'Bakbak One',f:'Bakbak One',z:1},
    {n:'Zen Dots',f:'Zen Dots',z:.8},
    {n:'Parkinsans',f:'Parkinsans',w:700,l:'-.035em',z:1},
    {n:'Play',f:'Play',w:700,l:'-.02em',z:1},
    {n:'Syncopate',f:'Syncopate',w:700,l:'0em',z:.72,t:'none',sub:1}
  ];
  const ACC=[{n:'Cormorant (was)',f:null},{n:'Borel',f:'Borel',z:'1.05em'}];
  const lk=document.createElement('link'); lk.rel='stylesheet';
  lk.href='https://fonts.googleapis.com/css2?family=Gravitas+One&family=Poller+One&family=Bakbak+One&family=Zen+Dots&family=Parkinsans:wght@400;700&family=Play:wght@400;700&family=Syncopate:wght@400;700&family=Borel&display=swap';
  document.head.appendChild(lk);
  const R=document.documentElement;
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  const _h=HEAD.findIndex(x=>x.n===get('lm-hf')), _a=ACC.findIndex(x=>x.n===get('lm-af')); let hi=7, ai=1;
  const p=document.createElement('div'); p.className='fp'+' min';
  const h=document.createElement('div'); h.className='fp-h'; const ht=document.createElement('span'); ht.textContent='Fonts · big headings'; const hc=document.createElement('i'); hc.textContent='–'; h.append(ht,hc);
  h.onclick=()=>{p.classList.toggle('min'); set('lm-fpmin',p.classList.contains('min')?'1':'0')};
  const mk=(label,list,cls)=>{const l=document.createElement('div'); l.className='fp-l'; l.textContent=label; const g=document.createElement('div'); g.className='fp-g';
    const bs=list.map((x,i)=>{const b=document.createElement('button'); b.textContent=x.n; if(x.f) b.style.fontFamily="'"+x.f+"'"; if(x.w) b.style.fontWeight=x.w; b.onclick=()=>cls(i); g.appendChild(b); return b;}); p.append(l,g); return bs;};
  p.appendChild(h);
  const hb=mk('Big headings',HEAD,i=>{hi=i;apply()});
  const ab=mk('Accent word (handwrite)',ACC,i=>{ai=i;apply()});
  const nav=document.createElement('div'); nav.className='fp-nav';
  const pv=document.createElement('button'); pv.textContent='‹ prev'; pv.onclick=()=>{hi=(hi+HEAD.length-1)%HEAD.length;apply()};
  const nx=document.createElement('button'); nx.textContent='next ›'; nx.onclick=()=>{hi=(hi+1)%HEAD.length;apply()};
  nav.append(pv,nx); p.appendChild(nav);
  function apply(){
    const x=HEAD[hi], a=ACC[ai];
    R.classList.toggle('hf-on',!!x.f);
    if(x.f){R.style.setProperty('--hf',"'"+x.f+"'");R.style.setProperty('--hfw',x.w||400);R.style.setProperty('--hfl',x.l||'-.01em');R.style.setProperty('--hfz',x.z||1)}
    R.classList.toggle('hf-nocaps',!!(x.f&&x.t==='none')); R.classList.toggle('hs-on',!!(x.f&&x.sub));
    R.classList.toggle('af-on',!!a.f);
    if(a.f){R.style.setProperty('--af',"'"+a.f+"'");R.style.setProperty('--afz',a.z||'.78em')}
    hb.forEach((b,i)=>b.classList.toggle('on',i===hi)); ab.forEach((b,i)=>b.classList.toggle('on',i===ai));
    set('lm-hf',x.n); set('lm-af',a.n);
    window.dispatchEvent(new Event('resize'));
  }
  const add=()=>{document.body.appendChild(p); apply();};
  if(document.body) add(); else addEventListener('DOMContentLoaded',add);
})();

/* service titles: give every r a little room before the next letter (used with the wide heading font) */
document.querySelectorAll('.svc-item h3').forEach(h => {
  const walk = n => [...n.childNodes].forEach(k => {
    if (k.nodeType === 3 && /r(?=\S)/i.test(k.nodeValue)){ const f = document.createDocumentFragment();
      k.nodeValue.split(/(\s+)/).forEach(w => { if (!w) return;
        if (!/r(?=\S)/i.test(w)){ f.appendChild(document.createTextNode(w)); return; }
        const nw = document.createElement('span'); nw.className = 'nw';
        w.split(/(r(?=\S))/i).forEach(t => { if (!t) return; if (/^r$/i.test(t)){ const s = document.createElement('span'); s.className = 'kr'; s.textContent = t; nw.appendChild(s); } else nw.appendChild(document.createTextNode(t)); });
        f.appendChild(nw); });
      n.replaceChild(f, k); }
    else if (k.nodeType === 1) walk(k); });
  walk(h);
});

/* the name beside the small logo (two lines), shown once the logo has landed */
{ const lg = document.getElementById('logo');
  if (lg && !lg.querySelector('.lm-word')){ const w = document.createElement('span'); w.className = 'lm-word'; w.setAttribute('aria-hidden', 'true');
    ['lora', 'maly'].forEach(t => { const b = document.createElement('b'); b.textContent = t; w.appendChild(b); }); lg.appendChild(w); } }

/* ---------- contact pop-up (12-01 17:11): every "Contact" link opens phone / email / WhatsApp ---------- */
(() => {
  const C = { phone: '972506763066', email: 'larisamalyd@gmail.com' };  // phone in international form, digits only, e.g. 9725XXXXXXXX
  const digits = C.phone.replace(/\D/g, '');
  const telTxt = digits ? '+' + digits.replace(/^(972)(\d{2})(\d{3})(\d{4})$/, '$1 $2-$3-$4') : '+972 5X-XXX-XXXX';
  document.querySelectorAll('[data-c="wa"]').forEach(a => { a.href = 'https://wa.me/' + digits; a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-c="tel"]').forEach(a => a.href = 'tel:+' + digits);
  document.querySelectorAll('[data-c="mail"]').forEach(a => a.href = 'mailto:' + C.email);
  document.querySelectorAll('[data-c="telTxt"]').forEach(e => e.textContent = telTxt);
  document.querySelectorAll('[data-c="mailTxt"]').forEach(e => e.textContent = C.email);
  const pop = document.getElementById('cpop'); if (!pop) return;
  let last = null;
  const open = () => { last = document.activeElement; pop.hidden = false; requestAnimationFrame(() => pop.classList.add('on'));
    document.documentElement.classList.add('cpop-open'); setTimeout(() => pop.querySelector('.cpop-wa').focus({preventScroll:true}), 60); };
  const close = () => { pop.classList.remove('on'); document.documentElement.classList.remove('cpop-open');
    setTimeout(() => { pop.hidden = true; }, 420); if (last) last.focus({preventScroll:true}); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#contact"]');
    if (a) { e.preventDefault(); e.stopImmediatePropagation(); const mm = document.getElementById('mbtn');
      if (mm && mm.getAttribute('aria-expanded') === 'true') mm.click(); open(); return; }
    if (e.target.closest('[data-close]')) close();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); });
})();

/* achievements: a sideways swipe on the trackpad moves the story too, like scrolling down (12-01 17:21) */
{
  const sec = document.getElementById('milestones');
  if (sec) addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || matchMedia('(max-width: 820px)').matches) return;
    const r = sec.getBoundingClientRect(); if (r.top > 2 || r.bottom < innerHeight - 2) return;
    e.preventDefault(); scrollBy(0, e.deltaX * (e.deltaMode === 1 ? 32 : 1));
  }, { passive: false });
}

/* back-to-top button: reads the section behind it and takes the opposite colour (12-01 18:05) */
{
  const tt = document.getElementById('toTop'), secs = [...document.querySelectorAll('[data-tone]')];
  if (tt){ let last = '';
    const tick = () => { const r = tt.getBoundingClientRect(), y = r.top + r.height / 2; let tone = 'dark';
      for (const s of secs){ if (!s.offsetParent && getComputedStyle(s).position !== 'fixed') continue; const b = s.getBoundingClientRect(); if (b.top <= y && b.bottom > y) tone = s.dataset.tone; }
      if (tone !== last){ tt.classList.remove('tt-on-' + last); tt.classList.add('tt-on-' + tone); last = tone; } };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick(); }
}

/* hero opening (12-01 18:08): the small shapes start far outside the screen, never parked at the right edge;
   the dashed construction lines fly in from different places, bright at first, then settle to their quiet tone */
window.spawnFor = function(sl){
  return Math.random() < 0.6 ? { x: 2000 + Math.random() * 300, y: sl.y } : { x: sl.x, y: -320 - Math.random() * 200 };
};
{
  const paths = [...document.querySelectorAll('#linesG .sq')];
  paths.forEach((p, i) => {
    const a = (i * 137.5 + 40) * Math.PI / 180, r = 520 + (i % 3) * 180;
    p.style.setProperty('--fx', (Math.cos(a) * r).toFixed(0) + 'px'); p.style.setProperty('--fy', (Math.sin(a) * r).toFixed(0) + 'px');
    p.style.animationDelay = p.style.transitionDelay;
  });
}

/* small logo: "lora / maly" shows in two lines when the logo lands, then leaves and only the icon stays (12-01 18:10) */
{
  const R = document.documentElement; let tm = null, was = false;
  const sync = () => { const on = R.classList.contains('logo-in');
    if (on && !was){ R.classList.remove('lm-gone'); R.classList.add('lm-show'); clearTimeout(tm); tm = setTimeout(() => { R.classList.add('lm-gone'); R.classList.remove('lm-show'); }, 2600); }
    if (!on && was){ clearTimeout(tm); R.classList.remove('lm-show', 'lm-gone'); }
    was = on; };
  new MutationObserver(sync).observe(R, { attributes: true, attributeFilter: ['class'] }); sync();
}

/* handwrite switcher (12-01 18:15): Lora compares accent fonts; only the handwritten words change. To add a font: one line in AF. */
(() => {
  const AF = [
    { n: 'Borel', f: 'Borel', q: 'Borel', z: '1.05em', g: '.4em' },
    { n: 'Playwrite USA Traditional', f: 'Playwrite US Trad', q: 'Playwrite+US+Trad', z: '.92em' },
    { n: 'Playwrite Hrvatska', f: 'Playwrite HR', q: 'Playwrite+HR', z: '.92em' },
    { n: 'Lobster Two', f: 'Lobster Two', q: 'Lobster+Two:ital,wght@1,400;1,700', z: '1.12em', st: 'italic' },
    { n: 'Philosopher', f: 'Philosopher', q: 'Philosopher:ital,wght@0,400;0,700;1,400', z: '1.05em' },
    { n: 'Courgette', f: 'Courgette', q: 'Courgette', z: '1.1em' },
    { n: 'Playpen Sans', f: 'Playpen Sans', q: 'Playpen+Sans:wght@500', z: '1.05em' },
    { n: 'Merienda', f: 'Merienda', q: 'Merienda:wght@500', z: '1em' },
    { n: 'Leckerli One', f: 'Leckerli One', q: 'Leckerli+One', z: '1.05em' },
    { n: 'Sriracha', f: 'Sriracha', q: 'Sriracha', z: '1.1em' },
    { n: 'Pangolin', f: 'Pangolin', q: 'Pangolin', z: '1.1em' }
  ];
  const lk = document.createElement('link'); lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?' + AF.map(a => 'family=' + a.q).join('&') + '&display=swap'; document.head.appendChild(lk);
  const R = document.documentElement, get = k => { try { return localStorage.getItem(k) } catch(e){ return null } }, set = (k, v) => { try { localStorage.setItem(k, v) } catch(e){} };
  let cur = 0; /* 12-01 20:30: locked to Borel for everyone; old saved picks ignored */
  const box = document.createElement('div'); box.className = 'hw';
  const tg = document.createElement('button'); tg.className = 'hw-t'; tg.type = 'button'; tg.textContent = 'handwrite'; box.appendChild(tg);
  const list = document.createElement('div'); list.className = 'hw-l'; box.appendChild(list);
  const bs = AF.map((a, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = a.n; b.style.fontFamily = "'" + a.f + "',cursive"; if (a.st) b.style.fontStyle = a.st;
    b.onclick = () => { cur = i; apply(); }; list.appendChild(b); return b; });
  tg.onclick = () => box.classList.toggle('open');
  function apply(){ const a = AF[cur]; R.classList.add('af-on'); R.style.setProperty('--af', "'" + a.f + "'"); R.style.setProperty('--afz', a.z);
    R.style.setProperty('--afs', a.st || 'normal'); R.style.setProperty('--afg', a.g || '.06em'); R.dataset.hw = a.n; bs.forEach((b, i) => b.classList.toggle('on', i === cur)); tg.textContent = a.n; set('lm-hw', a.n);
    window.dispatchEvent(new Event('resize')); }
  const add = () => { document.body.appendChild(box); apply(); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', add); else add();
})();


/* Creative process starts on exactly the same left edge as the story rows, at every screen width (12-01 18:40) */
{
  const pp = document.querySelector('.pp-head'), key = document.querySelector('.bio-key');
  const align = () => { if (!pp || !key || innerWidth <= 820) return; pp.style.left = '';
    const d = key.getBoundingClientRect().left - pp.getBoundingClientRect().left;
    pp.style.left = (parseFloat(getComputedStyle(pp).left) + d / (parseFloat(getComputedStyle(pp).zoom) || 1)) + 'px'; };
  addEventListener('resize', align); addEventListener('load', align); if (document.fonts) document.fonts.ready.then(align); setTimeout(align, 800);
}

/* Kind words: arrows step one card, mouse drag, arrows dim at the ends */
(() => {
  const tr = document.getElementById('tmTrack'); if (!tr) return;
  const bs = [...document.querySelectorAll('.tm-b')];
  const step = () => { const c = tr.querySelector('.tm-card'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(tr).columnGap || 24) : 400; };
  bs.forEach(b => b.addEventListener('click', () => tr.scrollBy({ left: step() * +b.dataset.d, behavior: 'smooth' })));
  const upd = () => { bs[0].disabled = tr.scrollLeft < 4; bs[1].disabled = tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 4; };
  tr.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  let x0 = 0, s0 = 0, down = false, moved = false;
  tr.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = tr.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) { moved = true; tr.classList.add('drag'); } tr.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { const st = step(), i = Math.round(tr.scrollLeft / st); tr.classList.remove('drag'); tr.scrollTo({ left: i * st, behavior: 'smooth' }); } });
})();

/* Ask me anything chat: version D shell, behaviour ported from her original Design Area chat (12-01 21:30):
   her photo answers, answers reveal as if typed, chips with "N more" and a -/+ toggle, surprise dice inside the input row,
   thumbs feedback, Hebrew in Noto Sans Hebrew. */
{
const MAIL='larisamalyd@gmail.com', AV='assets/image-10.jpg';
const SAMPLE='\n\n**Sample text.** Lora writes the real answer.';
const KB=[
 {chip:'What do you design?',keys:['design','make','services','branding','brand','logo','website','motion','identity'],
  text:'Brands that need a whole visual language, not a single logo. Identity, websites, motion and art direction, made to work together as one piece.'+SAMPLE},
 {chip:'How does a project start?',keys:['start','begin','project','brief','work with','first step'],
  text:'With a conversation. You tell me where the brand is and where it wants to be, I come back with a direction before anything gets polished.'+SAMPLE},
 {chip:'What do clients say?',keys:['clients','say','testimonial','recommend','reviews','references','people'],
  text:'A few words from people I have worked with:',
  quotes:[['She is the full package, from UX and branding to high-level creative direction.','Ronen Chen, CEO, DoubleRo'],['A professional of the highest level: talented, responsible, full of initiative and creativity.','Robbie Kisos, Marketing Director, Yamit 2000']]},
 {chip:'Do you work in Hebrew?',keys:['hebrew','russian','language','english','israel'],
  text:'Hebrew, English and Russian. I think in all three, and design for all three, right to left included.'},
 {chip:'How can I reach you?',keys:['reach','contact','email','mail','call','hire'],
  text:'Write to me at '+MAIL+'. I answer myself, usually the same day.'},
 {chip:'What is your process?',hidden:1,keys:['process','method','methodology','steps','how do you work'],
  text:'Five steps: **Research, Concept, Creation, Evaluation, Refinement.** Research gives me perspective, experience informs the decisions, and creativity is where things get interesting.'},
 {chip:'What results have you delivered?',hidden:1,keys:['results','success','achievements','numbers','impact'],
  text:'A few I am proud of:\n**3×** revenue growth at ElephantStock.\n**Top 10** in Google\'s E-commerce Growth Lab.\n**2 months** from concept to launch for Partner Electric, and again for Critera.'},
 {chip:'Do you use AI in your work?',hidden:1,keys:['ai','artificial','generative','midjourney','film','video'],
  text:'Yes, as a tool in my hands: AI imagery, AI films and commercials, faster exploration. The ideas and the decisions stay mine.'+SAMPLE},
 {chip:'Which industries?',hidden:1,keys:['industry','industries','sector','clients','field','ecommerce','telecom','fintech'],
  text:'E-commerce, telecom, finance, food, medical and events. ElephantStock, Partner, Critera, Okinawa, Assaf Harofeh, the Israeli Salsa Congress and more.'},
 {chip:'How long does a project take?',hidden:1,keys:['long','time','timeline','deadline','fast','weeks','months'],
  text:'It depends on the scope. A full brand usually takes a few weeks; I have taken products from concept to launch in two months.'+SAMPLE},
 {chip:'What does it cost?',hidden:1,keys:['price','cost','budget','quote','pay','rate'],
  text:'Every project is different, so I price after a short conversation about what you need. Write to me: '+MAIL+SAMPLE}
];
const SURPRISE=['Selected Top 10 in Google\'s E-commerce Growth Lab.','I designed an e-commerce platform with 200,000+ products. I still can\'t look at an empty wall without scaling it.',
 'Partner Electric went from zero to launch in 2 months. Fast, intense, zero regrets.','ElephantStock tripled its revenue while I led its design.',
 'I have danced Latin on stage for over twenty years. Design and a routine run on the same things: timing, balance, structure.',
 'I think in English, Hebrew and Russian. Bad design frustrates me in all three.','Every shape on this site comes from one logo, taken apart. Many parts, one whole.',
 'Every answer in this chat was written by me in advance. You\'re reading preparation, not AI.'];
const FALLBACK=['You found the edge of my script. I like how you think. The unscripted version: '+MAIL,'That one deserves a real answer, not a written one. Write me: '+MAIL];
const $=s=>document.querySelector(s);
const panelEl=$('#askPanel'),stage=$('#ask'),thread=$('#askThread'),chips=$('#askChips'),q=$('#askQ'),tog=$('#askTog'),dice=$('#askDice');
let busy=false,started=false,bag=[];
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(new RegExp(MAIL.replace(/\./g,'\\.'),'g'),'<a href="mailto:'+MAIL+'">'+MAIL+'</a>').split(/\n\n+/).map(p=>'<p>'+p.replace(/\n/g,'<br>')+'</p>').join('');
const hexes='<span class="typing">'+'<svg viewBox="0 0 20.8 24.5"><use href="#askHex"/></svg>'.repeat(3)+'</span>';
const isHe=t=>/[֐-׿]/.test(t);
function follow(){thread.scrollTop=thread.scrollHeight}
function userMsg(t){const d=document.createElement('div');d.className='msg me';d.textContent=t;if(isHe(t))d.dir='rtl';thread.appendChild(d);follow()}
function botRow(){const r=document.createElement('div');r.className='bot-row';r.innerHTML='<span class="av"><img src="'+AV+'" alt="Lora"></span>';
  const b=document.createElement('div');b.className='msg bot';b.innerHTML=hexes;r.appendChild(b);thread.appendChild(r);follow();return b}
/* the answer is revealed as if typed, a few letters at a time, with a caret */
function typeIn(el,text,done){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.innerHTML=fmt(text);done();return}
  let i=0;(function step(){el.innerHTML=fmt(text.slice(0,i)).replace(/<\/p>$/,'<span class="caret"></span></p>');i+=3;follow();
    if(i<=text.length+2)setTimeout(step,14);else{el.innerHTML=fmt(text);done()}})();
}
function feedback(holder){
  const row=document.createElement('div');row.className='fb-row';
  row.innerHTML='<button class="fb" aria-label="Helpful"><svg viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></button><button class="fb" aria-label="Not helpful"><svg viewBox="0 0 24 24"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg></button>';
  const [up,dn]=row.querySelectorAll('.fb');
  const react=(a,b,pos)=>{a.classList.add('on');b.classList.add('dim');a.onclick=b.onclick=null;const n=document.createElement('span');n.className='fb-note';
    n.innerHTML=pos?'Noted, thanks!':'Fair. The unscripted me does better: <a href="mailto:'+MAIL+'">'+MAIL+'</a>';row.appendChild(n);follow()};
  up.onclick=()=>react(up,dn,true);dn.onclick=()=>react(dn,up,false);holder.appendChild(row);
}
function match(label){const low=label.toLowerCase();let best=null,sc=0;KB.forEach(k=>{const n=k.keys.filter(w=>new RegExp('\\b'+w+'\\b').test(low)).length;if(n>sc){sc=n;best=k}});return best}
function answer(label,entry){
  if(busy)return;busy=true;panelEl.classList.add('chatting');userMsg(label);
  let data=entry;
  if(!data){
    if(isHe(label))data={text:'עברית? כמובן :) כאן אני עונה באנגלית, אבל במייל אפשר לכתוב לי בכל שפה: '+MAIL,he:1};
    else if(/[Ѐ-ӿ]/.test(label))data={text:'Да, я говорю по-русски :) Here I answer in English, but write me in any language: '+MAIL};
    else data=match(label)||{text:FALLBACK[Math.floor(Math.random()*FALLBACK.length)]};
  }
  const b=botRow();if(data.he)b.dir='rtl';
  setTimeout(()=>{b.innerHTML='';const p=document.createElement('div');b.appendChild(p);
    typeIn(p,data.text,()=>{
      if(data.quotes)data.quotes.forEach((x,i)=>setTimeout(()=>{const d=document.createElement('div');d.className='quote';d.innerHTML=esc(x[0])+'<i>'+esc(x[1])+'</i>';b.appendChild(d);follow()},i*260));
      setTimeout(()=>{feedback(b);follow();busy=false},data.quotes?data.quotes.length*260:0);
    });
  },Math.min(1000,450+data.text.length*1.5));
}
/* chips: the first five, then "N more"; the -/+ button folds them away */
const main=KB.filter(k=>!k.hidden),extra=KB.filter(k=>k.hidden);
const chip=(k,i)=>'<button type="button" class="chip" style="animation-delay:'+(.45+i*.07)+'s" data-i="'+KB.indexOf(k)+'">'+k.chip+'</button>';
function drawChips(open){chips.innerHTML=main.map(chip).join('')+(open?extra.map((k,i)=>chip(k,i)).join(''):'')+'<button type="button" class="chip more" data-more="1" aria-expanded="'+(open?'true':'false')+'">'+(open?'less':extra.length+' more')+'</button>'}
drawChips(false);
chips.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;if(b.dataset.more){drawChips(b.getAttribute('aria-expanded')!=='true');return}const k=KB[b.dataset.i];answer(k.chip,k)});
tog.addEventListener('click',()=>{const c=panelEl.classList.toggle('chips-off');tog.setAttribute('aria-expanded',String(!c));tog.setAttribute('aria-label',c?'Show questions':'Hide questions')});
/* surprise dice: sparkle burst, then a random fact, no repeats until all are used */
function burst(){for(let i=0;i<12;i++){const s=document.createElement('span');s.className='spark';s.textContent=Math.random()<.5?'✦':'✧';const a=Math.random()*Math.PI*2,d=30+Math.random()*36;
  s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');dice.appendChild(s);s.addEventListener('animationend',()=>s.remove())}}
dice.addEventListener('click',()=>{burst();if(!bag.length)bag=[...SURPRISE].sort(()=>Math.random()-.5);answer('Surprise me',{text:bag.pop()})});
q.addEventListener('input',()=>{q.dir=isHe(q.value)?'rtl':'ltr'});
$('#askForm').addEventListener('submit',e=>{e.preventDefault();const v=q.value.trim();if(!v){q.placeholder='Waiting for your question, I’m all ears :)';setTimeout(()=>q.placeholder='Write a question…',3000);return}q.value='';q.dir='ltr';answer(v)});
function open(){stage.classList.add('open');document.documentElement.classList.add('ask-open');
  if(!started){started=true;setTimeout(()=>{const b=botRow();setTimeout(()=>{b.innerHTML='';const p=document.createElement('div');b.appendChild(p);typeIn(p,"Hi, I'm Lora. Well, the version of me that answers at any hour.\nEvery answer here I wrote myself. Pick a question or type your own.",()=>{})},600)},350);
    setTimeout(()=>{dice.classList.add('in');setTimeout(burst,650)},900)}
  setTimeout(()=>{if(innerWidth>600)q.focus({preventScroll:true})},700)}
function close(){stage.classList.remove('open');document.documentElement.classList.remove('ask-open')}
$('#askEd').addEventListener('click',open);
$('#askX').addEventListener('click',close);
addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('open'))close()});
const ready=()=>stage.classList.add('ready');setTimeout(ready,5200);addEventListener('scroll',()=>{if(scrollY>innerHeight*.6)ready()},{passive:true});
}


/* kind words: temporary quote-mark picker; AI button follows the back-to-top colours */
(() => {
  const sec = document.getElementById('words'), qp = document.getElementById('tmQp');
  if (sec && qp) {
    const set = n => { for (let i = 1; i < 6; i++) sec.classList.toggle('q' + i, i == n); qp.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.q == n)); };
    qp.addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.q); });
    set(2);
  }
  const tt = document.getElementById('toTop'), ask = document.getElementById('ask');
  if (tt && ask) {
    const sync = () => ask.classList.toggle('on-light', tt.classList.contains('tt-on-aqua') || tt.classList.contains('tt-on-light'));
    new MutationObserver(sync).observe(tt, { attributes: true, attributeFilter: ['class'] }); sync();
  }
})();

/* statement stair: the tall d of "driven" rises into the middle of the N of "beyond" (Lora 12-01 19:20) */
(() => {
  const p = document.querySelector('#stmtQ p'); if (!p || true) return;   /* 12-01 21:45: off, Lora wants the two lines centred one under the other */
  const a = p.querySelector('.sq-a'), b = p.querySelector('.serif'), dr = p.querySelector('.sq-dr'); if (!a || !b || !dr) return;
  const charRect = (el, idx) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, k = idx;
    while ((n = w.nextNode())) { if (k < n.nodeValue.length) { const r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + 1); return r.getBoundingClientRect(); } k -= n.nodeValue.length; } return null; };
  const fit = () => {
    b.style.marginLeft = '0px';
    const nR = charRect(a, a.textContent.indexOf('n')), dR = charRect(dr, 0); if (!nR || !dR) return;
    const target = nR.left + nR.width / 2, dAsc = dR.left + dR.width * 0.72;
    const z = parseFloat(getComputedStyle(p).zoom) || 1;
    b.style.marginLeft = Math.max(0, target - dAsc) / z + 'px';
  };
  addEventListener('resize', fit); addEventListener('load', fit); document.fonts && document.fonts.ready.then(fit); setTimeout(fit, 900); setTimeout(fit, 2500); fit();
})();

/* heading stairs (12-01 19:25): kind/words ends at the D; works' k starts right after selected's d */
(() => {
  const charLeft = (el, ch) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const i = n.nodeValue.indexOf(ch); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect().left; } } return null; };
  const inkRight = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().right; };
  const inkLeft = el => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().left; };
  const fit = () => {
    const tm = document.querySelector('.tm-head'); if (tm) { const a = tm.querySelector('.l1'), b = tm.querySelector('.serif');
      b.style.marginLeft = '0px'; const z = parseFloat(getComputedStyle(tm).zoom) || 1; const r = document.createRange(); r.selectNodeContents(b);
      const off = inkRight(a) - r.getBoundingClientRect().right; b.style.marginLeft = Math.max(0, off) / z + 'px'; }
    const st = document.querySelector('.sel-title'); if (st && innerWidth > 820) { const a = st.querySelector('span:first-child'), b = st.querySelector('.serif');
      b.style.marginLeft = '0px'; const z = parseFloat(getComputedStyle(st).zoom) || 1; const k = charLeft(b, 'k');
      if (k != null) b.style.marginLeft = Math.max(0, inkRight(a) - k + innerWidth * .003) / z + 'px'; }
    else if (st) st.querySelector('.serif').style.marginLeft = '';
  };
  addEventListener('resize', fit); addEventListener('load', fit); document.fonts && document.fonts.ready.then(fit); setTimeout(fit, 900); setTimeout(fit, 2600); fit();
})();

/* 12-01 21:40 Still / Moving / Interactive: each third of the scroll lights the next word */
(() => { const w = document.getElementById('work'), t = document.getElementById('workTitle'); if (!w || !t || innerWidth <= 820) return;
  const sp = [...t.querySelectorAll('h2 > span')]; t.classList.add('steps');
  const upd = () => { const r = w.getBoundingClientRect(), span = r.height - innerHeight, p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    const k = Math.min(sp.length - 1, Math.floor(p * sp.length * 1.15)); sp.forEach((s, i) => s.classList.toggle('on', i === k)); };
  addEventListener('scroll', upd, { passive: true }); upd(); })();


/* ---------- footer A (Lora 12-01 21:40): dashed golden lines draw, the aqua hexagon flies in on a spring,
   the logo assembles piece by piece, "let's talk." and the contact lines step in ---------- */
{
  const f = document.getElementById('contact');
  if (f && f.classList.contains('ftA')) {
    f.querySelectorAll('.fa-logo path').forEach((p, i) => p.style.setProperty('--i', i));
    f.querySelectorAll('.fa-l1, .fa-l2').forEach(el => { const t = el.textContent; el.textContent = '';
      [...t].forEach((ch, i) => { const s = document.createElement('i'); s.textContent = ch; s.style.setProperty('--i', i); el.appendChild(s); }); });
    f.querySelectorAll('.fa-info > *').forEach((el, i) => el.style.setProperty('--i', i));
    if (reduced) f.classList.add('in');
    else new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) f.classList.add('in'); else if (e.boundingClientRect.top > 0) f.classList.remove('in'); }), { threshold: 0.3 }).observe(f);
    /* the hexagon leans a little toward the pointer, with a soft spring */
    const hw = f.querySelector('.fa-hexwrap'); let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, on = false;
    if (matchMedia('(pointer: fine)').matches && !reduced) {
      f.addEventListener('pointermove', e => { const r = f.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; if (!on) { on = true; requestAnimationFrame(tick); } });
      f.addEventListener('pointerleave', () => { tx = ty = 0; });
      function tick(){ vx = (vx + (tx - x) * .06) * .82; vy = (vy + (ty - y) * .06) * .82; x += vx; y += vy;
        hw.style.setProperty('--px', (x * 26).toFixed(2) + 'px'); hw.style.setProperty('--py', (y * 20).toFixed(2) + 'px'); hw.style.setProperty('--pr', (x * 4).toFixed(2) + 'deg');
        if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) > .0005) requestAnimationFrame(tick); else on = false; }
    }
  }
}

/* ================= 12-01 22:30 mobile pass ================= */
/* phones: selected works slide in from the side as you scroll, each card has a clear "View project" button */
{
  const mq = matchMedia('(max-width: 820px), (pointer: coarse)'), sec = document.getElementById('works'), st = document.getElementById('selSticky');
  if (sec && st && mq.matches) {
    const FILLS = [['#3a2a22', 'hex'], ['#9fdcd5', 'arch', true], ['#2b1f19', 'hexv'], ['#f3efe8', 'vnotch', true], ['#393635', 'archs']];
    const rail = document.createElement('div'); rail.className = 'sel-rail';
    for (let i = 0; i < 12; i++) { const f = FILLS[i % 5], a = document.createElement('a');
      a.className = 'sel-mc' + (f[2] ? ' dark' : ''); a.href = '#works'; a.style.background = f[0];
      a.innerHTML = shapeSvg(f[1]) + '<span class="mc-n">' + String(i + 1).padStart(2, '0') + ' · Category</span><div><p class="mc-t">Project title</p><span class="mc-go">View project <i>&rarr;</i></span></div>';
      const p = a.querySelector('svg path'); if (p) p.setAttribute('fill', f[2] ? '#3a2a22' : '#f3efe8');
      rail.appendChild(a); }
    const prog = document.createElement('div'); prog.className = 'sel-prog';
    prog.innerHTML = '<span class="cnt">01 / 12</span><span class="bar"><i></i></span><span class="hint">scroll</span>';
    st.appendChild(rail); st.appendChild(prog);
    const cnt = prog.querySelector('.cnt'); let travel = 0;
    const size = () => { travel = Math.max(0, rail.scrollWidth - innerWidth); sec.style.setProperty('--selH', (travel * 1.25 + innerHeight * 1.2) + 'px'); };
    const run = () => { const r = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight;
      const t = span > 0 ? Math.min(1, Math.max(0, (-r.top - innerHeight * .1) / (span - innerHeight * .1))) : 0;
      rail.style.transform = 'translate3d(' + (-t * travel).toFixed(1) + 'px,0,0)'; prog.style.setProperty('--sp', t.toFixed(3));
      cnt.textContent = String(Math.min(12, 1 + Math.round(t * 11))).padStart(2, '0') + ' / 12'; };
    size(); run(); addEventListener('resize', () => { size(); run(); }); addEventListener('scroll', run, { passive: true });
  }
}
/* phones: my approach as rows that slide in from the sides */
{
  const ci = document.getElementById('intel');
  if (ci && matchMedia('(max-width: 820px)').matches) {
    const D = [['Creativity', 'Original Ideas · Concept Development · Creative Solutions', 'hex'], ['Strategy', 'Market Research · Visual Research · Brand Positioning', 'vnotch'],
      ['Craft', 'Art Direction · Visual Precision · Artistic Expression', 'arch'], ['Expertise', 'Design & Technology · Creative Production · Professional Experience', 'hexv']];
    const ul = document.createElement('ul'); ul.className = 'ci-rows';
    D.forEach((d, i) => { const li = document.createElement('li'); li.className = 'ci-row';
      li.innerHTML = shapeSvg(d[2]) + '<span class="n">0' + (i + 1) + '</span><b>' + d[0] + '</b><span>' + d[1] + '</span>'; ul.appendChild(li); });
    const all = document.createElement('li'); all.className = 'ci-row all';
    all.innerHTML = shapeSvg('hex') + '<span class="n">TOGETHER</span><b class="serif">creative intelligence</b><span>Four strengths, one whole.</span>'; ul.appendChild(all);
    ci.querySelector('.ci-sticky').appendChild(ul);
    ul.querySelectorAll('svg').forEach(s => s.removeAttribute('style'));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 }); ul.querySelectorAll('.ci-row').forEach(r => io.observe(r));
  }
}
/* phones: the bold block closes into her hexagon and then lets go, no empty screen with a "drag" hint */
{
  const w = document.getElementById('boldScroll'), s = document.getElementById('boldSection');
  if (w && s && matchMedia('(max-width: 820px), (pointer: coarse)').matches) {
    const f = () => { const r = w.getBoundingClientRect(), res = r.height - innerHeight, raw = res > 0 ? Math.min(1, Math.max(0, -r.top / res)) : 0;
      s.style.opacity = (1 - Math.min(1, Math.max(0, (raw - .8) / .2))).toFixed(3); };
    addEventListener('scroll', f, { passive: true }); f();
  }
}

/* ================= 12-02 Works: first card is the Critera case (photo + logo from the Achievements block, no new files) ================= */
{
  const src = document.querySelector('.co-cr .co-img img'), logo = document.querySelector('.co-logo-cr img');
  const CASE = { url: 'critera/', title: 'Critera', line: 'Business lending meets AI', cat: 'Case study' };
  const fill = (el, numSel) => {
    if (!el || !src) return; el.classList.add('case'); el.style.background = '#2c2522';
    const pic = document.createElement('img'); pic.className = 'case-img'; pic.src = src.src; pic.alt = ''; pic.setAttribute('aria-hidden', 'true');
    const lg = document.createElement('span'); lg.className = 'case-logo'; if (logo) lg.innerHTML = '<img src="' + logo.src + '" alt="Critera">';
    el.prepend(pic); el.prepend(lg);
    const sh = el.querySelector(':scope > svg'); if (sh) sh.remove();
    const ln = document.createElement('span'); ln.className = 'case-line'; ln.textContent = CASE.line;
    const name = el.querySelector('.c-name, .mc-t'); if (name){ name.textContent = CASE.title; name.after(ln); }
    const cat = el.querySelector(numSel); if (cat) cat.textContent = '01 · ' + CASE.cat;
  };
  fill(document.querySelectorAll('#worldBack .orbit-card')[5], '.c-cat');
  const mc = document.querySelector('.sel-rail .sel-mc'); fill(mc, '.mc-n'); if (mc){ mc.href = CASE.url; mc.classList.remove('dark'); }
  /* desktop sphere: once the Critera card is open (focused), a click on it (View Project) opens the case; a click outside still closes it */
  document.addEventListener('pointerup', e => {
    const oc = document.querySelector('.orbit-card.case.is-focus'); if (!oc) return;
    const r = oc.getBoundingClientRect();
    if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) location.href = CASE.url;
  }, true);
}

/* ===== shared fixes (both designs) ===== */
/* the chrome leaves while you read down and comes back when you scroll up */
{
  let ly = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY, past = y > innerHeight * 0.85;
    if (!past) root.classList.remove('chrome-hide');
    else if (y > ly + 3) root.classList.add('chrome-hide');
    else if (y < ly - 3) root.classList.remove('chrome-hide');
    ly = y;
  }, { passive: true });
}
/* every heading moves: each word rises out of its own mask; paragraphs come in word by word */
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('wm-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  const split = (el, kind, step, cap) => {
    let n = 0;
    const walk = node => [...node.childNodes].forEach(k => {
      if (k.nodeType === 3){
        if (!k.nodeValue.trim()) return;
        const f = document.createDocumentFragment();
        k.nodeValue.split(/(\s+)/).forEach(w => {
          if (!w) return; if (/^\s+$/.test(w)){ f.appendChild(document.createTextNode(' ')); return; }
          const m = document.createElement('span'), u = document.createElement('i'); m.className = kind; u.textContent = w;
          u.style.transitionDelay = Math.min(cap, n++ * step).toFixed(3) + 's'; m.appendChild(u); f.appendChild(m);
        });
        node.replaceChild(f, k);
      } else if (k.nodeType === 1 && !/^(svg|SVG)$/.test(k.tagName) && !k.classList.contains('wmask') && !k.classList.contains('z')) walk(k);
    });
    walk(el); io.observe(el);
  };
  const SKIP = '#mfHead, #invH, .ty-row, .bio-text, .bio-text *, .bio-key, .work-box, .work-box *, .contact-ball *, .bold-hint *, .marq *, .proc-fig *, .gal *, .orbit-card *, .r2-row *, .htrack *';
  document.querySelectorAll('.lbl, h2, h3, .cli-intro, .sel-head p, .ms-row p, .contact-info h2, .stmt-q p, .stmt-q cite, #invP, .site-foot div, .proc-copy p, .svc-item p')
    .forEach(el => { if (el.matches(SKIP) || el.closest('.wmask')) return; const head = /^H[1-3]$/.test(el.tagName) || el.classList.contains('lbl');
      split(el, head ? 'wm' : 'wp', head ? 0.05 : 0.012, head ? 0.6 : 0.9); });
}
/* creative process: five steps on a circle, joined either as a five-sided figure or around the ring */
function buildProcess(host, mode){
  const STEPS = ['Research', 'Concept Development', 'Creation', 'Evaluation', 'Refinement'], SHP = ['hex', 'hexv', 'arch', 'vnotch', 'archs'];
  const S = 520, C = S / 2, R = S * 0.33, svg = mk('svg', { viewBox: '0 0 ' + S + ' ' + S }, host);
  mk('circle', { class: 'proc-ring', cx: C, cy: C, r: R }, svg);
  const pts = STEPS.map((s, i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [C + Math.cos(a) * R, C + Math.sin(a) * R, a]; });
  const edges = pts.map((p, i) => { const q = pts[(i + 1) % 5];
    if (mode === 'penta') return mk('path', { class: 'proc-edge', d: 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) }, svg);
    return mk('path', { class: 'proc-edge', d: 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) }, svg); });
  edges.forEach(e => { const L = e.getTotalLength(); e.style.strokeDasharray = L; e.style.strokeDashoffset = L; e.__L = L; });
  const mid = mk('g', {}, svg);
  const t1 = mk('text', { class: 'proc-mid', x: C, y: C - 4 }, mid); t1.textContent = 'Creative Direction';
  const t1b = mk('text', { class: 'proc-mid', x: C, y: C + 16 }, mid); t1b.textContent = '& Human Judgment';
  const t2 = mk('text', { class: 'proc-sub', x: C, y: C + 42 }, mid); t2.textContent = 'AI-assisted throughout';
  const nodes = pts.map((p, i) => {
    const g = mk('g', { class: 'proc-node', transform: 'translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ') scale(0)' }, svg), sh = SH[SHP[i]], k = 34 / Math.max(sh.w, sh.h);
    const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-sh.c[0]) + ',' + (-sh.c[1]) + ')' }, g); sh.d.forEach(d => mk('path', { d }, inner));
    const out = 1.32, lx = C + Math.cos(p[2]) * R * out, ly = C + Math.sin(p[2]) * R * out, anchor = Math.abs(Math.cos(p[2])) < 0.2 ? 'middle' : Math.cos(p[2]) > 0 ? 'start' : 'end';
    const num = mk('text', { class: 'proc-num', x: lx.toFixed(1), y: (ly - 10).toFixed(1), 'text-anchor': anchor, opacity: 0 }, svg); num.textContent = '0' + (i + 1);
    const lb = mk('text', { class: 'proc-lbl', x: lx.toFixed(1), y: (ly + 8).toFixed(1), 'text-anchor': anchor, opacity: 0 }, svg); lb.textContent = STEPS[i];
    return { g, p, num, lb, s: 0, v: 0 };
  });
  let t0 = null, last = performance.now();
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && t0 === null) t0 = performance.now(); }), { threshold: 0.35 });
  io.observe(host);
  (function frame(now){
    const dt = Math.min(0.033, (now - last) / 1000); last = now;
    if (t0 !== null){
      const s = (now - t0) / 1000;
      nodes.forEach((n, i) => {   // each step pops in on a spring, in order, then the line to the next one draws
        const want = s > 0.2 + i * 0.32 ? 1 : 0; n.v += (-190 * (n.s - want) - 16 * n.v) * dt; n.s += n.v * dt;
        n.g.setAttribute('transform', 'translate(' + n.p[0].toFixed(1) + ',' + n.p[1].toFixed(1) + ') scale(' + Math.max(0, n.s).toFixed(3) + ')');
        const o = clamp01((s - 0.3 - i * 0.32) / 0.4); n.num.setAttribute('opacity', o.toFixed(3)); n.lb.setAttribute('opacity', o.toFixed(3));
        const e = edges[i], u = clamp01((s - 0.35 - i * 0.32) / 0.45); e.style.strokeDashoffset = (e.__L * (1 - smooth(u))).toFixed(1);
      });
      // then the work keeps going round: the current step lights up in turn
      const cur = s > 2.4 ? Math.floor((s - 2.4) / 1.3) % 5 : -1;
      nodes.forEach((n, i) => n.g.classList.toggle('is-on', i === cur));
      mid.style.opacity = clamp01((s - 1.6) / 0.6);
    }
    requestAnimationFrame(frame);
  })(performance.now());
}

/* the hexagon cursor steps aside over the menus, so it never trails across them */
addEventListener('pointermove', e => { const t = e.target;
  const over = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width && e.clientX > r.left - 6 && e.clientX < r.right + 6 && e.clientY > r.top - 6 && e.clientY < r.bottom + 6; };
  const off = !!(t && t.closest && t.closest('.sbar, .mbtn, .mmenu')) || over(document.querySelector('.chrome .nav')) || over(document.querySelector('.sbar'));
  document.documentElement.classList.toggle('cur-off', off); }, { passive: true });

if (window.Lenis && !reduced){
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', checkDock);
  (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(0);
}
}
