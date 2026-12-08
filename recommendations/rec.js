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
      readFull: 'Read the full recommendation', seeLetter: 'See the letter', seeLi: 'See the LinkedIn recommendation', onFb: 'She also recommended me on Facebook', fbAlt: 'Facebook recommendation by', onLinkedin: 'Open on LinkedIn', chipFb: 'Facebook note',
      fromHe: 'Translated from the Hebrew letter.', showHe: 'Show the original Hebrew', showEn: 'Show the English translation',
      orig: 'Original, from my old studio site.', theLetter: 'The original letter', zoom: 'Click to enlarge', unzoom: 'Click to make smaller',
      shotAlt: 'LinkedIn screenshot of the recommendation by', shotCap: 'As it appears on LinkedIn', pileLabel: 'The original letters, click to read',
      letterOf: function (r) { return r.name.en + ' · ' + r.role.en.replace(/\n/g, ', '); }
    },
    he: {
      eyebrow: '', h1a: 'המלצות', h1b: 'ומכתבי תודה',
      lead: 'מכתבים והמלצות מלינקדאין מאנשים שעבדתי איתם.',
      fPeople: 'לקוחות', fLetters: 'מכתבים', fLinkedin: 'לינקדאין',
      all: 'הכול', letter: 'מכתבים', linkedin: 'לינקדאין', note: 'ציטוטים מלקוחות',
      chipLetter: 'מכתב', chipLinkedin: 'לינקדאין', chipNote: 'ציטוט מלקוח',
      readFull: 'להמלצה המלאה', seeLetter: 'למכתב המקורי', seeLi: 'להמלצה בלינקדאין', onFb: 'היא המליצה עליי גם בפייסבוק', fbAlt: 'המלצה בפייסבוק של', onLinkedin: 'לפתוח בלינקדאין', chipFb: 'מפייסבוק',
      fromHe: '', showHe: '', showEn: '',
      orig: 'תורגם מאנגלית.', theLetter: 'המכתב המקורי', zoom: 'לחיצה להגדלה', unzoom: 'לחיצה להקטנה',
      shotAlt: 'צילום מסך מלינקדאין של ההמלצה של', shotCap: 'כפי שזה מופיע בלינקדאין', pileLabel: 'המכתבים המקוריים',
      letterOf: function (r) { return r.name.he + ' · ' + r.role.he.replace(/\n/g, ', '); }
    }
  };
  var IC = {
    li: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    le: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 15.5h7M9 19c1.2-1.4 2-1.4 3 0s1.8 1.4 3 0"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07"/></svg>',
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
  function pile() {
    var p = $('#pile'), n = LETTERS.length;
    p.setAttribute('aria-label', T[L].pileLabel);
    p.innerHTML = LETTERS.map(function (r, i) {
      var k = i - (n - 1) / 2, u = k / ((n - 1) / 2 || 1), x = u * 120, y = u * u * 20 - 8, a = u * 18 + (i % 2 ? 1.5 : -1.5);
      return '<button type="button" data-full="' + r.id + '" style="--x:' + x + '%;--y:' + y + '%;--a:' + a + 'deg;z-index:' + (10 - Math.round(Math.abs(k))) + '" aria-label="' + esc(T[L].letterOf(r)) + '"><img src="letters/' + r.letter + '-s.webp" alt="" width="280" height="396"></button>';
    }).join('');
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
      h += txt;
    }
    fullD.classList.remove('zoomed');
    $('#fullBody').innerHTML = h;
    if (!fullD.open) fullD.showModal();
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
