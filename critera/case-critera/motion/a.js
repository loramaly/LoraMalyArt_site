/* MOTION A - "From the side". Only adds classes and watches the scroll; the case's own code is untouched. */
(function(){
  var cs=document.querySelector('.cs'); if(!cs) return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  
  // gradient headings: background-clip:text breaks on moving children, so each line carries
  // the heading's own gradient, sized to the whole heading - it looks exactly the same
  function gradLines(h){ if(!h.classList.contains('grad-text')) return; var w=h.getBoundingClientRect().width;
    [].forEach.call(h.children,function(s){ if(s.tagName==='BR') return; s.style.backgroundImage='var(--grad-text)';
      s.style.backgroundSize=w+'px 100%'; s.style.backgroundRepeat='no-repeat'; s.style.webkitBackgroundClip='text'; s.style.backgroundClip='text';
      s.style.color='transparent'; s.style.webkitTextFillColor='transparent'; s.style.paddingBottom='.14em'; s.style.marginBottom='-.14em'})}
  function take(el){el.classList.remove('cs-reveal','cs-reveal-group');return el}
  // headings: the light line from the left, the bold line from the right
  cs.querySelectorAll('.cs-section .cs-h2').forEach(function(h){
    var br=h.querySelector('br'); if(!br) return;
    var b=document.createElement('span'); b.className='mA-b';
    while(br.nextSibling) b.appendChild(br.nextSibling);
    h.appendChild(b); take(h).classList.add('mA-h'); gradLines(h); io.observe(h);
  });
  // paragraphs: one after another
  cs.querySelectorAll('.cs-section .wrap > .cs-reveal, .cs-section .cr-build-text > .cs-reveal').forEach(function(box){
    if(box.matches('h2,figure,.cr-board,.cr-lp-table,a')) return;
    take(box); [].forEach.call(box.children,function(p,i){p.classList.add('mA-p');p.style.transitionDelay=(i*90)+'ms';io.observe(p)});
  });
  // pictures, live parts, table and film: from alternating sides
  var side=0;
  cs.querySelectorAll('.cs-section .cr-board, .cs-section .cr-lp-table, .cs-section .cr-film, .cs-section .cr-lp-item, .cs-section .cr-videos > .cr-video:not([hidden]), .cs-section .cs-about-col, .cs-section .cr-door').forEach(function(el){
    if(el.closest('.cr-videos,.cr-lp')&&innerWidth<=700) return;  // phones: these are swipe cards
    if(el.closest('.cr-videos')||el.matches('.cs-about-col,.cr-door')){var i=[].indexOf.call(el.parentNode.children,el);el.style.transitionDelay=(i*110)+'ms'}
    take(el).classList.add('mA-side'); if(side++%2) el.classList.add('mA-r'); io.observe(el);
  });
  var g=cs.querySelector('.cs-about-grid'); if(g) take(g);
  // phones: videos and landing pages as a swipe row, cards fly in from the right
  if(innerWidth<=700){
    cs.querySelectorAll('.cr-videos, .cr-lp').forEach(function(row){
      take(row).classList.add('mA-swipe');
      [].forEach.call(row.children,function(c,i){if(c.hidden)return;c.classList.add('mA-card');c.style.transitionDelay=(i*120)+'ms'});
      io.observe(row);
    });
  }
})();
