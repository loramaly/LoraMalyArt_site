/* 12-13 Lora: on phones nothing opens as a popup. A tap on a picture or video that used to open big ([data-lb], [data-grow])
   makes it grow inside the page, full width, with everything else pushed down under it; a second tap makes it small again. */
(function () {
  var mq = matchMedia('(max-width: 820px)');
  var st = document.createElement('style');
  st.textContent = '@media (max-width:820px){' +
    '.gw-par{flex-wrap:wrap!important;grid-auto-flow:row dense!important}' +
    '.gw-on{grid-column:1/-1!important;flex:0 0 100%!important;width:100%!important;max-width:100%!important;max-height:none!important;transition:none}' +
    '.gw-on img,.gw-on video{max-height:none!important}' +
    '[data-lb],[data-grow]{cursor:zoom-in}.gw-on,.gw-on [data-lb],.gw-on[data-lb],.gw-on [data-grow],.gw-on[data-grow]{cursor:zoom-out}' +
    '#lb{display:none!important}}';
  document.head.appendChild(st);
  function cellOf(el) {
    for (var a = el; a && a.parentElement && a !== document.body; a = a.parentElement) {
      var d = getComputedStyle(a.parentElement).display;
      if ((d.indexOf('grid') > -1 || d.indexOf('flex') > -1) && a.parentElement.children.length > 1) return a;
    }
    return null;
  }
  document.addEventListener('click', function (e) {
    if (!mq.matches) return;
    var t = e.target.closest && e.target.closest('[data-lb],[data-grow]'); if (!t) return;
    if (e.target.closest('.vc,button')) return;   /* video play / sound buttons keep working */
    e.preventDefault(); e.stopImmediatePropagation();
    var c = t.hasAttribute('data-grow') && t.getAttribute('data-grow') === 'self' ? t : cellOf(t); if (!c) return;
    var p = c.parentElement, was = c.classList.contains('gw-on');
    [].forEach.call(p.querySelectorAll(':scope > .gw-on'), function (x) { x.classList.remove('gw-on'); });
    p.classList.add('gw-par');
    var go = function () { if (!was) c.classList.add('gw-on'); };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(go); else go();
    setTimeout(function () { var r = c.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) scrollBy({ top: r.top - 70, behavior: 'smooth' }); }, 60);
  }, true);
})();
