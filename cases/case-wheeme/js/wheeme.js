/* Wheeme case: the logo drawn line by line on pixel paper (her Figma construction), then filled exactly along the drawing; the pattern made from the mark */
addEventListener('DOMContentLoaded',()=>{
 const W=window.WH,g=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* ---- pattern: one full-width band on white ---- */
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 document.querySelectorAll('.ptn:not([data-motion])').forEach((s,k)=>{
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
 /* ---- Lora 14.12: construction animation, in her order ----
    1 the oval body, one closed even line; 2 the legs one by one: where a leg covers the body, that piece of the oval turns dashed;
    3 the toothed wheels (ears) one by one: the teeth that fall inside the body or behind a wheel turn dashed; 4 the face;
    5 the dashed lines are erased one by one; 6 colour fills along the lines; 7 the outline goes */
 const NS='http://www.w3.org/2000/svg',tmp=document.createElementNS(NS,'g');tmp.innerHTML=W.schema;
 const gd=(e)=>e.getAttribute('d'),BODY=gd(tmp.querySelector('.solid .body'));
 const WH=[...tmp.querySelectorAll('.solid .wheel')].map(gd),WIN=[...tmp.querySelectorAll('.solid .wheel-in')].map(gd);
 const EARS=[...tmp.querySelectorAll('.solid .ear')].map(e=>({d:gd(e),t:e.getAttribute('transform')||''}));
 const IW=[...tmp.querySelectorAll('.hidden > path')].map(gd);
 const LN='fill="none" stroke="#808080" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"';
 const DL='fill="none" stroke="#808080" stroke-width="1" vector-effect="non-scaling-stroke" stroke-dasharray="3 2"';
 const tr=t=>t?` transform="${t}"`:'';
 /* Lora 14.12: each leg is ONE continuous stroke: the round part, then its straight line up to the oval (where it meets the body) */
 const LEGEND=w=>{const m=w.match(/M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/),x=+m[1],y1=+m[2],y2=+m[4],dx=Math.abs(x-(x<748.5?708:789)),dy=Math.sqrt(326*326-dx*dx),
   ye=y1>y2?839+dy:504-dy;return ` L${x},${ye.toFixed(1)}`};
 const WHC=WH.map((d,i)=>{const e=WIN[i].match(/L([\d.]+),([\d.]+)/);return d+` L${e[1]},${e[2]} Z`});
 const EARP=e=>`<path d="${e.d}"${tr(e.t)}`;
 let defs=grad+grad.replace('id="wsg"','id="wsgM"').replace('x1="211"','x1="1286"').replace('x2="1362"','x2="135"');
 WHC.forEach((d,i)=>{defs+=`<clipPath id="wcw${i}"><path d="${d}"/></clipPath>`});
 defs+=`<clipPath id="wcAll"><path d="${BODY}"/>${WHC.map(d=>`<path d="${d}"/>`).join('')}</clipPath>`;
 defs+=`<mask id="wmBody" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/>${WHC.map((d,i)=>`<path class="mbw" d="${d}" fill="#000" opacity="0"/>`).join('')}</mask>`;
 defs+=`<mask id="wmOut" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/><path d="${BODY}" fill="#000"/>${WHC.map(d=>`<path d="${d}" fill="#000"/>`).join('')}</mask>`;
 defs+=`<mask id="wmNoBody" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/><path d="${BODY}" fill="#000"/></mask>`;
 defs+=`<mask id="wmFill" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/></mask>`;
 /* Lora 14.12: after the dashes go, ONE closed silhouette of the whole figure (outer contour of ears + body + 4 legs), symmetric */
 defs+=`<mask id="wmSB" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/>${WHC.map(d=>`<path d="${d}" fill="#000"/>`).join('')}${EARS.map(e=>EARP(e)+' fill="#000"/>').join('')}</mask>`;
 defs+=`<mask id="wmSW" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/><path d="${BODY}" fill="#000"/>${EARS.map(e=>EARP(e)+' fill="#000"/>').join('')}</mask>`;
 defs+=`<mask id="wmNW" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/>${WHC.map(d=>`<path d="${d}" fill="#000"/>`).join('')}</mask>`;
 EARS.forEach((e,k)=>{defs+=`<clipPath id="wce${k}">${EARP(e)}/></clipPath>`});
 defs+=`<mask id="wmNE" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="6000" height="6000"><rect x="-2000" y="-2000" width="6000" height="6000" fill="#fff"/>${EARS.map(e=>EARP(e)+' fill="#000"/>').join('')}</mask><clipPath id="wcE">${EARS.map(e=>EARP(e)+'/>').join('')}</clipPath>`;
 const fills=`<g class="wfill" mask="url(#wmFill)">`+
   EARS.map(e=>`<path d="${e.d}"${tr(e.t)} fill="url(#${e.t?'wsgM':'wsg'})"/>`).join('')+WHC.map(d=>`<path d="${d}" fill="url(#wsg)"/>`).join('')+
   `<path d="${BODY}" fill="url(#wsg)"/><circle cx="622.7" cy="542.8" r="50.5" fill="#fff"/><circle cx="874.3" cy="542.8" r="50.5" fill="#fff"/><circle cx="748.5" cy="691" r="82" fill="#fff"/><circle cx="748.5" cy="691" r="41" fill="url(#wsg)"/></g>`;
 const lines=`<g class="wln">`+
   `<path class="l-body" d="${BODY}" ${LN} mask="url(#wmBody)" pathLength="1"/>`+
   WH.map((d,i)=>`<g class="leg" data-i="${i}"><path class="l-wh" d="${d+LEGEND(WIN[i])}" ${LN} pathLength="1"/><g class="l-wig"></g><g class="leg-out" opacity="0" mask="url(#wmNE)"><path d="${d+LEGEND(WIN[i])}" ${LN}/></g>`+
     `<g class="d d-leg" opacity="0" clip-path="url(#wcE)"><g mask="url(#wmNoBody)"><path d="${d+LEGEND(WIN[i])}" ${DL}/></g></g>`+
     `</g>`).join('')+
   EARS.map(e=>`<g class="earg"><path class="l-ear" d="${e.d}"${tr(e.t)} ${LN} pathLength="1"/><g class="eo" mask="url(#wmOut)" opacity="0"><path d="${e.d}"${tr(e.t)} ${LN}/></g>`+
     `<g class="d d-ear" clip-path="url(#wcAll)" opacity="0"><path d="${e.d}"${tr(e.t)} ${DL}/></g></g>`).join('')+
   `<g class="sil" opacity="0"><path class="s-body" d="${BODY}" ${LN} mask="url(#wmSB)"/>`+EARS.map((e,k)=>`<g class="s-bie" clip-path="url(#wce${k})"><path d="${BODY}" ${LN} mask="url(#wmNW)"/></g>`).join('')+
     WHC.map((d,i)=>`<path class="s-wh" d="${d}" ${LN} mask="url(#wmSW)"/>`).join('')+EARS.map(e=>`<g class="s-ear" mask="url(#wmOut)">${EARP(e)} ${LN}/></g>`).join('')+`</g>`+
   `<circle class="l-face" cx="622.7" cy="542.8" r="50.5" ${LN} pathLength="1"/><circle class="l-face" cx="874.3" cy="542.8" r="50.5" ${LN} pathLength="1"/><circle class="l-face" cx="748.5" cy="691" r="82" ${LN} pathLength="1"/><circle class="l-face" cx="748.5" cy="691" r="41" ${LN} pathLength="1"/></g>`;
 svg.innerHTML=W.defs.replace('</defs>',defs+'</defs>')+grid+fills+lines+
  `<g class="wmg" transform="matrix(${K} 0 0 ${K} ${WX.toFixed(2)} ${WY})">${W.word.map(p=>'<g class="lt">'+p+'</g>').join('')}</g>`;
 {/* Lora 14.12: the wordmark sits ON the grid: x-height = 8 cells (top of the w and baseline on thick lines), centred under the robot (ends land on cell lines) */
  const wm=svg.querySelector('.wmg'),bb=wm.getBBox(),K2=8*C/48.84,yb=Y0+3*M,cx=X0+3.5*M;
  wm.setAttribute('transform',`matrix(${K2} 0 0 ${K2} ${(cx-K2*(bb.x+bb.width/2)).toFixed(2)} ${(yb-K2*257.46).toFixed(2)})`)}
 const q=s=>svg.querySelector(s),qa=s=>[...svg.querySelectorAll(s)];
 const LT=qa('.lt path');LT.forEach(p=>{p.setAttribute('stroke','#808080');p.setAttribute('stroke-width','1');p.setAttribute('vector-effect','non-scaling-stroke')});
 const DRAW=qa('[pathLength]'),DASH=qa('.wln .d'),LEGS=qa('.leg'),EARG=qa('.earg'),MBW=qa('.mbw'),FRV=q('.frv'),WLN=q('.wln');
 const fin=()=>{g.set(DRAW,{attr:{'stroke-dasharray':'1 0'}});g.set(WLN,{opacity:0});g.set(q('.wfill'),{opacity:1});g.set(LT,{fillOpacity:1,strokeOpacity:0})};
 if(!g||RM){if(g)fin();document.querySelector('.whd .replay2').hidden=true;return}
 let tl;
 function build(){tl&&tl.kill();
  g.set(qa('.wln path,.wln circle'),{attr:{stroke:'#808080','stroke-width':1}});g.set(DRAW,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});g.set(DASH,{opacity:0});g.set(MBW,{opacity:0});g.set(WLN,{opacity:1});
  g.set(qa('.eo'),{opacity:0});g.set(qa('.l-wh,.l-wig'),{opacity:1});g.set(qa('.l-ear'),{opacity:1});g.set(q('.wfill'),{opacity:0});g.set(q('.sil'),{opacity:0});g.set(qa('.sil > *'),{opacity:1});g.set(qa('.l-body'),{opacity:1});g.set(qa('.leg-out'),{opacity:0});g.set(LT,{fillOpacity:0,strokeOpacity:0,attr:{stroke:'#808080','stroke-width':1}});
  tl=g.timeline({defaults:{ease:'power1.inOut'}});
  const dr=(el,t,d)=>tl.to(el,{attr:{'stroke-dashoffset':0},duration:d,ease:'power1.inOut'},t);
  dr(q('.l-body'),.2,1.8);                                                  // 1 the oval, one closed even line
  let t=2.2;
  [1,3,0,2].forEach(i=>{const L=LEGS[i];                                    // 2 legs one by one: lower left, lower right, then upper left, upper right
    tl.to(L.querySelector('.l-wh'),{attr:{'stroke-dashoffset':0},duration:1.7,ease:'sine.inOut'},t);   // one even stroke, round part and straight closing line alike
    tl.to(MBW[i],{opacity:1,duration:.6},t+1.6);   // the covered piece of the oval hides under the leg (no dashes at the lower legs)
    t+=1.8});
  EARG.forEach((E,k)=>{const UL=LEGS[k?2:0];dr(E.querySelector('.l-ear'),t,1.4);   // 3 the toothed wheel, whole
    tl.set(E.querySelector('.eo'),{opacity:1},t+1.5).to(E.querySelector('.l-ear'),{opacity:0,duration:.5},t+1.5).to(E.querySelector('.d-ear'),{opacity:1,duration:.5},t+1.5)  // its teeth inside the body turn dashed
      .set(UL.querySelector('.leg-out'),{opacity:1},t+1.5).to(UL.querySelector('.l-wh'),{opacity:0,duration:.5},t+1.5).to(UL.querySelector('.d-leg'),{opacity:1,duration:.5},t+1.5);   // the upper leg turns dashed only inside the toothed circle, solid outside it
    t+=1.8});
  tl.to(qa('.l-face'),{attr:{'stroke-dashoffset':0},duration:.6,stagger:.15},t);t+=1.1;   // 4 the face
  tl.to(LT,{strokeOpacity:1,duration:.6,stagger:.08},t);t+=1;               // the wordmark, as an outline
  const ER=[EARG[0].querySelector('.d-ear'),LEGS[0].querySelector('.d-leg'),EARG[1].querySelector('.d-ear'),LEGS[2].querySelector('.d-leg')];
  /* 5 the outline becomes ONE silhouette (same lines, now cut exactly where the shapes overlap), then the dashes are erased one by one:
       an ear's dashes go with the piece of oval inside that ear; an upper leg's dashes go while its outer part comes back as a solid line */
  const SL=q('.sil'),SBIE=qa('.s-bie'),SWH=qa('.s-wh');
  tl.set(SL,{opacity:1},t).set(qa('.l-body,.leg .l-wh,.eo,.leg-out'),{opacity:0},t);
  [[ER[0],SBIE[0]],[ER[1]],[ER[2],SBIE[1]],[ER[3]]].forEach(([d,b,w],k)=>{const tk=t+k*.35;
    tl.to(d,{opacity:0,duration:.45},tk);if(b)tl.to(b,{opacity:0,duration:.45},tk);if(w)tl.to(w,{opacity:1,duration:.45},tk)});
  t+=ER.length*.35+.5;
  const SIL=qa('.wln path:not(.d path):not(.d),.wln circle');
  tl.to(SIL,{attr:{stroke:'#ffffff','stroke-width':2.2},duration:.9},t)       // 6 the lines turn white and a little thicker
    .to(LT,{attr:{stroke:'#ffffff','stroke-width':2.2},duration:.9},t)
    .to(q('.wfill'),{opacity:1,duration:1.3},t+.1)                          //   while the colour fills the whole figure at once
    .to(LT,{fillOpacity:1,duration:1.1,stagger:.05},t+.2);t+=1.9;
  tl.to(WLN,{opacity:0,duration:1},t).to(LT,{strokeOpacity:0,duration:1},t);   // 7 the white lines go
  tl.timeScale(3);   // Lora 14.12: everything draws 3x faster
  return tl}
 build().pause(0);let played=false;const go=()=>{played=true;tl.eventCallback('onComplete',()=>document.querySelector('.whd .replay2').classList.add('on'));tl.play(0)};
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!played)go();else if(!e.isIntersecting&&played){played=false;build().pause(0)}},{threshold:.4}).observe(S);
 document.querySelector('.whd .replay2').onclick=()=>{build()};
});
