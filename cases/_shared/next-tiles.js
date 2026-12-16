/* 12-13 Lora: on phones, tablets and narrow windows "Next cases" is a clean grid of tiles (2 across on a phone, 3 on a tablet),
   not the scaled live frame of the home page (that frame broke on touch screens). 12-16: desktop too, one row of six. */
(function () {
  /* 12-15 Lora: Next cases is always in English, as everywhere, also on the Hebrew Critera page (left to right, so the words do not run backwards) */
  function ltr() { document.querySelectorAll('.nx20').forEach(function (s) { s.setAttribute('dir', 'ltr'); s.setAttribute('lang', 'en'); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ltr); else ltr();
  var CASES = { lz: ['case-loozy', 'Loozy'], cr: ['case-critera', 'Critera'], co: ['case-cocoon', 'Cocoon'], wh: ['case-wheeme', 'Wheeme'], ai: ['case-lavia', 'Lavia Molt'], sy: ['case-syncops', 'SyncOps'], af: ['case-aft', 'AFT'] };   /* 12-16 Lora: Loozy, Critera, Cocoon, Wheeme, Lavia, SyncOps, AFT */
  /* 12-13 evening Lora: the tiles are the real cards, drawn in code like on the home page (real logos in SVG, the real photos and videos,
     the live Loozy), not pictures of them. cards-m.json holds each card as the home page draws it, Loozy with his real logo. */
  function build() {
    var sec = document.querySelector('.nx20'); if (!sec || sec.querySelector('.nxT')) return;
    var fr = sec.querySelector('.nxF'), ifr = fr && fr.querySelector('iframe'); if (!fr) return;
    var not = ((ifr && ifr.getAttribute('src') || '').match(/not=([a-z]+)/) || [])[1];
    var st = document.createElement('style');
    st.textContent = '@font-face{font-family:"M PLUS U";font-weight:100 900;font-display:swap;src:url(/cases/case-loozy/fonts/m-plus-u-latin.woff2) format("woff2")}' +
      '.nx20 .nxT{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 16px;padding-top:34px}' +
      '@media (min-width:600px){.nx20 .nxT{grid-template-columns:repeat(3,minmax(0,1fr));gap:48px 20px}}' +
      '.nx20 .nxT a.nxC{display:block;position:relative;aspect-ratio:297/466;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:scale .3s cubic-bezier(.22,1,.36,1)}' +
      '.nx20 .nxT a.nxC:active{scale:.97}' +
      '.nx20 .nxT .nxK{position:absolute;left:0;top:0;width:297px;height:466px;transform-origin:0 0;transform:scale(var(--s,.5))}' +
      '.nx20 .nxT .nxK *{font-style:normal}' +
      '.nx20 .nxT .nxK [data-c="w-badge"]{top:-40px!important}' +
      '.nx20 .nxT .nxK>div{border-radius:22px;box-shadow:0 12px 26px rgba(18,13,46,.18),0 2px 6px rgba(18,13,46,.10)}' +
      '.nx20 .nxT .lzwm{font:500 22.5px/1 "M PLUS U",sans-serif;letter-spacing:-.03em;color:#fff}.nx20 .nxT .lzwm b{font-weight:500;color:#b8acff}' +
      /* the card itself stays where it is; it only arrives once, rising into place */
      '.nx20 .nxT a.nq{opacity:0;translate:0 34px}' +
      '.nx20 .nxT a.nq.in{opacity:1;translate:0 0;transition:opacity .5s ease-out calc(var(--i) * 90ms),translate .7s cubic-bezier(.22,1,.36,1) calc(var(--i) * 90ms)}' +
      /* the aqua badge sits above the card and pops up out of it; 12-16 Lora: 20% lower and 7% to the right (22px, 6px) */
      '.nx20 .nxT a.nq [data-c="w-badge"]{opacity:0;scale:.55;translate:6px 18px;transform-origin:50% 100%}' +
      '.nx20 .nxT a.nq.in [data-c="w-badge"]{opacity:1;scale:1;translate:6px -10px;transition:opacity .3s ease-out calc(var(--i) * 90ms + .45s),scale .7s cubic-bezier(.34,1.7,.64,1) calc(var(--i) * 90ms + .45s),translate .7s cubic-bezier(.34,1.7,.64,1) calc(var(--i) * 90ms + .45s)}' +
      /* only the picture inside moves: Cocoon\'s phone floats, the SyncOps screen breathes, the AFT screen drifts */
      '.nx20 .nxT a.in [data-c="w-card p-co"] [data-c="w-pic"]{animation:nxCo 6s ease-in-out infinite}' +
      '.nx20 .nxT a.in [data-c="w-card p-sy"] [data-c="w-pop"]{animation:nxSy 5.5s ease-in-out infinite}' +
      '.nx20 .nxT a.in [data-c="w-card p-af"] [data-c="w-pop"]{animation:nxAf 6.5s ease-in-out infinite}' +
      '@keyframes nxCo{0%,100%{translate:0 0;scale:1.04}50%{translate:0 -9px;scale:1.08}}' +
      '@keyframes nxSy{0%,100%{scale:1}50%{scale:1.1}}' +
      '@keyframes nxAf{0%,100%{translate:0 0;scale:1}50%{translate:6px -8px;scale:1.07}}' +
      '@media (prefers-reduced-motion:reduce){.nx20 .nxT a.nq,.nx20 .nxT a.nq{translate:none}.nx20 .nxT a.nq [data-c="w-badge"]{translate:6px 0;scale:none}.nx20 .nxT a.in [data-c^="w-card"] *{animation:none!important}}' +
      '.nx20 .nxT .gx,.nx20 .nxT .gx.gw{filter:none!important;opacity:1!important;translate:none!important;scale:none!important;transition:none!important}' +
      /* 12-16 Lora: on a desktop too the tiles are the real cards in one row; the old live frame of the whole home page let its leftovers show through */
      '@media (min-width:1025px) and (pointer:fine){.nx20 .nxT{grid-template-columns:repeat(6,minmax(0,1fr));gap:22px;padding-top:40px}}' +
      '.nx20 .nxT [data-c^="w-card"],.nx20 .nxT [data-c="w-pic"],.nx20 .nxT [data-c="w-pic w-vid"],.nx20 .nxT [data-c="w-pop"]{transition:background-color .35s ease,scale .6s cubic-bezier(.22,1,.36,1)}' +
      '@media (hover:hover) and (pointer:fine){.nx20 .nxT a.nxC:hover [data-c^="w-card"]{background-color:#413c3a!important}' +
      '.nx20 .nxT a.nxC:hover [data-c="w-pic"],.nx20 .nxT a.nxC:hover [data-c="w-pic w-vid"]{scale:1.08}.nx20 .nxT a.nxC:hover [data-c="w-pop"]{scale:1.1}}' +
      'html[lang=he] .nx20 h2{font-family:"LM Syncopate",Syncopate,sans-serif!important;letter-spacing:.01em!important;text-transform:none!important}' +
      '.nx20 .nxT [data-c="w-logo co"] img{scale:1.1;transform-origin:0 50%!important}' +   /* 12-16 Lora: Cocoon logo 10% bigger, loozy.ai text 10% smaller */
      '.nx20 .nxT iframe,.nx20 .nxT img,.nx20 .nxT video{max-width:none!important;max-height:none!important}' +
      '.nx20 .nxF{display:none!important}';
    document.head.appendChild(st);
    if (!document.querySelector('link[href*="css/fonts.css"]')) { var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = '/css/fonts.css?v=20261208h'; document.head.appendChild(fl); }
    if (ifr) ifr.remove();   /* the frame loads the whole home page; not needed here */
    var g = document.createElement('div'); g.className = 'nxT'; fr.parentNode.insertBefore(g, fr);
    fetch('../_next/cards-m.json?v=4').then(function (r) { return r.json(); }).then(function (C) {
      Object.keys(CASES).filter(function (k) { return k !== not && C[k]; }).forEach(function (k) {
        var a = document.createElement('a'); a.className = 'nxC'; a.href = '../' + CASES[k][0] + '/'; a.setAttribute('aria-label', CASES[k][1]);
        a.style.setProperty('--i', g.children.length % 3);
        a.innerHTML = '<div class="nxK">' + C[k].replace(/^<a /, '<div ').replace(/<\/a>$/, '</div>') + '</div>';
        g.appendChild(a); });
      /* 12-16: a case page's own CSS (the Hebrew page's fonts on h2/h3, Critera's iframe width that cut the live Loozy in half) must not reshape the cards: they keep the sizes and fonts they have on the home page */
      g.querySelectorAll('[style]').forEach(function (el) { ['font-family', 'letter-spacing', 'text-transform', 'width', 'height'].forEach(function (p) { var v = el.style.getPropertyValue(p); if (v) el.style.setProperty(p, v, 'important'); }); });
      var as = [].slice.call(g.children), vs = [].slice.call(g.querySelectorAll('video'));
      vs.forEach(function (v) { v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; v.removeAttribute('autoplay'); });
      var fit = function () { as.forEach(function (a) { a.style.setProperty('--s', (a.clientWidth / 297).toFixed(4)); }); };
      fit(); addEventListener('resize', fit);
      if (!('IntersectionObserver' in window)) { as.forEach(function (a) { a.classList.add('in'); }); vs.forEach(function (v) { v.play().catch(function () {}); }); return; }
      as.forEach(function (a) { a.classList.add('nq'); });
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      as.forEach(function (a) { io.observe(a); });
      /* a video loads and plays only while its card is on screen */
      var vo = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target;
        if (e.isIntersecting) { if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } var p = v.play(); if (p) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '120px 0px' });
      vs.forEach(function (v) { vo.observe(v); });
    });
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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
