/* loramaly.art · "Next cases" frame: the home page, showing only the work cards, alive (hover as on the site).
   ?not=<key> leaves out the case you are on. A click opens the case in the whole window. (from the Critera case's cards-mode) */
(function () {
  var ALL = ['lz', 'cr', 'co', 'wh', 'ai', 'sy', 'af'];   /* 12-15 Lora: same order as the home carousel, left to right */   /* 12-14 Lora: Wheeme is in Next cases too */
  var not = (location.search.match(/not=([a-z]+)/) || [])[1];
  var KEYS = ALL.filter(function (k) { return k !== not; }).slice(0, 6), W = 297, H = 466, GAP = 22, PX = 24, PT = 40, PB = 14;
  var n = 0;
  var css = document.createElement('style');
  css.textContent = 'html,body{background:#F6F5F8!important;overflow:hidden!important;cursor:auto!important}body>*:not(#cm){visibility:hidden!important;pointer-events:none!important}' +
    '#cm{position:fixed;left:0;top:0;width:' + (PX * 2 + KEYS.length * W + (KEYS.length - 1) * GAP) + 'px;height:' + (PT + H + PB) + 'px;z-index:2147483647;visibility:visible}' +
    '#cm,#cm *{visibility:visible}#cm .wk{position:absolute!important;top:' + PT + 'px!important;width:' + W + 'px!important;height:' + H + 'px!important;transform:none!important;translate:none!important;rotate:none!important;scale:none!important;margin:0!important;opacity:1!important;filter:none!important}' +
    '#cm .w-ttl,#cm .w-cat,#cm .w-body,#cm .wm,#cm .wm i,#cm .w-badge,#cm .w-logo,#cm .w-ph,#cm .w-wrap{opacity:1!important;visibility:visible!important}' +
    '#cm .wm i{transform:none!important}';
  document.head.appendChild(css);
  function go() {
    var cards = KEYS.map(function (k) { return document.querySelector('a.w-card.p-' + k); });
    /* on touch screens the site builds fewer cards (no Lavia there): after a short wait, show the ones it has */
    if (cards.some(function (c) { return !c; })) { if (n < 15) return false; cards = cards.filter(Boolean); if (!cards.length) return false; }
    document.getElementById('cmw') && (document.getElementById('cmw').textContent = '#cm{width:' + (PX * 2 + cards.length * W + (cards.length - 1) * GAP) + 'px!important}');
    try { parent.postMessage({ nxCards: cards.length }, '*'); } catch (e) {}
    var o = document.createElement('div'); o.id = 'cm'; document.body.appendChild(o);
    /* on desktop the site's orbit cancels the card's own click (it turns the ring instead), and here there is no ring:
       so a click on a card opens its case in the whole window */
    o.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a.w-card'); if (!a) return; e.preventDefault(); try { top.location.href = a.href; } catch (x) { location.href = a.href; } });
    /* hover as on the site: the card under the pointer gets the site's hover state */
    o.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a.w-card'); o.querySelectorAll('a.w-card.is-hov').forEach(function (x) { if (x !== a) x.classList.remove('is-hov'); }); if (a) a.classList.add('is-hov'); });
    o.addEventListener('mouseleave', function () { o.querySelectorAll('a.w-card.is-hov').forEach(function (x) { x.classList.remove('is-hov'); }); });
    cards.forEach(function (a, i) {
      var w = (a.closest('.wk') || a).cloneNode(true); o.appendChild(w); a = w.matches('a') ? w : w.querySelector('a.w-card');   /* a copy: the site's own scripts keep moving the originals */ w.style.setProperty('left', (PX + i * (W + GAP)) + 'px', 'important');   /* important: on phones the site keeps re-placing its rail cards */
      a.setAttribute('target', '_top');
      a.querySelectorAll('video').forEach(function (v) { v.muted = true; v.playsInline = true; try { v.play(); } catch (e) {} });
      a.querySelectorAll('[loading="lazy"]').forEach(function (x) { x.loading = 'eager'; });
    });
    return true;
  }
  var cw = document.createElement('style'); cw.id = 'cmw'; document.head.appendChild(cw);
  (function t() { if (go() || ++n > 100) return; setTimeout(t, 100); })();
})();
