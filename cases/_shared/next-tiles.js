/* 12-13 Lora: on phones, tablets and narrow windows "Next cases" is a clean grid of tiles (2 across on a phone, 3 on a tablet),
   not the scaled live frame of the home page (that frame broke on touch screens). Desktop keeps the live frame. */
(function () {
  var mq = matchMedia('(max-width: 1024px), (pointer: coarse)');
  var LIVE = { cr: 1, lz: 1, ai: 1 };
  var CASES = { cr: ['case-critera', 'Critera'], lz: ['case-loozy', 'Loozy'], ai: ['case-lavia', 'Lavia Molt'], co: ['case-cocoon', 'Cocoon'], sy: ['case-syncops', 'SyncOps'], af: ['case-aft', 'AFT'] };
  function build() {
    var sec = document.querySelector('.nx20'); if (!sec || sec.querySelector('.nxT')) return;
    var fr = sec.querySelector('.nxF'), ifr = fr && fr.querySelector('iframe'); if (!fr) return;
    var not = ((ifr && ifr.getAttribute('src') || '').match(/not=([a-z]+)/) || [])[1];
    var g = document.createElement('div'); g.className = 'nxT';
    Object.keys(CASES).filter(function (k) { return k !== not; }).forEach(function (k) {
      var a = document.createElement('a'); a.href = '../' + CASES[k][0] + '/'; a.setAttribute('aria-label', CASES[k][1]);
      /* 12-13 (2) Lora: the cards that move on desktop (Critera, Loozy, Lavia) move here too: a short light loop, played only while on screen */
      a.innerHTML = LIVE[k] ? '<video muted loop playsinline preload="none" poster="../_next/cards/' + k + '.webp?v=2" width="297" height="466" aria-label="' + CASES[k][1] + '"><source src="../_next/cards/' + k + '.mp4?v=1" type="video/mp4"></video>'
        : '<img src="../_next/cards/' + k + '.webp?v=2" alt="' + CASES[k][1] + '" loading="lazy" decoding="async" width="297" height="466">';
      a.style.setProperty('--i', g.children.length % 3); if (!LIVE[k]) a.classList.add('st');
      g.appendChild(a); });
    var st = document.createElement('style');
    st.textContent = '.nx20 .nxT{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
      '@media (min-width:600px){.nx20 .nxT{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}}' +
      '.nx20 .nxT a{display:block;border-radius:5%/3.2%;overflow:hidden;box-shadow:0 10px 22px rgba(18,13,46,.16),0 2px 5px rgba(18,13,46,.10);transition:transform .3s cubic-bezier(.22,1,.36,1);-webkit-tap-highlight-color:transparent}' +
      '.nx20 .nxT a:active{transform:scale(.97)}.nx20 .nxT img,.nx20 .nxT video{display:block;width:100%;height:auto;aspect-ratio:297/466;object-fit:cover;background:#3a3533}' +
      /* the tiles fly up and grow into place as they come on screen, one after another, with a little bounce */
      '.nx20 .nxT a.nq{opacity:0;transform:translateY(46px) scale(.86) rotate(var(--r,-2deg))}' +
      '.nx20 .nxT a.nq.in{opacity:1;transform:none;transition:opacity .5s ease-out calc(var(--i) * 90ms),transform .8s cubic-bezier(.34,1.45,.64,1) calc(var(--i) * 90ms)}' +
      '.nx20 .nxT a.nq:nth-child(even){--r:2deg}.nx20 .nxT .gx,.nx20 .nxT .gx.gw{filter:none!important;opacity:1!important;transform:none!important;transition:none!important}' +
      /* the still cards (Cocoon, SyncOps, AFT) float and breathe slowly, each on its own beat */
      '.nx20 .nxT a.st.in{animation:nxFl 6.5s ease-in-out infinite;animation-delay:calc(1s + var(--i) * -2.1s)}' +
      '@keyframes nxFl{0%,100%{translate:0 0;scale:1}50%{translate:0 -7px;scale:1.035}}' +
      '@media (prefers-reduced-motion:reduce){.nx20 .nxT a.st.in{animation:none}}' +
      '@media (prefers-reduced-motion:reduce){.nx20 .nxT a.nq{transform:none}.nx20 .nxT a.nq.in{transition:opacity .4s}}' +
      '.nx20 .nxF{display:none!important}';
    document.head.appendChild(st);
    if (ifr) ifr.remove();   /* the frame loads the whole home page; not needed here */
    fr.parentNode.insertBefore(g, fr);
    var as = [].slice.call(g.children), vs = [].slice.call(g.querySelectorAll('video'));
    if (!('IntersectionObserver' in window)) { vs.forEach(function (v) { v.preload = 'auto'; v.play().catch(function () {}); }); return; }
    as.forEach(function (a) { a.classList.add('nq'); });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    as.forEach(function (a) { io.observe(a); });
    /* a video loads and plays only while its tile is on screen, and stops when it leaves */
    var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target;
      if (e.isIntersecting) { if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '120px 0px' });
    vs.forEach(function (v) { vo.observe(v); });
  }
  /* 12-13 Lora: "back to loramaly.art" at the top stays on screen while scrolling, on every case and every screen */
  function stick() {
    var b = document.querySelector('a.lmB:not(.bt)'); if (!b) return;
    var bg = getComputedStyle(document.body).backgroundColor; if (/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) bg = 'rgb(255,255,255)';
    var m = bg.match(/\d+(\.\d+)?/g) || [255, 255, 255];
    var st = document.createElement('style');
    st.textContent = 'a.lmB:not(.bt){position:sticky!important;top:0!important;z-index:2147483000!important;margin:0!important;' +
      'padding-top:11px!important;padding-bottom:11px!important;padding-left:calc(var(--cg,12px) + clamp(16px,calc(2*var(--vw,1vw)),26px))!important;padding-right:calc(var(--cg,12px) + 16px)!important;' +
      'background:rgba(' + m[0] + ',' + m[1] + ',' + m[2] + ',.84)!important;-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2)}';
    document.head.appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stick); else stick();
  if (!mq.matches) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
