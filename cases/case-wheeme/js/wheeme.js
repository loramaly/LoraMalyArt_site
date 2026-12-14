/* Wheeme case: the logo drawn line by line on pixel paper (her Figma construction), then filled exactly along the drawing; the pattern made from the mark */
addEventListener('DOMContentLoaded',()=>{
 const W=window.WH,g=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* ---- pattern: one full-width band on white ---- */
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 document.querySelectorAll('.ptn').forEach((s,k)=>{
  const cell=100,cols=+s.dataset.c,rows=+s.dataset.r,id='pm'+k;
  s.setAttribute('viewBox',`0 0 ${cols*cell} ${rows*cell}`);s.setAttribute('preserveAspectRatio','xMidYMid slice');
  let h=W.defs.replace(/id="wl([mw])"/g,`id="wl$1${k}"`)+`<symbol id="${id}" viewBox="99 0 200 182">${W.mark.replace(/url\(#wlm\)/g,`url(#wlm${k})`)}</symbol>`;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=[0,90,180,270][Math.floor(rnd()*4)],x=c*cell+cell/2,y=r*cell+cell/2,sz=cell*.42;
   h+=`<use href="#${id}" x="${x-sz/2}" y="${y-sz*.455}" width="${sz}" height="${sz*.91}" transform="rotate(${a} ${x} ${y})"/>`}
  s.innerHTML=h});
 /* ---- drawing ---- */
 const svg=document.getElementById('wdg'),S=document.querySelector('.whd');if(!svg||!S)return;
 /* the wordmark sits under the drawing, scaled like the mark (mark 99.8..297.7 = drawing 143.7..1357.9) */
 const K=6.136,WX=143.7-99.8*K,WY=147;
 const grad='<linearGradient id="wsg" x1="211" y1="1160" x2="1362" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F096BB"/><stop offset=".24" stop-color="#F198B5"/><stop offset=".51" stop-color="#F4A489"/><stop offset=".76" stop-color="#F9BE79"/><stop offset="1" stop-color="#FFE081"/></linearGradient>';
 /* Lora 14.12: the pixel paper lives inside the drawing, so the wordmark sits on its lines at every width:
    baseline and x-height of the wordmark fall on grid lines (x-height = 4 cells), every 8th line a little darker */
 /* Lora 14.12: her grid (cell ~ her Figma's), seated so the logo's extreme points sit on the thick lines:
    left and right ear tips, and the wheels' bottom, on 8-cell lines (56 x 53 cells; off by < 0.4 px) */
 const C=21.725,M=8*C,X0=142.5,Y0=1262.3;let mi='',ma='';
 for(let i=-80;i<=140;i++){const x=(X0+i*C).toFixed(2),d=`M${x} ${(Y0-90*C).toFixed(1)}V${(Y0+60*C).toFixed(1)}`;i%8?mi+=d:ma+=d}
 for(let j=-90;j<=60;j++){const y=(Y0+j*C).toFixed(2),d=`M${(X0-80*C).toFixed(1)} ${y}H${(X0+140*C).toFixed(1)}`;j%8?mi+=d:ma+=d}
 const grid=`<g class="wgrid" fill="none"><path d="${mi}" stroke="#F4F4F4" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="${ma}" stroke="#EAEAEA" stroke-width="1" vector-effect="non-scaling-stroke"/></g>`;
 svg.innerHTML=W.defs.replace('</defs>',grad+'</defs>')+grid+
  `<g class="sch"><g class="ehole" mask="url(#wsmOut)"><circle cx="390.95" cy="354.55" r="182" fill="url(#wsg)"/><circle cx="1106.05" cy="354.55" r="182" fill="url(#wsg)"/></g>${W.schema}</g>`+
  `<g class="wmg" transform="matrix(${K} 0 0 ${K} ${WX.toFixed(2)} ${WY})">${W.word.map(p=>'<g class="lt">'+p.replace('<path','<path pathLength="1"')+'</g>').join('')}</g>`;
 /* Lora 14.12: the wordmark was too big: now half size (x-height = 2 grid cells), centred under the robot, baseline on a grid line */
 /* the wordmark: as wide as the robot (7 thick cells), edges and baseline on thick lines, 3 thick cells below the wheels */
 {const wm=svg.querySelector('.wmg'),bb=wm.getBBox(),W7=7*M,K2=W7/bb.width,yb=Y0+3*M;
  wm.setAttribute('transform',`matrix(${K2} 0 0 ${K2} ${(X0-K2*bb.x).toFixed(2)} ${(yb-K2*257.46).toFixed(2)})`)}
 const q=s=>svg.querySelector(s),qa=s=>[...svg.querySelectorAll(s)];
 const SOL=qa('.sch .solid path,.sch .solid circle'),HID=q('.sch .hidden'),LT=qa('.lt path');
 const by=c=>qa('.sch .solid .'+c);
 const EH=qa('.ehole circle'),FILL=[...by('body'),...by('ear'),...by('wheel')],EYE=by('eye'),NOSE=by('nose');
 SOL.forEach(e=>e.setAttribute('pathLength','1'));
 FILL.forEach(e=>e.setAttribute('fill','url(#wsg)'));EYE.forEach(e=>e.setAttribute('fill','#fff'));NOSE[0].setAttribute('fill','#fff');NOSE[1].setAttribute('fill','url(#wsg)');
 LT.forEach(p=>{p.dataset.f=p.getAttribute('fill');p.setAttribute("stroke","#585858");p.setAttribute('stroke-width','.3')});
 const SHAPES=[...FILL,...EYE,...NOSE,...EH];
 const BWW=true; if(BWW)LT.forEach(p=>{p.removeAttribute('pathLength');p.setAttribute('stroke-width','1');p.setAttribute('vector-effect','non-scaling-stroke')});
 const BW=true; /* Lora 14.12: lines only, black and white, no colour fill (to inspect the drawing) */
 const fin=BW?()=>{g.set(SOL,{attr:{'stroke-dasharray':'1 0','stroke-dashoffset':0},strokeOpacity:1});g.set(SHAPES,{fillOpacity:0});g.set(HID,{opacity:1});g.set(LT,{fillOpacity:0,strokeOpacity:1})}:()=>{g.set(SOL,{attr:{'stroke-dasharray':'1 0','stroke-dashoffset':0},strokeOpacity:0});g.set(SHAPES,{fillOpacity:1});g.set(HID,{opacity:0});g.set(LT,{fillOpacity:1,strokeOpacity:0,attr:{'stroke-dasharray':'1 0'}})};
 if(!g||RM){if(g)fin();document.querySelector('.whd .replay2').hidden=true;return}
 let tl;
 function build(){tl&&tl.kill();
  g.set(SOL,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1},strokeOpacity:1});g.set(SHAPES,{fillOpacity:0});g.set(HID,{opacity:0});
  if(BWW)g.set(LT,{fillOpacity:0,strokeOpacity:0});else g.set(LT,{fillOpacity:0,strokeOpacity:1,attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});
  tl=g.timeline({defaults:{ease:'sine.inOut'}});
  tl.to(by('body'),{attr:{'stroke-dashoffset':0},duration:1},.2)                    // the body
    .to(by('wheel'),{attr:{'stroke-dashoffset':0},duration:.8,stagger:.12},.9)      // four wheels: the legs
    .to(by('wheel-in'),{attr:{'stroke-dashoffset':0},duration:.4,stagger:.06},1.4)
    .to(by('ear'),{attr:{'stroke-dashoffset':0},duration:1,stagger:.15},1.7)        // the toothed wheels: ears
    .to(EYE,{attr:{'stroke-dashoffset':0},duration:.4,stagger:.15},2.6)             // buttons: eyes
    .to(NOSE,{attr:{'stroke-dashoffset':0},duration:.45,stagger:.12},3.0)           // and the nose
    .to(HID,{opacity:1,duration:.6},3.3)                                            // hidden edges, dashed
;
  if(!BW) tl    .to(by('wheel'),{fillOpacity:1,duration:.6,stagger:.08},4.1)
    .to(by('body'),{fillOpacity:1,duration:.7},4.3)
    .to([...by('ear'),...EH],{fillOpacity:1,duration:.6},4.5)
    .to([...EYE,...NOSE],{fillOpacity:1,duration:.4,stagger:.08},4.9)
    .to(HID,{opacity:0,duration:.5},4.9)
    .to(SOL,{strokeOpacity:0,duration:.6},5.2)
  // the wordmark: outlines drawn, then filled
;
  if(BWW) tl.to(LT,{strokeOpacity:1,duration:.5,stagger:.1},4.1); else tl.to(LT,{attr:{'stroke-dashoffset':0},duration:.9,stagger:.1},5.3)
    ;if(!BW) tl.to(LT,{fillOpacity:1,duration:.5,stagger:.08},6.2)
    .to(LT,{strokeOpacity:0,duration:.5},6.8);
  return tl}
 build().pause(0);let played=false;const go=()=>{played=true;tl.eventCallback('onComplete',()=>document.querySelector('.whd .replay2').classList.add('on'));tl.play(0)};
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!played)go();else if(!e.isIntersecting&&played){played=false;build().pause(0)}},{threshold:.4}).observe(S);
 document.querySelector('.whd .replay2').onclick=()=>{build()};
});
