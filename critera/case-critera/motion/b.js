/* MOTION B - "Scroll drives it". Only adds wrappers/classes and follows the scroll; the case's own code is untouched. */
(function(){
  var cs=document.querySelector('.cs'); if(!cs||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var items=[], vh=innerHeight, narrow=innerWidth<=700;
  
  // gradient headings: background-clip:text breaks on moving children, so each line carries
  // the heading's own gradient, sized to the whole heading - it looks exactly the same
  function gradLines(h){ if(!h.classList.contains('grad-text')) return; var w=h.getBoundingClientRect().width;
    [].forEach.call(h.children,function(s){ if(s.tagName==='BR') return; s.style.backgroundImage='var(--grad-text)';
      s.style.backgroundSize=w+'px 100%'; s.style.backgroundRepeat='no-repeat'; s.style.webkitBackgroundClip='text'; s.style.backgroundClip='text';
      s.style.color='transparent'; s.style.webkitTextFillColor='transparent'; s.style.paddingBottom='.14em'; s.style.marginBottom='-.14em'})}
  function take(el){el.classList.remove('cs-reveal','cs-reveal-group');return el}
  function clamp(v){return v<0?0:v>1?1:v}
  function ease(t){return 1-Math.pow(1-t,3)}
  // p = 0 when the element's top is at the bottom of the screen, 1 when it reaches `end` of the screen height
  function prog(el,end){var r=el.getBoundingClientRect();return clamp((vh-r.top)/(vh*(1-end)))}
  // headings: light line from the left, bold line from the right, tied to the scroll
  cs.querySelectorAll('.cs-section .cs-h2').forEach(function(h){
    var br=h.querySelector('br'); if(!br) return; var b=document.createElement('span'); b.className='mB-b';
    while(br.nextSibling) b.appendChild(br.nextSibling); h.appendChild(b); take(h).classList.add('mB-h'); gradLines(h);
    var l=h.querySelector('.light'), d=narrow?60:160;
    items.push(function(){var p=ease(prog(h,.62));
      if(l){l.style.transform='translate3d('+(-(1-p)*d)+'px,0,0)';l.style.opacity=p}
      b.style.transform='translate3d('+((1-p)*d)+'px,0,0)';b.style.opacity=p});
  });
  // pictures, live parts, the film and the table: travel in from alternating sides and settle
  var side=0;
  cs.querySelectorAll('.cs-section .cr-board, .cs-section .cr-film, .cs-section .cr-lp-table').forEach(function(el){
    take(el).classList.add('mB-x'); var s=(side++%2)?1:-1, d=narrow?50:140;
    items.push(function(){var p=ease(prog(el,.55)); el.style.transform='translate3d('+(s*(1-p)*d)+'px,0,0) scale('+(.94+.06*p)+')'; el.style.opacity=.15+.85*p});
  });
  // the videos: come in from the right like a train, each one a little later
  cs.querySelectorAll('.cr-videos').forEach(function(row){
    take(row); var vids=[].filter.call(row.children,function(c){return !c.hidden});
    vids.forEach(function(v,i){v.classList.add('mB-x'); var d=(narrow?120:260)+i*(narrow?40:90);
      items.push(function(){var p=ease(prog(row,.45-i*.05)); v.style.transform='translate3d('+((1-p)*d)+'px,0,0) rotate('+((1-p)*4)+'deg)'; v.style.opacity=.1+.9*p});});
  });
  // landing pages: a pinned stage, scrolling down moves the three pages sideways
  var lp=cs.querySelector('.cr-lp');
  if(lp){
    var n=lp.children.length, pin=document.createElement('div'), stage=document.createElement('div'), count=document.createElement('div');
    pin.className='mB-pin'; stage.className='mB-stage'; count.className='mB-count'; count.innerHTML=new Array(n+1).join('<i></i>');
    lp.parentNode.insertBefore(pin,lp); stage.appendChild(lp); stage.appendChild(count); pin.appendChild(stage);
    lp.classList.add('mB-track');
    var size=function(){pin.style.height=(vh+Math.max(0,lp.scrollWidth-innerWidth)*1.1)+'px'}; size();
    items.push(function(){var r=pin.getBoundingClientRect(), span=pin.offsetHeight-vh, p=span>0?clamp(-r.top/span):0, max=lp.scrollWidth-innerWidth;
      lp.style.transform='translate3d('+(-p*Math.max(0,max))+'px,0,0)';
      var k=Math.min(n-1,Math.round(p*(n-1))); [].forEach.call(count.children,function(c,i){c.classList.toggle('on',i===k)})});
    addEventListener('resize',function(){vh=innerHeight;size()});
  }
  addEventListener('resize',function(){vh=innerHeight});
  var raf=0; function tick(){raf=0; items.forEach(function(f){f()})}
  function q(){if(!raf) raf=requestAnimationFrame(tick)}
  addEventListener('scroll',q,{passive:true}); addEventListener('load',q); q();
  // Lenis moves the page smoothly in its own frame loop - follow it every frame so nothing lags
  (function loop(){tick(); requestAnimationFrame(loop)})();
})();
