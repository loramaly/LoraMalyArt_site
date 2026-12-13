/* 12-09 Lora: the Critera glass reveal on every case. Texts and pictures below the hero come in one by one as you scroll:
   blurred like behind glass, sharpening, coming down from above, gently. Each block once.
   A page can add its own blocks or skip some: <script src="../_shared/glass.js" data-add=".card" data-skip=".scrolly"></script> */
(function(){
var me=document.currentScript,add=(me&&me.dataset.add)||'',skip=(me&&me.dataset.skip)||'';
var st=document.createElement('style');st.id='glass';
st.textContent='.gx{opacity:0;filter:blur(12px) saturate(1.1);translate:0 -18px;scale:1.02;transition:opacity 1.1s cubic-bezier(.4,0,.2,1) var(--gd,0s),filter 1.1s cubic-bezier(.4,0,.2,1) var(--gd,0s),translate 1.2s cubic-bezier(.4,0,.2,1) var(--gd,0s),scale 1.2s cubic-bezier(.4,0,.2,1) var(--gd,0s)}'
+'.gx.gxi{opacity:1;filter:none;translate:none;scale:none}'
/* the old simple fade-ups give way to the glass, so nothing moves twice */
+'.rv,.cs-reveal,.cs-reveal-group>*{opacity:1!important;transform:none!important;transition:none!important}'
+'@media (prefers-reduced-motion:reduce){.gx{filter:none;translate:none;scale:none;transition:opacity .3s}}';
document.head.appendChild(st);
function go(){
  var PH=matchMedia('(max-width:820px)').matches;
  var T=':is(.k,h2,h3,h4,p,blockquote,figure,picture,img,video,.nxF'+(PH?',h1,h5,h6,li'+(me&&me.dataset.addm?','+me.dataset.addm:''):'')+(add?','+add:'')+')';
  var units='figure,picture,blockquote,.nxF'+(add?','+add:'');
  var hero=document.querySelector('body > header, body > section, main > section, .cs-hero');
  var no='.hero,.cs-hero,.sy-cover,.vc,.rp,[hidden],iframe,dialog,#lb,nav'+(skip?','+skip:'');
  var els=[].slice.call(document.querySelectorAll('section '+T+', article '+T+(PH?', header '+T:''))).filter(function(e){
    if(e.closest(no)||(hero&&hero.contains(e)))return false;
    if(e.parentElement&&e.parentElement.closest(units))return false;
    for(var a=e;a&&a!==document.body;a=a.parentElement){var p=getComputedStyle(a).position;if(p==='fixed'||p==='sticky')return false}
    return true});
  /* 12-13: on phones a block whose parent already comes in does not come in a second time */
  if(PH){var set=new Set(els);els=els.filter(function(e){for(var a=e.parentElement;a&&a!==document.body;a=a.parentElement)if(set.has(a))return false;return true})}
  var todo=els.slice(),q=0,last=0;els.forEach(function(e){e.classList.add('gx')});
  function chk(){q=0;var H=innerHeight,vis=[];todo=todo.filter(function(e){var r=e.getBoundingClientRect();if(r.top<H*.86&&r.bottom>0){vis.push([r.top,r.left,e]);return false}return true});
    var now=performance.now()/1000,t=Math.min(Math.max(0,last-now),.35);
    vis.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).forEach(function(v){v[2].style.setProperty('--gd',t.toFixed(2)+'s');v[2].classList.add('gxi');v[2].addEventListener('transitionend',function f(ev){if(ev.propertyName!=='scale'&&ev.propertyName!=='translate')return;this.removeEventListener('transitionend',f);this.classList.remove('gx','gxi');this.style.removeProperty('--gd')});t=Math.min(t+.2,2.4)});
    if(vis.length)last=now+t;
    if(!todo.length){removeEventListener('scroll',on);removeEventListener('resize',on)}}
  function on(){if(!q)q=requestAnimationFrame(chk)}
  addEventListener('scroll',on,{passive:true});addEventListener('resize',on);setTimeout(chk,300)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
})();
