/* Wheeme massage clip under the hero: muted loop, no controls, loads when near, plays only on screen */
(function(){
  var w=document.querySelector('.wvd'); if(!w) return; var v=w.querySelector('video'); if(!v) return;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches, loaded=false;
  v.muted=true; v.loop=true; v.playsInline=true;
  function load(){ if(loaded) return; loaded=true; v.querySelectorAll('source[data-src]').forEach(function(s){s.src=s.dataset.src}); v.load(); }
  if(!('IntersectionObserver' in window)){ load(); if(!RM) v.play().catch(function(){}); return; }
  new IntersectionObserver(function(e){ if(e[0].isIntersecting) load(); },{rootMargin:'400px'}).observe(w);
  new IntersectionObserver(function(e){ if(e[0].isIntersecting){ if(!RM) v.play().catch(function(){}); } else if(!v.paused) v.pause(); },{threshold:.25}).observe(w);
})();
