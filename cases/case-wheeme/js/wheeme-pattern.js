/* Wheeme pattern with life (Lora 14.12): one full-width band, icons in different turns and mirrors.
   EVERY icon has its own small move and does it on its own spot (it never travels away), each at its own random moment,
   again and again while the band is on screen; the mouse (or a tap) on an icon plays its move at once.
   Moves: rock, hop, tilted hop, peek, nudge left, nudge right, spin, massage shake, walk (legs), ear twitch. */
addEventListener('DOMContentLoaded',()=>{
 const W=window.WH,svg=document.querySelector('.ptn[data-motion]');if(!W||!svg)return;
 const NS='http://www.w3.org/2000/svg',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const t=document.createElementNS(NS,'g');t.innerHTML=W.schema;
 const gd=e=>e.getAttribute('d'),BODY=gd(t.querySelector('.solid .body'));
 const WH=[...t.querySelectorAll('.solid .wheel')].map(gd),WIN=[...t.querySelectorAll('.solid .wheel-in')].map(gd);
 const EARS=[...t.querySelectorAll('.solid .ear')].map(e=>({d:gd(e),t:e.getAttribute('transform')||''}));
 const WHC=WH.map((d,i)=>{const e=WIN[i].match(/L([\d.]+),([\d.]+)/);return d+` L${e[1]},${e[2]} Z`});
 const grad='<linearGradient id="wpg" x1="211" y1="1160" x2="1362" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#F096BB"/><stop offset=".24" stop-color="#F198B5"/><stop offset=".51" stop-color="#F4A489"/><stop offset=".76" stop-color="#F9BE79"/><stop offset="1" stop-color="#FFE081"/></linearGradient>';
 const defs=grad+grad.replace('id="wpg"','id="wpgM"').replace('x1="211"','x1="1286"').replace('x2="1362"','x2="135"');
 /* the figure part by part, each part a shared definition, so every icon can move its own parts */
 const PARTS=`<path id="wpB" d="${BODY}" fill="url(#wpg)"/>`+EARS.map((e,i)=>`<g id="wpE${i}"><path d="${e.d}"${e.t?` transform="${e.t}"`:''} fill="url(#${e.t?'wpgM':'wpg'})"/></g>`).join('')+
  WHC.map((d,i)=>`<path id="wpL${i}" d="${d}" fill="url(#wpg)"/>`).join('')+
  `<g id="wpF"><circle cx="622.7" cy="542.8" r="50.5" fill="#fff"/><circle cx="874.3" cy="542.8" r="50.5" fill="#fff"/><circle cx="748.5" cy="691" r="82" fill="#fff"/><circle cx="748.5" cy="691" r="41" fill="url(#wpg)"/></g>`;
 const FIG=`<g class="fig">`+EARS.map((e,i)=>`<use class="pe pe${i}" href="#wpE${i}"/>`).join('')+WHC.map((d,i)=>`<use class="pl pl${i}" href="#wpL${i}"/>`).join('')+`<use href="#wpB"/><use href="#wpF"/></g>`;
 const FX=143.6,FY=107,FW=1214.3,FH=1154;
 const cols=+svg.dataset.c||16,rows=+svg.dataset.r||8,cell=100;
 svg.setAttribute('viewBox',`0 0 ${cols*cell} ${rows*cell}`);svg.setAttribute('preserveAspectRatio','xMidYMid slice');
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 /* Lora 14.12: every icon moves, each on its own spot (small, it never travels away) */
 const E='cubic-bezier(.45,0,.25,1)';
 const MV={
  rock:f=>a(f,'50% 100%',[0,-9,8,-4,2,0].map(d=>({transform:`rotate(${d}deg)`})),1300),
  hop:f=>a(f,'50% 100%',[{transform:'translateY(0) scale(1,1)'},{transform:'translateY(0) scale(1.07,.9)',offset:.2},{transform:'translateY(-8%) scale(.97,1.04)',offset:.5},{transform:'translateY(0) scale(1.07,.9)',offset:.8},{transform:'translateY(0) scale(1,1)'}],900),
  hop2:f=>a(f,'50% 100%',[{transform:'translateY(0) rotate(0)'},{transform:'translateY(-7%) rotate(-6deg)',offset:.3},{transform:'translateY(0) rotate(0)',offset:.55},{transform:'translateY(-4%) rotate(4deg)',offset:.78},{transform:'translateY(0) rotate(0)'}],1100),
  peek:f=>a(f,'50% 50%',[{transform:'rotate(0)'},{transform:'rotate(20deg)',offset:.3},{transform:'rotate(20deg)',offset:.6},{transform:'rotate(0)'}],1400),
  nudgeL:f=>a(f,'50% 50%',[{transform:'translateX(0)'},{transform:'translateX(-8%)',offset:.4},{transform:'translateX(-8%)',offset:.55},{transform:'translateX(0)'}],1300),
  nudgeR:f=>a(f,'50% 50%',[{transform:'translateX(0)'},{transform:'translateX(8%)',offset:.4},{transform:'translateX(8%)',offset:.55},{transform:'translateX(0)'}],1300),
  spin:f=>a(f,'50% 50%',[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],1500),
  shake:f=>a(f,'50% 50%',[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>({transform:i===0||i===11?'translate(0,0) rotate(0)':`translate(${i%2?2:-2}%,${i%3?1:-1}%) rotate(${i%2?3:-3}deg)`})),800,'linear'),
  walk:f=>[...f.querySelectorAll('.pl')].map((l,i)=>l.animate([0,1,2,3,4].map(j=>({transform:`rotate(${j===0||j===4?0:((j+i)%2?16:-16)}deg)`})),{duration:1100,easing:E})),
  ears:f=>[...f.querySelectorAll('.pe')].map((p,i)=>p.animate([0,1,2,3,4].map(j=>({transform:`rotate(${j%2?(i?24:-24):0}deg)`})),{duration:800,easing:E}))};
 function a(f,o,k,d,e){f.style.transformOrigin=o;return [f.animate(k,{duration:d,easing:e||E})]}
 const KINDS=Object.keys(MV);
 /* build: each icon its own turn, mirror and move; a move never repeats its left or upper neighbour */
 let h=`<defs>${defs}${PARTS}</defs>`;const grid=[];
 const sz=cell*.42,sh=sz*FH/FW;
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const an=[0,90,180,270][Math.floor(rnd()*4)],m=rnd()<.5?-1:1,x=c*cell+cell/2,y=r*cell+cell/2;
  let k;do{k=KINDS[Math.floor(rnd()*KINDS.length)]}while((c&&grid[r*cols+c-1]===k)||(r&&grid[(r-1)*cols+c]===k));grid.push(k);
  h+=`<g class="pw" data-mv="${k}" transform="rotate(${an} ${x} ${y}) translate(${x} ${y}) scale(${m} 1) translate(${-x} ${-y})"><rect x="${x-cell*.34}" y="${y-cell*.34}" width="${cell*.68}" height="${cell*.68}" fill="transparent"/>`+
   `<g transform="translate(${x-sz/2} ${y-sh/2}) scale(${sz/FW}) translate(${-FX} ${-FY})">${FIG}</g></g>`}
 svg.innerHTML=h;
 const st=document.createElement('style');st.textContent='.ptn .fig,.ptn .pe,.ptn .pl{transform-box:fill-box}.ptn .pe{transform-origin:50% 50%}.ptn .pe0{transform-origin:85% 85%}.ptn .pe1{transform-origin:15% 85%}.ptn .pl{transform-origin:50% 0}';document.head.appendChild(st);
 const busy=new WeakSet(),all=[...svg.querySelectorAll('.pw')];
 function play(w){
  if(RM||busy.has(w))return;busy.add(w);
  const an=MV[w.dataset.mv](w.querySelector('.fig'));
  Promise.all(an.map(x=>x.finished)).then(()=>busy.delete(w),()=>busy.delete(w));
 }
 all.forEach(w=>{w.addEventListener('mouseenter',()=>play(w));w.addEventListener('pointerdown',()=>play(w))});
 if(RM)return;
 /* every icon takes its turn again and again, at its own random moment, while the band is on screen */
 let on=false;const timers=new Map();
 const next=(w,first)=>{timers.set(w,setTimeout(()=>{if(!on)return;play(w);next(w)},(first?Math.random()*7000:4500+Math.random()*6000)))};
 const start=()=>{if(on)return;on=true;all.forEach(w=>next(w,true))},stop=()=>{on=false;timers.forEach(t=>clearTimeout(t));timers.clear()};
 if('IntersectionObserver' in window)new IntersectionObserver(e=>e[0].isIntersecting?start():stop(),{threshold:.15}).observe(svg);else start();
});
