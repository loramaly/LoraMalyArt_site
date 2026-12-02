/* MOTION C - "Reading guide". Only adds classes/spans and follows the scroll; the case's own code is untouched. */
(function(){
  var cs=document.querySelector('.cs'); if(!cs||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  // the kicker: its little bar draws, the label slides in
  cs.querySelectorAll('.cs-section .cs-kicker').forEach(function(k){k.classList.add('mC-kick');io.observe(k)});
  // pictures and live parts open like a curtain (checked by position: a fully clipped box is never 'visible')
  var curtains=[];
  cs.querySelectorAll('.cs-section .cr-board, .cs-section .cr-lp-item, .cs-section .cr-film').forEach(function(el){
    el.classList.remove('cs-reveal');
    el.classList.add('mC-curtain'); curtains.push(el);
  });
  // videos rise and tilt up into place, one by one
  cs.querySelectorAll('.cr-videos').forEach(function(r){r.classList.remove('cs-reveal-group');r.classList.add('mC-tilt');
    [].forEach.call(r.children,function(v,i){v.style.transitionDelay=(i*130)+'ms'}); io.observe(r)});
  // the text lights up word by word as it passes the reading line
  var words=[];
  cs.querySelectorAll('.cs-section .cs-lead').forEach(function(p){
    var walk=document.createTreeWalker(p,NodeFilter.SHOW_TEXT), nodes=[]; while(walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(function(t){ if(!t.nodeValue.trim()) return; var f=document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach(function(w){ if(!w) return; if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}
        var s=document.createElement('span'); s.className='mC-w'; s.textContent=w; f.appendChild(s); words.push(s)});
      t.parentNode.replaceChild(f,t)});
    var box=p.closest('.cs-reveal'); if(box) box.classList.remove('cs-reveal');
  });
  var bar=document.createElement('div'); bar.className='mC-progress'; document.body.appendChild(bar);
  var vh=innerHeight; addEventListener('resize',function(){vh=innerHeight});
  function tick(){
    var lineHi=vh*.45, lineLo=vh*.85;   // a word is full once it rises above 45% of the screen
    for(var i=0;i<words.length;i++){var r=words[i].getBoundingClientRect(), y=r.top+r.height/2;
      if(y>lineLo+200||y<-200){var o0=y<0?1:.18; if(words[i]._o!==o0){words[i].style.setProperty('--o',o0);words[i]._o=o0} continue}
      var o=.18+.82*Math.min(1,Math.max(0,(lineLo-y)/(lineLo-lineHi))); o=Math.round(o*50)/50;
      if(words[i]._o!==o){words[i].style.setProperty('--o',o);words[i]._o=o}}
    for(var j=curtains.length-1;j>=0;j--){var b=curtains[j].getBoundingClientRect(); if(b.top<vh*.88&&b.bottom>0){curtains[j].classList.add('in');curtains.splice(j,1)}}
    var h=document.documentElement.scrollHeight-vh; bar.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
