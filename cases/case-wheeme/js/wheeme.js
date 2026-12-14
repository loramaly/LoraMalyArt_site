/* Wheeme case: the logo drawn on its construction grid (same idea and timing as the Loozy drawing), and the pattern made from the mark */
addEventListener('DOMContentLoaded',()=>{
 const W=window.WH,g=window.gsap,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* ---- pattern ---- */
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 document.querySelectorAll('.ptn').forEach((s,k)=>{
  const n=+s.dataset.n,cell=100,cols=n,rows=Math.round(n*3/4),id='pm'+k;
  s.setAttribute('viewBox',`0 0 ${cols*cell} ${rows*cell}`);s.setAttribute('preserveAspectRatio','xMidYMid slice');
  let h=W.defs.replace(/id="wl([mw])"/g,`id="wl$1${k}"`)+`<symbol id="${id}" viewBox="99 0 200 182">${W.mark.replace(/url\(#wlm\)/g,`url(#wlm${k})`)}</symbol>`;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=[0,90,180,270][Math.floor(rnd()*4)],x=c*cell+cell/2,y=r*cell+cell/2,sz=cell*.42;
   h+=`<use href="#${id}" x="${x-sz/2}" y="${y-sz*.455}" width="${sz}" height="${sz*.91}" transform="rotate(${a} ${x} ${y})"/>`}
  s.innerHTML=h});
 /* ---- drawing ---- */
 const svg=document.getElementById('wdg'),S=document.querySelector('.whd');if(!svg||!S)return;
 const P=30.752,X0=14.70,Y0=28.19,xa=-70,xb=453,ya=-40,yb=304;
 let gmi='',gma='';
 for(let x=X0-P*4;x<xb;x+=P/8){if(x<xa)continue;const maj=Math.abs(((x-X0)/P)-Math.round((x-X0)/P))<1e-3;(maj?(gma+=`<line x1="${x.toFixed(2)}" y1="${ya}" x2="${x.toFixed(2)}" y2="${yb}"/>`):(gmi+=`<line x1="${x.toFixed(2)}" y1="${ya}" x2="${x.toFixed(2)}" y2="${yb}"/>`))}
 for(let y=Y0-P*3;y<yb;y+=P/8){if(y<ya)continue;const maj=Math.abs(((y-Y0)/P)-Math.round((y-Y0)/P))<1e-3;(maj?(gma+=`<line x1="${xa}" y1="${y.toFixed(2)}" x2="${xb}" y2="${y.toFixed(2)}"/>`):(gmi+=`<line x1="${xa}" y1="${y.toFixed(2)}" x2="${xb}" y2="${y.toFixed(2)}"/>`))}
 const fade='<radialGradient id="wdf" cx="191" cy="128" r="250" gradientUnits="userSpaceOnUse"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="wdfm" maskUnits="userSpaceOnUse" x="-80" y="-60" width="560" height="400"><rect x="-80" y="-60" width="560" height="400" fill="url(#wdf)"/></mask>';
 const gl=(y,d)=>`<line class="gw${d?' dsh':''}" x1="-14" y1="${y}" x2="397" y2="${y}"/>`;
 svg.innerHTML=W.defs.replace('</defs>',fade+'</defs>')+
  `<g class="grid" mask="url(#wdfm)"><g class="gmi">${gmi}</g><g class="gma">${gma}</g></g>`+
  `<g class="sch" transform="translate(73.03 -19.81) scale(0.168282)">${W.schema}</g>`+
  `<g class="mk">${W.mark}</g>`+
  `<g class="gwg">${gl(191,0)}${gl(208.62,1)}${gl(257.46,1)}</g>`+
  `<g class="wmg">${W.word.map(p=>'<g class="lt">'+p.replace('#8D278B','#fff')+'</g>').join('')}</g>`;
 const q=s=>svg.querySelector(s),qa=s=>[...svg.querySelectorAll(s)];
 const GR=q('.grid'),SOL=qa('.sch .solid path,.sch .solid circle'),HID=q('.sch .hidden'),MK=q('.mk'),GW=qa('.gw'),LT=qa('.lt'),SCH=q('.sch');
 SOL.forEach(e=>e.setAttribute('pathLength','1'));
 const fin=()=>{g.set(GR,{opacity:1});g.set(SOL,{attr:{'stroke-dasharray':'1 0','stroke-dashoffset':0}});g.set(HID,{opacity:1});g.set(SCH,{opacity:.28});g.set(MK,{opacity:1,scale:1});g.set(GW,{opacity:.8,attr:{x2:397}});g.set(LT,{opacity:1,y:0})};
 if(!g||RM){if(g)fin();document.querySelector('.whd .replay2').hidden=true;return}
 let tl;
 const by=c=>qa('.sch .solid .'+c);
 function build(){tl&&tl.kill();
  g.set(GR,{opacity:0});g.set(SCH,{opacity:1});
  g.set(SOL,{attr:{'stroke-dasharray':'1 1','stroke-dashoffset':1}});g.set(HID,{opacity:0});
  g.set(MK,{opacity:0,scale:.94,svgOrigin:'198.8 91'});
  g.set(GW,{opacity:.8,attr:{x2:-14}});g.set(LT,{opacity:0,y:6});
  tl=g.timeline({defaults:{ease:'sine.inOut'}});
  tl.to(GR,{opacity:1,duration:.7},0)
    .to(by('body'),{attr:{'stroke-dashoffset':0},duration:.9},.4)                 // the body
    .to(by('wheel'),{attr:{'stroke-dashoffset':0},duration:.8,stagger:.12},1.1)    // the four wheels
    .to(by('wheel-in'),{attr:{'stroke-dashoffset':0},duration:.4,stagger:.06},1.6)
    .to(by('ear'),{attr:{'stroke-dashoffset':0},duration:.9,stagger:.15},1.9)      // the toothed wheels: ears
    .to(by('eye'),{attr:{'stroke-dashoffset':0},duration:.4,stagger:.15},2.7)      // buttons: eyes
    .to(by('nose'),{attr:{'stroke-dashoffset':0},duration:.45,stagger:.12},3.1)    // and the nose
    .to(HID,{opacity:1,duration:.6},3.4)                                           // hidden lines, dashed
    .to(MK,{opacity:1,scale:1,duration:.9,ease:'power3.out'},4.1)                 // the mark fills in colour
    .to(SCH,{opacity:.28,duration:.7},4.3);
  GW.forEach((l,i)=>tl.to(l,{attr:{x2:397},duration:.8},5.0+i*.12));
  tl.to(LT,{opacity:1,y:0,duration:.6,ease:'power3.out',stagger:.07},5.5);
  return tl}
 build().pause(0);let played=false;const go=()=>{played=true;tl.eventCallback('onComplete',()=>document.querySelector('.whd .replay2').classList.add('on'));tl.play(0)};
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!played)go();else if(!e.isIntersecting&&played){played=false;build().pause(0)}},{threshold:.4}).observe(S);
 document.querySelector('.whd .replay2').onclick=()=>{build()};
});
