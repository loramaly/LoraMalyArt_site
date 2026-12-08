/* The demo hero (EN + HE) brought up to the live Critera code, one script for every demo copy.
   - Design: hero-live.css next to this file = every .chero rule of the live site's build (market/dist, 9.11.2026),
     loaded on top of the older demo build. The English demo's own hero overrides (en.css) are switched off,
     so the English hero is laid out exactly like the Hebrew one.
   - Markup: as market/src/components/landing/HeroSection.tsx renders the home hero today: the promises, then the
     chips under them (badges-below badges-home), first chip .badge-ai, a phone-only and a wide-only chip.
   - Copy: Hebrew from HeroSection.tsx / data/heroCopy.ts; English is Lora's text of 7.12.2026. */
(function(){
  var he=/critera-demo\//.test(location.pathname)||document.documentElement.lang==='he';
  var R=document.documentElement;R.classList.add('h2',he?'h2-he':'h2-en');
  /* Lora 7.12.2026. Both languages: the text block sits in the middle between the menu and the bottom of the dark hero,
     and the deal animation goes 10% higher. English only: chips mirrored (bar and square corners at the start,
     round corners at the end, like the Hebrew) and the headline on 3 lines. */
  var st=document.createElement('style');st.textContent=
    '@media (width>=1024px){html.h2 .chero:not(.landing) .stage{top:calc(62px - 10%)!important}}'+
    (he?'':'html.h2-en .chero .badges .badge,html.h2-en .chero .badges .badge-ai{border-radius:6px 18px 18px 6px!important}'+
    '@media (width<768px){html.h2-en .chero h1 br.b3{display:none}}');
  (document.head||R).appendChild(st);
  /* the dark hero ends where .sky's clip-path line runs: find its height under x (viewport px) */
  function skyBottom(h,x){var k=h.querySelector('.sky');if(!k)return 1e9;var cp=getComputedStyle(k).clipPath||'';
    var n=(cp.match(/-?[\d.]+/g)||[]).map(Number);if(n.length<18)return 1e9;
    var kr=k.getBoundingClientRect(),sx=kr.width/(k.offsetWidth||kr.width),sy=kr.height/(k.offsetHeight||kr.height);
    /* M 0 0 L w 0 L w y A .. xR yR L xL yL A .. 0 y L 0 0 Z : the straight bottom edge runs from (xR,yR) to (xL,yL) */
    var R=[kr.left+n[11]*sx,kr.top+n[12]*sy],L=[kr.left+n[13]*sx,kr.top+n[14]*sy];
    if(x>=R[0])return R[1];if(x<=L[0])return L[1];
    return L[1]+(R[1]-L[1])*(x-L[0])/(R[0]-L[0])}
  function centre(){var c=document.querySelector('.chero:not(.landing) .copy'),h=c&&c.closest('.chero'),n=document.querySelector('header');if(!c||!h)return;
    if(innerWidth<1024){c.style.translate='';return}
    c.style.translate='0 0';var y=scrollY,r=c.getBoundingClientRect(),hb=Math.min(skyBottom(h,(r.left+r.right)/2),h.getBoundingClientRect().bottom,innerHeight-y)+y,top=(n?n.getBoundingClientRect().bottom:h.getBoundingClientRect().top)+y;
    var d=Math.round((top+hb)/2-(r.top+r.bottom)/2-y);c.style.translate='0 '+d+'px'}
  addEventListener('resize',centre);addEventListener('load',function(){centre();setTimeout(centre,600);setTimeout(centre,1600);document.fonts&&document.fonts.ready.then(centre)});
  var me=document.currentScript&&document.currentScript.src||'';
  var base=me?me.replace(/[^\/]*$/,''):'../demo-bar/';
  var l=document.createElement('link');l.rel='stylesheet';l.href=base+'hero-live.css?v=1';
  (document.head||R).appendChild(l);
  /* keep hero-live.css last, after the chunks the app adds to <head> later */
  new MutationObserver(function(){if(document.head&&document.head.lastElementChild!==l&&document.head.lastElementChild.tagName!=='SCRIPT')document.head.appendChild(l)}).observe(document.head||R,{childList:true});

  var T=he?{
      trust:['העלאת בקשה ללא תשלום','ללא בלעדיות','ללא ניגוד עניינים'],
      chips:[['ממיליון ₪',0,''],['אנונימיות מלאה',1,''],['גופי מימון והשקעה מכל השוק','landmark','phone'],['מנוע AI להערכת סיכונים וטיב העסקה',2,'wide']],
      h1:null,sub:null}
    :{trust:['Free request submission','No exclusivity','No conflicts of interest'],
      chips:[['From $1M',0,''],['Full Anonymity',1,''],['AI-Powered Risk and Deal Assessment',2,'phone'],['AI-Powered Risk and Deal Assessment',2,'wide']],
      h1:['Finally, business financing','& investment have their own','','marketplace.'],
      sub:'Businesses, lenders, investors, brokers and advisors come together on one platform: anonymous financing requests, AI-generated credit packages, financing and investment offers, and discreet client management.'};
  var NS='http://www.w3.org/2000/svg';
  function landmark(){var s=document.createElementNS(NS,'svg');s.setAttribute('class','lucide lucide-landmark spark');s.setAttribute('width','17');s.setAttribute('height','17');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');
    ['M10 18v-7','M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z','M14 18v-7','M18 18v-7','M3 22h18','M6 18v-7'].forEach(function(d){var p=document.createElementNS(NS,'path');p.setAttribute('d',d);s.appendChild(p)});return s}
  function offEnCss(){ /* the English demo's hero overrides: off (only the deal card's status line and the case's scene-only frame stay) */
    [].forEach.call(document.styleSheets,function(sh){if(!/en\.css/.test(sh.href||''))return;var rs;try{rs=sh.cssRules}catch(e){return}
      (function walk(list,owner){for(var i=list.length-1;i>=0;i--){var r=list[i];
        if(r.cssRules&&!r.selectorText){walk(r.cssRules,r);continue}
        if(r.selectorText&&/\.chero/.test(r.selectorText)&&!/deal-status|embed-hero/.test(r.selectorText))owner.deleteRule(i)}})(rs,sh)})}
  function fix(){
    var c=document.querySelector('.chero:not(.landing) .copy');if(!c||c.getAttribute('data-h2'))return;
    var b=c.querySelector('.badges'),t=c.querySelector('.trust');if(!b||!t)return;
    var old=[].slice.call(b.children);if(old.length<3)return;
    var icons=old.map(function(k){var s=k.querySelector('svg');return s?s.cloneNode(true):null});
    while(b.firstChild)b.removeChild(b.firstChild);
    T.chips.forEach(function(ch,i){var d=document.createElement('div');d.className=(i===0?'badge-ai':'badge')+(ch[2]?' only-'+ch[2]:'');
      var ic=ch[1]==='landmark'?landmark():(icons[ch[1]]&&icons[ch[1]].cloneNode(true));if(ic)d.appendChild(ic);
      d.appendChild(document.createTextNode(ch[0]));b.appendChild(d)});
    b.className='badges badges-below badges-home';
    [].slice.call(t.querySelectorAll('em')).forEach(function(e,i){if(!T.trust[i])return;[].slice.call(e.childNodes).forEach(function(n){if(n.nodeType===3)e.removeChild(n)});e.appendChild(document.createTextNode(T.trust[i]))});
    t.parentNode.insertBefore(b,t.nextSibling);
    if(T.h1){var h=c.querySelector('h1'),a=h&&h.querySelector('.accent');
      if(a){var sv=a.querySelector('svg');while(a.firstChild)a.removeChild(a.firstChild);
        var br=function(){var e=document.createElement('br');e.className='b3';return e};
        while(h.firstChild)h.removeChild(h.firstChild);
        h.appendChild(document.createTextNode(T.h1[0]+' '));h.appendChild(br());h.appendChild(document.createTextNode(T.h1[1]+' '));h.appendChild(br());
        if(T.h1[2])h.appendChild(document.createTextNode(T.h1[2]+' '));h.appendChild(a.cloneNode(false)).appendChild(document.createTextNode(T.h1[3]));
        var na=h.lastChild;if(sv)na.appendChild(sv)}}
    if(T.sub){var sb=c.querySelector('.sub');if(sb){var tx=[].slice.call(sb.childNodes).filter(function(x){return x.nodeType===3});if(tx.length)tx[tx.length-1].textContent=T.sub}}
    c.setAttribute('data-h2','1');setTimeout(centre,0);
  }
  function run(){offEnCss();fix()}
  new MutationObserver(run).observe(R,{childList:true,subtree:true});
  addEventListener('DOMContentLoaded',run);addEventListener('load',run);
})();
