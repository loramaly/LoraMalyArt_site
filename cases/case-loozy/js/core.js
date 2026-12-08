/* Loozy case: shared behaviour. Back button, reveal, pour bands, video controls, lightbox, slogans, Loozy alive. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ICO={
  play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
  mute:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  sound:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  plus:'<svg viewBox="0 0 24 24" class="pl" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'};

/* back button: <body data-n="3"> */
const n=document.body.dataset.n;
if(n){const a=document.createElement('a');a.className='back';a.href='../index.html';a.innerHTML=`← <b>${n}</b><span> · All designs</span>`;a.setAttribute('aria-label','Design '+n+', back to all designs');document.body.appendChild(a)}

/* reveal + pour */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
/* checked by position: a clip-path on a band hides it (and what is inside) from IntersectionObserver */
const pours=$$('.rv,.pour,.wipe');const pc=()=>{for(const el of pours){if(el.classList.contains('in'))continue;const r=el.getBoundingClientRect();if(RM||r.top<innerHeight*.9&&r.bottom>0)el.classList.add('in')}};
addEventListener('scroll',pc,{passive:true});addEventListener('resize',pc);pc();

/* videos: play while on screen, pause when away; muted by default; play/pause + sound buttons */
$$('.vid').forEach(w=>{const v=w.querySelector('video');if(!v)return;v.muted=true;v.playsInline=true;v.loop=w.dataset.loop!=='0';v.preload='metadata';
  const bar=w.querySelector('.vc')||(()=>{const b=document.createElement('div');b.className='vc';w.appendChild(b);return b})();
  const pp=document.createElement('button');pp.setAttribute('aria-label','Pause');bar.appendChild(pp);
  let snd=null;if(w.dataset.sound!=null){snd=document.createElement('button');snd.setAttribute('aria-label','Sound on');bar.appendChild(snd)}
  let user=false;const sync=()=>{pp.innerHTML=v.paused?ICO.play:ICO.pause;pp.setAttribute('aria-label',v.paused?'Play':'Pause');if(snd){snd.innerHTML=v.muted?ICO.mute:ICO.sound;snd.setAttribute('aria-label',v.muted?'Sound on':'Sound off')}};
  pp.onclick=()=>{user=true;v.paused?v.play():v.pause()};
  if(snd)snd.onclick=()=>{v.muted=!v.muted;if(!v.muted&&v.paused)v.play();sync()};
  v.addEventListener('play',sync);v.addEventListener('pause',sync);v.addEventListener('volumechange',sync);sync();
  new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!user&&!RM)v.play().catch(()=>{})}else{if(!v.paused)v.pause();user=false}},{threshold:.35}).observe(w);
});

/* lightbox: images open in the page, never as a bare file */
const lb=document.createElement('div');lb.id='lb';lb.innerHTML='<img alt=""><button type="button">Close ✕</button>';document.body.appendChild(lb);
const close=()=>lb.classList.remove('on');lb.onclick=e=>{if(e.target!==lb.querySelector('img'))close()};addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{const t=e.target.closest('[data-lb]');if(!t)return;e.preventDefault();lb.querySelector('img').src=t.dataset.lb||t.src||t.querySelector('img')?.src;lb.classList.add('on')});

/* slogans: <div data-slogans></div> (optional data-only="Hero,Billboard") */
$$('[data-slogans]').forEach(box=>{const only=(box.dataset.only||'').split(',').filter(Boolean);
  box.classList.add('slog');box.innerHTML=(window.LZ_SLOGANS||[]).filter(s=>!only.length||only.some(o=>s.use.includes(o))).map(s=>`<details><summary><span class="en">${s.en}</span><span class="hb" lang="he">${s.he}</span><span class="use">${s.use}</span>${ICO.plus}</summary><p class="why">${s.note} <span class="mut">Source: ${s.src}.</span></p></details>`).join('')});

/* icons: <div data-icons="a,b,c"></div> renders the app's real icon set */
$$('[data-icons]').forEach(box=>{const I=window.LZ_ICONS||{};const keys=box.dataset.icons?box.dataset.icons.split(','):Object.keys(I);box.innerHTML=keys.filter(k=>I[k]).map(k=>`<figure><span>${I[k]}</span><figcaption>${k}</figcaption></figure>`).join('')});

/* ---------- Loozy, alive ----------
   Ported from ~/Documents/loozy-promo/src/index5.src.html (the film): same moves, eases and timings,
   played as an endless loop instead of a fixed timeline. <div class="lz" data-alive></div> */
