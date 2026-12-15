/* Wheeme hero: Lora's own 180-degree clip (111 native frames, no interpolation).
   Slow calm swing back and forth with long easing at both ends; the mouse across the hero
   (or a finger drag) turns it gently with a lag. The frames keep their own background and shadow;
   the hero is filled with the same colour and the frame edge is feathered, so there is no box. */
(function(){
  var stg=document.querySelector('.wstg'), hero=document.querySelector('.wh-hero');
  if(!stg||!hero) return;
  var N=111, V='6', imgs=[], loaded=0, ready=false, M=N-1;
  var cv=document.createElement('canvas'); cv.className='wtt'; cv.setAttribute('aria-hidden','true');
  stg.appendChild(cv);
  var cx=cv.getContext('2d');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SWEEP=12;                       // seconds for one 180-degree sweep (idle)
  var pos=0, gp=0, dir=1, phi=0, tgt=null, drag=null, vis=true, raf=0, drawn=-1, last=0;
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
    else {                          /* Lora 14.12: alive from the first second; ease only near the ends */
      var e=Math.min(pos,M-pos), sp=M/SWEEP*(0.35+0.65*Math.min(1,e/14));
      gp=Math.max(0,Math.min(M,gp+dir*sp*dt)); if(gp>=M) dir=-1; else if(gp<=0) dir=1; goal=gp; }
    pos+=(goal-pos)*(tgt!==null?0.035:0.2);
    draw(); raf=requestAnimationFrame(tick);
  }
  function go(){ if(!raf){ last=0; raf=requestAnimationFrame(tick);} }
  function resume(){            // continue the idle swing from where the robot is now, no jump
    gp=pos;
    tgt=null;
  }
  /* 15.12 Lora: phones load a light copy of the same 111 frames (640x360, about a third of the weight) */
  var DIR=matchMedia('(max-width: 820px)').matches?'turn180m':'turn180';
  for(var i=0;i<N;i++){
    var im=new Image(); im.decoding='async';
    im.onload=function(){ if(++loaded===N){ ready=true; size(); stg.classList.add('turn-on'); go(); } };
    im.src='media/'+DIR+'/h'+('00'+i).slice(-3)+'.webp?v='+V; imgs.push(im);
  }
  /* Lora 14.12: the robot (top nub to wheels, whiskers not counted) sits in the middle of the hero, equal space above and below.
     Her frames are used as they are (never stretched, 960x540). Where her clip cut the whisker at the bottom, it now ends at row 488 with a
     round tip (Lora 14.12 22:23: "just round it"); the frame bottom below that is only background, feathered by the CSS mask. */
  var RC=280/540;   /* robot centre as a share of the frame height */
  function align(){
    stg.style.setProperty('--wdy','0px');
    var box=(innerWidth<=720?stg:hero).getBoundingClientRect(), c=(ready?cv:stg.querySelector('.wtt0')).getBoundingClientRect();
    stg.style.setProperty('--wdy',Math.round((box.top+box.height/2)-(c.top+RC*c.height))+'px');
  }
  align(); addEventListener('resize',align); addEventListener('load',align);
  if(window.ResizeObserver) new ResizeObserver(align).observe(hero);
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
