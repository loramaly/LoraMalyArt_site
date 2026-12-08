/* Shared parts for sketches 17–19: videos you can stop and unmute, the site's line-drawn icons,
   the wordmark construction, soft reveals and poured colour bands. */
(function(){
const io=(el,fn,th=.3)=>new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting,e)),{threshold:th}).observe(el);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const I={play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>',
 off:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
 on:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'};

/* videos: play while on screen, stop when you scroll away; pause/play and sound buttons sit inside the video's own corner */
document.querySelectorAll('figure.vb').forEach(f=>{const v=f.querySelector('video');v.muted=true;v.playsInline=true;v.loop=true;
  const c=document.createElement('div');c.className='vctl';c.innerHTML=`<button class="vpp" aria-label="Pause">${I.pause}</button>`+(f.hasAttribute('data-snd')?`<button class="sd" aria-label="Sound on">${I.off}</button>`:'');if(f.hasAttribute('data-snd')){c.classList.add('out');f.after(c)}else f.appendChild(c);
  const pp=c.querySelector(".vpp"),sd=c.querySelector('.sd');let user=false;
  const set=()=>{pp.innerHTML=v.paused?I.play:I.pause;pp.ariaLabel=v.paused?'Play':'Pause';if(sd){sd.innerHTML=v.muted?I.off:I.on;sd.ariaLabel=v.muted?'Sound on':'Sound off'}};
  pp.onclick=e=>{e.stopPropagation();if(v.paused){user=false;v.play()}else{user=true;v.pause()}};
  if(sd)sd.onclick=e=>{e.stopPropagation();v.muted=!v.muted;if(!v.muted){document.querySelectorAll('figure.vb video').forEach(o=>{if(o!==v)o.muted=true});v.play()}};
  v.addEventListener('play',set);v.addEventListener('pause',set);v.addEventListener('volumechange',()=>{document.querySelectorAll('figure.vb').forEach(ff=>{const s=ff.querySelector('.sd'),vv=ff.querySelector('video');if(s){s.innerHTML=vv.muted?I.off:I.on}})});
  if(!reduce)io(f,on=>{if(on&&!user){v.preload='auto';v.play().catch(()=>{})}else if(!on){v.pause()}},.25);set()});

/* icons from the Critera site: every shape draws itself (850ms, 60ms apart), then the icon floats */
if(window.CI)document.querySelectorAll('.ic[data-ic]').forEach((s,n)=>{const m=CI[s.dataset.ic];if(!m)return;s.innerHTML=m;const svg=s.firstElementChild;svg.removeAttribute('class');svg.classList.add('arena-icon');
  [...svg.children].forEach((ch,i)=>{ch.setAttribute('pathLength','1');ch.style.setProperty('--i',i)});
  if(reduce){svg.classList.add('done');return}
  io(s,on=>{if(on&&!svg.classList.contains('is-drawing')){svg.classList.add('is-drawing');setTimeout(()=>svg.classList.add('drift'),900+svg.children.length*60)}},.5);
  s.addEventListener('mouseenter',()=>{svg.classList.remove('is-drawing');void svg.offsetWidth;svg.classList.add('is-drawing')})});

/* soft reveal */
document.querySelectorAll('[data-r]').forEach(el=>{if(reduce){el.classList.add('in');return}io(el,on=>{if(on)el.classList.add('in')},.18)});

/* the wordmark is drawn, not typed: guides over Lora's own paths */
const WM=document.querySelectorAll('.wmc');
if(WM.length)fetch('../round1/media/logo/logo-critera-ai.svg').then(r=>r.text()).then(t=>{
  const d=new DOMParser().parseFromString(t,'image/svg+xml').documentElement;const paths=[...d.querySelectorAll('path')].map(p=>p.getAttribute('d'));
  WM.forEach(w=>{const dark=w.classList.contains('dk');const ink=dark?'#fff':'#6F5EEA',g=dark?'rgba(255,255,255,.8)':'#FF00C8',g2=dark?'rgba(255,255,255,.35)':'rgba(29,27,46,.28)';
    const C=(cx,cy,r,i,lab)=>`<circle class="gd" style="--i:${i}" pathLength="1" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${g}" stroke-width=".09"/><circle class="gp" style="--i:${i}" cx="${cx}" cy="${cy}" r=".16" fill="${g}"/>`;
    const H=(y,i)=>`<path class="gd" style="--i:${i}" pathLength="1" d="M26 ${y}H103" stroke="${g2}" stroke-width=".06" stroke-dasharray=".4 .3"/>`;
    w.innerHTML=`<svg viewBox="26 12.2 77 16.3" role="img" aria-label="Critera.ai wordmark with its construction">
      ${H(26.9,0)}${H(17.9,1)}${H(15.0,2)}
      ${paths.map((d,i)=>`<path class="lt" style="--i:${i}" d="${d}" fill="${ink}"/>`).join('')}
      ${C(34.0,20.98,5.97,3)}${C(60.95,22.25,4.3,4)}${C(78.2,22.28,4.71,5)}${C(91.64,22.23,4.71,6)}
      ${C(40.97,20.47,2.52,7)}${C(70.2,20.36,2.52,8)}${C(52.69,24.31,2.56,9)}
    </svg>`;
    if(reduce){w.classList.add('in');return}io(w,on=>{if(on)w.classList.add('in')},.4)})});

/* colour poured in: bands fill from the top edge down, one after the other */
document.querySelectorAll('.pour').forEach(el=>{if(reduce){el.classList.add('in');return}io(el,on=>{if(on)el.classList.add('in')},.25)});

/* the bottle: cap twists off, rolls away, comes back and closes; loops while on screen */
document.querySelectorAll('.bottle').forEach(b=>{if(reduce)return;io(b,on=>b.classList.toggle('run',on),.3)});

/* lightbox for images */
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><button aria-label="Close">×</button>';document.body.appendChild(lb);
lb.onclick=()=>lb.classList.remove('on');document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
document.querySelectorAll('[data-zoom]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lb.querySelector('img').src=a.dataset.zoom||a.querySelector('img').src;lb.classList.add('on')}));
})();
