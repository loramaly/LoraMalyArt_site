/* Wheeme massage clip under the hero: muted loop, no controls, loads when near, plays only on screen */
(function(){
  var w=document.querySelector('.wvd'); if(!w) return; var v=w.querySelector('video'); if(!v) return;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches, loaded=false, inView=false;
  v.muted=true; v.loop=true; v.playsInline=true;
  function load(){ if(loaded) return; loaded=true; v.preload='auto'; v.querySelectorAll('source[data-src]').forEach(function(s){s.src=s.dataset.src}); v.load(); }
  function play(){ if(!RM && inView && v.paused) v.play().catch(function(){}); }
  /* when the data arrives, play if it is on screen (covers a refresh while already scrolled to the clip) */
  v.addEventListener('loadeddata',play); v.addEventListener('canplay',play);
  function seen(){ var r=w.getBoundingClientRect(),h=innerHeight||document.documentElement.clientHeight; return r.bottom>h*0 && r.top<h && (Math.min(r.bottom,h)-Math.max(r.top,0))>=r.height*.25; }
  function init(){ if(seen()){ inView=true; load(); play(); } }
  if(!('IntersectionObserver' in window)){ inView=true; load(); play(); return; }
  new IntersectionObserver(function(e){ if(e[0].isIntersecting) load(); },{rootMargin:'400px'}).observe(w);
  new IntersectionObserver(function(e){ inView=e[0].isIntersecting; if(inView){ load(); play(); } else if(!v.paused) v.pause(); },{threshold:.25}).observe(w);
  /* check once at start, and again after the browser restores the scroll position */
  init(); addEventListener('load',init); addEventListener('pageshow',init);
})();
