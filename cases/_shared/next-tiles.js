/* 12-13 Lora: on phones, tablets and narrow windows "Next cases" is a clean grid of tiles (2 across on a phone, 3 on a tablet),
   not the scaled live frame of the home page (that frame broke on touch screens). Desktop keeps the live frame. */
(function () {
  var mq = matchMedia('(max-width: 1024px), (pointer: coarse)');
  var CASES = { cr: ['case-critera', 'Critera'], lz: ['case-loozy', 'Loozy'], ai: ['case-lavia', 'Lavia Molt'], co: ['case-cocoon', 'Cocoon'], sy: ['case-syncops', 'SyncOps'], af: ['case-aft', 'AFT'] };
  function build() {
    var sec = document.querySelector('.nx20'); if (!sec || sec.querySelector('.nxT')) return;
    var fr = sec.querySelector('.nxF'), ifr = fr && fr.querySelector('iframe'); if (!fr) return;
    var not = ((ifr && ifr.getAttribute('src') || '').match(/not=([a-z]+)/) || [])[1];
    var g = document.createElement('div'); g.className = 'nxT';
    Object.keys(CASES).filter(function (k) { return k !== not; }).forEach(function (k) {
      var a = document.createElement('a'); a.href = '../' + CASES[k][0] + '/'; a.setAttribute('aria-label', CASES[k][1]);
      a.innerHTML = '<img src="../_next/cards/' + k + '.webp?v=2" alt="' + CASES[k][1] + '" loading="lazy" decoding="async" width="297" height="466">';
      g.appendChild(a); });
    var st = document.createElement('style');
    st.textContent = '.nx20 .nxT{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}' +
      '@media (min-width:600px){.nx20 .nxT{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}}' +
      '.nx20 .nxT a{display:block;border-radius:5%/3.2%;overflow:hidden;box-shadow:0 10px 22px rgba(18,13,46,.16),0 2px 5px rgba(18,13,46,.10);transition:transform .3s cubic-bezier(.22,1,.36,1);-webkit-tap-highlight-color:transparent}' +
      '.nx20 .nxT a:active{transform:scale(.97)}.nx20 .nxT img{display:block;width:100%;height:auto;aspect-ratio:297/466}' +
      '.nx20 .nxF{display:none!important}';
    document.head.appendChild(st);
    if (ifr) ifr.remove();   /* the frame loads the whole home page; not needed here */
    fr.parentNode.insertBefore(g, fr);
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
