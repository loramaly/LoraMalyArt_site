/* Next cases: the site's cards are drawn at their real size in a frame and scaled to fit the row (from the Critera case) */
(function () {
  var f = document.querySelector('.nxF'); if (!f) return;
  var s = f.querySelector('.nxS'), nw = 1613;
  var fit = function () { var ph = innerWidth <= 820, k = ph ? .56 : f.clientWidth / nw; s.style.setProperty('--k', k); s.style.setProperty('--nw', nw); f.classList.toggle('ph', ph); };
  /* the frame says how many cards it shows (touch screens get fewer): the row is as wide as they are */
  addEventListener('message', function (e) { var n = e.data && e.data.nxCards; if (!n) return; nw = 48 + n * 297 + (n - 1) * 22; fit(); });
  fit(); addEventListener('resize', fit);
})();
/* the bottom loramaly.art line in the middle of its white band: if the page adds its own space under it, take that off the line's margin */
(function () {
  var bt = document.querySelectorAll('a.lmB.bt'); bt = bt[bt.length - 1]; if (!bt) return;
  var fix = function () { bt.style.marginBottom = ''; var mb = parseFloat(getComputedStyle(bt).marginBottom) || 0,
      under = document.documentElement.scrollHeight - (bt.getBoundingClientRect().bottom + scrollY) - mb;
    if (under > 1) bt.style.marginBottom = Math.max(0, mb - under) + 'px'; };
  addEventListener('load', fix); addEventListener('resize', fix);
})();