let uid=0;
function mascot(el){const id='m'+(++uid);const s=(window.LZ_MASCOT||'').replace(/id="(lz[a-z0-9]*)"/g,`id="$1${id}"`).replace(/url\(#lzring\)/g,`url(#lzring${id})`);
  el.innerHTML=`<div class="shd"></div><div class="lzj"><div class="lzr"><div class="lzi"><div class="lzb"><svg viewBox="19 22 64 68" fill="none" stroke-linecap="round" stroke-linejoin="round">${s}</svg></div></div></div></div>`;return id}
window.LZ_alive=function(el){const id=mascot(el);const q=s=>el.querySelector(s);const g=window.gsap;if(!g||RM||el.dataset.alive==='still')return;
  const J=q('.lzj'),R=q('.lzr'),I=q('.lzi'),B=q('.lzb'),EY=q('#lzeyes'+id),P=q('#lzp'+id),WK=q('#lzwk'+id),S1=q('#lzs1'+id),S2=q('#lzs2'+id),SH=q('.shd');
  const k=(el.offsetWidth||200)/200; // film moves are in px for a 200px Loozy
  g.set(B,{transformOrigin:'50% 100%'});// sparkles live on their own layer: they follow Loozy softly, but do not hop or flip with him
  const NS='http://www.w3.org/2000/svg',SX=document.createElement('div');SX.className='lzsx';SX.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:2';
  const SV=document.createElementNS(NS,'svg');SV.setAttribute('viewBox','19 22 64 68');SV.style.cssText='width:100%;height:100%;overflow:visible;display:block';SX.appendChild(SV);el.appendChild(SX);
  const D=[];[[S1,-21,19],[S2,-27,-5.5]].forEach(([s,dx,dy])=>{if(!s)return;const dr=document.createElementNS(NS,'g'),w=document.createElementNS(NS,'g');w.setAttribute('transform','translate('+dx+' '+dy+')');dr.appendChild(w);w.appendChild(s);SV.appendChild(dr);D.push(dr)}); // same jumps, centred closer to Loozy
  // a slow drift of their own
  D.forEach((d,i)=>g.to(d,{x:i?-1.6:1.8,y:i?1.4:-2,duration:1.7+i*.6,ease:'sine.inOut',yoyo:true,repeat:-1}));
  // follow the ring with a lag: position and size, never the spin
  {const MS=q('.lzb svg');let r0=null,cx=0,cy=0,cs=1;g.ticker.add(()=>{if(!MS||!SX.isConnected)return;const m=MS.getScreenCTM();if(!m)return;const e=el.getBoundingClientRect(),p=new DOMPoint(50,56).matrixTransform(m),mx=p.x-e.x,my=p.y-e.y,sc=Math.hypot(m.a,m.b);if(!r0)r0={x:mx,y:my,s:sc};
   const tx=(mx-r0.x)*.75,ty=(my-r0.y)*.75,ts=1+(sc/r0.s-1)*.6;cx+=(tx-cx)*.09;cy+=(ty-cy)*.09;cs+=(ts-cs)*.12;SX.style.transform='translate('+cx.toFixed(2)+'px,'+cy.toFixed(2)+'px) scale('+cs.toFixed(4)+')'})}
   g.set([S1,S2],{transformOrigin:'50% 50%',transformBox:'fill-box'});
  g.to(I,{y:-10*k,scaleY:1.035,duration:.85,ease:'sine.inOut',yoyo:true,repeat:-1,transformOrigin:'50% 100%'});
  let ROT=0;const tl=()=>g.timeline();
  const shadow=(t,up,d)=>t.to(SH,{scaleX:up?.62:1,opacity:up?.55:1,duration:d,ease:up?'power2.out':'power2.in'},'<');
  const squash=(t,at,kk=1)=>{t.to(B,{scaleX:1+.18*kk,scaleY:1-.18*kk,duration:.09,ease:'power2.out'},at);t.to(B,{scaleX:1,scaleY:1,duration:.65,ease:'elastic.out(1,0.38)'},at+.09)};
  const blink=(t,at)=>t.fromTo(EY,{scaleY:1},{scaleY:.08,duration:.07,ease:'power1.in',yoyo:true,repeat:1,transformOrigin:'50% 50%',immediateRender:false},at);
  const M={
   hop(){const t=tl();squash(t,0,.6);t.to(J,{y:-46*k,duration:.2,ease:'power2.out'},.08);shadow(t,1,.2);t.to(J,{y:0,duration:.24,ease:'power2.in'},.28);shadow(t,0,.24);squash(t,.52,.5);return t},
   double(){const t=tl();t.add(M.hop(),0);t.add(M.hop(),.5);blink(t,.42);return t},
   wiggle(){const t=tl();t.to(B,{rotation:-16,duration:.14,ease:'power2.out'},0);t.to(B,{rotation:12,duration:.18,ease:'power2.inOut'},.14);t.to(B,{rotation:0,duration:.55,ease:'elastic.out(1,0.45)'},.32);return t},
   turn(){const t=tl();t.to(B,{scaleX:-1,duration:.18,ease:'power2.in'},0);t.to(B,{scaleX:1,duration:.4,ease:'back.out(2)'},.18);return t},
   puff(){const t=tl();t.to(B,{scaleX:1.16,scaleY:1.16,duration:.28,ease:'power2.out'},0);t.to(B,{scaleX:1,scaleY:1,duration:.7,ease:'elastic.out(1,0.35)'},.34);blink(t,.3);return t},
   tilt(){const t=tl();t.to(B,{rotation:-14,duration:.3,ease:'back.out(2)'},0);t.to(P,{x:1.2,y:-.6,duration:.25,ease:'power2.out'},0);t.to(B,{rotation:0,duration:.5,ease:'back.out(2)'},.9);t.to(P,{x:0,y:0,duration:.3,ease:'power2.inOut'},.9);return t},
   spin(){const t=tl();ROT+=360;t.to(R,{rotation:ROT,duration:.6,ease:'back.out(1.4)'},0);t.to(J,{y:-30*k,duration:.3,ease:'power2.out'},0);shadow(t,1,.3);t.to(J,{y:0,duration:.3,ease:'power2.in'},.3);shadow(t,0,.3);squash(t,.6,.6);return t},
   salto(){const t=tl();t.to(B,{scaleX:.86,scaleY:1.16,duration:.12,ease:'power2.out'},0);t.to(J,{y:-110*k,duration:.36,ease:'power2.out'},.1);shadow(t,1,.36);t.to(J,{y:0,duration:.36,ease:'power2.in'},.46);shadow(t,0,.36);ROT-=360;t.to(R,{rotation:ROT,duration:.72,ease:'power1.inOut'},.1);blink(t,.36);squash(t,.82,1);return t},
   wink(){const t=tl();t.fromTo(WK,{opacity:0},{opacity:1,duration:.06,immediateRender:false},0);t.to(WK,{opacity:0,duration:.08},.42);t.fromTo(B,{rotation:0},{rotation:-7,duration:.15,yoyo:true,repeat:1,immediateRender:false},0);return t}
  };
  el.LZ=M; // sketches can call el.LZ.salto() etc.
  // his own sparkles twinkle (big one up right, small one down left)
  [[S1,0],[S2,.7]].forEach(([s,d])=>g.timeline({repeat:-1,delay:d,repeatDelay:.9}).fromTo(s,{scale:0,rotation:-30},{scale:1,rotation:20,duration:.28,ease:'back.out(2.4)'}).to(s,{scale:.75,duration:.3,ease:'sine.inOut',yoyo:true,repeat:1}).to(s,{scale:0,rotation:70,duration:.25,ease:'power2.in'},'+=.1'));
  // blinks
  (function bl(){g.delayedCall(2.2+Math.random()*2.4,()=>{const t=tl();blink(t,0);if(Math.random()<.3)blink(t,.22);bl()})})();
  // varied moves, never the same twice in a row
  const order=(el.dataset.moves||'hop,wiggle,puff,tilt,double,turn,spin,wink,salto').split(',');let last='';let vis=true;
  new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(el);
  (function nx(){g.delayedCall(1.5+Math.random()*1.4,()=>{if(vis&&!el.matches(':hover')){let m;do{m=order[Math.floor(Math.random()*order.length)]}while(m===last&&order.length>1);last=m;M[m]()}nx()})})();
  el.addEventListener('pointerenter',()=>M.puff());el.addEventListener('click',()=>M.salto());
};
const boot=()=>$$('.lz').forEach(el=>{if(!el.dataset.done){el.dataset.done=1;window.LZ_alive(el)}});
if(window.gsap)boot();else addEventListener('load',boot);
})();
