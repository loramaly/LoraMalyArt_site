/* loramaly.art · Recommendations: cards, EN / עברית switch, full text, letter lightbox. Texts live in data.js. */
(function () {
  var R = window.RECS || [], $ = function (s, r) { return (r || document).querySelector(s); };
  var T = {
    en: {
      eyebrow: '', h1a: 'kind', h1b: 'words',
      lead: 'Signed letters and LinkedIn recommendations from people I worked with.',
      fPeople: 'clients', fLetters: 'letters', fLinkedin: 'LinkedIn',
      all: 'All', letter: 'Signed letters', linkedin: 'LinkedIn', note: 'Client notes',
      chipLetter: 'Signed letter', chipLinkedin: 'LinkedIn', chipNote: 'Client note',
      readFull: 'Read the full recommendation', seeLetter: 'See the letter', seeLi: 'See the LinkedIn recommendation', onFb: 'She also recommended me on Facebook', fbAlt: 'Facebook recommendation by', onLinkedin: 'Open on LinkedIn', chipFb: 'Facebook note', seeFb: 'See the Facebook recommendation', fbRec: 'recommends', fbPage: 'Larisa Maly - Design Area', fbFrom: 'Facebook recommendation',
      fromHe: 'Translated from the Hebrew letter.', showHe: 'Show the original Hebrew', showEn: 'Show the English translation',
      orig: 'Original, from my old studio site.', theLetter: 'The original letter', zoom: 'Click to enlarge', unzoom: 'Click to make smaller',
      shotAlt: 'LinkedIn screenshot of the recommendation by', shotCap: 'As it appears on LinkedIn', pileLabel: 'The original letters and LinkedIn recommendations', dragHint: 'Drag the letters',
      letterOf: function (r) { return r.name.en + ' · ' + r.role.en.replace(/\n/g, ', '); }
    },
    he: {
      eyebrow: '', h1a: 'המלצות', h1b: 'ומכתבי תודה',
      lead: 'מכתבים והמלצות מלינקדאין מאנשים שעבדתי איתם.',
      fPeople: 'לקוחות', fLetters: 'מכתבים', fLinkedin: 'לינקדאין',
      all: 'הכול', letter: 'מכתבים', linkedin: 'לינקדאין', note: 'ציטוטים מלקוחות',
      chipLetter: 'מכתב', chipLinkedin: 'לינקדאין', chipNote: 'ציטוט מלקוח',
      readFull: 'להמלצה המלאה', seeLetter: 'למכתב המקורי', seeLi: 'להמלצה בלינקדאין', onFb: 'היא המליצה עליי גם בפייסבוק', fbAlt: 'המלצה בפייסבוק של', onLinkedin: 'לפתוח בלינקדאין', chipFb: 'מפייסבוק', seeFb: 'להמלצה בפייסבוק', fbRec: 'ממליץ על', fbPage: 'Larisa Maly - Design Area', fbFrom: 'המלצה בפייסבוק',
      fromHe: '', showHe: '', showEn: '',
      orig: 'תורגם מאנגלית.', theLetter: 'המכתב המקורי', zoom: 'לחיצה להגדלה', unzoom: 'לחיצה להקטנה',
      shotAlt: 'צילום מסך מלינקדאין של ההמלצה של', shotCap: 'כפי שזה מופיע בלינקדאין', pileLabel: 'המכתבים המקוריים וההמלצות מלינקדאין', dragHint: 'אפשר לגרור את המכתבים',
      letterOf: function (r) { return r.name.he + ' · ' + r.role.he.replace(/\n/g, ', '); }
    }
  };
  var IC = {
    li: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    le: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 15.5h7M9 19c1.2-1.4 2-1.4 3 0s1.8 1.4 3 0"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07"/></svg>',
    fbrec: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 9.9 5.6l4.5.5-3.4 3 1 4.4L8 11.2l-4 2.3 1-4.4-3.4-3 4.5-.5z"/></svg>',
    no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    ar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>'
  };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var L = (location.search.match(/lang=(he|en)/) || [])[1] || (function () { try { return localStorage.getItem('lm-rec-lang'); } catch (e) { return null; } })() || 'en';
  var F = 'all';
  var LETTERS = R.filter(function (r) { return r.letter; });

  function logo(r) {
    if (r.logo) return '<span class="rc-logo" role="img" aria-label="' + esc(r.role.en.split('\n').pop()) + '" style="--lg:url(../assets/img/' + r.logo.f + ');--h:' + r.logo.h + 'px;--r:' + r.logo.r + '"></span>';
    if (r.word) return '<span class="rc-word" aria-hidden="true">' + esc(r.word) + '</span>';
    return '<span class="rc-mono" aria-hidden="true">' + esc(r.mono || '') + '</span>';
  }
  function chip(r, t) {
    if (r.src === 'linkedin') return '<span class="chip li">' + IC.li + t.chipLinkedin + '</span>';
    if (r.src === 'letter') return '';
    if (r.via === 'fb') return '<span class="chip fb">' + IC.fb + t.chipFb + '</span>';
    return '<span class="chip no">' + IC.no + t.chipNote + '</span>';
  }
  function card(r, tone) {
    var t = T[L], q = r.q[L], a = '<div class="rc ' + (tone || r.tone || 'white') + '" data-id="' + r.id + '" data-src="' + r.src + '">' +
      '<div class="rc-top">' + logo(r) + chip(r, t) + '</div>' +
      '<q><span class="q1">' + esc(q[0]) + '</span><span class="q2">' + esc(q.slice(1).join(' ')) + '</span></q>' +
      (r.stat ? '<span class="stat">' + esc(r.stat[L]) + '</span>' : '') +
      '<div class="who' + (r.avatar ? ' av' : '') + '">' + (r.avatar ? '<img src="' + r.avatar + '" alt="" width="44" height="44">' : '') + '<div><b>' + esc(r.name[L]) + '</b><span>' + esc(r.role[L]) + '</span></div></div>' +
      '<div class="acts">';
    if (r.letter) a += '<button class="a-letter" type="button" data-full="' + r.id + '"><img src="letters/' + r.letter + '-s.webp" alt="" loading="lazy" width="38" height="54"><span>' + t.seeLetter + '</span></button>';
    else if (r.via === 'fb') a += '<button class="a-letter fbl" type="button" data-full="' + r.id + '"><span class="fbi">' + IC.fb + '</span><span>' + t.seeFb + '</span></button>';
    else if (r.shot) a += '<button class="a-letter li" type="button" data-full="' + r.id + '"><img src="linkedin/' + r.shot + '.webp" alt="" loading="lazy" width="54" height="38"><span>' + t.seeLi + '</span></button>';
    else if (r.full) a += '<button class="a-full" type="button" data-full="' + r.id + '"><span>' + t.readFull + '</span>' + IC.ar + '</button>';
    return a + '</div></div>';
  }

  /* shortest-column masonry: reading order stays left to right */
  function layout() {
    var b = $('#board'), w = b.clientWidth || innerWidth, n = w > 1080 ? 3 : w > 640 ? 2 : 1;
    var list = R.filter(function (r) { return F === 'all' || r.src === F; });
    b.innerHTML = ''; var cols = [];
    for (var i = 0; i < n; i++) { var c = document.createElement('div'); c.className = 'col'; b.appendChild(c); cols.push(c); }
    /* tones: never the same colour as the card above or the last card in the next column */
    var TN = ['mint', 'lilac', 'warm', 'sky', 'rose', 'white'], k = 0;
    list.forEach(function (r) {
      var ci = 0;
      cols.forEach(function (x, j) { if (x.offsetHeight < cols[ci].offsetHeight) ci = j; });
      var near = [ci - 1, ci, ci + 1].map(function (j) { var l = cols[j] && cols[j].lastElementChild; return l && l.getAttribute('data-tone'); });
      var tone = TN[k % TN.length];
      for (var z = 0; z < TN.length && near.indexOf(tone) > -1; z++) tone = TN[(k + z + 1) % TN.length];
      k++;
      cols[ci].insertAdjacentHTML('beforeend', card(r, tone).replace('<div class="rc ', '<div data-tone="' + tone + '" class="rc '));
    });
    reveal();
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' }) : null;
  function reveal() {
    document.querySelectorAll('.rc').forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  function filters() {
    var t = T[L], cnt = function (s) { return R.filter(function (r) { return s === 'all' || r.src === s; }).length; };
    $('#filters').innerHTML = ['all', 'letter', 'linkedin', 'note'].map(function (k) {
      return '<button type="button" data-f="' + k + '" aria-pressed="' + (F === k) + '">' + t[k] + '<i>(' + cnt(k) + ')</i></button>';
    }).join('');
  }
  /* the hero: letters and LinkedIn squares drop in, settle in a neat heap, can be dragged and thrown (Lora 12-08, sketch 1) */
  var HEAVY = ['ronen', 'stas', 'niloosoft'], SIM = null;
  function pile() {
    var p = $('#pile'), items = R.filter(function (r) { return r.letter || r.src === 'linkedin'; });
    /* the big companies land last, so they sit at the front, on top */
    items.sort(function (a, b) { return (HEAVY.indexOf(a.id) > -1) - (HEAVY.indexOf(b.id) > -1); });
    p.setAttribute('aria-label', T[L].pileLabel);
    p.innerHTML = items.map(function (r) {
      var heavy = HEAVY.indexOf(r.id) > -1, lab = ' aria-label="' + esc(r.name[L]) + '"';
      if (r.letter) return '<button type="button" class="pl' + (heavy ? ' hv' : '') + '" data-full="' + r.id + '"' + lab + '><img src="letters/' + r.letter + '-s.webp" alt="" draggable="false"></button>';
      return '<button type="button" class="pl sq' + (heavy ? ' hv' : '') + '" data-full="' + r.id + '"' + lab + '>' + logo(r) + '<span class="lib">' + IC.li + '</span></button>';
    }).join('');
    if (SIM) SIM.stop();
    SIM = gravity(p);
  }
  function gravity(st) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, B = [], W, H, run = true, raf = 0;
    var els = [].slice.call(st.children);
    function floorY() {
      var f = $('#facts'), sr = st.getBoundingClientRect(), fr = f.getBoundingClientRect();
      /* side by side: land no lower than the clients line; stacked (mobile): the pile's own bottom */
      return innerWidth > 1000 ? Math.min(fr.bottom - sr.top, sr.height) : sr.height;
    }
    function size() { W = st.clientWidth; H = floorY(); }
    function init() {
      size();
      var n = els.length;
      els.forEach(function (el, i) {
        var w = el.offsetWidth, h = el.offsetHeight, hv = el.classList.contains('hv');
        /* slots spread across the width, the heavy ones in the middle */
        var slot = hv ? .5 + (HEAVY.length > 1 ? (i - (n - HEAVY.length) - 1) * .16 : 0) : (i + .5) / (n - HEAVY.length);
        B.push({ el: el, w: w, h: h, r: Math.min(w, h) * .5, tx: W * (.12 + slot * .76), x: W * (.12 + slot * .76) + (Math.random() - .5) * 60,
          y: -h - i * 90 - (hv ? 260 : 0), vx: 0, vy: 0, a: (Math.random() - .5) * 30, va: 0, rest: (i % 2 ? 1 : -1) * (2 + Math.random() * 6),
          s: 1, hov: false, drag: false, z: hv ? (el.classList.contains('sq') ? 50 : 30) + i : 10 + i });
        el.style.zIndex = B[i].z;
      });
      if (reduce) { for (var k = 0; k < 900; k++) sim(1 / 120); paint(); return; }
      var last = performance.now();
      (function loop(t) { if (!run) return; var dt = Math.min((t - last) / 1000, 1 / 30); last = t; sim(dt); paint(); raf = requestAnimationFrame(loop); })(last);
    }
    function sim(dt) {
      var sub = 4, h = dt / sub;
      for (var s = 0; s < sub; s++) {
        B.forEach(function (b) {
          if (b.drag) return;
          b.vy += 2400 * h;
          b.vx += (b.tx - b.x) * 3 * h;
          b.vx *= Math.pow(.25, h); b.vy *= Math.pow(.9, h);
          b.x += b.vx * h; b.y += b.vy * h;
          var fl = H - b.h * .5;
          if (b.y > fl) { b.y = fl; if (b.vy > 0) b.vy *= -.18; b.vx *= .9; }
          if (b.x < b.w * .5) { b.x = b.w * .5; b.vx = Math.abs(b.vx) * .4; }
          if (b.x > W - b.w * .5) { b.x = W - b.w * .5; b.vx = -Math.abs(b.vx) * .4; }
          b.va += ((b.rest - b.a) * 22 - b.va * 8 + b.vx * .15) * h;
          b.a += b.va * h;
        });
        for (var i = 0; i < B.length; i++) for (var j = i + 1; j < B.length; j++) {
          var p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01, m = (p.r + q.r) * .62;
          if (d < m) {
            var o = (m - d) / d, pw = p.drag ? 0 : q.drag ? 1 : .5, qw = q.drag ? 0 : p.drag ? 1 : .5;
            p.x -= dx * o * pw; p.y -= dy * o * pw; q.x += dx * o * qw; q.y += dy * o * qw;
            var rv = (q.vx - p.vx) * dx / d + (q.vy - p.vy) * dy / d;
            if (rv < 0) { var im = rv * .6; if (!p.drag) { p.vx += im * dx / d * pw * 2; p.vy += im * dy / d * pw * 2; } if (!q.drag) { q.vx -= im * dx / d * qw * 2; q.vy -= im * dy / d * qw * 2; } }
          }
        }
      }
      B.forEach(function (b) { b.s += ((b.hov || b.drag ? 1.08 : 1) - b.s) * Math.min(1, dt * 14); });
    }
    function paint() {
      B.forEach(function (b) {
        var lift = (b.s - 1) * 120;
        b.el.style.transform = 'translate(' + (b.x - b.w / 2) + 'px,' + (b.y - b.h / 2 - lift) + 'px) rotate(' + (b.hov ? b.a * .4 : b.a) + 'deg) scale(' + b.s + ')';
      });
    }
    /* drag & throw; a short click still opens the recommendation */
    var cur = null, moved = 0, hist = [];
    st.onpointerdown = function (e) {
      var el = e.target.closest('.pl'); if (!el) return;
      cur = B.find(function (b) { return b.el === el; }); cur.drag = true; moved = 0; hist = [];
      var r = st.getBoundingClientRect(); cur.ox = e.clientX - r.left - cur.x; cur.oy = e.clientY - r.top - cur.y;
      el.classList.add('drag'); el.style.zIndex = 60; el.setPointerCapture(e.pointerId);
    };
    st.onpointermove = function (e) {
      if (!cur) return; var r = st.getBoundingClientRect(), nx = e.clientX - r.left - cur.ox, ny = e.clientY - r.top - cur.oy;
      moved += Math.abs(nx - cur.x) + Math.abs(ny - cur.y); cur.x = nx; cur.y = ny; cur.a *= .85;
      hist.push([performance.now(), nx, ny]); if (hist.length > 6) hist.shift();
      if (reduce) paint();
    };
    st.onpointerup = st.onpointercancel = function () {
      if (!cur) return; var b = cur; cur = null; b.drag = false; b.el.classList.remove('drag');
      setTimeout(function () { b.el.style.zIndex = b.z; }, 700);
      st.dataset.moved = moved > 6 ? '1' : '';
      if (moved > 6 && hist.length > 1) { var a = hist[0], z = hist[hist.length - 1], t = (z[0] - a[0]) / 1000 || .016; b.vx = (z[1] - a[1]) / t; b.vy = (z[2] - a[2]) / t; b.va = b.vx * .05; }
      if (reduce) { for (var k = 0; k < 600; k++) sim(1 / 120); paint(); }
    };
    st.addEventListener('click', function (e) { if (st.dataset.moved) { e.stopPropagation(); e.preventDefault(); st.dataset.moved = ''; } }, true);
    st.onpointerover = function (e) { var el = e.target.closest('.pl'); B.forEach(function (b) { b.hov = b.el === el; }); };
    st.onpointerleave = function () { B.forEach(function (b) { b.hov = false; }); };
    addEventListener('resize', size);
    if (document.readyState === 'complete') init(); else addEventListener('load', init);
    return { stop: function () { run = false; cancelAnimationFrame(raf); removeEventListener('resize', size); } };
  }
  function text() {
    var t = T[L];
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t[el.getAttribute('data-t')]; });
    var nl = R.filter(function (r) { return r.src === 'letter'; }).length, nli = R.filter(function (r) { return r.src === 'linkedin'; }).length;
    $('#facts').innerHTML = '<li><b>' + R.length + '</b>' + t.fPeople + '</li><li><b>' + nl + '</b>' + t.fLetters + '</li><li><b>' + nli + '</b>' + t.fLinkedin + '</li>';
    document.title = (L === 'he' ? 'המלצות ומכתבי תודה' : 'Recommendations & thank-you letters') + ' · Lora Maly';
  }
  function setLang(l) {
    L = l; try { localStorage.setItem('lm-rec-lang', l); } catch (e) {}
    var h = document.documentElement; h.lang = l; h.dir = l === 'he' ? 'rtl' : 'ltr';
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-l') === l); });
    text(); filters(); pile(); layout();
  }

  /* full recommendation */
  var fullD = $('#full'), lbD = $('#lb'), cur = null, showOrig = false;
  function openFull(id, orig) {
    var r = R.filter(function (x) { return x.id === id; })[0]; if (!r) return; cur = r; showOrig = !!orig;
    var t = T[L], tl = (r.src === 'letter' && L === 'en' && showOrig) ? 'he' : L;
    var body = r.full ? r.full[tl] : r.q[tl], h = '<div class="fh">' + logo(r) + (r.src === 'note' ? chip(r, t) : '') + '</div>' +
      '<div class="who' + (r.avatar ? ' av' : '') + '" style="border:0;margin-top:18px;padding:0">' + (r.avatar ? '<img src="' + r.avatar + '" alt="" width="44" height="44">' : '') + '<div><b id="fullName">' + esc(r.name[L]) + '</b><span>' + esc(r.role[L]) + '</span></div></div>';
    var txt = '<div class="ftext"' + (tl === 'he' ? ' dir="rtl" lang="he"' : '') + '>' + (r.full ? body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') : '<p>' + esc(body.join(' ')) + '</p>') + '</div>' +
      (r.note ? '<p class="fnote">' + esc(r.note[L]) + '</p>' : '') + (r.sign ? '<p class="fsign">' + esc(r.sign[L]) + '</p>' : '') +
      (r.src !== 'letter' && L === 'he' ? '<div class="fmeta"><span class="tr-note">' + t.orig + '</span></div>' : '') +
      (r.fb ? '<figure class="fbshot"><figcaption>' + t.onFb + '</figcaption><img src="facebook/' + r.fb + '.webp" alt="' + esc(t.fbAlt + ' ' + r.name.en) + '" loading="lazy"></figure>' : '');
    if (r.letter) h += '<div class="fletgrid"><div>' + txt + '</div><button type="button" class="fzoom fl" data-zoom aria-label="' + esc(t.letterOf(r)) + '"><img src="letters/' + r.letter + '.webp" alt="' + esc(t.letterOf(r)) + '"></button></div>';
    else {
      if (r.shot) h += '<figure class="fmedia wide"><figcaption>' + (r.linkedin ? '<a href="' + r.linkedin + '" target="_blank" rel="noopener">' + IC.li + '<span>' + t.onLinkedin + '</span></a>' : IC.li) + '</figcaption><img src="linkedin/' + r.shot + '.webp" alt="' + esc(t.shotAlt + ' ' + r.name.en) + '"></figure>';
      if (r.via === 'fb') h += fbPost(r, t, tl, body) + (r.note ? '<p class="fnote">' + esc(r.note[L]) + '</p>' : '') + (L === 'he' ? '<div class="fmeta"><span class="tr-note">' + t.orig + '</span></div>' : '');
      else h += txt;
    }
    fullD.classList.remove('zoomed');
    $('#fullBody').innerHTML = h;
    if (!fullD.open) fullD.showModal();
  }

  /* a Facebook recommendation, drawn the way Facebook shows it (no date: the original post is gone) */
  function fbPost(r, t, tl, body) {
    return '<article class="fbpost"' + (tl === 'he' ? ' dir="rtl" lang="he"' : ' dir="ltr"') + '>' +
      '<header><img src="' + r.avatar + '" alt="" width="40" height="40"><div><p><b>' + esc(r.name[L]) + '</b> <span class="rec">' + IC.fbrec + t.fbRec + '</span> <b>' + t.fbPage + '</b></p>' +
      '<small>' + IC.fb + t.fbFrom + '</small></div></header>' +
      '<div class="fbtx">' + (r.full ? body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') : '<p>' + esc(body.join(' ')) + '</p>') + '</div></article>';
  }

  /* letter lightbox */
  var li = 0;
  function openLetter(id) {
    li = Math.max(0, LETTERS.findIndex(function (r) { return r.id === id; })); showLetter(); if (!lbD.open) lbD.showModal();
  }
  function showLetter() {
    var r = LETTERS[li], im = $('#lbImg'); im.src = 'letters/' + r.letter + '.webp'; im.alt = T[L].letterOf(r);
    $('#lbCap').textContent = T[L].letterOf(r) + '  ·  ' + (li + 1) + ' / ' + LETTERS.length;
    im.style.animation = 'none'; im.offsetWidth; im.style.animation = '';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-l]'); if (b) return setLang(b.getAttribute('data-l'));
    b = e.target.closest('[data-f]'); if (b) { F = b.getAttribute('data-f'); filters(); layout(); return; }
    b = e.target.closest('[data-full]'); if (b) return openFull(b.getAttribute('data-full'));
    b = e.target.closest('[data-zoom]'); if (b) { fullD.classList.toggle('zoomed'); return; }
    b = e.target.closest('[data-orig]'); if (b) return openFull(cur.id, !showOrig);
    b = e.target.closest('[data-d]'); if (b) { li = (li + +b.getAttribute('data-d') + LETTERS.length) % LETTERS.length; return showLetter(); }
    if (e.target.closest('[data-close]') || e.target === fullD || e.target === lbD) { (e.target.closest('dialog') || e.target).close(); }
  });
  document.addEventListener('keydown', function (e) {
    if (!lbD.open) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { li = (li + (e.key === 'ArrowRight' ? 1 : -1) + LETTERS.length) % LETTERS.length; showLetter(); }
  });
  var rw = innerWidth; addEventListener('resize', function () { if (Math.abs(innerWidth - rw) > 40) { rw = innerWidth; layout(); } });

  setLang(L);
})();
