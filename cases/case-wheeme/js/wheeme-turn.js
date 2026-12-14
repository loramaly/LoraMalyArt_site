/* Wheeme hero turntable: 72 frames (5 deg each). Pointer across the hero scrubs a full turn,
   slow idle turn when the pointer is away, drag on touch. Still image stays until all frames load. */
(function(){
  var stg=document.querySelector('.wstg'), hero=document.querySelector('.wh-hero');
  if(!stg||!hero) return;
  var N=72, V='1', imgs=[], loaded=0, ready=false;
  var cv=document.createElement('canvas'); cv.className='wtt'; cv.setAttribute('aria-hidden','true');
  stg.querySelector('.wmv').appendChild(cv);
  var cx=cv.getContext('2d');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ang=0, tgt=0, over=false, drag=null, lastMove=0, vis=true, raf=0, drawn=-1;
  function mod(a){return ((a%N)+N)%N}
  function diff(a,b){var d=mod(a-b); return d>N/2?d-N:d}
  function size(){
    var r=cv.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2);
    cv.width=Math.round(r.width*d); cv.height=Math.round(r.height*d); drawn=-1;
  }
  function draw(){
    var i=Math.round(mod(ang))%N; if(i===drawn) return; drawn=i;
    var im=imgs[i], W=cv.width, H=cv.height, s=Math.min(W/im.naturalWidth,H/im.naturalHeight);
    var w=im.naturalWidth*s, h=im.naturalHeight*s;
    cx.clearRect(0,0,W,H); cx.drawImage(im,(W-w)/2,(H-h)/2,w,h);
  }
  function tick(){
    raf=0; if(!ready||!vis) return;
    if(!over&&!drag&&!reduce&&performance.now()-lastMove>600) tgt+=0.09;
    ang+=diff(tgt,ang)*0.12;
    draw(); raf=requestAnimationFrame(tick);
  }
  function go(){ if(!raf) raf=requestAnimationFrame(tick) }
  for(var i=0;i<N;i++){
    var im=new Image(); im.decoding='async';
    im.onload=function(){ if(++loaded===N){ ready=true; size(); stg.classList.add('turn-on'); go(); } };
    im.src='media/turn/t'+(i<10?'0':'')+i+'.webp?v='+V; imgs.push(im);
  }
  if(window.ResizeObserver) new ResizeObserver(function(){ if(ready){size();draw();} }).observe(cv);
  if(window.IntersectionObserver) new IntersectionObserver(function(e){ vis=e[0].isIntersecting; if(vis) go(); }).observe(hero);
  // mouse: position across the hero = angle (full turn across the width, wraps)
  var base=null;
  hero.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse') return;
    var r=hero.getBoundingClientRect(), f=(e.clientX-r.left)/r.width*N;
    if(base===null) base=tgt-f;            // no jump on entry
    tgt=base+f; over=true; lastMove=performance.now(); go();
  });
  hero.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse'){ over=false; base=null; lastMove=performance.now(); } });
  // touch: drag the robot
  stg.addEventListener('pointerdown',function(e){ if(e.pointerType==='mouse') return; drag={x:e.clientX,t:tgt}; });
  addEventListener('pointermove',function(e){ if(!drag) return; var w=stg.getBoundingClientRect().width; tgt=drag.t-(e.clientX-drag.x)/w*N; lastMove=performance.now(); go(); });
  addEventListener('pointerup',function(){ if(drag){ drag=null; lastMove=performance.now(); } });
  addEventListener('pointercancel',function(){ drag=null; });
})();
