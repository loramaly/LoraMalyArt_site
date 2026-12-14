/* Wheeme hero: Lora's own 180-degree clip (111 native frames, no interpolation).
   Slow calm swing back and forth with long easing at both ends; the mouse across the hero
   (or a finger drag) turns it gently with a lag. The frames keep their own background and shadow;
   the hero is filled with the same colour and the frame edge is feathered, so there is no box. */
(function(){
  var stg=document.querySelector('.wstg'), hero=document.querySelector('.wh-hero');
  if(!stg||!hero) return;
  var N=111, V='2', imgs=[], loaded=0, ready=false, M=N-1;
  var cv=document.createElement('canvas'); cv.className='wtt'; cv.setAttribute('aria-hidden','true');
  stg.appendChild(cv);
  var cx=cv.getContext('2d');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SWEEP=20;                       // seconds for one 180-degree sweep (idle)
  var pos=0, phi=0, tgt=null, drag=null, vis=true, raf=0, drawn=-1, last=0;
  function clamp(v){return Math.max(0,Math.min(M,v))}
  function size(){
    var r=cv.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2);
    cv.width=Math.round(r.width*d); cv.height=Math.round(r.height*d); drawn=-1;
  }
  function draw(){
    var i=Math.round(pos); if(i===drawn) return; drawn=i;
    cx.drawImage(imgs[i],0,0,cv.width,cv.height);
  }
  function tick(t){
    raf=0; if(!ready||!vis) return;
    var dt=last?Math.min(.05,(t-last)/1000):0; last=t;
    var goal;
    if(tgt!==null){ goal=tgt; }
    else if(reduce){ goal=pos; }
    else { phi+=Math.PI*dt/SWEEP; goal=M*(1-Math.cos(phi))/2; }
    pos+=(goal-pos)*(tgt!==null?0.035:0.06);
    draw(); raf=requestAnimationFrame(tick);
  }
  function go(){ if(!raf){ last=0; raf=requestAnimationFrame(tick);} }
  function resume(){            // continue the idle swing from where the robot is now, no jump
    var c=1-2*pos/M; phi=Math.acos(Math.max(-1,Math.min(1,c)));
    tgt=null;
  }
  for(var i=0;i<N;i++){
    var im=new Image(); im.decoding='async';
    im.onload=function(){ if(++loaded===N){ ready=true; size(); stg.classList.add('turn-on'); go(); } };
    im.src='media/turn180/h'+('00'+i).slice(-3)+'.webp?v='+V; imgs.push(im);
  }
  if(window.ResizeObserver) new ResizeObserver(function(){ if(ready){size();draw();} }).observe(cv);
  if(window.IntersectionObserver) new IntersectionObserver(function(e){ vis=e[0].isIntersecting; if(vis) go(); }).observe(hero);
  hero.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse') return;
    var r=hero.getBoundingClientRect(); tgt=clamp((e.clientX-r.left)/r.width*M); go();
  });
  hero.addEventListener('pointerleave',function(e){ if(e.pointerType==='mouse') resume(); });
  stg.addEventListener('pointerdown',function(e){ if(e.pointerType==='mouse') return; drag={x:e.clientX,p:pos}; tgt=pos; });
  addEventListener('pointermove',function(e){ if(!drag) return; var w=stg.getBoundingClientRect().width; tgt=clamp(drag.p+(e.clientX-drag.x)/w*M*0.8); go(); });
  addEventListener('pointerup',function(){ if(drag){ drag=null; resume(); } });
  addEventListener('pointercancel',function(){ if(drag){ drag=null; resume(); } });
})();
