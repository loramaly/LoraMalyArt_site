addEventListener('DOMContentLoaded',()=>{const I={...(window.LZ_ICONS||{}),...(window.LZ_NAV||{})};document.querySelectorAll('[data-ic]').forEach(e=>{e.innerHTML=I[e.dataset.ic]||''});
const b=document.querySelector('.totop');const f=()=>b.classList.toggle('on',scrollY>innerHeight*1.5);addEventListener('scroll',f,{passive:true});f();
b.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
;
// reel bubbles appear on her words
addEventListener('DOMContentLoaded',()=>{for(const w of document.querySelectorAll('#reel,.chatv')){const v=w.querySelector('video'),bs=[...w.querySelectorAll('.bub')];
  const up=()=>bs.forEach(b=>{const t=v.currentTime,e=b.dataset.end;b.classList.toggle('on',e?(!v.ended&&t>=+b.dataset.t&&t<+e):(v.ended||t>=+b.dataset.t));if(e)b.classList.toggle('gone',v.ended||t>=+e)});v.addEventListener('timeupdate',up);
  // hold the last frame with Loozy's answer for a moment, then start again
  // then fade softly into the first frame (and the bubbles out) before it starts again, so the loop never jumps
  v.addEventListener('ended',()=>{up();setTimeout(()=>{const r=w.getBoundingClientRect();if(!(r.bottom>0&&r.top<innerHeight))return;
    if(w.id!=='reel'){v.currentTime=0;v.play();return}
    let f=w.querySelector('.lpf');if(!f){f=document.createElement('img');f.className='lpf';f.alt='';f.src='images/video/kitchen-log-breakfast-v2-f0.jpg';v.after(f)}
    void f.offsetWidth;w.classList.add('lpx');setTimeout(()=>{v.currentTime=0;bs.forEach(b=>b.classList.remove('on','gone'));
      const go=()=>{v.play();requestAnimationFrame(()=>{w.classList.remove('lpx')})};v.readyState>=2?go():v.addEventListener('seeked',go,{once:true})},1000)},2600)})}});
;
// sticky phone: the step nearest the middle of the screen picks the screen
addEventListener('DOMContentLoaded',()=>{
  const imgs=[...document.querySelectorAll('#sw>*')],steps=[...document.querySelectorAll('.steps .st')];
  const pick=()=>{let best=0,bd=1e9;steps.forEach((s,i)=>{const r=s.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<bd){bd=d;best=i}});imgs.forEach((m,i)=>m.classList.toggle('on',i===best))};
  addEventListener('scroll',pick,{passive:true});pick();
  // the live app: load when near, scale the 390px app to the phone
  document.querySelectorAll('.lv iframe').forEach(f=>{const box=f.parentElement;const fit=()=>{const k=box.clientWidth/390;f.style.transform=`scale(${k})`;f.style.height=((box.clientHeight-f.offsetTop)/k)+"px"};fit();new ResizeObserver(fit).observe(box);
    new IntersectionObserver(([e],o)=>{if(e.isIntersecting){f.src=f.dataset.src;o.disconnect()}},{rootMargin:'400px'}).observe(box.closest('.dev'))});
  // long screens: tap toggles the scroll on touch
  document.querySelectorAll('.longscroll .phone').forEach(p=>p.addEventListener('touchstart',()=>p.classList.toggle('t'),{passive:true}));
});
;
addEventListener('DOMContentLoaded',()=>{const ml=document.getElementById('mlz'),bs=[...document.querySelectorAll('.mvg-btns button')];bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.classList.toggle('on',x===b));ml.LZ&&ml.LZ[b.dataset.m]()})});
;
addEventListener('DOMContentLoaded',()=>{const N=window.LZ_NOTO||{};document.querySelectorAll('[data-noto]').forEach(b=>{b.innerHTML=b.dataset.noto.split(',').filter(k=>N[k]).map((k,i)=>N[k].replace(/id="([^"]+)"/g,'id="$1_'+i+'"').replace(/url\(#([^)]+)\)/g,'url(#$1_'+i+')')).join('')})});
;
// HOW LOOZY IS DRAWN: dashed lines come in, then the square, the outer and inner circle, one eye, the other, the mouth;
// then he fills in colour (the white lines under him go), settles up, and loozy.ai (outlined letters, one colour) stands on its lines
addEventListener('DOMContentLoaded',()=>{
 const g=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const svg=document.getElementById('dgs'),S=document.querySelector('.dgr');if(!svg||!S)return;
 const L='stroke="#fff" stroke-width="1" vector-effect="non-scaling-stroke"',LZ='translate(50 -12)';
 let rays='<defs><radialGradient id="dgfg" cx="100" cy="44" r="95" gradientUnits="userSpaceOnUse"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="dgfade" maskUnits="userSpaceOnUse" x="-80" y="-60" width="360" height="260"><rect x="-80" y="-60" width="360" height="260" fill="url(#dgfg)"/></mask><radialGradient id="dgfg2" cx="100" cy="122" r="92" gradientUnits="userSpaceOnUse"><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="dgfade2" maskUnits="userSpaceOnUse" x="-80" y="-60" width="360" height="260"><rect x="-80" y="-60" width="360" height="260" fill="url(#dgfg2)"/></mask><linearGradient id="dgring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8acff"/><stop offset=".5" stop-color="#8676f2"/><stop offset="1" stop-color="#5b49d6"/></linearGradient></defs><linearGradient id="dgfv" x1="0" y1="-40" x2="0" y2="96" gradientUnits="userSpaceOnUse"><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="dgfvm" maskUnits="userSpaceOnUse" x="-80" y="-60" width="360" height="260"><rect x="-80" y="-60" width="360" height="260" fill="url(#dgfv)"/></mask><g class="rays" mask="url(#dgfade)">';
 [15.5,22.5,30.5,44,57.5,65,72.5].forEach(y=>rays+=`<line class="rh" x1="-60" y1="${y}" x2="260" y2="${y}" ${L} stroke-dasharray="5 5" stroke-linecap="butt"/>`);
 rays+='<g mask="url(#dgfvm)">';[71.5,79,86.5,93.5,100,106.5,113.5,121,128.5].forEach(x=>rays+=`<line class="rv2" x1="${x}" y1="-40" x2="${x}" y2="96" ${L} stroke-dasharray="5 5" stroke-linecap="butt"/>`);
 rays+='</g></g>';
 // the construction, in the order it is drawn
 const W1='stroke="#fff" stroke-width="'+(200/Math.max(320,svg.getBoundingClientRect().width)).toFixed(3)+'"';
 const C=(c,el)=>el.replace('/>',` class="${c}" ${W1} stroke-linecap="round" pathLength="1"/>`);
 const O=(c,cx,cy,r)=>[0,1,2,3].map(k=>C(c,`<circle cx="${cx}" cy="${cy}" r="${r}" opacity=".36" transform="matrix(1 0 0 -1 0 ${2*cy})"/>`)).join('');
 const cons=`<g class="cons" transform="${LZ}">
   ${C('c1','<rect x="21.5" y="27.5" width="57" height="57"/>')}
   ${C('cx','<line x1="88" y1="56" x2="12" y2="56"/>')}${C('cx','<line x1="50" y1="18" x2="50" y2="94"/>')}
   ${O('c2',50,56,28.5)}${O('c3',50,56,13.5)}
   ${C('c4','<line x1="78.5" y1="38" x2="21.5" y2="38"/>')}
   ${O('c5',43.5,38,4.2)}${O('c6',56.5,38,4.2)}
   ${C('c7','<path d="M47 45.4q3 2.4 6 0"/>')}
 </g>`;
 // Loozy in colour, clean: no inner circles, no shadow
 const body=`<g class="fl" transform="${LZ}">
   ${[0,1,2,3,4,5,6,7,8,9].map(()=>'<circle class="rgc" cx="50" cy="56" r="21" stroke="url(#dgring)" stroke-width="15" stroke-linecap="round" opacity=".2" transform="rotate(-90 50 56)" pathLength="1"/>').join('')}
   <circle class="rg" cx="50" cy="56" r="21" stroke="url(#dgring)" stroke-width="15" stroke-linecap="round" transform="rotate(-90 50 56)" pathLength="1"/>
   <g class="ft">
   <g class="fp"><path class="shl" d="M29.8 48.6A21.5 21.5 0 0 1 36.2 39.5" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".6" pathLength="1"/></g>
   <g class="fp"><path class="shl" d="M68.6 66.75A21.5 21.5 0 0 1 61.4 74.2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".35" pathLength="1"/></g>
   <g class="fp"><circle cx="43.5" cy="38" r="4.2" fill="#fff"/><circle cx="43.5" cy="38.53" r="2.6" fill="#1d1640"/><circle cx="44.4" cy="37.53" r=".9" fill="#fff"/></g>
   <g class="fp"><circle cx="56.5" cy="38" r="4.2" fill="#fff"/><circle cx="56.5" cy="38.53" r="2.6" fill="#1d1640"/><circle cx="57.4" cy="37.53" r=".9" fill="#fff"/></g>
   <g class="fp fmo"><path class="mo" d="M47 45.4q3 2.4 6 0" stroke="#1d1640" stroke-width="2" stroke-linecap="round" pathLength="1"/></g>
   <g class="fp"><ellipse cx="38" cy="44" rx="3" ry="1.8" fill="#ff9ec0" opacity=".75"/></g>
   <g class="fp"><ellipse cx="62" cy="44" rx="3" ry="1.8" fill="#ff9ec0" opacity=".75"/></g></g>
   <path class="sp" d="M78 22l1.4 3.6 3.6 1.4-3.6 1.4L78 32l-1.4-3.6L73 27l3.6-1.4z" fill="#b8acff"/>
   <path class="sp" transform="translate(-.5 1.6)" d="M22 72l1 2.4 2.4 1-2.4 1L22 79l-1-2.6-2.4-1 2.4-1z" fill="#b8acff"/></g>`;
 // loozy.ai as outlined shapes (M PLUS U Medium, tracked in by 3%): dots about 14% smaller, the dot and "ai" about 8px closer to the y, the dot sits on the baseline,
 // the dot of the i lowered to the line where the l ends
 const WM={"W":3743,"g":[{"x":0,"d":"M279 -10Q179 -10 128.5 36.5Q78 83 78 175V640H-88V730H187V183Q187 128 211.5 105.5Q236 83 294 83Q314 83 334.5 85.5Q355 88 379 95L392 5Q363 -3 334.0 -6.5Q305 -10 279 -10Z"},{"x":368,"d":"M317 -10Q184 -10 111.5 60.5Q39 131 39 260Q39 389 111.5 459.5Q184 530 317 530Q450 530 522.5 459.5Q595 389 595 260Q595 131 522.5 60.5Q450 -10 317 -10ZM317 80Q400 80 443.5 126.0Q487 172 487 260Q487 348 443.5 394.0Q400 440 317 440Q235 440 191.0 394.0Q147 348 147 260Q147 172 191.0 126.0Q235 80 317 80Z"},{"x":972,"d":"M317 -10Q184 -10 111.5 60.5Q39 131 39 260Q39 389 111.5 459.5Q184 530 317 530Q450 530 522.5 459.5Q595 389 595 260Q595 131 522.5 60.5Q450 -10 317 -10ZM317 80Q400 80 443.5 126.0Q487 172 487 260Q487 348 443.5 394.0Q400 440 317 440Q235 440 191.0 394.0Q147 348 147 260Q147 172 191.0 126.0Q235 80 317 80Z"},{"x":1567,"d":"M58 0V90L372 428V430H58V520H518V430L204 92V90H518V0Z"},{"x":2113,"d":"M75 -230 51 -140Q115 -130 156.5 -109.5Q198 -89 224 -52Q240 -28 252 4L6 520H123L306 114H308L479 520H596L370 1Q339 -71 299.5 -118.0Q260 -165 206.0 -191.5Q152 -218 75 -230Z"},{"x":2577,"d":"M150.0 0.0Q128.57 0.0 111.85 9.86Q95.13 19.72 84.84 36.44Q74.55 53.16 74.55 72.88Q74.55 93.45 84.84 109.74000000000001Q95.13 126.03 111.85 135.89Q128.57 145.75 150.0 145.75Q171.43 145.75 188.15 135.89Q204.87 126.03 215.16 109.74000000000001Q225.45 93.45 225.45 72.88Q225.45 53.16 215.16 36.44Q204.87 19.72 188.15 9.86Q171.43 0.0 150.0 0.0Z"},{"x":2811,"d":"M277 -10Q162 -10 100.5 60.0Q39 130 39 260Q39 390 100.5 460.0Q162 530 277 530Q333 530 381.5 513.5Q430 497 459 468H461L462 520H569V0H467L466 52H464Q432 23 382.5 6.5Q333 -10 277 -10ZM297 80Q342 80 379.5 96.5Q417 113 439.0 140.0Q461 167 461 200V320Q461 353 439.0 380.5Q417 408 379.5 424.0Q342 440 297 440Q223 440 184.0 393.0Q145 346 145 260Q145 174 184.0 127.0Q223 80 297 80Z"},{"x":3427,"d":"M103 0V520H213V0ZM158.0 584.25Q137.42 584.25 120.27499999999999 594.11Q103.13 603.97 92.84 620.685Q82.55 637.4 82.55 657.12Q82.55 677.7 92.84 693.99Q103.13 710.28 120.27499999999999 720.14Q137.42 730.0 158.0 730.0Q179.43 730.0 196.15 720.14Q212.87 710.28 223.16 693.99Q233.45 677.7 233.45 657.12Q233.45 637.4 223.16 620.685Q212.87 603.97 196.15 594.11Q179.43 584.25 158.0 584.25Z"}],"asc":730,"xh":530,"desc":-230};
 const WW=112,k=WW/WM.W,x0=100-WW/2,base=132,yA=base-WM.asc*k,yX=base-WM.xh*k,yD=base-WM.desc*k;
 const wm='<g class="wmg">'+WM.g.map(o=>`<g class="lt"><path d="${o.d}" fill="#0f1218" transform="translate(${(x0+o.x*k).toFixed(3)} ${base}) scale(${k.toFixed(6)} ${(-k).toFixed(6)})"/></g>`).join('')+'</g>';
 const L1=x0-14,L2=x0+WW+12,gl=(y,dash)=>`<line class="gw${dash?' dsh':''}" x1="${L1}" y1="${y.toFixed(2)}" x2="${L2}" y2="${y.toFixed(2)}" ${L} stroke-linecap="${dash?'butt':'round'}"${dash?' stroke-dasharray="5 5"':''}/>`;
 // top line solid, x-height dashed, baseline dashed, the y's line solid
 const guides=`<g class="gwg" mask="url(#dgfade2)">${gl(yA,0)}${gl(yX,1)}${gl(base,1)}${gl(yD,0)}</g>`;
 svg.innerHTML='<g class="lzg">'+rays+cons+body+'</g>'+guides+wm;
 const q=s=>svg.querySelector(s),qa=s=>[...svg.querySelectorAll(s)];
 const RY=[...qa('.rh'),...qa('.rv2')],CS=qa('.cons > *'),rg=q('.rg'),RC=qa('.rgc'),ft=q('.ft'),FP=qa('.fp'),MO=q('.mo'),sp=qa('.sp'),GW=qa('.gw'),DS=qa('.gw.dsh'),LT=qa('.lt'),LZG=q('.lzg');
 const by=c=>qa('.cons .'+c),SHL=qa('.shl');
 const fin=()=>{g.set(RY,{opacity:.7});g.set(CS,{opacity:0});g.set([...by('c1'),...by('cx')],{opacity:1,attr:{'stroke-dashoffset':0}});g.set(by('c2'),{opacity:.5,attr:{'stroke-dashoffset':0}});g.set(rg,{attr:{'stroke-dasharray':'1 0'},opacity:1});g.set(RC,{opacity:0});g.set([ft,...FP,...sp],{opacity:1,scale:1});g.set(SHL,{visibility:'visible',attr:{'stroke-dasharray':'1 0','stroke-dashoffset':0,'stroke-linecap':'round'}});
  g.set(GW,{opacity:.9});g.set(LT,{opacity:1,y:0});g.set(LZG,{scale:1,y:15,svgOrigin:'100 44'})};
 if(!g||RM){if(g)fin();document.querySelector('.replay2').hidden=true;return}
 let tl;
 function build(){tl&&tl.kill();
  // the dashed lines and the square are there from the start; then a hand draws the rest
  const grow=l=>({attr:{x2:+l.getAttribute('x1')}}),full=l=>({attr:{x2:+l.dataset.x2}});
  GW.forEach(l=>{if(!l.dataset.x2)l.dataset.x2=l.getAttribute('x2');g.set(l,{...grow(l),opacity:.9})});
  g.set(RY,{opacity:1});
  g.set(CS,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1},opacity:0});
  g.set(by('c1'),{attr:{'stroke-dashoffset':0},opacity:1});
  g.set(qa('.cons circle'),{opacity:.36});
  g.set([rg,...RC],{opacity:0,attr:{'stroke-dasharray':'0 1'}});g.set(ft,{opacity:1});g.set(FP,{opacity:0,scale:.6,transformOrigin:'50% 50%'});g.set(sp,{scale:0,opacity:0,rotation:0,transformOrigin:'50% 50%'});
  g.set(LT,{opacity:0,y:6});
  g.set(LZG,{scale:1.55,y:34,svgOrigin:'100 44'});
  tl=g.timeline({defaults:{ease:'sine.inOut'}});
  const draw=(els,dur,t,lag=0)=>{els=[].concat(els);tl.set(els,{visibility:'visible'},t);
    {const nc=els.filter(e=>e.tagName!=='circle');if(nc.length)tl.to(nc,{opacity:1,duration:.01},t);}  /* 15.12: skip when every part is a circle (that empty call was the 'GSAP target not found' warning; nothing changes on screen) */
    tl.to(els,{attr:{'stroke-dashoffset':0},duration:dur,stagger:lag},t)};
  g.set(CS.filter(e=>!e.classList.contains('c1')),{visibility:'hidden'});
  draw(by('cx')[0],.5,.15);                // the middle line, right to left
  draw(by('cx')[1],.5,.35);                // and top to bottom
  draw(by('c2'),.7,.7,.04);                // outer circle, right to left over the top, soft tip
  draw(by('c3'),.55,1.3,.04);              // inner circle
  draw(by('c4'),.35,1.75);                 // the line for the eyes
  draw(by('c5'),.35,2.0,.03);              // one eye
  draw(by('c6'),.35,2.3,.03);              // the other
  draw(by('c7'),.3,2.6);                   // the mouth
  // colour: first the eyes fill and the mouth is drawn, over the lines
  const [SH1,SH2,EY1,EY2,MOG,CH1,CH2]=FP;
  g.set(MOG,{opacity:1,scale:1});g.set(SHL,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':-1},visibility:'hidden'});g.set(MO,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1},visibility:'hidden'});
  tl.to([EY1,EY2],{opacity:1,scale:1,duration:.35,ease:'back.out(2.2)',stagger:.15},3.0)
    .set(MO,{visibility:'visible'},3.4).to(MO,{attr:{'stroke-dashoffset':0},duration:.35},3.4)
  // then the ring fills under them: a fast sweep with a soft front edge, then it settles;
  // the helper lines step back, the square, the outer circle and the middle lines stay
    .set(RC,{opacity:.2},3.8)
    .to(RC,{attr:{'stroke-dasharray':'1 0'},duration:.8,ease:'power3.out',stagger:.02},3.8)
    .set(rg,{opacity:1,attr:{'stroke-dasharray':'1 0'}},4.8).to(RC,{opacity:0,duration:.2},4.8)
    // her ask (r29): the eyes and the mouth are drawn ON the white guides; the guides step back only after
    .to(by('c3'),{opacity:0,duration:.5},3.0)
    .to([...by('c4'),...by('c5'),...by('c6'),...by('c7')],{opacity:0,duration:.6},3.95)
    .to(by('c2'),{opacity:.5,duration:.5},3.8)
    .to(RY,{opacity:.7,duration:.5},3.8)
  // then the shine along the ring, then the pink cheeks
    // her ask (r31): the shine lines are drawn, both at once: the high one right to left, the low one left to right
    .set([SH1,SH2],{opacity:1,scale:1},4.85).set(SHL,{visibility:'visible'},4.85).to(SHL,{attr:{'stroke-dashoffset':0},duration:.5,ease:'power2.inOut'},4.85)
    .to([CH1,CH2],{opacity:1,scale:1,duration:.35,ease:'back.out(2.2)',stagger:.15},5.25)
  // last, the sparkles come in and twinkle
    .to(sp,{scale:1,opacity:1,rotation:90,duration:.45,ease:'back.out(2)',stagger:.15},5.75)
    .to(sp,{scale:.55,opacity:.5,duration:.24,yoyo:true,repeat:3,stagger:.12},6.25)
  // he gets smaller and comes down closer to the name, then loozy.ai's lines are drawn and the letters stand on them
    .to(LZG,{scale:1,y:15,duration:1.1,ease:'power3.inOut'},6.95);
  GW.forEach((l,i)=>tl.to(l,{...full(l),duration:.9},7.75+i*.12));
  tl.to(LT,{opacity:1,y:0,duration:.6,ease:'power3.out',stagger:.06},8.25);
  return tl}
 // start hidden (no flash of the finished logo), play when it comes into view
 build().pause(0);let played=false;const go=()=>{played=true;/* her ask (r52): Draw again comes in only when the first drawing is done, then stays */tl.eventCallback('onComplete',()=>document.querySelector('.replay2').classList.add('on'));tl.play(0)};/* site: draws again every time it comes back into view, and after Back */new IntersectionObserver(([e])=>{if(e.isIntersecting&&!played)go();else if(!e.isIntersecting&&played){played=false;build().pause(0)}},{threshold:.4}).observe(S);addEventListener('pageshow',ev=>{if(!ev.persisted)return;build().pause(0);played=false;const r=S.getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.4)go()});
 document.querySelector('.replay2').onclick=()=>build();
});
;
addEventListener('DOMContentLoaded',()=>{const as=[...document.querySelectorAll('.wn-up article')];if(!as.length)return;const io=new IntersectionObserver(es=>{let k=0;es.filter(e=>e.isIntersecting).forEach(e=>{e.target.style.setProperty('--d',(k++*160)+'ms');e.target.classList.add('in');io.unobserve(e.target)})},{threshold:.35,rootMargin:'0px 0px -8% 0px'});as.forEach(a=>io.observe(a))});
;
addEventListener('DOMContentLoaded',()=>{/* r35: lines rise one under the other */
const its=[];document.querySelectorAll('.stg').forEach(b=>{b.querySelectorAll(':scope>h3,:scope>p,:scope li:not(.nwl>li)').forEach(e=>{e.classList.add('si');its.push(e)})});
const io=new IntersectionObserver(es=>{let k=0;es.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top).forEach(e=>{e.target.style.setProperty('--d',(k++*170)+'ms');e.target.classList.add('in');io.unobserve(e.target)})},{threshold:.4,rootMargin:'0px 0px -10% 0px'});its.forEach(e=>io.observe(e))});
;
/* r39: What's new lines 1..6 arrive one by one once the list is in view */
addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.nwl').forEach(ul=>{const li=[...ul.children];li.forEach(e=>{e.classList.remove('si','in');e.classList.add('si2')});
const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;li.forEach((e,k)=>{e.style.setProperty('--d',(250+k*420)+'ms');e.classList.add('in')});io.disconnect()},{threshold:.5});io.observe(ul)})});
