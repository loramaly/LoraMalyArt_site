{
/* ================= CONFIG: the knobs ================= */
const CONFIG = {
  photo: 'assets/img/hero-photo.webp',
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
[phA, phB].forEach(p => p.style.setProperty('--photo', 'url(' + new URL(CONFIG.photo, document.baseURI).href + ')'));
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
  later((light ? 0.1 : 1.9) + 1.7, () => life(light ? 4 : 6, true));
}
/* 12-05 Lora: more happening on arrival. After her five shapes land, more parts run in along the golden grid,
   the squares they touch light up aqua, then they leave or are absorbed into the logo; it repeats quietly while
   the hero is on screen. Shapes also step aside from the mouse. */
const farFrom = sl => Math.random() < 0.6 ? { x: 2100, y: sl.y } : { x: sl.x, y: -480 };
function life(n, first){
  const free = SLOTS.slice().sort(() => Math.random() - 0.5);
  if (first) SQ.forEach((q, i) => { if (q.w < 700 && q.x > 800 && i % 3 === 0) later(0.1 + i * 0.09, () => trace(q, 0.5 + q.w / 900)); });
  for (let i = 0; i < n; i++){ const sl = free[i % free.length]; addExtra(farFrom(sl), sl, 0.05 + i * (first ? 0.11 : 0.22), i % 3 === 0 ? 'absorb' : 'away'); }
}
setInterval(() => {
  if (document.hidden || docked || flying || introT === null || clickT0 !== null || !root.classList.contains('built')) return;
  if (scrollY > innerHeight * 0.4 || extras.length > 3) return;
  life(2 + Math.floor(Math.random() * 2), false);
}, 5200);
const PM = { x: -999, y: -999, on: false };
hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (e.target.closest && e.target.closest('.foot')) { PM.on = false; return; } const r = hero.getBoundingClientRect(); PM.x = (e.clientX - r.left - offX) / S; PM.y = (e.clientY - r.top - offY) / S; PM.on = true; });
hero.addEventListener('pointerleave', () => { PM.on = false; });
function dodge(p, dt){
  if (sats.includes(p)) return;   /* her five shapes stay home; only the passing parts step aside */
  if (!PM.on) { if (p.dx){ p.dx *= Math.exp(-dt * 4); p.dy *= Math.exp(-dt * 4); } return; }
  const R = 150, ax = p.x + (p.dx || 0), ay = p.y + (p.dy || 0), dx = ax - PM.x, dy = ay - PM.y, d = Math.hypot(dx, dy);
  const want = d < R && d > 0.1 ? (R - d) * 0.75 : 0;
  const tx = want ? dx / d * want : 0, ty = want ? dy / d * want : 0;
  p.dx = (p.dx || 0) + (tx - (p.dx || 0)) * Math.min(1, dt * 7); p.dy = (p.dy || 0) + (ty - (p.dy || 0)) * Math.min(1, dt * 7);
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
  const L = 5233.2958984375, N = 1800, pts = [], _P = [960.49,1493.98,961.24,1491.21,963.3,1489.2,966.09,1488.51,968.84,1489.33,970.8,1491.43,971.43,1494.24,970.97,1497.1,969.79,1499.75,967.95,1501.99,965.58,1503.66,962.86,1504.66,959.97,1504.91,957.09,1504.56,954.31,1503.71,951.73,1502.39,949.42,1500.62,947.46,1498.48,945.91,1496.03,944.81,1493.34,944.2,1490.5,944.1,1487.6,944.35,1484.71,944.9,1481.85,945.76,1479.08,946.9,1476.41,948.32,1473.87,950,1471.5,951.93,1469.32,954.07,1467.36,956.41,1465.64,958.92,1464.18,961.57,1462.99,964.34,1462.09,967.18,1461.48,970.07,1461.18,972.98,1461.18,975.88,1461.38,978.76,1461.77,981.6,1462.35,984.41,1463.12,987.15,1464.07,989.83,1465.21,992.42,1466.52,994.93,1467.99,997.33,1469.64,999.61,1471.43,1001.77,1473.38,1003.8,1475.46,1005.68,1477.68,1007.41,1480.01,1008.99,1482.45,1010.39,1485,1011.63,1487.63,1012.69,1490.34,1013.57,1493.11,1014.26,1495.93,1014.76,1498.79,1015.07,1501.68,1015.19,1504.59,1015.14,1507.49,1014.98,1510.4,1014.7,1513.29,1014.29,1516.17,1013.78,1519.03,1013.14,1521.87,1012.39,1524.68,1011.53,1527.45,1010.55,1530.19,1009.46,1532.89,1008.26,1535.53,1006.96,1538.13,1005.55,1540.68,1004.04,1543.16,1002.43,1545.58,1000.72,1547.93,998.91,1550.21,997.01,1552.41,995.03,1554.53,992.96,1556.58,990.81,1558.53,988.58,1560.4,986.27,1562.17,983.9,1563.84,981.46,1565.42,978.95,1566.9,976.39,1568.27,973.77,1569.54,971.11,1570.7,968.4,1571.75,965.64,1572.69,962.86,1573.51,960.04,1574.23,957.19,1574.82,954.32,1575.3,951.44,1575.66,948.54,1575.9,945.64,1576.02,942.73,1576.03,939.82,1575.96,936.92,1575.82,934.02,1575.6,931.13,1575.31,928.24,1574.94,925.37,1574.51,922.51,1574,919.66,1573.42,916.83,1572.76,914.01,1572.04,911.22,1571.24,908.44,1570.38,905.69,1569.44,902.96,1568.43,900.26,1567.36,897.58,1566.22,894.94,1565.01,892.33,1563.73,889.75,1562.39,887.21,1560.98,884.7,1559.51,882.23,1557.97,879.8,1556.38,877.41,1554.72,875.06,1553,872.76,1551.23,870.51,1549.39,868.3,1547.5,866.14,1545.56,864.03,1543.56,861.97,1541.51,859.96,1539.4,858.01,1537.25,856.11,1535.05,854.27,1532.8,852.48,1530.5,850.76,1528.16,849.09,1525.78,847.48,1523.36,845.94,1520.89,844.46,1518.39,843.04,1515.85,841.69,1513.28,840.41,1510.67,839.19,1508.03,838.03,1505.36,836.95,1502.67,835.93,1499.94,834.99,1497.19,834.11,1494.42,833.3,1491.63,832.57,1488.82,831.9,1485.98,831.31,1483.14,830.79,1480.28,830.34,1477.41,829.97,1474.52,829.67,1471.63,829.44,1468.73,829.29,1465.83,829.2,1462.92,829.19,1460.02,829.23,1457.11,829.32,1454.2,829.45,1451.3,829.63,1448.4,829.85,1445.5,830.12,1442.6,830.43,1439.71,830.79,1436.83,831.19,1433.95,831.64,1431.07,832.13,1428.21,832.67,1425.35,833.25,1422.5,833.88,1419.66,834.55,1416.84,835.26,1414.02,836.02,1411.21,836.82,1408.42,837.67,1405.64,838.56,1402.87,839.49,1400.11,840.47,1397.37,841.48,1394.65,842.54,1391.94,843.65,1389.25,844.79,1386.58,845.98,1383.93,847.21,1381.29,848.47,1378.68,849.78,1376.08,851.13,1373.51,852.52,1370.95,853.95,1368.42,855.42,1365.91,856.93,1363.43,858.48,1360.96,860.06,1358.53,861.69,1356.11,863.35,1353.73,865.04,1351.37,866.78,1349.03,868.55,1346.73,870.36,1344.45,872.2,1342.2,874.07,1339.98,875.99,1337.79,877.93,1335.63,879.91,1333.5,881.92,1331.4,883.97,1329.33,886.04,1327.3,888.15,1325.3,890.29,1323.33,892.46,1321.39,894.66,1319.49,896.89,1317.62,899.14,1315.79,901.43,1314,903.74,1312.24,906.09,1310.51,908.45,1308.83,910.85,1307.18,913.27,1305.56,915.71,1303.99,918.18,1302.45,920.67,1300.96,923.19,1299.5,925.73,1298.08,928.29,1296.7,930.87,1295.36,933.47,1294.07,936.09,1292.81,938.73,1291.59,941.39,1290.42,944.07,1289.29,946.76,1288.2,949.48,1287.15,952.2,1286.14,954.95,1285.18,957.7,1284.26,960.48,1283.38,963.26,1282.55,966.06,1281.76,968.87,1281.01,971.69,1280.31,974.52,1279.65,977.36,1279.04,980.22,1278.47,983.08,1277.94,985.94,1277.46,988.82,1277.03,991.7,1276.64,994.59,1276.29,997.48,1276,1000.37,1275.74,1003.27,1275.53,1006.18,1275.37,1009.08,1275.25,1011.99,1275.18,1014.89,1275.15,1017.8,1275.16,1020.71,1275.2,1023.62,1275.27,1026.52,1275.36,1029.43,1275.49,1032.33,1275.64,1035.23,1275.82,1038.13,1276.03,1041.03,1276.26,1043.92,1276.53,1046.82,1276.82,1049.71,1277.14,1052.59,1277.48,1055.48,1277.86,1058.36,1278.26,1061.23,1278.69,1064.1,1279.15,1066.97,1279.64,1069.83,1280.15,1072.69,1280.69,1075.54,1281.26,1078.38,1281.86,1081.22,1282.48,1084.06,1283.14,1086.88,1283.81,1089.7,1284.52,1092.52,1285.25,1095.32,1286.01,1098.12,1286.8,1100.91,1287.62,1103.69,1288.46,1106.47,1289.33,1109.24,1290.22,1111.99,1291.14,1114.74,1292.09,1117.48,1293.07,1120.21,1294.07,1122.93,1295.1,1125.64,1296.15,1128.34,1297.23,1131.03,1298.34,1133.71,1299.47,1136.37,1300.63,1139.03,1301.81,1141.67,1303.02,1144.3,1304.26,1146.92,1305.52,1149.53,1306.8,1152.13,1308.11,1154.71,1309.45,1157.28,1310.81,1159.83,1312.19,1162.38,1313.6,1164.9,1315.04,1167.42,1316.5,1169.92,1317.98,1172.41,1319.49,1174.88,1321.02,1177.33,1322.58,1179.78,1324.15,1182.2,1325.76,1184.61,1327.38,1187.01,1329.03,1189.38,1330.7,1191.75,1332.4,1194.09,1334.11,1196.42,1335.86,1198.73,1337.62,1201.03,1339.4,1203.31,1341.21,1205.57,1343.04,1207.81,1344.89,1210.03,1346.76,1212.24,1348.65,1214.43,1350.57,1216.6,1352.5,1218.75,1354.46,1220.88,1356.44,1222.99,1358.44,1225.08,1360.45,1227.16,1362.49,1229.21,1364.55,1231.24,1366.63,1233.26,1368.73,1235.25,1370.84,1237.22,1372.98,1239.18,1375.13,1241.11,1377.31,1243.02,1379.5,1244.9,1381.71,1246.77,1383.94,1248.62,1386.18,1250.44,1388.45,1252.24,1390.73,1254.02,1393.03,1255.78,1395.34,1257.51,1397.68,1259.23,1400.03,1260.92,1402.39,1262.58,1404.78,1264.23,1407.17,1265.85,1409.59,1267.44,1412.02,1269.02,1414.46,1270.57,1416.92,1272.09,1419.4,1273.59,1421.89,1275.07,1424.39,1276.52,1426.91,1277.95,1429.44,1279.36,1431.99,1280.74,1434.55,1282.09,1437.12,1283.42,1439.7,1284.73,1442.3,1286.01,1444.91,1287.26,1447.53,1288.49,1450.17,1289.7,1452.82,1290.87,1455.47,1292.03,1458.14,1293.15,1460.82,1294.25,1463.52,1295.33,1466.22,1296.37,1468.93,1297.4,1471.65,1298.39,1474.38,1299.36,1477.12,1300.3,1479.87,1301.22,1482.63,1302.11,1485.4,1302.97,1488.18,1303.8,1490.96,1304.61,1493.76,1305.39,1496.56,1306.15,1499.36,1306.87,1502.18,1307.58,1505,1308.25,1507.83,1308.89,1510.66,1309.51,1513.51,1310.1,1516.35,1310.66,1519.2,1311.2,1522.06,1311.71,1524.92,1312.19,1527.79,1312.64,1530.66,1313.06,1533.54,1313.46,1536.42,1313.83,1539.3,1314.17,1542.19,1314.48,1545.08,1314.77,1547.98,1315.02,1550.87,1315.25,1553.77,1315.45,1556.67,1315.63,1559.57,1315.77,1562.48,1315.89,1565.38,1315.98,1568.29,1316.04,1571.19,1316.07,1574.1,1316.08,1577.01,1316.06,1579.92,1316.03,1582.82,1315.98,1585.73,1315.92,1588.64,1315.83,1591.54,1315.73,1594.45,1315.61,1597.35,1315.48,1600.26,1315.32,1603.16,1315.15,1606.06,1314.97,1608.96,1314.76,1611.86,1314.54,1614.76,1314.3,1617.66,1314.04,1620.56,1313.77,1623.45,1313.47,1626.34,1313.16,1629.23,1312.84,1632.12,1312.49,1635.01,1312.13,1637.9,1311.76,1640.78,1311.36,1643.66,1310.95,1646.54,1310.52,1649.41,1310.07,1652.28,1309.61,1655.16,1309.13,1658.02,1308.63,1660.89,1308.11,1663.75,1307.58,1666.61,1307.03,1669.46,1306.47,1672.31,1305.88,1675.16,1305.28,1678.01,1304.67,1680.85,1304.03,1683.68,1303.38,1686.52,1302.71,1689.35,1302.03,1692.17,1301.33,1694.99,1300.61,1697.81,1299.87,1700.62,1299.12,1703.43,1298.35,1706.24,1297.56,1709.04,1296.76,1711.83,1295.94,1714.62,1295.11,1717.4,1294.26,1720.18,1293.39,1722.96,1292.5,1725.73,1291.6,1728.49,1290.68,1731.25,1289.74,1734,1288.79,1736.75,1287.82,1739.49,1286.84,1742.23,1285.84,1744.96,1284.82,1747.68,1283.79,1750.4,1282.74,1753.11,1281.67,1755.81,1280.59,1758.51,1279.49,1761.21,1278.38,1763.89,1277.25,1766.57,1276.1,1769.24,1274.94,1771.91,1273.77,1774.57,1272.57,1777.22,1271.36,1779.86,1270.14,1782.5,1268.9,1785.13,1267.64,1787.75,1266.37,1790.36,1265.08,1792.97,1263.78,1795.57,1262.46,1798.16,1261.12,1800.74,1259.78,1803.32,1258.41,1805.88,1257.03,1808.44,1255.64,1810.99,1254.22,1813.54,1252.8,1816.07,1251.36,1818.6,1249.9,1821.11,1248.43,1823.62,1246.94,1826.12,1245.44,1828.61,1243.93,1831.09,1242.4,1833.56,1240.85,1836.02,1239.29,1838.48,1237.72,1840.92,1236.13,1843.36,1234.52,1845.78,1232.91,1848.2,1231.27,1850.6,1229.63,1853,1227.97,1855.38,1226.29,1857.76,1224.6,1860.13,1222.9,1862.48,1221.18,1864.83,1219.45,1867.16,1217.7,1869.49,1215.94,1871.8,1214.17,1874.11,1212.38,1876.4,1210.58,1878.68,1208.77,1880.96,1206.94,1883.22,1205.1,1885.47,1203.25,1887.71,1201.38,1889.94,1199.5,1892.15,1197.6,1894.36,1195.7,1896.55,1193.78,1898.74,1191.84,1900.91,1189.9,1903.07,1187.94,1905.22,1185.97,1907.35,1183.98,1909.48,1181.98,1911.59,1179.97,1913.69,1177.95,1915.78,1175.92,1917.85,1173.87,1919.92,1171.81,1921.97,1169.74,1924.01,1167.65,1926.04,1165.56,1928.05,1163.45,1930.05,1161.33,1932.04,1159.2,1934.02,1157.05,1935.98,1154.9,1937.94,1152.73,1939.87,1150.55,1941.8,1148.36,1943.71,1146.16,1945.61,1143.95,1947.5,1141.73,1949.37,1139.49,1951.23,1137.25,1953.08,1134.99,1954.91,1132.72,1956.73,1130.44,1958.53,1128.15,1960.33,1125.85,1962.11,1123.54,1963.87,1121.22,1965.62,1118.89,1967.36,1116.55,1969.08,1114.2,1970.79,1111.83,1972.48,1109.46,1974.17,1107.08,1975.83,1104.69,1977.48,1102.28,1979.12,1099.87,1980.75,1097.45,1982.35,1095.02,1983.95,1092.58,1985.53,1090.13,1987.09,1087.67,1988.64,1085.2,1990.18,1082.72,1991.7,1080.24,1993.21,1077.74,1994.7,1075.24,1996.18,1072.72,1997.64,1070.2,1999.08,1067.67,2000.52,1065.13,2001.93,1062.58,2003.33,1060.03,2004.72,1057.46,2006.09,1054.89,2007.45,1052.31,2008.79,1049.72,2010.11,1047.13,2011.42,1044.53,2012.71,1041.91,2013.99,1039.29,2015.25,1036.67,2016.5,1034.03,2017.73,1031.39,2018.95,1028.74,2020.15,1026.09,2021.33,1023.43,2022.5,1020.76,2023.65,1018.08,2024.79,1015.4,2025.91,1012.71,2027.01,1010.01,2028.1,1007.31,2029.17,1004.6,2030.22,1001.89,2031.26,999.16,2032.29,996.44,2033.29,993.7,2034.28,990.96,2035.26,988.22,2036.22,985.47,2037.16,982.71,2038.08,979.95,2038.99,977.18,2039.88,974.41,2040.76,971.63,2041.62,968.85,2042.46,966.06,2043.29,963.27,2044.09,960.47,2044.89,957.67,2045.66,954.86,2046.42,952.05,2047.16,949.24,2047.89,946.42,2048.6,943.59,2049.29,940.77,2049.96,937.93,2050.62,935.1,2051.26,932.26,2051.89,929.41,2052.49,926.57,2053.08,923.72,2053.66,920.86,2054.21,918.01,2054.75,915.15,2055.27,912.28,2055.78,909.42,2056.27,906.55,2056.74,903.68,2057.19,900.8,2057.63,897.93,2058.04,895.05,2058.45,892.16,2058.83,889.28,2059.2,886.39,2059.55,883.51,2059.88,880.61,2060.2,877.72,2060.49,874.83,2060.77,871.93,2061.04,869.04,2061.29,866.14,2061.51,863.24,2061.73,860.34,2061.92,857.44,2062.1,854.53,2062.26,851.63,2062.4,848.72,2062.53,845.82,2062.63,842.91,2062.72,840.01,2062.8,837.1,2062.85,834.19,2062.89,831.29,2062.91,828.38,2062.92,825.47,2062.91,822.56,2062.89,819.66,2062.86,816.75,2062.82,813.84,2062.77,810.94,2062.71,808.03,2062.64,805.12,2062.55,802.22,2062.46,799.31,2062.35,796.41,2062.24,793.5,2062.11,790.6,2061.97,787.69,2061.83,784.79,2061.67,781.89,2061.5,778.99,2061.32,776.09,2061.13,773.19,2060.93,770.29,2060.72,767.39,2060.49,764.49,2060.26,761.59,2060.02,758.7,2059.76,755.8,2059.5,752.91,2059.22,750.01,2058.93,747.12,2058.64,744.23,2058.33,741.34,2058.01,738.45,2057.68,735.56,2057.34,732.68,2056.99,729.79,2056.63,726.91,2056.25,724.03,2055.87,721.15,2055.48,718.27,2055.07,715.39,2054.66,712.51,2054.23,709.64,2053.8,706.77,2053.35,703.9,2052.89,701.03,2052.43,698.16,2051.95,695.29,2051.46,692.43,2050.96,689.57,2050.45,686.7,2049.93,683.85,2049.4,680.99,2048.86,678.14,2048.3,675.28,2047.74,672.43,2047.17,669.58,2046.58,666.74,2045.99,663.9,2045.38,661.05,2044.77,658.21,2044.14,655.38,2043.51,652.54,2042.86,649.71,2042.2,646.88,2041.54,644.05,2040.86,641.23,2040.17,638.41,2039.47,635.59,2038.76,632.77,2038.04,629.96,2037.31,627.15,2036.57,624.34,2035.82,621.53,2035.06,618.73,2034.29,615.93,2033.5,613.13,2032.71,610.34,2031.91,607.54,2031.1,604.76,2030.27,601.97,2029.44,599.19,2028.59,596.41,2027.74,593.63,2026.88,590.86,2026,588.09,2025.12,585.32,2024.22,582.56,2023.32,579.8,2022.4,577.05,2021.48,574.29,2020.54,571.54,2019.59,568.8,2018.64,566.06,2017.67,563.32,2016.7,560.58,2015.71,557.85,2014.71,555.12,2013.71,552.4,2012.69,549.68,2011.66,546.96,2010.63,544.25,2009.58,541.54,2008.52,538.84,2007.46,536.14,2006.38,533.44,2005.29,530.75,2004.2,528.06,2003.09,525.38,2001.97,522.69,2000.85,520.02,1999.71,517.35,1998.56,514.68,1997.41,512.02,1996.24,509.36,1995.07,506.7,1993.88,504.05,1992.69,501.4,1991.48,498.76,1990.27,496.13,1989.04,493.49,1987.81,490.87,1986.57,488.24,1985.31,485.62,1984.05,483.01,1982.78,480.4,1981.49,477.8,1980.2,475.2,1978.9,472.6,1977.59,470.01,1976.27,467.43,1974.94,464.85,1973.6,462.27,1972.25,459.7,1970.89,457.14,1969.52,454.58,1968.14,452.02,1966.76,449.47,1965.36,446.93,1963.95,444.39,1962.54,441.85,1961.11,439.32,1959.68,436.8,1958.24,434.28,1956.78,431.77,1955.32,429.26,1953.85,426.76,1952.37,424.26,1950.88,421.77,1949.38,419.28,1947.87,416.8,1946.35,414.33,1944.83,411.86,1943.29,409.4,1941.75,406.94,1940.19,404.49,1938.63,402.04,1937.06,399.6,1935.48,397.17,1933.89,394.74,1932.29,392.32,1930.68,389.9,1929.06,387.49,1927.44,385.09,1925.8,382.69,1924.16,380.3,1922.51,377.91,1920.85,375.53,1919.18,373.16,1917.5,370.79,1915.81,368.43,1914.11,366.07,1912.41,363.73,1910.69,361.38,1908.97,359.05,1907.24,356.72,1905.5,354.39,1903.75,352.08,1902,349.77,1900.23,347.46,1898.46,345.17,1896.68,342.88,1894.89,340.59,1893.09,338.32,1891.28,336.05,1889.46,333.78,1887.64,331.52,1885.81,329.27,1883.96,327.03,1882.12,324.79,1880.26,322.56,1878.39,320.34,1876.52,318.13,1874.64,315.92,1872.75,313.72,1870.85,311.52,1868.94,309.33,1867.03,307.15,1865.1,304.98,1863.17,302.81,1861.23,300.65,1859.29,298.5,1857.33,296.35,1855.37,294.22,1853.4,292.09,1851.42,289.96,1849.43,287.85,1847.44,285.74,1845.44,283.64,1843.43,281.55,1841.41,279.46,1839.39,277.38,1837.35,275.31,1835.31,273.25,1833.26,271.19,1831.21,269.14,1829.15,267.1,1827.07,265.07,1825,263.04,1822.91,261.02,1820.82,259.01,1818.72,257.01,1816.61,255.02,1814.49,253.03,1812.37,251.05,1810.24,249.08,1808.1,247.12,1805.96,245.16,1803.81,243.21,1801.65,241.28,1799.48,239.34,1797.31,237.42,1795.13,235.51,1792.94,233.6,1790.75,231.7,1788.54,229.81,1786.34,227.93,1784.12,226.05,1781.9,224.19,1779.67,222.33,1777.43,220.48,1775.19,218.64,1772.94,216.8,1770.68,214.98,1768.42,213.16,1766.15,211.35,1763.87,209.55,1761.59,207.76,1759.3,205.98,1757,204.21,1754.7,202.44,1752.39,200.68,1750.07,198.94,1747.75,197.2,1745.42,195.46,1743.08,193.74,1740.74,192.03,1738.39,190.32,1736.04,188.63,1733.68,186.94,1731.31,185.26,1728.94,183.59,1726.56,181.93,1724.17,180.27,1721.78,178.63,1719.38,176.99,1716.98,175.37,1714.57,173.75,1712.15,172.14,1709.73,170.54,1707.3,168.95,1704.87,167.37,1702.43,165.8,1699.98,164.24,1697.53,162.68,1695.08,161.14,1692.61,159.6,1690.14,158.07,1687.67,156.56,1685.19,155.05,1682.71,153.55,1680.21,152.06,1677.72,150.58,1675.22,149.1,1672.71,147.64,1670.2,146.19,1667.68,144.74,1665.15,143.31,1662.63,141.88,1660.09,140.47,1657.55,139.06,1655.01,137.66,1652.46,136.28,1649.9,134.9,1647.34,133.53,1644.78,132.17,1642.21,130.82,1639.63,129.48,1637.05,128.15,1634.47,126.83,1631.88,125.52,1629.28,124.21,1626.69,122.92,1624.08,121.64,1621.47,120.37,1618.86,119.1,1616.24,117.85,1613.62,116.6,1610.99,115.37,1608.36,114.14,1605.72,112.93,1603.08,111.72,1600.43,110.53,1597.78,109.34,1595.13,108.17,1592.47,107,1589.81,105.84,1587.14,104.7,1584.47,103.56,1581.79,102.43,1579.11,101.32,1576.43,100.21,1573.74,99.11,1571.04,98.03,1568.35,96.95,1565.65,95.88,1562.94,94.82,1560.24,93.78,1557.52,92.74,1554.81,91.71,1552.09,90.7,1549.36,89.69,1546.64,88.69,1543.9,87.71,1541.17,86.73,1538.43,85.76,1535.69,84.81,1532.94,83.86,1530.19,82.92,1527.44,82,1524.69,81.08,1521.93,80.17,1519.16,79.28,1516.4,78.39,1513.63,77.52,1510.86,76.65,1508.08,75.8,1505.3,74.95,1502.52,74.12,1499.74,73.3,1496.95,72.48,1494.16,71.68,1491.36,70.89,1488.56,70.1,1485.76,69.33,1482.96,68.57,1480.16,67.82,1477.35,67.08,1474.54,66.35,1471.72,65.63,1468.9,64.92,1466.09,64.22,1463.26,63.53,1460.44,62.85,1457.61,62.18,1454.78,61.52,1451.95,60.88,1449.12,60.24,1446.28,59.61,1443.44,59,1440.6,58.39,1437.75,57.8,1434.91,57.21,1432.06,56.64,1429.21,56.08,1426.36,55.52,1423.5,54.98,1420.65,54.45,1417.79,53.93,1414.93,53.42,1412.07,52.92,1409.2,52.43,1406.34,51.95,1403.47,51.48,1400.6,51.02,1397.73,50.58,1394.86,50.14,1391.98,49.71,1389.11,49.3,1386.23,48.89,1383.35,48.5,1380.47,48.12,1377.59,47.74,1374.7,47.38,1371.82,47.03,1368.93,46.69,1366.04,46.36,1363.16,46.04,1360.27,45.73,1357.38,45.43,1354.48,45.15,1351.59,44.87,1348.7,44.6,1345.8,44.35,1342.9,44.1,1340.01,43.87,1337.11,43.65,1334.21,43.43,1331.31,43.23,1328.41,43.04,1325.51,42.86,1322.61,42.69,1319.71,42.53,1316.8,42.38,1313.9,42.25,1310.99,42.12,1308.09,42,1305.19,41.9,1302.28,41.8,1299.37,41.72,1296.47,41.65,1293.56,41.58,1290.65,41.53,1287.75,41.49,1284.84,41.46,1281.93,41.44,1279.03,41.43,1276.12,41.43,1273.21,41.44,1270.3,41.45,1267.4,41.48,1264.49,41.5,1261.58,41.54,1258.67,41.58,1255.77,41.63,1252.86,41.68,1249.95,41.74,1247.05,41.81,1244.14,41.88,1241.23,41.96,1238.33,42.05,1235.42,42.14,1232.52,42.24,1229.61,42.35,1226.7,42.46,1223.8,42.59,1220.89,42.71,1217.99,42.85,1215.09,42.99,1212.18,43.13,1209.28,43.29,1206.37,43.45,1203.47,43.61,1200.57,43.79,1197.67,43.97,1194.77,44.15,1191.86,44.35,1188.96,44.55,1186.06,44.75,1183.16,44.96,1180.26,45.18,1177.36,45.41,1174.47,45.64,1171.57,45.88,1168.67,46.13,1165.77,46.38,1162.88,46.64,1159.98,46.91,1157.08,47.18,1154.19,47.46,1151.3,47.74,1148.4,48.04,1145.51,48.34,1142.62,48.64,1139.73,48.95,1136.84,49.27,1133.95,49.6,1131.06,49.93,1128.17,50.27,1125.28,50.61,1122.39,50.96,1119.51,51.32,1116.62,51.69,1113.74,52.06,1110.86,52.44,1107.97,52.82,1105.09,53.21,1102.21,53.61,1099.33,54.01,1096.45,54.43,1093.57,54.84,1090.7,55.27,1087.82,55.7,1084.94,56.13,1082.07,56.58,1079.2,57.03,1076.32,57.49,1073.45,57.95,1070.58,58.42,1067.71,58.89,1064.85,59.38,1061.98,59.87,1059.11,60.36,1056.25,60.87,1053.38,61.38,1050.52,61.89,1047.66,62.41,1044.8,62.94,1041.94,63.48,1039.08,64.02,1036.23,64.57,1033.37,65.12,1030.52,65.68,1027.67,66.25,1024.81,66.82,1021.96,67.41,1019.11,67.99,1016.27,68.59,1013.42,69.19,1010.58,69.79,1007.73,70.41,1004.89,71.03,1002.05,71.65,999.21,72.29,996.37,72.92,993.54,73.57,990.7,74.22,987.87,74.88,985.04,75.55,982.21,76.22,979.38,76.9,976.55,77.58,973.73,78.27,970.9,78.97,968.08,79.67,965.26,80.38,962.44,81.1,959.62,81.82,956.8,82.55,953.99,83.29,951.18,84.03,948.37,84.78,945.56,85.53,942.75,86.29,939.94,87.06,937.14,87.83,934.34,88.62,931.54,89.4,928.74,90.2,925.94,91,923.15,91.8,920.35,92.62,917.56,93.43,914.77,94.26,911.98,95.09,909.2,95.93,906.41,96.77,903.63,97.62,900.85,98.48,898.07,99.34,895.3,100.21,892.52,101.09,889.75,101.97,886.98,102.86,884.21,103.76,881.45,104.66,878.68,105.56,875.92,106.48,873.16,107.4,870.4,108.32,867.64,109.26,864.89,110.2,862.14,111.14,859.39,112.09,856.64,113.05,853.9,114.02,851.16,114.99,848.41,115.96,845.68,116.95,842.94,117.93,840.21,118.93,837.47,119.93,834.74,120.94,832.02,121.95,829.29,122.97,826.57,124,823.85,125.03,821.13,126.07,818.42,127.11,815.7,128.17,812.99,129.22,810.28,130.29,807.58,131.36,804.87,132.43,802.17,133.51,799.48,134.6,796.78,135.7,794.09,136.8,791.39,137.9,788.71,139.02,786.02,140.13,783.34,141.26,780.66,142.39,777.98,143.53,775.3,144.67,772.63,145.82,769.96,146.97,767.29,148.14,764.62,149.3,761.96,150.48,759.3,151.66,756.64,152.84,753.99,154.03,751.34,155.23,748.69,156.44,746.04,157.65,743.4,158.86,740.76,160.08,738.12,161.31,735.48,162.55,732.85,163.78,730.22,165.03,727.59,166.28,724.97,167.54,722.35,168.8,719.73,170.07,717.12,171.35,714.5,172.63,711.89,173.92,709.29,175.21,706.68,176.51,704.08,177.82,701.48,179.13,698.89,180.45,696.3,181.77,693.71,183.1,691.12,184.43,688.54,185.77,685.96,187.12,683.38,188.47,680.81,189.83,678.24,191.2,675.67,192.57,673.11,193.94,670.55,195.32,667.99,196.71,665.43,198.11,662.88,199.51,660.33,200.91,657.79,202.32,655.25,203.74,652.71,205.16,650.17,206.59,647.64,208.02,645.11,209.46,642.59,210.91,640.06,212.36,637.54,213.82,635.03,215.28,632.52,216.75,630.01,218.22,627.5,219.7,625,221.19,622.5,222.68,620,224.18,617.51,225.68,615.02,227.19,612.54,228.7,610.05,230.22,607.58,231.75,605.1,233.28,602.63,234.82,600.16,236.36,597.7,237.91,595.24,239.46,592.78,241.02,590.32,242.58,587.87,244.15,585.43,245.73,582.98,247.31,580.54,248.9,578.11,250.49,575.68,252.09,573.25,253.69,570.82,255.3,568.4,256.92,565.98,258.54,563.57,260.16,561.16,261.79,558.75,263.43,556.35,265.07,553.95,266.72,551.55,268.37,549.16,270.03,546.78,271.7,544.39,273.37,542.01,275.04,539.63,276.72,537.26,278.41,534.89,280.1,532.53,281.8,530.17,283.5,527.81,285.21,525.46,286.92,523.11,288.64,520.76,290.36,518.42,292.09,516.08,293.82,513.75,295.56,511.42,297.31,509.09,299.06,506.77,300.81,504.45,302.57,502.14,304.34,499.83,306.11,497.52,307.88,495.22,309.67,492.93,311.45,490.63,313.25,488.34,315.04,486.06,316.85,483.78,318.65,481.5,320.47,479.23,322.28,476.96,324.11,474.69,325.94,472.43,327.77,470.18,329.61,467.92,331.45,465.68,333.3,463.43,335.15,461.19,337.01,458.96,338.88,456.73,340.75,454.5,342.62,452.28,344.5,450.06,346.39,447.85,348.28,445.64,350.17,443.43,352.07,441.23,353.98,439.03,355.88,436.84,357.8,434.65,359.72,432.47,361.64,430.29,363.57,428.11,365.51,425.94,367.45,423.78,369.39,421.62,371.34,419.46,373.3,417.31,375.26,415.16,377.22,413.02,379.19,410.88,381.16,408.74,383.14,406.61,385.12,404.49,387.11,402.36,389.11,400.25,391.1,398.14,393.11,396.03,395.11,393.93,397.13,391.83,399.14,389.73,401.17,387.64,403.19,385.56,405.22,383.48,407.26,381.41,409.3,379.33,411.35,377.27,413.4,375.21,415.45,373.15,417.51,371.1,419.58,369.05,421.65,367.01,423.72,364.97,425.8,362.94,427.88,360.91,429.97,358.89,432.06,356.87,434.16,354.85,436.26,352.84,438.37,350.84,440.47,348.84,442.59,346.85,444.71,344.86,446.83,342.87,448.96,340.89,451.1,338.91,453.23,336.94,455.38,334.98,457.52,333.02,459.67,331.06,461.83,329.11,463.99,327.16,466.15,325.22,468.32,323.29,470.5,321.36,472.67,319.43,474.86,317.51,477.04,315.59,479.23,313.68,481.43,311.77,483.63,309.87,485.83,307.98,488.04,306.09,490.25,304.2,492.47,302.32,494.69,300.44,496.91,298.57,499.14,296.7,501.38,294.84,503.62,292.99,505.86,291.14,508.1,289.29,510.36,287.45,512.61,285.62,514.87,283.79,517.13,281.96,519.4,280.14,521.67,278.33,523.95,276.52,526.23,274.71,528.51,272.91,530.8,271.12,533.09,269.33,535.39,267.55,537.69,265.77,539.99,264,542.3,262.23,544.61,260.47,546.93,258.71,549.25,256.96,551.57,255.21,553.9,253.47,556.23,251.74,558.57,250,560.91,248.28,563.26,246.56,565.6,244.84,567.96,243.14,570.31,241.43,572.67,239.73,575.04,238.04,577.4,236.35,579.77,234.67,582.15,232.99,584.53,231.32,586.91,229.66,589.3,228,591.69,226.34,594.08,224.69,596.48,223.05,598.88,221.41,601.29,219.78,603.7,218.15,606.11,216.53,608.52,214.91,610.95,213.3,613.37,211.69,615.8,210.09,618.23,208.5,620.66,206.91,623.1,205.33,625.54,203.75,627.99,202.18,630.44,200.61,632.89,199.05,635.35,197.49,637.81,195.94,640.27,194.4,642.74,192.86,645.21,191.33,647.68,189.8,650.16,188.28,652.64,186.76,655.12,185.25,657.61,183.75,660.1,182.25,662.6,180.76,665.09,179.27,667.6,177.79,670.1,176.31,672.61,174.84,675.12,173.37,677.64,171.92,680.15,170.46,682.67,169.01,685.2,167.57,687.73,166.14,690.26,164.71,692.79,163.28,695.33,161.86,697.87,160.45,700.42,159.04,702.96,157.64,705.51,156.25,708.07,154.86,710.63,153.47,713.18,152.09,715.75,150.72,718.31,149.36,720.88,148,723.46,146.64,726.03,145.29,728.61,143.95,731.19,142.61,733.78,141.28,736.36,139.96,738.96,138.64,741.55,137.32,744.15,136.02,746.75,134.71,749.35,133.42,751.95,132.13,754.56,130.85,757.18,129.57,759.79,128.3,762.41,127.03,765.03,125.77,767.65,124.52,770.28,123.27,772.91,122.03,775.54,120.79,778.17,119.56,780.81,118.34,783.45,117.12,786.09,115.91,788.74,114.7,791.39,113.5,794.04,112.31,796.69,111.12,799.35,109.94,802.01,108.76,804.67,107.59,807.33,106.43,810,105.27,812.67,104.12,815.34,102.98,818.02,101.84,820.69,100.7,823.37,99.58,826.06,98.46,828.74,97.34,831.43,96.23,834.12,95.13,836.81,94.04,839.51,92.94,842.21,91.86,844.91,90.78,847.61,89.71,850.31,88.65,853.02,87.59,855.73,86.53,858.44,85.49,861.16,84.45,863.87,83.41,866.59,82.38,869.32,81.36,872.04,80.34,874.77,79.33,877.5,78.33,880.23,77.33,882.96,76.34,885.7,75.36,888.43,74.38,891.17,73.41,893.91,72.44,896.66,71.48,899.41,70.53,902.15,69.58,904.9,68.64,907.66,67.7,910.41,66.78,913.17,65.85,915.93,64.94,918.69,64.03,921.45,63.13,924.22,62.23,926.99,61.34,929.76,60.45,932.53,59.58,935.3,58.7,938.08,57.84,940.86,56.98,943.64,56.13,946.42,55.28,949.2,54.44,951.99,53.61,954.77,52.78,957.56,51.96,960.35,51.14,963.15,50.33,965.94,49.53,968.74,48.74,971.53,47.95,974.33,47.16,977.14,46.39,979.94,45.62,982.74,44.85,985.55,44.1,988.36,43.35,991.17,42.6,993.98,41.86,996.8,41.13,999.61,40.41,1002.43,39.69,1005.25,38.98,1008.07,38.27,1010.89,37.57,1013.72,36.88,1016.54,36.19,1019.37,35.51,1022.2,34.84,1025.03,34.17,1027.86,33.51,1030.69,32.86,1033.52,32.21,1036.36,31.57,1039.2,30.93,1042.04,30.3,1044.87,29.68,1047.72,29.07,1050.56,28.46,1053.4,27.86,1056.25,27.26,1059.1,26.67,1061.94,26.09,1064.79,25.51,1067.65,24.94,1070.5,24.38,1073.35,23.82,1076.21,23.27,1079.06,22.73,1081.92,22.19,1084.78,21.66,1087.64,21.13,1090.5,20.62,1093.36,20.1,1096.22,19.6,1099.09,19.1,1101.95,18.61,1104.82,18.12,1107.69,17.65,1110.56,17.17,1113.43,16.71,1116.3,16.25,1119.17,15.8,1122.04,15.35,1124.92,14.91,1127.79,14.48,1130.67,14.05,1133.54,13.63,1136.42,13.22,1139.3,12.81,1142.18,12.41,1145.06,12.02,1147.94,11.63,1150.83,11.25,1153.71,10.88,1156.59,10.51,1159.48,10.15,1162.36,9.8,1165.25,9.45,1168.14,9.11,1171.03,8.78,1173.91,8.45,1176.8,8.13,1179.69,7.81,1182.59,7.51,1185.48,7.21,1188.37,6.91,1191.26,6.62,1194.16,6.34,1197.05,6.07,1199.95,5.8,1202.84,5.54,1205.74,5.28,1208.63,5.03,1211.53,4.79,1214.43,4.56,1217.33,4.33,1220.23,4.11,1223.13,3.89,1226.03,3.68,1228.93,3.48,1231.83,3.29,1234.73,3.1,1237.63,2.91,1240.53,2.74,1243.44,2.57,1246.34,2.41,1249.24,2.25,1252.14,2.1,1255.05,1.96,1257.95,1.83,1260.86,1.7,1263.76,1.57,1266.67,1.46,1269.57,1.35,1272.48,1.25,1275.38,1.15,1278.29,1.06,1281.2,0.98,1284.1,0.9,1287.01,0.83,1289.92,0.77,1292.82,0.71,1295.73,0.66,1298.64,0.62,1301.54,0.58,1304.45,0.55,1307.36,0.53,1310.27,0.51,1313.17,0.5,1316.08,0.5];
  for (let i = 0; i <= N; i++) pts.push([_P[2 * i], _P[2 * i + 1] + GY]);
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
function clickGlow(x, y){
  if (Math.random() > 0.45) return;
  const near = SQ.filter(q => q.w < 700 && q.w > 20).sort((a, b) => Math.hypot(a.x + a.w / 2 - x, a.y + a.h / 2 - y) - Math.hypot(b.x + b.w / 2 - x, b.y + b.h / 2 - y));
  near.slice(0, Math.random() < 0.5 ? 1 : 2).forEach((q, i) => later(0.25 + i * 0.22, () => { q.f = Math.max(q.f, 0.35); trace(q, 0.6 + q.w / 900); }));
}
function reshuffle(x, y){
  clickT0 = performance.now();
  clickGlow(x, y);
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
      { const _q = squareAt(p.x, p.y); if (_q && _q.w < 700 && _q.x > 800) flash(_q, 0.6); }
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
  if (e.target.closest && e.target.closest('.foot')) return;   /* 12-09 Lora: below the white line the shapes don't react */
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
  if (typeof dodge === 'function') dodge(p, dt);
  const x = p.x + (p.dx || 0) + (CX - p.x - (p.dx || 0)) * gather, y = p.y + (p.dy || 0) + (CY - p.y - (p.dy || 0)) * gather, sc = p.s * (1 - gather * 0.85);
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
  const PH = matchMedia('(max-width: 820px)').matches, M0 = PH ? 0.03 : 0.05, M1 = PH ? 0.46 : 0.92, COL = 0.32;   /* 12-09 Lora (phones): no empty aqua screen after the close; the scroll is one screen longer and Selected works slides straight over the small hexagon */   // 12-07 Lora: the close runs almost to the end, so the small hexagon opens into Selected Works with no idle wait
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
    const cA = clamp01((col - 0.45) / 0.4), cB = clamp01(col / 0.45); /* 12-07 Lora: no colour swap after the close (it read as an extra transition); the hexagon stays brown on aqua and opens straight into Selected Works */ sec.style.backgroundColor = '';
    back.style.backgroundColor = '';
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
  ['AI Films & Video Ads', 'Commercials · Brand Films · Product Videos', 'hexv'],
  ['Advertising & E-commerce', 'Marketing Design · Campaign Creative · E-commerce Creative', 'archs'],
  ['Motion Design', 'Animation · Motion Graphics · Micro-interactions', 'chevs'],
  ['Digital Design', 'Web Design · Landing Pages · Interactive Experiences', 'chev'],
  ['Product Design UX/UI', 'SaaS & Complex Systems · App Design · Design Systems', 'hex']
];
/* 12-05: the 8 service icons are Lora's own shapes from her Figma (file hXm38AWUNtoVKqpBvDEanZ, frame 1:2), in her order */
const SVC_IC = [
['0 0 20.7846 24.4606','','M8.21348 0.645489C9.53854 -0.215163 11.2461 -0.215163 12.5711 0.645489L18.9634 4.79741C20.0992 5.53515 20.7846 6.79754 20.7846 8.15192V16.3087C20.7846 17.6631 20.0992 18.9255 18.9634 19.6632L12.5711 23.8151C11.2461 24.6758 9.53854 24.6758 8.21348 23.8151L1.82118 19.6632C0.685358 18.9255 0 17.6631 0 16.3087V8.15192C0 6.79754 0.685358 5.53515 1.82118 4.79741L8.21348 0.645489Z'],
['0 0 20 18.6739','','M19.7529 0C19.9125 0.435145 20 0.899559 20 1.37598V10.624C20 11.9533 19.339 13.1958 18.2373 13.9395L12.2383 17.9893C10.886 18.9021 9.11404 18.9021 7.76172 17.9893L1.7627 13.9395C0.660954 13.1958 0 11.9533 0 10.624V1.37598C0 0.899674 0.0865992 0.435054 0.246094 0C0.531713 0.779086 1.05573 1.46224 1.7627 1.93945L7.76172 5.98926C9.11404 6.9021 10.886 6.9021 12.2383 5.98926L18.2373 1.93945C18.9442 1.46231 19.4673 0.778954 19.7529 0Z'],
['0 0 20 20.1191','translate(0 20.1191) scale(1 -1)','M18.2475 1.44114C19.3403 2.17946 20 3.44287 20 4.79818V11.9606C20 13.3159 19.3403 14.5794 18.2475 15.3177L12.0964 19.4732C10.8215 20.3344 9.17853 20.3344 7.90359 19.4732L1.75249 15.3177C0.659712 14.5794 0 13.3159 0 11.9606L1.71543e-07 4.79818C1.71543e-07 3.44287 0.659712 2.17946 1.75249 1.44114L3.62899 0.173131C4.29311 -0.275637 5.18887 0.20017 5.18887 1.0017V9.46166C5.18887 10.1291 5.50906 10.7524 6.0421 11.1241L8.92877 13.1373C9.57687 13.5889 10.4231 13.5889 11.0712 13.1373L13.9579 11.1241C14.4909 10.7524 14.8111 10.1291 14.8111 9.46166V1.0017C14.8111 0.200171 15.7069 -0.275636 16.371 0.173131L18.2475 1.44114Z'],
['0 0 20.7842 23.0272','','M7 3.4209C7 4.75015 7.66095 5.99263 8.7627 6.73633L14.7617 10.7861C16.114 11.699 17.886 11.699 19.2383 10.7861L20.7842 9.74219V14.875C20.7842 16.2292 20.0994 17.4917 18.9639 18.2295L12.5713 22.3818C11.2463 23.2424 9.53888 23.2423 8.21387 22.3818L1.82129 18.2295C0.685496 17.4917 0 16.2294 0 14.875V6.71875C0 5.36439 0.685495 4.102 1.82129 3.36426L7 0V3.4209Z'],
['0 0 18.6739 20','rotate(-90) translate(-20 0)','M19.7529 0C19.9125 0.435145 20 0.899559 20 1.37598V10.624C20 11.9533 19.339 13.1958 18.2373 13.9395L12.2383 17.9893C10.886 18.9021 9.11404 18.9021 7.76172 17.9893L1.7627 13.9395C0.660954 13.1958 0 11.9533 0 10.624V1.37598C0 0.899674 0.0865992 0.435054 0.246094 0C0.531713 0.779086 1.05573 1.46224 1.7627 1.93945L7.76172 5.98926C9.11404 6.9021 10.886 6.9021 12.2383 5.98926L18.2373 1.93945C18.9442 1.46231 19.4673 0.778954 19.7529 0Z'],
['0 0 20.1196 20','translate(20.1196 0) scale(-1 1)','M15.3185 1.75293C14.5801 0.66018 13.3163 3.42892e-05 11.961 0H4.79892C3.4436 0 2.17982 0.660152 1.4415 1.75293L0.172943 3.62891C-0.275629 4.29301 0.200584 5.18848 1.00204 5.18848H9.46201C10.1293 5.18849 10.7525 5.50907 11.1241 6.04199L13.1378 8.92871C13.5893 9.57678 13.5893 10.4232 13.1378 11.0713L7.31747 20H11.961C13.3163 20 14.5801 19.3398 15.3185 18.2471L19.4737 12.0967C20.3349 10.8217 20.3349 9.17826 19.4737 7.90332L15.3185 1.75293Z'],
['0 0 20.7842 21.0604','','M8.21387 0.645398C9.53889 -0.215072 11.2463 -0.215193 12.5713 0.645398L18.9639 4.79774C20.0994 5.53553 20.7842 6.79805 20.7842 8.15223V16.3085C20.7842 17.6627 20.0995 18.9252 18.9639 19.663L16.8105 21.0604L12.0967 17.8759C10.8217 17.0147 9.17826 17.0147 7.90332 17.8759L3.57324 20.8007L1.82129 19.663C0.685466 18.9252 0 17.6629 0 16.3085V8.15223C0 6.79789 0.685529 5.53549 1.82129 4.79774L8.21387 0.645398Z'],
['0 0 20 18.6739','','M0 17.2979C0 17.7743 0.087501 18.2387 0.24707 18.6739C0.532715 17.8949 1.05583 17.2116 1.7627 16.7344L7.76172 12.6846C9.11404 11.7718 10.886 11.7718 12.2383 12.6846L14.163 14.3369L20 8.04987C20 6.72061 19.339 5.47813 18.2373 4.73444L12.2383 0.684633C10.886 -0.228211 9.11404 -0.228211 7.76172 0.684633L1.7627 4.73444C0.660954 5.47813 0 6.72061 0 8.04987V17.2979Z']];
const svcIc = i => { if (SERVICES[i] && /^Advertising/.test(SERVICES[i][0])) return shapeSvg('chevs', 'svc-vv').replace('<svg', '<svg preserveAspectRatio="none"');   /* 20:37 Lora: Advertising & E-commerce = her two V's */
  const [v, t, d] = SVC_IC[i]; return '<svg viewBox="' + v + '" aria-hidden="true"><path' + (t ? ' transform="' + t + '"' : '') + ' d="' + d + '"/></svg>'; };
$('svcGrid').innerHTML = SERVICES.map((s, i) => '<article class="svc-item fade" style="transition-delay:' + (i % 4 * 0.08) + 's">' + svcIc(i) + '<h3></h3><p></p></article>').join('');
[...$('svcGrid').children].forEach((el, i) => { { // every title on two lines, so all the boxes line up
    const BR = { 'Art Direction': ['Art', 'Direction'], 'AI Films & Video Ads': ['AI Films', '& Video Ads'], 'Visual Art & Design': ['Visual Art', '& Design'], 'Branding & Identity': ['Branding', '& Identity'],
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
  // 21:51 Lora: back to the original motion; only the parts are smaller (no shape twice, no hollow V's)
  const tracks = [[123, 13.5, 5, 'orb', 'hex'], [96, 12, 11, 'accent', 'hexv'], [150, 21.6, 10, '', 'arch', 18], [212, 24, 10, 'accent', 'vnotch'],
                  [368, 27, 12, 'hollow', 'hex'], [417, 36, 10, 'hollow', 'archs'], [466, 54, 11, '', 0, 14.4], [580, 72, 12, 'hollow', 'hexv', 43.2]];
  const tr = tracks.map((d, i) => {
    const g = mk('g', {}, svg), item = { r: d[0], dur: d[1], g, a0: i * 2.1, s: i, tempo: [6.812, 7.515, 4.927, 3.844, 3.057, 2.623, 2.235, 2][i] };
    const node = mk('g', { class: 'cn-node' + (d[3] ? ' is-' + d[3] : '') }, g);
    if (typeof d[4] === 'number'){ const [v, tf, pd] = SVC_IC[d[4]], vb = v.split(' ').map(Number), k = (d[2] * 2) / Math.max(vb[2], vb[3]);
      const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-vb[2] / 2) + ',' + (-vb[3] / 2) + ')' }, node); const at = { class: 'f', d: pd }; if (tf) at.transform = tf; mk('path', at, inner); }
    else { const sh = SH[d[4]], k = (d[2] * 2) / Math.max(sh.w, sh.h);
      const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-sh.c[0]) + ',' + (-sh.c[1]) + ')' }, node);
      sh.d.forEach(p => mk('path', { class: d[3] === 'orb' ? 'cn-orb' : 'f', d: p }, inner)); }
    item.node = node; item.spin = (i % 2 ? -1 : 1) * (20 + i * 6);
    if (d[5]){ const mg = mk('g', {}, g), ms = SH.chev, mk2 = 5 / ms.h; mk('path', { class: 'cn-orb', d: ms.d[0], transform: 'scale(' + mk2 + ') translate(' + (-ms.c[0]) + ',' + (-ms.c[1]) + ')' }, mg); item.moon = mg; item.moonDur = d[5]; }
    return item;
  });
  const WEITE = 320, STRONG = 0.5, lines = [];
  /* 21:51 Lora: a click is felt in the lines: near the click the lines turn the other way round their corner, a few fine lines reach out to the click, and a small hollow hexagon of hers marks it; then all settles back */
  const CL = { t: -1, x: 0, y: 0 }, clHex = mk('path', { class: 'cn-click', d: diaD(0, 0, 10), opacity: 0 }, svg);
  addEventListener('click', e => { if ((BOLD.cnVis || 0) < 0.5 || (BOLD.cnOut || 0) > 0.5) return; if (e.target.closest && e.target.closest('a,button,input,textarea,.cpop,.ask')) return;
    const m = svg.getScreenCTM(); if (!m) return; const P = svg.createSVGPoint(); P.x = e.clientX; P.y = e.clientY; const q = P.matrixTransform(m.inverse()); CL.x = q.x; CL.y = q.y; CL.t = performance.now(); });
  const clEnv = now => { if (CL.t < 0) return 0; const u = (now - CL.t) / 1000; if (u > 3.4){ CL.t = -1; return 0; } const sm = w => w <= 0 ? 0 : w >= 1 ? 1 : w * w * (3 - 2 * w); return sm(u / 0.5) * (1 - sm((u - 1.9) / 1.5)); };
  const AVOID = [$('workTitle'), $('workBox')];
  const defs = mk('defs', {}, svg), mask = mk('mask', { id: 'cnHole', maskUnits: 'userSpaceOnUse', x: -2000, y: -2000, width: 4000, height: 4000 }, defs);
  mk('rect', { x: -2000, y: -2000, width: 4000, height: 4000, fill: '#fff' }, mask);
  // only the running words are masked: they pass softly behind the headline and slide under the box
  const soft = mk('filter', { id: 'cnSoft', x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs); mk('feGaussianBlur', { stdDeviation: 18 }, soft);
  const holes = AVOID.map((_, i) => mk('rect', i ? { fill: '#000' } : { fill: '#000', rx: 30, filter: 'url(#cnSoft)' }, mask));
  { const wrap = mk('g', { mask: 'url(#cnHole)' }, svg); svg.appendChild(wrap); wrap.appendChild(textG); }
  const cutHoles = (AR, M) => { const m = M || svg.getScreenCTM(); if (!m) return; const inv = m.inverse(), P = svg.createSVGPoint();
    AVOID.forEach((el, i) => { const r = AR ? AR[i] : el.getBoundingClientRect(), pad = i ? 0 : 20, on = i ? el.classList.contains('is-text') : true;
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
      /* perf: layout is read first, before anything is written this frame (no forced synchronous layout) */
      const AR = AVOID.map(el => el.getBoundingClientRect()), SM = svg.getScreenCTM();
      const s = (now - t0) / 1000, out = BOLD.cnOut || 0;
      const suck = () => 1;
      { const v = (vis * (1 - out) * (window.__ringM == null ? 1 : window.__ringM)).toFixed(3), c1 = $('cn'); if (c1.style.opacity !== v) c1.style.opacity = $('cnTotem').style.opacity = v; }
      ringEls.forEach((el, i) => { const v = 'scale(' + suck(i, ringTempo[i]).toFixed(4) + ')'; if (el._t !== v){ el._t = v; el.setAttribute('transform', v); } });
      { const v = out.toFixed(3); if (root._raus !== v){ root._raus = v; root.style.setProperty('--raus', v); } }   /* perf: only when it changes (a root variable restyles the whole page) */
      if (!TU) fitText(); if (TU) tp.setAttribute('startOffset', (-((s * 38) % TU) - TU).toFixed(1));   // the words travel along her hexagon; the hexagon itself stays still
      /* perf: read the layout once per frame (it was read again for every moving part, forcing a layout each time) */
      cutHoles(AR, SM);
      const pts = [];
      tr.forEach(it => {
        const a = it.a0 + s / it.dur * Math.PI * 2; let [x, y] = diaPt(a, it.r);
        const k = suck(it.s, it.tempo); x *= k; y *= k;
        it.node.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + (s * it.spin % 360).toFixed(1) + ') scale(' + k.toFixed(4) + ')');
        { const m = SM; if (m){ const sx = m.a * x + m.e, sy = m.d * y + m.f; let hide = 0;
          AR.forEach(b => { const pad = 40; if (b.width && sx > b.left - pad && sx < b.right + pad && sy > b.top - pad && sy < b.bottom + pad) hide = 1; });
          it.vis = (it.vis == null ? 1 : it.vis) + ((1 - hide) - (it.vis == null ? 1 : it.vis)) * 0.05; it.node.style.opacity = it.vis.toFixed(3); if (it.moon) it.moon.style.opacity = it.vis.toFixed(3); } }
        pts.push([x, y, it.vis == null ? 1 : it.vis]);
        if (it.moon){ const b = s / it.moonDur * Math.PI * 2; it.moon.setAttribute('transform', 'translate(' + (x + Math.cos(b) * 38).toFixed(1) + ',' + (y + Math.sin(b) * 38).toFixed(1) + ') rotate(' + (b * 57.3 + 90).toFixed(1) + ')'); }
      });
      pts.push([0, 0, 1]);
      const ce = clEnv(now), NP = pts.length; if (ce > 0) pts.push([CL.x, CL.y, ce]);
      { const u = CL.t < 0 ? 9 : (now - CL.t) / 1000; clHex.setAttribute('d', diaD(CL.x, CL.y, 3 + Math.min(1, u / 1.2) * 8)); clHex.setAttribute('opacity', (ce * 0.7).toFixed(3)); }
      let n = 0;
      for (let a = 0; a < pts.length; a++) for (let b2 = a + 1; b2 < pts.length; b2++){
        const dx = pts[b2][0] - pts[a][0], dy = pts[b2][1] - pts[a][1], d = Math.hypot(dx, dy);
        if (d < 4 || d >= WEITE) continue;
        const k = 1 - d / WEITE;
        if (!lines[n]) lines[n] = mk('polyline', {}, plexus);
        const Ln = lines[n++];
        const T30 = 0.57735, hx = Math.min(Math.abs(dx), Math.abs(dy) / T30), sx_ = Math.sign(dx), sy_ = Math.sign(dy);
        let mx = pts[a][0] + sx_ * hx, my = pts[a][1] + sy_ * hx * T30;
        if (ce > 0 && b2 < NP){ const cx_ = (pts[a][0] + pts[b2][0]) / 2 - CL.x, cy_ = (pts[a][1] + pts[b2][1]) / 2 - CL.y, f = ce * Math.max(0, 1 - Math.hypot(cx_, cy_) / 240);
          if (f > 0){ const fx = pts[b2][0] - sx_ * hx, fy = pts[b2][1] - sy_ * hx * T30; mx += (fx - mx) * f; my += (fy - my) * f; } }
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
    { const v = (BOLD.cnVis || 0).toFixed(3); if (box._ks !== v){ box._ks = v; box.style.setProperty('--kreis-sicht', v); } }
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
  const CASE_SLOT = 2;   // 12-05: only Lora's 5 real projects on the sphere
  const WK_N = 5;   // Critera sits on the sphere's equator, so it comes round to the front
  const PROJECTS = Array.from({ length: WK_N }, (_, i) => [i === CASE_SLOT ? 'Critera' : 'Project title', i === CASE_SLOT ? 'Case study' : 'Category', [1.5, 0.8, 1.78, 0.62, 1, 0.8, 1.33, 0.75, 1.25, 1.5, 1, 0.8][i], 'c' + (i % 5 + 1), String(i === CASE_SLOT ? 1 : i < CASE_SLOT ? i + 2 : i + 1).padStart(2, '0')]);
  const FILLS = { c1: ['#3a2a22', 'hex'], c2: ['#9fdcd5', 'arch', true], c3: ['#2b1f19', 'hexv'], c4: ['#f3efe8', 'vnotch', true], c5: ['#393635', 'archs'] };
  const layerB = $('orbitBack'), layerF = $('orbitFront'), worldB = $('worldBack'), worldF = $('worldFront'), sec = $('works'), hub = $('selHub'), cap = $('selCap');
  const N = PROJECTS.length; let R_TARGET = 420, PERSP = 1260;
  const sizing = () => { R_TARGET = Math.max(300, Math.min(640, innerWidth * 0.34)); PERSP = R_TARGET * 3; document.querySelectorAll('.orbit-stage').forEach(s => { s.style.perspective = PERSP + 'px'; }); };
  sizing(); addEventListener('resize', sizing);
  const BASE = 300 * (innerHeight > innerWidth ? 0.72 : 1), golden = Math.PI * (3 - Math.sqrt(5));
  const cards = PROJECTS.map((it, i) => {
    const y = 0.78 - (i / (N - 1)) * 1.56, rr = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i;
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
  const ph = $('stmtPh'); ph.style.setProperty('--photo', 'url(' + new URL(CONFIG.photo, document.baseURI).href + ')');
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
  const words = ['LORA MALY', 'Art Director & Visual Designer']; side.textContent = '';
  words.forEach((w, wi) => { const holder = document.createElement(wi ? 'span' : 'b'); [...w].forEach(ch => { const s = document.createElement('span'); s.className = 'fl'; s.textContent = ch === ' ' ? '\u00a0' : ch; s.style.transitionDelay = (k++ * 0.03).toFixed(2) + 's'; holder.appendChild(s); }); side.appendChild(holder); if (!wi) side.appendChild(document.createTextNode(' ')); });
  new IntersectionObserver(es => es.forEach(e => f.classList.toggle('is-in', e.isIntersecting)), { threshold: 0.2 }).observe(f);
}

/* 12-08 20:00 Lora: "Work" lands straight on Selected works with the cards in frame, not on the dark hexagon of its entrance.
   On desktop the section pins for its entrance; the finished view is at the end of that pin. Phones have no entrance, so the top is right. */
/* 15.12 Lora: a menu word takes you straight to its section, no ride through the screens in between */
function jumpTo(y){ if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo({ top: y, behavior: 'instant' }); }
function landY(el){ const y = el.getBoundingClientRect().top + scrollY;
  if (el.id === 'works' && matchMedia('(min-width: 821px) and (pointer: fine)').matches) return y + Math.max(0, el.offsetHeight - innerHeight);
  /* 12-13 Lora (phones): Works grows out of the hexagon over the first part of the section; land where it has grown, Critera in frame */
  if (el.id === 'works') return y + innerHeight * 0.6;
  return y; }
/* ================= sketch 4 ================= */
/* side menu bar: one word per section, the logo sits at its top, an aqua rail follows where you are */
{
  const bar = $('sbar'), ind = $('sbInd'), links = [...bar.querySelectorAll('a')];
  const targets = links.map(a => document.getElementById(a.dataset.from || a.dataset.t));  /* 12-08 Lora: 4 words; About lights from My approach, Praise covers achievements + kind words */
  links.forEach(a => {
    const t = a.textContent; a.textContent = '';
    [...t].forEach((ch, i) => { const s = document.createElement('span'); s.textContent = ch; s.style.transitionDelay = (i * 0.025) + 's'; a.appendChild(s); });
    a.addEventListener('click', e => { const el = document.getElementById(a.dataset.t); if (!el) return; e.preventDefault();
      const y = landY(el); jumpTo(y); });
  });
  /* the hero "works" tab lands the same way */
  document.querySelectorAll('a.tab[href="#works"], a.hwk').forEach(a => a.addEventListener('click', e => { const el = $('works'); if (!el) return; e.preventDefault();
    const y = landY(el); jumpTo(y); }));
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
  // 12-04: the dashed guide only shows where the solid line has not reached yet, so no dots show through it
  const gMask = mk('mask', { id: 'ppGhostMask', maskUnits: 'userSpaceOnUse', x: -720, y: -420, width: 1440, height: 860 }, svg);
  const gReveal = mk('path', { d: pd, fill: 'none', stroke: '#fff', 'stroke-width': 24 }, gMask);
  const ghost = mk('path', { class: 'pp-ghost', id: 'ppPath', d: pd, mask: 'url(#ppGhostMask)' }, svg);
  const edge = mk('path', { class: 'pp-edge', d: pd }, svg);
  const L = edge.getTotalLength(); edge.style.strokeDasharray = L; edge.style.strokeDashoffset = L;
  gReveal.style.strokeDasharray = L + ' ' + L; gReveal.style.strokeDashoffset = 0;
  // "scroll to walk through" travels along the same shape until the walk begins
  const inner = mk('path', { id: 'ppIn', d: pd, fill: 'none', transform: 'scale(.78)' }, svg);
  const hint = mk('text', { class: 'pp-hint', dy: 6 }, svg), hp = mk('textPath', { href: '#ppIn' }, hint);
  hp.textContent = ''; hint.style.display = 'none';
  const SHP = ['hex', 'hexv', 'arch', 'vnotch', 'archs'];
  const shapeG = (name, size, parent, cls) => { const g = mk('g', { class: cls }, parent), sh = SH[name], k = size / Math.max(sh.w, sh.h);
    const inner = mk('g', { transform: 'scale(' + k.toFixed(4) + ') translate(' + (-sh.c[0]) + ',' + (-sh.c[1]) + ')' }, g); sh.d.forEach(d => mk('path', { d }, inner)); return g; };
  const nodes = [];   // no copies on the corners: one shape walks and changes
  const labels = CP.map((v, i) => {
    const side = Math.abs(v[0]) < 5 ? 0 : Math.sign(v[0]), lx = v[0] * 1.05 + side * 30, ly = v[1] * 1.04 + (side ? 0 : -50) + (v[1] > 50 ? 44 : 0);   /* 12-01 21:00 closer to the corners */
    const g = mk('g', { class: 'pp-lab', transform: 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')' }, svg);
    const anchor = side > 0 ? 'start' : side < 0 ? 'end' : 'middle';
    const n = mk('text', { class: 'pp-num', 'text-anchor': anchor, y: -30 }, g); n.textContent = String(i + 1).padStart(2, '0');
    const t = mk('text', { class: 'pp-name', 'text-anchor': anchor, y: 2 }, g); t.textContent = STEPS[i];
    if (!i) g.classList.add('first'); return g; });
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
      // the walker springs toward the scroll position along the edge; the solid line and the step follow the walker, never run ahead of it (12-04)
      wvel = (wvel + (ep - wpos) * 0.12) * 0.7; wpos += wvel;
      const wp = clamp01(wpos);
      edge.style.strokeDashoffset = (L * (1 - wp)).toFixed(1);
      gReveal.style.strokeDashoffset = (-L * wp).toFixed(1);
      const [wx, wy] = ptAt(Math.min(wpos, 0.9999)), ang = Math.atan2(wvel, 0.01) * 0;
      { const eT = clamp01((wpos - 0.95) / 0.05), k2 = eT * eT * (3 - 2 * eT), fx = wx + (CP[0][0] - wx) * k2, fy = wy + (CP[0][1] - wy) * k2;   // it closes the circle exactly on Research
        walker.setAttribute('transform', 'translate(' + fx.toFixed(1) + ',' + fy.toFixed(1) + ')'); }
      walker.style.opacity = ep > 0.001 ? 1 : 0;
      const endT = clamp01((wpos - 0.95) / 0.05), sp = Math.max(0, Math.min(5.2, wpos * 5 + 0.04 + endT * endT * (3 - 2 * endT) * 0.2));   // past the last corner it finishes its turn back into the hexagon, whole
      forms.forEach((f, i) => { const T = 0.14, w = (i ? clamp01((sp - (i - T)) / (2 * T)) : 1) * (i < 5 ? clamp01((i + 1 + T - sp) / (2 * T)) : 1), e2 = w * w * (3 - 2 * w);
        f.style.opacity = e2.toFixed(3); f.setAttribute('transform', 'scale(' + (0.2 + 0.8 * e2).toFixed(3) + ') rotate(' + ((1 - e2) * (sp > i ? 90 : -90)).toFixed(1) + ')'); });
      const step = wp >= 0.995 ? 5 : Math.min(4, Math.floor(wp * 5 + 0.04));
      nodes.forEach((n, i) => { n.s.classList.toggle('on', i <= step && ep > 0.001); n.s.classList.toggle('cur', i === step); });
      labels.forEach((g, i) => { g.classList.toggle('on', i <= step && wp > 0.001); g.classList.toggle('cur', i === step); });
      labels[0].classList.toggle('pre', p > 0.075);   /* 12-07 Lora: "Research" appears just before its line starts, never earlier */
      const key = wp <= 0.001 ? -1 : step;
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
    a.addEventListener('click', e => { e.preventDefault(); toggle(false); const el = document.getElementById(a.dataset.t); if (el) setTimeout(() => { const y = landY(el); jumpTo(y); }, 350); });
  });
  const clips = () => { const b = btn.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2, big = Math.hypot(innerWidth, innerHeight) * 1.25;
    menu.style.setProperty('--mclip0', 'path("' + diaD(cx, cy, 0.5) + '")'); menu.style.setProperty('--mclip1', 'path("' + diaD(cx, cy, big) + '")'); };
  clips(); addEventListener('resize', clips);
  /* 12-13 Lora: all words white, the section you are in is aqua */
  const mark = () => { let k = -1; [...menu.querySelectorAll('a')].forEach((a, i) => { const el = document.getElementById(a.dataset.from || a.dataset.t); if (el && el.getBoundingClientRect().top < innerHeight * 0.5) k = i; });
    [...menu.querySelectorAll('a')].forEach((a, i) => a.classList.toggle('on', i === k)); };
  const toggle = on => { if (on) mark(); clips(); document.documentElement.classList.toggle('menu-open', on); btn.setAttribute('aria-expanded', on); };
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
  const layout = () => { span = Math.max(0, track.scrollWidth - innerWidth * (mobile() ? 0.94 : 0.97) - (mobile() ? innerWidth * 0.06 : 0)); sec.style.height = (span + innerHeight * 1.15) + 'px'; };
  /* 12-04 evening: desktop scroll ends when the last Critera photo is in the middle of the screen */
  const layout0 = layout;
  const layoutEnd = () => { layout0(); if (mobile()) return; const s3 = track.querySelector('.co-cr .sm.s3'); if (!s3) return; const ch = s3.parentElement;
    const tx = parseFloat(track.style.getPropertyValue('--mx-x')) || 0, T0 = track.getBoundingClientRect().left - tx, off = ch.getBoundingClientRect().left - track.getBoundingClientRect().left;
    const W = innerWidth, k = parseFloat(s3.dataset.k) || 1, f = (k - 1) * 900 / W, sc = s3.offsetLeft + s3.offsetWidth / 2, w = ch.offsetWidth;
    const L = (W / 2 - sc - f * (w / 2 - W / 2)) / (1 + f), want = T0 + off - L;
    if (want > 0 && want < span + innerWidth * 0.7){ span = want; sec.style.height = (span + innerHeight * 1.0) + 'px'; } };
  /* 12-05 21:51 Lora: the Google item starts from the middle of the screen (so it is readable before it leaves), and once the
     mint cone above has gone the section first rises a little, only then does the strip move left */
  let X0 = 0, D = 0;
  const startPos = () => { X0 = 0; D = 0; if (mobile()) return; const g = track.querySelector('.ach-g'); if (!g) return;
    const tx = parseFloat(track.style.getPropertyValue('--mx-x')) || 0, gl = g.getBoundingClientRect().left - tx;
    X0 = 0; D = innerHeight * 0.3;
    sec.style.height = (parseFloat(sec.style.height) + X0 + D) + 'px'; };
  /* 12-05 22:33 Lora: the Google photo starts from the middle of the screen, under the end of "achievements"; the heading stays where it is */
  const gStart = () => { const g = track.querySelector('.ach-g'), h = track.querySelector('.mx-head .l1'); if (!g || !h) return;
    if (mobile()){ g.style.marginLeft = ''; return; }
    g.style.marginLeft = '0px'; const gl = g.getBoundingClientRect().left, hr = h.getBoundingClientRect().right;
    g.style.marginLeft = Math.max(0, Math.round(hr - gl + 190)) + 'px'; };
  const layoutAll = () => { gStart(); layoutEnd(); startPos(); };
  layoutAll(); addEventListener('resize', layoutAll); if (document.fonts) document.fonts.ready.then(layoutAll);
  (function frame(){
    {
      const r = sec.getBoundingClientRect(), vh = innerHeight, mob = mobile();
      if (r.top < vh && r.bottom > 0){
        const p = clamp01((-r.top - D) / Math.max(1, r.height - vh - D)), X = X0 - p * (span + X0);
        /* the rise moves the strip inside the pinned frame (moving the frame itself cut the shadows at its bottom edge) */
        const rise = D ? -Math.min(Math.max(0, -r.top), D) * 0.3 : 0;
        track.style.transform = 'translate3d(' + X.toFixed(1) + 'px,' + rise.toFixed(1) + 'px,0)'; track.style.setProperty('--mx-x', X.toFixed(1) + 'px');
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
    // 12-16 Lora: a working cycle. Strategy on top, then clockwise Concept (was Creativity), Craft, Optimization (replaced Expertise), and round again
    { h: 'STRATEGY',   i: ['Market Research', 'Visual Research', 'Brand Positioning'],   dir: [0, -1] },
    { h: 'CONCEPT',    i: ['Original Ideas', 'Storytelling', 'Creative Solutions'], dir: [1, 0] },
    { h: 'CRAFT',      i: ['Art Direction', 'Visual Precision', 'Artistic Expression'],  dir: [0, 1] },
    { h: 'OPTIMIZATION', h2: ['OPTIMI-', 'ZATION'], i: ['Testing', 'Insights', 'Iteration'], dir: [-1, 0] }   // desktop: the long word in two lines so the block stays as narrow as the others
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
        a.hEl.textContent = a.h; a.hEl.setAttribute('x', a.dir[0] * 28); a.hEl.setAttribute('y', a.dir[1] * 28 + 6); a.hEl.style.textAnchor = 'middle';
      } else {  // desktop: a left-aligned block sitting inside its shape, clear of the centre
        const two = a.h2 ? 14 : 0, bx = 0, by = a.dir[1] * 24 - 18 - two / 2;   // top block a little higher, bottom a little lower, clear of the centre's corners
        a.hEl.setAttribute('x', bx); a.hEl.setAttribute('y', by); a.hEl.style.textAnchor = 'start';
        if (a.h2){ a.hEl.textContent = ''; a.h2.forEach((w, j) => { const ts = mk('tspan', { x: bx, dy: j ? two : 0 }, a.hEl); ts.textContent = w; }); }
        a.items.forEach((t, j) => { t.setAttribute('x', bx); t.setAttribute('y', by + two + 17 + j * 13); t.style.textAnchor = 'start'; });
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
  lk.href='css/fonts.css';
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
  lk.href = 'css/fonts.css'; document.head.appendChild(lk);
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

/* Ask me anything chat: version D shell. Behaviour ported 1:1 from her original Design Area chat (js/chat.js +
   the hero 2.0 script, 12-05): thinking pause, answer typed 3 letters / 12ms with a caret while the thread follows
   it line by line, long answers split into two messages, plain answer text beside her photo, feedback that can be
   switched or taken back, one row of questions that fills itself with an N+ counter, surprise button that rolls in
   and assembles, empty-send nudge, fading thread edges. Her colours, fonts and hexagon dots. */
{
const MAIL='larisamalyd@gmail.com', AV='assets/img/av.webp';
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
/* Ask me anything: product answers from Lora's original Design Area chat (js/chat.js KB), word for word.
   Merged into the site chat after its own questions; all sit behind the N+ chip or are found by typing. Edit the text in
   /mnt/project-files/ask-chat/answers/chat-product.md, then regenerate this file. */
/* Ask me anything: Lora's visual answers (from chat-visual-answers.md, word for word). Regenerate with gen_visual.py. */
window.ASK_KB_VISUAL=[{"id": "V1", "q": "What do you design?", "star": 1, "keys": ["what do you design", "kind", "take", "services", "creative", "specialties", "what do you do", "what kind of work do you take", "what are your services", "what can you make for me", "what are your creative specialties", "what can you design"], "text": "Art direction, branding, visual design, advertising, motion and digital products. I also make AI imagery and AI video, including commercials and product explainers."}, {"id": "V2", "q": "What makes your work different from other designers?", "star": 0, "keys": ["what makes your work different from other designers", "makes", "different", "choose", "what's", "style", "special", "signature", "sets", "apart", "creative", "strength", "why should i choose you", "what's your style", "what's special about you", "your signature", "what sets you apart", "what is your creative strength"], "text": "I come from both sides, creative and technical. I like finding an original idea, working out how to make it real, and then sitting with the details until it feels right."}, {"id": "V3", "q": "How would you describe your style?", "star": 0, "keys": ["how would you describe your style", "describe", "style", "recognizable", "look", "minimal", "bold", "colourful", "do you have a recognizable look", "is your work minimal"], "text": "Each project gets its own character. The audience, the subject and the idea decide whether it should be bold, playful or quiet."}, {"id": "V4", "q": "Are you a graphic designer, an art director or an artist?", "star": 0, "keys": ["are you a graphic designer an art director or an artist", "graphic", "director", "artist", "what's", "title", "creative", "independent", "meaning", "what's your title", "are you a creative director", "independent creative designer meaning"], "text": "Art Director, Visual Designer, Product AI Builder. My background is graphic design, advertising and product design, and most projects use a bit of all three."}, {"id": "V5", "q": "How long have you been designing?", "star": 0, "keys": ["how long have you been designing", "long", "been", "years", "experience", "start", "background", "years of experience", "when did you start", "your background"], "text": "For many years, across visual communication, branding and digital design, with 13+ of them in product design. I'm still learning new ways to make things, and I like that."}, {"id": "V6", "q": "Where did you study design?", "star": 0, "keys": ["where did you study design", "study", "education", "self", "taught", "degree", "are you self taught"], "text": "I have a Diploma in Graphic Design & Visual Communication from Western Galilee College. Since then I've kept studying UX, frontend development, motion, video production and AI."}, {"id": "V7", "q": "Who have you worked with?", "star": 0, "keys": ["who have you worked with", "worked", "clients", "brands", "companies", "names", "companies you worked for", "big names"], "text": "ElephantStock, Partner, Niloosoft and Critera, among others. That covers e-commerce, technology, telecom and financial services."}, {"id": "V8", "q": "Do you work alone or with a team?", "star": 0, "keys": ["do you work alone or with a team", "alone", "team", "freelancer", "studio", "else", "independently", "join", "freelancer or studio", "do you have a team", "who else works on my project", "can you work independently", "can you join our team"], "text": "Both. I've led a creative team, worked with outside specialists and run projects on my own. I'm happy to own a project from start to finish or to join a team you already have."}, {"id": "V9", "q": "Where are you based? Do you work with clients abroad?", "star": 0, "keys": ["where are you based do you work with clients abroad", "based", "clients", "abroad", "location", "israel", "remote", "time", "zone", "international", "time zone", "international clients"], "text": "I'm in Israel. At ElephantStock I worked with US teams on a brand selling to the American market, so working across time zones is familiar."}, {"id": "V10", "q": "What is \"many parts, one whole\"?", "star": 0, "keys": ["what is many parts one whole", "parts", "whole", "shapes", "site", "logo", "hexagons", "concept", "the shapes on the site", "your logo", "why hexagons", "the concept of this site"], "text": "Different disciplines working together as one experience. It's also how I approach a project."}, {"id": "V11", "q": "What inspires you?", "star": 0, "keys": ["what inspires you", "inspires", "ideas", "come", "influences", "references", "where do your ideas come from", "favourite designers"], "text": "Art, design, technology, and whatever world the project lives in. Visual research often takes me somewhere I didn't expect."}, {"id": "V12", "q": "What project are you most proud of?", "star": 0, "keys": ["what project are you most proud of", "proud", "highlight", "favourite project", "best work"], "text": "Critera shows the range I like working in. In 2 months I built the brand, the website and the AI video creative for a complex financial marketplace."}, {"id": "V13", "q": "Can you design a full brand identity?", "star": 1, "keys": ["can you design a full brand identity", "full", "brand", "identity", "branding", "scratch", "logo", "everything", "around", "visual", "rebrand", "branding from scratch", "logo and everything around it", "visual identity"], "text": "Yes. I've built brands from scratch and led full rebrands. The identity grows out of the business's positioning, its audience and its character."}, {"id": "V14", "q": "What's included in a brand identity?", "star": 0, "keys": ["what's included in a brand identity", "what's", "included", "brand", "identity", "package", "deliverables", "book", "guidelines", "brand package", "what do i get", "brand book"], "text": "It depends on the project. Usually a logo, typography, colours, imagery, graphic elements, and guidelines for using them across formats."}, {"id": "V15", "q": "Do you only make logos?", "star": 0, "keys": ["do you only make logos", "logos", "logo", "small", "logo only", "just a logo", "small logo job"], "text": "A logo can be a project on its own. I'll still want to know where it will live and how it fits with the rest of the brand."}, {"id": "V16", "q": "Can you refresh an existing brand without starting over?", "star": 0, "keys": ["can you refresh an existing brand without starting over", "refresh", "existing", "brand", "without", "starting", "over", "rebrand", "update", "logo", "modernize", "keep", "recognition", "rebrand vs refresh", "update my logo", "keep recognition"], "text": "Yes. First I look at what people already recognize, then at what needs to change. A good refresh gives the brand new energy and keeps what people know."}, {"id": "V17", "q": "How do you find the right look for a brand?", "star": 0, "keys": ["how do you find the right look for a brand", "find", "right", "look", "brand", "choose", "colours", "fonts", "moodboard", "direction", "how do you choose colours", "brand direction"], "text": "I start with market and visual research and explore a few directions based on the brand's positioning. Then I pick the strongest concept and build the type, colour and imagery around it."}, {"id": "V18", "q": "Do you name brands or write the copy too?", "star": 0, "keys": ["do you name brands or write the copy too", "name", "brands", "write", "copy", "naming", "slogan", "tagline", "brand", "voice", "copywriting", "brand voice"], "text": "I write messaging, headlines and scripts as part of my creative work. Naming or a full copywriting job depends on the brief."}, {"id": "V19", "q": "Do you design packaging?", "star": 0, "keys": ["do you design packaging", "packaging", "labels", "product", "bottle", "print", "product box"], "text": "I've designed products for retail shelves. For packaging, the product, format and print specs shape the work, so we'd start there."}, {"id": "V20", "q": "Do you design merch and signage?", "star": 0, "keys": ["do you design merch and signage", "merch", "signage", "t-shirts", "caps", "billboard", "stationery", "business", "cards", "business cards"], "text": "My graphic design background includes print, exhibitions and marketing materials. We'd define the formats and production details together."}, {"id": "V21", "q": "Do you create brand guidelines or a brand book?", "star": 0, "keys": ["do you create brand guidelines or a brand book", "create", "brand", "guidelines", "book", "style", "guide", "rules", "team", "logo", "style guide", "rules for my team", "how to use the logo"], "text": "Yes. I build visual systems and guidelines so your team can use the brand the same way everywhere."}, {"id": "V22", "q": "Can you make the brand work in Hebrew and English?", "star": 0, "keys": ["can you make the brand work in hebrew and english", "brand", "hebrew", "english", "bilingual", "logo", "russian", "multilingual", "rtl", "hebrew logo", "multilingual brand"], "text": "Yes. I work in Hebrew and English and know the right-to-left challenges well. The type and layout have to feel natural in both languages."}, {"id": "V23", "q": "Will my brand look good on social media too?", "star": 0, "keys": ["will my brand look good on social media too", "brand", "look", "social", "media", "instagram", "templates", "consistent", "feed", "instagram look", "social templates", "consistent feed"], "text": "I design the identity with social in mind from the start. The brand has to stay recognizable even small and moving fast in a feed."}, {"id": "V24", "q": "What is art direction, and do I need it?", "star": 1, "keys": ["what is art direction and do i need it", "direction", "director", "creative", "what does an art director do", "why art direction", "creative direction"], "text": "Art direction gives a project one visual idea. It ties together imagery, composition, typography, colour and motion so everything says the same thing."}, {"id": "V25", "q": "Can you art-direct a photo or video shoot?", "star": 0, "keys": ["can you art-direct a photo or video shoot", "art-direct", "photo", "video", "shoot", "photoshoot", "styling", "production", "set", "on set"], "text": "I can create the visual concept, the storyboard and the direction for a production. What a shoot needs on set depends on the project."}, {"id": "V26", "q": "Do you make illustrations or original artwork?", "star": 0, "keys": ["do you make illustrations or original artwork", "illustrations", "original", "artwork", "illustration", "digital", "visual", "pieces", "create", "custom", "digital art", "visual art", "art pieces", "can you create custom digital art"], "text": "Yes. Custom illustrations, icons, digital artwork and AI imagery. I like trying different techniques until one fits the idea."}, {"id": "V28", "q": "Can you create a visual campaign for a launch?", "star": 0, "keys": ["can you create a visual campaign for a launch", "create", "visual", "campaign", "launch", "visuals", "develop", "creative", "launch visuals", "key visual", "ad campaign", "can you develop launch creative"], "text": "Yes. For Critera's launch I created creative for 3 audiences, with a landing page for each and AI video ads."}, {"id": "V29", "q": "How do you keep many visuals consistent?", "star": 0, "keys": ["how do you keep many visuals consistent", "keep", "visuals", "consistent", "consistency", "visual", "system", "same", "look", "across", "everything", "visual system", "same look across everything"], "text": "I set the visual direction early and define the few elements that hold it together. After that, each image can vary and the brand still feels like itself."}, {"id": "V30", "q": "Do you work with photographers, 3D artists or animators?", "star": 0, "keys": ["do you work with photographers 3d artists or animators", "photographers", "artists", "animators", "collaborators", "partners", "external", "team", "external team"], "text": "I've managed freelancers and worked with creative and technical teams. If a project needs a specialist, we can bring one in."}, {"id": "V31", "q": "Can you work from my existing references?", "star": 0, "keys": ["can you work from my existing references", "existing", "references", "reference", "example", "pinterest", "board", "copy", "style", "i have a reference", "like this example", "pinterest board", "copy this style"], "text": "Of course. References show me what you respond to. I use them as a starting point for a direction that's your own."}, {"id": "V32", "q": "Do you make AI videos?", "star": 1, "keys": ["do you make ai videos", "videos", "video", "film", "commercial", "generated", "reel", "create", "produce", "films", "ai video", "ai film", "ai commercial", "generated video", "ai reel", "can you create a commercial with ai", "do you produce ai films"], "text": "Yes! I make AI videos for advertising, brands and digital products, from the idea and script through to the final edit."}, {"id": "V33", "q": "What kind of AI videos do you make?", "star": 0, "keys": ["what kind of ai videos do you make", "kind", "videos", "brand", "films", "product", "music", "video", "explainer", "social", "clips", "ads", "brand films", "product videos", "music video", "social clips"], "text": "Commercials, brand films, product videos, social ads and animated explainers. I often mix generated footage with motion graphics and typography."}, {"id": "V34", "q": "Which AI tools do you use?", "star": 0, "keys": ["which ai tools do you use", "tools", "midjourney", "runway", "sora", "kling", "firefly", "stable", "diffusion", "comfyui", "stack", "veo", "stable diffusion", "your stack"], "text": "Midjourney, Kling, Runway and Google Flow, plus others when a project calls for them. I edit in CapCut and keep using classic design tools next to the AI ones."}, {"id": "V35", "q": "Is AI video good enough for a real commercial?", "star": 0, "keys": ["is ai video good enough for a real commercial", "video", "enough", "real", "commercial", "quality", "replace", "shoot", "broadcast", "looks", "fake", "can it replace a shoot", "broadcast quality", "tv", "looks fake"], "text": "Yes, it can be. Whether it's right for yours depends on the concept, how exact the product has to look, and where the ad will run."}, {"id": "V36", "q": "How is AI video cheaper or faster than a regular shoot?", "star": 0, "keys": ["how is ai video cheaper or faster than a regular shoot", "video", "cheaper", "faster", "regular", "shoot", "cost", "production", "save", "money", "budget", "crew", "cost vs production", "save money", "no crew"], "text": "I can try scenes, characters and looks without organizing a shoot for every idea, which saves a lot of production work. Complex shots and revisions still take real time."}, {"id": "V37", "q": "How long does an AI video take to make?", "star": 0, "keys": ["how long does an ai video take to make", "long", "video", "take", "timeline", "turnaround", "days", "timeline for ai video", "how many days"], "text": "It depends on the length, the number of scenes, how consistent the characters need to be and how much animation there is. Once I know the concept, I can give you a timeline."}, {"id": "V38", "q": "What does AI do, and what do you do?", "star": 0, "keys": ["what does ai do and what do you do", "write", "prompts", "role", "human", "touch", "creative", "contribution", "makes", "decisions", "is it all ai", "do you just write prompts", "your role", "human touch", "what is your creative contribution", "who makes the creative decisions"], "text": "I write the idea, the visual direction, the script and the storyboard. Then I generate, choose, refine and edit. AI gives me more freedom to try things, but deciding what works is my job."}, {"id": "V39", "q": "Can you put my real product or my face into an AI video?", "star": 0, "keys": ["can you put my real product or my face into an ai video", "real", "product", "face", "video", "person", "brand", "character", "consistent", "avatar", "my product", "real person", "brand character", "consistent character"], "text": "I can work from references to keep a product or a character consistent. With real people, I only work with their consent. With products, I check every detail against the real thing."}, {"id": "V40", "q": "Can the AI video speak Hebrew or have a voiceover?", "star": 0, "keys": ["can the ai video speak hebrew or have a voiceover", "video", "speak", "hebrew", "voiceover", "narration", "sync", "dubbing", "music", "sound", "lip sync"], "text": "Yes, voiceover, narration and sound can all be part of it, in Hebrew or English. How good the voice and lip sync come out depends on the tools and the material."}, {"id": "V41", "q": "Can you make AI images for my brand or website?", "star": 0, "keys": ["can you make ai images for my brand or website", "images", "brand", "website", "photos", "generated", "product", "shots", "photography", "lifestyle", "ai photos", "generated images", "product shots", "ai photography", "lifestyle images"], "text": "Yes. Campaign images, product visuals and lifestyle scenes, made with AI and finished with classic design tools."}, {"id": "V42", "q": "Will AI images look like stock or generic?", "star": 0, "keys": ["will ai images look like stock or generic", "images", "look", "stock", "generic", "same", "everyone", "style", "uncanny", "generic ai look", "same as everyone", "ai style"], "text": "Not if there's a real visual direction behind them. I set the concept, control the composition and refine the results until they look like your brand and nobody else's."}, {"id": "V43", "q": "Can you edit or retouch with AI?", "star": 0, "keys": ["can you edit or retouch with ai", "edit", "retouch", "remove", "background", "extend", "image", "photos", "upscale", "remove background", "extend image", "fix photos"], "text": "Yes. I use AI together with Photoshop for edits like changing backgrounds or extending an image."}, {"id": "V44", "q": "Can you train an AI on my brand style?", "star": 0, "keys": ["can you train an ai on my brand style", "train", "brand", "style", "custom", "model", "lora", "consistent", "look", "custom model", "brand style ai", "consistent look"], "text": "I can build a consistent visual language from references and controlled generation. Training a custom model is a separate question we'd look at on its own."}, {"id": "V45", "q": "Do you make vertical videos for Reels and TikTok?", "star": 0, "keys": ["do you make vertical videos for reels and tiktok", "vertical", "videos", "reels", "tiktok", "shorts", "social", "video", "9:16", "social video"], "text": "Yes. I make ad and social video and adapt the framing and pacing for vertical."}, {"id": "V46", "q": "Can you animate my logo or my designs?", "star": 0, "keys": ["can you animate my logo or my designs", "animate", "logo", "animation", "motion", "graphics", "intro", "create", "logo animation", "motion graphics", "can you create motion graphics"], "text": "Yes. Motion graphics, animated type, logo animation and interface motion. I like every movement to have a reason."}, {"id": "V47", "q": "Who owns the AI images and videos you make for me?", "star": 0, "keys": ["who owns the ai images and videos you make for me", "owns", "images", "videos", "copyright", "rights", "ownership", "commercially", "license", "can i use it commercially"], "text": "It depends on the tools, the source material and what we agree. We check it before anything goes out commercially."}, {"id": "V48", "q": "Is it legal to use AI visuals in ads?", "star": 0, "keys": ["is it legal to use ai visuals in ads", "legal", "visuals", "safe", "copyright", "risk", "meta", "disclosure", "copyright risk", "meta ads"], "text": "Yes, AI visuals are used in ads. For each project we check the rights, the platform's rules and whether a label is required."}, {"id": "V49", "q": "Do you use other artists' work to make AI images?", "star": 0, "keys": ["do you use other artists' work to make ai images", "artists'", "images", "stealing", "ethics", "training", "data", "fair", "artists", "training data", "is it fair to artists"], "text": "I use references to explore directions, and the concept I build is original. I never present another artist's work as mine."}, {"id": "V50", "q": "Will people know it was made with AI? Do you label it?", "star": 0, "keys": ["will people know it was made with ai do you label it", "people", "know", "label", "disclosure", "transparent", "tell", "customers", "ai label", "tell my customers"], "text": "In my portfolio I always say which work is AI generated. In ads, labeling depends on the content and the platform's rules."}, {"id": "V51", "q": "Will AI replace designers?", "star": 0, "keys": ["will ai replace designers", "replace", "dead", "still", "future", "is design dead", "do i still need a designer", "future of design"], "text": "AI gives designers more room to explore and to produce. Understanding people, having an original idea and judging what's good is still human work."}, {"id": "V52", "q": "How do you avoid weird AI mistakes?", "star": 0, "keys": ["how do you avoid weird ai mistakes", "avoid", "weird", "mistakes", "extra", "fingers", "distortions", "quality", "control", "hallucinations", "extra fingers", "quality control"], "text": "I check everything closely, especially product details, continuity, text and motion. A shot that isn't good enough gets regenerated or fixed."}, {"id": "V53", "q": "Is my material safe when you use AI tools?", "star": 0, "keys": ["is my material safe when you use ai tools", "material", "safe", "tools", "privacy", "confidential", "data", "uploaded", "nda", "my data", "uploaded to ai"], "text": "Confidential material gets special care. Before anything goes into an AI tool, we agree on which tools are allowed and check how they handle data."}, {"id": "V54", "q": "Do you design websites?", "star": 0, "keys": ["do you design websites", "websites", "landing", "page", "site", "interactive", "website", "web design", "landing page", "ux for websites", "can you design an interactive website"], "text": "Yes. Websites, landing pages and interactive experiences. I like when a strong visual idea and a clear structure live on the same page."}, {"id": "V55", "q": "Do you build the website too, or only design it?", "star": 0, "keys": ["do you build the website too or only design it", "build", "website", "development", "code", "webflow", "wordpress", "framer", "builds", "who builds it"], "text": "I can design and build interactive sites with my frontend skills and AI coding tools. For complex production systems, it depends on the technical requirements."}, {"id": "V56", "q": "Do you design apps and digital products?", "star": 0, "keys": ["do you design apps and digital products", "apps", "digital", "products", "product", "saas", "app design", "ui", "ux", "product design"], "text": "Yes. Product design is a big part of my background: SaaS, CRM, enterprise systems and consumer products."}, {"id": "V57", "q": "Do you design ads for social and Google?", "star": 0, "keys": ["do you design ads for social and google", "social", "google", "banners", "creatives", "display", "meta", "performance", "creative", "create", "advertising", "visuals", "ad creatives", "display ads", "meta ads", "performance creative", "can you create advertising visuals"], "text": "Yes. Campaign creative, display ads and social video. The audience, the message and the format shape the concept."}, {"id": "V58", "q": "Do you make presentations and pitch decks?", "star": 0, "keys": ["do you make presentations and pitch decks", "presentations", "pitch", "decks", "deck", "investor", "presentation", "powerpoint", "keynote", "investor presentation"], "text": "Yes. Decks, one-pagers and marketing materials. I like finding a clear picture for a complicated idea."}, {"id": "V59", "q": "Do you design for e-commerce?", "star": 0, "keys": ["do you design for e-commerce", "e-commerce", "online", "store", "shopify", "product", "pages", "visuals", "creative", "experience", "online store", "product pages", "e-commerce visuals", "do you have e-commerce creative experience"], "text": "Absolutely. At ElephantStock I led creative and UX for a catalog of over 200,000 products: product imagery, campaigns, shopping flows and conversion."}, {"id": "V60", "q": "Do you make newsletters or email designs?", "star": 0, "keys": ["do you make newsletters or email designs", "newsletters", "email", "newsletter", "mailing"], "text": "Yes. At ElephantStock I designed the email templates, the creative assets and the visual language for our email marketing."}, {"id": "V61", "q": "How does a project start?", "star": 1, "keys": ["how does a project start", "start", "first", "step", "begin", "onboarding", "kickoff", "first step", "how do we begin"], "text": "With a conversation about your business, your audience and what the project should achieve. Then we define the scope and I start researching."}, {"id": "V62", "q": "What's your process?", "star": 0, "keys": ["what's your process", "what's", "process", "methodology", "steps", "workflow", "develop", "creative", "concept", "how do you work", "how do you develop a creative concept"], "text": "5 stages: research, concept, creation, evaluation and refinement. I explore a lot early and get very precise at the end."}, {"id": "V63", "q": "What do you need from me to start?", "star": 0, "keys": ["what do you need from me to start", "start", "brief", "materials", "prepare", "questionnaire", "what should i prepare"], "text": "Your goals, your audience, any brand materials you already have and any technical requirements. Whatever's missing, we figure out together."}, {"id": "V64", "q": "I don't have a brief. Can you help me shape it?", "star": 0, "keys": ["i don't have a brief can you help me shape it", "don't", "brief", "help", "shape", "idea", "sure", "define", "no idea yet", "not sure what i need", "help me define"], "text": "Yes. We can pin down the problem, the audience and the direction first, and decide on deliverables after."}, {"id": "V65", "q": "How many concepts or options do I get?", "star": 0, "keys": ["how many concepts or options do i get", "concepts", "options", "directions", "variations", "versions", "how many versions"], "text": "It depends on the scope. I like to explore a few directions early and develop the ones with the most potential."}, {"id": "V66", "q": "How many revisions are included?", "star": 0, "keys": ["how many revisions are included", "revisions", "included", "changes", "rounds", "feedback", "edits", "corrections", "rounds of feedback"], "text": "We agree on the number of revision rounds when we define the scope."}, {"id": "V67", "q": "How involved do I need to be?", "star": 0, "keys": ["how involved do i need to be", "involved", "time", "meetings", "approvals", "how much of my time"], "text": "I need you most at the key moments: setting the goals and choosing a direction. The other checkpoints depend on the project."}, {"id": "V68", "q": "How do you present the work?", "star": 0, "keys": ["how do you present the work", "present", "presentation", "mockups", "context", "will i see it in context"], "text": "In context, whenever I can: a campaign mockup, a storyboard or a clickable prototype. It's much easier to judge an idea that way."}, {"id": "V69", "q": "What if I don't like the first direction?", "star": 0, "keys": ["what if i don't like the first direction", "don't", "first", "direction", "happy", "start", "over", "wrong", "disagree", "not happy", "start over", "wrong direction"], "text": "Then I want to understand what isn't working for you. We go back to the brief and adjust the direction from there."}, {"id": "V70", "q": "How do you handle feedback from many people?", "star": 0, "keys": ["how do you handle feedback from many people", "handle", "feedback", "people", "committee", "stakeholders", "partners", "disagree", "many stakeholders", "partners disagree"], "text": "I listen to everyone and bring the conversation back to the goals we agreed on. Putting options side by side usually helps people decide."}, {"id": "V71", "q": "Do you research my market and competitors?", "star": 0, "keys": ["do you research my market and competitors", "research", "market", "competitors", "audience", "strategy", "conduct", "visual", "do you conduct visual research", "do you do market research"], "text": "Yes. Market research, visual research and talking with you are a big part of my process. I want to know who we're talking to before I decide how."}, {"id": "V72", "q": "How much does it cost?", "star": 1, "keys": ["how much does it cost", "cost", "price", "budget", "rate", "quote", "expensive", "fees", "how expensive"], "text": "It depends on the scope, the complexity and the deliverables. Tell me about the project and I'll tell you what it takes."}, {"id": "V73", "q": "Do you work by project or by the hour?", "star": 0, "keys": ["do you work by project or by the hour", "hour", "hourly", "fixed", "price", "retainer", "monthly", "fixed price"], "text": "I'm open to the arrangement that fits the project or role. The scope and expectations matter more to me than the format."}, {"id": "V75", "q": "Do I pay upfront?", "star": 0, "keys": ["do i pay upfront", "upfront", "payment", "terms", "deposit", "advance", "milestones", "invoice", "payment terms"], "text": "We agree on payment terms before the project starts."}, {"id": "V76", "q": "How long does a project take?", "star": 0, "keys": ["how long does a project take", "long", "take", "timeline", "deadline", "weeks", "months", "fast", "how fast"], "text": "It depends on the scope and the production. For example, Critera's branding, website and video creative took 2 months."}, {"id": "V77", "q": "Can you do a rush project?", "star": 0, "keys": ["can you do a rush project", "rush", "urgent", "asap", "tomorrow", "fast", "delivery", "fast delivery"], "text": "Depends on the deadline, the scope and my schedule. We'll look at what's realistic while keeping the quality."}, {"id": "V78", "q": "Are you available now?", "star": 0, "keys": ["are you available now", "available", "availability", "start", "free", "booked", "when can you start"], "text": "Write to me with your timeline and I'll tell you when I can start."}, {"id": "V79", "q": "Do you work with small businesses and startups?", "star": 0, "keys": ["do you work with small businesses and startups", "small", "businesses", "startups", "budget", "startup", "person", "business", "small budget", "one person business", "new business"], "text": "Yes. I've worked with startups and growing companies as well as big enterprises. I'm drawn to projects where good design can really change things."}, {"id": "V80", "q": "Do you work with big companies and agencies?", "star": 0, "keys": ["do you work with big companies and agencies", "companies", "agencies", "enterprise", "agency", "white", "label", "corporate", "white label"], "text": "Yes. Large enterprises, international e-commerce, and work alongside creative teams and outside specialists."}, {"id": "V81", "q": "Do you take long-term clients?", "star": 0, "keys": ["do you take long-term clients", "take", "long-term", "clients", "retainer", "ongoing", "in-house", "part", "time", "monthly", "support", "part time", "monthly support"], "text": "Yes. I like long creative partnerships, where a team knows it can count on me."}, {"id": "V82", "q": "Do you sign an NDA or a contract?", "star": 0, "keys": ["do you sign an nda or a contract", "sign", "contract", "agreement", "confidentiality", "nda"], "text": "Yes, we can sort out the contract and any confidentiality terms before we start."}, {"id": "V83", "q": "Which files will I get at the end?", "star": 0, "keys": ["which files will i get at the end", "files", "source", "figma", "formats", "deliverables", "source files", "ai files", "pdf", "svg"], "text": "The formats and the editable source files are agreed as part of the scope."}, {"id": "V84", "q": "Will I own the design?", "star": 0, "keys": ["will i own the design", "rights", "copyright", "ownership", "change", "later", "can i change it later"], "text": "Ownership and usage rights go into our agreement, including anything from third parties."}, {"id": "V85", "q": "Can I show your work for my brand everywhere?", "star": 0, "keys": ["can i show your work for my brand everywhere", "show", "brand", "everywhere", "usage", "print", "billboard", "unlimited", "tv", "unlimited use"], "text": "It depends on the usage rights and licenses we agree on. We'll go over where you plan to use it before production."}, {"id": "V86", "q": "Can you show my project in your portfolio?", "star": 0, "keys": ["can you show my project in your portfolio", "show", "portfolio", "confidential", "under", "confidential project", "under nda"], "text": "Only if you agree, and with extra care for confidential projects."}, {"id": "V87", "q": "Do you offer support after delivery?", "star": 0, "keys": ["do you offer support after delivery", "offer", "support", "after", "delivery", "maintenance", "small", "changes", "later", "after the project", "small changes later"], "text": "Yes, we can include ongoing support and updates in the scope."}, {"id": "V88", "q": "How do we communicate?", "star": 0, "keys": ["how do we communicate", "communicate", "whatsapp", "email", "zoom", "meetings", "response", "time", "response time"], "text": "Email is a good place to start. Then we pick what works for the project and set the checkpoints."}, {"id": "V89", "q": "Which tools do you use?", "star": 0, "keys": ["which tools do you use", "tools", "software", "figma", "adobe", "photoshop", "illustrator", "after", "effects", "toolbox", "after effects", "your toolbox", "what design and ai tools do you work with"], "text": "Figma, Photoshop and Illustrator. AI tools for research, images, video and interactive prototypes, and CapCut for editing."}, {"id": "V90", "q": "Do you design in Figma?", "star": 0, "keys": ["do you design in figma", "figma", "file", "edit", "system", "figma file", "can i edit", "design system in figma"], "text": "Yes. Figma is at the center of my digital work: design systems, prototypes and visual concepts."}, {"id": "V91", "q": "Do you work with fonts and custom typography?", "star": 0, "keys": ["do you work with fonts and custom typography", "fonts", "custom", "typography", "font", "lettering", "licensing", "custom font", "font licensing"], "text": "Typography is a big part of my work. I care about the choice of type, hierarchy, spacing and how text behaves in every format."}, {"id": "V92", "q": "Do you make 3D?", "star": 0, "keys": ["do you make 3d", "blender", "renders", "mockups", "3d"], "text": "At ElephantStock I worked on automated 3D product visualization. For a new project, it depends on what kind of 3D you need."}, {"id": "V93", "q": "Do you code?", "star": 0, "keys": ["do you code", "code", "html", "frontend", "developer", "know", "coding", "tools", "css", "do you know code", "do you use ai coding tools"], "text": "Yes. HTML and CSS, experience with Angular, and AI coding tools to build interactive prototypes and websites."}, {"id": "V94", "q": "How do you make sure designs work on mobile?", "star": 0, "keys": ["how do you make sure designs work on mobile", "sure", "mobile", "responsive", "phone", "first", "mobile first"], "text": "I think about mobile layouts and interactions from the start. At ElephantStock we worked mobile-first and used testing and analytics to improve the shopping experience."}, {"id": "V95", "q": "Do you care about accessibility?", "star": 0, "keys": ["do you care about accessibility", "care", "accessibility", "accessible", "contrast", "readability", "inclusive", "inclusive design"], "text": "Yes. Contrast, readability, focus states and accessible interactions. At ElephantStock we also trained with a US accessibility expert."}, {"id": "V96", "q": "Is this chat AI?", "star": 0, "keys": ["is this chat ai", "chat", "real", "answers", "trained", "model", "are you a bot", "is this real", "who answers", "trained model"], "text": "No. Every answer here I wrote in advance. Think of it as a small, interactive way to see my work and how I think."}, {"id": "V97", "q": "Do you speak Hebrew / Russian?", "star": 0, "keys": ["do you speak hebrew / russian", "speak", "hebrew", "russian", "languages", "עברית", "русский"], "text": "Hebrew and Russian are my native languages, and I work in English too."}, {"id": "V100", "q": "What would you design if you could pick anything?", "star": 0, "keys": ["what would you design if you could pick anything", "pick", "anything", "dream", "client", "dream project", "dream client"], "text": "Something that gives me room for an original visual idea and lets me bring it to life with imagery, motion or an interactive experience."}, {"id": "V101", "q": "What's the hardest design you ever made?", "star": 0, "keys": ["what's the hardest design you ever made", "what's", "hardest", "ever", "biggest", "challenge", "difficult", "failure", "lesson", "biggest challenge", "difficult project"], "text": "Simplifying B2B sales at Partner. I had to learn complicated business rules and the needs of several teams before I could design a workflow that fit inside the existing CRM."}, {"id": "V102", "q": "One tip for a business owner about design?", "star": 0, "keys": ["one tip for a business owner about design", "business", "owner", "advice", "know", "tip", "what should i know"], "text": "Start by asking what you want people to understand, feel or do. The creative work gets much clearer from there."}, {"id": "V103", "q": "Can I see more of your work?", "star": 0, "keys": ["can i see more of your work", "portfolio", "behance", "instagram", "dribbble", "cases", "more cases"], "text": "The selected work on this site is a good start. If you're looking for a particular kind of project, ask me and I'll show you more."}, {"id": "V104", "q": "How can I reach you?", "star": 0, "keys": ["how can i reach you", "reach", "contact", "email", "phone", "whatsapp", "hire", "book", "call", "hire you", "book a call"], "text": "Email works best. All my details are in the Contact section of this site."}, {"id": "V105", "q": "Can you create animated infographics?", "star": 0, "keys": ["can you create animated infographics", "create", "animated", "infographics", "diagrams", "motion", "infographic", "animation", "visual", "explanation", "animated infographics", "animated diagrams", "motion infographics", "infographic animation", "visual explanation"], "text": "Yes. Static and animated infographics that make complex information easy to follow. Motion helps me lead the eye and show how things connect."}, {"id": "V106", "q": "Can you visualize how a product or technology works?", "star": 0, "keys": ["can you visualize how a product or technology works", "visualize", "product", "technology", "technical", "visualization", "illustration", "process", "animation", "technical visualization", "technical illustration", "product visualization", "process visualization", "how it works animation"], "text": "Yes, with diagrams, illustrations and animation. My technical background helps me understand the logic first, and then I decide how to show it."}, {"id": "V107", "q": "Can you make explainer videos?", "star": 0, "keys": ["can you make explainer videos", "explainer", "videos", "video", "product", "animated", "service", "explanation", "process", "animation", "explainer video", "product explainer", "animated explainer", "service explanation", "process animation"], "text": "Yes. I build the explanation around your product or process with a script, a storyboard, motion graphics and, where it helps, AI footage."}, {"id": "V108", "q": "Can you create AI video ads for e-commerce?", "star": 0, "keys": ["can you create ai video ads for e-commerce", "create", "video", "e-commerce", "advertising", "product", "animated", "commercial", "lifestyle", "performance", "creative", "e-commerce advertising video", "ai product ads", "animated product commercial", "lifestyle video", "performance creative"], "text": "Yes! I mix AI visuals, animation and storytelling into ad videos. My e-commerce background taught me what makes people stop scrolling and want the product."}, {"id": "V109", "q": "Can you build a product with AI tools?", "star": 0, "keys": ["can you build a product with ai tools", "build", "product", "tools", "ai-assisted", "building", "vibe", "coding", "prototyping", "functional", "prototype", "interactive", "demo", "ai product build", "ai-assisted product building", "vibe coding", "ai prototyping", "functional prototype", "interactive demo"], "text": "I use AI coding tools together with my design and frontend skills to build working prototypes and interactive experiences. That way we can see the flows, interactions and logic before full development. A production system may still need engineers."}, {"id": "V110", "q": "How do you come up with original ideas?", "star": 0, "keys": ["how do you come up with original ideas", "come", "original", "ideas", "creative", "ideation", "concept", "development", "thinking", "brainstorming", "creative ideation", "concept development", "original ideas", "creative thinking"], "text": "I start by understanding the subject and looking at a lot of references. Once I know what has to be said, I look for unexpected connections and sketch possibilities. It's one of my favorite parts of the job."}, {"id": "V111", "q": "What does visual craft mean to you?", "star": 0, "keys": ["what does visual craft mean to you", "visual", "craft", "mean", "craftsmanship", "attention", "detail", "precision", "visual craftsmanship", "design craft", "attention to detail", "art craft", "visual precision"], "text": "The care that goes into composition, typography, colour, imagery and movement. I spend time on those details because people feel them, even when they can't name them."}, {"id": "V112", "q": "How do you measure creative success?", "star": 0, "keys": ["how do you measure creative success", "measure", "creative", "success", "performance", "campaign", "metrics", "conversion", "testing", "results", "creative performance", "campaign metrics", "ctr", "a", "b testing", "design results"], "text": "By the goal. In e-commerce we tracked conversion, funnels and A/B tests. For a brand or campaign, we agree up front on what success looks like and measure that."}, {"id": "V113", "q": "What did you do for Critera?", "star": 0, "keys": ["what did you do for critera", "critera", "branding", "marketing", "financial", "marketplace", "fintech", "campaign", "launch", "creative", "critera branding", "critera marketing", "financial marketplace", "fintech campaign", "launch creative"], "text": "Critera is an AI-assisted marketplace for corporate finance. I worked on the brand positioning, the visual identity, the website and the creative production: landing pages for 3 audiences, 4 video ads and a brand film, all in 2 months."}, {"id": "V114", "q": "What did you do at ElephantStock?", "star": 0, "keys": ["what did you do at elephantstock", "elephantstock", "creative", "e-commerce", "branding", "head", "google", "growth", "elephantstock creative", "e-commerce branding", "head of creative", "google growth lab"], "text": "I built and led the design team, did the full branding, and led creative across campaigns, email and video alongside product design. Our work contributed to 3x revenue growth while the company grew from 30 to over 200 employees."}, {"id": "V115", "q": "What is your experience with Google Growth Lab?", "star": 0, "keys": ["what is your experience with google growth lab", "experience", "google", "growth", "e-commerce", "recognition", "program", "google e-commerce growth lab", "google recognition", "top 10", "google program"], "text": "At ElephantStock, our company was selected for the Top 10 in Google's E-commerce Growth Lab. It recognized the whole company's work and growth, not one person."}, {"id": "V116", "q": "Can you develop a campaign concept?", "star": 0, "keys": ["can you develop a campaign concept", "develop", "campaign", "concept", "ideation", "creative", "advertising", "visual", "direction", "campaign ideation", "creative concept", "advertising concept", "key visual", "campaign direction"], "text": "Yes. I start from the audience and the message, then look for an idea strong enough to carry across images, video and digital."}, {"id": "V117", "q": "Do you create storyboards and scripts?", "star": 0, "keys": ["do you create storyboards and scripts", "create", "storyboards", "scripts", "storyboard", "scriptwriting", "shot", "planning", "video", "concept", "visual", "narrative", "shot planning", "video concept", "visual narrative"], "text": "Yes, for every video. They set the story, the pacing and the look before I generate or edit anything."}, {"id": "V118", "q": "Can you design interactive animations for websites?", "star": 0, "keys": ["can you design interactive animations for websites", "interactive", "animations", "websites", "motion", "scroll", "animation", "animated", "website", "micro-interactions", "interactive motion", "scroll animation", "web animation", "animated website"], "text": "Yes. I use motion to guide attention, explain ideas and respond to the user. With AI-assisted coding I can test real interactive behavior, not only static frames."}, {"id": "V119", "q": "Are you looking for a job or client projects?", "star": 0, "keys": ["are you looking for a job or client projects", "looking", "client", "full", "time", "creative", "role", "freelance", "director", "hiring", "collaboration", "full time creative role", "freelance creative", "art director job"], "text": "Both. I'm open to a creative role, a Product Designer role and project collaborations, especially where original ideas, visual craft and technology meet."}, {"id": "V120", "q": "How do you handle creative feedback?", "star": 0, "keys": ["how do you handle creative feedback", "handle", "creative", "feedback", "review", "critique", "revisions", "stakeholder", "creative review", "design critique", "stakeholder feedback"], "text": "I want to know why someone reacts to a design the way they do. Then we look at alternatives together and let the project's goals decide what to change."}, {"id": "V121", "q": "What do you enjoy most about AI creation?", "star": 0, "keys": ["what do you enjoy most about ai creation", "enjoy", "creation", "creative", "freedom", "generative", "process", "human", "creativity", "ai creative freedom", "why generative ai", "ai art process", "human creativity"], "text": "I can try ideas that used to need a whole production team, and I can try them early. Picking the right idea and polishing it is still the part I love most."}, {"id": "V122", "q": "Can you work on both branding and product design?", "star": 0, "keys": ["can you work on both branding and product design", "both", "branding", "product", "brand", "visual", "identity", "digital", "experience", "system", "brand and product", "visual identity and ux", "digital brand experience", "brand system"], "text": "Yes, I've done both my whole career. I like connecting how a brand looks with how people actually use its products."}, {"id": "V123", "q": "Can you design for different audiences?", "star": 0, "keys": ["can you design for different audiences", "different", "audiences", "audience", "segmentation", "marketing", "targeted", "creative", "personas", "audience segmentation", "b2b marketing", "b2c marketing", "targeted creative"], "text": "Yes. For Critera I wrote messaging and landing pages for borrowers, lenders and brokers. Each of them needed the same marketplace explained differently."}, {"id": "V124", "q": "Can you create digital characters?", "star": 0, "keys": ["can you create digital characters", "create", "digital", "characters", "character", "virtual", "consistent", "avatar", "ai characters", "character design", "virtual character", "consistent character", "ai avatar"], "text": "Yes, as part of storytelling and AI video. I design the character's look and keep it consistent from scene to scene."}, {"id": "V125", "q": "How do you balance creativity and business goals?", "star": 0, "keys": ["how do you balance creativity and business goals", "balance", "creativity", "business", "goals", "creative", "strategy", "objectives", "intent", "marketing", "creative strategy", "business objectives", "design with intent", "marketing design strategy"], "text": "I start with what the business needs to achieve. That gives the idea a purpose, and there's still plenty of room to experiment inside it."}, {"id": "V126", "q": "Can you work with developers?", "star": 0, "keys": ["can you work with developers", "developers", "development", "frontend", "collaboration", "implementation", "design to development", "frontend collaboration", "design qa"], "text": "Yes. I've worked closely with engineering teams and I code myself. I also review what gets built, because what users see is the live product, not the design file."}, {"id": "V127", "q": "Do you have experience leading creative teams?", "star": 0, "keys": ["do you have experience leading creative teams", "experience", "leading", "creative", "teams", "leadership", "head", "direction", "team", "mentoring", "creative leadership", "head of creative", "art direction team", "mentoring designers"], "text": "Yes. At ElephantStock I built and led the design team, hired and mentored designers and managed freelancers. I like teaching and building ideas together."}, {"id": "V128", "q": "How do you learn a new industry?", "star": 0, "keys": ["how do you learn a new industry", "learn", "industry", "domain", "research", "unfamiliar", "learning", "market", "discovery", "domain research", "unfamiliar industry", "learning a new market"], "text": "I talk to people who know the business, research the market and learn its terms and workflows. I've done this in e-commerce, telecom, HR and finance."}, {"id": "V129", "q": "Can you create product launch materials?", "star": 0, "keys": ["can you create product launch materials", "create", "product", "launch", "materials", "campaign", "market", "creative", "video", "landing", "page", "launch campaign", "go to market creative", "launch video", "launch landing page"], "text": "Yes. For Critera's launch I made the visual identity, the website, landing pages for each audience and the video creative, all feeling like one brand."}, {"id": "V130", "q": "What makes a good advertising video?", "star": 0, "keys": ["what makes a good advertising video", "makes", "advertising", "video", "hook", "creative", "commercial", "storytelling", "craft", "video hook", "ad creative", "commercial storytelling", "advertising craft"], "text": "A clear idea and a reason to keep watching. I think about the first seconds, the rhythm, the message and how naturally the product sits in the story."}];
/* 12-07 Lora: her own visual answers go into the chat. They replace the sample texts; her ★ questions are the visible buttons;
   the rest are found by typing (like the product answers). */
(function(){const V=(window.ASK_KB_VISUAL||[]).slice(),take=id=>{const i=V.findIndex(v=>v.id===id);return i<0?null:V.splice(i,1)[0]};
  const MAP={'What do you design?':'V1','How does a project start?':'V61','What does it cost?':'V72','How long does a project take?':'V76','What is your process?':'V62','Do you work in Hebrew?':'V97','How can I reach you?':'V104'};
  for(let i=KB.length-1;i>=0;i--){const k=KB[i];if(k.chip==='Do you use AI in your work?'){KB.splice(i,1);continue}
    const v=MAP[k.chip]&&take(MAP[k.chip]);k.hidden=1;
    if(v){k.text=v.text;k.keys=v.keys;if(v.star){k.star=v.id;k.chip=v.q}}}
  V.forEach(v=>KB.push(v.star?{chip:v.q,keys:v.keys,text:v.text,star:v.id}:{chip:null,keys:v.keys,text:v.text,hidden:1}));
  const num=k=>+String(k.star).slice(1);const stars=KB.filter(k=>k.star).sort((a,b)=>num(a)-num(b));stars.forEach(k=>{delete k.hidden});
  const rest=KB.filter(k=>!k.star);KB.length=0;KB.push(...stars,...rest);})();
if(!window.ASK_KB_PRODUCT)window.ASK_KB_PRODUCT=[{"chip":"What's your AI work?","hidden":1,"keys":["ai","artificial","ml","machine","decision support"],"text":"My AI work focuses on decision support and Human-in-the-Loop architectures in complex enterprise environments. At Partner, I designed AI Call Summary - an agent that condenses customer calls into summaries reps and managers use daily, always linked back to the source. I also redesigned technician field dispatch from tables to a live map with prioritization - assignment went from ~8 to ~4 minutes, and it's in daily use. On top of it I designed an agentic layer as a concept, where multi-agent workflows evaluate real-time variables - traffic patterns, weather constraints, technician schedules, admin priorities - to generate route recommendations. My focus was the UX logic: managing latency, building user trust, handling edge cases, and keeping the dispatcher in control. Beyond product features, I use AI daily in my design process - Claude and ChatGPT for research and synthetic user testing, Midjourney and Runway for quick conceptual assets, and rapid prototyping tools. I'm always transparent about what is live in production versus conceptual exploration.","tags":["Assignment ~8 to ~4 min","Agentic layer - concept"]},{"chip":"How do you design AI agents?","keys":["agent","agents","ai agents","agentic","autonomous","trust","confidence","loop","hitl","control"],"text":"I want AI to make complex tasks easier while keeping the user in control.\n\nWhen I design AI agents, I focus on clear boundaries, explainable recommendations, confidence levels, and an easy way to adjust or override decisions.","more":"Take technician dispatch, for example. An AI agent can recommend an assignment based on traffic, weather, technician availability, and user preferences.\n\nThe interface should explain why a particular technician was recommended, provide clear feedback while the AI is processing information, and indicate when a recommendation needs verification.\n\nThe dispatcher should always be able to change the decision without disrupting the workflow.","tags":["Human-in-the-loop by default","Concept work - clearly labeled"],"hidden":1},{"chip":"What do people say about you?","keys":["people say","colleagues","managers","references","recommend","testimonial","feedback about","המלצות","ממליצים","קולגות"],"text":"Here is what colleagues and clients wrote about working with me on LinkedIn.","people":[{"name":"Ronen Chen","role":"CEO · DoubleRo (ElephantStock)","img":"assets/img/img-01.webp","quote":"I had the pleasure of working with Larisa and she’s easily one of the best designers I’ve worked with. Larisa is the full package, she nails everything from UX and branding to high level creative direction. What always impressed me most was her pace: she is super fast and somehow always delivers top notch work even on crazy deadlines. Any team would be super lucky to have her. I’d jump at the chance to work with her again!"},{"name":"Stas Birman","role":"IT SOA/EAI Development Team Leader · Partner Israel","img":"assets/img/img-02.webp","quote":"She has a rare talent for bridging design and complex architecture. She asks the right questions, understands system constraints, and builds systems that are intuitive for users and streamlined for developers."},{"name":"Michael Chachashvili","role":"Founder · Shopping Ads Solutions & Customer acquisition specialist","img":"assets/img/img-03.webp","quote":"An exceptional Product Design Lead. She brings deep systemic thinking, solves heavy B2B data challenges, and leads product strategy with incredible professionalism and dedication."}],"outro":"Full references and contacts are available on request - write me and I’ll connect you.","tags":["References on request"],"hidden":1},{"chip":"What is your methodology?","hidden":1,"keys":["methodology","process","method","approach","production-ready","production ready","dev-ready","how do you work","workflow","design process","research","ux","user experience","ux design","מתודולוגיה","תהליך","עיצוב"],"text":"I like to understand how things work before I start designing. I look at the business logic, the users, the data, and the technology behind the product.\n\nFor complex systems, I use Object-Oriented UX (OOUX) to map objects and their relationships. Once the structure makes sense, I focus on workflows, interactions, and visual design.","more":"I agree on the goals, scope, and timeline with Product. Depending on the project, I interview users, observe real workflows, analyze data, and run workshops with up to 30 stakeholders from different departments.\n\nI work with a design system from the start, moving from early sketches to high-fidelity designs and detailed specifications.\n\nI stay involved throughout development, UX/UI QA, pilot testing, and rollout. I care about the final product, not just the design in Figma.","tags":["Research → OOUX → HITL patterns"]},{"chip":"What shipped at Partner?","keys":["partner","ship","telecom","crm","erp","electric","launch","built at","פרטנר"],"text":"From 2022 to 2026, I was the sole design lead on new projects across Partner's IT organization, working with CRM, ERP, DevOps, Engineering, Communications, and Fintech teams.\n\nI built a unified design system, designed Partner Electric, which went live in 2 months, and designed AI Call Summary, now used daily by service reps and managers.\n\n2 results I'm particularly proud of: reducing cellular order handling time from 9 minutes to 1.5 and cutting technician assignment time by an estimated half.","more":"**Fiber Dispatch & AI Decision Support**\n\nI redesigned technician dispatch, replacing tables with a live map and task prioritization. Based on estimates with the operations team, assignment time dropped from approximately 8 to 4 minutes. The system is in daily use.\n\nI also designed and demonstrated an AI decision-support concept that uses real-time data to recommend technicians while keeping the dispatcher in control.\n\n**Core CRM & Sales**\n\nPartner's core CRM supports a subscriber base covering roughly a third of Israel. I designed workflows for different roles and departments, including a bundled cellular order flow that reduced handling time from 9 minutes to 1.5.\n\n**B2B Provisioning & Billing**\n\nI simplified complex telecom orders, engineering requirements, and automated processes into clear, easy-to-use workflows for creating quotes.\n\nEstimated throughput increased by around 30%, and billing leakage dropped from approximately 10% to zero.\n\n**Partner Electric**\n\nEnd-to-end product design for Partner's entry into the electricity market, including regulatory and billing requirements. Live in 2 months.\n\n**Unified Design System**\n\nA shared library of tokens and components adopted across multiple products, improving consistency and collaboration between design and development.\n\n**Operational Portals**\n\nI redesigned legacy administrative tools around the everyday needs of call center and operations teams.","tags":["Launched in 2 months","Order time: 9 min to 1.5","Design system adopted across products"],"hidden":1},{"chip":"Have you led a team?","keys":["lead","team","manage","management","mentor","head","hire","grew","leadership","צוות","ניהול"],"text":"Yes. I was Head of UX/UI & Creative at ElephantStock, where I built and led the design team as the company grew from 30 to over 200 employees.\n\nOur work contributed to 3x revenue growth and the company's Top 10 selection for Google's E-commerce Growth Lab.\n\nI enjoy helping designers grow, sharing knowledge, and creating an environment where good ideas can come from anyone.","more":"I recruited and mentored designers and a video creator, managed external freelancers, and established design processes that could grow with the company.\n\nI worked directly with executive leadership, product managers, and engineering leads, balancing business goals, user needs, and visual quality.\n\nFor me, design leadership also means setting clear standards and leading by example.","tags":["3x revenue growth","Team built from zero"],"hidden":1},{"chip":"Have you built a design system?","keys":["design system","design systems","tokens","variables","dark mode","light mode","color modes","theming","themes","component library","ui language","atomic","דיזיין סיסטם","מערכת עיצוב"],"text":"Yes. I've built design systems for both enterprise products and my own portfolio.\n\nAt Partner, I created a unified design system adopted across CRM, ERP, and fintech products.\n\nI work with Atomic Design principles, Figma variables, primitive and semantic tokens, and reusable components.\n\nI also keep the development side in mind, so the system is practical for both designers and developers.","tags":["Adopted across products","Shorter design-to-dev cycles"],"hidden":1},{"chip":"How do you measure success?","hidden":1,"keys":["measure","success","metrics","kpi","impact","results","data","analytics","numbers"],"text":"It depends on what we're trying to improve.\n\nIn e-commerce, I look at conversion, revenue, and where users drop off. In enterprise systems, I focus on how quickly and accurately people can complete their daily tasks.\n\nA good design should make a measurable difference in how people use the product.","more":"At Partner, we reduced cellular order handling time from 9 minutes to 1.5. Technician assignment time also dropped from approximately 8 to 4 minutes, based on operational estimates.\n\nAt ElephantStock, we used A/B testing and funnel analytics to improve the shopping experience across a catalog of over 200,000 products.\n\nFor AI features, I also consider how often users accept, question, or override recommendations. These can help us understand how much users trust the system.","tags":["A/B tested conversion lifts","Order time: 9 min to 1.5"]},{"chip":null,"keys":["use ai","daily","tools","tool","figma","stack","software","photoshop","illustrator","chatgpt","claude","midjourney","workflow ai","prototype","prototypes","high-fidelity prototypes","high fidelity prototypes","framer","copilot","claude design","lovable","פיגמה","כלים"],"text":"I use AI throughout my design process. It helps me research unfamiliar topics, understand complex requirements, explore different solutions, identify edge cases, and build interactive prototypes.\n\nWhat I really enjoy is being able to test an idea much earlier, sometimes before I've even finished the design.\n\nAI gives me more room to explore, but the design decisions are still mine.","more":"I use Claude, ChatGPT, and Copilot for research, analysis, and product logic.\n\nFor interactive prototypes, I work with Claude Code, Claude Design, and Figma Make.\n\nFor visual exploration and motion, I use Midjourney, Runway, and Kling. I also work with Lottie for lightweight UI animations.","tags":["This site is the demo"],"hidden":1},{"chip":null,"keys":["looking for","next role","company","what role","job","position","seeking","מחפשת","משרה"],"text":"I'm open to my next role as a Senior or Lead Product Designer, to creative roles and to project work.\n\nI'm particularly interested in complex systems, AI-driven products, and challenging UX problems that also give me room to do great visual design.\n\nI'd love to work with a collaborative team that cares about product quality, values good design, and maintains a healthy work-life balance.\n\nI'm open to both Israeli companies and international teams.\n\nWhat kind of product are you hiring for?","tags":["Senior / Lead · AI focus"],"hidden":1},{"chip":null,"keys":["contact","email","hire","available","start","remote","salary","location","reach","קשר","טלפון","מייל","שכר"],"text":"Email is usually the easiest way to reach me: larisamalyd@gmail.com. You can also contact me by phone or WhatsApp at +972-50-6763066.\n\nI'm based in Israel and usually respond quickly.","tags":["larisamalyd@gmail.com"],"hidden":1},{"chip":null,"keys":["failure","fail","failed","tell me about a failure","what didn't work","a project that failed","have you ever failed","biggest challenge","something you couldn't ship","a project that never launched","hardest constraint you faced","how do you handle regulation","a project you gave up on"],"text":"At Partner, fixed-line services, internet, and TV already come together in a single order. Cellular, however, lives in a separate world - plans, devices, accessories, and equipment, each with its own flow. That's how the industry has always worked, and no carrier in Israel has successfully unified both worlds into a single order.\n\nWe saw an opportunity hidden in this friction. Customers ready to buy everything still had to complete two separate journeys - exactly the kind of moment where sales are lost. Our vision was simple: one order, both worlds.\n\nUnfortunately, the project never launched. The blocker wasn't the user experience - it was the combination of architectural limitations, legacy systems, and regulatory constraints. The vision was sound, but the technology ecosystem wasn't ready to support it.\n\nWe're still hopeful that as technology evolves, the opportunity will return - and when it does, this vision will finally become possible.","tags":[],"hidden":1},{"chip":null,"keys":["real","really","fake","prove","actually","buzzword","believe","honest"],"text":"Fair question. There's a lot of hype around AI right now.\n\nI make a clear distinction between shipped products and design concepts in my portfolio. I also identify estimated results as estimates.\n\nIf you're curious about a particular project, metric, or prototype, feel free to ask. I'm happy to explain the work behind it.","tags":["Shipped marked shipped · concepts marked concept"],"hidden":1},{"chip":null,"keys":["why hire","why you","better than","special","stand out","why should","hire you","should i hire"],"text":"My strength is the combination of complex UX, strong UI craft, and technical understanding.\n\nI enjoy figuring out how a system works, simplifying difficult workflows, and creating interfaces that feel natural to use and look great.\n\nMy frontend knowledge also helps me collaborate closely with developers and stay involved beyond the design stage.","more":"Over the years, I've built and led a design team, created design systems, worked on branding and conversion optimization, and designed AI-powered experiences.\n\nHaving worked across enterprise SaaS, e-commerce, telecom, and fintech gives me a broader perspective when making product decisions.\n\nI bring that experience into every new project.","tags":["larisamalyd@gmail.com"],"hidden":1},{"chip":null,"keys":["generic","boring","not impressed","seen this","nothing special","unimpressive"],"text":"Fair enough. I'd be interested to hear what you think is missing.\n\nIf you're curious about the work behind the screens, pick a project and ask me a challenging question about it.\n\nThere's usually much more to the story than what you see in the final design.\n\nOr write to me directly: larisamalyd@gmail.com.","tags":["Ask me the hardest question"],"hidden":1},{"chip":null,"keys":["replace","obsolete","ai will","no need designers","replace designers","end of design"],"text":"I see AI as a tool, and a very good one.\n\nIt saves me time on exploration, prototyping, and repetitive tasks. It also opens up possibilities I wouldn't have had time to explore before. That gives me much more creative freedom.\n\nUnderstanding users, complex systems, and business needs is still the designer's job.\n\nI don't think AI replaces designers. It gives us more room to think, explore, and solve meaningful problems.","tags":["Designing the judgment layer"],"hidden":1},{"chip":null,"keys":["hi","hello","hey","good morning","good evening","shalom"],"text":"Hi! Glad you're here :)\n\nAsk me anything about my experience, my projects, or how I work. You can also start with one of the questions below.","tags":[],"hidden":1},{"chip":null,"keys":["thanks","thank you","thx","thank"],"text":"You're welcome! Anything else you're curious about?","tags":[],"hidden":1},{"chip":null,"keys":["nice site","cool site","great site","love this","awesome","beautiful","impressive"],"text":"Thank you! 💜 I really enjoyed designing and building it.\n\nFeel free to explore or ask me how I put it all together.","tags":[],"hidden":1},{"chip":null,"keys":["who are you","what is this","this chat","how was this site","built this site","are you a bot","are you ai","chatbot","who made"],"text":"I'm the scripted version of Lora. :)\n\nI designed this site in Figma, built a complete design system, and used AI tools to bring it to life.\n\nThe answers in this chat were written in advance. There's no live AI behind it.\n\nIt's also a little example of how I work, from information architecture and interaction design to visual craft and implementation.","tags":["Written in advance · no live AI"],"hidden":1},{"chip":null,"keys":["how are you","how r u","whats up","what's up","how is it going"],"text":"Doing great! My portfolio is live, and someone's actually talking to it. :)\n\nHow are you?","tags":[],"hidden":1},{"chip":null,"keys":["cv","resume","download resume","your cv","see your resume","קורות חיים","רזומה"],"text":"Of course! You'll find my full resume in the Resume tab above, where you can also download it as a PDF.\n\nThe short version? 13+ years in product design, with a focus on complex systems, UI craft, and AI-powered experiences.","tags":[],"hidden":1},{"chip":null,"keys":["position","role","opportunity","job offer","recruiter","we are looking","open role","vacancy","hiring for"],"text":"That's exactly why I'm here!\n\nI'd love to hear more about the role and the product you're working on.\n\nFeel free to reach out directly at larisamalyd@gmail.com or 050-6763066. I usually respond quickly.","tags":["larisamalyd@gmail.com · 050-6763066"],"hidden":1},{"chip":null,"keys":["larisa or lora","lora or larisa","why lora","real name","your name"],"text":"Good eye. Larisa is the official version, Lora is what friends call me - and if you’re here asking questions, you’re leaning Lora already.","tags":[],"hidden":1},{"chip":null,"keys":["ui","visual design","interface design","visual","craft","pixel","ui craft","visual craft","ui craftsmanship","craftsmanship","attention to detail","small details","design details","detail oriented","typography","fonts","composition","hierarchy","visual hierarchy","layout","spacing","color","colors","visual rhythm","iconography","icons","grid","polished","polish","high-fidelity","high fidelity","perceived quality","pixel perfect","look and feel","aesthetics","ui designer","senior ui designer","ui focus","premium","look premium","interface","good interface","grids","font","with fonts","typefaces","mockups","visual skills","visual designer"],"text":"UI craft is what I do best. I design interfaces with intention. Every spacing, weight and color is a decision.\n\nThe small details are where a product starts to feel premium - and that's where I invest my time.","tags":[],"hidden":1},{"chip":null,"keys":["design qa","ui qa","ux qa","qa","implementation","check the implementation","developers","with developers","build it right","after handoff","quality assurance","design review","implementation review","after release","build review"],"text":"I stay involved throughout development.\n\nI review the actual build in the browser, checking everything from spacing and typography to interactions and component states.\n\nI work directly with developers to close the gaps between the design and the implementation.\n\nAfter release, I continue improving the product in iterations, based on feedback and what we learn from real use.\n\nFor me, design doesn't end with the handoff.","tags":[],"hidden":1},{"chip":null,"keys":["detailed states","states","error message","error messages","loading","empty and error","ui states","component states","interaction states","hover","focus state","pressed","loading state","loading states","error state","error states","success state","disabled","disabled state"],"text":"I design every component state so users understand what's happening and what they can do next.\n\nHover and focus show what's interactive. A pressed state confirms that an interaction has registered.\n\nLoading states show progress and keep the layout stable. Error states explain what went wrong and how to fix it. Success states confirm that an action is complete.\n\nDisabled states should remain readable and explain why an action is unavailable. Empty states should guide users toward the next step.","tags":[],"hidden":1},{"chip":null,"keys":["visual direction","direction","design style","your style","style","taste","own look","look and identity","art direction","creative direction","branding","brand","brand identity","visual identity","visual language","imagery"],"text":"I define the visual direction of a product: color, typography, imagery, and the creative idea that ties everything together.\n\nAs Head of UX/UI & Creative at ElephantStock, I led branding and creative strategy, guiding the visual and UX direction across product, frontend, and art teams.\n\nMy goal was to create a consistent brand experience across every touchpoint.\n\nMy background in graphic design and advertising gives me a strong foundation for this work.","tags":[],"hidden":1},{"chip":"Are you more UI or UX?","keys":["ui or ux","ux or ui","ui or","or ux","ui better","ux better","than your ux","than your ui","better at ui","better at ux","kind of designer","type of designer","what designer","ux designer","ux balance","ui balance","visual or","ui or a ux","ux or a ui","ux vs ui","ui vs ux","ui/ux balance","ui ux balance","ux/ui balance","more ui","more ux","ux and ui","ui and ux","both ux and ui","both ui and ux","main strength","strongest skill","strength","stronger","generalist","specialist","end-to-end","end to end","visual or product","ux or visual"],"text":"UI or UX? Both. 50/50, and that's my strength.\n\nUX is how I think. UI is what I love.\n\nI bring them together to create products that work well and look great.","more":"UX is where I start: the user, the workflow, and the logic behind the system.\n\nI bring structure to complex products with multiple roles, rules, and large amounts of data, so people can reach their goals quickly and confidently.\n\nUI is where I bring the craft. Every detail, from spacing and font weight to color, is a deliberate decision. Each product gets its own visual concept.\n\nIt's those small details that make a product feel refined and premium.\n\nIf I had to choose one, UI craft is where I stand out. And my UI is strong because the UX behind it is solid.","tags":[],"hidden":1},{"chip":null,"keys":["choose one","had to choose","have to choose","pick one","if you had to","only one"],"text":"UI craft is where I stand out.\n\nAnd my UI is strong because the UX behind it is solid.","tags":[],"hidden":1},{"chip":null,"keys":["good ux","ux mean","ux means","what is ux","great ux","ux to you"],"text":"Good UX means users can reach their goals quickly and confidently, even in a highly complex system.","tags":[],"hidden":1},{"chip":null,"keys":["ui","ui craft","craft","craft mean","craft means","ui craft mean","ui craft means","what is ui craft","craft to you"],"text":"Every detail is a decision, from spacing and font weight to color.\n\nIt's the small details that make a product feel refined and premium.","tags":[],"hidden":1},{"chip":null,"keys":["start with","do you start","which one do you start","where do you start","start first","ux first","ui first","which first","begin with"],"text":"Always UX: the problem, the workflow, and the structure.\n\nThen UI brings clarity and character to the experience.","tags":[],"hidden":1},{"chip":null,"keys":["strengths","your strengths","best at","you best at","superpower","super power","what makes you different","makes you different","biggest strength"],"text":"I make complex products clear and beautiful.\n\nI think in UX and bring that thinking to life through UI craft. I can take a product from its underlying logic all the way to the last pixel.\n\nI work fast, stay calm under pressure, and follow my designs through to implementation.","tags":[],"link":{"href":"#works","label":"See my work"},"hidden":1},{"chip":null,"keys":["weaknesses","weakness","your weakness","areas to improve","area to improve","improve in yourself","what is hard for you","hard for you","biggest weakness"],"text":"I tend to take a lot of responsibility for the final result.\n\nIn every role I've held, a lot depended on me. I got used to carrying everything myself and making sure it all went well.\n\nToday, I work differently. I bring people in early, agree on clear checkpoints, and trust the team between them.\n\nWe get better results, and we get there faster.","tags":[],"hidden":1},{"chip":"A conflict you solved?","keys":["conflict","conflicts","disagreed","disagreement","disagreements","stakeholder disagreement","push back","pushback","pushed back","say no","said no","convince","convinced","changed someone","change someone","changed their mind","without authority","difficult stakeholder","difficult stakeholders","conflicting needs","in trouble","refused","accept your design","don't accept","not accept","tough constraints","simplified","complex process"],"text":"At Partner, the B2B sales managers refused to use our shared CRM. It was built around consumer sales, and they wanted a separate system. They had rejected every proposed solution before I joined the project.\n\nI disagreed because orders, the product catalog, and pricing needed to stay in one place.\n\nSo I sat down with each team, listened to what they needed, and designed a dedicated B2B workflow within the existing CRM.\n\nOnce they tried the interactive prototype, we were able to move forward. The solution went live and is still in use today.","more":"B2B sales are complex. A single deal is essentially a project involving multiple orders, products, engineering teams, and addresses across different branches.\n\nThe existing consumer sales flow required reps to complete every form and compliance step before they could even send out a quote.\n\nI redesigned the workflow so reps could create quotes quickly while keeping orders flexible. I moved forms and compliance requirements to the stages where they were actually needed and gave engineering a clear role in the process.\n\nThroughput increased by an estimated 30%, and billing leakage dropped from around 10% to zero once the manual steps were automated.\n\nThe sales managers were right about the problem, but a separate system wasn't the answer.\n\nI've found that listening first and giving people a prototype they can actually try often gets you further than any debate.","tags":["Throughput up an estimated ~30%","Billing leakage ~10% to zero"],"hidden":1},{"chip":null,"keys":["earlier solutions","previous solutions","part of the earlier","were you part","before you joined"],"text":"No. I joined the project after those solutions had already been rejected.","tags":[],"hidden":1},{"chip":null,"keys":["separate system","own system","their own system","why couldn't they","why not a separate"],"text":"Orders, the product catalog, and pricing needed to stay connected within the same system. A separate CRM would have broken that connection.","tags":[],"hidden":1},{"chip":null,"keys":["how was the 30","the 30","30 percent","thirty percent","measure the 30","throughput"],"text":"The 30% increase in throughput is an estimate, and I always present it that way.\n\nThe reduction in billing leakage, from around 10% to zero, came from automating the manual steps.","tags":[],"hidden":1},{"chip":null,"keys":["compliance steps","compliance removed","remove compliance","removed compliance","skip compliance","compliance"],"text":"No. I simply moved the compliance steps to the stages where they were actually needed. Nothing was removed.","tags":[],"hidden":1},{"chip":null,"keys":["partner electric","partner","electric","electricity","under pressure","pressure","tight deadline","tight deadlines","deadline","deadlines","in 2 months","2 months","two months","outsource","outsourced"],"text":"Partner Electric was Partner's entry into the electricity market.\n\nThe original plan was to outsource the project. The assumption was that it was too complex for our existing CRM and would take 6 months and a substantial budget.\n\nWe took it on ourselves instead.\n\nOur research showed that we could adapt the existing CRM, even though selling electricity involves very different processes from selling telecom services.\n\nWe went live in just 2 months, meeting all regulatory and billing requirements.","tags":["Live in 2 months"],"hidden":1},{"chip":null,"keys":["international teams","international","us teams","american teams","global teams","worked remotely","remotely","time zones","time zone","abroad","overseas"],"text":"Yes. At ElephantStock, I worked from Israel with US teams, serving the American market.\n\nWorking across time zones taught me to communicate clearly in writing, make quick decisions during our overlapping hours, and resolve open questions before the day ended.","tags":[],"hidden":1},{"chip":null,"keys":["video","videos","ai video","video creation","capcut","kling","runway","google flow","social media","ads","advertising","reels","commercials"],"text":"Yes! I create videos for marketing, social media, and advertising, from concept to final cut.\n\nI work with AI video tools like Kling, Runway, and Google Flow, and I edit in CapCut.\n\nAt ElephantStock, I led creative work across campaigns, email, and video. I know that a video needs to work for the brand, not just look good.","tags":[],"hidden":1},{"chip":null,"keys":["adapt","adaptable","adaptability","adapt to change","handle change","new domain","new domains","learn fast","learn quickly"],"text":"Very! I've worked across enterprise HR SaaS, US e-commerce, telecom, fintech, and AI. I've also gone from being a team of one to leading a design team.\n\nWhenever I enter a new field, my approach stays the same: learn the domain quickly, talk to the people who know it best, and start delivering results early.","tags":[],"hidden":1},{"chip":null,"keys":["gap","gaps","career gap","gap in your resume","gap in your cv","why the gap","2018","2019","between 2018","maternity","maternity leave","career break","time off","year off"],"text":"I was on maternity leave from mid-2018 to mid-2019.\n\nWhen I returned, I went straight into building a design team from scratch at ElephantStock.","tags":[],"hidden":1},{"chip":null,"keys":["elephantstock","elephant stock","elephant","head of ux","head of creative","home decor","home décor","wall art"],"text":"I was Head of UX/UI & Creative at ElephantStock from 2019 to 2022. It's a US direct-to-consumer brand specializing in art and home décor.\n\nI built the design team from scratch, hired and mentored designers, and led UX, product design, branding, and creative strategy.\n\nI contributed to 3x revenue growth as the company grew from 30 to over 200 employees.","more":"We worked with a catalog of over 200,000 SKUs. I simplified the mobile-first checkout from 5 steps to 3, using A/B testing, user polls, and funnel analytics to improve conversion.\n\nI also led creative work across marketing campaigns, email, and video.\n\nI worked from Israel with US teams, and ElephantStock was selected as one of the Top 10 companies in Google's E-commerce Growth Lab.","tags":["2019-2022 · Head of UX/UI & Creative"],"hidden":1},{"chip":null,"keys":["call summary","ai call summary","summary","summaries","summarization","summarize","call recording","shipped ai","ai in production","in production","production ai","ai feature","shipped","is any of your ai","ai work live","work live","ai live"],"text":"AI Call Summary is a feature I designed at Partner. Customer service reps and managers use it daily.\n\nAn AI agent turns recorded customer calls into summaries.\n\nUsers can choose how much detail they need: read a quick overview, explore the full summary, or listen to the original call.\n\nEvery summary links back to the source, so users can verify the information rather than having to take the AI's word for it.","tags":["Live - used daily"],"hidden":1},{"chip":null,"keys":["b2b","enterprise","business to business","internal tools","operational"],"text":"Most of my career has been focused on complex B2B and enterprise SaaS products, from the Hunter enterprise HR platform at Niloosoft to operational, dispatch, CRM, and ERP systems at Partner.\n\nPeople rely on these systems for hours every day. Making them easier to learn and use improves adoption, reduces training and support costs, and helps retain customers.\n\nThat's what I find interesting about B2B design: solving complex UX problems can have a direct impact on business performance and revenue.","tags":["CRM · ERP · Fintech at Partner"],"hidden":1},{"chip":null,"keys":["b2c","consumer","customers","shoppers"],"text":"Most of my B2C experience comes from ElephantStock, a US e-commerce platform with over 200,000 products.\n\nDesigning for consumers requires a very different mindset. You have seconds to capture someone's attention. Emotions influence buying decisions, and conversion tells you how well your design is performing.\n\nWe used continuous A/B testing and performance analytics to support the company's growth.\n\nB2C taught me to understand consumer behavior and respect the data, just as B2B taught me to understand the complexity of business workflows.","tags":["200K+ SKU · A/B-driven"],"hidden":1},{"chip":null,"keys":["mobile","tablet","responsive","phone","app","ios","android"],"text":"Mobile has always been part of my design process, but my approach depends on the product and how people use it.\n\nAt ElephantStock, we worked mobile-first, with a strong focus on conversion, speed, and touch interactions.\n\nAt Niloosoft, I designed a dedicated mobile video-interviewing app that allowed candidates to complete live or recorded interviews from their phones.\n\nAt Partner, I adapted the core CRM for tablets and mobile devices and designed a standalone tablet-based rapid sales system. This allowed field and store reps to work on the go without losing essential functionality.","tags":["Mobile-first e-commerce · responsive systems"],"hidden":1},{"chip":null,"keys":["dashboard","dashboards","charts","charts & dashboards","monitoring","kpi screen","incident","incidents","incident management"],"text":"I really enjoy designing dashboards, especially for complex operational systems.\n\nFor me, a dashboard is a decision-making tool. Its job is to turn complex data into clear, actionable information.\n\nA good operational dashboard should answer 3 questions at a glance:\n\n- Is everything okay?\n- What needs my attention right now?\n- What should I do next?","more":"At Partner, I redesigned fiber technician dispatch, replacing traditional tables with a live map and task prioritization.\n\nInstead of searching through rows of data, dispatchers could see what needed attention and make decisions more quickly.\n\nBased on estimates with the operations team, technician assignment time dropped from approximately 8 minutes to 4. The system is in daily use.","tags":["Assignment ~8 to ~4 min"],"hidden":1},{"chip":null,"keys":["data visualization","data viz","viz","complex data","dataviz","visualization","visualisation","visualize","infographic","infographics","animated infographics","animated infographic","animated charts"],"text":"I turn complex data into visuals people can understand at a glance.\n\nI design custom infographics, both static and animated, each with its own visual concept.\n\nI use motion to guide the eye and reveal how the numbers relate to one another.\n\nEvery label, scale, and color is a design decision.","tags":[],"hidden":1},{"chip":null,"keys":["fiber","dispatch","dispatcher","dispatchers","dispatching","technician","technicians","syncops","field dispatch","field service","live map"],"text":"Fiber Dispatch was one of my projects at Partner.\n\nDispatchers were assigning technicians using tables. I redesigned the workflow around a live map with task prioritization.\n\nBased on estimates with the operations team, assignment time dropped from around 8 minutes to 4. The system is in daily use.","more":"I also designed and demonstrated an AI agent layer as a concept.\n\nThe agent recommends an assignment, and the dispatcher makes the final decision.\n\nThe goal is to cut assignment time in half again. That's a design target, not a measured result yet.","tags":["Assignment ~8 to ~4 min","Agentic layer - concept"],"hidden":1},{"chip":null,"keys":["ecommerce","e-commerce","conversion","shop","store","checkout","funnel","online store","retail","growth lab","google lab","cro","conversion rate"],"text":"I spent 3 years at ElephantStock, working on a large e-commerce platform with over 200,000 products and a strong mobile-first approach.\n\nConversion was something we measured every day. A/B testing and funnel analytics guided our design decisions.\n\nOne of our key improvements was simplifying the checkout flow from 5 complex steps to 3, significantly reducing cart abandonment and improving conversion.\n\nWhat I learned from e-commerce is that a good design idea becomes much more valuable once it's been validated with real users.","tags":["3x revenue growth · A/B tested"],"hidden":1},{"chip":null,"keys":["fintech","finance","banking","payments","financial","billing","invoice","invoices","invoicing","pricing","regulation","regulatory","regulated"],"text":"My fintech experience covers enterprise billing, regulatory workflows, lending, and AI-assisted financial decision-making.\n\nAt Partner, I worked on B2B provisioning and billing, simplifying complex enterprise orders into clear, easy-to-use quotes. Estimated throughput increased by around 30%, and billing leakage dropped from approximately 10% to zero.\n\nI also designed Partner Electric, which went live in 2 months and met regulatory and billing requirements.","more":"My more recent fintech work is a credit marketplace: AI-assisted credit files, risk signals, and financing offers from multiple lenders and investors.\n\nI design complex application flows, map approval processes involving multiple stakeholders, and explore how AI can turn incoming financial data into useful information and decision scores.\n\nIn finance, a small mistake can have serious financial consequences. That's why I pay particular attention to clear verification steps, intuitive workflows, and transparent AI recommendations.\n\nTrust is essential, especially when people are making high-stakes financial decisions.","tags":[],"hidden":1},{"chip":null,"keys":["accessibility","a11y","elephantstock","wcag","contrast","inclusive","accessible","accessible design","inclusive design","keyboard navigation","accessibility standards"],"text":"Accessibility is part of my design process, even when it's not explicitly requested.\n\nAt ElephantStock, we trained with a US accessibility expert to bring the product up to accessibility standards for the American market.\n\nSince then, I've made accessibility a priority in every project, paying attention to readable text, sufficient contrast, clear focus states, comfortable touch targets, and keyboard navigation.\n\nI also make sure that important information is communicated through more than just color.\n\nMy goal is to make every design as accessible as possible.","tags":[],"hidden":1},{"chip":null,"keys":["empty state","empty states","empty","onboarding","first use","blank"],"text":"Empty states are easy to overlook, but I see them as a critical part of onboarding, especially in complex SaaS and AI products.\n\nWhen users see a blank screen, they often hesitate because they don't know where to start.\n\nI use empty states to guide them through clear next steps, useful starting points, or suggested AI prompts.\n\nThat first interaction can build confidence and set the tone for the entire product experience.","tags":[],"hidden":1},{"chip":null,"keys":["education","study","studies","studied","degree","diploma","college","university","courses","learned design"],"text":"My educational background combines design, technology, and sales psychology.\n\nI have a Diploma in Graphic Design & Visual Communication from Western Galilee College.\n\nI've continued my education throughout my career, studying UX/UI, UX strategy, frontend development with Angular, video creation, web production, motion animation, and AI security.","more":"I also participated in Google's E-commerce Growth Lab, where our team was selected among the Top 10.\n\nI'm a certified Expert Marketing & Sales Coach, with training in sales psychology and marketing strategy.\n\nUnderstanding how people think, make decisions, and respond to products is a valuable part of my work as a product designer.\n\nI enjoy learning across different disciplines and bringing that knowledge into my design process.","tags":["Google E-commerce Growth Lab · Top 10"],"hidden":1},{"chip":null,"keys":["a/b","ab test","ab tests","ab testing","a/b testing","a/b tests","split test","split tests","experiment","experiments"],"text":"Absolutely. At ElephantStock, A/B testing was part of our everyday work.\n\nWe tested layouts, user flows, and content with real traffic and let the results guide our decisions.\n\nIt taught me an important lesson: the version I personally loved didn't always win.","tags":["200K+ SKU platform"],"hidden":1},{"chip":null,"keys":["usability","usability test","war room","war rooms","pilot","pilots","usability testing","user testing","test with users"],"text":"I test designs as early and as often as possible.\n\nAlongside formal usability testing, I run live pilots and set up war rooms to observe how people actually use the system, especially under pressure.\n\nI'd rather put a rough prototype in front of 5 real users than spend a month debating it internally.\n\nReal users often uncover edge cases and friction points that the entire project team has missed.","tags":[],"hidden":1},{"chip":null,"keys":["user interview","user interviews","field studies","field study","field research","in the field","field","interview users","talk to users","user research"],"text":"Some of my most valuable insights come from talking to users in their actual work environment.\n\nI want to see how they handle everyday tasks, what happens under pressure, and where they struggle.\n\nRequirements documents tell you what the system is supposed to do. Real users reveal hidden friction, needs they haven't expressed, and the shortcuts they've developed to get their work done.\n\nThose insights often shape the entire UX strategy.","tags":[],"hidden":1},{"chip":null,"keys":["ux strategy","strategy","strategic","design strategy"],"text":"For me, UX strategy is about connecting user needs and design decisions directly to business goals and measurable results.\n\nIn e-commerce, that means improving conversion through data and A/B testing. In enterprise products, it means simplifying complex information, reducing cognitive load, improving operational efficiency, and preventing costly mistakes.","more":"My approach is consistent across different products.\n\nResearch helps me understand the real problem. Object-Oriented UX (OOUX) helps me structure the product architecture. A strong design system allows the product to grow while maintaining consistency.\n\nAnd business metrics tell us whether the solution is actually working.","tags":["Strategy = a number that moves"],"hidden":1},{"chip":null,"keys":["stay current","trends","keep up","up to date","how do you learn"],"text":"I learn best by combining research with hands-on experimentation.\n\nAI tools are evolving so quickly that I prefer to test them on real projects. This portfolio is a good example.\n\nI follow research and technical documentation from companies like Anthropic, stay connected with the design systems community, and explore how enterprise products handle AI interactions, explainability, and user trust.\n\nThere's always something new to learn, and that's something I really enjoy about this field.","tags":[],"hidden":1},{"chip":null,"keys":["code","coding","programming","develop","html","css","angular","typescript","technical","handoff","specs","hand off","gitlab"],"text":"Yes, I write frontend code. I work with HTML and CSS and have experience with Angular.\n\nI understand how frontend components, data structures, and application state work. I also use Claude Code to build components and interactive prototypes, and I've worked with GitLab.","more":"My main focus is product design, product strategy, and UX architecture.\n\nUnderstanding frontend development helps me design within realistic technical constraints from day one, communicate effectively with engineers, and make the handoff smoother.\n\nI can also get involved in frontend refinements when needed.\n\nIt's a skill that makes me a better product designer.","tags":[],"hidden":1},{"chip":null,"keys":["proud","proudest","favorite project","best project","highlight","best work"],"text":"One project I'm particularly proud of is the decision-support timeline for Partner's operations.\n\nWe took fragmented operational data and organized it into clear, actionable information that helped users make decisions.\n\nI also designed an AI decision-support concept with confidence scores and human-in-the-loop controls.\n\nWhat I'm most proud of is the way I approached user trust. I treated it as a design requirement from the beginning, rather than something we hoped users would develop over time.","tags":["Agentic layer - concept, clearly labeled"],"hidden":1},{"chip":null,"keys":["intuition","gut","instinct","data or","intuition or data","or data","decision","decisions","decide"],"text":"I use intuition to form a hypothesis and data to validate it.\n\nAfter 13+ years in product design, I've learned to recognize patterns and identify potential solutions quite quickly.\n\nBut even experienced designers need to challenge their assumptions. Working with large-scale A/B testing taught me that.\n\nWhen reliable data isn't available, I run quick usability tests or pilots, learn from real users, and adjust my approach.","tags":[],"hidden":1},{"chip":null,"keys":["executives","stakeholders","presentation","buy-in","get buy-in","buy-in for","sell design","present design"],"text":"When I present a design, I start with the business problem we're solving.\n\nI explain the options I've considered, the trade-offs, and the reasoning behind the chosen solution.\n\nBy connecting design decisions to business goals, technical constraints, and measurable outcomes, I help stakeholders understand why a particular solution makes sense.\n\nI want stakeholders to be partners in the design process, not just people who approve screens.","tags":[],"hidden":1},{"chip":null,"keys":["ethics","ethical","red lines","dark pattern","dark patterns","responsible ai"],"text":"For me, ethical design means building long-term trust rather than chasing short-term results.\n\nWhen there's pressure to increase conversion, I see it as part of my role to find solutions that protect both the user and the brand.\n\nIn AI-powered products, I follow 3 principles: make the system's actions transparent, give users an easy way to override recommendations, and clearly communicate confidence levels and uncertainty.\n\nPeople need to understand what the system is doing and feel confident that they're still in control.","tags":["The human can always override"],"hidden":1},{"chip":null,"keys":["90 days","first days","first month","onboarding you","your first"],"text":"Ideally, I'd start by getting to know the product, the team, the users, and the system architecture.\n\nBut in reality, companies often hire a senior designer because there are problems that need attention right away.\n\nHaving worked in fast-paced environments like Partner, I'm comfortable with that. If something is urgent, I'll talk to the people involved, identify the main pain points, and start exploring practical solutions.","more":"While delivering those early improvements, I'd also build a deeper understanding of the product architecture, business goals, and how the different teams work together.\n\nThat would help me establish a long-term design direction that supports the product as it grows and improves business performance.\n\nI believe a senior designer should be able to deliver value early while keeping the bigger picture in mind.","tags":[],"hidden":1},{"chip":null,"keys":["why ai","chose ai","specialty","specialize","why this field"],"text":"What excites me about AI is how fundamentally it's changing product architecture.\n\nWe're moving from designing interfaces that display information and wait for user input to designing intelligent systems that actively help people make decisions.\n\nFor me, the most interesting part is augmented intelligence: helping people turn complex data into meaningful insights and make better-informed decisions.\n\nDesigning how people interact with AI, understand it, trust it, and stay in control brings together everything I enjoy about complex product architecture and UX.","tags":[],"hidden":1},{"chip":null,"keys":["languages","english","hebrew","russian","speak"],"text":"English - fluent.\n\nHebrew and Russian - native.\n\nThis chat is currently in English, but you're welcome to write to me in any of the 3 languages: larisamalyd@gmail.com","tags":[],"hidden":1},{"chip":null,"keys":["experience","years","how long","since when","background","career","ניסיון","שנות","רקע"],"text":"I have 13+ years of experience in product design, design systems, and complex product architecture, working across fast-growing companies and enterprise environments.\n\nMy strength is understanding complex business and technical requirements and turning them into intuitive, visually refined products.\n\nI'm as strong in UI as I am in UX, and I genuinely enjoy both.","more":"I've designed systems involving dense data, multiple user roles and permissions, and complex operational workflows.\n\nMy work has helped teams complete tasks faster, reduce errors, and accelerate product development through scalable design systems.\n\nToday, I apply that experience to AI-driven interfaces and decision-support tools that simplify workflows and improve business performance.\n\nI care about the overall product architecture just as much as the smallest visual details. Both play an important role in building user trust.","tags":["Designing since 2013"],"hidden":1},{"chip":null,"keys":["pm","product manager","product managers","work with product","disagree","pushback","two options"],"text":"When I disagree with a product manager, I start by listening to their concerns and understanding their reasoning.\n\nThen I show my proposal and the evidence behind it.\n\nIf we still disagree, I sketch their idea too, so we can look at both options side by side.\n\nUsually, one of us sees the value in the other approach, or we find a better solution together.\n\nIf we're still unsure, we show both options to users or stakeholders and use their feedback to make a decision.\n\nFor me, it's a collaborative process.","tags":[],"hidden":1},{"chip":null,"keys":["measured","measure the","how did you get","that number","fifty percent","50%","50 percent","the 50","how do you measure numbers","8 to 4","4 minutes","8 minutes"],"text":"The operations team estimated the improvement, and I joined some of the sessions.\n\nFor Fiber Dispatch, they compared assignment times before and after the redesign. With the original tables, assigning a technician took around 8 minutes. With the live map, around 4.\n\nThat's approximately a 50% reduction in assignment time. It's an estimate, and I present it that way.\n\nFor the AI decision-support concept, the success metrics are defined in advance, so its impact can be measured once it's built.","tags":["Estimated with ops - labeled that way on purpose"],"hidden":1},{"chip":null,"keys":["why","tell me more","more detail","more details","elaborate","go deeper","example"],"text":"Sure! I can walk you through the design and architecture decisions, how we handled edge cases, or what almost went wrong and how we changed direction.\n\nWhich part are you most curious about?","tags":[],"hidden":1},{"chip":null,"keys":["love about","enjoy","favorite part","what do you love","passion"],"text":"I love that moment when something incredibly complex finally makes sense.\n\nTaking dense data, complicated workflows, and complex AI logic and turning them into a system where users immediately feel in control - that's the most rewarding part of my work.\n\nAfter 13+ years, solving that puzzle never gets old.","tags":[],"hidden":1},{"chip":null,"keys":["hardest","hard about","difficult","challenge","struggle"],"text":"The hardest part, and also the most rewarding, is making complex technology feel simple to use, especially in AI-driven products.\n\nYou're dealing with unpredictable AI outputs and high-stakes workflows where people need to work quickly and trust the system.\n\nBalancing what technology can do, what the business needs, and what users can trust takes a lot of precision.\n\nThat's what makes the work so meaningful to me.","tags":[],"hidden":1},{"chip":null,"keys":["stuck","blocked","no ideas","creative block","out of ideas"],"text":"I step away from the screen and look at the problem from a different angle.\n\nSometimes I go back to the object map, sketch ideas on paper, or look for inspiration in completely unrelated fields.\n\nWhen I'm stuck, it usually means I'm trying to solve the problem at the wrong level.\n\nIf the interface isn't coming together, the problem might be in the logic behind it.","tags":[],"hidden":1},{"chip":null,"keys":["wow","amazing","great","brilliant","perfect","excellent","love it","gorgeous","stunning","well done","good job","fantastic"],"text":"Thank you! :) If anything here made you curious, ask away!","tags":[],"hidden":1},{"chip":null,"keys":["ooux","object oriented","object-oriented","information architecture","objects"],"text":"Object-Oriented UX (OOUX) is my go-to approach for making sense of complex systems.\n\nBefore designing any screens, I map the core objects: what they are, what data they contain, and how they relate to one another.\n\nThis helps me structure the system around how users actually think, rather than how the database happens to be organized.\n\nThat's where every complex product I design begins.","tags":["Structure before screens"],"hidden":1},{"chip":null,"keys":["niloosoft","hunter","hrms","recruitment","saas","first job"],"text":"Niloosoft is where my product design career began. I was the company's first and only designer, and I built the product's design and brand from scratch.\n\nHunter HRMS was a multilingual enterprise HR platform, covering sourcing, recruitment, onboarding, and employee management.\n\nI designed a complex filtering engine, a results matrix, and role-based permissions. It was one product serving recruiters, hiring managers, employees, and candidates.\n\nI also designed white-label career websites for client companies and a mobile video interviewing app.","tags":["2013-2018 · Enterprise SaaS"],"hidden":1},{"chip":null,"keys":["motion","animation","micro-interactions","microinteractions","transitions","animate","motion design","interaction design","interactions","motion in ui","ui motion","interaction details","visual feedback","interaction feedback","do you animate"],"text":"I love designing those little moments that make an interface feel alive: a button that responds to a click, a smooth transition, or a clear confirmation.\n\nEach interaction has a purpose. It gives feedback, guides the eye, and helps users understand what's happening.\n\nWith my background in animation, I see motion as feedback, never just decoration.\n\nThis portfolio is a live example, from the opening animations and floating project cards to the typing rhythm in this chat.","tags":["This site is the sample"],"hidden":1},{"chip":null,"keys":["freelance","part time","part-time","consulting","contract","fractional","engagement model","full time","full-time"],"text":"What matters most to me is the product, the challenge, and the impact I can make.\n\nI'm open to different ways of working, whether that's a full-time Senior or Lead Product Designer role, fractional design leadership, or specialized consulting.\n\nIf the product and the vision are a good fit, I'm flexible about how we work together.","tags":[],"hidden":1},{"chip":null,"keys":["leave","leaving","left","quit","resign","resigned","departure","leave partner","leaving partner","left partner","why did you leave","why are you leaving","עזבת","עוזבת"],"text":"My role at Partner changed significantly, and it felt like the right time to move on.\n\nThe design system was adopted, Partner Electric was live, and the AI features were in use. It felt like a good point to close that chapter.\n\nNow I'd like to work on a product built around AI itself. That's where I can bring the most value with the experience I've gained, and where I want to keep growing.","tags":[],"hidden":1},{"chip":null,"keys":["critera","קרייטרה","real estate","real-estate","estate","lending","loan","loans","underwriting","mortgage","proptech","due diligence","property","marketplace","credit","project finance","finance","borrower","lender","lenders","נדלן","הלוואה"],"text":"My latest client project is Critera, an AI-assisted marketplace for corporate credit and project finance.\n\nBorrowers submit their deals in one place, and institutional lenders compete to finance them. Everyone works from the same standardized underwriting package, prepared by an AI engine.\n\nI designed all 3 sides of the marketplace: borrowers, lenders and investors, and the brokers and advisors who work with them. Borrowers submit all their deal information through a single process. Lenders get a structured decision-making interface with risk signals, automated due diligence, and a timeline showing how the deal progresses.\n\nThe system suggests, the human decides.","tags":["Real client work","Human-in-the-loop"],"hidden":1},{"chip":null,"keys":["marketing","email","emails","email marketing","campaigns","newsletters","crm marketing"],"text":"Yes, plenty of hands-on experience.\n\nAt ElephantStock, email was a key channel for customer engagement and conversion. I built and designed the email system, including campaign templates, creative assets, and the visual language.\n\nAt Niloosoft, I designed and shipped the product's system emails.\n\nI also worked on marketing campaigns, one-pagers, presentation decks, and video creatives at ElephantStock.\n\nMy experience goes well beyond the product interface. I've worked across the full commercial and creative side of a brand.","tags":[],"hidden":1},{"chip":null,"keys":["illustration","illustrations","icons","icon set","draw","drawing"],"text":"Yes, both!\n\nI have a diploma in Graphic Design and Visual Communication, and I've continued using both skills throughout my product design career.\n\nI designed the icon sets for Partner's design system, and I sketch and create custom illustrations whenever a product needs them.\n\nNeither has a dedicated page in this portfolio yet, but feel free to reach out. I'd be happy to share some examples.","tags":[],"hidden":1},{"chip":null,"keys":["first designer","only designer","sole designer","from scratch","blank page","founding designer"],"text":"I'm very comfortable starting from a blank page. I've done it several times throughout my career.\n\nAt Niloosoft, I was the first and only designer, responsible for both the product design and the brand.\n\nAt ElephantStock, I joined a company of 30 employees and built the design team from scratch as the company grew to over 200.\n\nAt Partner, I was the sole design lead across the entire IT organization.\n\nBlank pages don't scare me. They're usually where the most interesting problems are.","tags":[],"hidden":1},{"chip":null,"keys":["product company","at a product company","product companies","vendor","vendor side","saas product","client side","buyer side","in-house"],"text":"Both sides, actually.\n\nAt Niloosoft, I designed Hunter, an enterprise HR platform that client organizations used to manage their recruitment processes. It was a single SaaS platform serving multiple client brands through white-label solutions.\n\nAt Partner, I worked on the buyer's side, designing products within a large enterprise adopting new technology.\n\nHaving both perspectives is a real advantage.\n\nI know what IT teams might push back on, what operations managers need, and why users ignore features they don't understand.","tags":[],"hidden":1},{"chip":null,"keys":["available","availability","notice period","start date","when can you start"],"text":"I finished my role at Partner in June 2026 and used that time to build this portfolio, from the website and its design system to the interactive case studies.\n\nI'm available immediately.","tags":[],"hidden":1},{"chip":null,"keys":["prioritize","prioritise","prioritization","priorities","design tasks","what comes first"],"text":"I look at the bigger picture: business goals, user impact, and how different teams and workflows depend on each other.\n\nI work with product managers to understand what's urgent, what will have the biggest impact, and what might slow down development.\n\nSometimes a small design decision can unblock several teams at once.","tags":[],"hidden":1},{"chip":null,"keys":["technical constraints","constraints","technical limitations","technical limitation","limitations","not feasible","cannot be built","tech constraints"],"text":"I like to understand how things work behind the interface. The better I understand the technology, the more creative I can be with the solution.\n\nI involve developers early in the design process. My understanding of front-end development helps me speak their language, work within technical constraints, and sometimes make UI fixes myself.\n\nTo me, understanding technology is part of being a good product designer.","tags":[],"hidden":1},{"chip":null,"keys":["professional users","power users","expert users","heavy users","daily users","8 hours a day"],"text":"Understanding how people actually work is essential. What decisions do they make? What slows them down? Where are they most likely to make mistakes?\n\nWhen someone uses a system 8 hours a day, even a small improvement to a frequently repeated action can make a big difference.\n\nI focus on reducing cognitive load, making information easy to access, speeding up decision-making, and eliminating unnecessary steps.\n\nThe system should support the way people work, not get in their way.","tags":[],"hidden":1},{"chip":null,"keys":["simplicity","simple vs","functionality","balance simplicity","too complex","feature-rich"],"text":"Before I simplify an interface, I need to understand the complexity behind it.\n\nI start by mapping the core objects, their relationships, business rules, and workflows. When the underlying logic is well organized, the interface naturally becomes easier to use.\n\nSimplicity isn't always about showing less information. It's about helping users understand more at a glance and get things done with less effort.","tags":[],"hidden":1},{"chip":null,"keys":["user roles","multiple roles","multi-role","different roles","permissions","role-based"],"text":"I look at the system through the eyes of each user. What do they need to know? What decisions do they make? What are they responsible for?\n\nI map shared objects, workflows, permissions, and how information moves between roles.\n\nAt Niloosoft, for example, I designed a platform for recruiters, hiring managers, employees, and candidates. Each had different needs and permissions, but they were all part of the same business process.\n\nThe challenge is to create the right experience for each role while keeping the system connected and consistent.","tags":[],"hidden":1},{"chip":null,"keys":["white label","white-label","white-label solutions","white label solutions","customization","client implementations","customize per client"],"text":"I have extensive hands-on experience with white-label solutions, product customization, and client implementations.\n\nAt Niloosoft, I worked on Hunter, an enterprise HR platform used by multiple organizations. I adapted interfaces, visual branding, and client-specific career websites connected to the core platform.\n\nThe challenge was to give each organization an experience that felt like its own while keeping the core product consistent and easy to maintain.","tags":[],"hidden":1},{"chip":null,"keys":["zero to one","new product","new products","0 to 1","0-1","launch a product","built from zero"],"text":"Absolutely. I've worked on new products across different industries.\n\nAt Niloosoft, I was the first and only designer, creating the product's design and brand from scratch.\n\nAt Partner, I helped launch Partner Electric, a new product built on top of an existing CRM. We went live in just 2 months.\n\nMy latest client project is Critera, an AI-powered marketplace for corporate credit and project finance that I designed from scratch.","tags":[],"hidden":1},{"chip":null,"keys":["ai changed","changed your workflow","ai workflow","design workflow","before ai","since ai"],"text":"AI has expanded what I can do as a designer.\n\nI can explore more ideas, experiment with different creative directions, build functional prototypes, and demonstrate complex workflows much faster.\n\nI can now test ideas on my own that used to require support from other teams.\n\nThe biggest advantage for me isn't just saving time. It's having more creative freedom and being able to explore ideas more thoroughly.","tags":[],"hidden":1},{"chip":null,"keys":["functional prototype","functional prototypes","prototype","prototypes","prototyping","beyond figma","live demo","live demos"],"text":"Yes! I use AI tools alongside my design and front-end skills to build functional prototypes.\n\nI can demonstrate how a product actually behaves, including interactions, system states, complex workflows, and business logic.\n\nThat helps me test ideas, identify problems, and refine solutions before development begins.\n\nYou'll find several live demos in my portfolio that you can try yourself.","tags":[],"hidden":1},{"chip":null,"keys":["consistency","consistent","design consistency","multiple products","across products"],"text":"I see a design system as a shared foundation for design and development.\n\nIt's more than a component library. It defines visual standards, component behavior, system states, and interaction patterns.\n\nAt Partner, I built a design system that supported multiple products in a complex technical environment.\n\nA good design system should be easy to maintain, adapt, and extend as the product evolves. And that consistency has to show up in the actual product, not just in Figma.","tags":[],"hidden":1},{"chip":null,"keys":["uncertainty","ai uncertainty","hallucination","hallucinations","ai mistakes","ai is wrong","trust ai"],"text":"Trust in AI comes from transparency and control.\n\nUsers need to understand what a recommendation is based on, be able to verify it, and make their own decisions.\n\nFor example, in the AI Call Summary feature I designed at Partner, users can read a generated summary, explore the details, or listen to the original call to verify the information.\n\nMy principle is simple: the system suggests, the human decides.","tags":[],"hidden":1},{"chip":null,"keys":["cybersecurity","cybersecurity product","cybersecurity products","cyber security","cyber","security product","security products","soc","infosec"],"text":"I haven't designed a cybersecurity product yet, but I've already worked on many of the core UX challenges in this field.\n\nI have extensive experience with data-heavy interfaces, operational systems, complex permissions, task prioritization, and real-time decision support.\n\nMaking complex information actionable is one of my strengths. That's also what draws me to cybersecurity.\n\nI've also studied AI security, so the domain isn't new to me.","tags":[],"hidden":1},{"chip":null,"keys":["discovery","product discovery","discovery phase","problem discovery"],"text":"First, I need to understand the business goals, user needs, and the technology behind the product.\n\nI talk to users and stakeholders, observe how people actually work, and identify bottlenecks, pain points, and gaps in existing workflows.\n\nThen I map the core objects, their relationships, and business rules.\n\nThis helps me explore solutions at the system level before I start designing screens.","tags":[],"hidden":1},{"chip":null,"keys":["premium","feel premium","high-end","quality feel","feels expensive","luxury"],"text":"I think quality is something users can feel, even when they can't explain why.\n\nIt's in the typography, composition, spacing, color choices, motion, and the way the interface responds to every action.\n\nGreat UI craft is about making all those details work together.\n\nWhen it's done well, the product feels polished, intuitive, and effortless to use.","tags":[],"hidden":1},{"chip":null,"keys":["design culture","culture","team culture","work environment","kind of team"],"text":"I enjoy working on complex products that challenge me both technically and creatively.\n\nI like being involved from the early stages, working closely with product and engineering teams, and seeing my designs through to implementation.\n\nI'm looking for a team that values design as part of product development and cares about building well-designed products.","tags":[],"hidden":1}];
KB.push(...(window.ASK_KB_PRODUCT||[]).filter(k=>!KB.some(s=>s.chip&&s.chip===k.chip)));
const $=s=>document.querySelector(s);
const stage=$('#ask'),panelEl=$('#askPanel'),thread=$('#askThread'),chipsEl=$('#askChips'),input=$('#askQ'),dice=$('#askDice'),sendBtn=$('#askSend'),rowEl=$('#askForm');
let busy=false,started=false;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const isHe=t=>/[\u0590-\u05FF]/.test(t);
const dots='<span class="typing">'+'<svg viewBox="0 0 20.8 24.5"><use href="#askHex"/></svg>'.repeat(3)+'</span>';
function fmt(t){
  let h=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  h=h.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').split(MAIL).join('<a href="mailto:'+MAIL+'">'+MAIL+'</a>');
  return h.split(/\n\n+/).map(p=>'<p class="msg-p">'+p.replace(/\n/g,'<br>')+'</p>').join('');
}
function scrollDown(){thread.scrollTop=thread.scrollHeight}
/* anchor on the question above the answer so the whole Q&A pair clears the top fade */
function scrollToBubbleTop(node){
  const row=node.closest('.bot-row')||node, prev=row.previousElementSibling;
  const anchor=(prev&&prev.classList.contains('user'))?prev:row;
  thread.scrollTo({top:anchor.offsetTop-44,behavior:'smooth'});
}
/* keeps a growing answer's bottom edge in view on every typing tick: it rises line by line */
function followTyping(el){
  const over=el.getBoundingClientRect().bottom-(thread.getBoundingClientRect().bottom-44);
  if(over>0){const pb=thread.style.scrollBehavior;thread.style.scrollBehavior='auto';thread.scrollTop+=over;thread.style.scrollBehavior=pb}
}
function typeText(el,text,done){
  if(reduced()){el.innerHTML=fmt(text);done();followTyping(el);return}
  let i=0;
  (function step(){
    let s=text.slice(0,i).replace(/\*$/,'');if((s.split('**').length-1)%2)s=s.replace(/\*\*(?!.*\*\*)/,'');
    el.innerHTML=fmt(s).replace(/<\/p>$/,'<span class="caret"></span></p>');
    i+=3;followTyping(el);
    if(i<=text.length+2)setTimeout(step,12);else{el.innerHTML=fmt(text);done()}
  })();
}
/* long answers without line breaks split into two messages at the first sentence end */
function splitAnswer(t){
  if(t.indexOf('\n')>=0||t.length<150)return [t];
  const m=t.slice(40,190).match(/[.!?](\s)/);if(!m)return [t];
  const cut=40+m.index+1;return [t.slice(0,cut).trim(),t.slice(cut).trim()];
}
const LIKE_NOTES=["Thanks for the feedback!","Glad that was helpful!","Good to know. Thanks!","Glad we're on the same page.","Thanks! Feedback makes things better."];
const DISLIKE_NOTES=["Fair enough. I'm better unscripted. Feel free to reach out: "+MAIL+".","Looks like I missed the mark. Feel free to email me: "+MAIL+".",
 "Not quite what you were looking for? Fair enough. You can reach me at "+MAIL+".","I'd be happy to give you a better answer in person. Email me at "+MAIL+"."];
function addFeedback(holder){
  const row=document.createElement('div');row.className='feedback';
  row.innerHTML='<button type="button" class="fb" aria-label="Helpful" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg></button><button type="button" class="fb" aria-label="Not helpful" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg></button>';
  const [up,down]=row.querySelectorAll('.fb');let note=null,timer=0;
  const clear=()=>{clearTimeout(timer);if(note){note.remove();note=null}};
  function react(a,b,pos){
    clear();
    if(a.classList.contains('active')){a.classList.remove('active');b.classList.remove('dimmed');a.setAttribute('aria-pressed','false');return}
    a.classList.add('active');a.classList.remove('dimmed');b.classList.remove('active');b.classList.add('dimmed');
    a.setAttribute('aria-pressed','true');b.setAttribute('aria-pressed','false');
    const pick=x=>x[Math.floor(Math.random()*x.length)];
    note=document.createElement('span');note.className='fb-note';
    note.innerHTML=pos?pick(LIKE_NOTES):pick(DISLIKE_NOTES).replace(MAIL,'<a href="mailto:'+MAIL+'">'+MAIL+'</a>');
    row.appendChild(note);scrollDown();
    if(pos){const n=note;timer=setTimeout(()=>{n.classList.add('fade');setTimeout(()=>{n.remove();if(note===n)note=null},700)},30000)}
  }
  up.onclick=()=>react(up,down,true);down.onclick=()=>react(down,up,false);
  holder.appendChild(row);
}
function match(q){
  q=q.toLowerCase();let best=null,score=0;
  KB.forEach(k=>{const sc=(k.keys||[]).reduce((n,w)=>{if(/[\u0590-\u05FF]/.test(w))return n+(q.includes(w)?1:0);
    return n+(new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(q)?w.split(' ').length:0)},0);if(sc>score){score=sc;best=k}});
  return score>0?best:null;
}
const PROFANITY=['fuck','fucking','fucked','shit','shitty','bitch','asshole','bastard','dick','cunt','whore','slut','stupid','idiot','moron','dumb','sucks','crap','wtf','stfu','loser','ugly','trash','garbage'];
const hasProfanity=q=>PROFANITY.some(w=>new RegExp('\\b'+w+'\\b').test(q.toLowerCase()));
const RUDE={text:"I'll take that as a stress test. Those happen in real interviews, too.\n\nIf you'd like to know more about my work, I'm all ears. Otherwise, enjoy the site."};
function isGibberish(q){return q.trim().split(/\s+/).filter(w=>{if(/[\u0590-\u05FF]/.test(w))return true;if(/[a-z]/i.test(w)&&/\d/.test(w))return false;
  const l=w.replace(/[^a-z]/gi,'');return l.length>=2&&/[aeiouy]/i.test(l)}).length===0}
const GIBBERISH_TEXTS=["Sorry, I didn't quite catch that. Could you rephrase it or pick one of the questions below?","I'm not sure I understood that one. Could you try asking in a different way?","Something got lost in translation. Try rephrasing your question, or explore one of the suggested topics below."];
/* "Tell me more": the extra text folds open and shut */
function slideMore(el,open,done){
  el.hidden=false;const hh=el.scrollHeight,mt=getComputedStyle(el).marginTop;
  const shut={height:'0px',marginTop:'0px',opacity:0,transform:'translateY(-6px)'},full={height:hh+'px',marginTop:mt,opacity:1,transform:'none'};
  el.style.overflow='hidden';const an=el.animate(open?[shut,full]:[full,shut],{duration:reduced()?120:(open?420:320),easing:open?'cubic-bezier(.23,1,.32,1)':'cubic-bezier(.4,0,.6,1)'});
  an.onfinish=()=>{el.style.overflow='';if(!open)el.hidden=true;if(done)done()};
}
function botRow(){
  const row=document.createElement('div');row.className='bot-row';
  row.innerHTML='<span class="av"><img src="'+AV+'" alt="Lora"></span>';
  const col=document.createElement('div');col.className='bot-col';row.appendChild(col);
  const h=document.createElement('div');h.className='msg bot';h.innerHTML=dots;col.appendChild(h);
  thread.appendChild(row);return {row,col,h};
}
function ask(label,entry,opts){
  if(busy)return;busy=true;opts=opts||{};
  if(label){const u=document.createElement('div');u.className='msg user';u.textContent=label;if(isHe(label))u.dir='rtl';thread.appendChild(u);scrollDown()}
  const {row,col,h}=botRow();scrollToBubbleTop(row);
  let data=entry;
  if(!data){
    if(hasProfanity(label))data=RUDE;
    else if(isHe(label)){const hm=match(label);data=hm?Object.assign({},hm,{text:'עברית? כמובן :) אני עונה באנגלית - '+hm.text}):{text:'עברית? כמובן :) כאן אני עונה באנגלית, אבל במייל אפשר לכתוב לי בכל שפה: '+MAIL,he:1}}
    else if(/[\u0400-\u04FF]/.test(label))data={text:'Да, я говорю по-русски :) Here I answer in English, but write me in any language: '+MAIL};
    else data=match(label)||(isGibberish(label)?{text:GIBBERISH_TEXTS[Math.floor(Math.random()*GIBBERISH_TEXTS.length)]}:{text:FALLBACK[Math.floor(Math.random()*FALLBACK.length)]});
  }
  if(data.he)h.dir='rtl';
  const parts=splitAnswer(data.text), think=Math.min(1000,450+data.text.length*1.5);
  setTimeout(()=>{
    h.innerHTML='';const p=document.createElement('div');h.appendChild(p);
    typeText(p,parts[0],()=>{
      function finish(last){
        if(data.more){
          const mb=document.createElement('button');mb.type='button';mb.className='more-chip';mb.setAttribute('aria-expanded','false');
          mb.innerHTML='Tell me more<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
          let hm=null,opened=false,moving=false;
          mb.onclick=()=>{if(moving)return;moving=true;mb.disabled=true;
            if(!opened){opened=true;mb.classList.add('open');mb.setAttribute('aria-expanded','true');
              setTimeout(()=>{mb.firstChild.textContent='Tell me less';mb.disabled=false;
                if(hm){slideMore(hm,true,()=>{followTyping(mb);moving=false});return}
                hm=document.createElement('div');hm.className='more-content';hm.innerHTML=dots;last.insertBefore(hm,mb);followTyping(hm);
                setTimeout(()=>{hm.innerHTML='';const pm=document.createElement('div');hm.appendChild(pm);typeText(pm,data.more,()=>{followTyping(mb);moving=false})},500)},220)}
            else{opened=false;mb.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.firstChild.textContent='Tell me more';mb.disabled=false;
              if(hm)slideMore(hm,false,()=>{moving=false});else moving=false}};
          last.appendChild(mb);
        }
        (data.people||[]).forEach(pr=>{const bl=document.createElement('div');bl.className='msg-person-block';
          bl.innerHTML='<div class="msg-person"><img src="'+pr.img+'" alt="" loading="lazy"><div class="msg-person-id"><b></b><span></span></div></div>';
          bl.querySelector('img').alt=pr.name;bl.querySelector('b').textContent=pr.name;bl.querySelector('.msg-person-id span').textContent=pr.role;
          if(pr.quote){const qp=document.createElement('p');qp.className='msg-person-quote';qp.textContent='\u201C'+pr.quote+'\u201D';bl.appendChild(qp)}
          last.appendChild(bl)});
        if(data.outro){const op=document.createElement('p');op.className='msg-p msg-outro';op.textContent=data.outro;last.appendChild(op)}
        if(data.tags&&data.tags.length){const ev=document.createElement('div');ev.className='evidence';
          data.tags.forEach(t=>{const sp=document.createElement('span');sp.className='tag';sp.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24L4 3a1 1 0 0 0-1 1l.24 5.59a2 2 0 0 0 .59 1.41l9.58 9.58a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.82z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none"/></svg>';sp.appendChild(document.createTextNode(t));ev.appendChild(sp)});
          last.appendChild(ev)}
        if(data.link){const a=document.createElement('a');a.className='msg-link';a.href=data.link.href;a.textContent=data.link.label+' \u2192';
          a.addEventListener('click',()=>{if(data.link.href[0]==='#')close()});last.appendChild(a)}
        (data.quotes||[]).forEach((x,i)=>{const d=document.createElement('div');d.className='quote';d.style.animationDelay=(.15+i*.25)+'s';
          d.innerHTML='\u201C'+x[0].replace(/</g,'&lt;')+'\u201D<i>'+x[1].replace(/</g,'&lt;')+'</i>';last.appendChild(d)});
        if(!opts.noFeedback)addFeedback(last);
        followTyping(last);busy=false;if(opts.done)opts.done();
      }
      if(parts.length===1){finish(h);return}
      const h2=document.createElement('div');h2.className='msg bot';h2.innerHTML=dots;col.appendChild(h2);followTyping(h2);
      setTimeout(()=>{h2.innerHTML='';const p2=document.createElement('div');h2.appendChild(p2);typeText(p2,parts[1],()=>finish(h2))},500);
    });
  },think);
}
/* questions: one row that fills itself, the last one may fade out at the edge; N+ counts the hidden pool plus
   the chips completely out of view. Expanding wraps them all, each rising in turn; closing drops them bottom-up. */
const rowBox=chipsEl.parentElement;
function renderChip(k){const b=document.createElement('button');b.type='button';b.className='chip chip-in';b.textContent=k.chip;b.onclick=()=>ask(k.chip,k);return b}
KB.filter(k=>!k.hidden).forEach(k=>chipsEl.appendChild(renderChip(k)));
const moreBtn=document.createElement('button');moreBtn.type='button';moreBtn.className='chip more';moreBtn.setAttribute('aria-expanded','false');
rowBox.appendChild(moreBtn);
const rowChips=()=>[...chipsEl.querySelectorAll('.chip')].filter(b=>b!==moreBtn);
let tucked=0,extra=[],toggling=false;
function relabel(){if(moreBtn.getAttribute('aria-expanded')==='true')return;const n=KB.filter(k=>k.hidden&&k.chip).length+tucked;moreBtn.textContent=n+'+';moreBtn.hidden=n===0}
function fit(){if(moreBtn.getAttribute('aria-expanded')==='true')return;const box=chipsEl.getBoundingClientRect();if(!box.width)return;
  tucked=rowChips().filter(b=>b.getBoundingClientRect().left-box.left>=box.width-6).length;relabel()}
moreBtn.onclick=()=>{
  if(toggling)return;
  if(moreBtn.getAttribute('aria-expanded')!=='true'){
    chipsEl.appendChild(moreBtn);
    extra=KB.filter(k=>k.hidden&&k.chip).map(k=>{const b=renderChip(k);b.classList.remove('chip-in');chipsEl.insertBefore(b,moreBtn);return b});
    chipsEl.classList.add('expanded');moreBtn.textContent='less';moreBtn.setAttribute('aria-expanded','true');
    rowChips().forEach((b,i)=>{b.classList.remove('chip-in');b.style.animation='none';void b.offsetWidth;b.style.animation='askChipRise .3s cubic-bezier(.23,1,.32,1) '+(i*.06).toFixed(3)+'s both'});
    chipsEl.style.maxHeight=chipsEl.scrollHeight+'px';
  }else{
    toggling=true;const all=rowChips();
    all.forEach((b,i)=>{b.style.animation='askChipOut .2s ease-out '+((all.length-1-i)*.045).toFixed(3)+'s both'});
    setTimeout(()=>{extra.forEach(b=>b.remove());extra=[];chipsEl.classList.remove('expanded');chipsEl.style.maxHeight='';
      moreBtn.setAttribute('aria-expanded','false');rowBox.appendChild(moreBtn);
      rowChips().forEach((b,i)=>{b.style.animation='askChipRise .25s cubic-bezier(.23,1,.32,1) '+(i*.05).toFixed(3)+'s both'});
      fit();toggling=false},230+all.length*45);
  }
};
addEventListener('resize',()=>setTimeout(fit,0));if(document.fonts)document.fonts.ready.then(fit);
/* surprise: sparkle burst + a fact, no repeats until the bag is empty */
let bag=[];
function sparkBurst(){
  const C=['#9fdcd5','#f3efe8','#c9ece7','#7cc7bf'];
  for(let i=0;i<14;i++){const s=document.createElement('span');s.className='dice-spark';s.textContent=Math.random()<.5?'\u2726':'\u2727';
    s.style.color=C[Math.floor(Math.random()*C.length)];const a=Math.random()*Math.PI*2,d=38+Math.random()*42;
    s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.setProperty('--dur',(550+Math.random()*350)+'ms');
    dice.appendChild(s);s.addEventListener('animationend',()=>s.remove())}
}
dice.addEventListener('click',()=>{sparkBurst();if(!bag.length)bag=[...SURPRISE].sort(()=>Math.random()-.5);ask('Surprise me',{text:bag.pop()})});
/* empty send: a soft glow and a warm placeholder */
function send(){
  const v=input.value.trim();if(busy)return;
  if(!v){if(!matchMedia('(pointer:coarse)').matches)input.focus();rowEl.classList.remove('nudge');void rowEl.offsetWidth;rowEl.classList.add('nudge');
    input.placeholder='Waiting for your question - I\u2019m all ears :)';clearTimeout(input._ph);
    input._ph=setTimeout(()=>{input.placeholder='Write a question...';rowEl.classList.remove('nudge')},3000);return}
  input.value='';input.dir='ltr';ask(v,null);
}
rowEl.addEventListener('submit',e=>{e.preventDefault();send()});
input.addEventListener('input',()=>{input.dir=isHe(input.value)?'rtl':'ltr'});
/* fade the clipped edges of the conversation */
function fades(){thread.classList.toggle('fade-top',thread.scrollTop>6);thread.classList.toggle('fade-bottom',thread.scrollTop+thread.clientHeight<thread.scrollHeight-6)}
thread.addEventListener('scroll',fades);new MutationObserver(()=>requestAnimationFrame(fades)).observe(thread,{childList:true,subtree:true});
/* opening: the greeting is typed first; once it has landed the questions rise one by one, the counter fades in,
   the surprise button rolls in and assembles, then one sparkle burst */
function flow(){if(panelEl.classList.contains('flow-qs'))return;panelEl.classList.add('flow-qs');dice.classList.add('ic-go');fit();setTimeout(sparkBurst,1400)}
/* once the chat has been opened, hovering the mark no longer brings up the teaser card (remembered for later visits) */
/* 12-07 Lora: every visit starts fresh, so the teaser is not remembered between visits */ try{localStorage.removeItem('askSeen')}catch(e){}
function open(){stage.classList.add('open','seen');try{localStorage.setItem('askSeen','1')}catch(e){}document.documentElement.classList.add('ask-open');
  if(!started){started=true;setTimeout(()=>{busy=false;ask(null,{text:"Hi, I'm Lora. Well, the version of me that answers at any hour.\nEvery answer here I wrote myself. Pick a question or type your own."},{noFeedback:true,done:()=>setTimeout(flow,400)})},450);setTimeout(flow,12000)}
  setTimeout(()=>{if(innerWidth>600)input.focus({preventScroll:true})},700);setTimeout(fit,950)}
function close(){stage.classList.remove('open');document.documentElement.classList.remove('ask-open')}
$('#askEd').addEventListener('click',open);$('#askX').addEventListener('click',close);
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
    for (let i = 0; i < 7; i++) { const f = FILLS[i % 5], a = document.createElement('a');
      a.className = 'sel-mc' + (f[2] ? ' dark' : ''); a.href = '#works'; a.style.background = f[0];
      a.innerHTML = shapeSvg(f[1]) + '<span class="mc-n">' + String(i + 1).padStart(2, '0') + ' · Category</span><div><p class="mc-t">Project title</p><span class="mc-go">View project <i>&rarr;</i></span></div>';
      const p = a.querySelector('svg path'); if (p) p.setAttribute('fill', f[2] ? '#3a2a22' : '#f3efe8');
      rail.appendChild(a); }
    const prog = document.createElement('div'); prog.className = 'sel-prog';
    prog.innerHTML = '<span class="cnt">01 / 07</span><span class="bar"><i></i></span><span class="hint">scroll</span>';
    st.appendChild(rail); st.appendChild(prog);
    const cnt = prog.querySelector('.cnt'); let travel = 0;
    let size = () => { travel = Math.max(0, rail.scrollWidth - innerWidth); sec.style.setProperty('--selH', (travel * 1.25 + innerHeight * 1.2) + 'px'); };
    /* 12-09 Lora (phones): smooth, not jumpy. Only GPU-cheap changes here (transform, scale, opacity; no clip-path, no layout reads while scrolling):
       the rail glides after the finger, the middle card is full size and the side ones step back a little,
       and Works fades and grows in as it rises over the dark (the aqua has already dimmed, see below) */
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, cards = [...rail.children];
    let goal = 0, cur = 0, ticking = false, mids = [], pad0 = 0;
    const cache = () => { const t = rail.style.transform; rail.style.transform = 'none'; const r0 = rail.getBoundingClientRect().left;
      mids = cards.map(c => c.offsetLeft + c.offsetWidth / 2); pad0 = r0; rail.style.transform = t; };
    const paint = () => { const x = -cur * travel; rail.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)'; prog.style.setProperty('--sp', cur.toFixed(3));
      cnt.textContent = String(Math.min(7, 1 + Math.round(cur * 6))).padStart(2, '0') + ' / 07';
      if (!RM){ const W = innerWidth; cards.forEach((c, i) => { const d = Math.min(1, Math.abs(pad0 + mids[i] + x - W / 2) / W);
        c.style.transform = 'translateZ(0) scale(' + (1 - d * .1).toFixed(3) + ')'; c.style.opacity = (1 - d * .45).toFixed(3); }); } };
    const step = () => { cur += (goal - cur) * (RM ? 1 : .16); if (Math.abs(goal - cur) < .0004) cur = goal; paint();
      if (cur !== goal) requestAnimationFrame(step); else ticking = false; };
    /* 12-13 Lora (phones): the works come out of the hexagon itself. Works is pinned by CSS sticky the moment the hexagon has closed
       (no JS pinning, no clip-path: those flickered), then grows out of the hexagon's middle while the hexagon fades into it.
       Only scale and opacity change; then the strip runs. */
    const PH = matchMedia('(max-width: 820px)').matches, bs = document.getElementById('boldSection'), EM = PH ? 1 : 0;
    const open = (top) => { const vh = innerHeight; if (!PH) return;
      if (top > 1){ st.style.opacity = 0; st.style.scale = '.14'; st.style.pointerEvents = 'none'; if (bs) bs.style.opacity = 1; return; }
      const q = RM ? 1 : Math.min(1, Math.max(0, -top / (vh * .55))), e = 1 - Math.pow(1 - q, 3);
      st.style.opacity = Math.min(1, q * 1.8).toFixed(3); st.style.scale = (.14 + .86 * e).toFixed(4); st.style.pointerEvents = q > .9 ? '' : 'none';
      if (bs) bs.style.opacity = Math.max(0, 1 - q * 1.6).toFixed(3); };
    const run = () => { const r = sec.getBoundingClientRect(), vh = innerHeight, lead = EM ? vh * .7 : vh * .1, span = sec.offsetHeight - vh - (EM ? vh : 0);
      goal = span > lead ? Math.min(1, Math.max(0, (-r.top - (EM ? vh : 0) - (EM ? 0 : lead)) / (span - (EM ? 0 : lead)))) : 0; open(r.top);
      if (!ticking){ ticking = true; requestAnimationFrame(step); } };
    if (PH){ st.style.willChange = 'opacity, scale'; st.style.transformOrigin = '50% 50%'; }
    size = (o => () => { o(); if (EM) sec.style.setProperty('--selH', (travel * 1.25 + innerHeight * 2.3) + 'px'); })(size);
    const size0 = size; size = () => { size0(); cache(); };
    size(); cur = goal; run(); addEventListener('resize', () => { size(); run(); }); addEventListener('scroll', run, { passive: true });
  }
}
/* phones: my approach as rows that slide in from the sides */
{
  const ci = document.getElementById('intel');
  if (ci && matchMedia('(max-width: 820px)').matches) {
    const D = [['Strategy', 'Market Research · Visual Research · Brand Positioning', 'hex'], ['Concept', 'Original Ideas · Storytelling · Creative Solutions', 'vnotch'],
      ['Craft', 'Art Direction · Visual Precision · Artistic Expression', 'arch'], ['Optimization', 'Testing · Insights · Iteration', 'hexv']];
    const ul = document.createElement('ul'); ul.className = 'ci-rows';
    D.forEach((d, i) => { const li = document.createElement('li'); li.className = 'ci-row';
      li.innerHTML = shapeSvg(d[2]) + '<span class="n">0' + (i + 1) + '</span><b>' + d[0] + '</b><span>' + d[1] + '</span>'; ul.appendChild(li); });
    const all = document.createElement('li'); all.className = 'ci-row all';
    all.innerHTML = shapeSvg('hex') + '<span class="n">TOGETHER</span><b class="serif">creative intelligence</b><span>4 strengths, 1 whole.</span>'; ul.appendChild(all);
    /* 12-13 Lora: one line runs through the four icons, inside the cards, down into the hexagon of Together; it draws as you scroll */
    const ln = document.createElement('i'); ln.className = 'ci-line'; ul.prepend(ln);
    /* 12-13 (2): everything follows the finger, nothing runs on its own clock, so nothing jumps or blinks:
       each row slides in from its side as it rises into view, and the line grows only to the icons that have arrived */
    ci.querySelector('.ci-sticky').appendChild(ul);
    ul.querySelectorAll('svg').forEach(s => s.removeAttribute('style'));
    const rws = [...ul.querySelectorAll('.ci-row')], RMq = matchMedia('(prefers-reduced-motion: reduce)').matches, T = rws.map(() => 0);
    let C = [], X = 0, W = innerWidth;
    const lay = () => { W = innerWidth; const ic = rws.map(r => r.querySelector('svg')); if (ic.length < 5) return;
      C = ic.map((s, i) => { const b = s.getBoundingClientRect(), l = rws[i].getBoundingClientRect(); return rws[i].offsetTop + b.top - l.top + b.height / 2; });
      const b0 = ic[0].getBoundingClientRect(), l0 = rws[0].getBoundingClientRect(); X = rws[0].offsetLeft + b0.left - l0.left + b0.width / 2;
      ln.style.left = (X - 1) + 'px'; ln.style.top = C[0] + 'px'; ln.style.height = (C[4] - C[0]) + 'px';
      const bz = ic[4].getBoundingClientRect(), lz = rws[4].getBoundingClientRect();
      all.style.setProperty('--cl', (bz.top - lz.top + bz.height / 2) + 'px'); all.style.setProperty('--cx', (bz.left - lz.left + bz.width / 2 - 1) + 'px'); frame(); };
    const ez = t => 1 - Math.pow(1 - t, 3);
    const frame = () => { if (!C.length) return; const vh = innerHeight, ut = ul.getBoundingClientRect().top;
      rws.forEach((r, i) => { const top = ut + r.offsetTop, t = RMq ? 1 : Math.min(1, Math.max(0, (vh * .95 - top) / (vh * .32))), e = ez(t); T[i] = t;
        r.style.transform = e >= 1 ? 'none' : 'translate3d(' + ((i % 2 ? -1 : 1) * (1 - e) * W * .85).toFixed(1) + 'px,0,0)'; r.style.opacity = Math.min(1, e * 1.25).toFixed(3); });
      let k = 0; while (k < 4 && T[k + 1] >= 1) k++;
      const end = T[0] < 1 ? C[0] : C[k] + (k < 4 ? (C[k + 1] - C[k]) * ez(T[k + 1]) : 0);
      ln.style.transform = 'scaleY(' + ((end - C[0]) / Math.max(1, C[4] - C[0])).toFixed(4) + ')'; all.classList.toggle('lit', k >= 4); };
    let rq = 0; addEventListener('scroll', () => { if (!rq) rq = requestAnimationFrame(() => { rq = 0; frame(); }); }, { passive: true });
    addEventListener('resize', lay); if (document.fonts) document.fonts.ready.then(lay); lay(); setTimeout(lay, 900);
  }
}
/* phones: the bold block closes into her hexagon and then lets go, no empty screen with a "drag" hint */
{
  const w = document.getElementById('boldScroll'), s = document.getElementById('boldSection');
  if (w && s && matchMedia('(max-width: 820px), (pointer: coarse)').matches) {
    const f = () => { const r = w.getBoundingClientRect(), res = r.height - innerHeight, raw = res > 0 ? Math.min(1, Math.max(0, -r.top / res)) : 0;
      /* 12-13: the hexagon's opacity is now led by Works growing out of it (see the phone works block) */
      /* 12-09 evening Lora (phones): the aqua around the small hexagon does not stay; it dims into the dark of Works while the hexagon closes,
         so Works opens out of the hexagon on dark, with no aqua screen and no hard swap */
      const k = Math.min(1, Math.max(0, (raw - .26) / .2)), e = k * k * (3 - 2 * k);
      if (dim) dim.style.opacity = e.toFixed(3); };
    /* a dark veil over the aqua, faded in by opacity only (no colour repaint while scrolling) */
    const bb = w.querySelector('.bold-back'), dim = bb ? bb.appendChild(Object.assign(document.createElement('i'), { className: 'bold-dim' })) : null;
    if (dim) dim.style.cssText = 'position:absolute;inset:0;background:var(--deep);opacity:0;pointer-events:none;will-change:opacity';
    addEventListener('scroll', f, { passive: true }); f();
  }
}

/* ================= 12-02 Works: first card is the Critera case (photo + logo from the Achievements block, no new files) ================= */
{
  const src = document.querySelector('.co-cr .co-img img'), logo = document.querySelector('.co-logo-cr img');
  const CASE = { url: '#works', title: 'Critera', line: 'Business lending meets AI', cat: 'Case study' };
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
  fill(document.querySelectorAll('#worldBack .orbit-card')[2], '.c-cat');
  const mc = document.querySelector('.sel-rail .sel-mc'); fill(mc, '.mc-n'); if (mc){ mc.href = CASE.url; mc.classList.remove('dark'); }
}

/* 12-04 ask me anything: no bubble while the page is scrolling (below the hero) */
{
  let t = 0; const hero = document.querySelector('.hero');
  addEventListener('scroll', () => {
    const past = hero ? hero.getBoundingClientRect().bottom < innerHeight * 0.5 : scrollY > innerHeight;
    if (!past) { document.documentElement.classList.remove('ask-scroll'); return; }
    document.documentElement.classList.add('ask-scroll'); clearTimeout(t);
    t = setTimeout(() => document.documentElement.classList.remove('ask-scroll'), 450);
  }, { passive: true });
}

/* 12-04 the dashed rings of "still. moving. interactive." reach up into the bottom third of the green manifesto: lines only */
{
  const mf = $('manifesto'), work = $('work');
  if (mf && work){
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '-320 -320 640 640'); svg.setAttribute('aria-hidden', 'true');
    const wrap = document.createElement('div'); wrap.className = 'cn cn-early'; wrap.appendChild(svg); document.body.appendChild(wrap);
    [96, 150, 212, 368, 466, 580].forEach(r => mk('path', { class: 'cn-ring', d: diaD(0, 0, r) }, svg));
    const tick = () => {
      const vh = innerHeight, m = mf.getBoundingClientRect(), line = m.top + m.height * 2 / 3, wr = work.getBoundingClientRect();
      const k = wrap.getBoundingClientRect();
      if (line > vh || m.bottom < 0 || !k.height){ wrap.style.opacity = 0; return; }
      wrap.style.opacity = 1;
      wrap.style.clipPath = 'inset(' + Math.max(0, line - k.top).toFixed(1) + 'px -200px ' + Math.max(0, k.bottom - m.bottom).toFixed(1) + 'px -200px)';
    };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); setTimeout(tick, 50);
  }
}

/* 12-04 evening: three white lines in Lora's rhombus form run down the manifesto, then carry on brown into What I make */
(() => {
  const mf = document.getElementById('manifesto'), wk = document.getElementById('work'); if (!mf || !wk) return;
  const NS = 'http://www.w3.org/2000/svg';
  const mk2 = (tag, at, par) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); par && par.appendChild(e); return e; };
  const top = mk2('svg', { class: 'rh-lines', 'aria-hidden': 'true' }); mf.insertBefore(top, mf.firstChild);
  const bot = mk2('svg', { class: 'rh-lines', 'aria-hidden': 'true' }); wk.insertBefore(bot, wk.firstChild);
  const defs = mk2('defs', {}, bot); const gr = mk2('linearGradient', { id: 'rhFade', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk2('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': .95 }, gr); mk2('stop', { offset: .18, 'stop-color': '#8a7365', 'stop-opacity': .75 }, gr); mk2('stop', { offset: 1, 'stop-color': '#8a7365', 'stop-opacity': 0 }, gr);
  const XL = [.07, .17, .29], YS = [.2, .36, .52];
  const W1 = [], W2 = [];
  for (let i = 0; i < 3; i++){ W1.push(mk2('path', { stroke: '#fff', 'stroke-width': 2.2, 'stroke-opacity': .95, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, top));
    W2.push(mk2('path', { stroke: 'url(#rhFade)', 'stroke-width': 2.2, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, bot)); }
  let H2 = 0;
  const lay = () => { const W = mf.clientWidth, H = mf.offsetHeight, mob = innerWidth <= 820; H2 = innerHeight * .38;
    top.setAttribute('viewBox', `0 0 ${W} ${H}`); top.style.height = H + 'px';
    bot.setAttribute('viewBox', `0 0 ${W} ${H2}`); bot.style.height = H2 + 'px'; gr.setAttribute('gradientUnits', 'userSpaceOnUse'); gr.setAttribute('x1', 0); gr.setAttribute('x2', 0); gr.setAttribute('y1', 0); gr.setAttribute('y2', H2);
    const s = .6, ax = W * (mob ? .7 : .64), r = mob ? 24 : 44, r2 = mob ? 40 : 80;
    const cn = document.getElementById('cn'), mx = mf.getBoundingClientRect().left;
    let lx = cn ? [...cn.querySelectorAll('.cn-ring:not(.is-text)')].map(e => { const r = e.getBoundingClientRect(); return r.left + 1 - mx; }).filter(x => x > W * .03 && x < W * .75).sort((a, b) => a - b) : [];
    if (lx.length > 3) lx = lx.slice(0, 3);
    XL.forEach((f, i) => { const xl = lx.length === 3 ? lx[i] : W * f, ys = H * YS[i] + (mob ? H * .08 : 0), ay = ys - s * (ax - xl), xr = W + 30, yr = ay + s * (xr - ax);
      /* 12-13 Lora: when a line turns down close to the peak, both bends shrink to fit, so the line never doubles back into a stray stroke */
      const kf = Math.min(1, (ax - xl) / (r + r2)), r1 = r * kf, q2 = r2 * kf;
      const d = `M${xr},${yr} L${ax + q2},${ay + s * q2} Q${ax},${ay} ${ax - q2},${ay + s * q2} L${xl + r1},${ys - s * r1} Q${xl},${ys} ${xl},${ys + r1} L${xl},${H + 2}`;
      W1[i].setAttribute('d', d); W2[i].setAttribute('d', `M${xl},0 L${xl},${H2}`); }); };
  lay(); addEventListener('resize', lay); if (document.fonts) document.fonts.ready.then(lay); setTimeout(lay, 1200); setTimeout(lay, 3000);
  const cl = x => Math.max(0, Math.min(1, x));
  (function tick(){ const vh = innerHeight, a = mf.getBoundingClientRect(), b = wk.getBoundingClientRect();
    const p1 = cl((vh * .85 - a.top) / (a.height * .95)), p2 = cl((vh - b.top) / (vh * .55));
    W1.forEach((pth, i) => pth.style.strokeDashoffset = (1 - cl(p1 * 1.15 - i * .07)).toFixed(4));
    W2.forEach((pth, i) => pth.style.strokeDashoffset = (1 - cl(p2 * 1.1 - i * .05)).toFixed(4));
    requestAnimationFrame(tick); })();
})();

/* 12-04 evening: badge number size classes (long number, 3 chars, 1 char) so every badge text is the same size */
document.querySelectorAll('.mx-img.hexm .t10-n').forEach(n => { const t = (n.firstChild && n.firstChild.textContent || '').trim(), h = n.closest('.hexm');
  if (t.length > 3) h.classList.add('ach-top'); else if (t.length === 3) h.classList.add('ach-3'); else if (t.length === 1 && !n.querySelector('.t10-u')) h.classList.add('ach-1'); });

/* 12-04 evening (Lora): the "Beyond" footer transition reused at three more seams. The edge starts straight and,
   while scrolling, the upper section grows down into her soft asymmetric rhombus point (same shape and maths as the footer).
   Seams: Selected works -> My approach, Working together -> Creative process, Creative process -> Selected achievements. */
{
  const pairs = [['works', 'intel'], ['story', 'processSec'], ['processSec', 'milestones']];
  const items = pairs.map(([u, l]) => { const U = document.getElementById(u), L = document.getElementById(l); if (!U || !L) return null;
    let col = getComputedStyle(U).backgroundColor; if (/rgba\(0, 0, 0, 0\)|transparent/.test(col)) col = 'var(--deep)';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'seam-tip'); svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.style.fill = col; svg.appendChild(p); L.prepend(svg);
    return { L, svg, p }; }).filter(Boolean);
  const draw = () => { const W = innerWidth, vh = innerHeight, TIP = W <= 640 ? 0.5 : 0.66, D = W * 0.134, tx = W * TIP;
    items.forEach(({ L, svg, p }) => {
      const r = L.getBoundingClientRect(); if (r.top > vh * 1.2 || r.top < -vh * 1.5) return;
      const t = Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.55))), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, k = e * D;
      svg.setAttribute('viewBox', '0 -2 ' + W + ' ' + (D + 4)); svg.style.height = (D + 4) + 'px';
      if (k < 0.5) { p.setAttribute('d', 'M0 -2H' + W + 'V0H0Z'); if (L.id === 'intel') { const st = document.getElementById('selSticky'); if (st && st._seam) { st.style.clipPath = ''; st._seam = 0; } } return; }   /* 12-07: only undo its own clip (it used to wipe the iris every scroll = flicker) */
      const E = 0, ty = k, L1 = Math.hypot(tx, k), R1 = Math.hypot(W - tx, k), c = Math.min(90, k * 0.9),
        ax = tx - tx / L1 * c, ay = ty - k / L1 * c, bx = tx + (W - tx) / R1 * c, by = ty - k / R1 * c, s0 = Math.min(60, k * .7), f = n => n.toFixed(1);
      if (L.id === 'intel') {
        /* 12-05 Lora: Selected works -> My approach. The top corners stay square (no notch), and the works cards are cut along this line, not straight */
        p.setAttribute('d', 'M0 -2H' + W + 'V0L' + f(bx) + ' ' + f(by) + 'Q' + f(tx) + ' ' + f(ty) + ' ' + f(ax) + ' ' + f(ay) + 'L0 0Z');
        const st = document.getElementById('selSticky');
        if (st) { st._seam = 1; const o = r.top - st.getBoundingClientRect().top;
          st.style.clipPath = 'path("M0 0H' + W + 'V' + f(o) + 'L' + f(bx) + ' ' + f(o + by) + 'Q' + f(tx) + ' ' + f(o + ty) + ' ' + f(ax) + ' ' + f(o + ay) + 'L0 ' + f(o) + 'Z")'; }
        return; }
      /* 12-05 22:35 Lora: the dark point must never cover "Research". While it hangs over the process section, the steps
         wait below its tip, then glide back to their place in the middle as it leaves */
      if (L.id === 'processSec') { const stg = L.querySelector('.pp-stage'), lab = L.querySelector('.pp-lab.first');
        if (stg && lab) { const sr = stg.getBoundingClientRect(), off = lab.getBoundingClientRect().top - sr.top, tr = parseFloat((getComputedStyle(stg).translate || '0 0').split(' ')[1]) || 0, top = stg.offsetParent.getBoundingClientRect().top + stg.offsetTop + tr + off, need = Math.max(0, r.top + k + 24 - top);
          stg._sh = need; stg.style.transform = need ? 'translateY(' + need.toFixed(1) + 'px)' : ''; } }
      p.setAttribute('d', 'M0 -2H' + W + 'V' + f(E - s0 * .2) + 'Q' + W + ' ' + E + ' ' + f(W - s0 * (W - tx) / R1) + ' ' + f(E + s0 * k / R1)
        + 'L' + f(bx) + ' ' + f(by) + 'Q' + f(tx) + ' ' + f(ty) + ' ' + f(ax) + ' ' + f(ay)
        + 'L' + f(s0 * tx / L1) + ' ' + f(E + s0 * k / L1) + 'Q0 ' + E + ' 0 ' + f(E - s0 * .2) + 'Z'); });
  };
  let q = false; const kick = () => { if (q) return; q = true; requestAnimationFrame(() => { q = false; draw(); }); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); draw(); setTimeout(draw, 1500);
}

/* ===== 12-05 Body font picker (comparison tool; headings Syncopate and the Borel accent stay) ===== */
(function(){
  const F=[{n:'Sora (now)',f:null},{n:'Noto Sans',f:'Noto Sans'},{n:'Barlow',f:'Barlow'},{n:'Prompt',f:'Prompt'},{n:'Saira',f:'Saira'},{n:'Space Grotesk',f:'Space Grotesk'},{n:'M PLUS 1',f:'M PLUS 1'},{n:'Red Hat Display',f:'Red Hat Display'},{n:'Rajdhani',f:'Rajdhani',z:1.08}];
  const lk=document.createElement('link'); lk.rel='stylesheet';
  lk.href='css/fonts.css';
  document.head.appendChild(lk);
  const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  let tagged=false; const tag=()=>{ if(tagged) return; tagged=true;
    document.querySelectorAll('body *:not(script):not(style):not(svg *)').forEach(el=>{ const ff=getComputedStyle(el).fontFamily||''; if(/^["']?Sora/i.test(ff) && !el.closest('.bfp')) el.setAttribute('data-bf',''); }); };
  let i=Math.max(0,F.findIndex(x=>x.n===get('lm-bf')));
  const p=document.createElement('div'); p.className='bfp';
  const h=document.createElement('div'); h.className='bfp-h'; h.innerHTML='<span>Text font</span><i>–</i>'; h.onclick=()=>p.classList.toggle('min');
  const g=document.createElement('div'); g.className='bfp-g';
  const bs=F.map((x,k)=>{const b=document.createElement('button'); b.textContent=x.n; if(x.f) b.style.fontFamily="'"+x.f+"'"; b.onclick=()=>{i=k;apply()}; g.appendChild(b); return b;});
  const nav=document.createElement('div'); nav.className='bfp-nav';
  const pv=document.createElement('button'); pv.textContent='‹ prev'; pv.onclick=()=>{i=(i+F.length-1)%F.length;apply()};
  const nx=document.createElement('button'); nx.textContent='next ›'; nx.onclick=()=>{i=(i+1)%F.length;apply()};
  nav.append(pv,nx); p.append(h,g,nav);
  function apply(){ tag(); const x=F[i], R=document.documentElement;
    R.classList.toggle('bf-on',!!x.f); if(x.f){R.style.setProperty('--bf',"'"+x.f+"'"); R.style.setProperty('--bfz',x.z||1);}
    bs.forEach((b,k)=>b.classList.toggle('on',k===i)); set('lm-bf',x.n); window.dispatchEvent(new Event('resize')); }
  const add=()=>{};   /* 12-05 picker retired: M PLUS 1 chosen */
  if(document.readyState!=='loading') add(); else addEventListener('DOMContentLoaded',add);
})();

/* ===== 12-05 Lora chose M PLUS 1 for all regular text; bold text 2px larger. Picker removed. ===== */
(function(){
  const lk=document.createElement('link'); lk.rel='stylesheet'; lk.href='css/fonts.css'; document.head.appendChild(lk);
  try{localStorage.removeItem('lm-bf')}catch(e){}
  /* 12-07 perf: ONE style read per element (family, weight and size together) instead of three passes */
  const info=new Map(); const els=[...document.querySelectorAll('body *:not(script):not(style):not(svg *)')].filter(el=>{const cs=getComputedStyle(el); if(!/^["']?Sora/i.test(cs.fontFamily||'')||el.closest('.bfp')) return false; info.set(el,[+cs.fontWeight,parseFloat(cs.fontSize)]); return true;});
  els.forEach(el=>el.setAttribute('data-bf',''));
  /* 12-05 fix: text whose size is driven live by a CSS variable (e.g. the Let's talk hexagon grows on scroll) must not be frozen at its load size */
  const dyn=['.contact-ball span']; /* listed by hand too: on file:// the external stylesheet can't be read */ for(const ss of document.styleSheets){let rr;try{rr=ss.cssRules}catch(e){continue} for(const r of rr){ if(r.selectorText&&r.style&&/var\(/.test(r.style.fontSize||'')) dyn.push(r.selectorText); }}
  const isDyn=el=>dyn.some(sel=>{try{return !!el.closest(sel)}catch(e){return false}});
  const bold=els.filter(el=>info.get(el)[0]>=600&&!isDyn(el));
  const grow=()=>{bold.forEach(el=>el.style.removeProperty('font-size')); const s=bold.map(el=>parseFloat(getComputedStyle(el).fontSize)); bold.forEach((el,i)=>el.style.setProperty('font-size',(s[i]+2).toFixed(2)+'px','important'));};
  document.documentElement.classList.add('bf-on'); document.documentElement.style.setProperty('--bf',"'M PLUS 1'");
  bold.forEach(el=>el.style.setProperty('font-size',(info.get(el)[1]+2).toFixed(2)+'px','important')); info.clear(); let q; addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(grow,150)});
})();

/* ================= 12-05 Works: Lora's project cards (design 1) placed on the orbit, order random for now ================= */
{
  const P = {
    cr: { img: 'assets/img/wk-critera-poster.webp?v=2', vid: 'assets/media/wk-critera.mp4?v=2', vidm: 'assets/media/wk-critera-m.mp4?v=2', photo: 1,   /* 12-16 Lora: sharper on big screens (720p from her original clip), lighter 540p copy on phones */ logo: '<span class="w-logo cr"><img src="assets/img/wk-logo-critera.svg" alt="Critera"></span>', cat: 'Brand · Web · Motion', ttl: 'Business lending<br>marketplace', n: '70%', bt: 'Less', bs: 'deal time' },
    sy: { img: 'assets/img/wk-syncops.webp', logo: '<span class="w-logo sy"><img src="assets/img/wk-logo-syncops.svg" alt="SyncOps"></span>', cat: 'Agentic AI · B2B UX', ttl: 'Agentic dispatch<br>for fiber networks', n: '50%', bt: 'Faster', bs: 'assignment' },
    lz: { img: 'assets/img/wk-loozy.webp', photo: 1, lzh: 1,   /* 12-07 17:39 Lora: the Loozy case hero itself (colour, phone, shadow, live mascot) */
          logo: '<span class="w-logo lz"><img src="assets/img/wk-logo-loozyai.webp" alt="loozy.ai"></span>',   /* 12-14 Lora: the real loozy.ai lockup from the Loozy case (dark tile), not the word "Loozy" */ cat: 'Branding · App · Marketing', ttl: 'The calorie app<br>you talk to', n: '' },   /* 12-07 Lora: no stat where there is no real insight */
    /* 12-07 Lora: new case after Loozy (AI character). Placeholder until she sends the image, logo and title */
    /* 12-07 17:39 Lora: the AI character is Lavia Molt; image, words and wordmark from her case (designareaSite2027/case-lavia) */
    ai: { img: 'assets/img/wk-lavia-poster.webp', vid: 'assets/media/wk-lavia.mp4', photo: 1, logo: '<span class="w-logo lv"><img src="assets/img/wk-logo-lavia.svg" alt="Lavia Molt"></span>', cat: 'Original character · AI video', ttl: 'Rough day, Lavia?<br>Don&rsquo;t ask.', n: '' },
    co: { img: 'assets/img/wk-cocoon.webp', photo: 1, logo: '<span class="w-logo co"><img src="assets/img/wk-logo-cocoon.svg" alt="Cocoon Stock"></span>', cat: 'Brand identity · Vector assets', ttl: 'Something is about<br>to come alive', n: '' }   /* 12-08 Lora: no badge without a real achievement */,
    af: { img: 'assets/img/wk-aft.webp', logo: '<span class="w-logo af"><img src="assets/img/wk-logo-aft.svg" alt="AFT"></span>', cat: 'Agentic AI · Fintech UX', ttl: 'Decision timeline<br>for syndicated loans', n: '35%', bt: 'Less', bs: 'coordination' },
    /* 12-14 Lora: Wheeme is the last card in Selected works (robot from the case hero, its own logo) */
    wh: { img: 'cases/case-wheeme/media/card-turn.webp?v=1', photo: 1,   /* 12-14 21:57 Lora: the robot turns on its own inside the card (her 180-degree clip, looping) */ logo: '<span class="w-logo wh"><img src="cases/case-wheeme/media/wheme-card-ondark.svg?v=1" alt="Wheeme"></span>',   /* 12-14 21:49 Lora: the little bear on top, "Whee" in its colour, "me" white */ cat: 'Branding &amp; Visual Identity', ttl: 'Your back has<br>a new friend', n: '' },
    es: { img: 'assets/img/ach-es.webp', photo: 1, logo: '<span class="w-logo es"><img src="assets/img/wk-logo-es-white.svg" alt="ElephantStock"></span>', cat: 'Brand · E-commerce · 3D', ttl: 'Wall art<br>e-commerce<br>brand', n: '3×', bt: 'Revenue', bs: 'growth' },
    pe: { img: 'assets/img/ach-partner.webp', photo: 1, logo: '<span class="w-logo pt"><i style="-webkit-mask-image:url(assets/img/partner.webp);mask-image:url(assets/img/partner.webp)"></i><em>Electric</em></span>', cat: 'CRM · Launch', ttl: 'Electricity<br>service<br>launch', n: '2', bt: 'Months', bs: 'to go live' }
  };
  const LZM = "<defs><linearGradient id=\"lzring\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b8acff\"/><stop offset=\".5\" stop-color=\"#8676f2\"/><stop offset=\"1\" stop-color=\"#5b49d6\"/></linearGradient></defs><circle cx=\"50\" cy=\"56\" r=\"21\" stroke=\"url(#lzring)\" stroke-width=\"15\"/><path d=\"M31.2 49.2a20 20 0 0 1 5.4-8.6\" stroke=\"#fff\" stroke-width=\"4.5\" opacity=\".6\"/><path d=\"M68 66a20 20 0 0 1-9 7\" stroke=\"#fff\" stroke-width=\"2.5\" opacity=\".35\"/><g id=\"lzeyes\"><circle cx=\"43.5\" cy=\"38\" r=\"4.2\" fill=\"#fff\" stroke=\"#3a2c9e\" stroke-width=\".7\"/><circle cx=\"56.5\" cy=\"38\" r=\"4.2\" fill=\"#fff\" stroke=\"#3a2c9e\" stroke-width=\".7\"/><g id=\"lzp\"><circle cx=\"44\" cy=\"38.6\" r=\"2.6\" fill=\"#1d1640\" stroke=\"none\"/><circle cx=\"57\" cy=\"38.6\" r=\"2.6\" fill=\"#1d1640\" stroke=\"none\"/><circle cx=\"44.9\" cy=\"37.6\" r=\".9\" fill=\"#fff\" stroke=\"none\"/><circle cx=\"57.9\" cy=\"37.6\" r=\".9\" fill=\"#fff\" stroke=\"none\"/></g></g><g id=\"lzwk\" opacity=\"0\"><circle cx=\"43.5\" cy=\"38\" r=\"5\" fill=\"#a395fa\" stroke=\"none\"/><path d=\"M40 38.4q3.5 2.6 7 0\" stroke=\"#1d1640\" stroke-width=\"1.7\" fill=\"none\"/></g><path id=\"lzm\" d=\"M47 44q3 2.4 6 0\" stroke=\"#1d1640\" stroke-width=\"2\" fill=\"none\"/><ellipse cx=\"38\" cy=\"44\" rx=\"3\" ry=\"1.8\" fill=\"#ff9ec0\" stroke=\"none\" opacity=\".75\"/><ellipse cx=\"62\" cy=\"44\" rx=\"3\" ry=\"1.8\" fill=\"#ff9ec0\" stroke=\"none\" opacity=\".75\"/><g id=\"lzsp\"><path id=\"lzs1\" d=\"M78 22l1.4 3.6 3.6 1.4-3.6 1.4L78 32l-1.4-3.6L73 27l3.6-1.4z\" fill=\"#d9d1fc\" stroke=\"none\"/><path id=\"lzs2\" d=\"M22 72l1 2.4 2.4 1-2.4 1L22 79l-1-2.6-2.4-1 2.4-1z\" fill=\"#d9d1fc\" stroke=\"none\"/></g>";
  const RING = matchMedia('(min-width: 821px) and (pointer: fine)').matches;
  /* 12-07 launch: each card opens its case page (relative, same tab) */
  const CASE_URL = { cr: 'case-critera', lz: 'case-loozy', co: 'case-cocoon', ai: 'case-lavia', af: 'case-aft', sy: 'case-syncops', wh: 'case-wheeme', es: 'case-elephantstock' };
  const caseUrl = k => CASE_URL[k] ? 'cases/' + CASE_URL[k] + '/' : '#works';
  const pic = p => p.lzh ? '<iframe class="w-lzh" src="assets/media/wk-lz-hero.html" tabindex="-1" aria-hidden="true" loading="lazy"></iframe>' : p.vid ? '<video class="w-pic w-vid" src="' + (!RING && p.vidm ? p.vidm : p.vid) + '" poster="' + p.img + '" muted loop playsinline preload="none"' + (RING ? '' : ' autoplay') + '></video>' : p.mascot ? '<div class="w-lzph" aria-hidden="true"><i style="--n:1"></i><i style="--n:2"></i><i style="--n:3"></i><i style="--n:4"></i><div class="w-lzf"><img src="assets/img/wk-lz-screen.webp" alt="" draggable="false"></div></div><div class="w-lz" aria-hidden="true"><i class="w-lzs"></i><div class="w-lzj"><div class="w-lzb"><svg viewBox="19 22 64 68" fill="none" stroke-linecap="round" stroke-linejoin="round">' + LZM + '</svg></div></div></div>' : p.photo ? '<img class="w-pic" src="' + p.img + '" alt="" loading="lazy" decoding="async">' : '<img class="w-shot" src="' + p.img + '" alt="" loading="lazy" decoding="async">';
  const badge = p => !p.n ? '' : '<div class="w-badge"><div class="w-bi"><b>' + p.n + '</b><span>' + p.bt + '</span><small>' + p.bs + '</small></div><i></i></div>';
  const card = (k, f) => { const p = P[k], pop = p.photo ? '' : '<img class="w-pop" src="' + p.img + '" alt="" loading="lazy" decoding="async">';
    return f === 'wide'
      ? '<a class="w-card p-' + k + '" href="' + caseUrl(k) + '"><div class="w-ph hexbot" data-dir="r">' + pic(p) + '</div>' + badge(p) + pop + '<div class="w-body">' + p.logo + '<span class="w-cat">' + p.cat + '</span><h3 class="w-ttl">' + p.ttl + '</h3></div></a>'
      : '<a class="w-card p-' + k + '" href="' + caseUrl(k) + '"><div class="w-wrap"><div class="w-ph hexbot">' + pic(p) + '</div>' + badge(p) + p.logo + '</div>' + pop + '<div class="w-body"><span class="w-cat">' + p.cat + '</span><h3 class="w-ttl">' + p.ttl + '</h3></div></a>'; };
  /* the lower half of her hexagon (same as the sketch) */
  const hexBottom = el => { const side = el.dataset.dir === 'r'; let w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
    { const fr = el.querySelector('.w-lzh'); if (fr){ fr.style.transform = ''; fr.style.setProperty('--k', (w / 594).toFixed(4)); fr.style.setProperty('--cw', w + 'px'); fr.style.setProperty('--ch', h + 'px'); } } if (side){ [w, h] = [h, w]; }
    const d = w / 2 * 0.5886, r = 14, rc = w * .055, rt = w * .07, f = n => n.toFixed(1), L = Math.hypot(w / 2, d), ux = (w / 2) / L, uy = d / L;
    const pts = [['M', 0, r], ['Q', 0, 0, r, 0], ['L', w - r, 0], ['Q', w, 0, w, r], ['L', w, h - d - rc], ['Q', w, h - d, w - rc * ux, h - d + rc * uy], ['L', w / 2 + rt * ux, h - rt * uy], ['Q', w / 2, h, w / 2 - rt * ux, h - rt * uy], ['L', rc * ux, h - d + rc * uy], ['Q', 0, h - d, 0, h - d - rc]];
    const T = (x, y) => side ? [y, w - x] : [x, y];
    el.style.clipPath = 'path("' + pts.map(a => { let o = a[0]; for (let i = 1; i < a.length; i += 2){ const q = T(a[i], a[i + 1]); o += f(q[0]) + ' ' + f(q[1]) + ' '; } return o; }).join('') + 'Z")'; };
  const mount = (host, k, f, fitW, fitH) => {
    if (!host) return null;
    [...host.children].forEach(c => { if (!c.classList.contains('orbit-shade')) c.remove(); });
    host.classList.remove('case', 'dark'); host.classList.add('wkc'); host.style.background = 'transparent'; host.style.filter = host.style.filter || '';
    const w = document.createElement('div'); w.className = 'wk w-f1 w-' + f; w.innerHTML = card(k, f); host.prepend(w);
    const a = w.querySelector('a.w-card');
    const fit = () => { w.style.transform = 'none'; w.querySelectorAll('.hexbot').forEach(hexBottom);
      const nw = a.offsetWidth, nh = a.offsetHeight, s = Math.min(fitW() / nw, fitH ? fitH() / nh : 9);
      w.style.transform = 'scale(' + s.toFixed(4) + ')'; host.style.setProperty('--wk', s.toFixed(4)); host.style.setProperty('--wkh', (nh * s).toFixed(1) + 'px');
      return [nw * s, nh * s]; };
    return { w, a, fit };
  };
  /* desktop: three slots of the sphere carry the real projects, each in the card shape that fits it */
  const orbit = document.querySelectorAll('#worldBack .orbit-card, #worldFront .orbit-card');
  const SLOTS = [[0, 'lz', 'tall', 230], [1, 'sy', 'wide', 420], [2, 'cr', 'tall', 230], [3, 'af', 'sq', 270], [4, 'co', 'wide', 420]];
  const live = [];
  /* 12-05 Lora picked sketch A: a compact orbit (ring) under the title, cards opaque, back ones higher and darker, only the front shows its badge */
  if (RING) {
    /* 12-05 20:15 Lora: a real orbit (dashed ellipse on a diagonal), bigger cards that grow on wide screens instead of drifting apart,
       title high up, cards come out of the banner hexagon as the section pins, "drag to turn" as quiet text only */
    const sticky = document.getElementById('selSticky'), head = document.getElementById('selHead'), sec = document.getElementById('works');
    const ORDER = ['cr', 'lz', 'wh', 'ai', 'sy', 'af', 'co']   /* 12-16 Lora: on open Critera in the middle, Loozy right of it, Cocoon left of it */   /* 12-15 Lora: Wheeme, then Lavia, then SyncOps and the other product cases (AFT, Loozy); Cocoon stays on the left of Critera */   /* 12-14 Lora: Wheeme sits at the very back of the ring on open, behind Lavia */   /* 12-08 20:00 Lora: Critera in front, Loozy on the right, SyncOps where Lavia was, Cocoon where AFT was (on the left) */   /* 12-07 17:39 Lora: ElephantStock hidden until she has its case; put 'es' back after 'af' when she asks */, N = ORDER.length, step = Math.PI * 2 / N, CW = 297;   /* 21:51 Lora: cards 10% wider, the orbit stays the same size so the gaps shrink */
    const st = document.createElement('div'); st.className = 'sel-ring'; st.id = 'selRing'; sticky.appendChild(st);
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
    svg.setAttribute('class', 'sel-orbit'); svg.appendChild(path); st.appendChild(svg);
    const hint = document.createElement('div'); hint.className = 'sel-ring-hint tm-nav';
    hint.innerHTML = '<button class="tm-b" data-d="-1" aria-label="Previous"><svg viewBox="0 0 62.354 73.4"><path d="M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z"/></svg><i>&larr;</i></button><button class="tm-b" data-d="1" aria-label="Next"><svg viewBox="0 0 62.354 73.4"><path d="M24.6405 1.93647C28.6156 -0.645484 33.7382 -0.645482 37.7134 1.93647L56.8903 14.3922C60.2978 16.6055 62.3538 20.3926 62.3538 24.4558V48.9261C62.3538 52.9892 60.2978 56.7764 56.8903 58.9896L37.7134 71.4454C33.7382 74.0273 28.6156 74.0273 24.6405 71.4454L5.46354 58.9896C2.05607 56.7764 0 52.9892 0 48.9261V24.4558C0 20.3926 2.05607 16.6055 5.46354 14.3922L24.6405 1.93647Z"/></svg><i>&rarr;</i></button>';
    sticky.appendChild(hint);
    const iris = document.createElement('div'); iris.className = 'sel-iris'; sticky.appendChild(iris);
    /* 12-07: the iris is the banner's brown hexagon, and the room around it stays aqua until it has opened */
    const aq = document.createElement('div'); aq.className = 'sel-aq'; sticky.before(aq);
    hint.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { const d = +b.dataset.d; target = Math.round(rot / step) * step + d * step; vel = 0; }));
    const W = ORDER.map(k => { const w = document.createElement('div'); w.className = 'sel-rc wk w-f1 w-tall'; w.innerHTML = card(k, 'tall'); st.appendChild(w);
      const a = w.querySelector('a'); a.addEventListener('click', e => e.preventDefault()); a.setAttribute('draggable', 'false'); w.querySelectorAll('img').forEach(i => i.draggable = false);
      w.addEventListener('pointerenter', () => a.classList.add('is-hov')); w.addEventListener('pointerleave', () => a.classList.remove('is-hov')); return w; });
    let CH = 440; const cut = () => { W.forEach(w => w.querySelectorAll('.hexbot').forEach(hexBottom)); CH = Math.max(...W.map(w => w.firstElementChild.offsetHeight || 0), 380); };
    cut(); addEventListener('resize', cut); if (document.fonts && document.fonts.ready) document.fonts.ready.then(cut); addEventListener('load', cut);
    let rot = 0, vel = 0, drag = null, target = null, last = performance.now(), idle = 0, on = false, moved = 0;
    new IntersectionObserver(es => es.forEach(e => { on = e.isIntersecting; if (!on){ rot = 0; vel = 0; target = null; } })).observe(sec);   /* 12-08 Lora: whoever comes back finds the starting order again */
    st.addEventListener('pointerdown', e => { drag = { x: e.clientX, r: rot, t: performance.now(), w: hitCard(e.clientX, e.clientY) }; moved = 0; target = null; vel = 0; st.setPointerCapture(e.pointerId); });
    st.addEventListener('pointermove', e => { if (!drag) return; moved = Math.max(moved, Math.abs(e.clientX - drag.x)); const nr = drag.r - (e.clientX - drag.x) / 520, now = performance.now(); vel = (nr - rot) / Math.max(8, now - drag.t) * 16; drag.t = now; rot = nr; });
    /* 12-07 20:01 fix: pointer capture sends the click to the stage, never to the card, so a click on a back card did nothing.
       A short press (no drag) on any card now brings it to the front from pointerup itself. */
    /* the card under the pointer by geometry (back cards sit under the ring layer, so the event target can't tell) : front-most wins */
    const hitCard = (x, y) => { let best = null, bz = -1e9; W.forEach(w => { const a = w.firstElementChild, r = a.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return; const z = parseFloat(w.style.zIndex || getComputedStyle(w).zIndex) || 0; if (z > bz){ bz = z; best = w; } }); return best; };
    const pick = w => { const i = W.indexOf(w); if (i < 0) return; const ca = w.firstElementChild; ca.classList.remove('w-tap'); void ca.offsetWidth; ca.classList.add('w-tap'); clearTimeout(ca._tp); ca._tp = setTimeout(() => ca.classList.remove('w-tap'), 520); const a = ((i * step - rot) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI; /* 12-08 Lora: one click on any card opens its case (no turning to the front first) */ { const u = w.querySelector('a').getAttribute('href'); if (u && u[0] !== '#' && !/claude/.test(location.hostname)) location.href = u; } };
    const up = e => { if (!drag) return; const w = drag.w; drag = null; idle = 0; target = null; if (e && e.type === 'pointerup' && moved <= 6 && w) pick(w); };
    let hovOn = false; st.addEventListener('pointerover', e => hovOn = !!e.target.closest('.sel-rc')); st.addEventListener('pointerleave', () => hovOn = false);
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    /* click handled in pointerup (pick) */
    const sm = t => t * t * (3 - 2 * t);
    const frame = now => { const dt = Math.min(50, now - last); last = now;
      if (on) {
        const vh = sticky.clientHeight || innerHeight, vw = innerWidth, r = sec.getBoundingClientRect();
        /* entrance: 0 while the banner hexagon closes, 1 after a third of a screen of pinned scroll */
        /* 12-07 17:39 Lora: scrolling back up must not undo it at once: once fully open it stays open until the section has almost left, then closes over a short stretch */
        const ent0 = sm(Math.max(0, Math.min(1, (-r.top + vh * .08) / (vh * .3))));
        if (ent0 >= .999) sec._open = 1; else if (-r.top <= -vh * .1) sec._open = 0;
        const ent = sec._open ? sm(Math.max(0, Math.min(1, (-r.top + vh * .1) / (vh * .1)))) : ent0;
        if (head){ head.style.opacity = ent.toFixed(3); head.style.transform = 'translateY(' + ((1 - ent) * 40).toFixed(1) + 'px)'; }
        /* 12-05 21:51 Lora: the small aqua hexagon the banner ends in opens (the banner in reverse) into Selected Works */
        { const hw = parseFloat(getComputedStyle(root).getPropertyValue('--hub-w')) || 170, R0 = hw / 2, R1 = Math.hypot(vw, vh) / 2 * 1.1, o0 = sec._open ? Math.max(0, Math.min(1, (-r.top + vh * .1) / (vh * .1))) : Math.max(0, Math.min(1, -r.top / (vh * .22))), kt = o0 * o0 * (3 - 2 * o0);
          /* 12-07 Lora: no flicker on small scrolls back and forth: the opening follows the scroll softly, and is held fully open for a stretch */
          sticky._kk = sticky._kk == null ? kt : sticky._kk + (kt - sticky._kk) * Math.min(1, dt / 90); if (Math.abs(kt - sticky._kk) < .002) sticky._kk = kt;
          const kk = sticky._kk, o = kk;
          if (kk >= .999){ if (sticky._iris){ sticky._iris = 0; sticky.style.clipPath = sticky.style.webkitClipPath = ''; } }   /* 12-07: clear once, never fight the seam's clip */
          else if ((sticky._iris = 1)) sticky.style.clipPath = sticky.style.webkitClipPath = 'path("' + diaD(vw / 2, vh / 2, R0 + (R1 - R0) * kk) + '")';
          iris.style.opacity = (1 - Math.max(0, Math.min(1, (o - .2) / .6))).toFixed(3); aq.style.opacity = (r.top <= 0 && kk < .999) ? '1' : '0'; }
        /* 20:20 Lora: one calm, continuous turn (no stepping card by card); a throw adds speed that settles back to the calm pace */
        /* 12-08 Lora: scrolled away (above, or a screen below) and back: the ring turns back softly to the starting order */
        { const away = r.top > vh * .05 || r.bottom < vh * .6; if (away) sec._away = 1; else if (sec._away){ sec._away = 0; target = Math.round(rot / (Math.PI * 2)) * Math.PI * 2; vel = 0; } }
        const BASE = step / 5200;
        if (!drag && ent > .98){ if (target !== null){ rot += (target - rot) * (1 - Math.pow(.86, dt / 16)); if (Math.abs(rot - target) < .002){ target = null; vel = 0; } }
          else { vel *= Math.pow(.96, dt / 16); rot += (BASE * dt) * (hovOn ? .15 : 1) + vel * dt / 16; } }
        /* card size follows the screen: wider screen, bigger cards (not more distance) */
        const k = Math.max(.78, Math.min(1.42, Math.min(vw / 1250, (vh - 120) / (CH * 1.32 + 40)))), Hf = CH * k;
        const Rx = Math.min(vw * .34, 270 * k * 1.55), yF = vh - 92 - Hf, Ry = Math.min(vh * .2, Math.max(60, (yF - 60) / 2.1)), tilt = Ry * .5;
        const cy = yF - Ry;   /* centre of the orbit (front card top sits Ry below it) */
        /* the orbit is her hexagon (flat front and back edges, soft corners), seen in perspective */
        const hexR = a => { let f = ((a % (Math.PI / 3)) + Math.PI * 2) % (Math.PI / 3) - Math.PI / 6; return Math.min(1 / Math.cos(f), 1.1); };
        const g = a => { const r = hexR(a), dd = (Math.cos(a) * r / 1.1 + 1) / 2, s = (.52 + .48 * dd) * k, x = Math.sin(a) * r * Rx * .93, y = cy + Math.cos(a) * r * Ry + Math.sin(a) * r * tilt; return { dd: Math.max(0, Math.min(1, dd)), s, x, y }; };
        /* the orbit line runs through the middle of the cards */
        let d = ''; for (let j = 0; j <= 72; j++){ const q = g(j / 72 * Math.PI * 2), X = vw / 2 + q.x, Y = q.y + CH * q.s * .42; d += (j ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1); }
        path.setAttribute('d', d + 'Z'); svg.setAttribute('viewBox', '0 0 ' + vw + ' ' + vh); svg.style.opacity = (ent * .9).toFixed(3);
        W.forEach((w, i) => { const q = g((i * step - rot) * (0.35 + .65 * ent)), e = ent, s = q.s * (.35 + .65 * e), x = q.x * e, y = q.y * e + (vh * .45) * (1 - e);
          w.style.transform = 'translate(' + (vw / 2 + x - CW * s / 2).toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
          w.style.opacity = Math.min(1, e * 1.6).toFixed(3);
          w.style.filter = 'brightness(' + (.36 + .64 * Math.pow(q.dd, 1.4)).toFixed(3) + ')'; w.style.zIndex = 10 + Math.round(q.dd * 100);
          /* 12-08 Lora: the badge stays on its card all the time, it doesn't pop in when the card comes to the front */
          { const v = w._v === undefined ? (w._v = w.querySelector('video')) : w._v; if (v){ const want = e > .9 && (q.dd > .8 || w.firstElementChild.classList.contains('is-hov')); if (want && v.paused) v.play().catch(() => {}); else if (!want && !v.paused) v.pause(); } } w.style.pointerEvents = q.dd > .5 && e > .9 ? 'auto' : 'none'; });
        hint.style.top = (vh - 72) + 'px'; hint.style.opacity = ent.toFixed(3);
      }
      requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
  }
  if (!RING && orbit.length >= 5) SLOTS.forEach(([i, k, f, W]) => { const el = orbit[i], m = mount(el, k, f, () => W); if (!m) return;
    const size = () => { const [w, h] = m.fit(); Object.assign(el.style, { width: w + 'px', height: h + 'px', marginLeft: (-w / 2) + 'px', marginTop: (-h / 2) + 'px' }); };
    size(); live.push({ el, a: m.a, size }); });
  if (live.length) {
    const again = () => live.forEach(c => c.size());
    addEventListener('resize', () => requestAnimationFrame(again)); if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    /* hover: the orbit layer sits on top, so the card is found by its rectangle (same as the orbit's own hover) */
    const layer = document.getElementById('orbitFront');
    const pick = e => { let best = null, bz = -1; live.forEach(c => { const r = c.el.getBoundingClientRect(), z = +c.el.style.zIndex || 0; if (e && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom && z > bz){ best = c; bz = z; } });
      live.forEach(c => c.a.classList.toggle('is-hov', c === best)); const sec = document.getElementById('works'); if (sec) sec.classList.toggle('wk-hov', !!best); };
    if (layer){ layer.addEventListener('pointermove', pick); layer.addEventListener('pointerleave', () => pick(null)); }
  }
  /* phones / touch: the first three cards of the side rail */
  const rail = document.querySelectorAll('.sel-rail .sel-mc');
  if (rail.length >= 6) [['cr', 'tall'], ['lz', 'tall'], ['wh', 'tall'], ['ai', 'tall'], ['sy', 'tall'], ['af', 'tall'], ['co', 'tall']].forEach(([k, f], i) => { const el = rail[i];
    const m = mount(el, k, f, () => el.clientWidth || 300, () => el.clientHeight || 480); if (!m) return;
    const size = () => { const [w] = m.fit(); m.w.style.left = Math.max(0, ((el.clientWidth || w) - w) / 2) + 'px'; };
    size(); addEventListener('resize', () => requestAnimationFrame(size)); if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
    el.style.width = ''; });
}

/* 12-05 Lora: as the achievements strip ends and the page moves on, its last cards (AI Powered...) fade out instead of scrolling away */
(() => { const sec = document.getElementById('milestones'), pin = sec && sec.querySelector('.mx-pin'); if (!pin) return;
  let q = false; const run = () => { q = false; const b = sec.getBoundingClientRect().bottom, vh = innerHeight;
    const o = b >= vh ? 1 : Math.max(0, (b - vh * 0.35) / (vh * 0.65)); pin.style.opacity = o < 1 ? o.toFixed(3) : ''; };
  addEventListener('scroll', () => { if (!q){ q = true; requestAnimationFrame(run); } }, { passive: true }); run(); })();

/* ===== 12-07 Lora: every visit starts from the top with the full opening; nothing is remembered from the last visit ===== */
(function(){
  try{ history.scrollRestoration = 'manual'; }catch(e){}
  const top = () => { if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true }); window.scrollTo(0, 0); };
  /* 12-15 Lora: a direct link loramaly.art/#works opens right on Selected works (cards in frame); every other visit still starts at the top */
  const works = location.hash === '#works';
  if (/^#/.test(location.hash) && !/^#v\d/.test(location.hash) && !works) { try{ history.replaceState(null, '', location.pathname + location.search); }catch(e){} }
  const land = () => { const el = document.getElementById('works'); if (!el) return top(); jumpTo(landY(el)); };
  const go = works ? land : top;
  go(); addEventListener('DOMContentLoaded', go); addEventListener('load', () => { go(); setTimeout(go, 60); setTimeout(go, 400); });
  /* coming back to a page the browser kept in memory (back button, reopened tab) reloads it, so the opening plays again */
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  /* returning after a while away (another tab or app for 60s+) also starts over */
  let away = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden) away = Date.now(); else if (away && Date.now() - away > 60000) { top(); location.reload(); } });
})();

/* 12-07 perf: when a Works card links to a case page (cases/case-<name>/), hovering it prefetches that page so it opens fast */
(function(){ const done = new Set();
  document.addEventListener('pointerover', e => { const a = e.target.closest && e.target.closest('a[href^="cases/"]'); if (!a) return; const u = a.getAttribute('href'); if (done.has(u)) return; done.add(u);
    const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l); }, { passive: true });
})();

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
  const off = !!(t && t.closest && t.closest('.sbar, .mbtn, .mmenu, .hero .foot')) || over(document.querySelector('.chrome .nav')) || over(document.querySelector('.sbar'));
  document.documentElement.classList.toggle('cur-off', off); }, { passive: true });

if (window.Lenis && !reduced){
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', checkDock);
  (function raf(t){ lenis.raf(t); requestAnimationFrame(raf); })(0);
}
}

/* 12-13 Lora (phones): the horizontal strips (Selected works, Selected achievements) also follow a sideways swipe,
   not only scrolling down. A swipe to the left moves the strip forward (the page scrolls down by the matching amount), with a soft glide after release. */
(() => {
  if (!matchMedia('(max-width: 820px), (pointer: coarse)').matches) return;
  const hook = (el, ratio) => { if (!el) return; el.style.touchAction = 'pan-y';
    let x0 = 0, y0 = 0, lx = 0, lt = 0, v = 0, mode = 0, raf = 0;
    el.addEventListener('touchstart', e => { const t = e.touches[0]; x0 = lx = t.clientX; y0 = t.clientY; lt = performance.now(); v = 0; mode = 0; cancelAnimationFrame(raf); }, { passive: true });
    el.addEventListener('touchmove', e => { const t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (!mode && Math.hypot(dx, dy) > 8) mode = Math.abs(dx) > Math.abs(dy) ? 1 : 2;
      if (mode !== 1) return; const now = performance.now(), d = t.clientX - lx;
      scrollBy(0, -d * ratio()); v = -d * ratio() / Math.max(1, now - lt); lx = t.clientX; lt = now; }, { passive: true });
    el.addEventListener('touchend', () => { if (mode !== 1) return; let vel = v * 16;
      const glide = () => { if (Math.abs(vel) < .5) return; scrollBy(0, vel); vel *= .93; raf = requestAnimationFrame(glide); }; glide(); }, { passive: true }); };
  const ws = document.getElementById('works'), rail = ws && ws.querySelector('.sel-rail');
  hook(document.getElementById('selSticky'), () => { const t = rail ? Math.max(1, rail.scrollWidth - innerWidth) : 1; const span = ws.offsetHeight - innerHeight * (innerWidth <= 820 ? 2 : 1.1); return Math.max(.5, span / t); });
  const mx = document.getElementById('milestones'), tr = document.getElementById('mxTrack');
  hook(mx && mx.querySelector('.mx-pin'), () => { const t = Math.max(1, tr.scrollWidth - innerWidth); return Math.max(.5, (mx.offsetHeight - innerHeight * 1.15) / t); });
})();
